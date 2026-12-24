'use strict';
// GEOMETRY: none. The part of the game Coach's take names is a sentence, read here in node; the box that shows it, upright, narrow and sideways, is gate 444's (TC-RV53g), 391's and 392's.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: his 40 recorded games (gates/fixtures/kunal) from his own side and the app audit's six (gates/drive/audit-games.js) in the three voices, each graded by the source under
//   test from the recorded engine numbers: 58 takes. Games set up here from a board: the four boards the second audit's finding prints, one with the queens off and ten other pieces
//   on, RV74's four, an ending in which a pawn queens, and an opening in which a knight goes home.
//   NEVER VISITS: his games k001, k018, k023, k059, k075, k111, k116 and k183, which the job's close line names: they are not in the repository (his games are his; only the 40 of
//   September are here), so those takes were not read. A review graded by the built-in engine. The screen.
// THE ENGINE BRANCH: none is searched; the numbers of both sets are recorded and the source under test grades and words the review from them.
// gates/regress/564-coachs-take-reads-the-part-of-the-game-off-the-board.js - RV84. TC-RV84a..j, story US-R379.
//
// WHY [batch 18, jobs/coachs-take-reads-the-part-of-the-game-off-the-board-2026-12-23; the second app audit of 23 Dec 2026, finding B1-11, his "Go" on its clear findings]: Coach's
// take opens "Most of your trouble came in the endgame" and it counted moves to say so: up to 8 the opening, up to 25 the middlegame, the rest the endgame. So an attack with queens,
// rooks and bishops on was "the endgame" from move 26, and a rook and bishop ending that began at move 14 "the middlegame". It is the first line of a review and it tells him what
// to study. Now the board says it, at the move each slip was made (chess.jsx boardPart, revParts):
//   the endgame     six pieces or fewer besides kings and pawns, both sides together;
//   the opening     eleven or more of those fourteen still on, and both sides still bringing pieces out: each has a knight or bishop on its first square or its king on its own,
//                   and between them at least three of these;
//   the middlegame  the rest. A part that is over does not come back.
// A part is named where two thirds or more of his Mistakes and Blunders fell in it; spread over the game, none is named. And the toughest moment that follows is of the part named,
// or says its own: "The toughest moment came earlier, in the opening: 7...Ne5".
//
// NOT THE SAME OBJECT TWICE (CLAUDE.md): the part of every board is read HERE, from the board's FEN text, with this file's own count of the men and its own memory of the parts
// already over - never with the app's boardPart or revParts. What is taken from the app is the take's words, the grade it shows for each move, and the move it calls the toughest.
//  TC-RV84a PRECONDITION his 40 games and the audit's six are read as reviews, and their takes are there (58: his from his side, the audit's in three voices).
//  TC-RV84b every take that names a part names the one in which, counted here, two thirds or more of that side's Mistakes and Blunders were made; each of the three parts is named
//           by some take (its own line: a part nobody names is not shown right).
//  TC-RV84c (the finding itself) no take says "the endgame" of slips made with more than six pieces on, and none says "the opening" of slips made after a side had its pieces out.
//  TC-RV84d slips spread over the game name no part: every take whose slips are, counted here, under two thirds in any one part has no "trouble came in", and every other take with a
//           slip has it; some takes are of each kind.
//  TC-RV84e the words that follow agree with the part named: the toughest moment is, read here, of the part named and said with "was", or it says "came earlier" or "came later"
//           and names its own part, which is the one read here and lies on that side of the part named. Some take is of each kind.
//  TC-RV84f his game 996009534 named "the endgame" and never has six pieces or fewer on: it names the middlegame. Three more of his games to the letter, one that changes its
//           part, one whose slips are spread, one whose toughest moment is of another part.
//  TC-RV84g set up from the boards the finding prints (k018 at 35.Rf6, k023 at 26...Ra8, k111 at move 39 with its 11 men): each is the endgame. (must still: RV74 read a set-up
//           board's men; the job's close line asks it by name.)
//  TC-RV84h set up at move 30 with the queens off and ten other pieces on: the middlegame. "Queens off" alone is not an endgame, the audit's warning.
//  TC-RV84i (must still) RV74's four set-up games read as they did: a rook ending set up at move 41 and the same from a photo, a middlegame from a photo, a lesson's opening.
//  TC-RV84j a part that is over does not come back: a pawn that queens in a king and pawn ending leaves it the endgame, and a knight that goes home leaves it the middlegame.
// HIS GAMES THAT ARE NOT HERE are read with the same code on the machine that has them: node gates/drive/takes.js <games.json> (its head says what goes in; claude/agents/RV84-RV85-coachs-take-557.md).
// CONTROL-RECORD: 42f99ff3 2026-12-24 total=7 red=3 scope=env:CT_G564_ONLY=boards how=gates/pairs/breaks/564-the-part-is-counted-by-the-move-number.diff (chess.jsx ec07ef74c872): the take counts moves again - red: TC-RV84h, i, j
// CONTROL-RECORD: 42f99ff3 2026-12-24 total=7 red=2 scope=env:CT_G564_ONLY=boards how=gates/pairs/breaks/564-a-part-that-is-over-comes-back.diff (chess.jsx e305c8122969): each board is read by itself - red: both TC-RV84j lines
// CONTROL-RECORD: b9926b89 2026-12-24 total=13 red=4 scope=env:CT_G564_ONLY=games how=gates/pairs/breaks/564-slips-spread-over-the-game-still-name-a-part.diff (chess.jsx 86281f7c9678): the part with the most slips is named whatever its share - red: TC-RV84b, c, d, f
// CONTROL-RECORD: b9926b89 2026-12-24 total=13 red=2 scope=env:CT_G564_ONLY=games how=gates/pairs/breaks/564-a-toughest-moment-of-another-part-is-not-said.diff (chess.jsx 538c70d201ab): the endgame named and then a move of the middlegame, without a word - red: TC-RV84e, f
// CT_SRC=<path> reads another chess.jsx (the control), through gates/engine-extract.js. CT_G564_ONLY=games or boards runs one half: the 58 takes of the recorded games (a to f,
//   about ten seconds of grading), or the games set up here from a board (g to j, at once).
const L=require('../lib');
const E=require('../engine-extract.js');
const AG=require('../drive/audit-games');
const T=require('../explain-truth.js');
console.log('564-coachs-take-reads-the-part-of-the-game-off-the-board: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5+' (node lines only)');
const NAME=['the opening','the middlegame','the endgame'];
// ── THIS FILE'S OWN READING OF A BOARD, from its FEN text ──────────────────────────────────────────────────────
// big: the pieces besides kings and pawns, both sides. out: for each side, how many of its knights and bishops still stand on their first squares, plus one for a king on its own.
function men(fen){const rows=String(fen).split(' ')[0].split('/');let big=0;const out={w:0,b:0};
  rows.forEach((row,r)=>{let c=0;for(const ch of row){if(ch>='1'&&ch<='8'){c+=+ch;continue;}const side=ch===ch.toUpperCase()?'w':'b',t=ch.toLowerCase(),first=r===(side==='w'?7:0);
      if(t!=='p'&&t!=='k')big++;if(first&&((t==='n'&&(c===1||c===6))||(t==='b'&&(c===2||c===5))||(t==='k'&&c===4)))out[side]++;c++;}});
  return {big,out};}
const partOfBoard=(fen)=>{const m=men(fen);return m.big<=6?2:(m.big>=11&&m.out.w>=1&&m.out.b>=1&&m.out.w+m.out.b>=3)?0:1;};
// the part each move of a game was made in: the board before it, and never an earlier part than one already reached
const partsOf=(rv)=>{let at=0;return rv.positions.map(p=>{at=Math.max(at,partOfBoard(E.toFEN(p)));return at;});};
// ── THE GAMES, as gate 444 reads them: the audit's from their recorded reviews, his from the recorded numbers ───────────────────────────────────────────────────
const chance=(cp)=>100/(1+Math.exp(-0.00368208*cp));const res=(pgn)=>(/\[Result "([^"]*)"\]/.exec(pgn)||[])[1]||'*';
function audit(id){const rv=AG.review(E,id);rv.headers={Result:res(AG.pgn(id))};rv.summary.w={moves:20};rv.summary.b={moves:20};return {id,rv,uc:null};}
function his(url,G,pg){const R=E.loadSANs(E.parsePGN(pg));if(!R.ok)return null;const e=G.entry,N=R.plies.length;if(e.evW.length<N+1)return null;const cp=e.evW.slice(0,N+1),A=[];
  for(let i=0;i<=N;i++)if(E.getStatus(R.positions[i])==='checkmate')cp[i]=R.positions[i].turn==='w'?-99950:99950;
  const X=typeof E.revPairs==='function'?E.revPairs(R,{evW:cp,ev2W:e.ev2W,bU:e.bU,aU:e.aU},null):null;
  for(let i=0;i<N;i++){const s=R.positions[i].turn==='w'?1:-1,bf=X?X.P[i].bf:cp[i],af=X?X.P[i].af:cp[i+1],drop=chance(s*bf)-chance(s*af);   // a ply that lost under 4 points of winning chances and allowed no mate cannot be a slip, so it is not graded here
    A.push(drop>=4||s*af<=-9000?(X?E.revGradePly(R,X,i,false,null):E.sfGradePly(R.positions[i],R.plies[i].move,cp[i],cp[i+1],e.ev2W[i],e.bU[i],e.aU[i],null,undefined,false,E.gradeHist(R,cp,e.bU,i))):
      {cls:{label:'Good'},wdrop:Math.max(0,drop),loss:Math.max(0,s*(bf-af)),evalBefore:Math.max(-99,Math.min(99,bf/100)),evalAfter:Math.max(-99,Math.min(99,af/100))});}
  const w=/\[White "([^"]*)"\]/.exec(pg);return {id:url.split('/').pop(),rv:{analysis:A,plies:R.plies,positions:R.positions,plyBase:0,headers:{Result:res(pg)},summary:{book:0,w:{moves:20},b:{moves:20}}},uc:w&&/^kunal/i.test(w[1])?'w':'b'};}
const take=(rv,uc)=>{rv.summary.userColor=uc;return typeof E.coachTakeMsg==='function'?E.coachTakeMsg(rv):'NO coachTakeMsg in this source';};
// what a take says: the part it names (0, 1, 2 or -1 for none), the move it calls the toughest, and how it joins the two
function readTake(t){const m=/Most (?:of your )?trouble came in (the opening|the middlegame|the endgame)\./.exec(t),w=/The toughest moment (was|came (earlier|later), in (the opening|the middlegame|the endgame):) (\d+\.(?:\.\.)?[^\s.]+)/.exec(t);
  return {part:m?NAME.indexOf(m[1]):-1,tough:w?w[4]:'',how:w?(w[1]==='was'?'was':w[2]):'',own:w&&w[3]?NAME.indexOf(w[3]):-1};}
// a game set up from a board: the mover's second move is its one Blunder (the take needs the grades, not the engine), every other move Best
const START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';
function setUp(fen,moves,bad,result){const txt='[White "A"]\n[Black "B"]\n[Result "'+(result||'0-1')+'"]\n'+(fen?'[SetUp "1"]\n[FEN "'+fen+'"]\n':'')+'\n'+moves,st=fen?E.pgnStart(txt):{game:undefined,plyBase:0},G=E.loadSANs(E.parsePGN(txt),st.game);
  if(!G.ok)return {ok:false,t:'the moves could not be read: '+moves};const uc=G.positions[bad].turn,s=uc==='w'?1:-1;
  const an=G.plies.map((p,i)=>i===bad?{cls:{label:'Blunder'},loss:500,wdrop:60,evalBefore:0,evalAfter:-5*s,bestMove:p.move,bestSan:''}:{cls:{label:'Best'},loss:0,wdrop:0,evalBefore:i<bad?0:-5*s,evalAfter:i<bad?0:-5*s});
  const rv={analysis:an,plies:G.plies,positions:G.positions,plyBase:st.plyBase||0,headers:{Result:result||'0-1'},summary:{w:{moves:4,counts:{}},b:{moves:4,counts:{}},userColor:uc,book:0}};
  return {ok:true,rv,uc,t:E.coachTakeMsg(rv),parts:partsOf(rv),big:G.positions.map(p=>men(E.toFEN(p)).big)};}
// three more of his games, to the letter up to the reason
const HIS=[
  ['174300993606','Most of your trouble came in the endgame. The toughest moment was 31...Ka6 (a game-deciding swing).','it said the middlegame, two slips and two by the move numbers; on the board three of his four came in the ending'],
  ['173941014600','The toughest moment was 32.f4 (about 2.9 pawns).','it said the endgame; three of his slips came in the middlegame and three in the ending, so no part is named'],
  ['174295089198','Most of your trouble came in the endgame. The toughest moment came earlier, in the middlegame: 21.Kh1 (about 3.7 pawns).','two of his three slips came in the ending, the costliest one before it'],
];
// the boards finding B1-11 prints (k018 at 35.Rf6, k023 at 26...Ra8, k111 from move 39 with its 11 men), each with moves that are legal there; the mover's second move is the slip
const BOARDS=[
  ['k018\'s board at 35.Rf6, six pieces','r7/1p3q1k/2nQ2R1/3p4/3P4/p1P5/3B1PPP/6K1 w - - 0 35','35. Rg3 Ra6 36. Qd7 Qxd7 0-1',2,'Most of your trouble came in the endgame.','0-1'],
  ['k023\'s board at 26...Ra8, a rook and bishop ending','5rk1/2p2pp1/1b4p1/8/6P1/4P1KP/Br3P2/R2R4 b - - 0 26','26... Ra8 27. Bd5 Rxa1 28. Rxa1 Rb5 1-0',2,'Most of your trouble came in the endgame.','1-0'],
  ['a game pasted from move 39 with 11 men on (k111)','kb6/pq6/8/8/1Q6/4PNPP/5PK1/8 w - - 0 39','39. Qc4 a6 40. Qf4 Bxf4 41. exf4 Qb5 0-1',2,'Most of your trouble came in the endgame. The toughest moment was 40.Qf4','0-1'],
];
process.on('unhandledRejection',(e)=>L.note('a promise was left unhandled: '+String(e&&e.message||e).slice(0,120)));
const ONLY=process.env.CT_G564_ONLY||'',on=(k)=>!ONLY||ONLY===k;
L.run(async()=>{
  if(ONLY)L.note('564 NARROWED by CT_G564_ONLY='+ONLY+': '+(ONLY==='games'?'the takes of the recorded games only - the set-up boards did NOT run':'the set-up boards only - the takes of the recorded games did NOT run'));
  if(on('games')){
  const games=AG.ids().map(audit);const {P,D}=T.load();for(const url of Object.keys(D.games)){const g=his(url,D.games[url],P[D.games[url].gi]);if(g)games.push(g);}
  // every take, with this file's own count of that side's Mistakes and Blunders by part
  const rows=[];for(const g of games)for(const uc of (g.uc?[g.uc]:[null,'w','b'])){const t=take(g.rv,uc),parts=partsOf(g.rv),n=[0,0,0],at=[];
    g.rv.analysis.forEach((a,i)=>{if(uc&&g.rv.positions[i].turn!==uc)return;const lb=a&&a.cls&&a.cls.label;if(lb==='Blunder'||lb==='Mistake'){n[parts[i]]++;at.push(i);}});
    const tot=n[0]+n[1]+n[2];let top=0;for(let k=1;k<3;k++)if(n[k]>n[top])top=k;const one=tot>0&&n[top]*3>=tot*2;const r=readTake(t);
    const ti=r.tough?g.rv.plies.findIndex((p,k)=>AG.name(E,g.rv,k).replace(/[+#]$/,'')===r.tough):-1;
    rows.push({g,uc,t,n,tot,top,one,r,ti,tp:ti>=0?parts[ti]:-1,parts,at,who:g.id.slice(-12)+' '+(uc||'no side')});}
  for(const x of rows)L.note('take '+x.who+' ['+x.n.join('/')+' by part] '+x.t);   // all 58, for whoever reads the log: the second reader of RV85 among them
  const withSlips=rows.filter(x=>x.tot>0),show=(x)=>x.who+' ['+x.n.join('/')+'] "'+x.t.slice(0,70)+'"';
  L.say(games.length>=46&&rows.length>=58&&withSlips.length>=40,'TC-RV84a PRECONDITION his 40 games and the audit\'s six are read as reviews and their takes are there ('+games.length+' games, '+rows.length+' takes, '+withSlips.length+' of a side with a Mistake or a Blunder)',{games:games.length,takes:rows.length});
  // b: the part named is the one two thirds or more of the slips fell in, counted here
  const named=withSlips.filter(x=>x.r.part>=0),wrong=named.filter(x=>!(x.one&&x.r.part===x.top));
  L.say(named.length>=25&&wrong.length===0,'TC-RV84b every take that names a part names the one in which, counted here on the boards, two thirds or more of that side\'s Mistakes and Blunders were made ('+wrong.length+' of '+named.length+' do not'+(wrong.length?': '+wrong.slice(0,3).map(show).join('; '):'')+')',wrong.slice(0,8).map(show));
  const by=[0,1,2].map(k=>named.filter(x=>x.r.part===k&&x.one&&x.top===k).length);
  L.say(by[0]>=3&&by[1]>=10&&by[2]>=3,'TC-RV84b DENOMINATOR each part is named, rightly, by some take: the opening '+by[0]+', the middlegame '+by[1]+', the endgame '+by[2],by);
  // c: the finding itself
  const before=(x,i)=>!x.g.rv.positions.slice(0,i+1).some(p=>men(E.toFEN(p)).big<=6);   // no board up to that move had six pieces or fewer
  const endWrong=named.filter(x=>x.r.part===2&&x.at.filter(i=>before(x,i)).length*3>x.tot),openWrong=named.filter(x=>x.r.part===0&&x.at.filter(i=>x.parts[i]>0).length*3>x.tot);
  L.say(named.filter(x=>x.r.part===2).length>=3&&endWrong.length===0&&openWrong.length===0,'TC-RV84c no take says "the endgame" of slips made with more than six pieces on, and none says "the opening" of slips made after it ('+endWrong.length+' and '+openWrong.length+(endWrong.length+openWrong.length?': '+endWrong.concat(openWrong).slice(0,3).map(show).join('; '):'')+')',endWrong.concat(openWrong).slice(0,8).map(show));
  // d: spread out, no part is named; in one part, it is
  const spread=withSlips.filter(x=>!x.one),saidOfSpread=spread.filter(x=>x.r.part>=0),silent=withSlips.filter(x=>x.one&&x.r.part<0);
  L.say(spread.length>=5&&saidOfSpread.length===0,'TC-RV84d slips spread over the game name no part ('+saidOfSpread.length+' of '+spread.length+' takes whose slips are under two thirds in any one part name one'+(saidOfSpread.length?': '+saidOfSpread.slice(0,3).map(show).join('; '):'')+')',saidOfSpread.slice(0,8).map(show));
  L.say(withSlips.length-spread.length>=25&&silent.length===0,'TC-RV84d (must still) and slips that fell in one part name it ('+silent.length+' of '+(withSlips.length-spread.length)+' are silent'+(silent.length?': '+silent.slice(0,3).map(show).join('; '):'')+')',silent.slice(0,8).map(show));
  // e: the words that follow agree with the part named
  const both=named.filter(x=>x.r.tough&&x.ti>=0),same=both.filter(x=>x.tp===x.r.part),other=both.filter(x=>x.tp!==x.r.part);
  const badSame=same.filter(x=>x.r.how!=='was'),badOther=other.filter(x=>!(x.r.own===x.tp&&x.r.how===(x.tp<x.r.part?'earlier':'later')));
  L.say(same.length>=20&&badSame.length===0,'TC-RV84e a toughest moment of the part named is said with "was" ('+badSame.length+' of '+same.length+' are not'+(badSame.length?': '+badSame.slice(0,3).map(show).join('; '):'')+')',badSame.slice(0,8).map(show));
  L.say(other.length>=1&&badOther.length===0,'TC-RV84e a toughest moment of another part says so and names its own, read here: "came earlier" or "came later", in that part ('+other.length+' takes'+(other.length?', as '+other[0].who+': "'+other[0].t.slice(0,110)+'"':'')+'; wrong: '+(badOther.slice(0,3).map(show).join('; ')||'none')+')',badOther.slice(0,8).map(show));
  const loose=withSlips.filter(x=>x.r.part<0&&/The toughest moment came/.test(x.t));
  L.say(loose.length===0,'TC-RV84e (must not) a take that names no part does not say "came earlier" or "came later" ('+loose.length+')',loose.slice(0,5).map(show));
  // f: his own games, by name
  const mine=(id)=>rows.find(x=>x.g.id===id);
  {const x=mine('996009534'),least=x?Math.min(...x.g.rv.positions.map(p=>men(E.toFEN(p)).big)):-1;
    L.say(!!x&&least>6&&x.r.part===1&&/^Most of your trouble came in the middlegame\./.test(x.t),'TC-RV84f his game 996009534 never has six pieces or fewer on (the fewest: '+least+') and its five slips came with more: "'+(x?x.t.slice(0,96):'not read')+'" (it said the endgame)',x&&x.t);}
  for(const [id,want,why] of HIS){const x=mine(id);L.say(!!x&&x.t.indexOf(want)===0,'TC-RV84f his game '+id+' ('+why+'): "'+(x?x.t.slice(0,want.length+24):'not read')+'"'+(x&&x.t.indexOf(want)===0?'':' - expected it to start "'+want+'"'),x&&x.t);}
  }
  if(!on('boards'))return;
  // g: the boards the finding prints, each as a game set up there with one Blunder
  for(const [what,fen,moves,bad,want,result] of BOARDS){const s=setUp(fen,moves,bad,result);
    L.say(s.ok&&s.t.indexOf(want)===0,'TC-RV84g '+what+': "'+s.t.slice(0,want.length+30)+'"'+(s.ok&&s.t.indexOf(want)===0?'':' - expected "'+want+'"')+(s.ok?' ('+s.big[bad]+' pieces besides kings and pawns at that move)':''),s.t);}
  // h: queens off alone is not an endgame
  {const s=setUp('2r2rk1/pp2bppp/2n1pn2/3p4/3P4/2N1PN2/PP2BPPP/2R2RK1 w - - 0 30','30. Rc2 Rc7 31. Ne5 Nxe5 32. dxe5 Nd7 0-1',2),want='Most of your trouble came in the middlegame.';
    L.say(s.ok&&s.big[2]===10&&s.t.indexOf(want)===0,'TC-RV84h set up at move 30 with the queens off and '+(s.ok?s.big[2]:'?')+' other pieces on, the slip is of the middlegame: "'+s.t.slice(0,70)+'"',s.t);}
  // i: RV74's four
  {const ROOK='8/5pk1/6p1/3r4/3P4/4K1P1/5P2/R7 w - - 0 ';   /* gate 535's own board (TC-RV74e) */const C=[['a rook ending set up at move 41',ROOK+'41','41. Ra7 Rb5 42. d5 Rxd5 43. Ra4 Rb5 0-1','Most of your trouble came in the endgame. The toughest moment was 42.d5 (a game-deciding swing).'],
      ['the same from a photo, numbered from 1',ROOK+'1','1. Ra7 Rb5 2. d5 Rxd5 3. Ra4 Rb5 0-1','Most of your trouble came in the endgame. The toughest moment was 2.d5 (a game-deciding swing).'],
      ['a middlegame from a photo','r4rk1/ppp2ppp/2n1bq2/3p4/3P4/2N1PN2/PPQ2PPP/R3K2R w KQ - 0 1','1. O-O Rad8 2. b4 Nxb4 3. Qe2 0-1','Most of your trouble came in the middlegame. The toughest moment was 2.b4 (a game-deciding swing).'],
      ['a lesson\'s position after 2...Nc6','r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3','3. Bc4 Nf6 4. Ng5 Bc5 5. d3 0-1','Most of your trouble came in the opening. The toughest moment was 4.Ng5 (a game-deciding swing).']];
    const got=C.map(([what,fen,moves,want])=>{const s=setUp(fen,moves,2);return [what,s.t,want];}),off=got.filter(x=>x[1]!==x[2]);
    L.say(off.length===0,'TC-RV84i (must still) RV74\'s four set-up games read as they did: the rook ending at move 41 and from a photo, a middlegame from a photo, a lesson\'s opening ('+(off.length?off.map(x=>x[0]+': "'+x[1]+'"').join('; '):'all four to the letter')+')',got);}
  // j: a part that is over does not come back
  {const q=setUp('8/P3r2k/5n2/2b5/8/5N2/6BK/1R6 w - - 0 50','50. a8=Q Re2 51. Qc6 Rxg2+ 52. Kxg2 Bd4 0-1',2),want='Most of your trouble came in the endgame.';
    L.say(q.ok&&q.big[0]===6&&q.big[2]===7&&partOfBoard(E.toFEN(q.rv.positions[2]))===1&&q.t.indexOf(want)===0,'TC-RV84j a pawn that queens makes no middlegame of an ending: six pieces, then seven with the new queen, and the slip made then is of the endgame'+(q.ok?' ('+q.big.slice(0,4).join(', ')+' pieces by half move)':'')+': "'+q.t.slice(0,60)+'"',q.t);
    // all eight knights and bishops come out with the kings still at home, which ends the opening; then both sides take a knight home again, and that board alone reads as an opening once more
    const k=setUp('','1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. Nc3 Nf6 5. d3 d6 6. Be3 Be6 7. Ng1 Ng8 8. Nf3 Nf6 9. h3 h6 10. a3 a6 1-0',14,'1-0'),wantK='Most of your trouble came in the middlegame.';
    L.say(k.ok&&k.parts[5]===0&&k.parts[12]===1&&k.big[14]===14&&partOfBoard(E.toFEN(k.rv.positions[14]))===0&&k.t.indexOf(wantK)===0,'TC-RV84j a knight that goes home again does not bring the opening back: the board of the slip alone reads as an opening, and it is of the middlegame'+(k.ok?' (the part by half move: '+k.parts.slice(0,17).join('')+')':'')+': "'+k.t.slice(0,62)+'"',k.t);}
},'564-coachs-take-reads-the-part-of-the-game-off-the-board');
