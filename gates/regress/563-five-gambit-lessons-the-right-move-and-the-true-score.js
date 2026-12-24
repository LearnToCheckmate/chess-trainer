'use strict';
// THE ENGINE BRANCH: node only, no browser. No engine is searched here: the rules of the game are the app's own (engine-extract), and that is all these lines need.
// gates/regress/563-five-gambit-lessons-the-right-move-and-the-true-score.js - LS36. TC-LS36-01..TC-LS36-08. FIVE GAMBIT LESSONS TEACH THE RIGHT MOVE, AND TWO MATES HAVE THE NAMES OF WHAT THEY SHOW.
//
// WHY [batch 18, jobs/five-gambit-lessons-teach-the-right-move-and-the-true-score-2026-12-23; the second app audit of 23 Dec 2026, findings B2-01, B2-02, B2-03 and
// B2-08, each checked by a second agent; docs/app-audit-2-lessons]. The Fishing Pole Trap took a queen with mate in one on the board (the only one of the lesson
// lines that passed over a mate), and its last notes gave a reason that was not true. The Nakhmanson, the Halloween's side line and the Rousseau's 4.Nc3 line each
// taught a move that threw the attack away; the Rousseau's 4.d4 plan told the player to castle short where that is not legal; and the lesson named Dovetail Mate
// showed the swallow's tail. What changed: the Fishing Pole ends 8.f3 g3! and mate; the Nakhmanson plays 9.Re1 Be7 10.Rxe4 d6 11.Bg5; the Halloween's side line
// plays 7.Bc4 d5 8.Bxd5 N8e7; the Rousseau's 4.Nc3 line ends 7...e4; the cards and notes say who is ahead; the old mate lesson is named Swallow's Tail Mate, and
// a true Dovetail stands beside it.
//
//   TC-LS36-01  DENOMINATOR every line of the library replays, and the lessons this job names are there with the lines it changed.
//   TC-LS36-02  NO TAUGHT MOVE PASSES OVER A MATE IN ONE: in every line (a lesson's own and its side lines), where the learner's side can mate at once, the move the
//               lesson teaches is a mate. The lines that show what goes wrong are replayed in 01 and are not read here: their moves are not taught.
//   TC-LS36-03  THE FISHING POLE: after 8.f3 g3 White has 20 moves, and Black mates in one after every one of them; the line plays one and mates.
//   TC-LS36-04  THE TWO MATES SHOW THE MATE THEY NAME. Swallow's Tail: the queen mates from the square straight next to the king, and the king's own men stand on
//               the two squares diagonally behind it. Dovetail: the queen mates from a square diagonally next to the king, and its own men stand on the two
//               squares straight beside and behind it, away from her. Each first card gives the other name that belongs to it (the gueridon; Cozio's).
//   TC-LS36-05  THE CASTLING THE ROUSSEAU'S 4.d4 PLAN TELLS: at the end of that line Black may not castle short (and could, without White's c4-bishop), and
//               still has the right to castle long; the plan and the last note say long, and neither says short.
//   TC-LS36-06  WHAT WAS SAVED STAYS WITH ITS LESSON (the app's own re-keying, taken out of chess.jsx): days, the trainer's count and the coach's list under
//               "Dovetail Mate" follow the lesson to its new name; what is saved for the new Dovetail stays its own; no lesson has a name the re-keying moves away
//               from; the lessons that were there keep their places in the library, the new one stands after them; on the Endgames page it is right after the
//               Swallow's Tail; and the four lines whose moves changed keep their names, which is what their days are kept under.
//   TC-LS36-07  WHO IS AHEAD, BY HOW MUCH: every score a card, a plan or a note of these lessons gives ("about a pawn better", "clearly better", "about level", thirteen of them) is the
//               engine's to half a pawn, in the position the words speak of; the moves the words call best are the engine's own choice there; and 4.Bc4, which the Tennison calls the
//               sounder move, leaves White at least half a pawn better off than the lesson's 4.d3.
//   TC-LS36-08  WHAT A TAUGHT MOVE COSTS: of the taught moves of the seven lessons those that cost more than 0.8 of a pawn are the ones in the table COSTS, and each one's own card,
//               plan or note says so (the gambits' first moves, the knight of the Halloween, the Tennison's 4.d3).
// THE ENGINE IS NOT ASKED HERE. Its readings are gates/fixtures/563-engine-depth-18.json: the app's own engine (stockfish-18-lite-single, one thread, depth 18) on each of the 135 positions of
// these lines, made once on 24 Dec 2026 (claude/agents/LS36-557.md has the table). A line whose moves change has a position with no reading, and 07's first line is red until it is read again.
// WHAT IT DOES NOT READ, said plainly: whether a deeper search would say the same. CT_LESSONS names another lessons.js, CT_SRC another chess.jsx and CT_LS36_FX other readings (controls).
// CONTROL-RECORD: e22af547 2026-12-24 total=22 red=17 scope=env:CT_LESSONS=563-the-tree-before.lessons.js how=#557 LS36 (batch 18, B11), THE TREE BEFORE (gates/pairs/breaks/563-the-tree-before.diff put into a copy of lessons.js): the queen taken with mate in one on the board, castle short where it is not legal, the swallow's tail named Dovetail, scores the engine does not share - red in every one of the eight; the real lessons.js 22 of 22 in the same minute
// CONTROL-RECORD: e22af547 2026-12-24 total=22 red=1 scope=env:CT_LESSONS=563-another-lesson-passes-over-a-mate.lessons.js how=#557 LS36 (batch 18, B11), the Scholar's Mate teaches 4.Qf3 with 4.Qxf7# on the board, a lesson the audit did not name - red: TC-LS36-02
// CONTROL-RECORD: e22af547 2026-12-24 total=22 red=1 scope=env:CT_LESSONS=563-a-card-says-level-again.lessons.js how=#557 LS36 (batch 18, B11), the Rousseau's 4.d3 card calls it roughly equal again, no move changed - red: TC-LS36-07
// CONTROL-RECORD: e22af547 2026-12-24 total=22 red=1 scope=env:CT_SRC=563-the-old-days-stay-behind.chess.jsx how=#557 LS36 (batch 18, B11), "Dovetail Mate" taken out of the re-keying, so the days, the trainer's count and the coach's list saved under it belong to no lesson - red: TC-LS36-06
const L=require('../lib');const E=require('../engine-extract.js');const path=require('path'),fs=require('fs');
const LESSONS=path.resolve(process.env.CT_LESSONS||path.join(__dirname,'..','..','lessons.js')),JSX=path.resolve(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'));
const C=(()=>{const w={};new Function('window',fs.readFileSync(LESSONS,'utf8'))(w);return w.CTLESSONS;})();const LIB=[].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]);
const SRC=fs.readFileSync(JSX,'utf8');const sq=(r,c)=>'abcdefgh'[c]+(8-r);
const lesson=(n)=>LIB.find(o=>o.name===n)||null;const lineOf=(o,v)=>!o?null:v?((o.vars||[]).find(x=>x.name===v)||null):o;
// a line replayed: the position before each move, the move, and the position at the end. bad: the first move that cannot be played
const replay=(o,x)=>{let g=(x.fen||o.fen)?E.fromFEN(x.fen||o.fen):E.initGame();const P=[],M=[];let bad=null;for(const s of (x.line||[])){const m=E.findMoveBySAN(g,s);if(!m){bad=s;break;}P.push(g);M.push(m);g=E.makeMove(g,m);}return {P,M,end:g,bad};};
const isMate=(g)=>E.isInCheck(g.board,g.turn)&&E.getStatus(g)==='checkmate';const mates=(g)=>E.getLegal(g).filter(m=>isMate(E.makeMove(g,m)));
const san=(g,m)=>E.toSAN(g,m,E.applyMove(g.board,m));

