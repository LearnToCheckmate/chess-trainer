'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: the engine half starts the repository's own Stockfish (stockfish-18-lite-single.js, one thread, depth 18) as gates 136 and 588 do; the
// screen half passes ct_pool '3' on every launch and reads no engine number.
// gates/regress/589-three-lessons-go-on-where-his-games-begin.js - LS40. TC-LS40a..TC-LS40s. THE COLLE, THE ROSEN TRAP AND THE ROUSSEAU GO ON WHERE REAL GAMES BEGIN, AND A LESSON'S FIRST
// CARD SAYS HOW HIS OWN GAMES WENT.
//
// WHY [batch 18 #557, seat B11; jobs/his-three-main-openings-go-on-where-his-games-begin-2026-12-23; his answer A on question 286, 23 Dec 2026, with its picture; the second app audit's
// B2-09 and its recheck]. The Colle set-up, the Rosen Trap's position and the Rousseau are what he plays most (the numbers in the picture of question 286), and the three lessons stopped
// before the replies he meets. They have seven side lines more now: the Colle against ...g6, against ...Bf5 or ...Bg4, and the e4 push; the Rosen Trap after 3.Bf4, after 3.e4 and
// after 5.Nc3; the Rousseau after 4.O-O. And for every player a lesson's first card reads his own games, from five on: "You have reached this 72 times: 34 won, 4 drawn, 34 lost. You lose
// most when Black plays an early ...g6: 14 of 18."
//
// THE PLAYER HERE IS MADE UP (FAM below), and so are his results: 115 games in families, each family one sequence of moves and a row of results. The sentences are built as the picture's are,
// with this player's numbers. Kunal's own games and the figures over them are not in the repository; claude/agents/LS40-557.md has the line that reads them.
//
//   IN NODE
//   TC-LS40a DENOMINATOR the seven side lines are there, at the end of their lessons' side lines, with a first text, a plan and a note under every move, marked noBook; and each plays the
//            reply its name says, at the move it says.
//   TC-LS40b every move is legal by the app's own rules and written as the app writes it.
//   TC-LS40c THE NOTES SAY WHAT THE BOARD SHOWS: every claim gate 526's readers take from them holds, a note that begins with Take sits on a capture, and none is a bare word.
//   TC-LS40d NO REVIEW'S BOOK COUNT MOVES: each of the seven lines played as a game, and his 40 games of the repository, have the count they had without the seven; and without the mark
//            some of them would move (so the line can fail).
//   TC-LS40e THE COUNTS ARE THE COUNTS BY HAND: over the made-up player's games five lessons have a box, with the numbers added up from the families' rows of results, and the sentences
//            are the ones written here; every other lesson has none, one with four games and White's Italian among them.
//   TC-LS40f over his 40 games of the repository the app's answer is this file's own count, made with the app's full reader: each game goes under one lesson (re-keyed at DR17: a game that went on
//            into a deeper lesson for his side is that lesson's), by the positions it stood in or by his men on the board after his move.
//   TC-LS40g THE REPLY HE LOSES TO: the rule at its edges (six games, more than half lost, fifteen in a hundred over his usual), a pawn move names itself and not the bishop move that goes
//            with it, and castling is said in words.
//   TC-LS40t A MARK HE HAD STAYS [#557, B42, 24 Dec 2026; the last read's lessons-2]: more lines took Mastered and Learned from the Colle, the Rosen Trap and the Rousseau, his own three openings. Every lesson of
//            the app before batch 18 (gates/fixtures/589-lessons-before-batch-18.json: 166, with their side lines) learned there on ten clean days and on three, and what the Train page says of it now.
//   TC-LS40u and none is given away: a lesson with a line missing is still begun; a new player learns the Colle line by line; one who had learned it plays its new lines with the mark standing.
//   TC-LS40v and it stays on every phone of the account, whichever takes in the other, one of them on the old app or with a run from before his days had come.
//   THE ENGINE
//   TC-LS40h every taught move of the seven lines is the engine's best or within half a pawn of it at depth 18, or its note says it is the gambit or the trap.
//   TC-LS40i the score at each line's end is what its last note says.
//   ON THE SCREEN (his phone 375x761 with insets 51,31, and 320x568)
//   TC-LS40j the Colle's first card has the box YOUR GAMES with its sentence, between its first text and its plan, whole and not under 12 points.
//   TC-LS40k its button is on the screen as the card comes up, 44 tall and under the finger; and on a card that is too tall for the phone (the Rosen Trap's at 320x568) it is held at the
//            card's foot, with no strip of the words showing under it. A box of words on a card that scrolls by itself (a long plan at 320x568) ends on a whole line.
//   TC-LS40l under it "Side lines" and the lesson's side lines by name, in the file's order, each 44 tall and under the finger once the card is scrolled to it; a tap opens that line, with
//            its own first card.
//   TC-LS40m four games are too few (the French), and games with the other color are not this lesson's (White's Italian): no box; the first card is there.
//   TC-LS40n A LESSON HE HAS OPENED BEFORE, left in its demo: the card comes once with his games, over the place he left, and its button goes on from there (it only closed the card until 24 Dec 2026: the last read's lessons-11); the next time it does not; the More sheet has the box.
//   TC-LS40p left in practice, the card stays away and the More sheet has the box.
//   TC-LS40q a player with no games sees no box, on the card or in the sheet, and a lesson he comes back to opens with no card.
//   TC-LS40s zero app errors.
//   TC-LS40w the marks on the screen: with the store as the old app left it, Train your openings, the coach's plan and the first card keep Mastered and Learned and say how many lines are new, the Winawer has its
//            star before its line in the French Defense, and one of the Colle's new lines, played clean, leaves two.
// SWITCHES: CT_G589_PARTS=node,engine,screen (all by default; the node half always runs); CT_G589_GEOS=kunal761,se; CT_G589_BLOCKS=cards,marks,back (some of the screen half); CT_LESSONS=<file> reads another lessons.js in the node and engine halves.
//   CT_G589_LINES=<words> reads only the side lines whose lesson and name match, in the engine half (a scoped run says so and is never the whole of it). CT_SHOTS=<dir> writes pictures.
// KNOW ITS LIMIT: depth 18 in node, one thread; the box is read in this machine's font; that his own games give the picture's numbers is read outside the repository.
// NO CONTROL HAS RUN YET ON THE SCREEN HALF, AND THE SCREEN HALF HAS NOT RUN (24 Dec 2026). The engine half has, in two scoped runs that make the whole (Rosen|Rousseau, then Colle: 2 of 2 green
// each); with the break a-taught-move-that-loses-a-knight and CT_G589_LINES=Rousseau TC-LS40h is red (8...Rh8 costs 988), and that run was stopped before TC-LS40i.
// CONTROL-RECORD: 6823bef5 2026-12-24 total=8 red=4 scope=env:CT_G589_PARTS=node how=#557 LS40 (batch 18, B11), THE LESSONS AS THEY WERE (gates/pairs/breaks/589-the-lessons-stop-where-they-did.diff: the seven side lines taken out) - red: TC-LS40a to d; with them in, 8 of 8 in the same run
// CONTROL-RECORD: 6823bef5 2026-12-24 total=8 red=3 scope=env:CT_G589_PARTS=node how=#557 LS40 (batch 18, B11), the app finds no games for any lesson, as before - red: TC-LS40e, f and one of g
// CONTROL-RECORD: 6823bef5 2026-12-24 total=8 red=2 scope=env:CT_G589_PARTS=node how=#557 LS40 (batch 18, B11), a box from four games on - red: TC-LS40e (the French and the Queen's Gambit get one) and f
// CONTROL-RECORD: 6823bef5 2026-12-24 total=8 red=2 scope=env:CT_G589_PARTS=node how=#557 LS40 (batch 18, B11), one side line without the mark noBook - red: TC-LS40a and d (its game has more Book moves)
const L=require('../lib');const E=require('../engine-extract');const D=require('../drive/lesson');const H=require('../drive/home');
const fs=require('fs'),path=require('path'),cp=require('child_process');
const ROOT=path.join(__dirname,'..','..');const SRC=path.resolve(process.env.CT_LESSONS||path.join(ROOT,'lessons.js'));
const PARTS=(process.env.CT_G589_PARTS||'node,engine,screen').split(',').map(s=>s.trim()).filter(Boolean),GEOS=(process.env.CT_G589_GEOS||'kunal761,se').split(',').map(s=>s.trim()).filter(Boolean);
const DEPTH=18,NEAR=50,LINES=process.env.CT_G589_LINES?new RegExp(process.env.CT_G589_LINES):null;
// THE SEVEN: the lesson, the side line's name, its reply [half-move, the move], and the band (hundredths of a pawn, the learner's side) the engine's score at its end must lie in, with the
// words of its last note that the band stands for
const SEVEN=[
  ['Colle System','When Black plays ...g6',[6,'g6'],[60,300,/You are a pawn up/]],
  ['Colle System','When Black plays ...Bf5 or ...Bg4',[6,'Bg4'],[60,300,/You are a pawn up/]],
  ['Colle System','The e4 push, and what follows',[17,'e4'],[-20,150,/a pawn more/]],
  ['Englund Gambit: Rosen Trap','When White plays 3.Bf4',[5,'Bf4'],[-120,-10,/White is only a little better/]],
  ['Englund Gambit: Rosen Trap','When White plays 3.e4',[5,'e4'],[10,120,/You are a little better/]],
  ['Englund Gambit: Rosen Trap','When White plays 5.Nc3',[9,'Nc3'],[-220,-60,/White is a pawn up and better/]],
  ['Rousseau Gambit','White castles (4.O-O)',[7,'O-O'],[250,2000,/You are winning/]]];
