'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; no line reads an engine number.
// gates/regress/605-from-your-games-names-an-opening-however-its-moves-came.js - DR17. TC-DR17a..l. ONE GAME HAS ONE OPENING EVERYWHERE: the Train page's list From your games, the box on a
// lesson's first card and Your trouble spots count the same games, whatever the order the moves came in.
//
// WHY [batch 18 #557, seat B11; jobs/from-your-games-names-an-opening-however-its-moves-came-2026-12-24]. The list went by the exact order of a game's moves, so a Colle with an early c3 was
// not on it, and many games had no name there. The lesson's box (LS40) and Your trouble spots (DR12) asked for the position an opening's name starts at, in any order of moves, and for the
// set-ups that are known by where his men stand - and even those two differed where a game went on into a deeper lesson. They all ask gameLesson now: the furthest lesson for the side he had,
// and only where there is none the furthest of the other side's.
//
// EVERY GAME IN THE GATE IS MADE UP (FAM: 69 of them, for a player called sam_rivers), and every figure a line expects is written here by hand from the rows of results. Read beside them: the
// 40 games of the repository and the lessons' own lines played as games.
//   IN NODE, the functions out of chess.jsx
//   TC-DR17a DENOMINATOR the made-up games read to their end with the app's full reader, 37 with White and 32 with Black.
//   TC-DR17b each has the opening written beside it, whatever its order of moves; two that no lesson knows have none.
//   TC-DR17c the list, row by row: the opening, his colour, how many games, won, drawn, lost, most games first; an opening he has had with both colours is two rows; the rows by the first move
//            and the number of games on top add up to the same 69.
//   TC-DR17d THE THREE PLACES AGREE: for every row the lesson's box (where the lesson teaches his side) and Your trouble spots have the same games, won, drawn and lost; and no game is on two rows.
//   TC-DR17e the same over the 40 games of the repository, and over every line of every lesson played as a game with both colours.
//   TC-DR17f how many games have no name, by the exact order as it was and now: over the made-up games and over the 40.
//   TC-DR17g WHAT IT COSTS with 500 games: with the games played out ahead (a few milliseconds at a time, on the pages that lead here) the figures play out none and take no longer than the
//            reading by the order of the moves did; the trouble spots for the line over the list are found ahead too.
//   TC-DR17l THE WEAK SPOT over the list (added 24 Dec 2026): with a trouble spot it is the first of them, by its name and its figure there, and not an opening of three games that scores
//            lower; with none it is the opening he scores lowest in over five games or more; with neither there is none.
//   ON THE SCREEN (his phone 375x761 with insets 51,31, and 320x568)
//   TC-DR17h the page counts 69 of his games: not the ten of a friend's account he follows, nor one set up from a position. The first seven rows of the list are the ones by hand, the king in
//            the colour he had; nothing is cut.
//   TC-DR17i the weak spot it names: this player has no trouble spot, so it is the row with the lowest score among those with five games or more, and that is under what he usually scores with that color.
//   TC-DR17j a tap on a row opens the page Your openings at that opening (DR22, 24 Dec 2026; it opened the lesson), and the lesson's button there opens the lesson, whose first card says the same number.
//   TC-DR17m a game goes under the lesson for the side he had also where the other side chose the opening: with White against the French (its Tarrasch too), the Caro-Kann, the Scandinavian and the Pirc, and with
//            Black against the London, however White's moves came, the row is "Against the ...", a lesson that plays his color, and its box counts the very games. (Until 24 Dec 2026 the row was the other side's
//            lesson, and a tap on it opened that.) The name of a spot there is as short as before: "French against Bb4".
//   TC-DR17n on the screen, a player who meets the other side's openings: each of the seven rows has its whole name, at 320 too, and a tap on "Against the ..." opens the page Your openings at it (DR22), and the lesson's button there opens that lesson, whose first card says the same number.
//   TC-DR17k zero app errors.
// SWITCHES: CT_G605_PARTS=node,screen,foes (all by default; the node half always runs); CT_G605_GEOS=kunal761,se; CT_SHOTS=<dir> writes pictures.
// KNOW ITS LIMIT: Kunal's own games are not here, nor any figure over them: `node gates/trouble-spots.js <his games>.pgn --openings` prints the list for whoever holds
// the file. The times are this machine's.
// NO CONTROL HAS RUN YET ON THE SCREEN HALF, AND THE SCREEN HALF HAS NOT RUN (24 Dec 2026). The page was looked at once at both sizes: the list, the weak spot and a card as written here.
// CONTROL-RECORD: 60581b5a 2026-12-24 total=9 red=4 scope=env:CT_G605_PARTS=node how=#557 DR17 (batch 18, B11), gates/pairs/breaks/605-by-the-exact-order-of-the-moves.diff, THE LIST AS IT WAS - red: TC-DR17c, d and both of e; with the one name 9 of 9 in the same run
// CONTROL-RECORD: 60581b5a 2026-12-24 total=9 red=3 scope=env:CT_G605_PARTS=node how=#557 DR17 (batch 18, B11), gates/pairs/breaks/605-the-box-counts-what-came-through.diff, the box counts every game that came through its position, as it was - red: TC-DR17d and both of e
// CONTROL-RECORD: 60581b5a 2026-12-24 total=9 red=3 scope=env:CT_G605_PARTS=node how=#557 DR17 (batch 18, B11), gates/pairs/breaks/605-both-colours-on-one-row.diff, one row for both colours, as it was - red: TC-DR17c, d and one of e
// CONTROL-RECORD: 60581b5a 2026-12-24 total=9 red=4 scope=env:CT_G605_PARTS=node how=#557 DR17 (batch 18, B11), gates/pairs/breaks/605-the-furthest-lesson-of-either-side.diff, his side does not come first - red: TC-DR17b, c, d and one of e
// CONTROL-RECORD: 60581b5a 2026-12-24 total=9 red=3 scope=env:CT_G605_PARTS=node how=#557 DR17 (batch 18, B11), gates/pairs/breaks/605-a-pawn-that-is-taken-is-forgotten.diff, a set-up after a c- or e-pawn that is gone - red: TC-DR17b, c and d
// CONTROL-RECORD: 20314a36 2026-12-24 total=10 red=1 scope=env:CT_G605_PARTS=node how=#557 DR17 (batch 18, B11), gates/pairs/breaks/605-three-games-are-a-weak-spot.diff, the line over the list as it was, the lowest score over three games or more - red: TC-DR17l (it names the Scotch, none of three); 10 of 10 without it in the same run
// CONTROL-RECORD: 1bbb0ea9 2026-12-24 total=12 red=4 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G605_PARTS=node how=#557 DR17 (batch 18, B37), gates/pairs/breaks/605-the-side-that-meets-it-has-no-lesson.diff - red: TC-DR17m, and with it one line each of TC-DR17b, c and d (the Scandinavian of family P); the real code 12 of 12
// CONTROL-RECORD: 1bbb0ea9 2026-12-24 total=12 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G605_PARTS=node how=#557 DR17 (batch 18, B37), gates/pairs/breaks/605-a-good-opening-is-a-weak-spot.diff - red: the second line of TC-DR17l (77 in 100 is a weak spot); the real code 12 of 12
const fs=require('fs'),path=require('path'),vm=require('vm');const L=require('../lib');const E=require('../engine-extract.js');const D=require('../drive/lesson');
const ROOT=path.join(__dirname,'..','..'),PARTS=(process.env.CT_G605_PARTS||'node,screen,foes').split(',').map(s=>s.trim()),GEOS=(process.env.CT_G605_GEOS||'kunal761,se').split(',').map(s=>s.trim()).filter(Boolean);
const C=(()=>{const c={window:{}};vm.runInNewContext(fs.readFileSync(path.join(ROOT,'lessons.js'),'utf8'),c);return c.window.CTLESSONS;})(),O=C.OPENINGS,lesson=(n)=>O.concat(C.MORE).find(o=>o.name===n)||null;   // MORE: the lessons against one opening each
// [family, his colour, the opening by hand (null: no lesson knows it), the moves, his results: W won, D drawn, L lost]
const FAM=[
  ['A1','w','Colle System','d4 d5 Nf3 Nf6 c3 e6 e3 c5 Bd3 Nc6 O-O Bd6 Nbd2 O-O Re1 Qc7','WLWDWLL'],                     // the job's own: c3 before e3
  ['A2','w','Colle System','d4 d5 Nf3 Nf6 e3 g6 Bd3 Bg7 c3 O-O O-O Nbd7 Nbd2 c5 Re1 b6','WLWLD'],                       // the lesson's order
  ['A3','w','Colle System','Nf3 d5 d4 Nf6 e3 Bf5 Bd3 Bxd3 Qxd3 e6 O-O c6 Nbd2 Be7 e4 O-O','WLW'],                       // begun with 1.Nf3
  ['B','w','London System','d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Bg3 O-O Bd3 c5 c3 Nc6 Nbd2 b6','WWLD'],                         // the bishop a move later than the lesson's, and the Colle's men after it
  ['C1','w','Italian Game','e4 e5 Bc4 Nc6 Nf3 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7','WLWW'],                         // by the Bishop's Opening
  ['C2','w','Italian Game','e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 exd4 O-O Bc5 d3 d6 Nd2 Nf6 Nb3 Bb6','LLW'],                      // 3...Nd4 is a lesson for Black: with White it stays an Italian
  ['D','w','Evans Gambit','e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d6 cxd4 Bb6','WW'],                         // a deeper lesson for White: not one of the Italian's
  ['F1','w',"Queen's Gambit",'d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4','LW'],                       // 2...e6 is Black's lesson
  ['F2','w',"Queen's Gambit",'d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 Qe2 Nc6 Rd1 b5','W'],                          // the c-pawn is taken and then the Colle's three men stand: no Colle
  ['G','w','Sicilian Defense','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O','LLW'],                     // no lesson for White: the other side's names it
  ['P','w','Against the Scandinavian','e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bf4 Bf5 Bd3 Bxd3 Qxd3 e6','L'],                // d4 and Bf4 after an e-pawn that is gone: no London
  ['N','w',null,'a3 a6 h3 h6 b3 b6 g3 g6 Bb2 Bb7 Bg2 Bg7 Nf3 Nf6 O-O O-O','WL'],
  ['H1','b','Englund Gambit','d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 Rb1 Qa3 Nd5 Ba5','LWLWD'],
  ['H2','b','Englund Gambit','d4 e5 e4 exd4 Qxd4 Nc6 Qe3 Nf6 Nc3 Bb4 Bd2 O-O O-O-O Re8 Bc4 d6','W'],                    // 2.e4 makes it White's Center Game: with Black it stays an Englund
  ['H3','b','Englund Gambit','d4 e5 dxe5 Bc5 Nf3 d6 exd6 Ne7 Nc3 Bxd6 e4 O-O Be2 Nbc6 O-O Bg4','LWL'],                  // the Rosen Trap's games are under their opening
  ['I1','b','Sicilian Defense','e4 c5 c3 d5 exd5 Qxd5 d4 Nc6 Nf3 Bg4 Be2 cxd4 cxd4 e6 O-O Nf6','WLWW'],                 // White's 2.c3: his Sicilian all the same
  ['I2','b','Sicilian Defense','e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O','WLLW'],
  ['J','b','Italian Game','e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O Re1 a6 Bb3 Ba7','LWLDLW'],                        // the same opening with the other colour: a row of its own
  ['K1','b','Rousseau Gambit','e4 e5 Nf3 Nc6 Bc4 f5 d3 Nf6 O-O Bc5 Nc3 d6 Bg5 h6 Be3 f4','LLWL'],
  ['K2','b','Rousseau Gambit','e4 e5 Bc4 f5 Nf3 Nc6 d3 Nf6 O-O Bc5 Nc3 d6 Bg5 h6 Be3 f4','L'],                          // 2...f5 first
  ['M1','b','French: Tarrasch (3.Nd2)','e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2 cxd4 cxd4 f6','WL'],              // a deeper lesson for Black
  ['M2','b','French Defense','e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 f4 O-O Nf3 c5','LW']];