// ── every line, replayed once ──
const ALL=[];let unplayable=[];
for(const o of LIB)for(const x of [o].concat(o.vars||[],o.fails||[])){if(!Array.isArray(x.line))continue;const r=replay(o,x);if(r.bad)unplayable.push(o.name+(x===o?'':' > '+x.name)+': '+r.bad);ALL.push({o,x,r,wrong:(o.fails||[]).includes(x),name:o.name+(x===o?'':' > '+x.name)});}   // wrong: a line that shows what goes wrong - replayed, but its moves are not taught
// ── TC-LS36-02: a mate in one that the lesson's side has and the lesson does not play ──
const PASSED=[];let taught=0,withMate=0;
for(const a of ALL)if(!a.wrong)a.r.P.forEach((g,i)=>{if(g.turn!==a.o.side)return;taught++;const m=mates(g);if(!m.length)return;withMate++;if(!isMate(E.makeMove(g,a.r.M[i])))PASSED.push(a.name+', move '+(i+1)+' '+a.x.line[i]+' (mate was '+m.map(v=>san(g,v)).join(' or ')+')');});
// ── TC-LS36-03: the Fishing Pole after ...g3 ──
const FP=(()=>{const o=lesson('Fishing Pole Trap');if(!o)return null;const r=replay(o,o),k=o.line.indexOf('g3');if(k<0||r.bad)return {line:o.line.join(' '),k};const g=E.makeMove(r.P[k],r.M[k]);   // White to move
  const replies=E.getLegal(g).map(m=>({m:san(g,m),mate:mates(E.makeMove(g,m)).length}));return {k,before:o.line.slice(k-1,k+1).join(' '),n:replies.length,holes:replies.filter(x=>!x.mate).map(x=>x.m),end:isMate(r.end),last:o.line[o.line.length-1],line:o.line.join(' ')};})();