// THE MADE-UP PLAYER: [family, his color, the moves, his results: W won, D drawn, L lost]
const FAM=[
  // White, the Colle's men (d4, Nf3, e3) by several orders of moves: 72 games, 34 won, 4 drawn, 34 lost. G: against ...g6 among Black's first five moves, 18 games, 4 won, 14 lost
  ['G1','w','d4 d5 Nf3 Nf6 c3 g6 e3 Bg7 Bd3 O-O O-O Nbd7 Nbd2 c5 Re1 b6','LWLLLWLL'],
  ['G2','w','d4 Nf6 Nf3 g6 e3 Bg7 Bd3 d6 c3 O-O O-O Nbd7 Nbd2 e5 e4 Re8','LLWLL'],
  ['G3','w','d4 d5 Nf3 c5 e3 Nc6 c3 Nf6 Bd3 g6 O-O Bg7 Nbd2 O-O Re1 b6','LWL'],
  ['G4','w','d4 d5 Nf3 Bg4 e3 Nf6 c3 g6 Bd3 Bg7 O-O O-O Nbd2 Nbd7 h3 Bxf3','LL'],
  ['B1','w','d4 d5 Nf3 Bf5 e3 e6 Bd3 Bxd3 Qxd3 Nf6 O-O c6 Nbd2 Be7 e4 O-O','WLWLWWLWDW'],
  ['B2','w','d4 d5 Nf3 Nc6 c3 Bf5 e3 a6 Bd3 Qd7 O-O h6 Nbd2 e6 Re1 Nf6','WLWDWLWL'],
  ['B3','w','d4 d5 Nf3 Bg4 c3 e6 e3 Nf6 Bd3 Nbd7 O-O Bd6 Nbd2 O-O Qc2 c6','LWLWLWLW'],
  ['E1','w','d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O Re1 Qc7','WLWWDWLWLWWLWL'],
  ['E2','w','d4 d5 Nf3 e6 c3 Bd6 e3 Nf6 Bd3 Nbd7 O-O O-O Nbd2 c5 Re1 b6','LWWLWDWLWWLWLW'],
  // White, a Queen's Gambit: four games
  ['Q','w','d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4','WLWL'],
  // Black, 1.d4 e5 2.dxe5 Bc5: 20 games, 9 won, 1 drawn, 10 lost
  ['R1','b','d4 e5 dxe5 Bc5 Nf3 d6 exd6 Ne7 dxe7 Bxf2+ Kxf2 Qxd1','WWW'],
  ['R2','b','d4 e5 dxe5 Bc5 Nf3 d6 exd6 Ne7 Nc3 Bxd6 e4 O-O Be2 Nbc6 O-O Bg4','LWLWL'],
  ['R3','b','d4 e5 dxe5 Bc5 Bf4 d6 exd6 Ne7 Nc3 Bxd6 Bxd6 Qxd6 Qxd6 cxd6 O-O-O O-O','LLWLL'],
  ['R4','b','d4 e5 dxe5 Bc5 e4 Nc6 Nf3 d6 exd6 Qxd6 Qxd6 Bxd6 Nc3 Nf6 Be2 O-O','WLDW'],
  ['R5','b','d4 e5 dxe5 Bc5 e3 Nc6 Nf3 Qe7 Nc3 Nxe5 Nxe5 Qxe5 Bd3 Nf6 O-O O-O','LW'],
  ['R6','b','d4 e5 dxe5 Bc5 Nc3 d6 exd6 Nf6 Nf3 Bxd6 g3 O-O Bg2 Nc6 O-O Re8','L'],
  // Black, the Rousseau: 10 games, 6 won, 4 lost
  ['U1','b','e4 e5 Nf3 Nc6 Bc4 f5 d3 Nf6 O-O Bc5 Nc3 d6 Bg5 h6 Be3 f4','WLWWLWW'],
  ['U2','b','e4 e5 Nf3 Nc6 Bc4 f5 O-O fxe4 Nxe5 d5 Nxc6 bxc6 Be2 Nf6 d4 Bd6','WL'],
  ['U3','b','e4 e5 Nf3 Nc6 Bc4 f5 exf5 e4 Qe2 Qe7 Ng1 Nf6 Nc3 Nd4 Qd1 d5','L'],
  // Black, a French: four games; and five against the London, by the order 2.Nf3 and 3.Bf4
  ['F','b','e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 f4 O-O Nf3 c5','WLLW'],
  ['N','b','d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 b6','WLWLW']];
// THE BOXES HE MUST SEE, by hand: the lesson, the families that are its games, and the sentence
const BOX=[
  ['Colle System',/^[GBE]/,'You have reached this 72 times: 34 won, 4 drawn, 34 lost. You lose most when Black plays an early \u2026g6: 14 of 18.'],
  ['Englund Gambit',/^R/,'You have reached this 20 times: 9 won, 1 drawn, 10 lost. You lose most when White plays an early Nc3: 9 of 13.'],
  ['Englund Gambit: Rosen Trap',/^R/,'You have reached this 20 times: 9 won, 1 drawn, 10 lost. You lose most when White plays an early Nc3: 9 of 13.'],
  ['Rousseau Gambit',/^U/,'You have reached this 10 times: 6 won, 4 lost.'],
  ['Against the London',/^N/,'You have reached this 5 times: 3 won, 2 lost.']];
const COLLE=BOX[0][2];

const C=(()=>{const w={};try{new Function('window',fs.readFileSync(SRC,'utf8'))(w);}catch(e){}return w.CTLESSONS||{};})();
const O=C.OPENINGS||[],ALL=[...O,...(C.ENDGAMES||[]),...(C.MORE||[])];const lesson=(n)=>ALL.find(o=>o.name===n)||null;
const F='abcdefgh',uci=m=>F[m.fc]+(8-m.fr)+F[m.tc]+(8-m.tr)+(m.promo?m.promo.toLowerCase():'');const mv=(i,san)=>(Math.floor(i/2)+1)+(i%2?'\u2026':'.')+san;
const res=(c)=>c==='W'?'win':c==='D'?'draw':'loss';const tally=(s)=>({n:s.length,w:[...s].filter(c=>c==='W').length,d:[...s].filter(c=>c==='D').length,l:[...s].filter(c=>c==='L').length});
const rowsOf=(fam)=>{let n=0;const a=[];for(const [nm,side,m,r] of fam)[...r].forEach((c,i)=>a.push(E.gamesRow({pgn:m,date:++n},nm+'-'+i,side,res(c),O)));return a;};
const norm=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();

