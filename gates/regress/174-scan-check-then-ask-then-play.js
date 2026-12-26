// gates/regress/174-scan-check-then-ask-then-play.js - AFTER A SCAN: CHECK THE BOARD FIRST, THEN WHO MOVES AND WHICH SIDE,
// THEN PLAY OR ANALYZE (US-R171, TC-R244).
// batch 13, jobs/scan-check-the-board-first-then-who-moves-and-which-side-then-play-or-analyze-2026-11-18. Kunal's pick on
// questions/Q30, 11:24pm EST Tue 17 Nov 2026: "Accept as shown", built from FB-16 (the board the way the photo shows it,
// and "from a picture is not always possible to tell which side I am interested in playing so you should also ask that
// question ... just ask it after you set it up"), FB-17 (a Check the board screen first), FB-18 (the best three moves under
// the board) and FB-19 (Analyze, to move both sides).
//
// THE ENGINE BRANCH, STATED: the four screen launches pass ct_pool, so the app runs its pooled Stockfish and the best three
// moves come from the row's own Stockfish at three lines; the LAST launch passes engineFail:'all' (every Stockfish worker
// fails), where the row ranks with the app's own search - both branches of the row are driven and each says which it was.
//
// NO NETWORK AND NO REAL READING [RE-KEYED batch 18 SC5, jobs/the-phone-reads-a-photo-of-a-board-itself-2026-12-23]: the phone reads the picture itself now, and its
// reader is doubled (gates/drive/scan.js says how and what that leaves to the app) with three readings:
//   ITALIAN   the picture shows White at the bottom; Black is to move (after 1.e4 e5 2.Nf3 Nc6 3.Bc4)
//   CORNER    the camera was on BLACK's side and the pieces do not tell the reader so: the app asks which side is at the bottom of the picture, and the answer
//             is Black. White to move, and Ra8 is mate.
//   GIUOCO    the reader tells from the pieces that Black is at the bottom of the picture; White to move
// That a real picture is read is gate 580's.
//
// WHAT IS ASSERTED, per phone (kunal761, 320x568) and skin (classic, medieval), every line named '<geo> <skin> TC-R244x':
//   a  the scan opens Check the board, not the New Game sheet's 'Play this position'
//   b  its line reads 'Tap a square to fix it.'
//   c  the board is the position read, turned the way the PHOTO shows it (the painted bottom-left square)
//   d  a tap on a square changes it: the line asks what stands there, Empty square clears it, a piece puts one back; and a
//      board with a king missing cannot be accepted and says so
//   e  the next step asks who moves next and which side you are, the board is in the same place at the same size, and
//      NEITHER question is answered for him
//   f  Play and Analyze are their words, and neither starts a game until BOTH questions are answered
//   g  the game starts as answered: the position on the board is the checked one (the fix included), the side to move is
//      the one he said, and the computer moves first exactly when he said the other side moves next
//   h  the board keeps the photo's orientation whichever side he plays
//   i  three best moves sit under the board: three different legal moves of the position on the board, the first one the
//      mate where there is a mate in one, the row below the board and inside the screen, none cut
//   j  they update after each move: he plays the FIRST move shown, and after it (and the reply) all three are legal in the
//      NEW position, which the move just played is not
//   k  the Flip icon turns the board, and a move later it is still turned
//   m  in Analyze both sides are his to move: after his move nothing moves by itself, his move for the other side is
//      taken, and the board does not turn to the side to move
//   n  the board is the same size as the same game set up without a scan (the row costs it nothing) and does not move
//      between moves; the screen does not overflow
//   s  SIDEWAYS AND DESKTOP (batch 14, the job's remainder; CT_G174_SIDE_GEOS, default 761x375 his phone on its side,
//      568x320 the short corner, 1280x800 a desktop window; one skin): the board stands LEFT of one column holding the
//      title, the line, the pieces or the two questions and the buttons; the board takes at least 3/4 of the screen's
//      height (the stack left it at 160 of 375 and 520 of 800); nothing scrolls and nothing leaves the screen on either
//      side; the board does not move between the two steps; a square is fixed there; and Play starts the game
//   u  (node, once) the pure pieces: the FEN keeps the reading's own tail while nothing changed, drops castling the pieces
//      no longer allow, and the two refusals (a king in check with the other side to move; checkmate) say why
'use strict';
const L=require('../lib');
const S=require('../drive/scan');
const P=require('../drive/play');
const E=require('../engine-extract');
const ITALIAN='r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R';
const CORNER='6k1/5ppp/8/8/8/8/5PPP/R5K1',CORNER_TURNED='1K5R/PPP5/8/8/8/8/ppp5/1k6';
const GIUOCO='r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R';
const GEOS=(process.env.CT_G174_GEOS||'kunal761,se').split(',');
const SIDE_GEOS=(process.env.CT_G174_SIDE_GEOS||'761x375,568x320,1280x800').split(',').filter(Boolean);
const SKINS=[['classic',{},false],['medieval',{ct_skin:'2'},true]].filter(s=>!process.env.CT_G174_SKINS||process.env.CT_G174_SKINS.split(',').includes(s[0]));
const occOf=(g)=>{const o=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(g.board[r][c])o.push(E.rc2sq(r,c));return o.sort();};
const legalSans=(g)=>E.getLegal(g).map(m=>E.cleanSAN(E.toSAN(g,m,E.applyMove(g.board,m))));
const moveOf=(g,san)=>E.getLegal(g).find(m=>E.cleanSAN(E.toSAN(g,m,E.applyMove(g.board,m)))===E.cleanSAN(san))||null;
const applySans=(g,sans)=>{let cur=g;for(const s of sans){const m=moveOf(cur,s);if(!m)return null;cur=E.makeMove(cur,m);}return cur;};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
// wait for the row to answer for the position on the board: three (or every) legal moves of `g`, none of them a wait mark
// batch 13 (chess.jsx playFit, his q29; cb86e4dc): at 320x568 against the computer the move list is a SHEET behind the Moves button, closed
// until tapped, and the BEST row (the list's heading in a scanned game) closes with it - painted inside the closed sheet it floated over the
// board's ranks 3-2 and took their taps. So where the list is that sheet the row is read the way he reads it: Moves opens the sheet, the
// row is read, and Moves closes it again before any move is played (an open sheet covers the squares a move may need). r.sheet says so.
const sheetOf=(b)=>b.page.evaluate(()=>{const p=document.querySelector('[data-ct="moves-panel"]');return {sheet:!!p&&p.getAttribute('data-sheet')==='1',vis:p?getComputedStyle(p).visibility:null};});
async function bestFor(b,g,ms){const legal=new Set(legalSans(g));const want=Math.min(3,legal.size);let r=null;
  const sh=await sheetOf(b);const opened=sh.sheet&&sh.vis==='hidden';if(opened){await S.tapRow(b,'Moves',600);}
  try{for(let t=0;t<(ms||12000);t+=300){r=await S.best(b);if(r&&r.sans.length>=want&&r.sans.every(s=>legal.has(s)))break;await b.settle(300);}}
  finally{if(opened){await S.tapRow(b,'Moves',600);}}
  if(r)r.sheet=sh.sheet;return r;}
