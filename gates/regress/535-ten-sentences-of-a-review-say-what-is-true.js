'use strict';
// GEOMETRY: the sentences do not depend on the screen; the screen arm reads the words on his phone (kunal761, 375x761 with insets, R19).
// THE ENGINE BRANCH: the screen arm passes ct_pool '3' (the pooled Stockfish path); its engines are stopped and let go again by this gate.
// gates/regress/535-ten-sentences-of-a-review-say-what-is-true.js - RV74. TC-RV74a..k. US-R348.
//
// WHY [batch 18, jobs/eleven-sentences-of-a-review-say-what-is-true-2026-12-23; the last read's RW5, RW7, RW8, RW10, RW11 and RW13 to RW17]: ten sentences of a review were false in rare
// positions, each found by playing the app's own functions over his games or a made position. This asks for the whole sentence, the true one, at each.
//   a  the take promises Practice your mistakes only what was kept there (RW5)
//   b  a swap at the last move of a game in progress is a swap: 4...Qxd4 trades queens, 4.Bxc6 a bishop for a knight (RW7); a capture nobody can answer is still a win
//   c  the Brilliant card of a Black player says how he stands from his own side and carries no number that could differ from its bar (RW8; no number at all since batch 18 BR15), an old card too, and Show move's words
//   d  a Great move whose second choice still wins is 'The best move by far.' (RW10)
//   e  the part of the game is counted from a set-up position's own move, and by its men where the count cannot say it (RW11)
//   f  the drill lays a pawn won en passant to that capture, and a knight for a pawn is not two pawns (RW13)
//   g  a slip whose answer takes a piece and forks names the piece (RW14); where the second man is a pawn and the engine's line loses more, what that line wins is said (RV82)
//   h  the only legal move that takes the checking pawn en passant takes it, it blocks nothing (RW15)
//   i  the words of a review that stopped say that the moves already checked are kept, and they are (RW16)
//   j  the graph's marks in a set-up game carry its own move numbers and sides (RW17)
//   k  a capture he missed that is worth much more than what his move loses is said first: 19.Bh4 with a queen to be taken (gate 133's F2, found red on the merged tree)
// The eleventh of the job, 'is where it turned' with no test behind it, went away with the summary's second box (RV69).
// NOT COVERED: his 40 games' sentences before and after (listed in the job's hand-over), a followed player's card on the screen, real touch.
// CONTROLS: gates/pairs/jobs/eleven-sentences-of-a-review-say-what-is-true-2026-12-23.json.
// CONTROL-RECORD: 1b3b36ab 2026-12-23 total=37 red=8 scope=trial:dfd625da7f96 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/eleven-sentences-of-a-review-say-what-is-true-2026-12-23.json, break the-last-move-the-second-choice-and-the-piece-a-fork-takes: the engine's reply is not read at the last move, so a swap reads as a win; every Great is the only good move; a fork that takes a piece says the fork alone; and what a slip lost is said before a queen it passed up - red: TC-RV74b, TC-RV74d, TC-RV74g, TC-RV74k; the real code (bundle d7670793b1c5) 37 of 37 in the same run
// CONTROL-RECORD: 1b3b36ab 2026-12-23 total=37 red=6 scope=trial:ebc3318fb673 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/eleven-sentences-of-a-review-say-what-is-true-2026-12-23.json, break a-set-up-game-is-counted-from-its-first-half-move: the take and the graph count a set-up game from 1, and the pawn taken en passant is looked for on the empty square - red: TC-RV74e, TC-RV74h, TC-RV74j; the real code (bundle d7670793b1c5) 37 of 37 in the same run
// CONTROL-RECORD: 1b3b36ab 2026-12-23 total=37 red=6 scope=trial:3b391305f27c how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/eleven-sentences-of-a-review-say-what-is-true-2026-12-23.json, break the-card-the-drill-the-panel-and-the-promise: the Black player's card says the score from his side, a pawn won en passant is laid to the next capture, the panel says nothing is kept, and the take counts practice cards by the raw score - red: TC-RV74a, TC-RV74c, TC-RV74f, TC-RV74i; the real code (bundle d7670793b1c5) 37 of 37 in the same run
process.env.CT_EXTRACT_ALLOW_STALE='1';
const L=require('../lib');const R=require('../drive/review');const Z=require('../drive/puzzles');const E=require('../engine-extract');
const ONLY=(process.env.CT_G535_ARMS||'').split(',').filter(Boolean);const runs=(x)=>!ONLY.length||ONLY.includes(x);
const eq=(id,what,got,want)=>L.say(got===want,'TC-RV74'+id+' '+what+': "'+got+'"',got===want?undefined:{got,want});

