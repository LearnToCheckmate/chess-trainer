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
// take opened "Most of your trouble came in the endgame" and it counted moves to say so: up to 8 the opening, up to 25 the middlegame, the rest the endgame. So an attack with queens,
// rooks and bishops on was "the endgame" from move 26, and a rook and bishop ending that began at move 14 "the middlegame". It tells him what to study. Now the board says it, at the
// move each slip was made (chess.jsx boardPart, revParts):
//   the endgame     six pieces or fewer besides kings and pawns, both sides together;
//   the opening     eleven or more of those fourteen still on, and both sides still bringing pieces out: each has a knight or bishop on its first square or its king on its own,
//                   and between them at least three of these;
//   the middlegame  the rest. A part that is over does not come back.
// A part is named where two thirds or more of his Mistakes and Blunders fell in it; spread over the game, none is named.
// RE-KEYED RV85 (batch 18, B12; jobs/coachs-take-leads-with-the-move-that-mattered-2026-12-23): the take leads with the move that mattered now, and the part is one of the things its second line may
// say his slips had in common, with the count ("Four of your five mistakes and blunders came in the middlegame."): two at least, and only where they had nothing dearer in common. So the reading of
// the board is held on every board of the 46 games (b), and the sentence wherever a take says it. The words that joined the part to the toughest moment ("came earlier, in the opening") are gone.
//
// NOT THE SAME OBJECT TWICE (CLAUDE.md): the part of every board is read HERE, from the board's FEN text, with this file's own count of the men and its own memory of the parts
// already over - never with the app's boardPart or revParts. What is taken from the app is the take's words, the grade it shows for each move, and the move it calls the toughest.
//  TC-RV84a PRECONDITION his 40 games and the audit's six are read as reviews, and their takes are there (58: his from his side, the audit's in three voices).
//  TC-RV84b on every board of the 46 games the app reads the part this file reads, and each part has its boards; and every take that names a part names the one in which, counted here, two thirds
//           or more of that side's Mistakes and Blunders were made; each of the three parts is named by some take (its own line: a part nobody names is not shown right).
//  TC-RV84c (the finding itself) no take says "the endgame" of slips made with more than six pieces on, and none says "the opening" of slips made after a side had its pieces out.
//  TC-RV84d slips spread over the game name no part: no take whose slips are, counted here, under two thirds in any one part names one; and (must still) where two or more fell in one part a take
//           says it, or something dearer they had in common.
//  TC-RV84e the count is right: "four of your five mistakes and blunders" are, counted here, five of that side, four of them made in that part, and called by the names they are graded.
//  TC-RV84f his game 996009534 named "the endgame" and never has six pieces or fewer on: it names the middlegame. Three more of his games: the part their slips came in, read by the app
//           and here, and two of them to the letter.
//  TC-RV84g set up from the boards the finding prints (k018 at 35.Rf6, k023 at 26...Ra8, k111 at move 39 with its 11 men), two blunders each: each is the endgame. (must still: RV74 read a set-up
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
const take=(rv,uc)=>{rv.summary.userColor=uc;return typeof E.takeParts==='function'?E.takeParts(rv,'').join(' '):'NO takeParts in this source';};
// what a take says of a part: which (0, 1, 2, or -1 for none), how many of how many, and what it calls them. 'Both of your mistakes', 'All six of your mistakes and blunders', 'Four of your five blunders',
// 'Your mistake and your blunder both'
const NUM={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
function readTake(t){const m=/(?:^|\. )([A-Z][^.]*) came in (the opening|the middlegame|the endgame)\./.exec(t);if(!m)return {part:-1,some:0,all:0,what:''};const O='(?:your|their|White.s|Black.s)',w='(mistakes and blunders|mistakes|blunders)';let q;
  const r=(q=new RegExp('^Both of '+O+' '+w+'$').exec(m[1]))?[2,2,q[1]]:(q=new RegExp('^All (\\w+) of '+O+' '+w+'$').exec(m[1]))?[NUM[q[1]],NUM[q[1]],q[2]]:(q=new RegExp('^(\\w+) of '+O+' (\\w+) '+w+'$').exec(m[1]))?[NUM[q[1].toLowerCase()],NUM[q[2]],q[3]]:/^(?:Your|Their|White.s|Black.s) mistake and (?:your |their )?blunder both$/.test(m[1])?[2,2,'mistakes and blunders']:[0,0,m[1]];
  return {part:NAME.indexOf(m[2]),some:r[0],all:r[1],what:r[2]};}
// a game set up from a board: the mover's move at half move `bad` and the one before it are its Blunders, the later one the dearer (the take needs the grades, not the engine), every other move Best
const START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';
function setUp(fen,moves,bad,result){const txt='[White "A"]\n[Black "B"]\n[Result "'+(result||'0-1')+'"]\n'+(fen?'[SetUp "1"]\n[FEN "'+fen+'"]\n':'')+'\n'+moves,st=fen?E.pgnStart(txt):{game:undefined,plyBase:0},G=E.loadSANs(E.parsePGN(txt),st.game);
  if(!G.ok)return {ok:false,t:'the moves could not be read: '+moves,p:[]};const uc=G.positions[bad].turn,s=uc==='w'?1:-1,ev=(i)=>i<bad-2?0:i<bad?-1.6*s:-5*s;   // the score after half move i
  const an=G.plies.map((p,i)=>i===bad||i===bad-2?{cls:{label:'Blunder'},loss:i===bad?340:160,wdrop:i===bad?40:12,evalBefore:i?ev(i-1):0,evalAfter:ev(i),bestMove:null,bestSan:''}:{cls:{label:'Best'},loss:0,wdrop:0,evalBefore:i?ev(i-1):0,evalAfter:ev(i)});
  const rv={analysis:an,plies:G.plies,positions:G.positions,plyBase:st.plyBase||0,headers:{Result:result||'0-1'},summary:{w:{moves:4,counts:{}},b:{moves:4,counts:{}},userColor:uc,book:0}},t=take(rv,uc);
  return {ok:true,rv,uc,t,parts:partsOf(rv),big:G.positions.map(p=>men(E.toFEN(p)).big),at:readTake(t).part};}
// three more of his games: [id, the part its slips came in (-1: spread over the game), what stood there before RV84, words that must be in the take, or '']
const HIS=[
  ['174300993606',2,'it said the middlegame, two slips and two by the move numbers; on the board three of his four came in the ending',''],
  ['173941014600',-1,'it said the endgame; three of his slips came in the middlegame and three in the ending, so no part is named',''],
  ['174295089198',2,'two of his three slips came in the ending, the costliest one before it',''],
];
// the boards finding B1-11 prints (k018 at 35.Rf6, k023 at 26...Ra8, k111 from move 39 with its 11 men), each with moves that are legal there; the mover's first two moves are the slips
const BOARDS=[
  ['k018\'s board at 35.Rf6, six pieces','r7/1p3q1k/2nQ2R1/3p4/3P4/p1P5/3B1PPP/6K1 w - - 0 35','35. Rg3 Ra6 36. Qd7 Qxd7 0-1',2,'0-1'],
  ['k023\'s board at 26...Ra8, a rook and bishop ending','5rk1/2p2pp1/1b4p1/8/6P1/4P1KP/Br3P2/R2R4 b - - 0 26','26... Ra8 27. Bd5 Rxa1 28. Rxa1 Rb5 1-0',2,'1-0'],
  ['a game pasted from move 39 with 11 men on (k111)','kb6/pq6/8/8/1Q6/4PNPP/5PK1/8 w - - 0 39','39. Qc4 a6 40. Qf4 Bxf4 41. exf4 Qb5 0-1',2,'0-1'],
];
process.on('unhandledRejection',(e)=>L.note('a promise was left unhandled: '+String(e&&e.message||e).slice(0,120)));
const ONLY=process.env.CT_G564_ONLY||'',on=(k)=>!ONLY||ONLY===k;
L.run(async()=>{
  if(ONLY)L.note('564 NARROWED by CT_G564_ONLY='+ONLY+': '+(ONLY==='games'?'the takes of the recorded games only - the set-up boards did NOT run':'the set-up boards only - the takes of the recorded games did NOT run'));
  if(on('games')){
  const games=AG.ids().map(audit);const {P,D}=T.load();for(const url of Object.keys(D.games)){const g=his(url,D.games[url],P[D.games[url].gi]);if(g)games.push(g);}
  // every take, with this file's own count of that side's Mistakes and Blunders by part
  // the side a take speaks of: his, or in a pasted game the side whose move it names first (the slip that cost the most)
  const rows=[];for(const g of games)for(const uc of (g.uc?[g.uc]:[null,'w','b'])){const t=take(g.rv,uc),parts=partsOf(g.rv),n=[0,0,0],at=[],lab=[],m1=(/^\d+\.(\.\.)?/.exec(t)||[]),side=uc||(m1[0]?(m1[1]?'b':'w'):'w');
    g.rv.analysis.forEach((a,i)=>{if(g.rv.positions[i].turn!==side)return;const lb=E.effLabel(a.cls,i,g.rv.summary.book||0);if(lb==='Blunder'||lb==='Mistake'){n[parts[i]]++;at.push(i);lab.push(lb);}});
    const tot=n[0]+n[1]+n[2];let top=0;for(let k=1;k<3;k++)if(n[k]>n[top])top=k;const one=tot>1&&n[top]*3>=tot*2;
    rows.push({g,uc,side,t,n,tot,top,one,r:readTake(t),app:typeof E.revParts==='function'?E.revParts(g.rv):[],parts,at,lab,common:typeof E.takeParts==='function'?E.takeParts(g.rv,'').length===3:false,who:g.id.slice(-12)+' '+(uc||'no side')});}
  for(const x of rows)L.note('take '+x.who+' ['+x.n.join('/')+' by part] '+x.t);   // all 58, for whoever reads the log
  const withSlips=rows.filter(x=>x.tot>1),show=(x)=>x.who+' ['+x.n.join('/')+'] "'+x.t.slice(0,130)+'"';
  L.say(games.length>=46&&rows.length>=58&&withSlips.length>=30,'TC-RV84a PRECONDITION his 40 games and the audit\'s six are read as reviews and their takes are there ('+games.length+' games, '+rows.length+' takes, '+withSlips.length+' of a side with two Mistakes or Blunders or more)',{games:games.length,takes:rows.length});
  // b: every board; then the part a take names is the one two thirds or more of the slips fell in, counted here
  {let boards=0,off=0;const by=[0,0,0],few=[];for(const g of games){const mine=partsOf(g.rv),app=typeof E.revParts==='function'?E.revParts(g.rv):[];mine.forEach((k,i)=>{boards++;by[k]++;if(app[i]!==k){off++;if(few.length<4)few.push(g.id+' after half move '+i+': '+NAME[app[i]]+', read here '+NAME[k]);}});}
    L.say(boards>=2500&&by.every(n=>n>=100)&&off===0,'TC-RV84b on every board of the '+games.length+' games the app reads the part of the game this file reads ('+boards+' boards: '+by.join(', ')+' in the opening, the middlegame and the endgame; '+off+' differ'+(few.length?': '+few.join('; '):'')+')',few);}
  const named=rows.filter(x=>x.r.part>=0),wrong=named.filter(x=>!(x.one&&x.r.part===x.top));
  L.say(named.length>=8&&wrong.length===0,'TC-RV84b every take that names a part names the one in which, counted here on the boards, two thirds or more of that side\'s Mistakes and Blunders were made ('+wrong.length+' of '+named.length+' do not'+(wrong.length?': '+wrong.slice(0,3).map(show).join('; '):'')+')',wrong.slice(0,8).map(show));
  const by=[0,1,2].map(k=>named.filter(x=>x.r.part===k&&x.one&&x.top===k).length);
  L.say(by[0]>=1&&by[1]>=4&&by[2]>=1,'TC-RV84b DENOMINATOR each part is named, rightly, by some take: the opening '+by[0]+', the middlegame '+by[1]+', the endgame '+by[2],by);
  // c: the finding itself
  const before=(x,i)=>!x.g.rv.positions.slice(0,i+1).some(p=>men(E.toFEN(p)).big<=6);   // no board up to that move had six pieces or fewer
  const endWrong=named.filter(x=>x.r.part===2&&x.at.filter(i=>before(x,i)).length*3>x.tot),openWrong=named.filter(x=>x.r.part===0&&x.at.filter(i=>x.parts[i]>0).length*3>x.tot);
  L.say(by[2]>=1&&by[0]>=1&&endWrong.length===0&&openWrong.length===0,'TC-RV84c no take says "the endgame" of slips made with more than six pieces on, and none says "the opening" of slips made after it ('+endWrong.length+' and '+openWrong.length+(endWrong.length+openWrong.length?': '+endWrong.concat(openWrong).slice(0,3).map(show).join('; '):'')+')',endWrong.concat(openWrong).slice(0,8).map(show));
  // d: spread out, no part is named; in one part, it is, or something dearer
  const spread=withSlips.filter(x=>!x.one),saidOfSpread=spread.filter(x=>x.r.part>=0),silent=withSlips.filter(x=>x.one&&!x.common);
  L.say(spread.length>=5&&saidOfSpread.length===0,'TC-RV84d slips spread over the game name no part ('+saidOfSpread.length+' of '+spread.length+' takes whose slips are under two thirds in any one part name one'+(saidOfSpread.length?': '+saidOfSpread.slice(0,3).map(show).join('; '):'')+')',saidOfSpread.slice(0,8).map(show));
  L.say(withSlips.length-spread.length>=20&&silent.length===0,'TC-RV84d (must still) and where two slips or more fell in one part the take says so, or something dearer they had in common ('+silent.length+' of '+(withSlips.length-spread.length)+' say nothing'+(silent.length?': '+silent.slice(0,3).map(show).join('; '):'')+')',silent.slice(0,8).map(show));
  // e: how many of how many, by the names they are graded
  const count=named.map(x=>{const bl=x.lab.filter(l=>l==='Blunder').length,what=!bl?'mistakes':bl===x.tot?'blunders':'mistakes and blunders';return x.r.some===x.n[x.r.part]&&x.r.all===x.tot&&x.r.what===what?'':show(x)+' - counted here '+x.n[x.r.part]+' of '+x.tot+' '+what;}).filter(Boolean);
  L.say(named.length>=8&&count.length===0,'TC-RV84e the count beside the part is right: as many of that side\'s Mistakes and Blunders, and as many of them made there, as counted here ('+count.length+' of '+named.length+' are wrong'+(count.length?': '+count.slice(0,3).join('; '):'')+')',count.slice(0,6));
  // f: his own games, by name
  const mine=(id)=>rows.find(x=>x.g.id===id);
  {const x=mine('996009534'),least=x?Math.min(...x.g.rv.positions.map(p=>men(E.toFEN(p)).big)):-1;
    L.say(!!x&&least>6&&/ Four of your five mistakes and blunders came in the middlegame\. /.test(x.t),'TC-RV84f his game 996009534 never has six pieces or fewer on (the fewest: '+least+') and its slips came with more: "'+(x?x.t:'not read')+'" (it said the endgame)',x&&x.t);}
  for(const [id,want,why,words] of HIS){const x=mine(id),got=!x?null:!x.one?-1:x.top,app=!x?null:(()=>{const n=[0,0,0];x.at.forEach(i=>{n[x.app[i]]++;});const k=n.indexOf(Math.max(...n));return n[k]*3>=x.tot*2?k:-1;})();
    L.say(!!x&&got===want&&app===want&&(x.r.part<0||x.r.part===want)&&x.t.indexOf(words)>=0,'TC-RV84f his game '+id+' ('+why+'): its slips are of '+(want<0?'no one part':NAME[want])+', by the app\'s reading and by this file\'s ('+(x?x.n.join('/')+' by part, the app '+(app<0?'none':NAME[app]):'not read')+'): "'+(x?x.t:'')+'"',x&&x.t);}
  }
  if(!on('boards'))return;
  // g: the boards the finding prints, each as a game set up there with one Blunder
  for(const [what,fen,moves,bad,result] of BOARDS){const s=setUp(fen,moves,bad,result);
    L.say(s.ok&&s.at===2&&/ Both of your blunders came in the endgame\. Do one lesson from Endgames, in Discover\.$/.test(s.t),'TC-RV84g '+what+': "'+s.t+'"'+(s.ok?' ('+s.big[bad]+' pieces besides kings and pawns at that move)':''),s.t);}
  // h: queens off alone is not an endgame
  {const s=setUp('2r2rk1/pp2bppp/2n1pn2/3p4/3P4/2N1PN2/PP2BPPP/2R2RK1 w - - 0 30','30. Rc2 Rc7 31. Ne5 Nxe5 32. dxe5 Nd7 0-1',2);
    L.say(s.ok&&s.big[2]===10&&s.at===1&&/ Both of your blunders came in the middlegame\. /.test(s.t),'TC-RV84h set up at move 30 with the queens off and '+(s.ok?s.big[2]:'?')+' other pieces on, the slips are of the middlegame: "'+s.t+'"',s.t);}
  // i: RV74's four
  {const ROOK='8/5pk1/6p1/3r4/3P4/4K1P1/5P2/R7 w - - 0 ';   /* gate 535's own board (TC-RV74e) */const C=[['a rook ending set up at move 41',ROOK+'41','41. Ra7 Rb5 42. d5 Rxd5 43. Ra4 Rb5 0-1',2,'42.d5'],
      ['the same from a photo, numbered from 1',ROOK+'1','1. Ra7 Rb5 2. d5 Rxd5 3. Ra4 Rb5 0-1',2,'2.d5'],
      ['a middlegame from a photo','r4rk1/ppp2ppp/2n1bq2/3p4/3P4/2N1PN2/PPQ2PPP/R3K2R w KQ - 0 1','1. O-O Rad8 2. b4 Nxb4 3. Qe2 0-1',1,'2.b4'],
      ['a lesson\'s position after 2...Nc6','r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3','3. Bc4 Nf6 4. Ng5 Bc5 5. d3 0-1',0,'4.Ng5']];
    const got=C.map(([what,fen,moves,part,mv])=>{const s=setUp(fen,moves,2);return [what,s.t,s.at===part&&s.t.indexOf(mv+' ')===0];}),off=got.filter(x=>!x[2]);
    L.say(got.length===4&&off.length===0,'TC-RV84i (must still) RV74\'s four set-up games name the part of their first board and the move by its own number: '+got.map(x=>x[0]+': "'+x[1]+'"').join('; '),off);}
  // j: a part that is over does not come back
  {const q=setUp('8/P3r2k/5n2/2b5/8/5N2/6BK/1R6 w - - 0 50','50. a8=Q Re2 51. Qc6 Rxg2+ 52. Kxg2 Bd4 0-1',2);
    L.say(q.ok&&q.big[0]===6&&q.big[2]===7&&partOfBoard(E.toFEN(q.rv.positions[2]))===1&&q.at===2,'TC-RV84j a pawn that queens makes no middlegame of an ending: six pieces, then seven with the new queen, and the slip made then is of the endgame'+(q.ok?' ('+q.big.slice(0,4).join(', ')+' pieces by half move)':'')+': "'+q.t+'"',q.t);
    // all eight knights and bishops come out with the kings still at home, which ends the opening; then both sides take a knight home again, and that board alone reads as an opening once more
    const k=setUp('','1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. Nc3 Nf6 5. d3 d6 6. Be3 Be6 7. Ng1 Ng8 8. Nf3 Nf6 9. h3 h6 10. a3 a6 1-0',14,'0-1');
    L.say(k.ok&&k.parts[5]===0&&k.parts[12]===1&&k.big[14]===14&&partOfBoard(E.toFEN(k.rv.positions[14]))===0&&k.at===1,'TC-RV84j a knight that goes home again does not bring the opening back: the board of the slip alone reads as an opening, and it is of the middlegame'+(k.ok?' (the part by half move: '+k.parts.slice(0,17).join('')+')':'')+': "'+k.t+'"',k.t);}
},'564-coachs-take-reads-the-part-of-the-game-off-the-board');