function engine(){const p=cp.spawn(process.execPath,[path.join(ROOT,'stockfish-18-lite-single.js')],{stdio:['pipe','pipe','ignore']});let buf='',w=null;
  p.stdout.on('data',d=>{buf+=d;let k;while((k=buf.indexOf('\n'))>=0){const l=buf.slice(0,k).trim();buf=buf.slice(k+1);if(w)w(l);}});const send=s=>p.stdin.write(s+'\n');const until=pr=>new Promise(r=>{w=l=>{if(pr(l)){w=null;r(l);}};});
  const go=(fen,extra)=>new Promise(done=>{let sc=null,mate=null;w=l=>{if(l.startsWith('info ')&&/ score /.test(l)&&!/ (lowerbound|upperbound)/.test(l)){const m=/ score (cp|mate) (-?\d+)/.exec(l);if(m){if(m[1]==='mate'){mate=+m[2];sc=mate>0?100000-mate:-100000-mate;}else{mate=null;sc=+m[2];}}}else if(l.startsWith('bestmove')){w=null;done({sc,mate,bm:l.split(' ')[1]});}};send('ucinewgame');send('position fen '+fen);send('go depth '+DEPTH+(extra||''));});
  return {async init(){send('uci');await until(l=>l==='uciok');send('isready');await until(l=>l==='readyok');},go,quit(){try{send('quit');}catch(e){}setTimeout(()=>{try{p.kill();}catch(e){}},200);}};}

// ---------------------------------------------------------------- THE MARKS HE HAD (TC-LS40t to v), in node
// the library of the app before batch 18 (#556), its 166 lessons and their side lines by name, and a player who had learned them there
const OLD=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','589-lessons-before-batch-18.json'),'utf8')).lessons,S='\u00a7';
const days=(n,m)=>Array.from({length:n},(_,k)=>'2026-'+(m||'11')+'-'+String(k+1).padStart(2,'0')),clean=(n)=>({learned:true,days:days(n),bseq:1});
const old=(o,n)=>Object.assign({[o]:clean(n)},...OLD[o].map(v=>({[o+S+v]:clean(1)})));   // what that app kept: the lesson's own line played clean on n days, each side line on one
function marks(){
  const names=Object.keys(OLD),T=E.LIB_FOLDED||{};
  const now=(o)=>lesson((E.LIB_RENAMED||{})[o]||o),lines=(o)=>(now(o).vars||[]).length-OLD[o].length;
  const more=names.filter(o=>!T[o]&&now(o)&&lines(o)>0),fold=names.filter(o=>T[o]),gone=names.filter(o=>!T[o]&&!now(o));
  const word=(o,n,P)=>{const op=now(o),k=lines(o),w=E.lpSay(E.lpStats(op,P)),want=(n>=10?'\u2605 Mastered':'Learned \u2713')+(k?' \u00b7 '+k+' new line'+(k===1?'':'s'):n>=10?'':' \u00b7 '+n+'/10 clean runs');return w===want?'':o+' reads "'+w+'" for "'+want+'"';};
  const off=[];for(const n of [10,3])for(const o of names){if(gone.includes(o))continue;const P=E.migLearnProg(old(o,n));
    if(T[o]){const k=T[o][0]+(T[o][1]?S+T[o][1]:''),c=P[k];if(!c||c.days.length!==n)off.push(o+' has not its '+n+' days on the line '+k);else if(T[o][1]&&E.lpTick(P,k)!==(n===10?'\u2605 ':'\u2713 '))off.push(o+': before the line it is stands "'+E.lpTick(P,k)+'"');continue;}
    const w=word(o,n,P);if(w)off.push(w);}
  const all=E.migLearnProg(Object.assign({},...names.map(o=>old(o,10)))),ends=names.filter(o=>now(o)&&E.groupOf(now(o).cat)==='endgames').length,over=E.lpMastered(all,ALL);
  L.say(names.length===166&&more.length===3&&fold.length===14&&!gone.length&&!off.length&&over===names.length-ends,'TC-LS40t node A MARK HE HAD STAYS: of the '+names.length+' lessons of the app before batch 18, each learned there on ten clean days and on three, '+more.length+' have more lines now ('+more.join(', ')+') and are still Mastered or Learned, with their new lines counted; '+fold.length+' are a line of another lesson, which has the days and, where the lesson was Mastered, its star; the rest read as they did; and with all of them mastered the plan counts '+over+(off.length?' - NOT '+off.length+': '+off.slice(0,6).join('; '):gone.length?' - NO LESSON FOR '+gone.join(', '):''),off);
  // a mark is not given away: what the old app had as begun is begun, and a new player's first line of these lessons is one of four
  const bad=[];for(const o of names){if(T[o]||!OLD[o].length)continue;const P=old(o,3);delete P[o+S+OLD[o][0]];const Q=E.migLearnProg(P),s=E.lpStats(now(o),Q);if(s.coverage||s.mastered)bad.push(o+' with a line missing reads "'+E.lpSay(s)+'"');}
  const again=(P)=>E.migLearnProg(JSON.parse(E.syncForm('ct_learnprog',E.storeFit('ct_learnprog',JSON.stringify(P)))||'{}')),said=(o,P)=>E.lpSay(E.lpStats(lesson(o),P)),key=(o,k)=>k?o+S+lesson(o).vars[k-1].name:o;
  const seq=[];let P={};const run=(o,k,n)=>{P=again(E.lpPut(P,lesson(o),key(o,k),days(n,'12'),5));seq.push(said(o,P));};
  const CO='Colle System';for(const k of [0,1,2,3])run(CO,k,1);const fresh=seq.splice(0);
  P=again(old(CO,9));run(CO,0,10);run(CO,2,1);run(CO,1,1);run(CO,3,1);const his=seq.splice(0);
  L.say(!bad.length&&fresh.join('|')==='In progress \u00b7 1/4 lines learned|In progress \u00b7 2/4 lines learned|In progress \u00b7 3/4 lines learned|Learned \u2713 \u00b7 1/10 clean runs'&&his.join('|')==='\u2605 Mastered \u00b7 3 new lines|\u2605 Mastered \u00b7 2 new lines|\u2605 Mastered \u00b7 1 new line|\u2605 Mastered','TC-LS40u node and none is given away: a lesson with a line missing is still begun, a new player learns the Colle line by line, and one who had learned it plays its new lines one by one with the mark standing'+(bad.length?' - NOT: '+bad.slice(0,4).join('; '):''),{fresh,his,bad});
  // two phones of one account, one of them on the old app or on the new one before it had his days
  const meta=E.syncMetaRead('{}'),cm=E.syncMetaRead(JSON.stringify({t:{ct_learnprog:1e12},s:{}})),pull=(here,there)=>{const h=JSON.stringify(again(here)),r=E.syncOne('ct_learnprog',h,E.storeFit('ct_learnprog',JSON.stringify(there)),meta,cm,E.syncMetaMerge(meta,cm),{plan:0});return again(JSON.parse(r||h));};
  const fails=[];for(const o of [CO,'Englund Gambit: Rosen Trap','Rousseau Gambit']){const had=old(o,10),late=E.lpPut({},lesson(o),o,['2026-12-28'],7),want='\u2605 Mastered \u00b7 '+lines(o)+' new line'+(lines(o)===1?'':'s');   // late: a new phone, a clean run before his days had come
    for(const [w,a,b] of [['the new phone takes in the old one\u2019s days',late,had],['the old phone\u2019s copy, updated, takes in the new phone\u2019s',had,late],['taken in twice',had,had]]){const q=said(o,pull(a,b));if(q!==want)fails.push(o+', '+w+': "'+q+'"');}}
  {const f='French: Winawer',k='French Defense'+S+T[f][1];for(const [w,a,b] of [['here',old(f,10),{}],['there',{},old(f,10)],['both, one of them moved already',E.migLearnProg(old(f,10)),old(f,10)],['there, and a run of the line here',E.lpPut({},lesson('French Defense'),k,['2026-12-28'],7),old(f,10)]]){const q=E.lpTick(pull(a,b),k);if(q!=='\u2605 ')fails.push(f+' mastered '+w+': "'+q+'"');}}
  L.say(late0(E)&&!fails.length,'TC-LS40v node and it stays on every phone of the account, whichever of the two takes in the other'+(fails.length?' - NOT: '+fails.slice(0,4).join('; '):''),fails);
}
// the merge can lose it: a run on a new phone is kept as a lesson not learned yet (whole 0), so the line above has something to lose
const late0=(E)=>E.lpPut({},lesson('Colle System'),'Colle System',['2026-12-28'],7)['Colle System'].whole===0;