// ── the review's sentence for ply i of a line, as the app calls it; pre and post are the engine's lines before and after the move ────────────────────────────────────────────
const play=(sans,g)=>{g=g||E.initGame();const P=[g],pl=[];for(const s of sans){const m=E.findMoveBySAN(g,s);if(!m)throw new Error('not a move here: '+s);pl.push({san:s,move:m});g=E.makeMove(g,m);P.push(g);}return {positions:P,plies:pl};};
function say(G,i,label,o){o=o||{};const pos=G.positions[i],post=G.positions[i+1],pl=G.plies[i];const a=Object.assign({cls:{label},loss:0,evalBefore:0,evalAfter:0,gist:E.moveGist(pos,pl.move),motifs:E.moveMotifs(pos,pl.move),gate:{}},o.a||{});
  if(o.pre){const F=E.factSheet(pos,pl.move,{pre:{pv:o.pre,cpW:o.cb||0},post:{pv:o.post,cpW:o.ca||0},rep:null,thr:null});if(F)a.fx=F;}
  const t=E.reviewText(a,{mover:pos.turn==='w'?'White':'Black',label,moveNo:Math.floor((i+(o.base||0))/2)+1,opening:null,userColor:o.uc||null,pos,ply:pl,prev:E.revPrev({plies:G.plies,positions:G.positions},i),next:o.next||null,nextPly:o.last?undefined:G.plies[i+1],nextPos:post,refute:null,refuteDue:false,maxw:150});
  return (t&&t.line)||'';}
const setUp=(fen,moves,res)=>{const txt='[White "A"]\n[Black "B"]\n[Result "'+(res||'0-1')+'"]\n[SetUp "1"]\n[FEN "'+fen+'"]\n\n'+moves;const st=E.pgnStart(txt),G=E.loadSANs(E.parsePGN(txt),st.game);return {txt,G,base:st.plyBase};};
const row=(o)=>Object.assign({cls:{label:'Good'},loss:0,wdrop:0,sel:'Best',evalBefore:0,evalAfter:0,bestMove:null,bestSan:'',gist:null,motifs:[]},o);

