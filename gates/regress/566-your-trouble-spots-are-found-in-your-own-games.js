'use strict';
// gates/regress/566-your-trouble-spots-are-found-in-your-own-games.js - YOUR TROUBLE SPOTS ARE FOUND IN YOUR OWN GAMES. TC-DR12a..y, US-R381.
//
// WHY [#557 DR12, batch 18 B13; jobs/your-trouble-spots-are-found-in-your-own-games-2026-12-23, his idea of 4:20pm ET on 23 Dec 2026 on question 293: "ask people to practice these
// lines since we can actually see where they are struggling"; his answer A at 4:42pm]: a page of Review groups his games by what was played and names the ones where he scores well under
// his usual, six games at the least, worst first. Each figure is a count of games that can be opened, and nothing on the page is a guess.
//
// WHAT IT READS. The node lines (a to p) read chess.jsx as it stands in this tree (gates/engine-extract.js; the md5 is printed), never a copy of the functions; the lesson names are
// lessons.js's own list. The page lines (q to y) drive the app in a browser. EVERY GAME IS MADE UP HERE, apart from the 40 of gates/fixtures/kunal that h and p read, and every figure a
// line expects is worked out by hand from those games: none is asked of the function first.
//   ONE QUESTION, gamesAsk(rows,q), for this page and for LS40's first card of an opening (the lead's word of 24 Dec):
//   TC-DR12a a row: the first 40 half-moves of a stored game read out of a movetext with clock notes and a variation, its date, and the lesson it goes under, whatever the order of its
//            moves (re-keyed at DR17, batch 18 B11: it went by the exact order, and the same set-up begun with 1.Nf3 had no name).
//   TC-DR12b his colour: won, drawn and lost from his side, and all twelve with no colour named.
//   TC-DR12c an opening by the app's name for it.
//   TC-DR12d a set-up, whatever the order of moves: the men stood there together after one of his first eight moves. A bishop traded off at move 5 still counts; a set-up
//            complete at move 9 does not; one more man asked for leaves out the games that never had all of them at once.
//   TC-DR12e an exact position from move 3 to move 8: three orders of moves reach it; the side to move is part of it; a position first reached at move 9, or at move 2, is not.
//   TC-DR12f one move of the other side among its first five, as written without + or #: at move 1, 2 and 3 it counts, at move 6 it does not.
//   TC-DR12g the answer: the games behind a figure, newest first; the other side's early moves that came in three games or more, most games first, each with its own figures, and
//            left out when a reply was asked for.
//   TC-DR12h a game is played out once: what gamesLook keeps is what the app's full reader (loadSANs) finds, over his 40 games and over a castle, a promotion, a capture in
//            passing and a square two knights can reach; gamesWarm plays out one game a call at the least, says how many are left, and an ask after it plays out none.
//   THE FINDER, spotFind, over thirteen families of made-up games (74 of them):
//   TC-DR12i the three spots by hand: the Colle against an early ...g6 whatever the order of moves, the Spanish where White takes on c6 and then on e5, 1.d4 e5 2.dxe5; six games are
//            asked for, and 15 in 100 under his usual with that colour; the ones that fall just short of either are not spots, nor is a group of more than a quarter of his games.
//   TC-DR12j how far behind he is after move 10 makes a spot too, with its results near his usual; two groups that are mostly the same games are one spot.
//   TC-DR12k what the engine is asked to read, each game once: the games of the spots whole and first (the newest 24 of each), the others for their tenth move alone.
//   TC-DR12l his opening as the lessons name it whatever the order of moves, the names of the spots by rule, and the sentence Home has for each (it threw for a spot of two captures, and the
//            reading stopped there: found on 24 Dec 2026 by the look at the three boxes).
//   TC-DR12m with fewer than six games of anything there is no spot, nothing to read, and the number for the page to say.
//   THE READING, spotRead and spotSlip, with an engine made up in this file:
//   TC-DR12n where he stood after move 10 and after move 20, and each move from his second to his twentieth that cost more than 0.3 with the game not yet lost or won; every
//            position asked for once; an engine that stops half way leaves nothing.
//   TC-DR12o the games of a spot together (the middle one after 10 and after 20, and of the best moves he missed by 0.7 of a pawn or more in three games or more the one whose misses
//            cost him most), and the line in words, every form of it. A move that made the game his opening is his choice, not a slip.
//   TC-DR12p over his 40 games with their stored reviews: each game reads what its review holds, turned to his side.
//   THE PAGE, in a browser, at 375x761, 320x568 and sideways with the island's insets; the made-up player's readings are in the store:
//   TC-DR12q three cards, worst first: the name, his colour, the results as a bar and in words, the line. A friend's games and a game set up from a position are not counted. Nothing cut,
//            nothing under 12 points, every button 44 or more, Review lit on the bar, and Back leads to the list at the place he left.
//   TC-DR12r with fewer than six games of anything the page says so and shows none; with no games it says that.
//   TC-DR12s a tap on a card opens the games behind it, each figure of the card with them; a tap on a game opens its review, and the way back leads to the page again.
//   TC-DR12t every game is read once: with all read before no engine is asked for anything; the ones that are not are read by one engine, which stops for a review; and on Review's list nothing is read
//            for a player who has never opened the page.
//   TC-DR12z which games are his: none of an account whose question on Review ("Is a_friend your account?") he has not answered, and all of them once he says yes; with nothing but such an account the page asks
//            for the answer and does not say that there are no games. (Until 24 Dec 2026 a friend's games counted as his until he said no.) And none of another game than chess: King of the Hill, Three-check,
//            Antichess, Atomic, Crazyhouse, by what Lichess and Chess.com write of them (in node), and twelve lost ones of King of the Hill in the app.
//   TC-DR12v zero app errors.
//   THE THREE BOXES OVER REVIEW'S GAMES, the way to the page (question 309, his answer at 11:40am ET on 24 Dec 2026: "B, and you can remove the word your because it's there in all 3 boxes, and
//   that will give you some space for a picture or something, or maybe just make the boxes smaller"), at the same three sizes:
//   TC-DR12w the row: Practice mistakes, Brilliant moves, Trouble spots, no "your" in it; one height, one width, 7 apart; a picture 32 square in each where there is room and none at 320; the
//            names on two lines and the row 54 tall at his phone (it was 62), one line and 46 sideways, as it was; nothing cut or under 12 points; Add games 10 under the row, and at his phone
//            three games whole over the tab bar.
//   TC-DR12x the counts: "3 due", "2 found", "3 found", the last as many as the page has. Until the games are looked through the third box has its name and an empty line, and it does not move or
//            grow when the count comes. A new phone: "none yet", faded, "50 famous" and "none yet", and the third opens the page that says why.
//   TC-DR12y each box is a button over its whole face: every point of it is the button's, and a tap on its picture or in its far corner opens it; the page is titled Trouble spots.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: a to p use no engine. q, r and s start none (the readings are stored; a review in s uses the app's own). t runs the app's own analysis
// engine, the single one (sfAna), over twelve made-up games; ct_pool '3' is set for the review in it.
// HOW TO RUN A PART: CT_G566_ONLY=node or page; CT_G566_GEOS=kunal761,se,w812h375; CT_G566_PARTS=b,o,q,r,s,t (b: the three boxes; o: which games are his).
// KNOW ITS LIMIT: the readings here are made up or come out of stored reviews. That a light search finds the figures a deep one does is measured in claude/agents/DR12-trouble-spots-557.md, and
// that his own spots are the three of question 293 is read over his full games by gates/trouble-spots.js, outside the repository.
// CONTROLS: gates/pairs/jobs/your-trouble-spots-are-found-in-your-own-games-2026-12-23.json and its second file, --page.json. The two newest node breaks (what counts from move 2 on, and a free man left standing) were seen red on
// 24 Dec 2026 over a copy of chess.jsx (CT_SRC); neither file has run as a whole, and no line of the page has run.
// CONTROL-RECORD: 10d82c69 2026-12-24 total=57 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G566_ONLY=node how=#557 DR12 (batch 18, B1): breaks/566-the-finder-forgets-the-two-captures.diff - red: TC-DR12l (the Spanish of two captures THROWS); the real code 57 of 57. The page's lines, the three boxes among them (TC-DR12w to y), and their breaks have not run in a browser
// CONTROL-RECORD: 1bbb0ea9 2026-12-24 total=58 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G566_ONLY=node how=#557 DR12 (batch 18, B37), gates/pairs/breaks/566-an-events-name-makes-it-another-game.diff - red: TC-DR12z in node (5 of 7 games of chess are chess); the real code 58 of 58
const fs=require('fs'),path=require('path'),vm=require('vm');const L=require('../lib');const E=require('../engine-extract.js');
console.log('566-your-trouble-spots-are-found-in-your-own-games: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const ROOT=path.join(__dirname,'..','..');
const OPEN=(()=>{const c={window:{}};vm.runInNewContext(fs.readFileSync(path.join(ROOT,'lessons.js'),'utf8'),c);return c.window.CTLESSONS.OPENINGS;})();
// ── the twelve games. [key, his colour, the result from his side, the date, the moves]
const G=[
 // White, the Colle by the lesson's own order of moves: the app names it
 ['w1','w','win',10,'1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. Bd3 c5 5. c3 Nc6 6. Nbd2 Bd6 7. O-O O-O 8. Re1 Qc7'],
 // White, the same set-up by another order (1.Nf3, c3 before e3) against ...g6 at move 1: a Colle too
 ['w2','w','loss',20,'1. Nf3 g6 2. d4 Bg7 3. c3 d6 4. e3 Nf6 5. Bd3 O-O 6. O-O Nbd7 7. Nbd2 e5 8. e4 Re8'],
 // White, ...g6 at move 2
 ['w3','w','loss',30,'1. d4 Nf6 2. Nf3 g6 3. e3 Bg7 4. Bd3 d6 5. c3 O-O 6. O-O Nbd7 7. Nbd2 e5 8. e4 Re8'],
 // White, the bishop is traded off at move 5, before c3 is played
 ['w4','w','draw',40,'1. d4 d5 2. Nf3 Bf5 3. e3 e6 4. Bd3 Bxd3 5. Qxd3 Nf6 6. O-O c6 7. c3 Nbd7 8. Nbd2 Be7'],
 // White, ...g6 at move 3
 ['w5','w','win',50,'1. d4 d5 2. Nf3 Nf6 3. e3 g6 4. Bd3 Bg7 5. c3 O-O 6. Nbd2 c5 7. O-O Nc6 8. Re1 Qc7'],
 // White, a Queen's Gambit: pawn on c4, the four men d4 e3 Nf3 Bd3 together only at move 7, ...g6 at move 6
 ['w6','w','loss',60,'1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 g6 7. Bd3 c6 8. O-O Nbd7'],
 // White, the bishop reaches d3 at move 9
 ['w7','w','loss',70,'1. d4 d5 2. Nf3 Nf6 3. e3 e6 4. c3 c5 5. Nbd2 Nc6 6. Be2 Bd6 7. O-O O-O 8. b3 b6 9. Bd3 Bb7'],
 // Black, the Spanish where White takes on c6 and then on e5
 ['b1','b','loss',15,'1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6 5. Nxe5 Qd4 6. Nf3 Qxe4+ 7. Qe2 Qxe2+ 8. Kxe2 Bg4'],
 ['b2','b','loss',25,'1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6 5. Nxe5 Nf6 6. d3 Bd6 7. Nf3 O-O 8. O-O Bg4'],
 // Black, the same position after 5.Nxe5 by another order of his own moves (2...a6, 3...Nc6)
 ['b3','b','win',35,'1. e4 e5 2. Nf3 a6 3. Bb5 Nc6 4. Bxc6 dxc6 5. Nxe5 Qd4 6. Nf3 Qxe4+ 7. Qe2 Qxe2+ 8. Kxe2 Bg4'],
 // Black, 1.d4 e5 and White takes: the app names it
 ['b4','b','draw',45,'1. d4 e5 2. dxe5 Nc6 3. Nf3 Qe7 4. Bf4 Qb4+ 5. Bd2 Qxb2 6. Nc3 Bb4 7. Rb1 Qa3 8. Nd5 Ba5'],
 // Black, the other side's fifth move is written with a check mark
 ['b5','b','loss',55,'1. e4 e5 2. Nf3 d6 3. Bc4 Bg4 4. Nc3 h6 5. Bxf7+ Kxf7 6. Nxe5+ dxe5 7. Qxg4 Nf6 8. Qf5 Nc6'],
];
const rows=G.map(g=>E.gamesRow({pgn:g[4],date:g[3]},g[0],g[1],g[2],OPEN));
const ask=(q)=>E.gamesAsk(rows,q);
const fig=(a)=>a.n+' games, '+a.w+' won, '+a.d+' drawn, '+a.l+' lost';
const is=(a,n,w,d,l)=>!!a&&a.n===n&&a.w===w&&a.d===d&&a.l===l;
const keys=(a)=>(a&&a.keys||[]).join(',');const sorted=(a)=>(a&&a.keys||[]).slice().sort().join(',');
// a position after n half-moves of a made-up game, by the app's full reader
const after=(k,n)=>{const g=G.find(x=>x[0]===k);const R=E.loadSANs(E.pgnSans(g[4],40).slice(0,n));if(R.positions.length!==n+1)throw new Error('game '+k+' does not read to half-move '+n);return E.toFEN(R.positions[n]);};
const two=(f)=>f.split(' ').slice(0,2).join(' ');
const near=(v,w)=>Math.abs(v-w)<0.01;
const SIZES={kunal761:{geo:'kunal761'},se:{geo:'se'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47'}},ONLY=process.env.CT_G566_ONLY||'';const PART=(p)=>{const x=process.env.CT_G566_PARTS;return !x||x.split(',').includes(p);};const GEOS=(process.env.CT_G566_GEOS||Object.keys(SIZES).join(',')).split(',').filter(x=>SIZES[x]);

L.run(async()=>{
  // every made-up game reads to its end with the app's full reader: a line below is about the question, never about a typing slip in this file
  const bad=G.filter(g=>{const s=E.pgnSans(g[4],40);const R=E.loadSANs(s);return !(R.ok&&R.plies.length===s.length&&s.length>=16);}).map(g=>g[0]);
  L.say(bad.length===0&&G.length===12,'TC-DR12a DENOMINATOR the twelve made-up games read to their end, sixteen half-moves or more each, with the app\'s full reader ('+(bad.length?bad.join(',')+' do not':'12 of 12')+')',{bad});

  // ── a: a row
  {const long='[Event "Live Chess"]\n[White "gatefriend"]\n[Black "Stranger"]\n[Result "1-0"]\n\n'+Array.from({length:30},(_,i)=>(i+1)+'. '+(i%2?'Ng1 {[%clk 0:09:5'+(i%10)+']} '+(i+1)+'... Ng8':'Nf3 {[%clk 0:09:58]} '+(i+1)+'... Nf6 (1... d5 2. d4) $1')).join(' ')+' 1-0';
   const r=E.gamesRow({pgn:long,date:1796000000000},'cc:1796000000000:gatefriend:Stranger','w','win',OPEN);
   const want=Array.from({length:40},(_,i)=>['Nf3','Nf6','Ng1','Ng8'][i%4]);
   L.say(!!r&&r.k==='cc:1796000000000:gatefriend:Stranger'&&r.side==='w'&&r.res==='win'&&r.at===1796000000000&&r.sans.length===40&&r.sans.join(' ')===want.join(' '),'TC-DR12a a row keeps the game\'s key, his colour, the result from his side and its date, and its first 40 half-moves of 60, read past the clock notes, a variation and a mark ('+(r?r.sans.length:'?')+' moves, the first four "'+(r?r.sans.slice(0,4).join(' '):'')+'")',{sans:r&&r.sans.slice(0,8)});
   const op=(k)=>rows.find(x=>x.k===k).op;
   L.say(op('w1')==='Colle System'&&op('b4')==='Englund Gambit'&&op('b1')==='Ruy López (Spanish)'&&op('w2')==='Colle System'&&op('w6')==="Queen's Gambit",'TC-DR12a the app\'s name for a game, whatever the order of its moves: w1 is "'+op('w1')+'", b4 "'+op('b4')+'", b1 "'+op('b1')+'", w2, the same set-up as w1 begun with 1.Nf3, "'+op('w2')+'", and w6, with a pawn on c4, "'+op('w6')+'"',{w1:op('w1'),w2:op('w2'),w6:op('w6')});}

  // ── z: another game than chess. What Lichess writes in the text of every game ([Variant]), and what Chess.com has: the event's name, how it was lost, and what the site calls it
  {const li=(k)=>({pgn:'[Event "Rated '+(k==='Standard'?'Blitz':k)+' game"]\n[Site "https://lichess.org/abcdefgh"]\n[Variant "'+k+'"]\n\n1. e4 e5'}),cc=(e,o)=>({pgn:'[Event "'+e+'"]\n[Site "Chess.com"]\n\n1. e4 e5',wr:'resigned',...o});
   const other=['King of the Hill','Three-check','Antichess','Atomic','Horde','Racing Kings','Crazyhouse','Chess960'].map(li).concat([cc('Live Chess - King of the Hill'),cc('Live Chess - 3 Check'),cc('Live Chess',{wr:'kingofthehill'}),cc('Live Chess',{rules:'crazyhouse'})]),chess=[li('Standard'),cc('Live Chess'),cc('Live Chess',{rules:'chess'}),{pgn:'[Event "Atomic Arena"]\n[Variant "Standard"]\n\n1. e4'},{pgn:'1. e4 e5'}];
   // a club's match that is named after another kind and is chess: what the site calls it goes above the name, and is kept with the game for that
   const club=cc('Friends of Chess960 - Round 1',{rules:'chess'}),kept={pgn:club.pgn,wr:club.wr,...E.ccKind(club)};chess.push(club,kept);
   L.say(other.length===12&&!other.some(E.gamesChess)&&chess.every(E.gamesChess)&&JSON.stringify([E.ccKind({rules:'threecheck'}),E.ccKind({rules:'chess',pgn:cc('Live Chess').pgn}),E.ccKind({})])==='[{"rules":"threecheck"},null,null]'&&kept.rules==='chess'&&chess.length===7,'TC-DR12z '+other.filter(x=>!E.gamesChess(x)).length+' of '+other.length+' games of other kinds of chess are none of his here, '+chess.filter(E.gamesChess).length+' of '+chess.length+' of chess are, a tournament called Atomic Arena and a club match called Friends of Chess960 among them; what Chess.com calls a game is kept with it where it is not chess, or where its name says another thing',{other:other.map(E.gamesChess),chess:chess.map(E.gamesChess)});}
  // ── b: his colour
  {const w=ask({side:'w'}),b=ask({side:'b'}),all=ask({});
   L.say(is(w,7,2,1,4)&&is(b,5,1,1,3)&&is(all,12,3,2,7),'TC-DR12b with White: '+fig(w)+' (7, 2, 1, 4 by hand); with Black: '+fig(b)+' (5, 1, 1, 3); no colour named: '+fig(all)+' (12, 3, 2, 7)',{w,b});
   L.say(sorted(w)==='w1,w2,w3,w4,w5,w6,w7'&&sorted(b)==='b1,b2,b3,b4,b5','TC-DR12b each figure names its games: White\'s are '+sorted(w)+', Black\'s '+sorted(b),{});}

  // ── c: the app's name
  {const c=ask({side:'w',op:'Colle System'}),e=ask({side:'b',op:'Englund Gambit'}),x=ask({side:'b',op:'Colle System'});
   L.say(is(c,6,2,1,3)&&sorted(c)==='w1,w2,w3,w4,w5,w7'&&is(e,1,0,1,0)&&keys(e)==='b4'&&is(x,0,0,0,0),'TC-DR12c by the app\'s name: Colle System with White is '+fig(c)+' ('+sorted(c)+'; by hand all but w6, which has its pawn on c4), Englund Gambit with Black '+fig(e)+', and Colle System with Black '+fig(x),{c,e});}

  // ── d: a set-up, whatever the order of moves
  {const four=['Pd4','Pe3','Nf3','Bd3'],a=ask({side:'w',has:four}),b=ask({side:'w',has:four.concat(['Pc3'])}),o=ask({side:'w',has:['Bd3','Nf3','Pe3','Pd4']});
   L.say(is(a,6,2,1,3)&&sorted(a)==='w1,w2,w3,w4,w5,w6','TC-DR12d pawns on d4 and e3, a knight on f3 and a bishop on d3 together after one of his first eight moves: '+fig(a)+' ('+sorted(a)+'). By hand six: w2 began 1.Nf3, w4 had them after move 4 and lost the bishop at move 5, w6 had them at move 7; w7, whose bishop comes at move 9, is not one',{a});
   L.say(is(b,4,2,0,2)&&sorted(b)==='w1,w2,w3,w5','TC-DR12d with a pawn on c3 as well: '+fig(b)+' ('+sorted(b)+'). By hand four: w4 played c3 when the bishop was gone, w6 has its pawn on c4',{b});
   L.say(keys(o)===keys(a)&&is(o,6,2,1,3),'TC-DR12d the men may be named in any order: the same '+o.n+' games',{});}

  // ── e: an exact position
  {const P=after('b1',9),a=ask({side:'b',pos:P}),s=ask({side:'b',pos:two(P)}),w=ask({side:'b',pos:P.replace(' b ',' w ')});
   L.say(two(P)==='r1bqkbnr/1pp2ppp/p1p5/4N3/4P3/8/PPPP1PPP/RNBQK2R b','TC-DR12e DENOMINATOR the position asked for is the one after 5.Nxe5 in the Spanish where White takes on c6 and on e5: "'+two(P)+'"',{P});
   L.say(is(a,3,1,0,2)&&sorted(a)==='b1,b2,b3','TC-DR12e that position, with Black: '+fig(a)+' ('+sorted(a)+'). By hand three, b3 among them, which played ...a6 before ...Nc6',{a});
   L.say(keys(s)===keys(a)&&is(w,0,0,0,0),'TC-DR12e given as its first two fields it is the same '+s.n+' games; the same board with White to move is '+w.n+' games',{});
   const p8=after('w7',16),p9=after('w7',17),p2=after('b4',3),a8=ask({side:'w',pos:p8}),a9=ask({side:'w',pos:p9}),a2=ask({side:'b',pos:p2});
   L.say(is(a8,1,0,0,1)&&keys(a8)==='w7'&&is(a9,0,0,0,0)&&is(a2,0,0,0,0),'TC-DR12e from move 3 to move 8: w7\'s position after Black\'s eighth move is '+a8.n+' game, its position after 9.Bd3 is '+a9.n+', and b4\'s position after 2.dxe5 is '+a2.n,{});}

  // ── f: one move of the other side among its first five
  {const g=ask({side:'w',reply:'g6'}),c=ask({side:'b',reply:'Bxf7'}),cp=ask({side:'b',reply:'Bxf7+'}),t=ask({side:'b',reply:'dxe5'}),own=ask({side:'w',reply:'Nf3'});
   L.say(is(g,3,1,0,2)&&sorted(g)==='w2,w3,w5','TC-DR12f against ...g6 among Black\'s first five moves, with White: '+fig(g)+' ('+sorted(g)+'). By hand three, at move 1, 2 and 3; w6, where it came at move 6, is not one',{g});
   L.say(is(c,1,0,0,1)&&keys(c)==='b5'&&keys(cp)==='b5'&&is(t,1,0,1,0)&&keys(t)==='b4','TC-DR12f a move is asked for as it is written without its check mark: Bxf7 finds '+keys(c)+' (written Bxf7+ in the game), Bxf7+ finds '+keys(cp)+', and dxe5 with Black finds '+keys(t),{});
   L.say(is(own,0,0,0,0),'TC-DR12f it is the OTHER side\'s move: Nf3, which he played himself in all seven, is '+own.n+' games',{});}

  // ── g: the answer
  {const g=ask({side:'w',reply:'g6'}),w=ask({side:'w'}),R=w.replies||[];
   L.say(keys(g)==='w5,w3,w2'&&keys(ask({side:'b'}))==='b5,b4,b3,b2,b1','TC-DR12g the games behind a figure come newest first: '+keys(g)+' and '+keys(ask({side:'b'})),{});
   const want=[['Nf6',7,2,1,4],['d5',5,2,1,2],['O-O',4,1,0,3],['e6',4,1,1,2],['Bg7',3,1,0,2],['g6',3,1,0,2]];
   const same=R.length===want.length&&want.every((x,i)=>R[i].reply===x[0]&&is(R[i],x[1],x[2],x[3],x[4]));
   L.say(same,'TC-DR12g Black\'s early moves against him that came in three games or more, most games first: '+R.map(x=>x.reply+' '+x.n+' ('+x.w+' '+x.d+' '+x.l+')').join(', ')+'. By hand: Nf6 7 (2 1 4), d5 5 (2 1 2), O-O 4 (1 0 3), e6 4 (1 1 2), Bg7 3 (1 0 2), g6 3 (1 0 2); ...c5, which came twice, is not there',{R});
   L.say(!('replies' in g)&&Array.isArray(w.replies),'TC-DR12g the early moves are left out of an answer that was asked for one of them',{});}

  // ── h: a game is played out once
  {const t=fs.readFileSync(path.join(ROOT,'gates/fixtures/kunal/kunal-40.pgn'),'utf8').split(/\n\n(?=\[Event )/).filter(s=>s.trim());
   const extra=[['x1','w','1. e4 d5 2. exd5 c6 3. dxc6 Nf6 4. cxb7 Nbd7 5. bxa8=Q Qc7 6. Qxa7 e5 7. Qa4 Bd6 8. Nc3 O-O'],   // a promotion, and Black castles
                ['x2','b','1. e4 a6 2. e5 d5 3. exd6 Nc6 4. dxc7 Qxc7 5. Nf3 Bg4 6. Be2 O-O-O 7. O-O e5 8. d3 Nf6'],      // a capture in passing, both castles
                ['x3','w','1. Nf3 d5 2. Nc3 Nf6 3. Nd4 e5 4. Ndb5 a6 5. Na3 Bc5 6. Nab1 O-O 7. e3 Nc6 8. Be2 Re8']];      // squares two knights can reach
   const set=t.map((g,i)=>['k'+i,i%2?'b':'w',g.split('\n\n').slice(1).join(' ')]).concat(extra);
   let games=0,posN=0,posBad=0,ownN=0,ownBad=0;const worst=[];
   for(const [k,side,mv] of set){const r=E.gamesRow({pgn:mv,date:1},'h:'+k,side,'win',OPEN);const full=E.loadSANs(r.sans.slice(0,16));const Lk=E.gamesLook(r);games++;
     const P=full.positions.slice(4,17).map(p=>two(E.toFEN(p)));posN+=P.length;if(P.join('|')!==Lk.pos.join('|')){posBad++;worst.push(k);}
     const mine=[];for(let n=1;n<full.positions.length;n++)if((n%2===1)===(side==='w')){const S=[];const p=full.positions[n];for(let y=0;y<8;y++)for(let x=0;x<8;x++){const q=p.board[y][x];if(q&&q.c===side)S.push(q.t.toUpperCase()+'abcdefgh'[x]+(8-y));}mine.push(S.sort().join(','));}
     ownN+=mine.length;if(mine.join('|')!==Lk.own.map(S=>Object.keys(S).sort().join(',')).join('|'))ownBad++;}
   L.say(games===43&&posN>=500&&ownN>=300,'TC-DR12h DENOMINATOR his 40 games and three made up for a promotion, a capture in passing, both castles and a square two knights can reach: '+games+' games, '+posN+' positions from move 3 to move 8, '+ownN+' readings of his men after one of his moves',{games,posN,ownN});
   L.say(posBad===0&&ownBad===0,'TC-DR12h what is kept of a game played out is what the app\'s full reader finds: the positions differ in '+posBad+' games and his men in '+ownBad+(worst.length?' ('+worst.slice(0,4).join(',')+')':''),{worst:worst.slice(0,6)});
   // warming: five games nobody has asked about
   const fresh=G.slice(0,5).map((g,i)=>E.gamesRow({pgn:g[4],date:g[3]},'warm:'+i,g[1],g[2],OPEN));const n0=E.GAMES_LOOK.size,left=[],size=[];
   for(let i=0;i<6;i++){left.push(E.gamesWarm(fresh,0));size.push(E.GAMES_LOOK.size-n0);}
   L.say(left.join(',')==='4,3,2,1,0,0'&&size.join(',')==='1,2,3,4,5,5','TC-DR12h warmed with no time to spend, one game is played out a call and the number left is said: '+left.join(', ')+' left, '+size.join(', ')+' played out',{left,size});
   const n1=E.GAMES_LOOK.size;const a=E.gamesAsk(fresh,{side:'w',has:['Pd4','Pe3','Nf3','Bd3']});const more=E.GAMES_LOOK.size-n1;const all=E.gamesWarm(fresh.concat(rows),1e6);
   L.say(more===0&&a.n===5&&all===0,'TC-DR12h an ask after the warming plays out none again ('+more+' more; its answer is the five games), and with time to spend a warming leaves none ('+all+' left)',{});}
  // ═══ THE FINDER, in node, over made-up families of games. [name, his colour, the moves, one letter a game, oldest first: W won, D drawn, L lost]
  const FAM=[
   ['A1','w','d4 Nf6 Nf3 g6 e3 Bg7 Bd3 d6 c3 O-O O-O Nbd7 Nbd2 e5 e4 Re8','LLLW'],        // the Colle against ...g6 at Black's move 2,
   ['A2','w','Nf3 g6 d4 Bg7 c3 d6 e3 Nf6 Bd3 O-O O-O Nbd7 Nbd2 e5 e4 Re8','LLD'],         // begun with 1.Nf3, ...g6 at move 1,
   ['A3','w','d4 d5 Nf3 Nf6 e3 g6 Bd3 Bg7 c3 O-O Nbd2 c5 O-O Nc6 Re1 Qc7','LLL'],          // and at move 3: ten games, 1 won, 1 drawn, 8 lost, 15 in 100
   ['B','w','d4 d5 Nf3 Nf6 e3 e6 Bd3 c5 c3 Nc6 Nbd2 Bd6 O-O O-O Re1 Qc7','WWWWWWWDLLLL'],
   ['C','w','d4 d5 Nf3 Bf5 e3 e6 Bd3 Bxd3 Qxd3 Nf6 O-O c6 c3 Nbd7 Nbd2 Be7','WWWLLL'],
   ['D','w','d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 Qe7','WWWWLLLL'],       // the London: the bishop is out before the Colle's three men stand
   ['E1','b','e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 Nxe5 Qd4 Nf3 Qxe4+ Qe2 Qxe2+ Kxe2 Bg4','WLLL'],  // 3.Bb5, White takes c6 and then e5, at moves 4 and 5,
   ['E2','b','e4 e5 Nf3 Nc6 Bb5 Nf6 d3 Bc5 h3 g6 Bxc6 dxc6 Nxe5 O-O Nf3 Be6','LLL'],          // and at moves 6 and 7, the knight on f6: seven games, 1 won, 6 lost, no position and no early move in all seven
   ['E3','b','e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O Bg4 h3 h5 d3 Qf6 Nbd2 Ne7','WL'],
   ['F','b','d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3 Nd5 Ba5','WWWDLLLLL'],  // 1.d4 e5 2.dxe5: nine games, 3 won, 1 drawn, 5 lost, 38.9 in 100, near his usual
   ['F2','b','d4 e5 d5 Bc5 e4 d6 Nf3 Nf6 Bg5 O-O Nc3 Bg4 h3 Bh5 Nb5 Bg6','WL'],               // the same opening, and White does not take
   ['H','b','e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7','WWWWWWDLLLLL'],
   ['I','b','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O','WWWLLL']];
  let T=0;const fam=[];for(const [nm,side,mv,res] of FAM)[...res].forEach((c,i)=>{T++;fam.push(E.gamesRow({pgn:mv,date:1000*T},nm+'-'+(i+1),side,c==='W'?'win':c==='D'?'draw':'loss',OPEN));});
  const of=(nm)=>fam.filter(r=>nm.includes(r.k.split('-')[0])),ks=(a)=>a.map(r=>r.k||r).slice().sort().join(',');
  const wdl=(s)=>s?s.n+' ('+s.w+' '+s.d+' '+s.l+')':'none';
  L.say(FAM.every(f=>{const R=E.loadSANs(f[2].split(' '));return R.ok&&R.plies.length===16;})&&fam.length===74,'TC-DR12i DENOMINATOR the thirteen made-up families read to their end with the app\'s full reader, sixteen half-moves each: '+fam.length+' games, 36 with White and 38 with Black',{});

  // ── i: what it finds by the results alone
  const F0=E.spotFind(fam,{},OPEN),S0=F0.spots;
  L.say(is(F0.usual.w,36,15,2,19)&&is(F0.usual.b,38,15,2,21)&&near(F0.usual.w.score,44.44)&&near(F0.usual.b.score,42.11),'TC-DR12i his usual with each colour: White '+wdl(F0.usual.w)+', '+F0.usual.w.score.toFixed(1)+' in 100; Black '+wdl(F0.usual.b)+', '+F0.usual.b.score.toFixed(1)+' (by hand 36 (15 2 19), 44.4, and 38 (15 2 21), 42.1)',{});
  L.say(S0.length===2&&S0[0].name==='Colle against g6'&&S0[0].side==='w'&&is(S0[0],10,1,1,8)&&ks(S0[0].rows)===ks(of(['A1','A2','A3'])),'TC-DR12i the Colle against ...g6 at Black\'s move 1, 2 or 3, however his own moves were ordered, is one spot: "'+(S0[0]&&S0[0].name)+'", '+wdl(S0[0])+' (by hand 10 (1 1 8)); ...Bg7 and ...O-O stand in the same ten games, and the pawn move names it',{got:S0.map(s=>[s.name,s.n])});
  L.say(!!S0[1]&&S0[1].name==='Spanish: takes c6, then e5'&&S0[1].side==='b'&&is(S0[1],7,1,0,6)&&ks(S0[1].rows)===ks(of(['E1','E2'])),'TC-DR12i 3.Bb5 where White takes on c6 and later on e5, at moves 4 and 5 in four games and at moves 6 and 7 in three: "'+(S0[1]&&S0[1].name)+'", '+wdl(S0[1])+' (by hand 7 (1 0 6)); the two games where e5 was not taken are not in it',{got:S0[1]&&S0[1].rows.map(r=>r.k)});
  L.say(S0.length===2&&S0[0].under>S0[1].under&&near(S0[0].under,29.44)&&near(S0[1].under,27.82),'TC-DR12i the one furthest under his usual comes first: '+S0.map(s=>s.name+' '+s.under.toFixed(1)).join(', ')+' (by hand 29.4 and 27.8)',{});

  // ── j: a pawn or more behind after move 10 in half of the games, once they are read
  {const rd=(n,v)=>{const o={};of(['F']).forEach((r,i)=>{o[r.k]={a:i<n?v:20};});return o;},find=(r)=>E.spotFind(fam,r,OPEN),en=(f)=>f.spots.find(s=>/^Englund/.test(s.name));
   const five=find(rd(5,-150)),four=find(rd(4,-150)),soft=find(rd(5,-99)),part=rd(5,-150);delete part['F-9'];const less=find(part);
   L.say(!!en(five)&&en(five).name==='Englund Gambit: takes e5'&&is(en(five),9,3,1,5)&&five.spots.length===3&&five.spots[2]===en(five),'TC-DR12j 1.d4 e5 2.dxe5, near his usual by its results, is a spot when he is a pawn or more behind after move 10 in five of its nine games: "'+(en(five)?en(five).name:'none')+'", '+wdl(en(five))+', and it comes last of the three',{got:five.spots.map(s=>s.name)});
   {const say=five.spots.map(s=>{try{return E.spotSay(s)+(E.spotName(s)===s.name?'':' (it names itself '+E.spotName(s)+')');}catch(e){return 'THROWS '+e.message;}}),want=['You lose most against g6 in the Colle.','You lose most when they take on c6, then e5, in the Spanish.','You fall behind most when they take on e5 in the Englund Gambit.'];
    L.say(say.join('|')===want.join('|'),'TC-DR12l each spot as the finder answers it holds what its name and its sentence for Home are made of, the two captures of the Spanish among it: '+say.map(x=>'"'+x+'"').join(', '),{want});}
   L.say(!en(four)&&!en(soft)&&!en(less)&&!en(F0),'TC-DR12j not in four of the nine, not at 0.99 behind, not while one of the nine is still unread, and not before any is ('+[four,soft,less,F0].map(f=>f.spots.length).join(', ')+' spots)',{});
   // his two other games of the opening, where White does not take: read level they are left out of the spot; read as far behind as the nine, the spot is the opening, all eleven
   const all=(v)=>{const o={};of(['F']).forEach(r=>{o[r.k]={a:-150};});of(['F2']).forEach(r=>{o[r.k]={a:v};});return E.spotFind(fam,o,OPEN);},near=en(all(0)),whole=en(all(-150));
   L.say(!!near&&near.name==='Englund Gambit: takes e5'&&near.n===9&&!!whole&&whole.name==='Englund Gambit'&&is(whole,11,4,1,6),'TC-DR12j a whole opening gives way to the one thing that goes wrong in it: with his two games where White does not take on e5 level, the spot is "'+(near&&near.name)+'", '+wdl(near)+'; with those two as far behind it is "'+(whole&&whole.name)+'", '+wdl(whole),{});}

  // ── k: two groups that share more than half of their games are one; at most three; the games to read come strongest first
  {const over=(a,b)=>{const S=new Set(a.rows.map(r=>r.k));return b.rows.filter(r=>S.has(r.k)).length*2>Math.min(a.n,b.n);};const is6=F0.groups.filter(g=>g.is);
   L.say(is6.length>=6&&!over(S0[0],S0[1])&&is6.every(g=>S0.some(s=>over(s,g))),'TC-DR12k '+is6.length+' groups meet the rule, and every one of them shares more than half of its games with one of the two that are kept',{groups:is6.map(g=>E.spotName(g)+' '+g.n)});
   const seen=new Set(F0.need.map(x=>x[0]));L.say(F0.need.length===seen.size&&F0.need.slice(0,17).every(x=>x[1]===true)&&ks(F0.need.slice(0,17).map(x=>x[0]))===ks(S0[0].rows.concat(S0[1].rows))&&F0.need.slice(17).every(x=>x[1]===false),'TC-DR12k what is to be read, each game once: the seventeen games of the two spots whole and first, then '+(F0.need.length-17)+' others for their tenth move alone',{first:F0.need.slice(0,3)});
   const big=[];for(let i=0;i<30;i++)big.push(E.gamesRow({pgn:FAM[0][2],date:5000+i},'z'+i,'w',i<3?'win':'loss',OPEN));for(let i=0;i<100;i++)big.push(E.gamesRow({pgn:FAM[3][2],date:100+i},'y'+i,'w',i%2?'win':'loss',OPEN));
   const fb=E.spotFind(big,{},OPEN);L.say(fb.spots.length===1&&fb.spots[0].n===30&&fb.need.filter(x=>x[1]).length===E.SPOT_READ&&E.SPOT_READ===24&&fb.need[0][0]==='z29','TC-DR12k of a spot with thirty games the newest twenty-four are read ('+fb.need.filter(x=>x[1]).length+', the first of them '+fb.need[0][0]+')',{});}

  // ── i, the size of a spot: more than a quarter of his games with a color, and more than twelve, is his repertoire
  {const many=(lost,all)=>{const o=[];for(let i=0;i<lost;i++)o.push(E.gamesRow({pgn:FAM[0][2],date:5000+i},'q'+i,'w','loss',OPEN));for(let i=0;i<all-lost;i++)o.push(E.gamesRow({pgn:FAM[3][2],date:100+i},'p'+i,'w',i%5?'win':'loss',OPEN));return E.spotFind(o,{},OPEN).spots.map(x=>x.name+' '+x.n);};
   const got=[many(20,80),many(21,80),many(12,20),many(13,20)];L.say(got[0][0]==='Colle against g6 20'&&got[1].length===0&&got[2][0]==='Colle against g6 12'&&got[3].length===0,'TC-DR12i a group of more than a quarter of his games with that color is his repertoire and no spot: 20 of 80 is one ('+got[0]+'), 21 of 80 is none; up to twelve games it counts whatever the share: 12 of 20 is one ('+got[2]+'), 13 of 20 none',{got});}

  // ── l: his opening as the app names it, and the names of the spots
  {const nm=(side,mv)=>E.spotOpening(E.gamesRow({pgn:mv,date:1},'n:'+side+mv,side,'win',OPEN),OPEN);
   const got=[['w','Nf3 d5 d4 Nf6 c3 g6 e3 Bg7 Bd3 O-O','Colle System'],['w','d4 f5 Nf3 Nf6 e3 e6 Bd3 d5','Colle System'],['w','d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6','London System'],['w','d4 d5 e3 Nf6 Bd3 e6 Nf3 c5','Colle System'],['w','d4 d5 e3 Nf6 Bd3 e6 f4 c5','Stonewall Attack'],
     ['w','d4 d5 c4 e6 Nf3 Nf6 e3 Be7',"Queen's Gambit"],['b','d4 d5 c4 e6 Nf3 Nf6 e3 Be7',"Queen's Gambit Declined"],['w','e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7','Against the French'/* DR17, the final read of 24 Dec 2026: the lesson for his side; it was the French Defense, Black's */],['w','e4 e6 d4 d5 Nc3 Nf6 Bg5 dxe4 Nxe4 Be7','Against the French'],['b','e4 e5 Bc4 Nc6 Nf3 f5 d3 Nf6','Rousseau Gambit'],['b','d4 e5 dxe5 Bc5 Nf3 d6 exd6 Ne7','Englund Gambit'],['b','Nf3 Nc6 e4 e5 Bb5 a6','Ruy L\u00f3pez (Spanish)'],['w','a3 a6 b3 b6','1.a3 a6']].map(x=>[x[2],nm(x[0],x[1])]);
   const bad=got.filter(x=>x[0]!==x[1]);L.say(got.length===13&&bad.length===0,'TC-DR12l his opening by the lessons\' names, whatever the order of moves and by his side first (DR17): thirteen openings, among them a Colle against the Dutch, a London that has the Colle\'s men too, a Stonewall by its f4, the same moves a Queen\'s Gambit with White and a Queen\'s Gambit Declined with Black, a French where Bg5 is no Trompowsky, also when the pawn on e4 is taken, a Rousseau from the Bishop\'s Opening, a trap under its opening, and 1.a3 a6 that no lesson knows ('+(got.length-bad.length)+' right)',{bad});
   const g=(o)=>E.spotName(Object.assign({side:'w',rows:[{sans:'e4 e5 Nf3 Nc6 Bc4 Bc5'.split(' ')}]},o));const names=[g({kind:'reply',op:'Colle System',reply:'g6'}),g({kind:'reply',op:'London System',reply:'O-O'}),g({kind:'reply',op:'Italian Game',reply:'Nxe4'}),g({kind:'reply',op:'Scotch Game',reply:'d4',whole:true}),g({kind:'pos',op:'Italian Game',at:6}),g({kind:'pos',op:"Bishop's Opening",at:3}),g({kind:'takes',op:'Slav Defense',takes:['c4','d5']})];
   const want=['Colle against g6','London against early castling','Italian: takes e4','Scotch','Italian: after 3...Bc5',"Bishop's Opening: after 2.Nf3",'Slav: takes c4, then d5'];
   L.say(names.join('|')===want.join('|'),'TC-DR12l the names by rule: '+names.map(x=>'"'+x+'"').join(', '),{want});}

  // ── m: fewer than six games of anything
  {const few=E.spotFind(of(['A1','E3']).concat(fam.filter(r=>r.k==='B-1')),{},OPEN),none=E.spotFind([],{},OPEN),five=E.spotFind(of(['A1','A2','A3']).slice(0,5),{},OPEN);
   L.say(few.spots.length===0&&few.most===5&&five.spots.length===0&&five.most===5&&five.need.length===0&&none.n===0&&none.most===0,'TC-DR12m with fewer than six games of anything there is no spot and nothing to read; the most of one kind is counted for the page to say ('+few.most+', '+five.most+' and '+none.most+')',{});}

  // ── n: a game is read. The engine is made up: it answers what this file says for each half-move, and its best move is the one played wherever nothing else is said
  {const long='d4 Nf6 Nf3 g6 e3 Bg7 Bd3 d6 c3 O-O O-O Nbd7 Nbd2 e5 e4 Re8 Re1 h6 h3 a6 a3 b6 b4 Bb7 Bb2 c6 Rc1 b5 a4 Qc7 axb5 axb5 Qb3 Nb6 dxe5 dxe5 c4 bxc4 Nxc4 Nxc4 Rxc4 Red8'.split(' ');
   const R=E.loadSANs(long),uci=(m)=>'abcdefgh'[m.fc]+(8-m.fr)+'abcdefgh'[m.tc]+(8-m.tr);const other=(i)=>uci(E.getLegal(R.positions[i]).find(m=>uci(m)!==uci(R.plies[i].move)));
   L.say(R.ok&&R.plies.length===42,'TC-DR12n DENOMINATOR the game made up for the reading is 42 half-moves long and plays out',{});
   const asked=[],eng=(cp,best)=>async(fen,i)=>{asked.push(i);return {cp:cp[i]===undefined?0:cp[i],best:best.includes(i)?other(i):i<R.plies.length?uci(R.plies[i].move):null};};
   const row=(side)=>E.gamesRow({pgn:long.join(' '),date:1},'read:'+side,side,'loss',OPEN);
   // White: ahead 0.80 after move 10, 0.60 behind after move 20. Half-move 6 (his move 4): 0.30 lost, no miss. 8: 0.31, a miss. 10: lost before it. 12: still winning after it. 14: 2.00, a miss. 2 (his move 2): 4.00, a miss (which of them count for a spot: TC-DR12o)
   const cp={20:80,40:-60,2:200,3:-200,6:50,7:20,8:50,9:19,10:-500,11:-900,12:900,13:500,14:150,15:-50},x=await E.spotRead(row('w'),true,eng(cp,[2,6,8,10,12,14]));
   L.say(!!x&&x.a===80&&x.b===-60&&x.m.map(q=>q[0]+':'+q[2]).join(',')==='2:400,8:31,14:200'&&x.m[1][1]===other(8),'TC-DR12n a game of his with White: '+(x?x.a+' after move 10, '+x.b+' after move 20, and '+x.m.length+' misses, '+x.m.map(q=>'half-move '+q[0]+' by '+q[2]).join(' and '):'nothing')+' (by hand 80, -60, and 2 by 400, 8 by 31 and 14 by 200: 0.30 is no miss, nor is a move made when he was lost or that still wins)',{m:x&&x.m});
   asked.length=0;const y=await E.spotRead(row('b'),true,eng({20:80,40:-60,7:-50,8:-19,9:-50,10:-20},[7,9]));
   L.say(!!y&&y.a===-80&&y.b===60&&y.m.length===1&&y.m[0][0]===7&&y.m[0][2]===31,'TC-DR12n the same game with Black is read from his side: '+(y?y.a+' and '+y.b+', a miss of '+(y.m[0]&&y.m[0][2]):'nothing')+' (by hand -80, 60 and 31)',{});
   L.say(new Set(asked).size===asked.length&&asked.length===23,'TC-DR12n no position is asked for twice: '+asked.length+' questions (his 19 moves from move 2 to move 20, the two positions after his other choices, and the ones after move 10 and move 20)',{asked:asked.slice().sort((a,b)=>a-b).join(',')});
   asked.length=0;const z=await E.spotRead(row('w'),false,eng(cp,[]));const z2=await E.spotRead(row('w'),true,eng(cp,[]),{a:33});
   L.say(!!z&&z.a===80&&!('m' in z)&&asked[0]===20&&!!z2&&z2.a===33&&!asked.slice(1).includes(21)&&(await E.spotRead(row('w'),true,async(f,i)=>i===14?null:{cp:0,best:null}))===null,'TC-DR12n asked for the tenth move alone it reads that and no more; what was read before is not read again; and an engine that stops half way leaves nothing',{z,z2:z2&&z2.a});
   const mate=E.gamesRow({pgn:'f3 e5 g4 Qh4#',date:1},'mate','b','win',OPEN),mt=await E.spotRead(mate,true,async()=>({cp:0,best:null}));L.say(!!mt&&mt.a===1000&&mt.b===1000&&mt.m.length===0,'TC-DR12n a game that was over sooner answers with its last position: the mate he gave at move 2 is '+(mt&&mt.a)+' after move 10 and after move 20',{});
   const aim=(fen,san)=>{const g=E.fromFEN(fen);return E.spotAims(g,E.findMoveBySAN(g,san));},P='r2q1rk1/pppnppbp/3p1np1/8/3P2b1/2PBPN2/PP1N1PPP/R1BQ1RK1 w - - 0 8';
   L.say(aim(P,'h3')==='Bg4'&&aim(P,'Re1')===''&&aim(P,'e4')===''&&aim('4k3/8/8/3q1r2/8/8/2N5/4K3 w - - 0 1','Ne3')==='Qd5'&&aim('4k3/8/8/8/6b1/5N1P/8/4K3 w - - 0 1','hxg4')==='','TC-DR12n the piece a best move goes for: h3 goes for the bishop on g4, a rook move and a pawn move at nothing, a fork for the queen before the rook, and a capture names none',{});}

  // ── o: what the readings of a spot say together, and the line in words
  {const R10=of(['A1','A2','A3']).slice().sort((p,q)=>q.at-p.at),A=[75,75,120,30,90,-10,200,-80,60,150],B=[-68,-68,-200,-90,10,-40,-300,-60,20,-130],h=(i,on)=>[i,'h2h3',70,'h3',on],rd={};R10.forEach((r,i)=>{rd[r.k]={a:A[i],b:B[i],m:i<3?[h(18,'Bg4')]:i===3?[h(18,''),h(22,'Bg4')]:i<6?[[20,'d1e2',50,'Qe2','']]:[]};});
   const s=E.spotSlip(R10,rd),line=E.spotLine(s);
   L.say(s.read===10&&s.a===75&&s.b===-68&&s.ok===9&&!!s.miss&&s.miss.san==='h3'&&s.miss.times===5&&s.miss.games.length===4&&s.miss.on==='Bg4','TC-DR12o ten games together: the middle one is '+s.a+' after move 10 and '+s.b+' after move 20, he was level or better after move 10 in '+s.ok+', and '+(s.miss?s.miss.san+' was missed '+s.miss.times+' times in '+s.miss.games.length+' games, most of them with '+s.miss.on:'no move stands out')+' (by hand 75, -68, 9, and h3 5 times in 4 games, 4 of them with a bishop on g4)',{});
   L.say(line==='Ahead after 10 moves, behind after 20. The move you miss most is h3, when the bishop sits on g4.','TC-DR12o the line his picture has: "'+line+'"',{});
   const part=Object.assign({},rd);delete part[R10[9].k];L.say(E.spotLine(E.spotSlip(R10,part))===''&&E.spotLine(null)===''&&E.spotSlip(R10,part).read===9,'TC-DR12o while one of the ten is unread there is no line',{});
   const say=(a,b,miss)=>E.spotLine({of:6,read:6,a,b,ok:0,miss:miss||null}),got=[say(-146,-200),say(-100,0,{san:'Qd4',on:'Ne5'}),say(-50,-50),say(-49,-49),say(49,-50),say(50,60),say(10,70,{san:'O-O',on:''}),say(-300,-300)];
   const want=['After 10 moves you are a pawn and a half behind. Learn the best way to play it.','After 10 moves you are a pawn behind. The move you miss most is Qd4, when the knight sits on e5.','After 10 moves you are half a pawn behind. Learn the best way to play it.','Level after 10 moves and after 20. These games slip later on.','Level after 10 moves, behind after 20.','Ahead after 10 moves and after 20. These games slip later on.','Level after 10 moves, ahead after 20. The move you miss most is O-O.','After 10 moves you are three pawns or more behind. Learn the best way to play it.'];
   L.say(got.join('|')===want.join('|'),'TC-DR12o the other lines, word for word, at the edges of half a pawn: '+got.length+' of them',{got,want});
   const two=E.spotSlip(R10,Object.fromEntries(R10.map((r,i)=>[r.k,{a:0,b:0,m:i<2?[h(18,'Bg4')]:[]}])));L.say(two.miss===null&&two.read===10,'TC-DR12o a move missed in two games only is not called the one he misses most',{});
   // a move that made the game his opening is his choice: e3 of a Colle where the engine would rather play 4.Bf4, 3...f5 of a Rousseau where it would rather play 3...Nf6
   {const C=of(['A3']).concat(of(['A1'])),col={};C.forEach(r=>{const i=r.sans.indexOf('e3');col[r.k]={a:0,b:0,m:[[i,'c1f4',96,'Bf4',''],[i+4,'e3e4',80,'e4','']]};});const q=E.spotSlip(C,col,OPEN),
      ro=[1,2,3,4].map(i=>E.gamesRow({pgn:'e4 e5 Nf3 Nc6 Bc4 f5 d3 Nf6 O-O Bc5 Nc3 d6',date:i},'ro'+i,'b','loss',OPEN)),rr=E.spotSlip(ro,Object.fromEntries(ro.map(r=>[r.k,{a:0,b:0,m:[[5,'g8f6',97,'Nf6',''],[7,'f5e4',80,'fxe4','']]}])),OPEN);
    L.say(!!q.miss&&q.miss.san==='e4'&&q.miss.games.length===7&&!!rr.miss&&rr.miss.san==='fxe4','TC-DR12o the moves that make it his opening are no slips: in seven Colles the most missed is '+(q.miss&&q.miss.san)+' and not 4.Bf4 for his e3, in four Rousseaus '+(rr.miss&&rr.miss.san)+' and not 3...Nf6 for his 3...f5',{});}
   /* his games after the second reading (the orchestrator, 24 Dec): a Colle against 1...e5 begins with 2.dxe5 left out, and the page did not say so - it read from move 3 on, and called his own 2.Nf3 and 2.e3 the choice of
      his system. On the moves alone: (1) where one early move of the other side makes the spot, at move 1 or 2, his misses count from his next move on, and nowhere else; (2) a better move that takes a man that is
      free, 0.7 or more better, is a miss though the move he played is one of his system's own */
   {const say=(R,m,c)=>{const x=E.spotSlip(R,Object.fromEntries(R.map(r=>[r.k,{a:0,b:0,m:[m(r)]}])),OPEN,c).miss;return x?x.san+' in '+x.games.length:'none';},R=[1,2,3].map(i=>E.gamesRow({pgn:'d4 e5 Nc3 exd4 Qxd4 Nc6 Qa4 Nf6',date:i},'early'+i,'w','loss',OPEN)),d5=()=>[2,'d4d5',90,'d5',''],by=(m)=>({kind:'reply',reply:m});
    const e=[say(R,d5,by('e5')),say(R,d5,by('exd4')),say(R,d5),say(R,d5,{kind:'pos'})];L.say(e.join('; ')==='d5 in 3; none; none; none','TC-DR12o a miss at his second move counts in a spot that 1...e5 makes, and in no other: '+e.join('; ')+' (for the spot of 1...e5, of 2...exd4, of no early move, of a position)',{e});
    const C=of(['A3']).concat(of(['A1'])),at=(r)=>r.sans.indexOf('e3'),o=[say(C,(r)=>[at(r),'d4e5',90,'dxe5','']),say(C,(r)=>[at(r),'d4e5',69,'dxe5','']),say(C,(r)=>[at(r),'c1f4',96,'Bf4',''])];L.say(o.join('; ')==='dxe5 in 7; none; none','TC-DR12o his own e3 is a miss where a free pawn stood to be taken (0.90), not at 0.69, and not where the engine would rather have another set-up (4.Bf4 at 0.96): '+o.join('; '),{o});}
   // which miss leads: the pawns it cost him together, each counted from 0.7 up. e4 in seven games at 0.4 is none; Re1 in four games costs 3.2, h3 in three games 5.1
   {const q=(i,u,v,s,on)=>[i,u,v,s,on||''],o={};R10.forEach((r,i)=>{o[r.k]={a:0,b:0,m:[...(i<7?[q(8,'e3e4',40,'e4')]:[]),...(i<4?[q(20,'f1e1',80,'Re1')]:[]),...(i<3?[q(18,'h2h3',170,'h3','Bg4')]:[])]};});const x=E.spotSlip(R10,o),y=E.spotSlip(R10,Object.fromEntries(R10.map((r,i)=>[r.k,{a:0,b:0,m:i<5?[q(18,'h2h3',69,'h3','Bg4')]:[]}])));
    L.say(!!x.miss&&x.miss.san==='h3'&&x.miss.games.length===3&&x.miss.loss===510&&x.miss.most===false&&E.spotLine(x)==='Level after 10 moves and after 20. The miss that costs you most is h3, when the bishop sits on g4.'&&y.miss===null,'TC-DR12o the misses go by the pawns they cost, and one counts from 0.7 of a pawn up: h3, 5.1 in three games, before Re1, 3.2 in four, and e4 at 0.4 in seven is none: "'+E.spotLine(x)+'"; h3 at 0.69 in five games is none',{x:x.miss,y:y.miss});}
   L.say(E.spotCount({n:7,w:1,d:0,l:6})==='7 games: 1 won, 6 lost'&&E.spotCount({n:14,w:4,d:1,l:9})==='14 games: 4 won, 1 drawn, 9 lost','TC-DR12o the results in words: "'+E.spotCount({n:14,w:4,d:1,l:9})+'", and with nothing drawn "'+E.spotCount({n:7,w:1,d:0,l:6})+'"',{});}

  // ── p: his 40 games of September with the review's own stored numbers (gates/fixtures/kunal), against figures this file takes straight out of those numbers
  {const D=JSON.parse(fs.readFileSync(path.join(ROOT,'gates/fixtures/kunal/kunal-40-evals.json'),'utf8')).games,byGi={};for(const u of Object.keys(D))byGi[D[u].gi]=D[u].entry;
   const t=fs.readFileSync(path.join(ROOT,'gates/fixtures/kunal/kunal-40.pgn'),'utf8').split(/\n\n(?=\[Event )/).filter(s=>s.trim()),tag=(p,k)=>(new RegExp('\\['+k+' "([^"]*)"').exec(p)||[])[1],me='kunal2023';
   const mine=t.map((p,i)=>{const side=(tag(p,'White')||'').toLowerCase()===me?'w':'b',R=tag(p,'Result');return E.gamesRow({pgn:p,date:i+1},'k'+i,side,R==='1/2-1/2'?'draw':(R==='1-0')===(side==='w')?'win':'loss',OPEN);});
   const reads={};let ok=0,plain=0;for(let i=0;i<mine.length;i++){const e=byGi[i],r=mine[i],x=await E.spotRead(r,true,async(f,j)=>({cp:e.evW[j],best:e.bU[j]||null}));reads[r.k]=x;
     const N=E.loadSANs(r.sans).plies.length,v=(j)=>Math.max(-1000,Math.min(1000,(r.side==='b'?-1:1)*(e.evW[Math.min(j,N)]??NaN)));plain++;if(x&&(x.a===v(20)||Number.isNaN(v(20)))&&(x.b===v(40)||Number.isNaN(v(40))))ok++;}
   const F=E.spotFind(mine,reads,OPEN),mid=(a)=>{a=a.slice().sort((p,q)=>p-q);return a.length%2?a[(a.length-1)/2]:(a[a.length/2-1]+a[a.length/2])/2;},H=F.groups.find(g=>g.id==='w|reply|Colle System|e6');
   const by=mine.filter(r=>r.side==='w'&&r.sans.slice(1,10).filter((x,i)=>i%2===0).includes('e6')&&/^d4/.test(r.sans.join(' '))&&r.sans.slice(0,16).includes('e3'));
   L.say(ok===40&&plain===40&&!!H&&ks(H.rows)===ks(by)&&by.length===9&&H.mid===mid(by.map(r=>reads[r.k].a)),'TC-DR12p over his 40 games, read out of their stored reviews: after move 10 and after move 20 each game reads what its review holds, turned to his side ('+ok+' of '+plain+'), and his Colle against an early ...e6 is '+(H?wdl(E.spotTally(H.rows))+', the middle game '+H.mid+' after move 10':'not found')+' (straight out of the numbers: '+by.length+' games, '+(by.length?mid(by.map(r=>reads[r.k].a)):'-')+')',{});}
  // ═══ THE PAGE, in the app. A made-up player whose games are the families above; the readings of most of them are in the store already
  if(ONLY!=='node')for(const g of GEOS){const S0=[...FAM].reduce((a,f)=>a+f[3].length,0);let b;const T0=Date.UTC(2026,9,1);
    const pg=(mv,w,bl,R)=>'[Event "Live Chess"]\n[White "'+w+'"]\n[Black "'+bl+'"]\n[Result "'+R+'"]\n\n'+mv.split(' ').map((m,i)=>(i%2?'':(i/2+1)+'. ')+m).join(' ')+' '+R;
    const games=[];let n=0;for(const [nm,side,mv,res] of FAM)[...res].forEach((c,i)=>{n++;const me='example_player',op='Opponent_'+nm+'_'+(i+1),w=side==='w'?me:op,bl=side==='w'?op:me,ww=c==='D'?'d':(c==='W')===(side==='w')?'w':'b';
      games.push({src:'cc',acct:me,pgn:pg(mv,w,bl,ww==='d'?'1/2-1/2':ww==='w'?'1-0':'0-1'),white:w,black:bl,wr:ww==='d'?'agreed':ww==='w'?'win':'resigned',tc:'rapid',date:T0+n*3600000});});
    const key=(x)=>x.src+':'+x.date+':'+x.white+':'+x.black,fam1=(x)=>/Opponent_(\w+?)_/.exec(x.white+' '+x.black)[1];
    // what is kept of each game: the ten Colles ahead after move 10 and behind after 20, h3 missed in five; the nine Englunds 1.50 behind; the rest level
    const kept={};games.forEach((x)=>{const f=fam1(x),i=+/_(\d+)( |$)/.exec(x.white+' '+x.black)[1];kept[key(x)]=/^A/.test(f)?{a:75,b:-68,m:(f==='A1'||(f==='A2'&&i===1))?[[14,'h2h3',70,'h3','Bg4']]:[]}:f==='F'?{a:-150,b:-200,m:[]}:/^E[12]$/.test(f)?{a:-90,b:-300,m:[[9,'d8d4',120,'Qd4','Ne5']]}:{a:0,b:0,m:[]};});
    const friend=[0,1,2].map(i=>({src:'cc',acct:'a_friend',pgn:pg(FAM[0][2],'a_friend','Someone'+i,'0-1'),white:'a_friend',black:'Someone'+i,wr:'resigned',tc:'rapid',date:T0-i*3600000}));
    const setup={src:'cc',acct:'example_player',pgn:'[White "example_player"]\n[Black "Set_up"]\n[Result "1-0"]\n[SetUp "1"]\n[FEN "4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1"]\n\n1. Qb7 Kd8 1-0',white:'example_player',black:'Set_up',wr:'win',tc:'rapid',date:T0-9e6};
    const store=(o)=>{const S=Object.assign({ct_acctask_swept:'1',ct_accts:['cc:example_player','cc:a_friend'],ct_ccuser:'example_player',ct_acctmine:{'cc:a_friend':false},ct_acctgames:{'cc:example_player':games.concat([setup]),'cc:a_friend':friend},ct_pool:'3',ct_bril_reset_v1:'1',ct_spots:{v:1,g:kept}},o||{});if(S.ct_spots)S.ct_spots={w:Object.fromEntries(games.map(x=>[key(x),{n:1,h:0,o:0,e:0}])),l:Object.fromEntries(games.map(x=>[key(x),0]))/* DR21: and nothing was let through in them (gate 625) */,...S.ct_spots};/* DR15: every one of these games counts as read to its end, with nothing there, so neither card of the whole games comes up and no reading of them is owed (their page is gates 606 and 609) */for(const k of Object.keys(S))if(S[k]===null)delete S[k];return S;};
    const launch=async(o,nm)=>{b=await L.launch(L.geoOpts(Object.assign({},SIZES[g],{name:'g566-'+nm+'-'+g,store:store(o)})));await b.page.addInitScript(()=>{const W=window.Worker;window.__go=[];window.Worker=function(u,x){const w=new W(u,x),id=(window.__wn=(window.__wn||0)+1),post=w.postMessage.bind(w);w.postMessage=(m,t)=>{if(/^go\b/.test(String(m)))window.__go.push(id);return t?post(m,t):post(m);};return w;};window.Worker.prototype=W.prototype;});await b.open();await b.tile('Review');await b.settle(700);return b;};
    const openPage=async(hook)=>{if(hook)await b.page.evaluate(()=>window.__ctSpots());/* the list is scrolled down and its boxes are out of sight: the page without its door */else{const q=await b.page.evaluate(BOXES);await b.page.mouse.click(q.boxes[2].l+q.boxes[2].w/2,q.boxes[2].t+q.boxes[2].h/2);}await b.page.locator('[data-ct="spots"]').waitFor({state:'visible',timeout:15000});
      await b.page.waitForFunction(()=>{const P=document.querySelector('[data-ct="spots"]'),q=P&&P.querySelector('[data-ct="spots-say"]');return !!P&&(!!P.querySelector('[data-ct="spots-of"]')||(!!q&&!/^Looking/.test(q.textContent)));},null,{timeout:30000});await b.settle(400);};   // the games are played out a few milliseconds at a time first (74 of them: a second or two)
    // the three boxes, found by the names on them: each button that paints one of them, its painted words, its picture (the piece of it that holds no words), and whose every point of it is
    const BOXES=()=>{const q0=(e)=>{const q=e.getBoundingClientRect();return {l:q.left,t:q.top,r:q.right,b:q.bottom,w:q.width,h:q.height};},N=[/^Practice (your )?mistakes$/,/^(Your |Famous )?[Bb]rilliant moves$/,/^(Your t|T)rouble spots$/];
      const sr=(n)=>{for(let e=n.parentElement;e;e=e.parentElement){const c=getComputedStyle(e);if(/inset\(50%\)/.test(c.clipPath||'')||c.display==='none'||c.visibility==='hidden')return true;}return false;};
      const words=(root)=>{const out=[],w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=(n.nodeValue||'').replace(/\s+/g,' ').trim();if(!/[A-Za-z0-9]/.test(t)||sr(n))continue;const r=document.createRange();r.selectNodeContents(n);const R=[...r.getClientRects()].filter(q=>q.width>0);if(!R.length)continue;
        out.push({t,fs:parseFloat(getComputedStyle(n.parentElement).fontSize),lines:new Set(R.map(q=>Math.round(q.top))).size,l:Math.min(...R.map(q=>q.left)),r:Math.max(...R.map(q=>q.right)),t0:Math.min(...R.map(q=>q.top)),b:Math.max(...R.map(q=>q.bottom)),ink:(()=>{const c=/rgba?\(([^)]+)\)/.exec(getComputedStyle(n.parentElement).color);const a=c?c[1].split(',').map(Number):[];return a.length>3?a[3]:1;})()});}return out;};
      const B=[...document.querySelectorAll('button')].filter(e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1;}).map(e=>({e,p:words(e)}));
      const boxes=N.map(re=>{const x=B.find(y=>y.p.some(z=>re.test(z.t)));if(!x)return null;const q=q0(x.e),name=x.p.find(z=>re.test(z.t)),rest=x.p.filter(z=>z!==name),pic=[...x.e.querySelectorAll('span,svg,div')].map(e=>({e,q:q0(e)})).find(y=>Math.abs(y.q.w-y.q.h)<=1&&y.q.w>=24&&!/[A-Za-z0-9]/.test(y.e.textContent||''));
        let all=0,own=0;for(let i=0;i<=12;i++)for(let j=0;j<=6;j++){const px=q.l+3+(q.w-6)*i/12,py=q.t+3+(q.h-6)*j/6;if((i===0||i===12)&&(j===0||j===6))continue;/* the round corners */all++;const h=document.elementFromPoint(px,py);if(h&&h.closest('button')===x.e)own++;}
        return Object.assign({name,count:rest.map(z=>z.t).join(' '),words:x.p,pic:pic?pic.q:null,all,own,label:(x.e.textContent||'').replace(/\s+/g,' ').trim()},q);});
      const under=(re)=>{const e=[...document.querySelectorAll('div,span')].find(x=>x.children.length===0&&re.test((x.textContent||'').trim())&&x.getBoundingClientRect().width>1);const b=e&&e.closest('[data-ct="add-games"]');return b?q0(b).t:e?q0(e).t:null;},bar=document.querySelector('[data-ct="tabbar"]'),pg=document.querySelector('[data-ct="prog-panel"]');
      return {boxes,add:under(/^Add games$/),prog:pg?q0(pg).b:null,rows:[...document.querySelectorAll('[data-ct="game-row"]')].slice(0,4).map(q0),tab:bar&&!bar.getAttribute('data-side')?q0(bar).t:innerHeight,vw:innerWidth,vh:innerHeight};};
    const READ=()=>{const q0=(e)=>{const q=e.getBoundingClientRect();return {l:q.left,t:q.top,r:q.right,b:q.bottom,w:q.width,h:q.height};},P=document.querySelector('[data-ct="spots"]');if(!P)return null;const txt=(e,s)=>{const x=e.querySelector('[data-ct="'+s+'"]');return x?x.textContent.trim():null;};
      const words=(root)=>{const out=[],w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=n.nodeValue.trim();if(!t)continue;const p=n.parentElement,c=getComputedStyle(p),r=document.createRange();r.selectNodeContents(n);const q=r.getBoundingClientRect();if(!(q.width>0))continue;let box=p;while(box!==root&&getComputedStyle(box).overflowX==='visible'&&getComputedStyle(box).overflowY==='visible')box=box.parentElement;const z=box.getBoundingClientRect();
        out.push({t,fs:parseFloat(c.fontSize),l:q.left,r:q.right,cut:c.textOverflow==='ellipsis'&&p.scrollWidth>p.clientWidth+1||(box!==root&&(q.right>z.right+1||q.bottom>z.bottom+2))});}return out;};
      const bar=document.querySelector('[data-ct="tabbar"]'),lit=bar?[...bar.querySelectorAll('button')].filter(x=>{const c=getComputedStyle(x).color;return c!==getComputedStyle(bar.querySelectorAll('button')[0]).color;}).map(x=>x.getAttribute('aria-label')||x.textContent.trim()):[];
      return {title:txt(P,'top-title'),of:txt(P,'spots-of'),say:txt(P,'spots-say'),busy:txt(P,'spots-busy'),cards:[...P.querySelectorAll('[data-ct="spot"]')].map(e=>({name:txt(e,'spot-name'),side:txt(e,'spot-side'),n:txt(e,'spot-n'),line:txt(e,'spot-line'),box:q0(e),bar:[...e.querySelectorAll('[data-ct="spot-bar"] [data-k]')].map(x=>[x.getAttribute('data-k'),x.getBoundingClientRect().width]),barW:q0(e.querySelector('[data-ct="spot-bar"]')).w})),
        words:words(P),taps:[...P.querySelectorAll('button')].map(e=>Object.assign({ct:e.getAttribute('data-ct')},q0(e))),tab:bar?q0(bar):null,lit,side:!!(bar&&bar.getAttribute('data-side')),vw:innerWidth,vh:innerHeight,go:window.__go?window.__go.slice():null/* the counter of launch(): part b opens its pages without it */};};
    // Review's list and the box that scrolls it: its first card's top edge and how far it is scrolled; to: scroll it there first
    const PLACE=(to)=>new Promise(ok=>{const R=[...document.querySelectorAll('[data-ct="game-row"]')].filter(e=>e.getClientRects().length);if(!R.length){ok({n:0});return;}let s=R[0].parentElement;while(s&&!(s.scrollHeight>s.clientHeight+1&&/auto|scroll/.test(getComputedStyle(s).overflowY)))s=s.parentElement;if(s&&to!=null)s.scrollTop=to;setTimeout(()=>ok({n:R.length,at:s?Math.round(s.scrollTop):0,top:Math.round(R[0].getBoundingClientRect().top)}),300);});
    const fit=(m)=>({small:m.words.filter(x=>x.fs<12),cut:m.words.filter(x=>x.cut||x.l<-0.5||x.r>m.vw+0.5),taps:m.taps.filter(x=>x.w<43.5||x.h<43.5)});
    try{
      // w, x, y: the three boxes over the games
      if(PART('b')){const up=g!=='w812h375',tight=g==='se',dc=(i)=>({fen:['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1','4k3/8/8/8/8/8/3Q4/4K3 w - - 0 1'][i],uci:['b2b7','c2c7','d2d7'][i],played:'Kd1',ts:1791000000000-i*1000,last:null,why:'w',hint:'h',type:'quiet',typeV:2});
      const his={ct_mymistakes:[0,1,2].map(i=>({...dc(i),label:'Blunder',wc:{g:'Blunder',drop:25}})),ct_mybrilliancies:[0,1].map(i=>({...dc(i),label:'Brilliant'}))};
      b=await L.launch(L.geoOpts(Object.assign({},SIZES[g],{name:'g566-boxes-'+g,store:store(his)})));
      // what the third box says and where it stands, frame by frame from the moment it is there
      await b.page.addInitScript(()=>{window.__box=[];const f=()=>{const e=[...document.querySelectorAll('button')].find(x=>x.getBoundingClientRect().width>1&&/Trouble spots/.test(x.textContent||''));if(e){const q=e.getBoundingClientRect(),t=(e.innerText||'').replace(/\s+/g,' ').replace(/^.*Trouble spots ?/,'').replace(/ ?\u00b7.*$/,'').trim(),k=[t,Math.round(q.left),Math.round(q.top),Math.round(q.width),Math.round(q.height)].join('|'),L=window.__box;if(!L.length||L[L.length-1]!==k)L.push(k);}requestAnimationFrame(f);};requestAnimationFrame(f);});
      await b.open();await b.tile('Review');await b.page.locator('[data-ct="game-row"]').first().waitFor({state:'visible',timeout:15000});await b.settle(150);const m0=await b.page.evaluate(BOXES);
      await b.page.waitForFunction(()=>/found|none yet|due/.test((window.__box[window.__box.length-1]||'').split('|')[0]),null,{timeout:30000}).catch(()=>{});await b.settle(300);const m=await b.page.evaluate(BOXES),seen=await b.page.evaluate(()=>window.__box);if(g==='kunal761')await b.shot('557-dr12-three-boxes-'+g);
      const X=m.boxes,ok=X.length===3&&X.every(Boolean),near=(p,q,t)=>Math.abs(p-q)<=(t||1);
      L.say(ok&&X.map(x=>x.name.t).join('|')==='Practice mistakes|Brilliant moves|Trouble spots'&&!X.some(x=>x.words.some(w=>/\byour\b/i.test(w.t))),'TC-DR12w '+g+' three boxes stand over the games: '+X.map(x=>x?'"'+x.name.t+'"':'MISSING').join(', ')+', none with the word "your"',X);
      L.say(ok&&X.every(x=>near(x.t,X[0].t)&&near(x.h,X[0].h)&&near(x.w,X[0].w))&&near(X[1].l-X[0].r,7)&&near(X[2].l-X[1].r,7)&&X.every(x=>x.w>=43.5&&x.h>=43.5&&x.l>=-0.5&&x.r<=m.vw+0.5)&&near(X[0].h,up?54:46),'TC-DR12w '+g+' side by side, the same height and width, 7 apart, '+(ok?X[0].w.toFixed(1)+' wide and '+X[0].h.toFixed(1)+' tall':'-')+' ('+(up?'54; the two before were 62':'46, as the two before')+')',ok?X.map(x=>[x.l,x.t,x.w,x.h]):null);
      L.say(ok&&X.every(x=>tight?!x.pic:!!x.pic&&near(x.pic.w,32)&&near(x.pic.h,32)&&x.pic.l>=x.l&&x.pic.r<=x.name.l&&x.pic.t>=x.t&&x.pic.b<=x.b)&&X.every(x=>x.name.lines===(up?2:1)),'TC-DR12w '+g+(tight?' no picture where there is no room for one':' a picture 32 square in each, left of the name')+', the names on '+(up?'two lines':'one line'),ok?X.map(x=>[x.pic,x.name.lines]):null);
      L.say(ok&&X.every(x=>x.words.length>=2&&x.words.every(w=>w.fs>=12&&w.l>=x.l+1&&w.r<=x.r-1&&w.t0>=x.t+1&&w.b<=x.b-1)&&!x.words.some((w,i)=>x.words.some((v,j)=>j>i&&w.b>v.t0+2&&v.b>w.t0+2))),'TC-DR12w '+g+' every word stands whole inside its box, one line over the other and none under 12 points',ok?X.map(x=>x.words):null);
      const R3=m.rows.slice(0,3);L.say(ok&&m.add!=null&&near(m.add-X[0].b,10,1.5)&&(m.prog==null||near(X[0].t-m.prog,10,1.5))&&(g!=='kunal761'||(R3.length===3&&R3[2].b<=m.tab+0.5)),'TC-DR12w '+g+' the row stands 10 under Your progress and Add games 10 under the row ('+(ok&&m.add!=null?(X[0].t-m.prog).toFixed(1)+', '+(m.add-X[0].b).toFixed(1):'-')+')'+(g==='kunal761'?', and three games stand whole over the tab bar (the third ends at '+(R3[2]&&R3[2].b.toFixed(1))+', the bar starts at '+m.tab.toFixed(1)+')':''),{add:m.add,prog:m.prog,rows:R3});
      L.say(ok&&X.map(x=>x.count).join('|')==='3 due|2 found|3 found','TC-DR12x '+g+' under each name one short count: "'+X.map(x=>x&&x.count).join('", "')+'"',ok?X.map(x=>x.label):null);
      const st=seen.map(x=>x.split('|')),place=new Set(st.map(x=>x.slice(1).join(' ')));L.say(st.length>=2&&st[0][0]===''&&st[st.length-1][0]==='3 found'&&place.size===1&&!!m0.boxes[2]&&near(m0.boxes[2].h,X[2].h)&&(!m0.rows[0]||near(m0.rows[0].t,m.rows[0].t)),'TC-DR12x '+g+' until the games are looked through the third box has its name and an empty line, and it neither moves nor grows when the count comes: '+st.map(x=>'"'+x[0]+'"').join(', then ')+' at '+[...place].join(' and '),{seen});
      L.say(ok&&X.every(x=>x.all>80&&x.own===x.all),'TC-DR12y '+g+' each box is one button over its whole face: '+(ok?X.map(x=>x.own+' of '+x.all).join(', '):'-')+' points of it are the button\'s',null);
      // his finger on the picture (or at the box's left end), and then in its far corner
      let n=[];for(const [fx,fy] of [[0.12,0.5],[0.94,0.86]]){const x=X[2];await b.page.mouse.click(x.l+x.w*fx,x.t+x.h*fy);await b.settle(500);const r=await b.page.evaluate(READ);n.push(r?r.title+' '+r.cards.length:'nothing');if(r)await b.tapCt('spots-back',500);}
      L.say(n.join('|')==='Trouble spots 3|Trouble spots 3','TC-DR12y '+g+' a tap at either end of the third box opens the page, titled Trouble spots, with as many as the box says: '+n.join(', '),n);
      const at=X[0];await b.page.mouse.click(at.l+at.w*0.12,at.t+at.h*0.5);await b.settle(900);L.say(await b.page.evaluate(()=>!!document.querySelector('[data-ct="pz-top"]')),'TC-DR12y '+g+' and a tap at the left end of the first opens the drill',{});
      L.say(b.errs.length===0,'TC-DR12v '+g+' boxes: zero app errors',b.errs.slice(0,3));await b.close();b=null;
      if(g==='kunal761'){await launch({ct_accts:[],ct_ccuser:'',ct_acctgames:{},ct_spots:null},'boxes-new');await b.settle(1500);const z=await b.page.evaluate(BOXES),Z=z.boxes;L.say(Z.every(Boolean)&&Z[0].count==='none yet'&&Z[0].name.ink<=0.7&&/^\d+ famous$/.test(Z[1].count)&&parseInt(Z[1].count,10)>=50&&Z[2].count==='none yet'&&near(Z[0].h,54),'TC-DR12x a new phone, no games and no cards: "'+Z.map(x=>x&&x.count).join('", "')+'", the first faded, the row as tall',Z.every(Boolean)?Z.map(x=>x.words):null);
        await openPage();const no=await b.page.evaluate(READ);L.say(!!no&&no.title==='Trouble spots'&&/^No games yet\./.test(no.say||''),'TC-DR12x and the third box opens the page that says why: "'+(no&&no.say)+'"',{});L.say(b.errs.length===0,'TC-DR12v a new phone: zero app errors',b.errs.slice(0,3));await b.close();b=null;}
      }
      // o: a friend's eight lost games, every one the same twelve moves, on an account he has not answered about; and twelve lost games of King of the Hill of his own, as Lichess hands them over
      if(PART('o')&&g==='kunal761'){const eight=[...Array(8)].map((_,i)=>({...friend[0],black:'Else_'+i,pgn:pg(FAM[0][2],'a_friend','Else_'+i,'0-1'),date:T0-i*3600000})),S8={ct_acctmine:{},ct_acctask_pending:['cc:a_friend'],ct_acctgames:{'cc:example_player':games.concat([setup]),'cc:a_friend':eight}},
        hill=[...Array(12)].map((_,i)=>({src:'li',acct:'example_player',pgn:'[Event "Rated King of the Hill game"]\n[Variant "King of the Hill"]\n[White "'+(i%2?'example_player':'Hill_'+i)+'"]\n[Black "'+(i%2?'Hill_'+i:'example_player')+'"]\n[Result "'+(i%2?'0-1':'1-0')+'"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d3 Be7 5. O-O O-O',white:i%2?'example_player':'Hill_'+i,black:i%2?'Hill_'+i:'example_player',wr:i%2?'resigned':'win',tc:'blitz',date:T0+1e9+i*3600000}));
       const said=()=>b.page.evaluate(()=>{const t=(s)=>{const e=document.querySelector('[data-ct="'+s+'"]');return e?e.textContent.replace(/\s+/g,' ').trim():'';};return {ask:t('acct-ask'),of:t('spots-of'),say:t('spots-say'),n:document.querySelectorAll('[data-ct="spot"]').length};});
       await launch(S8,'friend');const a=await said();await openPage(true);const x=await said();await b.tapCt('spots-back',500);await b.tapCt('acct-ask-yes',700);await openPage(true);const y=await said();
       L.say(/^Is a_friend your account\?/.test(a.ask)&&x.of==='From your '+S0+' games, worst first'&&x.n===3,'TC-DR12z a friend\'s eight games, not answered about yet, are none of his: "'+x.of+'" under the open question "'+a.ask.slice(0,24)+'"',{a,x});
       L.say(y.of==='From your '+(S0+8)+' games, worst first'&&!y.ask,'TC-DR12z he says that it is his, and they count: "'+y.of+'"',{y});L.say(b.errs.length===0,'TC-DR12v whose games: zero app errors',b.errs.slice(0,3));await b.close();b=null;
       await launch({ct_accts:['cc:example_player','li:example_player'],ct_acctmine:{},ct_acctgames:{'cc:example_player':games,'li:example_player':hill}},'hill');const rows=await b.page.evaluate(()=>document.querySelectorAll('[data-ct="game-row"]').length);await openPage(true);const h=await said();
       L.say(rows>=10&&h.of==='From your '+S0+' games, worst first'&&h.n===3,'TC-DR12z twelve lost games of King of the Hill are on his list and in no count: "'+h.of+'", '+h.n+' spots as before',{h,rows});L.say(b.errs.length===0,'TC-DR12v another game: zero app errors',b.errs.slice(0,3));await b.close();b=null;
       await launch({ct_accts:['cc:example_player'],ct_acctmine:{},ct_acctask_pending:['cc:example_player'],ct_acctgames:{'cc:example_player':games}},'asked');await openPage(true);const z=await said();
       L.say(z.say==='Is example_player your account? Say so on Review, and this page looks through its games.'&&!z.n,'TC-DR12z with only an account he has not answered about the page asks for the answer: "'+z.say+'"',{z});L.say(b.errs.length===0,'TC-DR12v the question: zero app errors',b.errs.slice(0,3));await b.close();b=null;}
      // q: the page
      if(PART('q')){
      await launch({},'page');const before=await b.page.evaluate(PLACE,300);await openPage(true);const m=await b.page.evaluate(READ);if(g==='kunal761')await b.shot('557-dr12-page-'+g);
      L.say(!!m&&m.title==='Trouble spots'&&m.of==='From your '+S0+' games, worst first'&&m.cards.length===3,'TC-DR12q '+g+' the page: "'+(m&&m.title)+'", "'+(m&&m.of)+'", '+(m?m.cards.length:0)+' cards (his '+S0+' games; the friend\'s three and the game set up from a position are not counted)',{of:m&&m.of,say:m&&m.say});
      const want=[['Colle against g6','White','10 games: 1 won, 1 drawn, 8 lost','Ahead after 10 moves, behind after 20. The move you miss most is h3, when the bishop sits on g4.'],['Spanish: takes c6, then e5','Black','7 games: 1 won, 6 lost','After 10 moves you are a pawn behind. The move you miss most is Qd4, when the knight sits on e5.'],['Englund Gambit: takes e5','Black','9 games: 3 won, 1 drawn, 5 lost','After 10 moves you are a pawn and a half behind. Learn the best way to play it.']];
      L.say(!!m&&want.every((w,i)=>{const c=m.cards[i];return !!c&&c.name===w[0]&&c.side===w[1]&&c.n.replace(/\s*\u203a$/,'')===w[2]&&c.line===w[3];}),'TC-DR12q '+g+' each card says its name, his colour, the results in words and the line, worst first: '+(m?m.cards.map(c=>c.name+' ('+c.side+') '+c.n).join('; '):''),{cards:m&&m.cards.map(c=>[c.name,c.side,c.n,c.line])});
      const share=[[1,1,8],[1,0,6],[3,1,5]];L.say(!!m&&m.cards.length===3&&share.every((s,i)=>{const n=s[0]+s[1]+s[2],B=m.cards[i].bar,w=(k,v)=>{const x=B.find(y=>y[0]===k);return v===0?!x:!!x&&Math.abs(x[1]-m.cards[i].barW*v/n)<=2.5;};return w('w',s[0])&&w('d',s[1])&&w('l',s[2]);}),'TC-DR12q '+g+' each bar is divided as the results are, and has no part for what did not happen',{bars:m&&m.cards.map(c=>c.bar)});
      const f=m?fit(m):null;L.say(!!f&&m.words.length>=15&&!f.small.length&&!f.cut.length&&!f.taps.length,'TC-DR12q '+g+' nothing on it is cut or under 12 points and every button is 44 or more ('+(m?m.words.length+' pieces of text, '+m.taps.length+' buttons':'')+')',f);
      const end=await b.page.evaluate(()=>{const P=document.querySelector('[data-ct="spots"]');P.scrollTop=1e6;return new Promise(ok=>setTimeout(()=>{const c=[...P.querySelectorAll('[data-ct="spot"]')].pop(),t=document.querySelector('[data-ct="tabbar"]');ok({b:c.getBoundingClientRect().bottom,r:c.getBoundingClientRect().right,top:t.getBoundingClientRect().top,left:t.getBoundingClientRect().left,side:!!t.getAttribute('data-side'),vh:innerHeight});},200));});
      L.say(!!m&&!!m.tab&&m.lit.join()==='Review'&&(end.side?end.r<=end.left+0.5&&end.b<=end.vh+0.5:end.b<=end.top+0.5),'TC-DR12q '+g+' the tab bar stands with Review lit, and the last card can be read clear of it',{lit:m&&m.lit,end});
      L.say(!!m&&!!m.go&&m.go.length===0,'TC-DR12t '+g+' every game was read before, so this visit asks no engine for anything ('+(m&&m.go?m.go.length:'NOT COUNTED,')+' searches; the engine the app starts for Play when he leaves Home is asked for none)',{});
      // the line on the last card left the page at its end, and where the page is longer than the screen (320x568, sideways) Back has gone up with it: a finger brings it down again before the tap
      const top=await b.page.evaluate(()=>{const P=document.querySelector('[data-ct="spots"]'),B=P.querySelector('[data-ct="spots-back"]'),at=()=>Math.round(B.getBoundingClientRect().top),y0=at();P.scrollTop=0;return new Promise(ok=>setTimeout(()=>{const r=B.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);ok({end:y0,top:at(),hit:!!h&&!!h.closest('[data-ct="spots-back"]')});},200));});
      L.say(top.hit,'TC-DR12q '+g+' at the top of the page Back is under his finger ('+top.top+' down the screen; with the page at its end it stands at '+top.end+')',top);
      await b.tapCt('spots-back',500);const back=Object.assign({page:await b.page.evaluate(()=>!!document.querySelector('[data-ct="spots"]'))},await b.page.evaluate(PLACE,null));L.say(!back.page&&!!before&&before.at>0&&back.n>0&&Math.abs(back.at-before.at)<=1&&Math.abs(back.top-before.top)<=1,'TC-DR12q '+g+' Back shows Review\'s list again, at the place he left it (scrolled by '+(before&&before.at)+' and '+back.at+', its first card at '+(before&&before.top)+' and '+back.top+')',{before,back});
      L.say(b.errs.length===0,'TC-DR12v '+g+' zero app errors',b.errs.slice(0,3));await b.close();b=null;
      }
      if(g!=='kunal761')continue;
      // s: the games behind a figure, and one of them opened
      if(PART('s')){
      await launch({},'games');await openPage();await b.page.locator('[data-ct="spot-open"]').first().click();await b.settle(400);
      const sh=await b.page.evaluate(()=>{const D=document.querySelector('[data-ct="spot-games"]');if(!D)return null;const t=(s)=>{const e=D.querySelector('[data-ct="'+s+'"]');return e?e.textContent.trim():null;};return {title:t('spot-games-title'),say:t('spot-games-say'),rows:[...D.querySelectorAll('[data-ct="spot-game"]')].map(e=>({k:e.getAttribute('data-k'),t:e.innerText.replace(/\s+/g,' ').trim(),h:e.getBoundingClientRect().height}))};});await b.shot('557-dr12-games-kunal761');
      const mine=games.filter(x=>/_A[123]_/.test(x.white+x.black)).sort((x,y)=>y.date-x.date);
      L.say(!!sh&&sh.title==='Colle against g6'&&sh.rows.map(r=>r.k).join('|')===mine.map(key).join('|')&&sh.rows.filter(r=>/^WON /.test(r.t)).length===1&&sh.rows.filter(r=>/^DRAW /.test(r.t)).length===1&&sh.rows.filter(r=>/^LOST /.test(r.t)).length===8&&sh.rows.every(r=>r.h>=43.5),'TC-DR12s a tap on a card opens the games behind it: the ten, newest first, 1 won, 1 drawn, 8 lost',{title:sh&&sh.title,rows:sh&&sh.rows.slice(0,3)});
      L.say(!!sh&&sh.say==='10 games: 1 won, 1 drawn, 8 lost, with White. You score 15 in 100 here and 44 in 100 with White over all. You were level or better after 10 moves in 10 of 10. You missed h3 in 5 of them.'&&sh.rows.filter(r=>/Missed 8\.h3/.test(r.t)).length===5&&sh.rows.every(r=>/After 10 moves \+0\.8/.test(r.t)),'TC-DR12s and each figure of the card with them: "'+(sh&&sh.say)+'"; each game says what was read of it, from White\'s side',{rows:sh&&sh.rows.slice(-2)});
      const opp=mine[0].black;await b.page.locator('[data-ct="spot-game"]').first().click();await b.settle(600);const up=await b.page.evaluate(()=>({page:!!document.querySelector('[data-ct="spots"]'),t:document.body.innerText}));L.say(!up.page&&/Analyzing|Review/.test(up.t),'TC-DR12s a tap on a game opens its review, and the page makes room for it',{});
      await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:90000});const names=await b.page.evaluate(()=>document.querySelector('[data-ct="rev-summary"]').innerText);L.say(names.includes(opp)||names.includes(opp.replace(/_/g,' ')),'TC-DR12s it is that game: the summary names '+opp,{names:names.slice(0,160)});
      await b.tapCt('rev-summary-back',900);const again=await b.page.evaluate(()=>!!document.querySelector('[data-ct="spots"]')&&!!document.querySelector('[data-ct="spot-games"]'));L.say(again,'TC-DR12s and the way back leads to the page and its games again',{});
      L.say(b.errs.length===0,'TC-DR12v games: zero app errors',b.errs.slice(0,3));await b.close();b=null;
      }
      // t: the engine reads what is not read, once, and stops for a review
      if(PART('t')){
      const some={};for(const k of Object.keys(kept))if(!/_(E2|F)_/.test(k))some[k]=kept[k];const left=Object.keys(kept).length-Object.keys(some).length;
      await launch({ct_spots:{v:1,g:some}},'read');await openPage();const r0=await b.page.evaluate(READ);await b.page.waitForFunction(()=>{const e=document.querySelector('[data-ct="spots-busy"]');return !e&&document.querySelectorAll('[data-ct="spot"]').length>0;},null,{timeout:100000});const r1=await b.page.evaluate(READ),st=await b.page.evaluate(()=>JSON.parse(localStorage.getItem('ct_spots')));
      L.say(left===12&&!!r0.busy&&/^Still reading \d+ of your games\./.test(r0.busy)&&!r1.busy&&r1.go.length>=12&&new Set(r1.go).size===1&&Object.keys(st.g).length===S0&&Object.keys(some).every(k=>JSON.stringify(st.g[k])===JSON.stringify(some[k])),'TC-DR12t twelve games were not read yet: the page says so ("'+r0.busy+'"), one engine reads them, and what was read before is as it was',{searches:r1.go.length,engines:new Set(r1.go).size,n:Object.keys(st.g).length});
      const En=Object.keys(st.g).filter(k=>/_F_/.test(k)).map(k=>st.g[k]);L.say(En.length===9&&En.every(x=>typeof x.a==='number'&&x.a<=-100&&Array.isArray(x.m)),'TC-DR12t the nine games of 1.d4 e5 2.dxe5 as made up lose a piece early, and the app\'s engine reads each a pawn or more behind after move 10 ('+En.map(x=>x.a).join(', ')+')',{});
      L.say(b.errs.length===0,'TC-DR12v reading: zero app errors',b.errs.slice(0,3));await b.close();b=null;
      await launch({ct_spots:{v:1,g:{}}},'stop');await openPage();await b.page.waitForFunction(()=>{try{return Object.keys(JSON.parse(localStorage.getItem('ct_spots')).g).length>=2;}catch(e){return false;}},null,{timeout:60000});await b.page.locator('[data-ct="spot-open"]').first().click();await b.settle(300);await b.page.locator('[data-ct="spot-game"]').first().click();await b.settle(900);
      const cnt=()=>b.page.evaluate(()=>({n:Object.keys(JSON.parse(localStorage.getItem('ct_spots')).g).length,sum:!!document.querySelector('[data-ct="rev-summary"]')}));const c0=await cnt();await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:90000});const c1=await cnt();
      L.say(c0.n>=2&&c1.n===c0.n&&c1.sum,'TC-DR12t a review he opens stops the reading: '+c0.n+' games were read when it began and '+c1.n+' when it was done',{});L.say(b.errs.length===0,'TC-DR12v stop: zero app errors',b.errs.slice(0,3));await b.close();b=null;
      await launch({ct_spots:null},'never');await b.settle(11000);const nv=await b.page.evaluate(()=>({go:window.__go.length,kept:localStorage.getItem('ct_spots'),list:!!document.querySelector('[data-ct="game-row"]')}));nv.box=((await b.page.evaluate(BOXES)).boxes[2]||{}).count;await openPage();const nr=await b.page.evaluate(READ);
      L.say(nv.list&&nv.go===0&&(()=>{const k=JSON.parse(nv.kept||'null');return !k||(Object.keys(k.g).length===0&&!k.o);})()/* DR14: the spots his results alone show are kept for the line on Home, and nothing else */&&nv.box==='2 found'&&nr.cards.length===2&&!!nr.busy,'TC-DR12t a player who has never opened the page: after eleven seconds on Review\'s list no engine was asked for anything and nothing was read ('+nv.go+' searches), and the box says "'+nv.box+'"; the page he then opens has the spots his results alone show ('+nr.cards.map(x=>x.name).join(', ')+') and reads on',{nv,cards:nr.cards.map(x=>[x.name,x.line]),busy:nr.busy});L.say(b.errs.length===0,'TC-DR12v never: zero app errors',b.errs.slice(0,3));await b.close();b=null;
      }
      // r: too few games, and none
      if(PART('r')){
      await launch({ct_acctgames:{'cc:example_player':games.slice(0,4).concat(games.filter(x=>fam1(x)==='H').slice(0,1))}},'few');await openPage();/* four Colles against ...g6 and one game with Black. The first five of the list are one kind: the fifth begins 1.Nf3 and stands on the same board from move 5 on */const fw=await b.page.evaluate(READ);L.say(!!fw&&fw.cards.length===0&&fw.say==='Not enough games yet. A spot needs six games that went the same way, and the most you have is 4.'&&!fit(fw).cut.length,'TC-DR12r with five games, four of them one kind, the page says what a spot needs and how many he has, and shows none: "'+(fw&&fw.say)+'"',{});await b.close();b=null;
      await launch({ct_accts:[],ct_ccuser:'',ct_acctgames:{}},'none');await openPage();const no=await b.page.evaluate(READ);L.say(!!no&&no.cards.length===0&&/^No games yet\./.test(no.say||''),'TC-DR12r with none it says so: "'+(no&&no.say)+'"',{});L.say(b.errs.length===0,'TC-DR12v few: zero app errors',b.errs.slice(0,3));await b.close();b=null;
      }
    }catch(e){L.say(false,'TC-DR12q '+g+' could not be read to its end: '+String(e&&e.message||e).split('\n')[0].slice(0,200));if(b)await b.close().catch(()=>{});b=null;}}
},'566-your-trouble-spots-are-found-in-your-own-games');