async function playSan(b,g,san){const m=moveOf(g,san);if(!m)return null;await b.move(E.rc2sq(m.fr,m.fc),E.rc2sq(m.tr,m.tc),500);return E.makeMove(g,m);}
const bd=async(b)=>{const x=await b.board();return x?{x:Math.round(x.x*10)/10,y:Math.round(x.y*10)/10,w:Math.round(x.w*10)/10,flip:x.flip}:null;};

function unit(){
  const T='TC-R244u ';
  const g0=E.scanGridOf('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 5 20');
  L.say(E.scanPlacement(g0)==='r3k2r/8/8/8/8/8/8/R3K2R',T+'a scanned board becomes a grid and back to the same placement',E.scanPlacement(g0));
  L.say(E.scanFenFor({fen0:'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 5 20',grid:g0,turn:'w'})==='r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 5 20',T+'with nothing changed and the same side to move the game starts from the reading\'s own FEN, castling and move counters kept');
  L.say(E.scanFenFor({fen0:'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 5 20',grid:g0,turn:'b'})==='r3k2r/8/8/8/8/8/8/R3K2R b KQkq - 0 1',T+'the side HE says moves next is the side to move, whatever the reading guessed',E.scanFenFor({fen0:'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 5 20',grid:g0,turn:'b'}));
  const g1=g0.map(r=>r.slice());g1[7][7]=null;
  L.say(E.scanFenFor({fen0:'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 5 20',grid:g1,turn:'w'})==='r3k2r/8/8/8/8/8/8/R3K3 w Qkq - 0 1',T+'a rook taken off h1 takes White\'s short castling with it',E.scanFenFor({fen0:'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 5 20',grid:g1,turn:'w'}));
  L.say(E.scanBoardProblem(g0)===null&&/exactly one king/.test(E.scanBoardProblem(E.scanGridOf('8/8/8/8/8/8/8/K7'))||'')&&/exactly one king/.test(E.scanBoardProblem(E.scanGridOf('k6K/8/8/8/8/8/8/K7'))||''),T+'a board without exactly one king a side is refused in words; a sound one is not');
  L.say(/pawn cannot stand/.test(E.scanBoardProblem(E.scanGridOf('k6P/8/8/8/8/8/8/K7'))||''),T+'a pawn on the last row is refused in words');
  L.say(E.scanTurnProblem(CORNER+' w - - 0 1')===null,T+'a playable position with the right side to move is not refused');
  L.say(/White cannot be next: Black's king is in check/.test(E.scanTurnProblem('R5k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1')||''),T+'the wrong side to move (the other king could be taken) is refused in words',E.scanTurnProblem('R5k1/5ppp/8/8/8/8/5PPP/6K1 w - - 0 1'));
  // the dead sheet code (batch 14): a scan never reaches the New Game sheet, so the sheet's scan-only source flag and its
  // scan sentence are gone from the source; read from this tree's chess.jsx (engine-extract's own read)
  const SRC=require('fs').readFileSync(require('path').join(__dirname,'..','..','chess.jsx'),'utf8');
  L.say(!/\bsetSetupSrc\b|setupSrc===/.test(SRC)&&SRC.indexOf("Scan or upload a board where it is still someone's turn")<0,T+'the New Game sheet carries no scan source and no scan sentence any more (dead since a scan opens Check the board)');
  L.say(/With Black to move it is checkmate/.test(E.scanTurnProblem('R5k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1')||''),T+'a position that is already checkmate is refused in words',E.scanTurnProblem('R5k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1'));
}

// the same position set up with NO scan row: the board's size in an ordinary game from a position, read on this bundle.
// Any game from a position will do: the one-device game the More sheet's rows never reach is out, so this is a plain
// game against the computer at move 0, whose board the scan game's must equal (TC-R244n).
async function plainBoard(b){await P.states['cpu-m0'](b);await b.settle(400);return bd(b);}

async function screens(geo,skin,sstore,pro){
  const T=geo+' '+skin+' TC-R244';
  const b=await L.launch({geo:L.geoKey(geo),name:'g174-'+skin+'-'+geo,pro:!!pro,store:{ct_pool:'3',...sstore}});await b.open();
  let stage='the plain game';
  try{
    const plain=await plainBoard(b);
    /* ── ITALIAN: White at the bottom of the picture, Black to move; he plays BLACK ─────────────────────────────── */
    stage='ITALIAN the scan';
    await S.scan(b,{fen:ITALIAN+' w KQkq - 0 1',orientation:'white-bottom'});
    let c=await S.check(b);const sheetText=await b.page.evaluate(()=>(document.body.innerText||'').replace(/\s+/g,' '));
    L.say(!!c&&c.step===1&&/^Check the board$/.test(c.title),T+'a ITALIAN: the scan opens a screen titled Check the board',c&&{title:c.title,step:c.step});
    L.say(!!c&&c.count===64&&!!c.board&&c.board.w>=Math.min(c.vw,300)-1&&c.board.x>=-0.5&&c.board.x+c.board.w<=c.vw+0.5,T+'a ITALIAN: with a board of 64 squares on it, inside the screen ('+(c&&c.board&&c.board.w)+' wide on a '+(c&&c.vw)+' screen)',c&&c.board);
    L.say(!!c&&c.line==='Tap a square to fix it.',T+'b ITALIAN: the line under the board reads "Tap a square to fix it."',c&&c.line);
    L.say(!!c&&c.placement===ITALIAN,T+'c ITALIAN: the board shows the position that was read',c&&c.placement);
    L.say(!!c&&c.bottomLeft==='a1',T+'c ITALIAN: turned the way the photo shows it - White at the bottom, a1 painted bottom-left',c&&c.bottomLeft);
    L.say(!!c&&c.bottom<=c.vh+0.5,T+'a ITALIAN: every button of the screen is on the screen (lowest '+(c&&c.bottom)+' of '+(c&&c.vh)+')',c&&{bottom:c.bottom,vh:c.vh});
    const pal0=await S.btn(b,'Empty square'),ok0=await S.btn(b,'The board is right');
    L.say(!!pal0&&pal0.dis===true,T+'d ITALIAN: the piece row is inert until a square is tapped',pal0);
    L.say(!!ok0&&ok0.dis===false&&ok0.words===''&&ok0.icons===1&&ok0.h>=44,T+'d ITALIAN: the accept button is an icon with no words, 44 tall ('+(ok0&&ok0.w)+'x'+(ok0&&ok0.h)+')',ok0);
    const cl0=await S.btn(b,'Close');
    L.say(!!cl0&&!!ok0&&cl0.words===''&&cl0.icons===1&&Math.abs(cl0.w-ok0.w)<=1&&Math.abs(cl0.h-ok0.h)<=1,T+'d ITALIAN: Close and the accept button are one row of two icons of one size ('+(cl0&&cl0.w)+'x'+(cl0&&cl0.h)+' and '+(ok0&&ok0.w)+'x'+(ok0&&ok0.h)+')',{cl0,ok0});
    stage='ITALIAN a tap on a square';
    await S.tapSquare(b,'a7');let c1=await S.check(b);
    L.say(!!c1&&c1.line==='Pick what stands on a7.',T+'d ITALIAN: a tapped square is asked about by name ("'+(c1&&c1.line)+'")',c1&&c1.line);
    await S.pick(b,'Empty square');let c2=await S.check(b);
    L.say(!!c2&&c2.squares.a7==='empty'&&c.squares.a7==='black pawn',T+'d ITALIAN: Empty square clears it (a7 was a '+c.squares.a7+', now '+(c2&&c2.squares.a7)+')',c2&&c2.squares.a7);
    L.say(!!c2&&c2.line==='Tap a square to fix it.'&&same(c2.board,c.board),T+'d ITALIAN: and the screen is back to its line with the board where it was',c2&&{line:c2.line,board:c2.board});
    await S.tapSquare(b,'h3');await S.pick(b,'white pawn');await S.tapSquare(b,'h2');await S.pick(b,'Empty square');
    let c3=await S.check(b);const FIXED='r1bqkbnr/1ppp1ppp/2n5/4p3/2B1P3/5N1P/PPPP1PP1/RNBQK2R';
    L.say(!!c3&&c3.placement===FIXED,T+'d ITALIAN: a piece is put on a square the same way (h2 to h3: '+(c3&&c3.placement)+')',c3&&c3.placement);
    await S.tapSquare(b,'e8');await S.pick(b,'Empty square');
    const c4=await S.check(b),ok4=await S.btn(b,'The board is right');
    L.say(!!c4&&/exactly one king/.test(c4.line||'')&&!!ok4&&ok4.dis===true,T+'d ITALIAN: with a king taken off the board cannot be accepted and the line says why ("'+(c4&&c4.line)+'")',{line:c4&&c4.line,ok4});
    L.say(!!c4&&!!c4.lineBox&&c4.lineBox.sh<=c4.lineBox.ch+1,T+'d ITALIAN: that line is not cut by its box ('+(c4&&c4.lineBox&&c4.lineBox.sh)+' in '+(c4&&c4.lineBox&&c4.lineBox.ch)+')',c4&&c4.lineBox);
    await S.tapSquare(b,'e8');await S.pick(b,'black king');
    stage='ITALIAN the questions';
    const nx=await S.next(b);c=await S.check(b);
    const qT=await S.answered(b,'turn'),qS=await S.answered(b,'side');
    L.say(nx==='ok'&&!!c&&c.step===2&&!!qT&&!!qS,T+'e ITALIAN: the next step asks "Who moves next?" and "Which side are you?"',{nx,step:c&&c.step,qT,qS});
    L.say(!!c&&same(c.board,c3.board)&&c.placement===FIXED&&c.bottomLeft==='a1',T+'e ITALIAN: the board is the same board in the same place at the same size ('+JSON.stringify(c&&c.board)+')',{now:c&&c.board,was:c3.board});
    L.say(!!qT&&!!qS&&qT.on.length===0&&qS.on.length===0,T+'e ITALIAN: neither question is answered for him',{qT,qS});
    let pb=await S.btn(b,'Play'),ab=await S.btn(b,'Analyze');
    L.say(!!pb&&!!ab&&pb.words==='Play'&&ab.words==='Analyze'&&pb.h>=44&&ab.h>=44,T+'f ITALIAN: Play and Analyze are their words, 44 tall',{pb,ab});
    L.say(!!pb&&!!ab&&pb.dis===true&&ab.dis===true,T+'f ITALIAN: with nothing answered neither starts a game',{pb:pb&&pb.dis,ab:ab&&ab.dis});
    await S.answer(b,'turn','Black');pb=await S.btn(b,'Play');ab=await S.btn(b,'Analyze');
    const early=await S.start(b,'Play');const still=await S.check(b);
    L.say(!!pb&&pb.dis===true&&!!ab&&ab.dis===true&&early==='disabled'&&!!still&&still.step===2,T+'f ITALIAN: with only who-moves answered Play still does not start a game - the side is asked, never assumed',{pb:pb&&pb.dis,ab:ab&&ab.dis,early,step:still&&still.step});
    await S.answer(b,'side','Black');pb=await S.btn(b,'Play');const qS2=await S.answered(b,'side'),qT2=await S.answered(b,'turn');
    L.say(!!pb&&pb.dis===false&&same(qS2&&qS2.on,['Black'])&&same(qT2&&qT2.on,['Black']),T+'f ITALIAN: with both answered (Black moves, he is Black) Play is live',{pb,qS2,qT2});
    stage='ITALIAN Play';
    const st=await S.start(b,'Play');await b.settle(2200);
    let g=E.fromFEN(FIXED+' b KQkq - 0 1');
    const gone=!(await S.check(b));let o=await S.occupied(b),pl=await S.played(b),B0=await bd(b);
    L.say(st==='ok'&&gone&&!!o,T+'g ITALIAN: Play starts a game and the check screen is gone',{st,gone});
    L.say(!!o&&same(o.sq,occOf(g)),T+'g ITALIAN: the board holds the checked position, the fix included (a7 empty, the pawn on h3)',o&&o.sq.join(' '));
    L.say(Array.isArray(pl)&&pl.length===0,T+'g ITALIAN: Black moves next and he is Black, so the computer has NOT moved first (2.2s in, moves played: '+JSON.stringify(pl)+')',pl);
    L.say(!!B0&&B0.flip===false,T+'h ITALIAN: he plays Black and the board still shows White at the bottom, as the photo does',B0);
    /* batch 13 (cb86e4dc): where the move list is the sheet behind Moves the BEST row is not painted until Moves is tapped - its own line */
    const sh0=await sheetOf(b),r0=await S.best(b);
    if(sh0.sheet)L.say(sh0.vis==='hidden'&&!!r0&&r0.vis==='hidden',T+'i ITALIAN: the move list is the sheet behind Moves here, and with it closed the BEST row is not painted ('+(r0&&r0.vis)+') - Moves opens it',{sh0,vis:r0&&r0.vis});
    else L.say(!!r0&&r0.vis==='visible',T+'i ITALIAN: the move list is in the column here, and the BEST row is painted without a tap ('+(r0&&r0.vis)+')',{sh0,vis:r0&&r0.vis});
    let r=await bestFor(b,g);
    L.say(!!r&&r.sans.length===3&&new Set(r.sans).size===3&&r.sans.every(s=>legalSans(g).includes(s)),T+'i ITALIAN: three different legal moves for Black sit in the best-moves row ('+(r&&r.slots.map(x=>x.text).join(' | '))+')',r&&r.slots);
    L.say(!!r&&r.head==='BEST'&&r.vis==='visible',T+'i ITALIAN: the row is headed BEST',r&&{head:r.head,vis:r.vis});
    if(r&&r.sheet)L.say(r.y>=-0.5&&r.y+r.h<=b.geo.h+0.5&&r.x>=-0.5&&r.right<=r.vw+0.5,T+'i ITALIAN: with Moves tapped it heads the sheet, inside the screen (row '+r.x+'..'+r.right+' at y '+r.y+')',{y:r.y,h:r.h,x:r.x,right:r.right});
    /* #555 B2x: SINCE abc6356e (the one board height for Play, his q18 pick; gate 344's f: 'Play - the moves box above the top bar') a tall
       phone draws the moves box, and with it this BEST row, in the room ABOVE the board, so at kunal761 the row sits at 52 over a board at
       226..601 and 'under the board' went red on a row that is where his pick puts it. What the line protects is unchanged: the row is clear of
       the board (wholly under it, or wholly above its top) and inside the screen. */
    else L.say(!!r&&!!B0&&(r.y>=B0.y+B0.w-0.5||r.y+r.h<=B0.y+0.5)&&r.x>=-0.5&&r.right<=r.vw+0.5&&r.y>=-0.5&&r.y+r.h<=b.geo.h+0.5,T+'i ITALIAN: it is clear of the board - under it, or in the room above it (row '+(r&&r.y)+'..'+(r&&Math.round((r.y+r.h)*10)/10)+', board '+(B0&&B0.y)+'..'+(B0&&(B0.y+B0.w))+') - and inside the screen',r&&{y:r.y,h:r.h,x:r.x,right:r.right});
    L.say(!!r&&r.slots.every(x=>!x.cut&&/^[+-]?\d+\.\d$|^-?M\d+$|^-?#$/.test(x.ev)),T+'i ITALIAN: each move carries a score and none is cut ('+(r&&r.slots.map(x=>x.ev+' in '+x.w).join(', '))+')',r&&r.slots);
    L.say(!!plain&&!!B0&&Math.abs(B0.w-plain.w)<0.6,T+'n ITALIAN: the board is the size of an ordinary game\'s on this phone ('+(B0&&B0.w)+' against '+(plain&&plain.w)+') - the row costs it nothing',{scan:B0,plain});
    stage='ITALIAN his move and the reply';
    const first=r&&r.sans[0];const g1=first?await playSan(b,g,first):null;
    let reply=null;for(let t=0;t<12000&&g1;t+=300){pl=await S.played(b);if(pl&&pl.length>=2){reply=pl[1];break;}await b.settle(300);}
    const g2=(g1&&reply)?applySans(g1,[reply]):null;
    L.say(!!g1&&!!pl&&E.cleanSAN(pl[0]||'')===first,T+'j ITALIAN: he plays the first move shown ('+first+') and it is taken as Black\'s move',pl);
    L.say(!!g2,T+'g ITALIAN: and the computer answers as White ('+reply+')',pl);
    const r2=g2?await bestFor(b,g2):null;
    L.say(!!r2&&!!g2&&r2.sans.length===3&&r2.sans.every(s=>legalSans(g2).includes(s)),T+'j ITALIAN: after the two moves the row shows three legal moves of the NEW position ('+(r2&&r2.sans.join(' '))+'; before: '+(r&&r.sans.join(' '))+')',r2&&r2.sans);
    L.say(!!g2&&!!first&&!legalSans(g2).includes(first),T+'j ITALIAN: DENOMINATOR the move he played ('+first+') is not legal any more, so a row left as it was could not pass the line above',first);
    const B1=await bd(b);const ov=await b.over();
    L.say(!!B1&&!!B0&&same(B1,B0),T+'n ITALIAN: the board did not move or change size across the moves',{B0,B1});
    L.say(!!ov&&ov.over<=0.5,T+'n ITALIAN: the screen does not overflow ('+(ov&&ov.over)+')',ov);
    stage='ITALIAN Flip';
    const fb=await S.rowBtn(b,'Flip');await S.tapRow(b,'Flip',500);const B2=await bd(b);
    L.say(!!fb&&!fb.dis&&fb.words===''&&!!B2&&B2.flip===true,T+'k ITALIAN: the Flip icon (no words) turns the board',{fb,B2});
    const r3=g2?await bestFor(b,g2):null;const second=r3&&r3.sans[0];const g3=second?await playSan(b,g2,second):null;await b.settle(600);const B3=await bd(b);
    L.say(!!g3&&!!B3&&B3.flip===true,T+'k ITALIAN: and after his next move ('+second+') it is still turned',B3);
    L.say(b.errs.length===0,T+' ITALIAN: zero app errors',b.errs.slice(0,3));

    /* ── CORNER: the camera on Black's side, and the pieces do not tell; Analyze ─────────────────────────────────── */
    stage='CORNER the scan';
    await S.scan(b,{fen:CORNER_TURNED+' w - - 0 1',ask:true,asym:true});   // as the picture shows it, read with White at the bottom
    const askTxt=await b.page.evaluate(()=>(document.body.innerText||'').replace(/\s+/g,' '));
    L.say(/Which side is at the bottom of the picture\?/.test(askTxt)&&!(await S.check(b)),T+'c CORNER: the pieces do not tell, so the app asks which side is at the bottom of the picture before it shows a board');
    await S.cameraSide(b,'Black');c=await S.check(b);
    L.say(!!c&&c.step===1&&c.placement===CORNER,T+'c CORNER: answered Black, Check the board shows the position with Black at the bottom of the picture',c&&c.placement);
    L.say(!!c&&c.bottomLeft==='h8',T+'c CORNER: turned the way the photo shows it - Black at the bottom, h8 painted bottom-left',c&&c.bottomLeft);
    stage='CORNER the questions';
    await S.next(b);await S.answer(b,'turn','Black');const cw=await S.check(b);
    L.say(!!cw&&/^With Black to move|Black cannot be next/.test(cw.line||'')===false,T+'e CORNER: Black to move is a playable answer here and is not refused',cw&&cw.line);
    await S.answer(b,'turn','White');await S.answer(b,'side','Black');
    const ab2=await S.btn(b,'Analyze');
    L.say(!!ab2&&ab2.dis===false,T+'f CORNER: with both answered (White moves, he is Black) Analyze is live',ab2);
    stage='CORNER Analyze';
    const st2=await S.start(b,'Analyze');await b.settle(1800);
    g=E.fromFEN(CORNER+' w - - 0 1');o=await S.occupied(b);pl=await S.played(b);const A0=await bd(b);
    L.say(st2==='ok'&&!(await S.check(b))&&!!o&&same(o.sq,occOf(g)),T+'g CORNER: Analyze puts the checked position on the board',o&&o.sq.join(' '));
    L.say(Array.isArray(pl)&&pl.length===0,T+'m CORNER: nothing has moved by itself (1.8s in, moves: '+JSON.stringify(pl)+')',pl);
    L.say(!!A0&&A0.flip===true,T+'h CORNER: White is to move and the board still shows Black at the bottom, as the photo does',A0);
    r=await bestFor(b,g);
    L.say(!!r&&r.sans.length===3&&new Set(r.sans).size===3,T+'i CORNER: three different legal moves for White sit in the row ('+(r&&r.slots.map(x=>x.text).join(' | '))+')',r&&r.slots);
    L.say(!!r&&r.sans[0]==='Ra8'&&/^M1$|^#$/.test(r.slots[0].ev),T+'i CORNER: Ra8 is mate here whatever any readout says, and it is the FIRST move shown, scored as mate ('+(r&&r.slots[0]&&r.slots[0].text)+')',r&&r.slots[0]);
    stage='CORNER both sides by hand';
    const ga=await playSan(b,g,'h3');await b.settle(1800);pl=await S.played(b);
    L.say(!!ga&&same((pl||[]).map(E.cleanSAN),['h3']),T+'m CORNER: he moves for White (h3) and 1.8s later Black has not moved by itself ('+JSON.stringify(pl)+')',pl);
    const A1=await bd(b);
    L.say(!!A1&&A1.flip===true&&same(A1,A0),T+'m CORNER: the board did not turn to the side to move, and did not move',{A0,A1});
    const ra=await bestFor(b,ga);
    L.say(!!ra&&ra.sans.length===3&&ra.sans.every(s=>legalSans(ga).includes(s)),T+'j CORNER: the row now shows three legal moves for Black ('+(ra&&ra.sans.join(' '))+')',ra&&ra.sans);
    const gb=await playSan(b,ga,'Kh8');await b.settle(900);pl=await S.played(b);
    L.say(!!gb&&same((pl||[]).map(E.cleanSAN),['h3','Kh8']),T+'m CORNER: and he moves for Black too (Kh8): both sides are his ('+JSON.stringify(pl)+')',pl);
    const rb=await bestFor(b,gb);
    L.say(!!rb&&rb.sans.length===3&&rb.sans.every(s=>legalSans(gb).includes(s))&&rb.sans[0]==='Ra8',T+'j CORNER: and the row is White\'s again, Ra8 (still mate) first ('+(rb&&rb.sans.join(' '))+')',rb&&rb.sans);
    L.say(b.errs.length===0,T+' CORNER: zero app errors',b.errs.slice(0,3));

    /* ── GIUOCO: the reader tells that Black is at the bottom; White moves next and he is BLACK ──────────────────── */
    stage='GIUOCO the scan';
    await S.scan(b,{fen:GIUOCO+' w KQkq - 0 1',orientation:'black-bottom'});
    c=await S.check(b);
    L.say(!!c&&c.step===1&&c.placement===GIUOCO&&c.bottomLeft==='h8',T+'c GIUOCO: the reading says the photo has Black at the bottom, and Check the board is turned that way (h8 bottom-left)',c&&{placement:c.placement,bl:c.bottomLeft});
    stage='GIUOCO Play';
    await S.next(b);await S.answer(b,'turn','White');await S.answer(b,'side','Black');
    const st3=await S.start(b,'Play');g=E.fromFEN(GIUOCO+' w KQkq - 0 1');
    let w1=null;for(let t=0;t<12000;t+=300){await b.settle(300);pl=await S.played(b);if(pl&&pl.length>=1){w1=pl[0];break;}}
    const gw=w1?applySans(g,[w1]):null;
    L.say(st3==='ok'&&!!gw,T+'g GIUOCO: White moves next and he is Black, so the computer moves first, a legal move for White ('+w1+')',pl);
    const G0=await bd(b);
    L.say(!!G0&&G0.flip===true,T+'h GIUOCO: the board shows Black at the bottom, as the photo does',G0);
    const rg=gw?await bestFor(b,gw):null;
    L.say(!!rg&&rg.sans.length===3&&rg.sans.every(s=>legalSans(gw).includes(s)),T+'i GIUOCO: the row shows three legal moves for Black after the computer\'s move ('+(rg&&rg.sans.join(' '))+')',rg&&rg.sans);
    L.say(b.errs.length===0,T+' GIUOCO: zero app errors',b.errs.slice(0,3));
  }catch(e){L.say(false,T+' HARNESS: the drive threw at "'+stage+'" (NOT an app result; every line after it is unrun)',String(e&&e.message||e).slice(0,220));}
  await b.close();
}

// SIDEWAYS AND DESKTOP: the same screen on a screen wider than it is tall (TC-R244s). Lines are named 'side<WxH> TC-R244s'.
const sideRead=(b)=>b.page.evaluate((DLG)=>{const d=document.querySelector(DLG);if(!d)return null;
  const grid=[...d.querySelectorAll('div')].find(x=>/repeat\(8,/.test(x.style.gridTemplateColumns||''));if(!grid)return null;const g=grid.getBoundingClientRect();
  // everything else on the screen that is painted: its text rows and its buttons (found by being in the dialog and not in the board)
  const els=[...d.querySelectorAll('button,[role="status"]')].filter(e=>!grid.contains(e)&&e.getBoundingClientRect().width>0);
  const rs=els.map(e=>e.getBoundingClientRect());const titleEl=[...d.querySelectorAll('div')].find(e=>!grid.contains(e)&&(typeof __ctLeaf==='function'?__ctLeaf(e):e.children.length===0)&&/^(Check the board|Who moves, and which side\?)$/.test((e.innerText||'').trim()));
  const t=titleEl?titleEl.getBoundingClientRect():null;
  return {vw:window.innerWidth,vh:window.innerHeight,sh:d.scrollHeight,ch:d.clientHeight,sw:d.scrollWidth,cw:d.clientWidth,
    board:{x:Math.round(g.left*10)/10,y:Math.round(g.top*10)/10,w:Math.round(g.width*10)/10,h:Math.round(g.height*10)/10,r:Math.round(g.right*10)/10,b:Math.round(g.bottom*10)/10},
    title:t?{x:Math.round(t.left),r:Math.round(t.right),y:Math.round(t.top),b:Math.round(t.bottom)}:null,
    restL:Math.round(Math.min(...rs.map(r=>r.left))*10)/10,restR:Math.round(Math.max(...rs.map(r=>r.right))*10)/10,restB:Math.round(Math.max(...rs.map(r=>r.bottom))*10)/10,restT:Math.round(Math.min(...rs.map(r=>r.top))*10)/10,n:els.length};},'[role="dialog"][aria-label="Check the board"],[role="dialog"][aria-label^="Who moves next"]');
async function sideways(geo){
  const [w,h]=geo.split('x').map(Number);const T='side'+geo+' TC-R244s';
  const b=await L.launch({geo:L.geoKey({w,h,safe:'',label:geo+' (sideways / desktop)'}),name:'g174-side-'+geo,store:{ct_pool:'3'}});await b.open();
  let stage='the scan';
  try{
    await S.scan(b,{fen:ITALIAN+' w KQkq - 0 1',orientation:'white-bottom'});
    const c=await S.check(b);const r1=await sideRead(b);
    L.say(!!c&&c.step===1&&c.count===64&&c.line==='Tap a square to fix it.'&&c.placement===ITALIAN,T+' PRECONDITION the scan opens Check the board with the board read and its line',c&&{step:c.step,line:c.line,count:c.count});
    L.say(!!r1&&!!r1.title&&r1.board.r<=r1.restL+0.5&&r1.board.r<=r1.title.x+0.5,T+' the board stands LEFT of the title, the line and the buttons (board right '+(r1&&r1.board.r)+', the rest from '+(r1&&r1.restL)+')',r1&&{board:r1.board,title:r1.title,restL:r1.restL});
    L.say(!!r1&&r1.board.h>=0.75*r1.vh,T+' the board takes at least three quarters of the screen\'s height ('+(r1&&r1.board.h)+' of '+(r1&&r1.vh)+')',r1&&r1.board);
    L.say(!!r1&&r1.sh<=r1.ch+1&&r1.sw<=r1.cw+1,T+' nothing scrolls ('+(r1&&(r1.sh+' in '+r1.ch+' tall, '+r1.sw+' in '+r1.cw+' wide'))+')',r1&&{sh:r1.sh,ch:r1.ch,sw:r1.sw,cw:r1.cw});
    L.say(!!r1&&r1.board.x>=-0.5&&r1.board.y>=-0.5&&r1.board.b<=r1.vh+0.5&&r1.restL>=-0.5&&r1.restR<=r1.vw+0.5&&r1.restB<=r1.vh+0.5&&r1.restT>=-0.5,T+' the board and every button are inside the screen (board '+(r1&&(r1.board.x+','+r1.board.y+' to '+r1.board.r+','+r1.board.b))+', buttons to '+(r1&&(r1.restR+','+r1.restB))+' on '+geo+')',r1);
    stage='a tap on a square';
    await S.tapSquare(b,'a7');await S.pick(b,'Empty square');const c2=await S.check(b);
    L.say(!!c2&&c2.squares.a7==='empty',T+' a square is fixed there the same way (a7 cleared)',c2&&c2.squares.a7);
    await S.tapSquare(b,'a7');await S.pick(b,'black pawn');
    stage='the questions';
    const nx=await S.next(b);const r2=await sideRead(b);const qT=await S.answered(b,'turn'),qS=await S.answered(b,'side');
    L.say(nx==='ok'&&!!qT&&!!qS&&!!r2&&!!r1&&JSON.stringify(r2.board)===JSON.stringify(r1.board),T+' the two questions come next beside the SAME board in the same place ('+JSON.stringify(r2&&r2.board)+')',{nx,now:r2&&r2.board,was:r1&&r1.board});
    L.say(!!r2&&r2.sh<=r2.ch+1&&r2.sw<=r2.cw+1&&r2.restR<=r2.vw+0.5&&r2.restB<=r2.vh+0.5,T+' and on that step too nothing scrolls and every button is on the screen',r2&&{sh:r2.sh,ch:r2.ch,restR:r2.restR,restB:r2.restB});
    const pb=await S.btn(b,'Play');
    L.say(!!pb&&pb.words==='Play'&&pb.h>=44&&pb.x+pb.w<=w+0.5&&pb.y+pb.h<=h+0.5,T+' Play is its word, 44 tall, on the screen',pb);
    await S.answer(b,'turn','White');await S.answer(b,'side','White');
    const st=await S.start(b,'Play');await b.settle(900);const after=await S.check(b);
    L.say(st==='ok'&&!after,T+' answered, Play starts the game and the screen closes',{st,open:!!after});
    L.say(b.errs.length===0,T+' zero app errors',b.errs.slice(0,3));
  }catch(e){L.say(false,T+' HARNESS: the drive threw at "'+stage+'" (NOT an app result; every line after it is unrun)',String(e&&e.message||e).slice(0,220));}
  await b.close();
}

// every Stockfish worker fails: the row ranks with the app's own search and says so
async function noEngine(geo){
  const T=geo+' no-engine TC-R244';
  const b=await L.launch({geo:L.geoKey(geo),name:'g174-noeng-'+geo,engineFail:'all',store:{ct_pool:'3'}});await b.open();
  try{
    const st=await S.through(b,{fen:CORNER+' w - - 0 1',turn:'w',side:'w',kind:'Analyze',settle:1500});
    const ef=await b.engineFail();
    L.say(st==='ok'&&!!ef&&ef.failed>0,T+'i PRECONDITION the game started and the harness failed '+(ef&&ef.failed)+' Stockfish worker(s), so this is the no-engine branch',{st,ef});
    const g=E.fromFEN(CORNER+' w - - 0 1');const r=await bestFor(b,g,20000);
    L.say(!!r&&r.sans.length===3&&new Set(r.sans).size===3&&r.sans.every(s=>legalSans(g).includes(s)),T+'i with no Stockfish the row still shows three different legal moves ('+(r&&r.slots.map(x=>x.text).join(' | '))+')',r&&r.slots);
    L.say(!!r&&r.sans[0]==='Ra8'&&r.slots[0].ev==='#',T+'i and the mate is first, marked # (the app\'s own search does not count the moves to mate)',r&&r.slots[0]);
    const ga=await playSan(b,g,'h3');const ra=ga?await bestFor(b,ga,20000):null;
    L.say(!!ra&&ra.sans.length===3&&ra.sans.every(s=>legalSans(ga).includes(s)),T+'j and it updates after a move: three legal moves for Black ('+(ra&&ra.sans.join(' '))+')',ra&&ra.sans);
    L.say(b.errs.length===0,T+' zero app errors',b.errs.slice(0,3));
  }catch(e){L.say(false,T+' HARNESS: the no-engine drive threw (NOT an app result)',String(e&&e.message||e).slice(0,220));}
  await b.close();
}

L.run(async()=>{
  console.log('     engine-extract read chess.jsx md5 '+E.SOURCE_MD5+' (the legal-move lists and the unit lines come from it)');
  if(!process.env.CT_G174_NO_UNIT)unit();
  for(const geo of GEOS)for(const [skin,sstore,pro] of SKINS)await screens(geo,skin,sstore,pro);
  if(!process.env.CT_G174_NO_NOENG)await noEngine(GEOS[0]);
  for(const geo of SIDE_GEOS)await sideways(geo);
  L.done();
});
// CONTROL-RECORD: 10fd11f8 2026-11-19 total=55 red=44 scope=trial:78a0892eb416 how=THE SUBJECT REMOVED: the tree before the change (9f308d12, built as a trial) - the scan lands on the New Game sheet, there is no Check the board screen, so lines a, b, c and the first two d lines are red at each of the four screen launches (8 each), the drive stops at its first tap on a square and says so (4 lines), and the no-engine launch has no game to read (8 lines); the 9 unit lines read this tree's chess.jsx, not the bundle, and stay green with the two engine-free pass lines. On trial 0595c2962e15 of this tree: 259 pass, 0 fail, 176s. The three pairs breaks are the controls of lines f, h and j (gates/pairs/jobs/scan-check-the-board-first-then-who-moves-and-which-side-then-play-or-analyze-2026-11-18.json).
// CONTROL-RECORD: 06bd1da2 2026-11-21 total=263 red=2 scope=trial:62116944acab how=batch 13, the playFit re-key (cb86e4dc's one line reverted, so the scanned game's BEST row is styled visible inside the closed Moves sheet at 320x568): the new 'with it closed the BEST row is not painted' line red at se for classic and medieval; the landing bundle 73249bd45e30 reads 263/0
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=297 red=12 scope=trial:47b48b510ddc how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/scan-check-the-board-first-then-who-moves-and-which-side-then-play-or-analyze-2026-11-18.json, run at base 3bd69f73; the real tree bundle 471f43bf6abe passed every checked line): break side-question-skipped, Play and Analyze go live as soon as who-moves is answered and the side is taken to be the side to move - the old behaviour his FB-16 note asks to end ('a picture cannot always tell which side I am interested in playing') - red: TC-R244f, TC-R244g
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=297 red=12 scope=trial:dc36bdc97cc2 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/scan-check-the-board-first-then-who-moves-and-which-side-then-play-or-analyze-2026-11-18.json, run at base 3bd69f73; the real tree bundle 471f43bf6abe passed every checked line): break board-flipped-to-side-chosen, the game's board is turned to the side he plays (Black at the bottom when he plays Black) instead of kept the way the photo shows it - red: TC-R244h, TC-R244k
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=297 red=17 scope=trial:53301048de57 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/scan-check-the-board-first-then-who-moves-and-which-side-then-play-or-analyze-2026-11-18.json, run at base 3bd69f73; the real tree bundle 471f43bf6abe passed every checked line): break best-moves-not-updated, the three best moves are asked once when the game starts and never again, so after a move the row still shows the first position's moves - red: TC-R244j, TC-R244k, TC-R244i
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=297 red=15 scope=trial:802291cd8cc1 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/scan-check-the-board-first-then-who-moves-and-which-side-then-play-or-analyze-2026-11-18.json, run at base 3bd69f73; the real tree bundle 471f43bf6abe passed every checked line): break sideways-stacked-again, the screen ignores the sideways layout and stacks title, board and column as on an upright phone - the board is 160px at 761x375 and 568x320 and the screen scrolls, the state the job's remainder names - red: TC-R244s
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=287 red=13 scope=trial:4bf55b52b610 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/scan-check-the-board-first-then-who-moves-and-which-side-then-play-or-analyze-2026-11-18.json, run at base 3bd69f73; the real tree bundle 471f43bf6abe passed every checked line): break sideways-column-under-the-board, the board is sized for the side-by-side layout but the column is laid out under it, so the buttons fall below the screen and it scrolls - red: TC-R244s
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=297 red=3 scope=trial:216db30b9931 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/scan-check-the-board-first-then-who-moves-and-which-side-then-play-or-analyze-2026-11-18.json, run at base 3bd69f73; the real tree bundle 471f43bf6abe passed every checked line): break sideways-board-sized-without-the-column, the board is sized to the screen's height alone, forgetting the column beside it, so on a short sideways screen board and column together are wider than the screen and run off its edges - red: TC-R244s
// CONTROL-RECORD: 513e768f 2026-12-11 total=297 red=4 scope=trial:f3737fa099f5 how=#555 B2x, the BEST row (scan-best, inline) pushed 300px down over the board (position relative, top 300) - the re-keyed TC-R244i 'clear of the board' line red at kunal761 in both skins (row 352..375 over the board 226..601), and the sheet line at 320x568 in both skins (the row 300px past the screen's foot); the #555 bundle c8766586b794 297/0
// CONTROL-RECORD: 0b642105 2026-12-25 total=74 red=3 scope=env:CT_G174_GEOS=kunal761,CT_G174_SKINS=classic,CT_G174_SIDE_GEOS=761x375,CT_G174_NO_NOENG=1,CT_G174_NO_UNIT=1,trial:1f2760155ee3 how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/scan-check-the-board-first-then-who-moves-and-which-side-then-play-or-analyze-2026-11-18.json, break side-question-skipped: Play and Analyze go live as soon as who-moves is answered and the side is taken to be the side to move - the old behaviour his FB-16 note asks to end ('a picture cannot always tell which side I am interested in playing') - red: TC-R244f, TC-R244g; each of them passes on the code as it stands (297 of 297 in the checks' own run, 557-subset-all.log)