const TAKE=(rv)=>{try{return E.takeParts(rv,'').join(' ');}catch(e){return 'NOT SAID: '+String(e&&e.message||e).slice(0,80);}};   // Coach's take, its parts in a row (RV85)
function unit(){
  // a: a clean game by its grades, two of whose moves lost enough by the raw score
  {const G=play(['e4','e5','Nf3','Nc6','Bc4','Nf6','d3','Be7','O-O','O-O','h3','d6']);const best=(i)=>E.getLegal(G.positions[i])[0];
    const rv=(lab)=>({positions:G.positions,plies:G.plies,headers:{Result:'1-0'},plyBase:0,summary:{w:{moves:6,counts:{}},b:{moves:6,counts:{}},userColor:'w',book:0},analysis:G.plies.map((p,i)=>(i===4||i===8)?row({cls:{label:lab},loss:190,wdrop:lab==='Mistake'?14:6,sel:'Mistake',bestMove:best(i)}):row({}))});
    /* RE-KEYED RV85 (batch 18, B12): Coach's take is three parts - the move and what it cost, what the slips had in common, one thing to do; "Keep testing yourself against stronger opposition" is the third
       of a clean win, and where the mistakes were is the second */
    eq('a','a game with no mistake of his, two of whose moves lost much by the raw score, promises no cards',TAKE(rv('Inaccuracy')),'A clean game: no mistakes or blunders on your side. Try a stronger opponent next.');
    const two=TAKE(rv('Mistake'));L.say(/^You won, but 3\.Bc4 .* Both of your mistakes came in the opening\. /.test(two),'TC-RV74a and with the same two graded mistakes it says where they were: "'+two+'"');}
  // b: the last move of a game in progress
  {const Q=play(['e4','e5','d4','exd4','Nf3','Qf6','Qxd4','Qxd4','Nxd4']),q={pre:['f6d4','f3d4','b8c6'],post:['f3d4','b8c6','d4b5']};
    eq('b','4...Qxd4, the last move played, White to take back',say({positions:Q.positions.slice(0,9),plies:Q.plies.slice(0,8)},7,'Best',{last:1,...q}),'Black’s best move. It trades queens.');
    eq('b','and the same once White has taken back',say(Q,7,'Best',q),'Black’s best move. It trades queens.');
    const B=play(['e4','e5','Nf3','Nc6','Bb5','a6','Bxc6','dxc6']),b={pre:['b5c6','d7c6','e1g1'],post:['d7c6','e1g1','f8d6']};
    eq('b','4.Bxc6, the last move played',say({positions:B.positions.slice(0,8),plies:B.plies.slice(0,7)},6,'Good',{last:1,...b}),'White’s good move. It trades a bishop for a knight.');
    const N=play(['e4','e5','Nf3','Nc6','d4','exd4','Nxd4','Qf6','Nxc6']);
    eq('b','5.Nxc6, the last move played, the queen to take back',say(N,8,'Good',{last:1,pre:['d4c6','f6c6','b1c3'],post:['f6c6','b1c3','f8b4']}),'White’s good move. It trades knights.');}
  // c: the Brilliant card's score. RE-KEYED batch 18 BR15 (jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23): the card says no number any more, so it cannot
  // say +3.1 where its bar says -3.1 (RW8). What is left of c is the side the words are said from: a Black player whose bar reads -3.1 is winning, and the same bar on a White
  // player's card says he stays in the game. The three lines pinned "still read -3.1", "+3.1 for you" and Show move's "still reads -3.1".
  {const g={gT:'n',gSq:'f3',capT:'p',arm:'land',given:2};
    eq('c','the card of a Black player whose bar reads -3.1',E.brilCardWhy({gate:g,motifs:[],evalAfter:-3.1},'b'),'You gave up the knight for a pawn, and you are winning.');
    eq('c','a White player\'s card at +3.1 says the same, and at -3.1 the other thing',E.brilCardWhy({gate:g,motifs:[],evalAfter:3.1},'w')+' / '+E.brilCardWhy({gate:g,motifs:[],evalAfter:-3.1},'w'),'You gave up the knight for a pawn, and you are winning. / You gave up the knight for a pawn, and you stay in the game.');
    eq('c','Show move\'s words on the Black card',E.brilShowTxt({explain:E.brilCardWhy({gate:g,motifs:[],evalAfter:-3.1},'b')},null,'Nxf3+'),'Nxf3+. You give up the knight for a pawn, and you are winning.');}
  // d: Great, by the second choice's score. 19...Nxd3 and 15.Bxh6 of his games: 6.1 against 3.5, 6.6 against 3.9
  {const G=play(['e4','e5','Nf3','Nc6','Bc4','Nd4','Nxe5']);const a=(alt)=>({altEv:alt,evalAfter:-6.1,evalBefore:-6.1,altSan:'d6',altDrop:260});const head=(uc,alt)=>(/^[^.]*\./.exec(say(G,5,'Great',{uc,a:a(alt)}))||[''])[0];
    eq('d','Black 6.1 ahead, the second choice 3.5 ahead',head(null,-3.5),'The best move by far.');
    eq('d','his opponent\'s',head('w',-3.5),'Your opponent finds the best move by far.');
    eq('d','the second choice 2.9 ahead',head(null,-2.9),'The best move by far.');   // RE-KEYED [batch 18 RV82, the second audit's B1-10]: a second choice that is clearly better all the same is a good move too; it read 'The only good move.'
    eq('d','the second choice 1.4 ahead',head(null,-1.4),'The only good move.');   // the lead goes with it
    eq('d','the second choice losing',head('b',3.5),'The only good move.');
    eq('d','no second choice kept (an older review)',head('w',null),'Your opponent finds the only good move.');}
  // e: Coach's take on games from a set-up position. RE-KEYED RV85: the part of the game is said of two slips or more, so the two first White moves are blunders, the second the dearer
  {const take=(fen,moves)=>{const s=setUp(fen,moves);return TAKE({positions:s.G.positions,plies:s.G.plies,plyBase:s.base,headers:{Result:'0-1'},summary:{w:{moves:4,counts:{}},b:{moves:4,counts:{}},userColor:'w',book:0},
      analysis:s.G.plies.map((p,i)=>i===0?row({cls:{label:'Blunder'},loss:120,wdrop:12,evalAfter:-1.2}):i===2?row({cls:{label:'Blunder'},loss:320,wdrop:28,sel:'Blunder',evalBefore:-1.2,evalAfter:-4.4}):row(i>2?{evalBefore:-4.4,evalAfter:-4.4}:{evalBefore:-1.2,evalAfter:-1.2}))});};
    const ROOK='8/5pk1/6p1/3r4/3P4/4K1P1/5P2/R7 w - - 0 ',END=' left you losing. Both of your blunders came in the endgame. Do one lesson from Endgames, in Discover.';
    eq('e','a rook ending set up at move 41',take(ROOK+'41','41. Ra7 Rb5 42. d5 Rxd5 43. Ra4 Rb5 0-1'),'42.d5'+END);
    eq('e','the same from a photo, numbered from 1',take(ROOK+'1','1. Ra7 Rb5 2. d5 Rxd5 3. Ra4 Rb5 0-1'),'2.d5'+END);
    eq('e','a middlegame from a photo',take('r4rk1/ppp2ppp/2n1bq2/3p4/3P4/2N1PN2/PPQ2PPP/R3K2R w KQ - 0 1','1. O-O Rad8 2. b4 Nxb4 3. Qe2 0-1'),'2.b4 left you losing. Both of your blunders came in the middlegame. Tap the Blunder count below to step through both.');
    eq('e','a lesson\'s position after 2...Nc6',take('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3','3. Bc4 Nf6 4. Ng5 Bc5 5. d3 0-1'),'4.Ng5 left you losing. Both of your blunders came in the opening. Bring your knights and bishops out first, then castle.');}
  // f: the drill's words for the engine's line
  {const g=E.fromFEN('4k3/pp1p4/2n5/1B2P3/8/8/8/4K3 b - - 0 20'),g2=E.makeMove(g,E.findMoveBySAN(g,'d5')),pv=['e5d6','a7a6','b5c6','b7c6','e1e2','e8d7'];
    eq('f','20...d5 21.exd6 en passant wins the pawn; the bishop and the knight are a trade',E.replyWhy(g2,E.uciToMove(g2,'e5d6'),{cp:60,mate:null},0.1,pv),'allows exd6, winning a pawn');
    const line=(fen,p)=>E.lineWinWhy(E.fromFEN(fen),p);
    eq('f','a knight taken, a pawn taken back later',line('r5k1/5ppp/8/8/1B6/2n5/P4PPP/6K1 w - - 0 25',['b4c3','a8a2','g1f1','h7h6']),'winning a knight for a pawn');
    eq('f','a rook for a knight',line('6k1/5ppp/4p3/3r4/8/2N5/5PPP/5RK1 w - - 0 25',['c3d5','e6d5','f1d1','g8f8']),'winning the exchange');}
  // g: 18.Rd1 of a made game: ...Qxc3 with check takes the knight and forks king and pawn
  {const g=E.fromFEN('r3k1r1/2p3pp/2ppp3/p3p3/1q6/1PNPB1PP/P1P2P2/R3KR2 w q - 1 18'),G=play(['Rd1','Qxc3+'],g);const o={base:34,a:{loss:130,evalBefore:-2.2,evalAfter:-3.5,bestMove:E.uciToMove(g,'c3e4')},next:{bestMove:E.uciToMove(G.positions[1],'b4c3')},pre:['c3e4','b4b5','e4g5'],post:['b4c3','e1e2','c3c2','d1d2'],cb:-220,ca:-350};
    /* RE-KEYED RV82 (batch 18): it read '...Qxc3 with check, taking White's knight and attacking White's king on e1 and pawn on c2 at once'. Where the second man is a pawn and the engine's line loses two
       points or more, the line is what is said, with what its moves win: the knight, then the pawn on c2. The old words stand where there is no engine line */
    eq('g','18.Rd1, a small slip',say(G,0,'Inaccuracy',o),'White’s small slip. Black wins a knight and a pawn: ...Qxc3 with check, 19.Ke2 Qxc2 with check.');
    eq('g','his own',say(G,0,'Inaccuracy',{...o,uc:'w'}),'A small slip. Your opponent wins a knight and a pawn: ...Qxc3 with check, 19.Ke2 Qxc2 with check.');
    eq('g','and with no engine line the fork names the knight it takes',say(G,0,'Inaccuracy',{...o,pre:null,uc:'w'}),'A small slip. Your opponent plays ...Qxc3 with check, taking your knight and attacking your king on e1 and pawn on c2 at once.');}
  // g, with the engine's lines and a rook as the second man (made): 18.Nxc3 trades knights, and the queen that takes back hits king and rook
  {const g=E.fromFEN('r3k1r1/2p3pp/2ppp3/p3p3/1q6/1PnPB1PP/P1P2P2/RN2KR2 w q - 1 18'),G=play(['Nxc3','Qxc3+'],g);
    eq('g','18.Nxc3, the queen takes back with a fork of king and rook',say(G,0,'Mistake',{base:34,uc:'w',a:{loss:450,evalBefore:-0.5,evalAfter:-5,bestMove:E.findMoveBySAN(g,'Nd2')},next:{bestMove:E.uciToMove(G.positions[1],'b4c3')},pre:['b1d2','e8f7','f1g1'],post:['b4c3','e1e2','c3a1'],cb:-50,ca:-500}),'A mistake. Your opponent plays ...Qxc3 with check, taking your knight and attacking your king on e1 and rook on a1 at once.');}
  // h: the pawn that gives check, taken en passant
  {const g=E.fromFEN('3r4/3p4/2n5/4P1q1/4K3/r7/8/6k1 b - - 0 30'),G=play(['d5+','exd6'],g);
    L.say(E.getLegal(G.positions[1]).length===1,'TC-RV74h PRECONDITION after 30...d5 White has one legal move, exd6 en passant');
    eq('h','30...d5 with check, 31.exd6',say(G,1,'Forced',{base:59,last:1,uc:'w'}).replace(/ You are .*$/,''),'Your only legal move: it takes the pawn that gives check.');}
  // k: what he could have won against what he now loses (RV51 put the loss first whatever the two were worth)
  {const g=E.fromFEN('r4rk1/1pp1p2p/p1n2pp1/3b2q1/3P1b2/2P2NBP/PPB1RPP1/RQ4K1 w - - 1 19'),G=play(['Bh4','Qh5'],g);const o=(bm)=>({base:36,uc:'w',a:{loss:430,evalBefore:0.6,evalAfter:-3.7,bestMove:E.findMoveBySAN(g,bm)},next:{bestMove:E.findMoveBySAN(G.positions[1],'Qh5')}});
    eq('k','19.Bh4 with 19.Nxg5 on the board, a queen for a knight',say(G,0,'Blunder',o('Nxg5')),'A blunder. Your knight could take their queen: 19.Nxg5.');
    /* RE-KEYED RV82 (batch 18): it asked for 'the queen move ...Qh5'; the form without the piece word leaves the better move its place in the line. The whole sentence is pinned now */
    eq('k','and with only a bishop for a bishop to be had, what the move loses is said',say(G,0,'Blunder',o('Bxf4')),'A blunder. Your opponent plays ...Qh5: a bishop and a queen now aim at your knight on f3, and only a pawn guards it. 19.Bxf4 was better.');}
}