// ── TC-LS36-04: the shape of a queen's mate ──
// the queen that mates and the mated king; front: she stands straight next to him; diag: diagonally next to him. The two squares named are the ones behind him, seen from her.
const shape=(o)=>{if(!o||!o.fen)return null;const r=replay(o,o);if(r.bad||!isMate(r.end))return {mate:false};const g=r.end,k=E.findKing(g.board,g.turn),m=r.M[r.M.length-1],q=g.board[m.tr][m.tc],kr=k[0],kc=k[1],dr=m.tr-kr,dc=m.tc-kc;
  const own=(rr,cc)=>rr>=0&&rr<8&&cc>=0&&cc<8&&!!g.board[rr][cc]&&g.board[rr][cc].c===g.turn?sq(rr,cc):null;
  const next=Math.abs(dr)<=1&&Math.abs(dc)<=1,front=next&&(dr===0)!==(dc===0),diag=next&&dr!==0&&dc!==0;
  const behind=front?(dr!==0?[own(kr-dr,kc-1),own(kr-dr,kc+1)]:[own(kr-1,kc-dc),own(kr+1,kc-dc)]):diag?[own(kr-dr,kc),own(kr,kc-dc)]:[];
  return {mate:true,queen:!!q&&q.t==='q',king:sq(kr,kc),at:sq(m.tr,m.tc),front,diag,behind};};
const SW=lesson("Swallow's Tail Mate"),DV=LIB.find(o=>/^Dovetail Mate\b/.test(o.name))||null,sw=shape(SW),dv=shape(DV);
// ── TC-LS36-05: the end of the Rousseau's 4.d4 line ──
const R4=(()=>{const o=lesson('Rousseau Gambit'),x=lineOf(o,"Stockfish's best (4.d4)");if(!x)return null;const r=replay(o,x);if(r.bad)return null;const g={...r.end,turn:'b',ep:null};
  const short=(h)=>E.getLegal(h).some(m=>h.board[m.fr][m.fc].t==='k'&&m.tc-m.fc===2);const b=E.cloneB(g.board);let bishop=null;for(let rr=0;rr<8;rr++)for(let cc=0;cc<8;cc++){const p=b[rr][cc];if(p&&p.c==='w'&&p.t==='b'&&sq(rr,cc)==='c4'){bishop='c4';b[rr][cc]=null;}}
  return {short:short(g),withoutBishop:short({...g,board:b}),bishop,longRight:!!(g.castling&&g.castling.bQ),plans:String(x.plans||''),note:String((x.notes||[])[x.line.length-1]||'')};})();