// ---------------------------------------------------------------- IN NODE
function nodeHalf(){
  L.note('lessons from '+path.relative(process.cwd(),SRC)+'; the rules of the game and the counting from chess.jsx md5 '+E.SOURCE_MD5);
  const V=SEVEN.map(([o,v,at,end])=>{const op=lesson(o),x=op&&(op.vars||[]).find(q=>q.name===v);return {o,v,at,end,op,x,r:x?E.loadSANs(x.line||[]):null,name:o+' > '+v};});const got=V.filter(q=>q.x);
  const shape=V.filter(q=>{if(!q.x)return true;const x=q.x,k=q.op.vars.indexOf(x),mine=SEVEN.filter(s=>s[0]===q.o).map(s=>s[1]);
    return x.noBook!==true||k!==q.op.vars.length-mine.length+mine.indexOf(q.v)||!norm(x.idea)||!norm(x.plans)||norm(x.idea)===norm(q.op.idea)||norm(x.plans)===norm(q.op.plans)||(x.notes||[]).length!==x.line.length||x.notes.some(n=>!norm(n))||x.line.length<14||E.cleanSAN(x.line[q.at[0]-1])!==q.at[1];}).map(q=>q.name+(q.x?'':' (not there)'));
  const moves=got.reduce((t,q)=>t+q.x.line.length,0);
  L.say(got.length===7&&!shape.length,'TC-LS40a node DENOMINATOR the seven side lines stand at the end of their three lessons, '+moves+' moves, each with a first text and a plan of its own, a note under every move and the mark noBook, and each plays the reply its name says'+(shape.length?' - NOT: '+shape.join('; '):''),shape);
  const bad=[];for(const q of got){if(!q.r.ok||q.r.plies.length!==q.x.line.length){bad.push(q.name+': not legal at move '+(q.r.plies.length+1));continue;}q.x.line.forEach((s,i)=>{if(q.r.plies[i].san!==s)bad.push(q.name+' '+mv(i,s)+' is written '+q.r.plies[i].san);});}
  L.say(moves>=140&&!bad.length,'TC-LS40b node every one of the '+moves+' moves is legal in its position and written as the app writes it'+(bad.length?' - NOT: '+bad.slice(0,6).join('; '):''),bad);
  // the notes against their boards: gate 526's readers over the same file
  process.env.CT_LESSONS=SRC;const G=require('./526-lesson-notes-say-what-the-board-shows.js');const is=(at)=>got.some(q=>at===q.name||at.startsWith(q.name+' ')||at.startsWith(q.name+','));
  const read={},wrong=[];for(const k of Object.keys(G.T))for(const x of G.T[k]){if(!is(x.at))continue;read[k]=(read[k]||0)+1;if(!x.ok)wrong.push(x.at+' ("'+x.s.slice(0,80)+'": '+x.why+')');}const nRead=Object.values(read).reduce((a,b)=>a+b,0),notes=G.NOTES.filter(n=>is(n.l.name));
  const take=notes.filter(n=>/^(?:\u2026|\.\.\.)?\s*(Recaptur\w*|Take\w*)\b/i.test(n.s)&&!/^Take before\b/.test(n.s)),takeBad=take.filter(n=>!/x/.test(n.san)).map(n=>n.at),thin=notes.filter(n=>n.s.trim().split(/\s+/).length<2).map(n=>n.at+' ("'+n.s+'")');
  L.say(notes.length>=140&&nRead>=55&&(read.hit||0)>=25&&!wrong.length&&take.length>=5&&!takeBad.length&&!thin.length,'TC-LS40c node the '+notes.length+' notes say what the board shows: all '+nRead+' claims gate 526\'s readers take from them and from the seven cards hold ('+Object.keys(read).map(k=>k+' '+read[k]).join(', ')+'), the '+take.length+' that begin with Take sit on a capture, none is a bare word'+(wrong.length?' - NOT: '+wrong.slice(0,6).join('; '):'')+(takeBad.length?' - no capture: '+takeBad.join('; '):'')+(thin.length?' - bare: '+thin.join('; '):''),{wrong:wrong.slice(0,20),takeBad,thin});
  // the book: with the seven and without them
  const without=O.map(o=>o.vars?Object.assign({},o,{vars:o.vars.filter(v=>!got.some(q=>q.x===v))}):o),unmarked=O.map(o=>o.vars?Object.assign({},o,{vars:o.vars.map(v=>got.some(q=>q.x===v)?Object.assign({},v,{noBook:false}):v)}):o);
  const games=got.map(q=>[q.name,q.x.line]).concat(HIS.map((g,i)=>['his game '+(i+1),E.pgnSans(g.pgn,40)]));const off=[],would=[];for(const [n,s] of games){const a=E.lessonBookPlies(s,O),b=E.lessonBookPlies(s,without),c=E.lessonBookPlies(s,unmarked);if(a!==b)off.push(n+': '+a+' against '+b);if(c!==b)would.push(n);}
  L.say(games.length===47&&!off.length&&would.length>=7,'TC-LS40d node no Book count moves: the seven lines played as games and his 40 games of the repository count as they did without the seven ('+(games.length-off.length)+' of '+games.length+'); without the mark '+would.length+' of them would count more'+(off.length?' - NOT: '+off.slice(0,5).join('; '):''),{off,would:would.slice(0,8)});
  // the counts by hand
  const rows=rowsOf(FAM),legal=FAM.filter(([n,s,m])=>{const R=E.loadSANs(m.split(' '));return !R.ok||R.plies.length!==m.split(' ').length;}).map(f=>f[0]);const wrongBox=[],said=[];
  for(const [n,re,want] of BOX){const op=lesson(n),g=op&&E.lessonGames(op,rows,O),t=tally(FAM.filter(f=>re.test(f[0])).map(f=>f[3]).join('')),s=g?E.lessonGamesSay(g,op):'none';said.push(n+': "'+s+'"');if(!g||g.n!==t.n||g.w!==t.w||g.d!==t.d||g.l!==t.l||g.keys.length!==t.n||s!==want)wrongBox.push(n+': "'+s+'", by hand '+t.n+' games, '+t.w+' won, '+t.d+' drawn, '+t.l+' lost, "'+want+'"');}
  const others=ALL.filter(o=>!BOX.some(b=>b[0]===o.name)&&E.lessonGames(o,rows,O)).map(o=>o.name),asked=ALL.filter(o=>E.lessonMet(o,O)).length;
  L.say(!legal.length&&rows.length===115&&!wrongBox.length&&!others.length&&asked>=70,'TC-LS40e node the first cards of the made-up player ('+rows.length+' games; '+asked+' of the '+ALL.length+' lessons can have a box): '+said.join('; ')+'; no other lesson has one, not the French with four games nor White\'s Italian, which he has only as Black'+(wrongBox.length?' - NOT: '+wrongBox.join('; '):'')+(others.length?' - AND: '+others.join(', '):''),{wrongBox,others,legal});
  // his 40 games, by this file's own count
  {const mine=HIS.map((g,i)=>E.gamesRow({pgn:g.pgn,date:i+1},'k'+i,g.side,g.res,O)),K=(g)=>E.toFEN(g).split(' ').slice(0,2).join(' '),pos=mine.map(r=>{const R=E.loadSANs(r.sans.slice(0,16));return {r,P:R.positions};});
   const man=(g,sq,t)=>{const q=g.board[8-(+sq[1])][F.indexOf(sq[0])];return !!q&&q.c==='w'&&q.t===t;};
   const colle=(x)=>x.r.side==='w'&&x.P.slice(1).some((g,i)=>i%2===0&&man(g,'d4','p')&&man(g,'e3','p')&&man(g,'f3','n')&&!man(g,'c4','p')&&!man(g,'e4','p')),start=(o,k)=>K(E.loadSANs(o.line.slice(0,k)).positions[k]),stood=(x,at)=>x.P.slice(1).some(g=>K(g)===at);
   // the one lesson a game goes under: his men first; else the furthest place of a lesson for his side; a trap inside its opening
   const mine1=pos.map(x=>{if(colle(x))return 'Colle System';let best=null;for(const o of O){const k=E.OPEN_AT[o.name];if(!k||(o.side==='b'?'b':'w')!==x.r.side||!stood(x,start(o,k)))continue;if(!best||k>best.k)best={k,name:o.name};}return best?best.name.replace(/^(Englund Gambit): Rosen Trap$/,'$1'):null;});
   const by=(o)=>{if(o.name==='Englund Gambit: Rosen Trap')return pos.filter(x=>x.r.side==='b'&&stood(x,start(o,4)));return E.OPEN_AT[o.name]?pos.filter((x,i)=>x.r.side===(o.side==='b'?'b':'w')&&mine1[i]===o.name):null;};
   const diff=[],boxes=[];let n=0;for(const o of O){if(/^(London System|Torre Attack|Stonewall Attack|Trompowsky Attack)$/.test(o.name))continue;/* known by his men, like the Colle; none of them is in the 40 */const m=by(o);if(!m)continue;n++;const g=E.lessonGames(o,mine,O),t=tally(m.map(x=>x.r.res==='win'?'W':x.r.res==='draw'?'D':'L').join(''));
     if(t.n>=5?(!g||g.n!==t.n||g.w!==t.w||g.d!==t.d||g.l!==t.l):!!g)diff.push(o.name+': the app '+(g?g.n+' '+g.w+'-'+g.d+'-'+g.l:'none')+', by hand '+t.n+' '+t.w+'-'+t.d+'-'+t.l);if(t.n>=5)boxes.push(o.name+' '+t.n+' ('+t.w+' won, '+t.d+' drawn, '+t.l+' lost)');}
   L.say(mine.length===40&&n>=60&&boxes.length>=2&&!diff.length,'TC-LS40f node over his 40 games the app counts what this file counts for '+(n-diff.length)+' of '+n+' lessons: '+boxes.join(', ')+', every other one under five'+(diff.length?' - NOT: '+diff.slice(0,5).join('; '):''),diff.slice(0,20));}
  // the reply, at the rule's edges: a Rousseau with 4.d3 in some games and 4.Nc3 in others
  {const RO=lesson('Rousseau Gambit'),pre='e4 e5 Nf3 Nc6 Bc4 f5 ',d3=pre+'d3 Nf6 O-O Bc5 c3 d6',nc=pre+'Nc3 Nf6 d4 exd4 Nxd4 Nxd4',ask=(a,b)=>{const g=E.lessonGames(RO,rowsOf([['x','b',d3,a],['y','b',nc,b]]),O);return g&&(g.worst?g.worst.reply+' '+g.worst.l+' of '+g.worst.n:'-');};
   const T=[['six games, four lost, against one of six','LLLLWW','LWWWWW','d3 4 of 6'],['five games, four lost: too few','LLLLW','LWWWWWW','-'],['half of six lost: not more than half','LLLWWW','WWWWWW','-'],['four of six lost, but he loses as often everywhere','LLLLWW','LLLLWW','-'],['the same with a third of the rest lost: sixteen over','LLLLWW','LLWWWW','d3 4 of 6'],['four of seven lost against three of seven: seven over','LLLLWWW','LLLWWWW','-']];
   const off=T.filter(([,a,b,w])=>ask(a,b)!==w).map(([n,a,b,w])=>n+': '+ask(a,b)+', by hand '+w);
   const bg=rowsOf([['p','w',FAM[0][2],'LLLLLLLLLLLLLWWW'],['q','w',FAM[2][2],'LW'],['z','w',FAM[7][2],'WWWWWWWWWWWWWWWWWWWWWWWWWLLLLLLLLLLLLL']]),g=E.lessonGames(lesson('Colle System'),bg,O),reps=E.gamesAsk(bg).replies,rate=(m)=>{const q=reps.find(x=>x.reply===m);return q?q.l+' of '+q.n:'-';};
   const op={side:'b'},say=(r,o)=>E.lessonGamesSay({n:9,w:2,d:0,l:7,worst:{reply:r,n:7,l:6}},o);
   L.say(!off.length&&!!g&&!!g.worst&&g.worst.reply==='g6'&&rate('Bg7')==='13 of 16'&&rate('g6')==='14 of 18','TC-LS40g node the reply he loses to is named by the rule at its edges: '+T.map(t=>t[0]+' ('+(t[3]==='-'?'none':t[3])+')').join('; ')+'; and '+(g&&g.worst&&g.worst.reply)+' ('+rate('g6')+') is named and not Bg7 ('+rate('Bg7')+'), which comes with it'+(off.length?' - NOT: '+off.join('; '):''),{off});
   L.say(say('O-O',op)==='You have reached this 9 times: 2 won, 7 lost. You lose most when White castles early: 6 of 7.'&&say('Bf4',op).endsWith('when White plays an early Bf4: 6 of 7.')&&say('Bg4',{side:'w'}).endsWith('when Black plays an early \u2026Bg4: 6 of 7.')&&E.lessonGamesSay({n:5,w:0,d:0,l:5,worst:null},op)==='You have reached this 5 times: 0 won, 5 lost.','TC-LS40g node castling is said in words, a move of White\'s stands as it is and one of Black\'s with its dots',say('O-O',op));}
  return V;
}
// his 40 games of the repository
const HIS=(()=>{const t=fs.readFileSync(path.join(ROOT,'gates','fixtures','kunal','kunal-40.pgn'),'utf8').split(/\n(?=\[Event )/).filter(p=>/\[White /.test(p)),tag=(p,k)=>(new RegExp('\\['+k+' "([^"]*)"').exec(p)||[])[1]||'';
  return t.map(p=>{const side=tag(p,'White').toLowerCase()==='kunal2023'?'w':'b',R=tag(p,'Result');return {pgn:p,side,res:R==='1/2-1/2'?'draw':(R==='1-0')===(side==='w')?'win':'loss'};});})();

// ---------------------------------------------------------------- THE ENGINE
async function engineHalf(all){const V=LINES?all.filter(q=>LINES.test(q.name)):all,part=LINES?' (A SCOPED RUN: '+V.length+' of the seven lines)':'';
  const en=engine();await en.init();const seen=new Set(),bad=[],gamble=[];let n=0,worst={d:-1e9};
  for(const q of V){if(!q.x||!q.r.ok)continue;for(let i=0;i<q.r.plies.length;i++){const g=q.r.positions[i];if(g.turn!==q.op.side)continue;const fen=E.toFEN(g),u=uci(q.r.plies[i].move),k=fen+'|'+u;if(seen.has(k))continue;seen.add(k);n++;
      const b=await en.go(fen,''),m=u===b.bm?b:await en.go(fen,' searchmoves '+u);const d=b.sc-m.sc,at=q.name+' '+mv(i,q.r.plies[i].san);if(d>worst.d)worst={d,at};if(u===b.bm||d<=NEAR)continue;
      if(/gambit|trap|bait|offered/i.test(q.x.notes[i]))gamble.push(at+' '+d);else bad.push(at+' costs '+d+' ('+b.bm+' is better)');}}
  L.say((LINES?V.length>0&&n>=8:n>=50)&&!bad.length,'TC-LS40h engine'+part+' every one of the '+n+' taught moves of the seven lines (each position once) is the best or within half a pawn of it at depth '+DEPTH+', or its note says it is the gambit: '+(gamble.length?gamble.join(', '):'none needed that')+'; the widest gap is '+worst.d+' hundredths ('+worst.at+')'+(bad.length?' - NOT: '+bad.join('; '):''),bad);
  const out=[],off=[];for(const q of V){if(!q.x||!q.r.ok)continue;const g=q.r.positions[q.r.positions.length-1],r=await en.go(E.toFEN(g),''),me=r.sc==null?null:(g.turn===q.op.side?r.sc:-r.sc);out.push(q.v+' '+me);if(me==null||me<q.end[0]||me>q.end[1]||!q.end[2].test(q.x.notes[q.x.notes.length-1]))off.push(q.v+': '+me+' for the learner, where the last note must say '+q.end[2]+' ('+q.end[0]+' to '+q.end[1]+')');}
  en.quit();L.say(out.length===V.length&&(LINES?out.length>0:out.length===7)&&!off.length,'TC-LS40i engine'+part+' the score at the end of each line, the learner\'s side in hundredths of a pawn, is what its last note says ('+out.join(', ')+')'+(off.length?' - NOT: '+off.join('; '):''),off);
}

// ---------------------------------------------------------------- ON THE SCREEN
// everything is found by its words, not by a hook this job added
const READ=()=>{const t=e=>(e.innerText||'').replace(/\s+/g,' ').trim(),r1=v=>Math.round(v*10)/10,box=e=>{const r=e.getBoundingClientRect();return [r1(r.left),r1(r.top),r1(r.right),r1(r.bottom)];};
  const go=[...document.querySelectorAll('button')].find(e=>/^Watch the moves$/.test(t(e))&&e.getBoundingClientRect().height>1);const title=[...document.querySelectorAll('[data-ct="lesson-name"]')].find(e=>e.getBoundingClientRect().height>1);
  const small=(root,re)=>{let best=null;for(const e of root.querySelectorAll('div'))if(re.test(t(e))&&e.getBoundingClientRect().height>1&&(!best||best.contains(e)))best=e;return best;};
  const out={title:title?t(title):null,card:null};if(!go)return out;const c=go.parentElement,cr=c.getBoundingClientRect(),g=go.getBoundingClientRect(),x=g.left+g.width/2,y=g.top+g.height/2,h=document.elementFromPoint(x,y);
  const s=small(c,/^You have reached this \d+ times/i),hd=small(c,/^Your games$/i),rows=[],lh=small(c,/^Side lines$/);
  if(lh){const w=lh.parentElement;for(const b of w.querySelectorAll('button')){const st=c.scrollTop;const r0=b.getBoundingClientRect();b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect(),q=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);rows.push({t:t(b).replace(/^\u2713\s*/,''),h:r1(r0.height),hit:!!q&&(q===b||b.contains(q)),cut:b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1});c.scrollTop=st;}}
  const boxes=[...c.querySelectorAll('div')].filter(e=>/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight+1).map(e=>{const y=getComputedStyle(e),n=(e.getBoundingClientRect().height-parseFloat(y.paddingTop)-parseFloat(y.paddingBottom)-parseFloat(y.borderTopWidth)-parseFloat(y.borderBottomWidth))/parseFloat(y.lineHeight);return {t:t(e).slice(0,40),lines:Math.round(n*100)/100};});
  const fs=s?Math.min(parseFloat(getComputedStyle(s).fontSize),hd?parseFloat(getComputedStyle(hd).fontSize):99):null;
  out.card={words:t(c),box:box(c),vh:innerHeight,vw:innerWidth,said:s?t(s):null,head:hd?t(hd):null,sBox:s?box(s):null,fs,cut:s?(s.scrollWidth>s.clientWidth+1||s.scrollHeight>s.clientHeight+1):null,rows,boxes,go:{box:box(go),h:r1(g.height),held:getComputedStyle(go).position==='sticky',under:r1(cr.bottom-g.bottom),hit:!!h&&(h===go||go.contains(h)),inCard:g.bottom<=cr.bottom+0.5&&g.top>=cr.top-0.5},scroll:c.scrollHeight-c.clientHeight};return out;};
const SHEET=()=>{const t=e=>(e.innerText||'').replace(/\s+/g,' ').trim();let s=null;for(const e of document.querySelectorAll('div'))if(/^You have reached this \d+ times/.test(t(e))&&e.getBoundingClientRect().height>1&&(!s||s.contains(e)))s=e;const nav=document.querySelector('[data-ct="lesson-sheet-nav"]');return {up:!!nav&&nav.getBoundingClientRect().height>1,said:s?t(s):null};};
const T0=Date.UTC(2026,9,1),ME='example_player';
const pgnOf=(m,w,b,R)=>'[Event "Live Chess"]\n[White "'+w+'"]\n[Black "'+b+'"]\n[Result "'+R+'"]\n\n'+m.split(' ').map((x,i)=>(i%2?'':(i/2+1)+'. ')+x).join(' ')+' '+R;
const GAMES=(()=>{const a=[];let n=0;for(const [nm,side,m,r] of FAM)[...r].forEach((c,i)=>{n++;const op='Opponent_'+nm+'_'+(i+1),w=side==='w'?ME:op,b=side==='w'?op:ME,R=c==='D'?'1/2-1/2':(c==='W')===(side==='w')?'1-0':'0-1';a.push({src:'cc',acct:ME,pgn:pgnOf(m,w,b,R),white:w,black:b,wr:c==='D'?'agreed':R==='1-0'?'win':'resigned',tc:'rapid',date:T0+n*3600000});});return a;})();
// ten Colles of a friend whose account is followed, one he pasted and one from a set-up position: in the list, and in no count of his
const FRIEND=Array.from({length:10},(_,i)=>({src:'cc',acct:'a_friend',pgn:pgnOf(FAM[7][2],'a_friend','Someone'+i,'0-1'),white:'a_friend',black:'Someone'+i,wr:'resigned',tc:'rapid',date:T0-i*3600000}));
const SETUP={src:'cc',acct:ME,pgn:'[White "'+ME+'"]\n[Black "Set_up"]\n[Result "0-1"]\n[SetUp "1"]\n[FEN "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"]\n\n1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 0-1',white:ME,black:'Set_up',wr:'resigned',tc:'rapid',date:T0-9e6};
const store=(o)=>{const S=Object.assign({ct_acctask_swept:'1',ct_accts:['cc:'+ME,'cc:a_friend'],ct_ccuser:ME,ct_acctmine:{'cc:a_friend':false},ct_acctgames:{['cc:'+ME]:GAMES.concat([SETUP]),'cc:a_friend':FRIEND},ct_pool:'3',ct_bril_reset_v1:'1'},o||{});for(const k of Object.keys(S))if(S[k]===null)delete S[k];return S;};
// he had learned the three in the app before batch 18, and the Winawer when it was a lesson of its own (TC-LS40w): the store as that app left it
const TRAIN=(name)=>{const t=e=>(e.innerText||'').replace(/\s+/g,' ').trim(),re=/^(\u2605 )?(Mastered|Learned|In progress|Not started)/;const b=[...document.querySelectorAll('button')].find(e=>e.getBoundingClientRect().height>1&&t(e).replace(/^[\u2654\u265a]\s*/,'').startsWith(name+' ')&&[...e.querySelectorAll('span')].some(x=>re.test(t(x))));if(!b)return null;b.scrollIntoView({block:'center'});
  const s=[...b.querySelectorAll('span')].filter(e=>re.test(t(e))).pop(),r=s.getBoundingClientRect(),q=document.createRange();q.selectNodeContents(s);return {t:t(s),lines:new Set([...q.getClientRects()].map(x=>Math.round(x.top))).size,cut:s.scrollWidth>s.clientWidth+1,fs:parseFloat(getComputedStyle(s).fontSize),inside:r.right<=b.getBoundingClientRect().right+0.5};};
async function marksScreen(geo){const T='TC-LS40w '+geo+' he had learned them before: ',CO='Colle System',WI='French: Winawer';
  const b=await L.launch(L.geoOpts({geo,name:'g589-marks-'+geo,store:{ct_pool:'3',ct_bril_reset_v1:'1',ct_demodone:'1',ct_coachtargets:[CO,'Rousseau Gambit',WI],ct_train:Object.fromEntries([CO,'Englund Gambit: Rosen Trap','Rousseau Gambit','French Defense'].map(n=>[n,{learned:true,reps:3,last:Date.now()-20*864e5,due:Date.now()-5*864e5}]))/* the page lists what is due to repeat */,ct_learnprog:Object.assign({},old(CO,10),old('Englund Gambit: Rosen Trap',10),old('Rousseau Gambit',4),old(WI,10))}}));
  const train=async(names)=>{await b.home();await D.group(b,'Openings');await b.settle(500);await b.tapCt('lib-train',900);const o={};for(const n of names)o[n]=await b.page.evaluate(TRAIN,n);return o;},plan=()=>b.page.evaluate(()=>{const t=e=>(e.innerText||'').replace(/\s+/g,' ').trim();const w=[...document.querySelectorAll('span')].map(t);return {over:(w.map(x=>/(\d+) mastered overall$/.exec(x)).find(Boolean)||[])[1]||null,rows:w.filter(x=>/^(Mastered|Learned \u00b7|\d+ of \d+ lines? learned|Not learned yet)/.test(x))};});
  const lines=(b)=>b.page.evaluate(()=>{const t=e=>(e.innerText||'').replace(/\s+/g,' ').trim();const w=document.querySelector('[data-ct="lesson-intro-lines"]');return w?{head:t(w.firstElementChild),rows:[...w.querySelectorAll('button')].map(t)}:null;});
  try{await b.open();await b.settle(600);const a=await train([CO,'Englund Gambit: Rosen Trap','Rousseau Gambit','French Defense']),say=(n)=>a[n]&&a[n].t,whole=(x)=>!!x&&x.lines===1&&!x.cut&&x.inside&&x.fs>=12;if(process.env.CT_SHOTS)await b.shot('589-marks-train-'+geo);
    L.say(say(CO)==='\u2605 Mastered \u00b7 3 new lines'&&say('Englund Gambit: Rosen Trap')==='\u2605 Mastered \u00b7 3 new lines'&&say('Rousseau Gambit')==='Learned \u2713 \u00b7 1 new line'&&say('French Defense')==='In progress \u00b7 1/4 lines learned'&&[CO,'Englund Gambit: Rosen Trap','Rousseau Gambit'].every(n=>whole(a[n]))/* the French row's words are as they were, two lines on the smallest phone */,T+'Train your openings keeps the three marks, each whole on one line: '+Object.entries(a).map(([n,x])=>n+' "'+(x&&x.t)+'"').join(', '),a);
    await b.home();await b.settle(300);await H.tapBtn(b,new RegExp(H.COACH_LINE,'u'),1200);await H.tapBtn(b,/^MASTERY PLAN/i /* RE-KEYED batch 18 HM28: the medal of the level stands where the clipboard stood */,800);const p=await plan();if(process.env.CT_SHOTS)await b.shot('589-marks-plan-'+geo);
    L.say(p.over==='3'&&p.rows.join('|')==='Mastered \u00b7 3 new lines|Learned \u00b7 1 new line|Mastered',T+'so does the coach\'s plan, and the Winawer that was a lesson counts among the '+p.over+' mastered overall',p);
    const card=async(re)=>{await b.open();await b.settle(400);await D.openLesson(b,'Openings',re);await b.settle(600);return lines(b);};const f=await card(/^French Defense/),c=await card(/^Colle System/);/* the list writes the star after a name */if(process.env.CT_SHOTS)await b.shot('589-marks-card-'+geo);
    L.say(!!f&&f.head==='Side lines'&&f.rows.some(x=>x==='\u2605 Winawer (3.Nc3 Bb4)')&&f.rows.filter(x=>/^[\u2605\u2713]/.test(x)).length===1,T+'the French Defense\'s first card has the star before the Winawer, the line it is now',f);
    L.say(!!c&&c.head==='Side lines \u00b7 3 new'&&c.rows.length===3&&!c.rows.some(x=>/^[\u2605\u2713]/.test(x)),T+'the Colle\'s first card says how many lines are new: "'+(c&&c.head)+'"',c);
    // one of them, played clean, on his phone
    if(geo==='kunal761'){const v=lesson(CO).vars[0],r=E.loadSANs(v.line);await D.tapBtn(b,/^Watch the moves/,400).catch(()=>{});await D.pickLine(b,v.name,{after:700});await D.toEnd(b);await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,800);let n='';
    for(let i=0;i<r.plies.length;i+=2){const u=uci(r.plies[i].move);await b.move(u.slice(0,2),u.slice(2,4),900);n=norm(await D.noteText(b));if(/Complete!/.test(n))break;}
    const z=await card(/^Colle System/);L.say(/Complete!/.test(n)&&/Still mastered/.test(n)&&!!z&&z.head==='Side lines \u00b7 2 new'&&z.rows[0]==='\u2713 '+v.name&&z.rows.filter(x=>/^\u2713/.test(x)).length===1,T+'one new line played with no mistakes: "'+n.slice(-60)+'", and two are left: "'+(z&&z.head)+'", "'+(z&&z.rows[0])+'"',{note:n.slice(0,200),z});}/* the Train page lists what is due, and he has just practiced this one */
  }catch(e){L.say(false,T+'the block stopped: '+String(e&&e.message||e).slice(0,200));}
  L.say(b.errs.length===0,'TC-LS40s '+geo+' he had learned them before: zero app errors',b.errs.slice(0,3));await b.close();}