// THE LIST, BY HAND: the opening, his colour, games, won, drawn, lost, and the score the row shows
const LIST=[['Colle System','w',15,7,2,6,53],['Englund Gambit','b',9,4,1,4,50],['Sicilian Defense','b',8,5,0,3,63],['Italian Game','w',7,4,0,3,57],['Italian Game','b',6,2,1,3,42],['Rousseau Gambit','b',5,1,0,4,20],
  ['London System','w',4,2,1,1,63],["Queen's Gambit",'w',3,2,0,1,67],['Sicilian Defense','w',3,1,0,2,33],['Evans Gambit','w',2,2,0,0,100],['French: Tarrasch (3.Nd2)','b',2,1,0,1,50],['French Defense','b',2,1,0,1,50],
  ['Against the Scandinavian','w',1,0,0,1,0]];
const FIRST={'w|d4':19,'w|e4':13,'w|other':5,'b|e4':23,'b|d4':9};
const res=(c)=>c==='W'?'win':c==='D'?'draw':'loss',col=(s)=>s==='w'?'White':'Black',tell=(x)=>x.n+' ('+x.w+' '+x.d+' '+x.l+')',tally=(a)=>({n:a.length,w:a.filter(r=>r.res==='win').length,d:a.filter(r=>r.res==='draw').length,l:a.filter(r=>r.res==='loss').length});
const same=(a,b)=>!!a&&!!b&&a.n===b.n&&a.w===b.w&&a.d===b.d&&a.l===b.l;
const rowsOf=(fam)=>{let n=0;const a=[];for(const [nm,side,,m,r] of fam)[...r].forEach((c,i)=>a.push(E.gamesRow({pgn:m,date:++n},nm+'-'+(i+1),side,res(c),O)));return a;};
// the rule the list went by before (chess.jsx's openingByMoves until this job): the lesson whose own first moves the game made, in that very order, the one whose name starts latest
const before=(sans)=>{const p=sans.slice(0,24).map(E.cleanSAN);let best=null,at0=0;for(const o of O){const at=E.OPEN_AT[o.name]||0;if(at<=at0||p.length<at)continue;let m=0;while(m<at&&p[m]===E.cleanSAN(o.line[m]))m++;if(m===at){best=o.name;at0=at;}}return best;};
// the three places' counts of one row
const box=(rows,o,side)=>{const m=o&&(o.side==='b'?'b':'w')===side?E.lessonMet(o,O):null;return m?tally(rows.filter(m)):null;},spots=(rows,name,side)=>{const l=E.spotLessons(O).concat(E.LESSON_FOE).find(x=>x.name===name);return tally(rows.filter(r=>r.side===side&&E.spotOpening(r,O)===l.fam));};
const agree=(rows)=>{const P=E.gamesPlayed(rows,O),off=[];let boxes=0,shown=0;for(const x of P.openings){const me={n:x.games,w:x.win,d:x.draw,l:x.loss},o=lesson(x.name),b=box(rows,o,x.side),s=spots(rows,x.name,x.side),at=x.name+' with '+col(x.side);
    if(!same(me,s))off.push(at+': the list '+tell(me)+', Your trouble spots '+tell(s));if(b){boxes++;const g=E.lessonGames(o,rows,O);if(!same(me,b)||(me.n>=5?!g||!same(me,g):!!g))off.push(at+': the list '+tell(me)+', the box '+(g?tell(g):'none')+' ('+tell(b)+')');if(g)shown++;}}
  // and the other way: a lesson whose box counts games is on the list, with his side
  for(const o of O.concat(C.MORE)){const m=(E.OPEN_AT[o.name]&&!E.LESSON_MET[o.name])||E.LESSON_FOE.some(l=>l.name===o.name)?E.lessonMet(o,O):null,side=o.side==='b'?'b':'w';if(m&&rows.some(m)&&!P.openings.some(x=>x.name===o.name&&x.side===side))off.push(o.name+': the box has games, the list has no row');}
  const named=P.openings.reduce((a,x)=>a+x.games,0),none=rows.filter(r=>!E.gameLesson(r,O)).length;if(named+none!==P.n||P.n!==rows.length)off.push(named+' games on the rows and '+none+' with no name are not the '+rows.length);return {P,off,boxes,shown,none};};