// ── the screen: a review that stops, its words, and what Try again starts from; a set-up game's graph and take; a Black player's old card ───────────────────────────────────
const KILL=()=>{window.__stop=false;window.__stopped=0;const pm=Worker.prototype.postMessage;Worker.prototype.postMessage=function(m,...a){if(window.__stop&&typeof m==='string'&&/^go /.test(m)){const w=this;window.__stopped++;setTimeout(()=>{let ev;try{ev=new ErrorEvent('error',{message:'gate 535'});}catch(e){ev={type:'error',message:'gate 535'};}try{if(typeof w.onerror==='function')w.onerror(ev);}catch(e){}},0);return;}return pm.call(this,m,...a);};};
const kept=(b)=>b.page.evaluate(()=>{try{const a=JSON.parse(localStorage.getItem('ct_anapart')||'{}'),k=Object.keys(a);return k.length?Object.keys(a[k[0]].r||{}).length:0;}catch(e){return -1;}});
const pct=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="ana-progress"]'),m=e&&/(\d+)%$/.exec(e.textContent||'');return m?+m[1]:null;});
const paste=async(b,t)=>{await b.page.locator('textarea').first().fill(t);await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:100});};
async function stopped(){
  const T='TC-RV74i a review whose engine stops: ';const b=await L.launch({geo:'kunal761',name:'g535-stop',store:{ct_pool:'3'}});await b.ctx.addInitScript(KILL);await b.open();
  try{await b.tile('Review');await b.page.evaluate(()=>{try{localStorage.removeItem('ct_evalcache');localStorage.removeItem('ct_anapart');}catch(e){}});await paste(b,R.PGN_OPERA);
    let n=0;for(let t=0;t<60000&&n<8;t+=100){n=await kept(b);if(n<8)await b.page.waitForTimeout(100);}
    await b.page.evaluate(()=>{window.__stop=true;});await b.page.locator('[data-ct="ana-fail"]').waitFor({state:'visible',timeout:60000});await b.settle(300);const k0=await kept(b),words=await b.page.evaluate(()=>(document.body.innerText||'').split('\n').map(x=>x.trim()).find(x=>/moves already checked/i.test(x))||'');
    if(process.env.CT_G535_SHOT)await b.shot(process.env.CT_G535_SHOT+'-a-review-that-stopped');
    L.say(n>=8&&k0>=8&&k0<34&&(await b.page.evaluate(()=>window.__stopped))>0,T+'DENOMINATOR '+k0+' of 34 positions were checked and kept when it stopped',{n,k0});
    L.say(/^(?:💡 ?)?Try again picks up where the review stopped: the moves already checked are kept\.$/.test(words),T+'the panel says "'+words+'"',{words});
    await b.page.evaluate(()=>{window.__stop=false;});await b.page.locator('[data-ct="ana-fail-retry"]').click();let first=null;for(let t=0;t<30000&&first===null;t+=60){const p=await pct(b);if(p!==null&&p>0)first=p;else if(await b.page.locator('[data-ct="rev-summary"]').count())break;else await b.page.waitForTimeout(60);}
    await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});
    L.say(first!==null&&first>=Math.floor(k0/34*90)-2,T+'and Try again starts there, at '+first+'% ('+Math.round(k0/34*100)+'% of the moves were kept), and finishes',{first,k0});
  }catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}
  L.say(b.errs.filter(e=>!/gate 535/.test(e)).length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();
}
async function graph(){
  const T='TC-RV74j a rook ending from move 41, Black to move: ';const b=await L.launch({geo:'kunal761',name:'g535-graph',store:{ct_pool:'3'}});await b.open();
  try{await b.tile('Review');await paste(b,setUp('8/5pk1/6p1/3r4/3P4/4K1P1/5P2/R7 b - - 0 41','41... Rxd4 42. Kxd4 Kf6 43. Ra6+ Kg7 44. Ke5 Kf8 45. Ra7 1-0','1-0').txt);
    await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});await b.settle(500);const take=await b.page.evaluate(()=>{const m=/Coach.s take\s*([^\n]+)/.exec((document.querySelector('[data-ct="rev-summary"]')||{}).innerText||'');return m?m[1].trim():'';});
    await R.startReview(b);await b.settle(500);const marks=await b.page.evaluate(()=>[...new Set([...document.querySelectorAll('svg [aria-label]')].map(e=>e.getAttribute('aria-label')).filter(x=>/, move \d+ \((?:White|Black)\)$/.test(x)))]);
    L.say(marks.length>0&&marks.some(x=>/^(?:Blunder|Mistake|Miss|Inaccuracy), move 41 \(Black\)$/.test(x))&&marks.every(x=>+/move (\d+)/.exec(x)[1]>=41),T+'the graph names its first mark for 41...Rxd4: '+marks.join('; '),{marks});
    L.say(/^41\.\.\.Rxd4 lost a rook for a pawn to 42\.Kxd4\./.test(take),T+'and Coach\'s take says "'+take.slice(0,90)+'"',{take});   /* RE-KEYED RV85: it counts the move from 41 too; it named the endgame, of one slip */
  }catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}
  L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();
}
async function card(){
  const T='TC-RV74c on the screen, a Black player\'s card from before: ';const g=E.fromFEN('r1bqkb1r/pppp1ppp/2n5/4p3/2B1n3/5N2/PPPP1PPP/RNBQ1RK1 b kq - 0 5');const m=E.findMoveBySAN(g,'Nxf2'),san=E.toSAN(g,m,E.applyMove(g.board,m));
  const c={fen:E.toFEN(g),uci:E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc),label:'Brilliant',ts:1791000000000,last:null,no:5,why:'You gave up the knight for a pawn and the position still read +3.1 for you. Hard to see, and it holds.'};
  const b=await L.launch({geo:'kunal761',name:'g535-card',store:{ct_mybrilliancies:[c],ct_bril_reset_v1:'1',ct_pool:'3'}});
  try{await b.open();await b.tile('Review');await b.settle(900);await b.page.locator('[data-ct="bril-tile"]').click({timeout:4000});await b.settle(700);const go=b.page.locator('[data-ct="bril-lib-go"]');if(await go.count())await go.click({timeout:3000});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1200);
    await b.page.locator('[aria-label="Show move"]').first().click({timeout:3000});await b.settle(700);const x=await Z.said(b);
    /* RE-KEYED batch 18 BR15 (jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23), NOT RUN ON A BUNDLE YET: the card kept before ('+3.1 for you') loses its number as
       the list is read, so Show move says what was given and no number, where it said 'still reads -3.1'. */
    L.say(!!x&&x.t.indexOf(san+'. You give up the knight for a pawn.')>=0&&!/still read|3\.1|Hard to see/.test(x.t),T+'Show move says "'+(x&&x.t)+'"',x&&x.t);
  }catch(e){L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,200));}
  L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));await b.close();
}

L.run(async()=>{L.note('source '+E.SOURCE_MD5);if(runs('unit'))unit();if(runs('stopped'))await stopped();if(runs('graph'))await graph();if(runs('card'))await card();},'535-ten-sentences-of-a-review-say-what-is-true');