const BLOCKS=(process.env.CT_G589_BLOCKS||'').split(',').filter(Boolean);   // cards, marks, back (of the cards only the lesson he comes back to): some of the screen half (never the graded run)
async function screenHalf(geo){const T=geo+' ';if(!BLOCKS.length||BLOCKS.includes('marks'))await marksScreen(geo);const all=!BLOCKS.length||BLOCKS.includes('cards');if(!all&&!BLOCKS.includes('back'))return;
  const launch=async(nm,o)=>{const b=await L.launch(L.geoOpts({geo,name:'g589-'+nm+'-'+geo,store:store(o)}));await b.open();await b.settle(600);return b;};const read=(b)=>b.page.evaluate(READ);
  const more=async(b)=>{await b.page.click('button[aria-label="More for this lesson"]',{timeout:4000}).catch(()=>{});await b.settle(500);const s=await b.page.evaluate(SHEET);await D.closeSheet(b);return s;};
  const close=async(b)=>{await b.page.click('button[aria-label="Close lesson"]',{timeout:4000}).catch(()=>{});await b.settle(400);};const shut=async(b)=>{if(await D.hasBtn(b,/^Watch the moves$/))await D.tapBtn(b,/^Watch the moves$/,300);};
  // his games are played out while the list of lessons is up, and for a fifth of a second as a lesson opens; a lesson opened sooner than that has its box in the More sheet only. So the
  // first lesson of a launch is opened after a second and a half on the list, as a player would who looks for it
  const listed=async(b,grp,re,o)=>{await D.group(b,grp);await b.settle(1500);await D.openRow(b,re,o);};
  // the first visit
  if(all){const b=await launch('first',{});let c=null,f=null,it=null,ro=null,err=null,line=null;const op=lesson('Colle System');
   try{await listed(b,'Openings',/^Colle System$/);await b.settle(700);c=await read(b);if(process.env.CT_SHOTS)await b.shot('557-ls40-colle-'+geo);
     const k=c.card,fine=!!k&&k.said===COLLE;
     L.say(fine&&/^your games$/i.test(k.head||'')&&k.words.indexOf(k.said)>k.words.indexOf(norm(op.idea))&&k.words.indexOf(norm(op.idea))>=0&&k.words.indexOf(k.said)<k.words.indexOf(norm(op.plans))&&!k.cut&&k.fs>=12&&k.sBox[0]>=k.box[0]&&k.sBox[2]<=k.box[2],'TC-LS40j '+T+'the Colle\'s first card says how his games went: "'+(k&&(k.head+': '+k.said))+'", between its first text and its plan, whole, at '+(k&&k.fs)+' points',k&&{said:k.said,head:k.head,words:k.words.slice(0,220),fs:k.fs,cut:k.cut});
     L.say(!!k&&k.go.h>=43.5&&k.go.hit&&k.go.inCard&&k.go.box[3]<=k.vh+0.5&&k.box[1]>=-0.5&&k.box[3]<=k.vh+0.5&&k.box[0]>=-0.5&&k.box[2]<=k.vw+0.5,'TC-LS40k '+T+'the card is on the screen ('+(k&&k.box.join(','))+') and its button is there as it comes up, '+(k&&k.go.h)+' tall and under the finger',k&&{go:k.go,box:k.box,scroll:k.scroll});
     const names=(op.vars||[]).map(v=>v.name);L.say(!!k&&names.length>=3&&k.rows.map(r=>r.t).join('|')===names.join('|')&&k.rows.every(r=>r.h>=43.5&&r.hit&&!r.cut),'TC-LS40l '+T+'under it the lesson\'s side lines by name, in order, each 44 tall, whole and under the finger: '+(k?k.rows.map(r=>r.t+' ('+r.h+')').join(', '):'none')+'',k&&k.rows);
     if(k&&k.rows.length){await b.page.evaluate((n)=>{const e=[...document.querySelectorAll('button')].find(x=>(x.innerText||'').replace(/\s+/g,' ').trim()===n&&x.getBoundingClientRect().height>1);if(e)e.scrollIntoView({block:'center'});},names[0]);await b.settle(200);await D.tapBtn(b,new RegExp('^'+names[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$'),700);line=await read(b);if(process.env.CT_SHOTS)await b.shot('557-ls40-line-'+geo);}
     L.say(!!line&&line.title==='Colle System: '+names[0]&&!!line.card&&line.card.words.includes(norm(op.vars[0].idea))&&!line.card.said,'TC-LS40l '+T+'a tap on the first opens it ("'+(line&&line.title)+'") with its own first card, which has no box',line&&{title:line.title,words:line.card&&line.card.words.slice(0,120)});await shut(b);
     await D.openLesson(b,'Openings',/^French Defense$/);await b.settle(500);f=await read(b);await shut(b);await D.openLesson(b,'Openings',/^Italian Game$/);await b.settle(500);it=await read(b);await shut(b);
     await D.openLesson(b,'Gambits',/^Englund Gambit: Rosen Trap$/);await b.settle(500);ro=await read(b);if(process.env.CT_SHOTS)await b.shot('557-ls40-rosen-'+geo);await shut(b);
   }catch(e){err=String(e&&e.message||e).slice(0,200);}
   {const k=ro&&ro.card,g=k&&k.go;L.say(!err&&!!k&&k.said===BOX[2][2]&&!k.cut&&g.h>=43.5&&g.hit&&g.inCard&&(geo!=='se'||g.held)&&(!g.held||g.under<=16),'TC-LS40k '+T+'the Rosen Trap\'s card is longer: its button is '+(g&&g.held?'held at the card\'s foot, '+g.under+' over its edge, so no words show under it':'in its place')+', '+(g&&g.h)+' tall and under the finger',{err,go:g,said:k&&k.said,box:k&&k.box,scroll:k&&k.scroll});}
   {const B=[['the Colle',c],['the French',f],['the Italian',it],['the Rosen Trap',ro]].flatMap(([n,x])=>((x&&x.card&&x.card.boxes)||[]).map(b=>({n,...b}))),bad=B.filter(b=>Math.abs(b.lines-Math.round(b.lines))>0.04);
    L.say(!err&&(geo!=='se'||B.length>=1)&&!bad.length,'TC-LS40k '+T+'the boxes of words that scroll by themselves on these four cards end on a whole line: '+(B.length?B.map(b=>b.n+' "'+b.t.slice(0,24)+'..." '+b.lines+' lines').join(', '):'none of them scrolls here'),{bad,B});}
   L.say(!err&&!!f&&!!f.card&&f.card.words.startsWith('French Defense')&&!f.card.said&&!!it&&!!it.card&&it.card.words.startsWith('Italian Game')&&!it.card.said,'TC-LS40m '+T+'no box on the French (four games) and none on White\'s Italian (ten games, all with Black); their first cards are up',{err,f:f&&f.card&&f.card.words.slice(0,60),it:it&&it.card&&it.card.words.slice(0,60)});
   L.say(b.errs.length===0,'TC-LS40s '+T+'first visit: zero app errors',b.errs.slice(0,3));await b.close();}
  // he has been there before
  {const place={'Colle System':{p:'d',v:'',k:4},'Rousseau Gambit':{p:'p',v:'',k:2,msg:'',n:0,h:0,m:0,b:1}};const b=await launch('again',{ct_lessonplace:place});let one=null,n1=null,n2=null,sh=null,two=null,pr=null,ps=null,err=null;
   try{await listed(b,'Openings',/^Colle System$/,{keep:true});await b.settle(700);one=await read(b);await shut(b);n1=await D.demoPly(b);await b.settle(2400);n2=await D.demoPly(b);sh=await more(b);await close(b);
     await D.openLesson(b,'Openings',/^Colle System$/,{keep:true});await b.settle(700);two=await read(b);await close(b);
     await D.openLesson(b,'Gambits',/^Rousseau Gambit$/,{keep:true});await b.settle(700);pr=await read(b);ps=await more(b);if(process.env.CT_SHOTS){await b.page.click('button[aria-label="More for this lesson"]').catch(()=>{});await b.settle(500);await b.shot('557-ls40-sheet-'+geo);await D.closeSheet(b);}
   }catch(e){err=String(e&&e.message||e).slice(0,200);}
   L.say(!err&&!!one&&!!one.card&&one.card.said===COLLE&&n1===4,'TC-LS40n '+T+'a lesson he has opened before shows its card once with his games, and under it is the place he left (move '+n1+' of the demo)',{err,said:one&&one.card&&one.card.said,n1});
   L.say(!err&&n1===4&&n2>n1,'TC-LS40n '+T+'and its button Watch the moves goes on from there: move '+n1+', then '+n2,{err,n1,n2});
   L.say(!err&&!!two&&!two.card&&two.title==='Colle System'&&!!sh&&sh.up&&sh.said===COLLE,'TC-LS40n '+T+'the next time no card comes, and the More sheet says the same: "'+(sh&&sh.said)+'"',{err,two,sh});
   L.say(!err&&!!pr&&!pr.card&&pr.title==='Rousseau Gambit'&&!!ps&&ps.up&&ps.said===BOX[3][2],'TC-LS40p '+T+'a lesson left in practice opens with no card over it, and the More sheet has the box: "'+(ps&&ps.said)+'"',{err,pr,ps});
   L.say(b.errs.length===0,'TC-LS40s '+T+'come back to: zero app errors',b.errs.slice(0,3));await b.close();}
  // a player with no games
  if(all){const b=await launch('none',{ct_accts:[],ct_ccuser:'',ct_acctmine:{},ct_acctgames:{},ct_lessonplace:{'Rousseau Gambit':{p:'d',v:'',k:2}}});let c=null,s=null,r=null,err=null;
   try{await D.openLesson(b,'Openings',/^Colle System$/,{keep:true});await b.settle(700);c=await read(b);await shut(b);s=await more(b);await close(b);await D.openLesson(b,'Gambits',/^Rousseau Gambit$/,{keep:true});await b.settle(700);r=await read(b);}catch(e){err=String(e&&e.message||e).slice(0,200);}
   L.say(!err&&!!c&&!!c.card&&!c.card.said&&!c.card.head&&c.card.rows.length>=3&&!!s&&s.up&&!s.said&&!!r&&!r.card&&r.title==='Rousseau Gambit','TC-LS40q '+T+'with no games there is no box, on the Colle\'s card or in its More sheet, and a lesson he comes back to opens with no card',{err,card:c&&c.card&&c.card.words.slice(0,80),s,r});
   L.say(b.errs.length===0,'TC-LS40s '+T+'no games: zero app errors',b.errs.slice(0,3));await b.close();}
}

L.run(async()=>{
  const V=nodeHalf();marks();
  if(PARTS.includes('engine'))await engineHalf(V);else L.note('SCOPED: the engine half was left out (CT_G589_PARTS='+PARTS.join(',')+') - TC-LS40h and TC-LS40i did not run');
  if(PARTS.includes('screen'))for(const geo of GEOS)await screenHalf(geo);else L.note('SCOPED: the screen half was left out (CT_G589_PARTS='+PARTS.join(',')+') - TC-LS40j to TC-LS40s did not run');
},'589-three-lessons-go-on-where-his-games-begin');