// his 40 games of the repository
const HIS=(()=>{const t=fs.readFileSync(path.join(ROOT,'gates','fixtures','kunal','kunal-40.pgn'),'utf8').split(/\n(?=\[Event )/).filter(p=>/\[White /.test(p)),tag=(p,k)=>(new RegExp('\\['+k+' "([^"]*)"').exec(p)||[])[1]||'';
  return t.map((p,i)=>{const side=tag(p,'White').toLowerCase()==='kunal2023'?'w':'b',R=tag(p,'Result');return {pgn:p,date:i+1,side,res:R==='1/2-1/2'?'draw':(R==='1-0')===(side==='w')?'win':'loss'};});})();

function nodeHalf(){
  L.note('chess.jsx '+path.relative(process.cwd(),E.SRC_PATH)+' md5 '+E.SOURCE_MD5);const rows=rowsOf(FAM);
  const bad=FAM.filter(f=>{const s=f[3].split(' '),R=E.loadSANs(s);return !R.ok||R.plies.length!==s.length||s.length!==16;}).map(f=>f[0]);
  L.say(!bad.length&&rows.length===69&&rows.filter(r=>r.side==='w').length===37&&FAM.length===22,'TC-DR17a node DENOMINATOR the '+FAM.length+' made-up families read to their end with the app\'s full reader, sixteen half-moves each: '+rows.length+' games, '+rows.filter(r=>r.side==='w').length+' with White and '+rows.filter(r=>r.side==='b').length+' with Black'+(bad.length?' - NOT: '+bad.join(', '):''),bad);
  const nm=FAM.map(f=>{const r=E.gamesRow({pgn:f[3],date:1},'n:'+f[0],f[1],'win',O),l=E.gameLesson(r,O);return [f[0],f[2],l?l.name:null,r.op];}),off=nm.filter(x=>x[1]!==x[2]||x[3]!==x[2]);
  L.say(nm.length===22&&!off.length,'TC-DR17b node each family has the opening written beside it, whatever its order of moves ('+(nm.length-off.length)+' of '+nm.length+'): '+nm.map(x=>x[0]+' '+(x[2]||'no name')).join(', ')+(off.length?' - NOT: '+off.map(x=>x[0]+' is "'+x[2]+'", by hand "'+x[1]+'"').join('; '):''),off);
  const A=agree(rows),got=A.P.openings.map(x=>[x.name,x.side,x.games,x.win,x.draw,x.loss,Math.round(x.score*100)]),B={};for(const k of Object.keys(A.P.byBucket))B[k]=A.P.byBucket[k].games;
  L.say(JSON.stringify(got)===JSON.stringify(LIST),'TC-DR17c node the list, row by row: '+got.map(x=>x[0]+' with '+col(x[1])+' '+x[2]+' ('+x.slice(3,6).join(' ')+'), '+x[6]+'%').join('; '),{got,want:LIST});
  L.say(A.P.n===69&&Object.keys(FIRST).length===Object.keys(B).length&&Object.keys(FIRST).every(k=>B[k]===FIRST[k]),'TC-DR17c node on top '+A.P.n+' games, and by his colour and the first move '+Object.keys(B).map(k=>k+' '+B[k]).join(', ')+' (by hand 69, and 19, 13, 5, 23 and 9)',B);
  L.say(!A.off.length&&A.boxes===11&&A.shown===5,'TC-DR17d node the list, a lesson\'s box and Your trouble spots count the same games on each of the '+A.P.openings.length+' rows; '+A.boxes+' of them are a lesson for his side, and '+A.shown+' of those, with five games or more, show the box; every game is on one row or has no name'+(A.off.length?' - NOT: '+A.off.join('; '):''),A.off);
  // the 40, and the lessons' own lines
  const his=HIS.map((g,i)=>E.gamesRow(g,'k'+i,g.side,g.res,O)),H=agree(his);
  L.say(his.length===40&&!H.off.length&&H.P.openings.length>=5&&H.boxes>=2,'TC-DR17e node over the 40 games of the repository the three agree on all '+H.P.openings.length+' rows'+(H.off.length?' - NOT: '+H.off.join('; '):''),H.off);
  const lines=[];for(const o of O)for(const l of [o,...(o.vars||[]),...(o.fails||[])])if(Array.isArray(l.line)&&!o.fen)for(const s of ['w','b'])lines.push(E.gamesRow({pgn:l.line.join(' '),date:1},'l:'+lines.length,s,'win',O));const Z=agree(lines);
  const own=O.filter(o=>!o.fen&&E.OPEN_AT[o.name]).filter(o=>{const s=o.side==='b'?'b':'w',l=E.gameLesson(E.gamesRow({pgn:o.line.join(' '),date:1},'own:'+o.name,s,'win',O),O);return !l||(l.name!==o.name&&!(o.name.startsWith(l.name+': ')||(l.side===s&&E.OPEN_AT[l.name]>=E.OPEN_AT[o.name])));}).map(o=>o.name);
  L.say(lines.length>=200&&!Z.off.length&&Z.boxes>=40&&!own.length,'TC-DR17e node every line of every opening lesson played as a game with both colours, '+lines.length+' games: the three agree on all '+Z.P.openings.length+' rows, '+Z.boxes+' of them a lesson for his side, and a lesson\'s own line is under its own name, its opening\'s, or a lesson as far on for the same side'+(Z.off.length?' - NOT: '+Z.off.slice(0,6).join('; '):'')+(own.length?' - NOT its own: '+own.join(', '):''),{off:Z.off.slice(0,20),own});
  // ── m: the lessons for the side that meets an opening. Six games of each, one won; the orders of White's London are three
  {const NEW=[['Against the French','w',['e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7','e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6']],['Against the Caro-Kann','w',['e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 O-O Nc6']],['Against the Scandinavian','w',['e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bd2 Bf5']],['Against the Pirc','w',['e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Bd3 Nc6']],
     ['Against the London','b',['d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6','d4 Nf6 Nf3 g6 Bf4 Bg7 e3 O-O Be2 d6 h3 c5','Nf3 d5 d4 e6 Bf4 Bd6 e3 Nf6 Bg3 O-O Bd3 c5']]],off=[];
   for(const [name,side,ms] of NEW){const R=Array.from({length:6},(_,i)=>E.gamesRow({pgn:ms[i%ms.length],date:i+1},name+i,side,i?'loss':'win',O)),P=E.gamesPlayed(R,O),o=lesson(name),g=o&&E.lessonGames(o,R,O),x=P.openings[0]||{},f=E.spotFind(R,{},O).spots[0]||null;
     if(!o||(o.side==='b'?'b':'w')!==side||P.openings.length!==1||x.name!==name||x.games!==6||!g||g.n!==6||g.w!==1||(f&&/^Against/.test(f.name)))off.push(name+': '+JSON.stringify({row:x.name,n:x.games,teaches:o&&o.side,box:g&&g.n,spot:f&&f.name}));}
   const not=[['e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6 d4 exd4','b'],['d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bf4 c6 e3 Be7','b'],['e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6','w']].map(([m,s])=>(E.gameLesson(E.gamesRow({pgn:m,date:1},'not'+m,s,'loss',O),O)||{}).name);
   const nm=[E.spotShort('Against the French'),E.spotShort('Against the London'),E.spotName({kind:'reply',op:'Against the French',reply:'Bb4'}),E.spotSay({under:20,side:'w',kind:'reply',op:'Against the French',reply:'Bb4',rows:[]})];
   L.say(NEW.length===5&&!off.length&&!not.some(n=>/^Against/.test(n||''))&&nm.join(' | ')==='French | London | French against Bb4 | You lose most against Bb4 in the French.','TC-DR17m node with White against the French, the Caro-Kann, the Scandinavian and the Pirc, and with Black against the London, the row is the lesson for his side and its box has the same six games'+(off.length?' - NOT: '+off.join('; '):'')+'; three others keep their names ('+not.join(', ')+'); a spot there reads "'+nm[2]+'" and Home "'+nm[3]+'"',{off,not,nm});}
  const was=rows.filter(r=>!before(r.sans)).length,wasH=his.filter(r=>!before(r.sans)).length;
  L.say(was===16&&A.none===2&&wasH>H.none&&H.none===NONE40[1]&&wasH===NONE40[0],'TC-DR17f node games with no name: of the 69 made up '+was+' by the exact order of the moves and '+A.none+' now (by hand 16 and 2); of the 40 games of the repository '+wasH+' and '+H.none,{was,now:A.none,wasH,nowH:H.none});
  // the cost: the 40 games' own texts, clock notes and all, as 500 games
  const five=Array.from({length:500},(_,i)=>HIS[i%40]),ms=(f)=>{const t=process.hrtime.bigint();f();return Number(process.hrtime.bigint()-t)/1e6;};
  const old=()=>{const by={};for(const g of five){const n=before(E.pgnSans(g.pgn,14));if(n)by[n]=(by[n]||0)+1;}return by;};const tOld=[ms(old),ms(old),ms(old)].sort((a,b)=>a-b)[1];
  let R=null;const tRows=ms(()=>{R=five.map((g,i)=>E.gamesRow(g,'f'+i,g.side,g.res,O));}),tWarm=ms(()=>E.gamesWarm(R,1e9)),size=E.GAMES_LOOK.size;let P=null;const tNew=ms(()=>{P=E.gamesPlayed(R,O);}),tSpot=ms(()=>{E.spotFind(R,{},O);});
  L.say(P.n===500&&E.GAMES_LOOK.size===size&&tNew<=tOld,'TC-DR17g node with 500 games the figures play out none when they are asked for ('+(E.GAMES_LOOK.size-size)+' more) and take '+tNew.toFixed(1)+' ms, where the reading by the order of the moves took '+tOld.toFixed(1)+'; ahead of it, a few milliseconds at a time: the trouble spots '+tSpot.toFixed(0)+' ms, the rows '+tRows.toFixed(0)+' ms and the playing out '+tWarm.toFixed(0)+' ms, '+(tWarm/500).toFixed(2)+' a game',{tOld,tRows,tWarm,tNew,tSpot});
  // the weak spot over the list, in its three cases
  const weak=(fam)=>{const r=rowsOf(fam),p=E.gamesPlayed(r,O),f=E.spotFind(r,{},O).spots,w=E.weakSpot(p,f);return {w:w&&[w.name,w.op,w.games,Math.round(w.score*100)],spots:f.map(x=>x.name+' '+x.n),low:p.openings.filter(x=>x.games>=3).sort((a,b)=>a.score-b.score).map(x=>x.name+' '+x.games)[0]||null};};
  const G6=FAM[1][3],REST=FAM[0][3],SC='e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nc3 Bb4 Nxc6 bxc6 Bd3 d5 exd5 cxd5',IT=FAM.find(f=>f[0]==='J')[3];
  const one=weak([['S1','w','',G6,'LLLWLLDLLLWL'],['S2','w','',REST,'W'.repeat(24)+'L'.repeat(16)],['S3','b','',SC,'LLL'],['S4','b','',IT,'WLWLWLWLWL']]),two=weak(FAM.concat([['T','b','',SC,'LLL']])),none=weak([['S3','b','',SC,'LLL'],['S5','w','',REST,'LWLW']]);
  L.say(JSON.stringify(one.w)==='["Colle against g6","Colle System",12,21]'&&one.spots[0]==='Colle against g6 12'&&one.low==='Scotch Game 3'&&JSON.stringify(two.w)==='["Rousseau Gambit","Rousseau Gambit",5,20]'&&!two.spots.length&&two.low==='Scotch Game 3'&&none.w===null&&none.low==='Scotch Game 3'&&!weak(FAM).spots.length,
    'TC-DR17l node the weak spot over the list: with trouble spots the first of them, "'+(one.w&&one.w[0])+'", '+(one.w&&one.w[3])+'% over '+(one.w&&one.w[2])+' games (by hand 2 won, 1 drawn, 9 lost of 12), and not the Scotch, none of three; with no trouble spot the lowest score over five games or more, "'+(two.w&&two.w[0])+'", '+(two.w&&two.w[3])+'% over '+(two.w&&two.w[2])+', and again not the Scotch; with three games of one opening and four of another '+(none.w?'"'+none.w[0]+'"':'none'),{one,two,none});
  // it is a weak one: under what he usually scores with that color. By hand: the Colle is all he plays with White, 23 of 30 = 77 and that is his usual; with Black 19 games, 13 of them won = 68, and the Sicilian at 12 of 15 = 80
  {const PH='e4 e5 Nf3 d6 d4 exd4 Nxd4 Nf6 Nc3 Be7',SI=(FAM.find(f=>f[1]==='b'&&f[2]==='Sicilian Defense')||[])[3],go=(t,fam)=>{const r=rowsOf(fam),p=E.gamesPlayed(r,O),w=E.weakSpot(p,E.spotFind(r,{},O).spots),g=E.weakGroup(p);return t+': '+(w?w.name+' '+Math.round(w.score*100)+' over '+w.games:'none')+', '+(g?g.k+' '+Math.round(g.score*100):'none');};
   const S=(n,s,m,r)=>[n,s,'',m,r],got=[go('all five won',[S('X1','w',REST,'WWWWW')]),go('one opening with White',[S('X2','w',REST,'W'.repeat(22)+'DDLLLLLL'),S('X3','b',PH,'WLLL')]),go('two good ones',[S('X4','w',REST,'W'.repeat(15)+'LLLLL'),S('X5','b',SI,'W'.repeat(12)+'LLL'),S('X6','b',IT,'WLLL')]),
     go('a weak one',[S('X7','w',REST,'W'.repeat(15)+'LLLLL'),S('X8','b',SI,'WWLLL'),S('X9','b',IT,'WWWLL')]),go('openings no lesson knows',[S('Y1','w','b4 e5 Bb2 Bxb4 Bxe5 Nf6','WWWWL'),S('Y2','w','e4 b6 Bc4 Bb7 Nc3 e6','LLLLW')])];
   L.say(JSON.stringify(got)===JSON.stringify(['all five won: none, none','one opening with White: none, none','two good ones: none, none','a weak one: Sicilian Defense 40 over 5, none','openings no lesson knows: none, w|e4 20']),'TC-DR17l node an opening that he scores in as he usually does with that color, or better, is no weak spot; the page says Start here next then ('+got.join('; ')+')',got);}
  return rows;
}
const NONE40=[21,6];   // the 40 games of the repository with no name: by the exact order, and now

// ---------------------------------------------------------------- ON THE SCREEN
const T0=Date.UTC(2026,10,2),ME='sam_rivers',FRIEND='robin_vale';
const text=(m,w,b,R)=>'[Event "Live Chess"]\n[White "'+w+'"]\n[Black "'+b+'"]\n[Result "'+R+'"]\n\n'+m.split(' ').map((x,i)=>(i%2?'':(i/2+1)+'. ')+x).join(' ')+' '+R;
const stored=(m,side,c,me,op,at)=>{const w=side==='w'?me:op,b=side==='w'?op:me,R=c==='D'?'1/2-1/2':(c==='W')===(side==='w')?'1-0':'0-1';return {src:'cc',acct:me,pgn:text(m,w,b,R),white:w,black:b,wr:c==='D'?'agreed':R==='1-0'?'win':'resigned',tc:'rapid',date:at};};
const GAMES=(()=>{const a=[];let n=0;for(const [nm,side,,m,r] of FAM)[...r].forEach((c,i)=>{n++;a.push(stored(m,side,c,ME,'Guest_'+nm+'_'+(i+1),T0-n*3600000));});return a;})();
const FOLLOWED=Array.from({length:10},(_,i)=>stored(FAM[1][3],'w','L',FRIEND,'Visitor_'+(i+1),T0-i*7200000-60000));
const SETUP=Object.assign(stored('d4 d5 Nf3 Nf6 e3 e6 Bd3 c5','w','L',ME,'Set_up',T0-9e7),{});SETUP.pgn=SETUP.pgn.replace('[Result','[SetUp "1"]\n[FEN "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"]\n[Result');
const STORE={ct_acctask_swept:'1',ct_accts:['cc:'+ME,'cc:'+FRIEND],ct_ccuser:ME,ct_acctmine:{['cc:'+FRIEND]:false},ct_acctasked:{['cc:'+ME]:1,['cc:'+FRIEND]:1},ct_acctgames:{['cc:'+ME]:GAMES.concat([SETUP]),['cc:'+FRIEND]:FOLLOWED},ct_pool:'3',ct_bril_reset_v1:'1'};
// everything is found by its words
const READ=()=>{const t=e=>(e.innerText||'').replace(/\s+/g,' ').trim(),vis=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1;};const all=[...document.querySelectorAll('button')].filter(vis),body=t(document.body);
  const rows=all.map(b=>({b,m:/^([\u2654\u265A])\s*(.+?) Move by move (\d+)g \u00b7 (\d+)%$/.exec(t(b))})).filter(x=>x.m).map(({b,m})=>{const r=b.getBoundingClientRect(),cut=[...b.querySelectorAll('span')].filter(s=>s.scrollWidth>s.clientWidth+1&&getComputedStyle(s).overflow!=='visible').map(t);return {king:m[1]==='\u265A'?'b':'w',name:m[2],n:+m[3],pct:+m[4],h:Math.round(r.height),in:r.left>=-0.5&&r.right<=innerWidth+0.5,cut};});
  const w=all.map(t).find(x=>/Your weak spot/i.test(x))||null,m=w&&/Your weak spot \u00b7 (\d+)% over (\d+) games (.+?) \u203A$/i.exec(w.replace(/^\S+\s/,''));return {n:(/Based on (\d+) of your games/.exec(body)||[])[1]||null,rows,weak:m?{pct:+m[1],n:+m[2],name:m[3]}:w};};
const CARD=()=>{const t=e=>(e.innerText||'').replace(/\s+/g,' ').trim();const go=[...document.querySelectorAll('button')].find(e=>/^Watch the moves$/.test(t(e))&&e.getBoundingClientRect().height>1);return go?(/You have reached this (\d+) times: (\d+) won, (?:(\d+) drawn, )?(\d+) lost\./.exec(t(go.parentElement))||[]).slice(1).map(x=>+(x||0)):null;};
// DR22 (24 Dec 2026): a row opens his games of the opening on the board, and the lesson stands under the moves
const tapRow=async(b,nm)=>{const e=b.page.locator('[data-ct="train-played"]',{hasText:nm}).first();await e.evaluate(x=>x.scrollIntoView({block:'center'}));/* the first row can stand half under the tab bar */await b.settle(200);await e.click({timeout:4000});await b.settle(700);};
const toLesson=async(b)=>{await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="gmap-list"]');e.scrollTop=99999;});await b.settle(150);await b.page.locator('[data-ct="gmap-lesson"]').click({timeout:4000});await b.page.locator('button',{hasText:/^\s*Watch the moves\s*$/}).first().waitFor({state:'visible',timeout:10000}).catch(()=>{});/* the first lesson of a visit takes longer than 900 ms on a busy machine: 25 Dec 2026, the card was not there yet */await b.settle(900);};
async function screenHalf(geo){const T=geo+' ';const b=await L.launch(L.geoOpts({geo,name:'g605-'+geo,store:STORE}));await b.open();await b.settle(900);let r=null,err=null;const cards=[];
  const train=async()=>{await b.home();await b.settle(400);await b.page.locator('button',{hasText:/^\u{1F393}/u}).first().click({timeout:4000});await b.settle(1500);await b.tapText(/^Train your openings$/);await b.settle(900);};
  try{await train();r=await b.page.evaluate(READ);if(process.env.CT_SHOTS){await b.page.evaluate(()=>{const e=[...document.querySelectorAll('div')].find(x=>/^From your games$/i.test((x.innerText||'').trim()));if(e)e.scrollIntoView({block:'start'});});await b.settle(200);await b.shot('557-dr17-list-'+geo);}
    for(const nm of ['Colle System','Rousseau Gambit']){await train();await tapRow(b,nm);await toLesson(b);cards.push([nm,await b.page.evaluate(CARD)]);if(process.env.CT_SHOTS&&nm==='Colle System')await b.shot('557-dr17-card-'+geo);if(await D.hasBtn(b,/^Watch the moves$/))await D.tapBtn(b,/^Watch the moves$/,300);await b.page.click('button[aria-label="Close lesson"]',{timeout:4000}).catch(()=>{});await b.settle(500);await b.page.click('[data-ct="gmap-back"]',{timeout:4000}).catch(()=>{});await b.settle(400);}
  }catch(e){err=String(e&&e.message||e).slice(0,240);}
  const want=LIST.slice(0,7).map(x=>x[1]+' '+x[0]+' '+x[2]+' '+x[6]),got=r?r.rows.map(x=>x.king+' '+x.name+' '+x.n+' '+x.pct):[];
  L.say(!!r&&r.n==='69'&&got.join('|')===want.join('|'),'TC-DR17h '+T+'the Train page counts '+(r&&r.n)+' of his games, not a friend\'s ten nor the one set up from a position, and the list reads: '+got.join('; '),{err,n:r&&r.n,got,want});
  L.say(!!r&&r.rows.length===7&&r.rows.every(x=>x.h>=44&&x.in&&!x.cut.length),'TC-DR17h '+T+'each of the '+(r&&r.rows.length)+' rows is whole, on the screen and 44 tall or more'+(r?' ('+r.rows.map(x=>x.h).join(', ')+')':''),r&&r.rows.filter(x=>x.h<44||!x.in||x.cut.length));
  L.say(!!r&&!!r.weak&&r.weak.name==='Rousseau Gambit'&&r.weak.n===5&&r.weak.pct===20,'TC-DR17i '+T+'the weak spot is the row with the lowest score of those with five games or more: "'+(r&&r.weak&&r.weak.name)+'", '+(r&&r.weak&&r.weak.pct)+'% over '+(r&&r.weak&&r.weak.n)+' games',r&&r.weak);
  L.say(!err&&cards.length===2&&JSON.stringify(cards[0][1])==='[15,7,2,6]'&&JSON.stringify(cards[1][1])==='[5,1,0,4]','TC-DR17j '+T+'a tap on a row leads, over the page Your openings, to its lesson, and the first card says the same: '+cards.map(c=>c[0]+' '+(c[1]||[]).join(' ')).join('; '),{err,cards});
  L.say(b.errs.length===0,'TC-DR17k '+T+'zero app errors',b.errs.slice(0,3));await b.close();}
// ── n: a player who meets the other side's openings, seven rows with the longest names there are, and a tap on two of them
const FOES=[['Against the Scandinavian','w','e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bd2 Bf5','WLLLLLLLL'],['Against the Caro-Kann','w','e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 O-O Nc6','WWWWDLLL'],['Against the London','b','d4 d5 Bf4 Nf6 e3 c5 c3 Nc6 Nd2 e6 Ngf3 Bd6','WWWWWLL'],['Against the French','w','e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7','WWWLLL'],
  ["Queen's Gambit Declined",'b','d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7','WWWLL'],['French: Tarrasch (3.Nd2)','b','e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6','WWLL'],['Against the Pirc','w','e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Bd3 Nc6','WWL']];
async function foesHalf(geo){const T=geo+' ';let n=0;const mine=[];for(const [nm,side,m,r] of FOES)[...r].forEach((c,i)=>{n++;mine.push(stored(m,side,c,ME,'Rival_'+n,T0-n*3600000));});
  const b=await L.launch(L.geoOpts({geo,name:'g605-foes-'+geo,store:Object.assign({},STORE,{ct_accts:['cc:'+ME],ct_acctmine:{},ct_acctasked:{['cc:'+ME]:1},ct_acctgames:{['cc:'+ME]:mine}})}));await b.open();await b.settle(900);let r=null,err=null;const cards=[];
  const train=async()=>{await b.home();await b.settle(400);await b.page.locator('button',{hasText:/^\u{1F393}/u}).first().click({timeout:4000});await b.settle(1500);await b.tapText(/^Train your openings$/);await b.settle(900);};
  try{await train();r=await b.page.evaluate(READ);if(process.env.CT_SHOTS){await b.page.evaluate(()=>{const e=[...document.querySelectorAll('div')].find(x=>/^From your games$/i.test((x.innerText||'').trim()));if(e)e.scrollIntoView({block:'start'});});await b.settle(200);await b.shot('557-dr17-foes-'+geo);}
    for(const nm of ['Against the Scandinavian','Against the London']){await train();await tapRow(b,nm);await toLesson(b);cards.push([nm,await b.page.evaluate(CARD)]);if(await D.hasBtn(b,/^Watch the moves$/))await D.tapBtn(b,/^Watch the moves$/,300);await b.page.click('button[aria-label="Close lesson"]',{timeout:4000}).catch(()=>{});await b.settle(500);await b.page.click('[data-ct="gmap-back"]',{timeout:4000}).catch(()=>{});await b.settle(400);}
  }catch(e){err=String(e&&e.message||e).slice(0,240);}
  const want=FOES.map(([nm,s,,x])=>s+' '+nm+' '+x.length),got=r?r.rows.map(x=>x.king+' '+x.name+' '+x.n):[];
  L.say(got.join('|')===want.join('|')&&r.rows.every(x=>x.h>=44&&x.in&&!x.cut.length),'TC-DR17n '+T+'seven rows, five of them the lesson for the side that meets the opening, each name whole and on the screen: '+got.join('; ')+(r?' ('+r.rows.map(x=>x.h).join(', ')+' tall)':''),{err,got,cut:r&&r.rows.filter(x=>x.cut.length||!x.in)});
  L.say(!err&&cards.length===2&&JSON.stringify(cards.map(c=>c[1]))==='[[9,1,0,8],[7,5,0,2]]','TC-DR17n '+T+'a tap on such a row leads, over the page Your openings, to the lesson for his side, and its first card says the same: '+cards.map(c=>c[0]+' '+(c[1]||['no box']).join(' ')).join('; '),{err,cards});
  L.say(b.errs.length===0,'TC-DR17k '+T+'the other side\'s openings: zero app errors',b.errs.slice(0,3));await b.close();}

L.run(async()=>{nodeHalf();
  if(PARTS.includes('screen'))for(const geo of GEOS)await screenHalf(geo);else L.note('SCOPED: the screen half was left out (CT_G605_PARTS='+PARTS.join(',')+') - TC-DR17h to TC-DR17k did not run');
  if(PARTS.includes('foes'))for(const geo of GEOS)await foesHalf(geo);else L.note('SCOPED: the other side\'s openings on the screen were left out - TC-DR17n did not run');
},'605-from-your-games-names-an-opening-however-its-moves-came');