// ── TC-LS36-06: the app's own re-keying and page order, as chess.jsx has them ──
const APP=(()=>{try{const a=SRC.indexOf('const LIB_RENAMED='),b=SRC.indexOf('const shiftLastLesson=',a),g0=SRC.indexOf('const groupOf='),g1=SRC.indexOf('const _libOrd=',g0);if(a<0||b<0||g0<0||g1<0)return null;
  const M=new Function('LIB',SRC.slice(a,b)+';return {migLearnProg,migTrain,migSlate,LIB_RENAMED};')(LIB),G=new Function('LIB',SRC.slice(g0,g1)+';return {libGroups};')(LIB);return {...M,...G};}catch(e){return {err:String(e&&e.message||e)};}})();
const KEPT=[['Fishing Pole Trap',null],['Nakhmanson Gambit',null],['Halloween Gambit','Critical (5...Ng6 6.e5)'],['Rousseau Gambit','Popular mistake (4.Nc3)']];
// the places the lessons had in the library before this job (LIB indexes, which ct_lastlesson stores): four pins, the last lesson's among them, and the count
// LS42 (#557, batch 18, B9): fourteen lessons are a line of another now, so the numbers after them are lower (148, 165, 161 and 166 before); the app moves a stored number once (LIB_IDX_557, gate 590)
const PLACE=[["Swallow's Tail Mate",135],['Queen Mate: the Box Method',151],['Nakhmanson Gambit',147],['Fishing Pole Trap',47]],WERE=152;
// ── TC-LS36-07 and 08: THE ENGINE'S READINGS. Nothing is searched here: the fixture holds the app's own engine (stockfish-18-lite-single, one thread) at depth 18 for every position of the seven lessons'
// lines, by its FEN, in hundredths of a pawn from White's side, and for the few other positions the words speak of. A line whose moves change has a position without a reading, which is a red line: read it again.
const FXF=process.env.CT_LS36_FX||path.join(__dirname,'..','fixtures','563-engine-depth-18.json');
const ENG=(()=>{try{return JSON.parse(fs.readFileSync(FXF,'utf8'));}catch(e){return null;}})();
const SEVEN=['Rousseau Gambit','Englund Gambit','Englund Gambit: Rosen Trap','Fishing Pole Trap','Nakhmanson Gambit','Halloween Gambit','Tennison Gambit'];
// a position's reading in pawns from White's side; a mate is 99; null: there is none
const pawns=(g)=>{const q=ENG&&ENG.positions&&ENG.positions[E.toFEN(g)];if(!q)return null;if(q.over)return q.over==='checkmate'?(g.turn==='w'?-99:99):0;return q.mateForWhite!=null?(q.mateForWhite>0?99:-99):q.white/100;};
const at=(name,line,n,extra)=>{const o=lesson(name),x=lineOf(o,line);if(!x)return null;let g=E.initGame();const L0=x.line.slice(0,n==null?x.line.length:n).concat(extra||[]);for(const s of L0){const m=E.findMoveBySAN(g,s);if(!m)return null;g=E.makeMove(g,m);}return g;};
const textOf=(name,line,place)=>{const x=lineOf(lesson(name),line);if(!x)return '';return place==='card'?String(x.idea||''):place==='plan'?String(x.plans||''):String((x.notes||[])[place-1]||'');};
// THE SCORES THE WORDS GIVE: [lesson, line, where (card, plan or the note's number), the words, the positions they speak of (moves played; null the end), from, to] - pawns from White's side.
// 'about a pawn' is 1, 'a pawn or more' and 'clearly better' 1 and up, 'better' 0.5 and up, 'about level' 0. The reading may be half a pawn off either end.
const SAID=[
  ['Rousseau Gambit',null,'plan',/the two best moves, where White comes out about a pawn better/,[['Rousseau Gambit',"Stockfish's best (4.d4)"],['Rousseau Gambit','Solid best (4.d3)']],1,1],
  ['Rousseau Gambit','White grabs the pawn (4.exf5)',14,/Black is clearly better/,[null],-3,-1],
  ['Rousseau Gambit','Popular mistake (4.Nc3)',14,/Black is clearly better/,[null],-3,-1],
  ['Rousseau Gambit',"Stockfish's best (4.d4)",'card',/a pawn up, but your king is still in the middle, and that counts for more: White is better/,[null],0.5,3],   // the second reader's words (B8, 24 Dec): 'a pawn up' and 'about a pawn better' in one breath read as a contradiction
  ['Rousseau Gambit',"Stockfish's best (4.d4)",'plan',/you're a pawn up, but White is better/,[null],0.5,3],
  ['Rousseau Gambit',"Stockfish's best (4.d4)",16,/Black is a pawn up, but he cannot castle short, and White is better/,[null],0.5,3],
  ['Rousseau Gambit','Solid best (4.d3)','card',/White is about a pawn better/,[null],1,1],
  ['Rousseau Gambit','Solid best (4.d3)','plan',/White is about a pawn better/,[null],1,1],
  ['Rousseau Gambit','Solid best (4.d3)',12,/White is about a pawn better/,[null],1,1],
  ['Englund Gambit',null,'plan',/With best play \(6\.Nc3\) White is clearly better/,[11,null],1,3],
  ['Englund Gambit: Rosen Trap',null,'plan',/If White does not fall for it you are a pawn or more behind/,[6,8],1,3],
  ['Halloween Gambit','Critical (5...Ng6 6.e5)',16,/Black is better/,[null],-3,-0.5],
  ['Nakhmanson Gambit',null,21,/About level by the engine/,[null],0,0],
];
// THE MOVES THE WORDS CALL BEST, against the engine's own choice in that position: [lesson, line, moves played, its move, where, the words]
const BEST=[
  ['Rousseau Gambit',"Stockfish's best (4.d4)",9,'d5','plan',/…d5 is the best answer/],
  ['Halloween Gambit','Critical (5...Ng6 6.e5)',13,'d5',14,/Black's best defense/],
];
// and the one they call the sounder: 4.Bc4 in the Tennison leaves White at least half a pawn better off than the lesson's 4.d3
const SOUNDER=[['Tennison Gambit',null,6,'Bc4',7,/4\.Bc4 is the sounder move/],['Tennison Gambit','The sound line (…Nc6)',6,'Bc4',7,/4\.Bc4 is the sounder move/]];
// WHAT A MOVE COSTS, for the taught moves that cost more than 0.8: [lesson, line, move number in the line, where it is said, the words that say it]
const COSTS=[
  ['Englund Gambit',null,2,'card',/Objectively dubious/],
  ['Englund Gambit: Rosen Trap',null,2,'plan',/you are a pawn or more behind, so keep it for blitz/],
  ['Halloween Gambit',null,7,'card',/sacrifice a whole knight on e5 .* Black is objectively better/],
  ['Tennison Gambit',null,3,'card',/Gambit the e-pawn/],
  ['Tennison Gambit',null,7,7,/4\.Bc4 is the sounder move/],
];

module.exports={ALL,PASSED,FP,shape,R4};
if(require.main===module)L.run(async()=>{
  L.note('lessons from '+path.relative(process.cwd(),LESSONS)+', the app from '+path.relative(process.cwd(),JSX));
  const named=['Rousseau Gambit','Englund Gambit','Englund Gambit: Rosen Trap','Fishing Pole Trap','Nakhmanson Gambit','Halloween Gambit','Tennison Gambit',"Swallow's Tail Mate"].filter(n=>!lesson(n));
  L.say(ALL.length>=220&&!unplayable.length&&!named.length&&!!DV&&KEPT.every(([n,v])=>!!lineOf(lesson(n),v)),'TC-LS36-01 node DENOMINATOR '+ALL.length+' lines of '+LIB.length+' lessons replay, and the lessons and lines this job changed are there'+(unplayable.length?' - NOT: '+unplayable.slice(0,4).join('; '):'')+(named.length?' - missing: '+named.join(', '):''),{unplayable:unplayable.slice(0,10),missing:named});
  L.say(taught>=1000&&withMate>=20,'TC-LS36-02 node DENOMINATOR '+taught+' moves are taught to the learner\'s side, and at '+withMate+' of them that side has a mate in one',{taught,withMate});
  L.say(!PASSED.length,'TC-LS36-02 node NO TAUGHT MOVE PASSES OVER A MATE IN ONE: at each of the '+withMate+' the lesson plays a mate'+(PASSED.length?' - NOT '+PASSED.length+': '+PASSED.slice(0,5).join('; '):''),PASSED.slice(0,20));
  L.say(!!FP&&FP.before==='f3 g3'&&FP.n===20&&!FP.holes.length,'TC-LS36-03 node THE FISHING POLE: after 8.f3 g3 White has '+(FP&&FP.n?FP.n+' moves':'20 moves (this line has no 8...g3)')+' and Black mates in one after every one'+(FP&&FP.holes&&FP.holes.length?' - NOT after '+FP.holes.join(', '):''),FP);
  L.say(!!FP&&FP.end&&/#$/.test(FP.last||''),'TC-LS36-03 node and the line plays one of them and mates ('+(FP&&FP.last)+')',FP&&{line:FP.line});
  L.say(!!sw&&sw.mate&&sw.queen&&sw.front&&sw.behind.length===2&&sw.behind.every(Boolean),'TC-LS36-04 node SWALLOW\'S TAIL: the queen mates from the square straight next to the king, and his own men stand on the two squares diagonally behind him',sw);
  L.say(!!dv&&dv.mate&&dv.queen&&dv.diag&&dv.behind.length===2&&dv.behind.every(Boolean),'TC-LS36-04 node DOVETAIL: the queen mates from a square diagonally next to the king, and his own men stand on the two squares straight beside and behind him',dv);
  L.say(!!SW&&!!DV&&/gu[e\u00e9]ridon/i.test(SW.idea||'')&&!/Cozio/i.test(SW.idea||'')&&/Cozio/i.test(DV.idea||'')&&!/gu[e\u00e9]ridon/i.test(DV.idea||''),'TC-LS36-04 node each first card gives its own other name: the gueridon for the swallow\'s tail, Cozio\'s for the dovetail',{swallow:SW&&String(SW.idea).slice(0,60),dovetail:DV&&String(DV.idea).slice(0,60)});
  L.say(!!R4&&!R4.short&&R4.bishop==='c4'&&R4.withoutBishop&&R4.longRight,'TC-LS36-05 node THE ROUSSEAU\'S 4.d4 LINE at its end: Black may not castle short, could without White\'s c4-bishop, and still has the right to castle long',R4&&{short:R4.short,withoutBishop:R4.withoutBishop,longRight:R4.longRight});
  const shortWords=/(?:\u2026|\.\.\.)?\s?(?:0-0|O-O)(?!-)|castle (?:short|kingside)\b/i,says=(t)=>/castle long\b/i.test(t)&&!shortWords.test(t.replace(/cannot castle short/gi,''));
  L.say(!!R4&&says(R4.plans)&&says(R4.note),'TC-LS36-05 node its plan and its last note tell him to castle long, and neither tells him to castle short',R4&&{plans:R4.plans.slice(0,160),note:R4.note});
  const ok=!!APP&&!APP.err;L.say(ok,'TC-LS36-06 node DENOMINATOR chess.jsx has the re-keying of renamed lessons and the pages\' order, and they run on this library',APP&&APP.err);
  if(ok){const day={learned:true,days:['2026-12-01']},mine={learned:true,days:['2026-12-24']},P=APP.migLearnProg({'Dovetail Mate':day,[DV?DV.name:'-']:mine,'Italian Game':day}),T=APP.migTrain({'Dovetail Mate':{learned:true,reps:2,last:1,due:2}}),S=APP.migSlate(['Dovetail Mate','Italian Game']);
    L.say(!P['Dovetail Mate']&&!!P["Swallow's Tail Mate"]&&P["Swallow's Tail Mate"].days.join()==='2026-12-01'&&!!T["Swallow's Tail Mate"]&&T["Swallow's Tail Mate"].reps===2&&!T['Dovetail Mate']&&S.join('|')==="Swallow's Tail Mate|Italian Game",'TC-LS36-06 node the days, the trainer\'s count and the coach\'s list saved under "Dovetail Mate" follow the lesson to "Swallow\'s Tail Mate"',{prog:Object.keys(P),train:Object.keys(T),slate:S});
    L.say(!!DV&&!!P[DV.name]&&P[DV.name].days.join()==='2026-12-24'&&P['Italian Game'].days.join()==='2026-12-01','TC-LS36-06 node what is saved for the new Dovetail lesson, and for any other, stays its own',{dovetail:DV&&P[DV.name]});
    const moved=LIB.filter(o=>APP.LIB_RENAMED[o.name]).map(o=>o.name);L.say(!moved.length,'TC-LS36-06 node no lesson has a name the re-keying moves away from'+(moved.length?' - NOT: '+moved.join(', '):''),moved);
    const eg=[];APP.libGroups('endgames').forEach(g=>g.subs.forEach(s=>eg.push(...s.idxs)));const i=eg.findIndex(j=>LIB[j].name==="Swallow's Tail Mate");
    L.say(i>=0&&!!DV&&LIB[eg[i+1]]===DV&&eg.length===LIB.filter(o=>/endgame/i.test(o.cat)).length,'TC-LS36-06 node on the Endgames page the Dovetail stands right after the Swallow\'s Tail, and every endgame lesson is on the page once ('+eg.length+')',{around:eg.slice(Math.max(0,i-1),i+3).map(j=>LIB[j].name)});}
  const off=PLACE.filter(([n,i])=>!LIB[i]||LIB[i].name!==n).map(([n,i])=>n+' is not at '+i);
  L.say(!off.length&&!!DV&&LIB.indexOf(DV)>=WERE,'TC-LS36-06 node the '+WERE+' lessons that were there keep their places in the library, and the new one stands after them ('+LIB.indexOf(DV)+')'+(off.length?' - NOT: '+off.join('; '):''),{off,at:LIB.indexOf(DV)});
  L.say(KEPT.every(([n,v])=>!!lineOf(lesson(n),v)),'TC-LS36-06 node the four lines whose moves changed keep their names, which their days are kept under',KEPT.map(([n,v])=>n+(v?' > '+v:'')));
  // the engine
  const rows=[],holes=[],seen=new Set();for(const a of ALL)if(SEVEN.includes(a.o.name)&&!a.x.noBook/* LS40 (batch 18): the side lines his own games asked for came later; gate 589 has their moves read by the engine */&&!a.r.bad){[...a.r.P,a.r.end].forEach((g,i)=>{if(pawns(g)==null)holes.push(a.name+' after '+i);});
    // a move that a side line shares with the lesson's own line is one move, and is said where the lesson teaches it first
    a.r.P.forEach((g,i)=>{if(g.turn!==a.o.side)return;const k=a.o.name+'|'+E.toFEN(g)+'|'+a.x.line[i];if(seen.has(k))return;seen.add(k);const p=pawns(g),q=pawns(E.makeMove(g,a.r.M[i])),s=a.o.side==='w'?1:-1;if(p==null||q==null)return;rows.push({l:a.o.name,v:a.x===a.o?null:a.x.name,n:i+1,m:a.x.line[i],was:p,is:q,cost:Math.round(100*(Math.min(10,Math.max(-10,s*p))-Math.min(10,Math.max(-10,s*q))))/100});});}
  L.say(!!ENG&&ENG.depth===18&&!holes.length&&rows.length>=50,'TC-LS36-07 node DENOMINATOR every position of the '+SEVEN.length+' lessons\' lines has the engine\'s reading at depth 18 ('+(ENG?Object.keys(ENG.positions||{}).length:0)+' positions, '+rows.length+' taught moves)'+(holes.length?' - NOT '+holes.length+': '+holes.slice(0,4).join('; '):''),{depth:ENG&&ENG.depth,holes:holes.slice(0,10)});
  const says2=SAID.map(([n,v,w,re,ns,lo,hi])=>{const t=textOf(n,v,w),has=re.test(t),got=(ns||[null]).map(k=>{const g=Array.isArray(k)?at(k[0],k[1],k[2],k[3]):at(n,v,k);return g?pawns(g):null;});return {at:n+(v?' > '+v:'')+', '+(typeof w==='number'?'note '+w:w),words:has?(re.exec(t)||[''])[0]:null,read:got,ok:has&&got.length>0&&got.every(x=>x!=null&&x>=lo-0.5&&x<=hi+0.5)};});
  const badS=says2.filter(x=>!x.ok);L.say(SAID.length>=12&&!badS.length,'TC-LS36-07 node the '+SAID.length+' scores these cards and notes give are the engine\'s, to half a pawn'+(badS.length?' - NOT '+badS.length+': '+badS.slice(0,4).map(x=>x.at+' "'+(x.words||'words not found')+'" reads '+x.read.join(', ')).join('; '):''),says2);
  const bst=BEST.map(([n,v,k,m,w,re])=>{const g=at(n,v,k),q=g&&ENG&&ENG.positions[E.toFEN(g)];return {at:n+(v?' > '+v:'')+' after '+k,words:re.test(textOf(n,v,w)),taught:(lineOf(lesson(n),v)||{line:[]}).line[k],engine:q&&q.best,ok:!!q&&re.test(textOf(n,v,w))&&q.best===m&&lineOf(lesson(n),v).line[k]===m};});
  const snd=SOUNDER.map(([n,v,k,m,w,re])=>{const s=lesson(n)&&lesson(n).side==='w'?1:-1,a=at(n,v,k,[m]),b=at(n,v,k+1),x=a&&pawns(a),y=b&&pawns(b);return {at:n+(v?' > '+v:''),words:re.test(textOf(n,v,w)),[m]:x,taught:y,ok:x!=null&&y!=null&&re.test(textOf(n,v,w))&&s*(x-y)>=0.5};});
  L.say(bst.concat(snd).every(x=>x.ok),'TC-LS36-07 node the moves the words call best are the engine\'s choice, and 4.Bc4, which the Tennison calls the sounder move, is at least half a pawn better than its 4.d3'+(bst.concat(snd).filter(x=>!x.ok).map(x=>' - NOT '+x.at).join('')),bst.concat(snd));
  const dear=rows.filter(x=>x.cost>0.8),unsaid=dear.filter(x=>{const c=COSTS.find(q=>q[0]===x.l&&q[1]===x.v&&q[2]===x.n);return !c||!c[4].test(textOf(x.l,x.v,c[3]));}),idle=COSTS.filter(q=>!dear.some(x=>q[0]===x.l&&q[1]===x.v&&q[2]===x.n));
  L.say(!!ENG&&dear.length>0&&!unsaid.length,'TC-LS36-08 node of these moves '+dear.length+' cost more than 0.8 of a pawn, and each one\'s own words say so'+(unsaid.length?' - NOT '+unsaid.length+': '+unsaid.slice(0,5).map(x=>x.l+(x.v?' > '+x.v:'')+' '+x.n+' '+x.m+' ('+x.was+' to '+x.is+')').join('; '):''),dear.map(x=>x.l+(x.v?' > '+x.v:'')+' '+x.n+' '+x.m+': '+x.cost));
  L.say(!idle.length,'TC-LS36-08 node and every move on the list of those is still one of them'+(idle.length?' - NOT: '+idle.map(q=>q[0]+' '+q[2]).join('; '):''),idle.map(q=>q.slice(0,3)));
},'563-five-gambit-lessons-the-right-move-and-the-true-score');
