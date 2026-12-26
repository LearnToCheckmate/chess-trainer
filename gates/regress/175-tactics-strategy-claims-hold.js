'use strict';
// gates/regress/175-tactics-strategy-claims-hold.js - WHAT TACTICS AND STRATEGY SAY IS TRUE OF THE BOARD THEY SHOW. US-R172 / TC-R246a..d.
//
// WHY [batch 13, jobs/tactics-strategy-wrong-chess-and-messages-2026-11-12; the independent checker's GAP of 15 Nov 2026]: gate 129 asks
// the engine whether the stored moves are good, and nothing asked whether the WORDS are true. The checker found: (1) 213 of the 238 legal
// wrong moves of the 13 Tactics cards, and every tap that is no legal move, read the one fixed line "Not the key move. Try again.";
// (2) "Put rooks on open files" promised an invasion that lost to a back-rank mate; (3) "The bishop pair" showed two bishops on squares of
// ONE colour under "cover squares of both colors"; (4) "Rooks love the 7th rank" said the king was pinned to a back rank it could leave.
// Reading every card for this build found four more: the Fork hint put f6 "next to" a queen on d7; "Double check" asked for a double
// check and marked the other double check (Nd6+) wrong without saying why; "Discovered check" likewise for seven of its eight knight
// moves; and "Discovered attack" called a queen lost for nothing "a queen for a knight".
// WHAT IT READS: the bundle under test (CT_APP) in real Chromium at 375x761 with his insets and at 320x568. The card rows are read out of
// the bundle (as gate 129 does), every sentence it judges is read off the SCREEN and compared with the row, and the board is read off the
// screen square by square against the row's FEN. The rules are the app's own (gates/engine-extract.js: getLegal, makeMove, getStatus,
// toSAN); who attacks what is computed HERE (attackers(), below), so a claim about an attack is not the app agreeing with itself.
// WHAT IT ASSERTS, per geometry:
//  TC-R246a  every legal wrong move of every Tactics card is PLAYED, and the line it shows is never the bare fixed line; a line that names
//            a mate is a mate, a line that names a piece hung names a legal capture of that piece on that square; every other line is
//            "Not <the move>. <the card's own line>"; a tap that is no legal move says so with the same line; the line is wholly inside
//            its box (not cut); and after all of that the key move still solves the card and shows its explanation - on a card whose gain comes a move later (TS6),
//            the key move and then its follow-up, Black's reply played by the app between them. DENOMINATOR: the rows carry every follow-up the bundle's text has.
//  TC-R246b  each Tactics sentence that makes a chess claim (idea, hint, explanation, the card's wrong-try line) is checked against the
//            position: ONE predicate per claim, the sentence pinned by its own words, and "one move does X" counted over every legal move.
//  TC-R246c  each of the 18 Strategy cards' look line and text is checked against its position the same way.
//  TC-R246d  the screen shows the row's words and the row's board (occupancy of all 64 squares, and one picture per piece kind).
//  TC-R262   [batch 13, q23 "Longer, friendlier wrong try lines"] each card's line is the longer one (80+ characters, pinned by its words in
//            TC-R246b); while it shows the board, the card box and the button row do not move and the page does not scroll; on his phone it
//            is drawn at the box's own size - and since #553 (his Q68 pick) so it is on every phone: it read "on a short phone it may step down
//            to fit, never below 11.5px", and that pin is now "never shrunk" at every size.
//  TC-R298   [#553, Q68 "A more button"; RE-KEYED batch 18 LY26, his 'Yes, as drawn' on picture H, 19 Dec 2026] the line opens in the white bubble
//            over the card (it was in the card box, cut at whole lines with a more chip on a short phone): the WHOLE line is there, drawn whole or
//            scrolling to its last word, over no square of the board; on his phone none scrolls, at 320x568 some do (the denominator).
//  TC-R299   [#553] while a wrong-try line shows, the card box does not fade and no line of it is drawn part in, part out (no faded sliver).
//            [batch 18, B14, 24 Dec 2026] AND ON THE FRESH CARD, AND ON EVERY STRATEGY CARD, at every size: the reading stood inside the wrong-try reading, so the state he sees first
//            was never asked, and at 320x520 (the card box 56 tall, its switch 28 and 4, 8 of padding each way) the one line of the task was drawn with its foot cut by the box.
//            One line more at each size: THE BOARD STANDS WHERE IT STOOD AND AS BIG, the card box too, and inside it the switch and the first line are where they were wherever the box
//            always held a line - so the room for the line at 320x520 comes out of the box's own padding, and no other phone is touched. The numbers were read on the tree before.
//            [batch 18 WB6, B5, 24 Dec 2026] THE SHORT BOX IS READ AT 320x548 NOW, not at 320x520: there, where the board was 296 of the 320, Previous, the count and Next stand in the top row as Puzzles has
//            them, so the board is the screen's width and the box is 82 tall. At 320x548 those rows still fit under the board and the box is 60 tall, short by the same sum.
//  TC-R246e  sideways at 568x320 (one launch, its own line prefix): the card's line on a wrong try moves neither the board nor the buttons.
//  TC-R246f  [batch 14, the job's remainder "put tacWrongLine into the engine extractor"] the SHIPPED tacWrongLine, run in node through
//            gates/engine-extract.js, over every legal wrong move of every card (no browser, so no move is skipped): never empty and never
//            the bare fixed line; where a reply MATES (found here by playing every reply, not by asking wrongWhy) the line says so; every
//            other line is a true "hangs/drops" line or "Not <move>. <the card's line>"; and a tap that is no legal move reads
//            "Not legal. <the card's line>". The board reason comes FIRST: a line that gives the card's sentence where a reply mates is red.
//  TC-R246g  the line on screen for each wrong move played, and for the tap that is no legal move, is exactly what that shipped function
//            returns for the same card, board and squares - so the screen cannot drift from the function the node check judged.
// KNOW ITS LIMIT: a claim is checked where the board or a short forced line settles it. "A small but lasting edge" and "the invasion
// works" are engine questions and live in gate 129 (TC-R205d, e). General advice with no position claim ("avoid overextending") is not
// judged. Sideways is read for what moves (TC-R246e), not move by move; the desktop layout draws the same string in the same slot.
// CONTROLS (each a trial bundle). The first five were taken before TC-R246e was added, when the gate had 571 lines; with it the real tree,
// trial fdfae5b382ad, reads 575 pass 0 fail.
// CONTROL-RECORD: 01a124ac 2026-11-19 total=571 red=113 scope=trial:53b6466fd06e how=THE SUBJECT REMOVED: the tree before the change (a70b9c65, built as a trial) - at each size the bare fixed line on all 13 cards (TC-R246a, 13 lines) and their no-legal-move taps, the wrong-try sentence absent from all 13 (TC-R246b), the four sentences since reworded (Fork hint, Discovered check idea, Double check idea, Discovered attack explanation), the open-file invasion (Rc7 allows mate), the bishops on one colour, and the two 7th-rank sentences
// CONTROL-RECORD: 01a124ac 2026-11-19 total=571 red=60 scope=trial:ee9d298a4c9e how=batch 13 pair break fixed-line-back (gates/pairs/breaks/tactics-wrong-try-fixed-line-back.diff): tacWrongLine returns nothing where wrongWhy has no reason - 30 TC-R246a lines red at each size (the bare line on every card, the tap that is no legal move, and no line to measure where every move was bare)
// CONTROL-RECORD: 01a124ac 2026-11-19 total=571 red=2 scope=trial:49d8234e5779 how=batch 13 pair break open-file-no-luft (gates/pairs/breaks/strategy-open-file-no-luft.diff): the open-file card back on the board without h3 - the one TC-R246c line 'Owning it lets a rook invade deep into the enemy camp' red at each size
// CONTROL-RECORD: 01a124ac 2026-11-19 total=571 red=26 scope=trial:bd06f038e570 how=batch 13 pair break line-cut-on-a-short-phone (gates/pairs/breaks/tactics-wrong-try-line-cut-on-a-short-phone.diff): the line is not scrolled to the top of its box - 26 TC-R246a lines red at 320x568 only (41px of line in a 64px box under the card's name), none at 375x761
// CONTROL-RECORD: 01a124ac 2026-11-19 total=571 red=6 scope=trial:d45998d53c19 how=batch 13 control, not in the pair: the Deflection board given luft (h6) under unchanged words - its hint, explanation and wrong-try sentence red at each size (the rook is not forced to take and Rxe8 is no mate); a board changed under its words is seen by the claim, not by the wording
// CONTROL-RECORD: 01a124ac 2026-11-19 total=575 red=1 scope=trial:4cebd0a0fbdb how=batch 13, TC-R246e: the tree one commit before the sideways slot was given a fixed height (01a124ac's chess.jsx) - 'the board and the Hint and Show answer buttons stay exactly where they were' red at 568x320 (the buttons 16px lower while a three-line wrong-try line shows, on Fork, Pin, Discovered check and more); every other line green
// CONTROL-RECORD: 85f035e1 2026-11-21 total=665 red=26 scope=trial:c52209d64e8f how=batch 13 q23: the wrong-try line no longer shrinks to fit - at 320x568 every card's line runs 61px in a 64px box (TC-R246a, 26 lines: each card's wrong moves and its no-legal-move tap); none at 375x761
// CONTROL-RECORD: 85f035e1 2026-11-21 total=665 red=26 scope=trial:280f1b85b909 how=batch 13 q23: the card box grows while the line shows instead of keeping its place - TC-R262 'the board, the card box and the button row stay exactly where they were' red on all 13 cards at each size
// CONTROL-RECORD: 85f035e1 2026-11-21 total=665 red=13 scope=trial:7fdfc54c43ff how=batch 13 q23: the line drawn at 13px on every phone - TC-R262 'on his phone ... never shrunk' red on all 13 cards at 375x761
// (not control records) batch 13, 2026-11-21: real #552 73249bd45e30 669 pass 0 fail (with sideways); floor10 trial d0f2c0033fb9 665/0 - every line fits at 11.5px, so the 10px floor is never reached and THE 11.5px FLOOR CHECK IS NOT SHOWN ABLE TO FAIL. At 320x568 every card's line is drawn at that floor (box 64px, 46px of room, three lines take 61px at 14px and 45px at 11.5px).
// (not control records) batch 14, 2026-11-23, TC-R246f/g added: real trial 211427dcda6f 823 pass 0 fail without sideways (both sizes). Break screen-line-not-the-function (da687d6fbcca, kunal761 only): 9 TC-R246g lines red, every TC-R246a line green. Break wrong-line-skips-the-board-reason (c4df435af120, kunal761 only): 2 TC-R246f lines red on Discovered attack (Kh1 allows mate), every TC-R246a line green - the hangs lines it also loses read as the card's line and are not seen, because whether a piece is left en prise is wrongWhy's reading and this gate does not recompute it.
// CONTROL-RECORD: bc7f285c 2026-11-24 total=1377 red=78 scope=trial:156227cc32c8 how=#553 Q68, THE SUBJECT REMOVED: the tree before the more chip (bc7f285c, the 11.5px shrink and the faded idea under the line), no sideways - at 320x568 TC-R262 never-shrunk (13, every card at 11.5px), TC-R298 on every wrong move and on the no-legal tap (26: no chip where the line does not fit at full size), TC-R299 (13: the box fades and the idea shows part in); at 375x667 TC-R299 (13) and the no-legal-tap TC-R298 line that carries the sliver check (13); none at 375x761
// CONTROL-RECORD: e9a779ac 2026-11-24 total=507 red=13 scope=geo:se how=#553 his pick B on card 80, THE SUBJECT REMOVED: the trial 1dbb02504e31, the tree before (the chip's 68px kept on every line of a cut wrong-try line) - exactly the 13 TC-R412 lines red (each line above the last breaks narrower than at full width), nothing else; on the trial e57f5bf409c9 1420/0 at kunal761, se, 375x667 and sideways
// CONTROL-RECORD: 1df71a01 2026-12-08 total=507 red=13 scope=env:CT_G175_GEOS=w320h520 how=#555 B2: THE SUBJECT REMOVED at the new geometry - trial f822fb1d663c, ba9c9e66's chess.jsx with the chip's 68px kept down every line of a cut wrong-try line (the tree before his pick B on card 80) - exactly the 13 TC-R412 lines red at 320x520; the real tree (trial ae5c10b7f4db) 507/0 there
// CONTROL-RECORD: cb5733a1 2026-12-11 total=1870 red=124 scope=trial:350ef0185a0a how=#555 B2x, the top row's count off by one (0db9e4e3's job 3 (b), his q4: 'Motif N of 13' / 'Idea N of 18' in the top row; mutant _tn.n=((mi+1)%13)+1 and ((si+1)%18)+1, the rest of the tree c8766586b794's) - exactly the TC-R246d name-place lines red, 13 Tactics and 18 Strategy at each upright size (kunal761, se, w375h667, w320h520), sideways w568h320 green (its header is as before); the #555 bundle c8766586b794 1870/0
// CONTROL-RECORD: 2e9b4581 2026-12-11 total=451 red=31 scope=env:CT_G175_GEOS=se,CT_G175_NO_SIDEWAYS=1,trial:c8766586b794 how=#555 B2x, THE SUBJECT REMOVED: the #555 suite bundle, before the top row's count dropped its word at 360 wide or less - exactly the TC-R246d name-place lines red at 320x568 (13 Tactics 'Motif N of 13' and 18 Strategy 'Idea N of 18' where 'N of M' is pinned), every other line green; the fixed tree (trial 322a4fb97ac6) 1870/0 at the default geometries
// CONTROL-RECORD: 0b642105 2026-12-26 total=766 red=8 scope=env:CT_G175_LOOK_ONLY=1,CT_G175_NO_SIDEWAYS=1,trial:ccd36c270d6c how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--175.json, break every-card-gives-up-its-padding: the mend is not kept to the short box: every phone's card loses its padding and its words stand at its edge - red: TC-R299; each of them passes on the code as it stands (2449 of 2449 in the checks' own run, 557-subset-all.log)
// SELECTOR-OPENED: tactics-name reading=fallback B6 batch 17: the card's name is read through this hook or, without it, the header's first child, and TC-R246d compares it to the row's name
// SELECTOR-OPENED: tactics-level reading=presence B6 batch 17: TC-R246d compares the level chip's words read through this hook to the row's level
// SELECTOR-OPENED: tactics-count-txt reading=presence B6 batch 17: on the Motif cards TC-R246d needs Motif N of 13 read through this hook (without it the chip must read 'level · N/13' and does not); the Strategy line's cnt==null pass sits behind that presence
// (not control records) #553 Q68, 2026-11-24: real trial 15af6f17e979 1407 pass 0 fail at kunal761, 320x568, 375x667 and sideways. At 320x568 every card line is 14px, cut by itself at 2 lines (40.6px in 46px of room) with the more chip; at 375x667 every line fits whole (no chip) and the idea is not drawn under it; at 375x761 nothing changes (no chip, the idea shown, no fade).
const L=require('../lib');
const E=require('../engine-extract');
const D=require('../drive/lesson');
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const APP=process.env.CT_APP||path.join(__dirname,'..','..','app.js');
const src=fs.readFileSync(APP,'utf8');
console.log('     bundle: '+APP+'  md5 '+crypto.createHash('md5').update(src).digest('hex').slice(0,12)+'   rules: chess.jsx md5 '+E.SOURCE_MD5);
const GEOS=(process.env.CT_G175_GEOS||'kunal761,se,w375h667,w320h548,w320h520').split(',');   // w320h520 is read again [#557 B36, 24 Dec 2026]: with WB6 the size gave way to 320x548 and no test read the Tactics card at 320x520, where Previous, the count and Next stand in the top row
// CT_G175_LOOK_ONLY=1: the cards as they open and no wrong move played - TC-R299's fresh cards, the names, the boards and the claims (a subset, never the whole gate; the proof of the short card uses it)
const LOOK=process.env.CT_G175_LOOK_ONLY==='1';
// THE CARD AND THE BOARD AS THEY STOOD [batch 18, B14, 24 Dec 2026], read on the tree before (b18-int 57d37e2f, bundle 5c1513c518b7) and the same on the mended one (1bca3171d194): the board and the card box
// [left, top, right, bottom]; and where the switch and the first line of the words stand from the box's top. At 320x548 the last pair is the mend itself (WB6: it was read at 320x520, 9 and 43 before the mend, the line's foot cut at 55; the two trees agree at 320x548 by the page's own sums: 548 less 60, less the board and its rows).
const CARD={kunal761:{board:[0,226,375,601],box:[4,52,371,220],at:[9,43]},se:{board:[0,138,320,458],box:[4,52,316,132],at:[9,43]},w375h667:{board:[0,182,375,557],box:[4,52,371,176],at:[9,43]},w320h548:{board:[0,118,320,438],box:[4,52,316,112],at:[4,37]},w320h520:{board:[0,140,320,460],box:[4,52,316,134],at:[5,39]/* WB6's mend moves both 4 up here too, so the line's foot is whole: it was 9 and 43, and cut */}};
const cardAsWas=(geo,g,nm,s)=>{const C=CARD[geo];if(!C){L.note(g+'TC-R299 '+nm+': no numbers are written for this size, so where the board and the card stand is not asked');return;}
  const ltrb=(t)=>{const a=String(t||'').split(',').map(Number);return a.length===4&&a.every(isFinite)?[a[0],a[1],a[0]+a[2],a[1]+a[3]]:null;};const near=(p,q)=>!!p&&!!q&&p.length===q.length&&p.every((v,i)=>v!=null&&Math.abs(v-q[i])<=0.6);const bd=ltrb(s.boardAt),bx=ltrb(s.boxAt);
  L.say(near(bd,C.board)&&near(bx,C.box)&&near(s.inBox,C.at),g+'TC-R299 '+nm+': the board ('+bd+') and the card box ('+bx+') stand where they stood and as big ('+C.board+' and '+C.box+'), and in the box the switch and the first line are '+(s.inBox||[]).join(' and ')+' under its top (want '+C.at.join(' and ')+')',{board:s.boardAt,box:s.boxAt,at:s.inBox});};
/* #555 B2 (jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04): the Tactics page draws no tab bar now, so at 320x568 the card box
   gained the bar's 56 and every card's wrong-try line fits - TC-R412 and TC-R298's DENOMINATOR, which need a CUT line, read 0 cut lines there
   on every card. They move to 320x520, the shortest named 320-wide phone, where the box is short again; the rest of 320x568 still runs. */
const CUT=[320,568];   /* RE-KEYED batch 18 LY24's short-phone part (his Desk 230 A: Tactics' count row is under the buttons under 700 tall and the card box gives the room): at 320x520 the box now shows ONE line of a cut wrong-try line (the more chip under it), so pick B's 'the lines above the last run the full width' has no line above the last to read there (13 red on trial cb5f93e73622: shown 1); at 320x568 the box is 50 shorter than it was and the lines are cut at two or more again, so the denominator moves back. Was [320,520] (#555 B2) */   // #553 Q68: 375x667 too, the second short phone his pick names
const BARE='Not the key move. Try again.';

// ── the rows, out of the bundle ─────────────────────────────────────────────────────────────────────────────────────────────────────
/* A ROW IS READ WITH THE OBJECTS IN IT [batch 18, B14, 24 Dec 2026; the red of 23 Dec on c3d44714, ten lines]. The reader took `name:"text"` pairs and stopped at the first value that is no text,
   so since TS6 (jobs/tactics-plays-the-win-out-2026-12-23) it stopped at `reply:{` and no row ever had a `then`: the line that finishes a card by its follow-up (TS6's re-key, below) was never
   reached, the seven two-move cards were 'finished' by their first move, and their answer, which now comes after the follow-up, read null. It reads `name:{...}` too, to any depth, and
   TC-R246a's DENOMINATOR counts the follow-ups it read against the bundle's own text. */
function rowsAt(re){const out=[];let m;const R=new RegExp(re,'g');
  const obj=(i)=>{const o={};   /* i: just past an opening brace; returns the object and the place of its closing brace */
    for(;;){const k=/^([A-Za-z_$][\w$]*):(["{])/.exec(src.slice(i,i+40));if(!k)break;i+=k[0].length;
      if(k[2]==='{'){const r=obj(i);o[k[1]]=r.o;i=r.i;if(src[i]!=='}')break;i++;}
      else{let j=i;while(src[j]!=='"'){if(src[j]==='\\')j++;j++;}
        try{o[k[1]]=JSON.parse('"'+src.slice(i,j)+'"');}catch(e){o[k[1]]=src.slice(i,j);}i=j+1;}
      if(src[i]===',')i++;else break;}
    return {o,i};};
  while((m=R.exec(src)))out.push(obj(m.index+1).o);
  return out;}
const TAC=rowsAt('\\{motif:"[^"]+",level:"[^"]+",fen:"');
const STR=rowsAt('\\{title:"[^"]+",fen:"[^"]+",text:"');

// ── the board, and who attacks what (computed here, not by the app) ─────────────────────────────────────────────────────────────────
const FILES='abcdefgh';
const rc=s=>[8-(+s[1]),FILES.indexOf(s[0])];
const sqn=(r,c)=>FILES[c]+(8-r);
const inB=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
const at=(bd,s)=>{const [r,c]=rc(s);return bd[r][c];};
const VAL={p:1,n:3,b:3,r:5,q:9,k:0};
function attackers(bd,r,c,by){const out=[];
  for(const [dr,dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]){const R=r+dr,C=c+dc;if(inB(R,C)&&bd[R][C]&&bd[R][C].c===by&&bd[R][C].t==='n')out.push({r:R,c:C,t:'n'});}
  for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const R=r+dr,C=c+dc;if(inB(R,C)&&bd[R][C]&&bd[R][C].c===by&&bd[R][C].t==='k')out.push({r:R,c:C,t:'k'});}
  const pr=by==='w'?r+1:r-1;for(const C of [c-1,c+1])if(inB(pr,C)&&bd[pr][C]&&bd[pr][C].c===by&&bd[pr][C].t==='p')out.push({r:pr,c:C,t:'p'});
  for(const [dr,dc] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]]){let R=r+dr,C=c+dc;while(inB(R,C)&&!bd[R][C]){R+=dr;C+=dc;}
    if(inB(R,C)&&bd[R][C].c===by){const t=bd[R][C].t;if(t==='q'||(t==='r'&&(!dr||!dc))||(t==='b'&&dr&&dc))out.push({r:R,c:C,t});}}
  return out;}
const find=(bd,t,c)=>{const o=[];for(let r=0;r<8;r++)for(let k=0;k<8;k++)if(bd[r][k]&&bd[r][k].t===t&&bd[r][k].c===c)o.push([r,k]);return o;};
const opp=c=>c==='w'?'b':'w';
const legal=p=>E.getLegal(p);
const mk=(p,m)=>E.makeMove(p,m);
const san=(p,m)=>E.toSAN(p,m,E.applyMove(p.board,m));
const st=p=>E.getStatus(p);
const isMate=p=>st(p)==='checkmate';
const inCheck=p=>st(p)==='check'||st(p)==='checkmate';
const checkers=p=>{const k=find(p.board,'k',p.turn)[0];return attackers(p.board,k[0],k[1],opp(p.turn));};
const mover=(p,m)=>p.board[m.fr][m.fc];
const target=(p,m)=>p.board[m.tr][m.tc];
const to=m=>sqn(m.tr,m.tc), from=m=>sqn(m.fr,m.fc);
// RE-KEYED batch 18 PZ19 (the app audit's A8-14): a reply spelt as the move it answers is said by its piece now - "Nxe5 hangs the knight: the knight on c6 takes back" - and read back here
// into its notation by this gate's own legal moves, so every check below stands as it is. a the board after the wrong move m. A line that still spells the two the same is given back
// marked, so it fits none of the known forms.
const paren=(T,a,m)=>{const x=/^(\S+) (allows mate|hangs the \w+): the (\w+) on ([a-h][1-8]) takes back\. Try again\.$/.exec(T||'');const N={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
  if(!x){const y=/^(\S+) .*\((\S+)\)\. Try again\.$/.exec(T||'');return y&&y[1].replace(/[+#]+$/,'')===y[2].replace(/[+#]+$/,'')?T+' [the reply is spelt as the move]':T;}
  const r=legal(a).find(z=>from(z)===x[4]&&to(z)===to(m)&&N[mover(a,z).t]===x[3]);return r?(x[1]+' '+x[2]+' ('+san(a,r)+'). Try again.'):T;};
// RE-KEYED batch 18 PZ22 (the second app audit's B3-03: what the move took, and what takes back, are counted): "Qf7 hangs the queen (Rxf7)" is "Qf7 gives up the queen for a rook (Rxf7)", and an even
// swap "only trades rooks". True here when the reply is legal, takes the piece named on the square just moved to, and what is named is all that comes back: the man the move took and, where it can be
// taken in its turn, the one that takes; an even swap, when the two pieces named are the two taken, alike in worth, and they can take back.
const swapped=(T,S,p,a,m)=>{const N={pawn:'p',knight:'n',bishop:'b',rook:'r',queen:'q'},took=target(p,m);let x;
  if((x=/^(\S+) gives up the (\w+) for (an? \w+(?: and an? \w+)?) \((\S+)\)\. Try again\.$/.exec(T))){const r=legal(a).find(y=>san(a,y).replace(/[+#]$/,'')===x[4].replace(/[+#]$/,''));if(x[1]!==S||!r||to(r)!==to(m)||target(a,r).t!==N[x[2]])return false;
    const back=legal(mk(a,r)).some(y=>to(y)===to(r)),got=[...(took?[took.t]:[]),...(back?[mover(a,r).t]:[])],w=got.reduce((n,t)=>n+VAL[t],0);return x[3].split(' and ').map(y=>N[y.replace(/^an? /,'')]).sort().join('')===got.sort().join('')&&w<VAL[N[x[2]]];}
  if((x=/^(\S+) only trades (?:(\w+)s|the (\w+) for an? (\w+))\. Try again\.$/.exec(T)))return x[1]===S&&!!took&&mover(p,m).t===N[x[2]||x[3]]&&took.t===N[x[2]||x[4]]&&VAL[took.t]===VAL[mover(p,m).t]&&legal(a).some(y=>to(y)===to(m));
  return false;};
const movesOf=(p,t)=>legal(p).filter(m=>mover(p,m).t===t);
const hits=(p2,m,s)=>{const [r,c]=rc(s);return attackers(p2.board,r,c,opp(p2.turn)).some(a=>a.r===m.tr&&a.c===m.tc);};   // after m, does the moved piece attack s
const sans=(p,ms)=>ms.map(m=>san(p,m));
const only=(p,ms,key)=>ms.length===1&&ms[0].fr===key.fr&&ms[0].fc===key.fc&&ms[0].tr===key.tr&&ms[0].tc===key.tc;
const material=(bd,c)=>{let s=0;for(let r=0;r<8;r++)for(let k=0;k<8;k++)if(bd[r][k]&&bd[r][k].c===c)s+=VAL[bd[r][k].t];return s;};
const pawns=(bd,c)=>find(bd,'p',c).map(([r,k])=>sqn(r,k));
const light=s=>{const [r,c]=rc(s);return (r+c)%2===0;};
// a check whose ONLY legal answer is to take the checker with `taker`, after which the mover has a mate in one by `mater`
const forcedThenMate=(p,m,taker,mater)=>{const p2=mk(p,m);if(st(p2)!=='check')return false;const rs=legal(p2);
  if(rs.length!==1||mover(p2,rs[0]).t!==taker||to(rs[0])!==to(m))return false;const p3=mk(p2,rs[0]);return legal(p3).some(x=>mover(p3,x).t===mater&&isMate(mk(p3,x)));};
// the piece standing directly behind the checked king on the line from the checker
const behindKing=(p2,m)=>{const k=find(p2.board,'k',p2.turn)[0];const dr=Math.sign(k[0]-m.tr),dc=Math.sign(k[1]-m.tc);if((dr&&dc&&Math.abs(k[0]-m.tr)!==Math.abs(k[1]-m.tc))||(!dr&&!dc))return null;
  let R=k[0]+dr,C=k[1]+dc;while(inB(R,C)&&!p2.board[R][C]){R+=dr;C+=dc;}return inB(R,C)?p2.board[R][C]:null;};

// ── TC-R246b: the Tactics claims. [field, the words that carry the claim, what must be true of the position] ───────────────────────
// x = {p: the position, key: the stored move, a: the position after it, row}
const kingOnly=(x)=>legal(x.a).every(m=>mover(x.a,m).t==='k');
const thenTakes=(x,piece,victim,sq)=>legal(x.a).every(r=>{const p3=mk(x.a,r);return legal(p3).some(m=>mover(p3,m).t===piece&&target(p3,m)&&target(p3,m).t===victim&&(!sq||to(m)===sq));});
/* a true deflection: before the move the defender guards the square the mate needs; it takes the piece offered on ANOTHER square, and guards the mating square no longer */
const dragged=(x)=>{const r=legal(x.a).find(m=>mover(x.a,m).t==='q'&&to(m)===to(x.key));if(!r||to(x.key)==='g7')return false;const p3=mk(x.a,r);const [gr,gc]=rc('g7');return attackers(x.p.board,gr,gc,'b').some(a=>a.t==='q')&&!attackers(p3.board,gr,gc,'b').some(a=>a.t==='q');};
const TCL={
 'Fork':[
  ['explain',/forks the king and queen/,x=>st(x.a)==='check'&&find(x.a.board,'q','b').every(([r,c])=>hits(x.a,x.key,sqn(r,c)))],
  ['explain',/The king must move out of check, then you simply take the queen/,x=>kingOnly(x)&&thenTakes(x,'n','q')],
  ['hint',/A knight check that also attacks the queen/,x=>mover(x.p,x.key).t==='n'&&st(x.a)==='check'&&hits(x.a,x.key,sqn(...find(x.a.board,'q','b')[0]))],
  ['miss',/^Have another look: one knight jump checks the king and hits the queen at the same time\.$/,x=>only(x.p,movesOf(x.p,'n').filter(m=>{const a=mk(x.p,m);return inCheck(a)&&hits(a,m,sqn(...find(a.board,'q','b')[0]));}),x.key)]],
 'Pin':[
  ['idea',/^White to play\. The black knight is pinned to its king and cannot run\. Win it with your cheapest piece\.$/,x=>{const b={...x.p,turn:'b',ep:null};const cs=legal(x.p).filter(m=>to(m)==='g6');
     return at(x.p.board,'g6').t==='n'&&legal(b).filter(m=>from(m)==='g6').length===0&&cs.length>=2&&cs.every(m=>from(m)===from(x.key)||VAL[mover(x.p,m).t]>VAL[mover(x.p,x.key).t])&&cs.some(m=>from(m)===from(x.key));}],   /* batch 18 TS8: the task asks for a move (it asked 'Why?') */
  ['hint',/The rook pins the knight to its king, so the knight is not allowed to move/,x=>{const b={...x.p,turn:'b',ep:null};const none=legal(b).filter(m=>from(m)==='g6').length===0;
     const bd=x.p.board.map(r=>r.slice());bd[2][6]=null;const k=find(bd,'k','b')[0];return none&&attackers(bd,k[0],k[1],'w').some(a=>a.t==='r'&&sqn(a.r,a.c)==='g1');}],
  ['explain',/The rook on g1 pins the knight to the king, so it cannot run from your pawn\. Take it: hxg6/,x=>san(x.p,x.key)==='hxg6'&&target(x.p,x.key).t==='n'&&at(x.p.board,'g1').t==='r'],
  ['miss',/pinned to its king, so it cannot run away/,x=>{const b={...x.p,turn:'b',ep:null};const bd=x.p.board.map(r=>r.slice());bd[2][6]=null;const k=find(bd,'k','b')[0];return legal(b).filter(m=>from(m)==='g6').length===0&&attackers(bd,k[0],k[1],'w').some(a=>a.t==='r'&&sqn(a.r,a.c)==='g1');}],
  ['miss',/^The g6 knight is pinned to its king, so it cannot run away\. Take it with your cheapest piece\.$/,x=>{const cs=legal(x.p).filter(m=>to(m)==='g6');const v=m=>VAL[mover(x.p,m).t];
     return at(x.p.board,'g6').t==='n'&&cs.length>=2&&cs.every(m=>m===cs.find(k=>from(k)===from(x.key))||v(m)>v(x.key))&&cs.some(k=>from(k)===from(x.key));}]],
 'Skewer':[
  ['explain',/Rg1\+ skewers the king and queen on the g-file/,x=>san(x.p,x.key)==='Rg1+'&&(()=>{const b=behindKing(x.a,x.key);return !!b&&b.t==='q'&&b.c==='b';})()&&find(x.a.board,'k','b')[0][1]===6&&find(x.a.board,'q','b')[0][1]===6],
  ['explain',/The king must step aside, then Rxg8 wins the queen/,x=>kingOnly(x)&&legal(x.a).every(r=>{const p3=mk(x.a,r);const m=legal(p3).find(k=>san(p3,k).replace(/[+#]/,'')==='Rxg8');return !!m&&target(p3,m).t==='q'&&!legal(mk(p3,m)).some(k=>to(k)==='g8');})],
  ['hint',/Check the king down the g-file/,x=>to(x.key)[0]==='g'&&st(x.a)==='check'],
  ['miss',/so the queen falls next/,x=>kingOnly(x)&&legal(x.a).every(r=>{const p3=mk(x.a,r);const m=legal(p3).find(k=>mover(p3,k).t==='r'&&target(p3,k)&&target(p3,k).t==='q');return !!m&&!legal(mk(p3,m)).some(k=>to(k)===to(m));})],
  ['miss',/^Look again: one rook check has the queen standing right behind the king, so the queen falls next\.$/,x=>only(x.p,movesOf(x.p,'r').filter(m=>{const a=mk(x.p,m);if(!inCheck(a))return false;const b=behindKing(a,m);return !!b&&b.t==='q'&&b.c==='b';}),x.key)]],
 'Discovered check':[
  ['idea',/Move one piece so another delivers check, and take something on the way/,x=>!!target(x.p,x.key)&&checkers(x.a).length>0&&checkers(x.a).every(a=>!(a.r===x.key.tr&&a.c===x.key.tc))],
  ['explain',/Nxd7\+ grabs the queen and uncovers the rook check on the e-file/,x=>san(x.p,x.key)==='Nxd7+'&&target(x.p,x.key).t==='q'&&checkers(x.a).length===1&&checkers(x.a)[0].t==='r'&&checkers(x.a)[0].c===4],
  ['explain',/Black can take the knight back with Kxd7, but the queen is gone and White is left a whole rook up/,x=>{const r=legal(x.a).find(m=>san(x.a,m)==='Kxd7');if(!r)return false;const p3=mk(x.a,r);return material(p3.board,'w')===5&&material(p3.board,'b')===0&&find(p3.board,'r','w').length===1;}],
  ['hint',/Move the knight, and the rook gives check down the e-file/,x=>movesOf(x.p,'n').length>0&&movesOf(x.p,'n').every(m=>checkers(mk(x.p,m)).some(a=>a.t==='r'&&a.c===4))],
  ['miss',/^Every knight move here gives check from the rook\. Pick the one that also takes the queen\.$/,x=>movesOf(x.p,'n').length>1&&movesOf(x.p,'n').every(m=>checkers(mk(x.p,m)).some(a=>a.t==='r'))&&only(x.p,movesOf(x.p,'n').filter(m=>target(x.p,m)&&target(x.p,m).t==='q'),x.key)]],
 'Back-rank mate':[
  ['idea',/Mate in one/,x=>isMate(x.a)],
  ['explain',/Ra8# is checkmate\. The f7, g7 and h7 pawns that shelter the king also trap it on the back rank/,x=>san(x.p,x.key)==='Ra8#'&&isMate(x.a)&&['f7','g7','h7'].every(s=>{const q=at(x.p.board,s);return q&&q.t==='p'&&q.c==='b';})&&find(x.p.board,'k','b')[0][0]===0],
  ['hint',/fenced in by its own pawns on the back rank/,x=>{const k=find(x.p.board,'k','b')[0];return k[0]===0&&[-1,0,1].every(d=>{const q=inB(1,k[1]+d)?x.p.board[1][k[1]+d]:null;return !inB(1,k[1]+d)||(q&&q.c==='b'&&q.t==='p');});}],
  ['miss',/where the king's own pawns hem it in/,x=>{const k=find(x.p.board,'k','b')[0];return k[0]===0&&[-1,0,1].every(d=>{if(!inB(1,k[1]+d))return true;const q=x.p.board[1][k[1]+d];return !!q&&q.c==='b'&&q.t==='p';});}],
  ['miss',/^Have another look: there is a mate in one on the back rank, where the king's own pawns hem it in\.$/,x=>only(x.p,legal(x.p).filter(m=>isMate(mk(x.p,m))),x.key)&&x.key.tr===0]],
 'Smothered mate':[
  ['idea',/Mate in one/,x=>isMate(x.a)],
  ['explain',/Nf7# is the smothered mate\. The king is hemmed in by its own rook and pawns/,x=>{const k=find(x.p.board,'k','b')[0];let all=true,kinds=new Set();for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const R=k[0]+dr,C=k[1]+dc;if(!inB(R,C))continue;const q=x.p.board[R][C];if(!q||q.c!=='b')all=false;else kinds.add(q.t);}
     return san(x.p,x.key)==='Nf7#'&&isMate(x.a)&&all&&kinds.has('r')&&kinds.has('p')&&kinds.size===2;}],
  ['miss',/the king is boxed in by its own pieces/,x=>{const k=find(x.p.board,'k','b')[0];for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const R=k[0]+dr,C=k[1]+dc;if(!inB(R,C))continue;const q=x.p.board[R][C];if(!q||q.c!=='b')return false;}return true;}],
  ['miss',/^There is a mate in one here, and only the knight can give it: the king is boxed in by its own pieces\.$/,x=>only(x.p,legal(x.p).filter(m=>isMate(mk(x.p,m))),x.key)&&mover(x.p,x.key).t==='n']],
 'Double attack':[
  ['explain',/Qd8\+ is a double attack: it checks the king and attacks the rook on b6/,x=>san(x.p,x.key)==='Qd8+'&&at(x.a.board,'b6').t==='r'&&hits(x.a,x.key,'b6')],
  ['explain',/Black must answer the check with Kh7, then Qxb6 wins the rook/,x=>{const rs=legal(x.a);if(rs.length!==1||san(x.a,rs[0])!=='Kh7')return false;const p3=mk(x.a,rs[0]);const m=legal(p3).find(k=>san(p3,k).replace(/[+#]/,'')==='Qxb6');return !!m&&!legal(mk(p3,m)).some(k=>to(k)==='b6');}],
  ['hint',/the short diagonal down to b6/,x=>{const [r,c]=rc(to(x.key)),[r2,c2]=rc('b6');return Math.abs(r-r2)===Math.abs(c-c2)&&Math.abs(r-r2)===2;}],
  ['miss',/once the king steps away the rook is yours/,x=>{const rs=legal(x.a);return rs.length>0&&rs.every(r=>{if(mover(x.a,r).t!=='k')return false;const p3=mk(x.a,r);const m=legal(p3).find(k=>to(k)==='b6'&&target(p3,k)&&target(p3,k).t==='r');return !!m&&!legal(mk(p3,m)).some(k=>to(k)==='b6');});}],
  ['miss',/^Look again: one queen check also hits the rook on b6, so once the king steps away the rook is yours\.$/,x=>only(x.p,movesOf(x.p,'q').filter(m=>{const a=mk(x.p,m);return inCheck(a)&&at(a.board,'b6')&&at(a.board,'b6').t==='r'&&hits(a,m,'b6');}),x.key)]],
 'Pawn fork':[
  ['explain',/d5 forks the knight on c6 and the bishop on e6/,x=>san(x.p,x.key)==='d5'&&at(x.a.board,'c6').t==='n'&&at(x.a.board,'e6').t==='b'&&hits(x.a,x.key,'c6')&&hits(x.a,x.key,'e6')],
  ['explain',/the e4 pawn guards it, so Bxd5 is no answer/,x=>{const r=legal(x.a).find(m=>san(x.a,m)==='Bxd5');if(!r)return false;const p3=mk(x.a,r);return legal(p3).some(m=>san(p3,m)==='exd5');}],
  ['explain',/whichever one moves, you simply take the other/,x=>legal(x.a).every(r=>{const p3=mk(x.a,r);return legal(p3).some(m=>mover(p3,m).t==='p'&&target(p3,m)&&/[nb]/.test(target(p3,m).t));})],
  ['miss',/Whichever one runs, you take the other/,x=>legal(x.a).every(r=>{const p3=mk(x.a,r);return legal(p3).some(m=>mover(p3,m).t==='p'&&target(p3,m)&&/[nb]/.test(target(p3,m).t));})],
  ['miss',/^Look for the pawn push that attacks the knight and the bishop together\. Whichever one runs, you take the other\.$/,x=>only(x.p,movesOf(x.p,'p').filter(m=>{const a=mk(x.p,m);return ['n','b'].every(t=>find(a.board,t,'b').some(([r,c])=>hits(a,m,sqn(r,c))));}),x.key)]],
 'Double check':[
  ['idea',/two pieces check the king together, and win the queen/,x=>checkers(x.a).length===2&&kingOnly(x)&&thenTakes(x,'n','q')],
  ['explain',/Nf6\+ is a double check, from the knight and the rook/,x=>san(x.p,x.key)==='Nf6+'&&checkers(x.a).map(a=>a.t).sort().join('')==='nr'],
  ['explain',/the king is forced to move, and then Nxg8 scoops the queen/,x=>kingOnly(x)&&thenTakes(x,'n','q','g8')],
  ['hint',/the knight checks the king, and the rook checks down the e-file behind it/,x=>to(x.key)==='f6'&&checkers(x.a).some(a=>a.t==='r'&&a.c===4)&&checkers(x.a).some(a=>a.t==='n')],
  ['miss',/^Two knight moves give double check, and only one of them also attacks the queen\. Find that one\.$/,x=>{const dc=movesOf(x.p,'n').filter(m=>checkers(mk(x.p,m)).length===2);return dc.length===2&&only(x.p,dc.filter(m=>{const a=mk(x.p,m);return hits(a,m,sqn(...find(a.board,'q','b')[0]));}),x.key);}]],
 'Hanging piece':[
  ['hint',/Look at the bishop on b7\. What is guarding it/,x=>at(x.p.board,'b7').t==='b'&&attackers(x.p.board,1,1,'b').length===0],
  ['explain',/Rxb7 wins a whole bishop for free, because nothing defends it/,x=>san(x.p,x.key)==='Rxb7'&&target(x.p,x.key).t==='b'&&!legal(x.a).some(m=>to(m)==='b7')],
  ['miss',/take it for free/,x=>!!target(x.p,x.key)&&target(x.p,x.key).c==='b'&&!legal(x.a).some(m=>to(m)===to(x.key))],
  ['miss',/^Have a look around: one black piece has nothing defending it\. Find it and take it for free\.$/,x=>{let loose=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const q=x.p.board[r][c];if(q&&q.c==='b'&&q.t!=='k'&&attackers(x.p.board,r,c,'b').length===0)loose.push(sqn(r,c));}
     return loose.length===1&&loose[0]===to(x.key)&&only(x.p,legal(x.p).filter(m=>to(m)===loose[0]),x.key);}]],
 'Deflection':[   /* batch 18 TS8 (the audit's A8-13): a new position - the queen on f8 guards the mating square g7 and the rook drags it to e8; the old one was a trade on the back rank */
  ['idea',/^White to play\. Only the black queen on f8 stops mate on g7\. Drag it away\.$/,x=>{const q=legal(x.p).find(m=>mover(x.p,m).t==='q'&&to(m)==='g7');if(!q||at(x.p.board,'f8').t!=='q'||isMate(mk(x.p,q)))return false;
     if(legal(mk(x.p,q)).some(m=>to(m)==='g7'&&from(m)!=='f8'))return false;const bd=x.p.board.map(r=>r.slice());bd[0][5]=null;const g={...x.p,board:bd};return isMate(mk(g,legal(g).find(m=>mover(g,m).t==='q'&&to(m)==='g7')));}],   /* mate on g7 but for that queen, and only that queen can take there */
  ['hint',/^Give up your rook on the back rank\. What stops mate on g7 once the queen takes it\?$/,x=>mover(x.p,x.key).t==='r'&&x.key.tr===0&&legal(x.a).filter(m=>to(m)===to(x.key)).length===1&&legal(x.a).some(m=>mover(x.a,m).t==='q'&&to(m)===to(x.key))&&dragged(x)],
  ['explain',/^Re8 is a deflection: only the queen on f8 stops mate on g7\. If it takes the rook \(Qxe8\), Qg7 is checkmate; if it does not, Rxf8 is\./,x=>{const rs=legal(x.a);return rs.length>1&&rs.filter(r=>san(x.a,r)==='Qxe8').length===1&&rs.every(r=>{const p3=mk(x.a,r);const want=san(x.a,r)==='Qxe8'?'Qg7#':'Rxf8#';return legal(p3).some(m=>san(p3,m)===want);})&&dragged(x);}],
  ['miss',/^Look for the rook move that the queen has to answer\. Once it leaves f8, nothing stops mate on g7\.$/,x=>only(x.p,movesOf(x.p,'r').filter(m=>hits(mk(x.p,m),m,'f8')),x.key)&&legal(x.a).filter(m=>mover(x.a,m).t==='q').every(m=>{const p3=mk(x.a,m);return legal(p3).some(k=>to(k)==='g7'&&isMate(mk(p3,k)));})]],   /* the one rook move that attacks the queen; wherever she then goes, g7 is mate */
 'Decoy':[
  ['hint',/Give up the queen with check on g8/,x=>to(x.key)==='g8'&&mover(x.p,x.key).t==='q'&&st(x.a)==='check'],
  ['explain',/Rxg8 is forced, and now the king is smothered by its own pieces, so Nf7 is checkmate/,x=>{const rs=legal(x.a);if(rs.length!==1||san(x.a,rs[0])!=='Rxg8')return false;const p3=mk(x.a,rs[0]);return legal(p3).some(m=>san(p3,m)==='Nf7#'&&isMate(mk(p3,m)));}],
  ['miss',/the rook boxes in its own king/,x=>{const rs=legal(x.a);if(rs.length!==1||mover(x.a,rs[0]).t!=='r')return false;const p3=mk(x.a,rs[0]);const k=find(p3.board,'k','b')[0];let nextTo=false;for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;const R=k[0]+dr,C=k[1]+dc;if(!inB(R,C))continue;const q=p3.board[R][C];if(!q||q.c!=='b')return false;if(R===rs[0].tr&&C===rs[0].tc)nextTo=true;}return nextTo;}],
  ['miss',/^Look for the check the rook is forced to take\. Then the rook boxes in its own king, and your knight mates\.$/,x=>only(x.p,legal(x.p).filter(m=>forcedThenMate(x.p,m,'r','n')),x.key)]],
 'Discovered attack':[
  ['explain',/Nxd7 wins the queen and, by stepping aside, uncovers the bishop's attack on the rook on h8/,x=>san(x.p,x.key)==='Nxd7'&&target(x.p,x.key).t==='q'&&at(x.p.board,'h8').t==='r'&&!attackers(x.p.board,0,7,'w').some(a=>a.t==='b')&&attackers(x.a.board,0,7,'w').some(a=>a.t==='b'&&sqn(a.r,a.c)==='b2')],
  ['explain',/Black has lost the queen for nothing and must save the rook as well/,x=>!legal(x.a).some(m=>to(m)===to(x.key))&&find(x.a.board,'q','b').length===0],
  ['hint',/the bishop on b2 looks straight down the long diagonal/,x=>at(x.p.board,'b2').t==='b'&&at(x.p.board,'b2').c==='w'],
  ['miss',/^Have another look: one knight move takes the queen and uncovers your bishop's attack on the h8 rook\.$/,x=>only(x.p,movesOf(x.p,'n').filter(m=>target(x.p,m)&&target(x.p,m).t==='q'&&attackers(mk(x.p,m).board,0,7,'w').some(a=>a.t==='b')),x.key)]],
};

// ── TC-R246c: the Strategy claims. [field, the words, what must be true of the position p] ──────────────────────────────────────────
const P=fen=>E.fromFEN(fen);
const isP=(bd,s,c)=>{const q=at(bd,s);return !!q&&q.t==='p'&&q.c===c;};
const passed=(bd,s,c)=>{const [r,k]=rc(s);for(let R=0;R<8;R++)for(const C of [k-1,k,k+1]){if(!inB(R,C))continue;const q=bd[R][C];if(q&&q.t==='p'&&q.c===opp(c)&&(c==='w'?R<r:R>r))return false;}return true;};
const knightReach=s=>{const [r,c]=rc(s);return [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].filter(([a,b])=>inB(r+a,c+b)).length;};
const bishopReach=(bd,s)=>{const [r,c]=rc(s);let n=0;for(const [dr,dc] of [[-1,-1],[-1,1],[1,-1],[1,1]]){let R=r+dr,C=c+dc;while(inB(R,C)&&!bd[R][C]){n++;R+=dr;C+=dc;}if(inB(R,C)&&bd[R][C].c!==bd[r][c].c)n++;}return n;};
// White only pushes the pawn from `s`; can Black, with any moves, ever take it or the queen it becomes?
const pawnRuns=(p,s)=>{const [r,c]=rc(s);if(r===0)return !legal(p).some(m=>m.tr===0&&m.tc===c);   // promoted: Black to move must not be able to take
  const m=legal(p).find(x=>x.fr===r&&x.fc===c&&x.tc===c&&x.tr===r-1&&(!x.promo||x.promo==='q'));if(!m)return false;const p2=mk(p,m.promo?m:{...m,promo:r-1===0?'q':undefined});
  const ns=sqn(r-1,c);if(r-1===0)return !legal(p2).some(x=>x.tr===0&&x.tc===c);
  return legal(p2).every(x=>!(x.tr===r-1&&x.tc===c)&&pawnRuns(mk(p2,x),ns));};
/* batch 18 TS9 (jobs/a-strategy-lesson-opens-whole-in-the-white-bubble-2026-12-23): two lessons lost a line of words and two eyes lines a few, so each fits its room on a phone. The three claims whose
   sentences changed ('so d6 wins', 'With the king on g8, ... bring yours up first', 'The d5 and e6 pawns bury Black's bishop') follow the words; what the board must show for each is as it was. */
const SCL={
 'Control the center':[['text',/White has built a broad pawn center on d4 and e4/,p=>isP(p.board,'d4','w')&&isP(p.board,'e4','w')],['look',/Big pawn center on d4 and e4/,p=>isP(p.board,'d4','w')&&isP(p.board,'e4','w')]],
 'Develop and castle early':[['text',/White is developed and castled; Black still has work to do/,p=>sqn(...find(p.board,'k','w')[0])==='g1'&&at(p.board,'f1')&&at(p.board,'f1').t==='r'&&!p.castling.wK&&!p.castling.wQ&&sqn(...find(p.board,'k','b')[0])==='e8'&&(p.castling.bK||p.castling.bQ)],
   ['look',/Pieces out, king safely castled on g1/,p=>sqn(...find(p.board,'k','w')[0])==='g1'&&[...find(p.board,'n','w'),...find(p.board,'b','w')].filter(([r])=>r!==7).length>=2]],
 'Put rooks on open files':[['text',/An open file has no pawns on it/,p=>[0,1,2,3,4,5,6,7].every(r=>!p.board[r][2]||p.board[r][2].t!=='p')],
   ['text',/Owning it lets a rook invade deep into the enemy camp/,p=>movesOf(p,'r').some(m=>m.tc===2&&m.tr<=1&&(()=>{const a=mk(p,m);return !legal(a).some(x=>isMate(mk(a,x)))&&attackers(a.board,m.tr,m.tc,'b').length===0;})())],
   ['look',/Rook on the open c-file/,p=>find(p.board,'r','w').some(([,c])=>c===2)]],
 'Knights love outposts':[['text',/no enemy pawn can chase it away, ideally guarded by one of your own pawns\. The d5 knight/,p=>{const q=at(p.board,'d5');return !!q&&q.t==='n'&&q.c==='w'&&!find(p.board,'p','b').some(([r,c])=>(c===2||c===4)&&r<3)&&attackers(p.board,3,3,'w').some(a=>a.t==='p');}],
   ['look',/Knight on d5, backed by the e4 pawn/,p=>attackers(p.board,3,3,'w').some(a=>a.t==='p'&&sqn(a.r,a.c)==='e4')]],
 'The bishop pair':[['text',/Two bishops cover squares of both colors/,p=>{const b=find(p.board,'b','w');return b.length===2&&light(sqn(...b[0]))!==light(sqn(...b[1]));}],
   ['look',/White has both bishops; Black has a bishop and a knight/,p=>find(p.board,'b','w').length===2&&find(p.board,'b','b').length===1&&find(p.board,'n','b').length===1&&find(p.board,'n','w').length===0&&material(p.board,'w')===material(p.board,'b')]],
 'King safety first':[['text',/Black is tucked away here, while White has not castled yet/,p=>sqn(...find(p.board,'k','b')[0])==='g8'&&['f7','g7','h7'].every(s=>isP(p.board,s,'b'))&&!p.castling.bK&&!p.castling.bQ&&sqn(...find(p.board,'k','w')[0])==='e1'&&(p.castling.wK||p.castling.wQ)],
   ['look',/Black is castled and shielded; White is still in the middle/,p=>sqn(...find(p.board,'k','w')[0])==='e1']],
 'Rooks love the 7th rank':[['text',/A rook on the 7th rank attacks the enemy pawns from the side and ties the king to defending them/,p=>{const r=find(p.board,'r','w').filter(([R])=>R===1);if(r.length!==1)return false;
     const hit=find(p.board,'p','b').filter(([R,C])=>attackers(p.board,R,C,'w').some(a=>a.t==='r'&&a.r===1));return hit.length>=1&&hit.every(([R,C])=>{const d=attackers(p.board,R,C,'b');return d.length===1&&d[0].t==='k';});}],
   ['look',/White rook on a7, attacking f7, which only the king defends/,p=>{const q=at(p.board,'a7');const d=attackers(p.board,1,5,'b');return !!q&&q.t==='r'&&q.c==='w'&&isP(p.board,'f7','b')&&attackers(p.board,1,5,'w').some(a=>sqn(a.r,a.c)==='a7')&&d.length===1&&d[0].t==='k';}]],
 'Passed pawns must be pushed':[['text',/A passed pawn has no enemy pawn in front of it or on the files beside it/,p=>isP(p.board,'d5','w')&&passed(p.board,'d5','w')],
   ['text',/here the h8 king is too far away, so d6 wins\./,p=>sqn(...find(p.board,'k','b')[0])==='h8'&&p.turn==='w'&&pawnRuns(p,'d5')],
   ['text',/With the king on g8, inside the square, bring yours up first/,p=>{const bd=p.board.map(r=>r.slice());bd[0][6]=bd[0][7];bd[0][7]=null;return !pawnRuns({...p,board:bd},'d5');}],
   ['look',/The d5 pawn has a clear run: the h8 king is outside its square/,p=>pawnRuns(p,'d5')]],
 'Trade pieces when you are ahead':[['look',/White is well ahead, so simplify toward the win/,p=>material(p.board,'w')-material(p.board,'b')>=5&&legal(p).some(m=>target(p,m)&&target(p,m).t===mover(p,m).t&&mover(p,m).t!=='p')]],
 'Keep your queen home early':[['text',/Bringing the queen out in the first few moves/,p=>/ [12] *$/.test(p._fen)&&at(p.board,'h5')&&at(p.board,'h5').t==='q'&&at(p.board,'h5').c==='w'&&at(p.board,'d8')&&at(p.board,'d8').t==='q'],
   ['look',/The lone queen on h5 will just be chased around/,p=>['b1','g1','c1','f1','a1','h1'].every(s=>at(p.board,s)&&at(p.board,s).c==='w')&&p.turn==='b']],
 'Doubled pawns are a weakness':[['text',/Two pawns stacked on the same file cannot defend each other/,p=>{const f=find(p.board,'p','w').filter(([,c])=>c===5);return f.length===2&&f.every(([r,c])=>!attackers(p.board,r,c,'w').some(a=>a.t==='p'));}],
   ['look',/White has doubled f-pawns that cannot support each other/,p=>find(p.board,'p','w').filter(([,c])=>c===5).length===2&&find(p.board,'p','b').every(([,c],i,a)=>a.filter(z=>z[1]===c).length===1)]],
 'A knight on the rim is dim':[['text',/A knight in the center can reach up to eight squares; a knight on the edge reaches only four, and in the corner just two/,p=>{const n=find(p.board,'n','w');return n.length===1&&knightReach(sqn(...n[0]))===4&&knightReach('e4')===8&&knightReach('a1')===2&&movesOf(p,'n').length===4;}],
   ['look',/The a3 knight is stuck on the edge/,p=>at(p.board,'a3')&&at(p.board,'a3').t==='n']],
 'Rooks belong behind passed pawns':[['look',/White's rook backs its a-pawn; Black's rook sits passively in front/,p=>{const pw=find(p.board,'p','w').filter(([,c])=>c===0);const rw=find(p.board,'r','w'),rb=find(p.board,'r','b');
     return pw.length===1&&passed(p.board,sqn(...pw[0]),'w')&&rw.length===1&&rw[0][1]===0&&rw[0][0]>pw[0][0]&&rb.length===1&&rb[0][1]===0&&rb[0][0]<pw[0][0];}]],
 'Good bishop, bad bishop':[['look',/The d5 and e6 pawns bury Black's bishop; White's rakes the long diagonal/,p=>{const bb=sqn(...find(p.board,'b','b')[0]),wb=sqn(...find(p.board,'b','w')[0]);
     return isP(p.board,'d5','b')&&isP(p.board,'e6','b')&&light('d5')===light(bb)&&light('e6')===light(bb)&&pawns(p.board,'w').every(s=>light(s)!==light(wb))&&(()=>{const [r,c]=rc(wb);return r===c;})()&&bishopReach(p.board,bb)<bishopReach(p.board,wb);}],
   ['text',/A bishop hemmed in by its own pawns sitting on its own color is a bad bishop/,p=>{const bb=sqn(...find(p.board,'b','b')[0]);return pawns(p.board,'b').filter(s=>light(s)===light(bb)).length>=2;}]],
 'Space gives your pieces room':[['look',/White's pawns on the fourth rank grant a clear space edge/,p=>find(p.board,'p','w').filter(([r])=>r===4).length>=3&&find(p.board,'p','b').every(([r])=>r<=2)]],
 'The opposition':[['text',/when the kings face each other one square apart and it is the OTHER side's move, you have the opposition/,p=>{const w=find(p.board,'k','w')[0],b=find(p.board,'k','b')[0];return w[1]===b[1]&&Math.abs(w[0]-b[0])===2&&!p.board[(w[0]+b[0])/2][w[1]];}],
   ['look',/With Black to move, White holds the opposition/,p=>p.turn==='b'&&find(p.board,'p','w').length===1]],
 'Connected passed pawns':[['text',/Two passed pawns on neighboring files protect each other as they advance/,p=>{const w=find(p.board,'p','w');if(w.length!==2||Math.abs(w[0][1]-w[1][1])!==1||!w.every(([r,c])=>passed(p.board,sqn(r,c),'w')))return false;
     const m=legal(p).find(x=>mover(p,x).t==='p');const a=mk(p,m);return attackers(a.board,m.tr,m.tc,'w').some(z=>z.t==='p');}],
   ['look',/The b- and c-pawns guard each other and roll forward together/,p=>isP(p.board,'b5','w')&&isP(p.board,'c5','w')]],
 'Activate your king in the endgame':[['look',/White's king strides to the center while Black's stays at home/,p=>['d4','e4','d5','e5'].includes(sqn(...find(p.board,'k','w')[0]))&&find(p.board,'k','b')[0][0]===0&&find(p.board,'q','w').length+find(p.board,'q','b').length===0]],
};

// ── reading the screen ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
const readTac=b=>b.page.evaluate(()=>new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
  const q=s=>document.querySelector(s);const box=q('[data-ct="tactics-idea"]')||q('[data-ct="tactics-strat-text"]');const kids=box?[...box.children]:[];
  const tx=e=>e?(e.textContent||''):null;const br=box?box.getBoundingClientRect():null;
  /* RE-KEYED [batch 18 LY26, jobs/after-a-move-the-explanation-opens-in-the-white-bubble-in-tactics-puzzles-and-the-drill-2026-12-20, his 'Yes, as drawn' on
     picture H]: a wrong try's line left the card box; it opens in the white bubble over it. Found as the white dialog that is neither the answer nor the task:
     its words are the line (the bubble's head and text are one sentence after the other, a space between). */
  const say=[...document.querySelectorAll('[role=dialog]')].filter(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)');const norm=t=>(t||'').replace(/\s+/g,' ').trim();
  const w=say.find(e=>!/^(\u2713 |Answer: |White to play\.|\u{1F4A1} |Now tap )/u.test(norm(e.textContent)))||null;const wsc=w?[w,...w.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY))||null:null;
  const bd=q('[data-ct="tactics-board"]');const srcs=[];const cells=bd?[...bd.children].map(c=>{const im=c.querySelector('img');if(!im)return -1;let i=srcs.indexOf(im.src);if(i<0){srcs.push(im.src);i=srcs.length-1;}return i;}):[];
  const ans=q('[data-ct="tactics-answer"]');const hint=q('[data-ct="tactics-hint"]');
  // TC-R299's reading, in EVERY state of the card [batch 18, B14, Thu 24 Dec 2026: it stood inside the wrong-try reading below, so the fresh card and a Strategy card were never asked, and
  // at 320x520 the fresh card drew its one line of the task with its foot cut by the box]: each line drawn in the card box - its ink, the line's box less the leading - is whole inside
  // the box's window and every clip between it and the box, or wholly outside them. body: the lines UNDER THE SWITCH that are drawn whole (the task, the eyes line): a card
  // that draws none of them is no pass, so a line cannot leave this reading by not being drawn at all.
  const SLV=(()=>{if(!box)return null;const vTop=br.top+(box.clientTop||0),vBot=vTop+box.clientHeight;let body=0,first=null;const head=box.querySelector('[data-ct="tactics-head"]'),r1=v=>Math.round(v*10)/10;
    const drawn=[...box.querySelectorAll('*')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())&&getComputedStyle(e).visibility!=='hidden');
    const sliver=[];for(const e of drawn){const rects=[];for(const n of e.childNodes){if(n.nodeType!==3||!n.data.trim())continue;const rg=document.createRange();rg.selectNodeContents(n);rects.push(...rg.getClientRects());}   /* the words alone: the empty floats that keep the more tap's room are drawn as nothing */
      const fs=parseFloat(getComputedStyle(e).fontSize)||14;let ct=vTop,cb=vBot;for(let x=e;x&&x!==box;x=x.parentElement){const c=getComputedStyle(x);if(/hidden|auto|scroll|clip/.test(c.overflowY)){const r=x.getBoundingClientRect();ct=Math.max(ct,r.top);cb=Math.min(cb,r.bottom);}}
      for(const r of rects){if(r.width<1)continue;const it=r.top+(r.height-fs)/2,ib=r.bottom-(r.height-fs)/2;const vis=Math.min(ib,cb)-Math.max(it,ct);if(vis>0.5&&it>=ct-0.5&&ib<=cb+0.5&&!(head&&head.contains(e))){body++;if(first===null)first=r1(r.top-br.top);}if(vis>0.5&&!(it>=ct-0.5&&ib<=cb+0.5))sliver.push((e.textContent||'').slice(0,24)+' '+Math.round(r.top-vTop)+'..'+Math.round(r.bottom-vTop)+' in 0..'+Math.round(cb-vTop));}}
    return {sliver,body,head:!!head,at:[head?r1(head.getBoundingClientRect().top-br.top):null,first]};})();   /* at: where the switch and the first whole line under it stand, from the box's top */
  // TC-R298/TC-R299 [re-keyed LY26]: the whole line is in the bubble - drawn whole, or the bubble's text scrolls (by finger) to its last word - over no square of
  // the board; and nothing in the card box under it is drawn part in, part out of the box, nor faded
  const MO=(()=>{if(!box||!w)return null;const bcs=getComputedStyle(box);const vTop=br.top+(box.clientTop||0),vBot=vTop+box.clientHeight;const wq=w.getBoundingClientRect();const bdr=q('[data-ct="tactics-board"]').getBoundingClientRect();
    let whole=false,scrolls=false,last=false;if(wsc){whole=wsc.scrollHeight<=wsc.clientHeight+1;scrolls=!whole;const t0=wsc.scrollTop;wsc.scrollTop=wsc.scrollHeight;const tw=document.createTreeWalker(wsc,NodeFilter.SHOW_TEXT);let tn,lt=null;while((tn=tw.nextNode()))if(/\S/.test(tn.data))lt=tn;
      if(lt){const rg=document.createRange();const e=lt.data.replace(/\s+$/,'').length;rg.setStart(lt,Math.max(0,e-1));rg.setEnd(lt,e);const c=[...rg.getClientRects()].pop(),z=wsc.getBoundingClientRect();last=!!c&&c.bottom<=z.bottom+1&&c.top>=z.top-1;}wsc.scrollTop=t0;}
    return {whole,scrolls,last,overBoard:wq.bottom>bdr.top+0.5,box:[wq.left,wq.top,wq.right,wq.bottom].map(v=>Math.round(v)).join(','),mask:(bcs.webkitMaskImage&&bcs.webkitMaskImage!=='none')||(bcs.maskImage&&bcs.maskImage!=='none'),sliver:SLV?SLV.sliver:[]};})();
  /* #555 B2 job 3 (b), his q4 (152 A): upright the name and 'Motif N of 13' / 'Idea N of 18' are in the top row (tactics-name, tactics-count-txt)
     and the card's header holds the switch and the level chip (tactics-level); sideways the header is as before (name, then 'level · N/13') */
  const nmE=q('[data-ct="tactics-name"]'),cnE=q('[data-ct="tactics-count-txt"]'),lvE=q('[data-ct="tactics-level"]');
  res({more:MO,sliver:SLV?SLV.sliver:null,bodyWhole:SLV&&SLV.head?SLV.body:0,inBox:SLV?SLV.at:null,kind:box?box.getAttribute('data-ct'):null,head:nmE?tx(nmE):(kids[0]&&kids[0].children[0]?tx(kids[0].children[0]):null),chip:nmE?(lvE?tx(lvE):null):(kids[0]&&kids[0].children[1]?tx(kids[0].children[1]):null),
    cnt:cnE?tx(cnE).replace(/\s*\u25be\s*$/,'').trim():null,
    parts:kids.slice(1).map(tx),wrong:w?norm(w.textContent):null,wrongIn:MO?((MO.whole||(MO.scrolls&&MO.last))&&!MO.overBoard):null,wrongH:wsc?Math.round(wsc.scrollHeight):null,boxH:wsc?Math.round(wsc.clientHeight):null,
    cells,ans:ans?(()=>{const c=ans.cloneNode(true);c.querySelectorAll('button').forEach(x=>x.remove());return norm(c.textContent);})():null /* RE-KEYED LY26: the answer is one text in the bubble, its first words the head. TS11: without the words of the practice set's button, which may stand under it */,hint:tx(hint),
    wrongFs:wsc?parseFloat(getComputedStyle(wsc).fontSize):null,boxFs:box?parseFloat(getComputedStyle(box).fontSize):null,
    boardAt:bd?(r=>[r.left,r.top,r.width,r.height].map(v=>Math.round(v*10)/10).join(','))(bd.getBoundingClientRect()):null,
    rowAt:(e=>e?(r=>[r.left,r.top,r.width,r.height].map(v=>Math.round(v*10)/10).join(','))(e.getBoundingClientRect()):null)(q('[data-ct="tactics-row"]')),
    boxAt:br?[br.left,br.top,br.width,br.height].map(v=>Math.round(v*10)/10).join(','):null,pageScroll:(e=>e?e.scrollHeight-e.clientHeight:null)(document.getElementById('root'))});}))));
const boardMatches=(cells,fen)=>{const p=P(fen);if(cells.length!==64)return 'the board has '+cells.length+' squares';const kindOf={},srcOf={};
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){const q=p.board[r][c],s=cells[r*8+c];if(!q&&s!==-1)return 'a piece is drawn on empty '+sqn(r,c);if(q&&s===-1)return 'no piece is drawn on '+sqn(r,c);
    if(q){const k=q.c+q.t;if(kindOf[s]!==undefined&&kindOf[s]!==k)return 'one picture for '+kindOf[s]+' and '+k+' ('+sqn(r,c)+')';if(srcOf[k]!==undefined&&srcOf[k]!==s)return 'two pictures for '+k+' ('+sqn(r,c)+')';kindOf[s]=k;srcOf[k]=s;}}
  return '';};
const click=async(b,sq)=>{const c=await b.sqCenter(sq);await b.page.mouse.click(c.x,c.y);};

L.run(async()=>{
  for(const geo of GEOS){
    const g=geo+' ';
    /* #555 B2x (gate 178's cut count at 320x568@125 and 360x640@125): at a width of 360 or less the top row's count drops its word - '1 of 13',
       '1 of 18' - and wider (his phone, 375) it reads 'Motif N of 13' / 'Idea N of 18' in full. The count is pinned to the form for THIS width. */
    const cntW=(word,n,m)=>(L.GEOS[geo].w<=360?'':word+' ')+n+' of '+m;
    const b=await L.launch({geo:L.geoKey(geo),name:'g175-'+geo});await b.open();
    let reached=true;try{await D.states['tactics'](b);await b.settle(700);}catch(e){reached=false;}
    const first=reached?await readTac(b):{};
    if(!L.say(reached&&first.kind==='tactics-idea'&&TAC.length===13&&STR.length===18,g+'TC-R246d PRECONDITION Tactics is on screen and the bundle carries 13 Tactics rows and 18 Strategy rows ('+TAC.length+', '+STR.length+')',{reached,kind:first.kind})){await b.close();continue;}
    // ── Tactics: every card ──
    {const two=TAC.filter(r=>r.then&&r.reply&&r.then.from&&r.then.to&&r.then.san&&r.reply.from&&r.reply.to),inSrc=(src.match(/,reply:\{from:"[a-h][1-8]",to:"[a-h][1-8]",san:"[^"]+"\},then:\{from:"/g)||[]).length;
      L.say(two.length>0&&two.length===inSrc,g+'TC-R246a DENOMINATOR the rows read out of the bundle carry every reply and follow-up the bundle has: '+two.length+' cards read with both ('+two.map(r=>r.motif).join(', ')+'), '+inSrc+' in the bundle\'s text',{read:two.length,inSrc});}
    let nScrollAll=0;
    for(let i=0;i<TAC.length;i++){const row=TAC[i];const nm='Tactics "'+row.motif+'"';const p=P(row.fen);
      const key=legal(p).find(m=>from(m)===row.from&&to(m)===row.to);
      let s=await readTac(b);
      L.say(s.head===row.motif&&s.parts.length===1&&s.parts[0]===row.idea&&(s.cnt!=null?(s.chip===row.level&&s.cnt===cntW('Motif',i+1,TAC.length)):s.chip===row.level+' · '+(i+1)+'/'+TAC.length),g+'TC-R246d '+nm+': the screen shows the card\'s name, place and idea as the row has them',{head:s.head,chip:s.chip,cnt:s.cnt,parts:s.parts});
      const bm=boardMatches(s.cells,row.fen);L.say(bm==='',g+'TC-R246d '+nm+': the board on screen is the row\'s position, square by square'+(bm?' ('+bm+')':''),row.fen);
      /* TC-R299 on the FRESH card [batch 18, B14, 24 Dec 2026]: the state he sees first, with no bubble over the card. It was asked only while a wrong try's line showed */
      L.say(Array.isArray(s.sliver)&&s.bodyWhole>=1&&s.sliver.length===0,g+'TC-R299 '+nm+': on the fresh card no line of the card box is drawn part inside, part outside it (no sliver), and under its switch '+s.bodyWhole+' line(s) of the task are drawn whole',s.sliver);
      if(i===0)cardAsWas(geo,g,nm,s);
      if(LOOK){await b.tapCt('tactics-next',250);continue;}
      if(!L.say(!!key&&san(p,key)===row.san,g+'TC-R246b '+nm+': the stored move is legal and its name is the one the card prints ('+row.san+')',key?san(p,key):'no such legal move')){await b.tapCt('tactics-show',200);await b.tapCt('tactics-next',250);continue;}
      // the hint, read off the screen
      await b.tapCt('tactics-hintbtn',120);s=await readTac(b);const hintShown=s.hint;await b.tapCt('tactics-hintbtn',120);
      L.say(hintShown==='💡 '+row.hint,g+'TC-R246d '+nm+': the hint on screen is the row\'s hint',hintShown);
      // TC-R246a: play every legal wrong move
      const wrongs=legal(p).filter(m=>m!==key&&!(m.fr===key.fr&&m.fc===key.fc&&m.tr===key.tr&&m.tc===key.tc));
      // TC-R246f: the shipped function itself, in node, over every one of them (batch 14)
      const hasFn=typeof E.tacWrongLine==='function';
      if(i===0)L.say(hasFn,g+'TC-R246f PRECONDITION gates/engine-extract.js exports the shipped tacWrongLine (chess.jsx md5 '+E.SOURCE_MD5+')',typeof E.tacWrongLine);
      const fn=(m)=>{try{return hasFn?E.tacWrongLine(row,p,m.fr,m.fc,m.tr,m.tc):null;}catch(e){return 'THREW '+(e&&e.message||e);}};
      {const fBare=[],fMate=[],fWrong=[];let fM=0,fH=0,fN=0;
        for(const m of wrongs){const S=san(p,m),a=mk(p,m),T=paren(fn(m),a,m);const mr=(st(a)==='playing'||st(a)==='check')?legal(a).find(x=>isMate(mk(a,x))):null;let mm;
          if(T==null||T===''||T===BARE){fBare.push(S+' -> '+JSON.stringify(T));continue;}
          if(mr){if((mm=/^(\S+) allows mate \((\S+)\)\. Try again\.$/.exec(T))&&mm[1]===S&&(()=>{const r=legal(a).find(x=>san(a,x)===mm[2]);return !!r&&isMate(mk(a,r));})())fM++;else fMate.push(S+' (a reply mates: '+san(a,mr)+') -> '+T);continue;}
          if(/allows mate/.test(T)){fWrong.push(S+' (no reply mates) -> '+T);continue;}
          if((mm=/^(\S+) (hangs|drops) the (pawn|knight|bishop|rook|queen) \((\S+)\)\. Try again\.$/.exec(T))){const r=legal(a).find(x=>san(a,x).replace(/[+#]$/,'')===mm[4].replace(/[+#]$/,''));const v=r&&target(a,r);const nameOf={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen'};
            if(mm[1]===S&&!!r&&!!v&&v.c==='w'&&nameOf[v.t]===mm[3]&&((mm[2]==='hangs')===(to(r)===to(m)))&&(VAL[mover(a,r).t]<VAL[v.t]||!legal(mk(a,r)).some(x=>to(x)===to(r))))fH++;else fWrong.push(S+' -> '+T);continue;}
          if(T==='Not '+S+'. '+row.miss){fN++;continue;}
          if(swapped(T,S,p,a,m)){fH++;continue;}   /* PZ22 */
          fWrong.push(S+' -> '+T);}
        L.say(hasFn&&wrongs.length>0&&fBare.length===0,g+'TC-R246f '+nm+': the shipped tacWrongLine, run in node, gives a line for each of its '+wrongs.length+' legal wrong moves - never empty, never the bare fixed line ('+fBare.length+' bare)',fBare.slice(0,4));
        L.say(hasFn&&fMate.length===0,g+'TC-R246f '+nm+': where a reply mates (found by playing every reply), the function says that mate first and not the card\'s sentence ('+fM+' such moves)',fMate.slice(0,4));
        L.say(hasFn&&fWrong.length===0&&fM+fH+fN===wrongs.length-fBare.length,g+'TC-R246f '+nm+': every other line is a true hangs/drops line or "Not <move>. <the card\'s line>" ('+fH+' hangs/drops, '+fN+' the card\'s line)',fWrong.slice(0,4));}
      const bare=[],untrue=[],other=[],cut=[],shrunk=[],tiny=[],jumped=[],drift=[],moreBad=[],sliverBad=[];let nWhy=0,nMiss=0,maxH=0,minFs=99,nScroll=0;const still=s;
      const moreCheck=(S,s)=>{const M=s.more;if(!M){moreBad.push(S+': no line read');return;}if(M.scrolls)nScroll++;
        if(!(M.whole||(M.scrolls&&M.last)))moreBad.push(S+': the line is not whole in its bubble and does not scroll to its last word '+JSON.stringify(M));else if(M.overBoard)moreBad.push(S+': the bubble is over the board '+M.box);
        if(M.mask||M.sliver.length)sliverBad.push(S+': '+(M.mask?'the box fades; ':'')+M.sliver.join('; '));};
      for(const m of wrongs){await click(b,from(m));await click(b,to(m));s=await readTac(b);const T=paren(s.wrong,mk(p,m),m),S=san(p,m);let mm;
        if(hasFn){const F=fn(m);if(s.wrong!==F)drift.push(S+': screen '+JSON.stringify(s.wrong)+' function '+JSON.stringify(F));}
        if(T==null||T===''||T===BARE){bare.push(S+' -> '+JSON.stringify(T));continue;}
        if(s.wrongIn!==true)cut.push(S+' ('+s.wrongH+' in a box of '+s.boxH+')');maxH=Math.max(maxH,s.wrongH||0);
        if(s.wrongFs!=null){minFs=Math.min(minFs,s.wrongFs);if(s.wrongFs<s.boxFs-0.01)shrunk.push(S+' '+s.wrongFs+'px');if(s.wrongFs<11.5+0.01)tiny.push(S+' '+s.wrongFs+'px');}
        moreCheck(S,s);
        if(s.boardAt!==still.boardAt||s.rowAt!==still.rowAt||s.boxAt!==still.boxAt||s.pageScroll>0)jumped.push(S+': board '+still.boardAt+' -> '+s.boardAt+', box '+still.boxAt+' -> '+s.boxAt+', row '+still.rowAt+' -> '+s.rowAt+', page scroll '+s.pageScroll);
        if((mm=/^(\S+) allows mate \((\S+)\)\. Try again\.$/.exec(T))){nWhy++;const a=mk(p,m);const r=legal(a).find(x=>san(a,x)===mm[2]);if(mm[1]!==S||!r||!isMate(mk(a,r)))untrue.push(T);}
        else if((mm=/^(\S+) (hangs|drops) the (pawn|knight|bishop|rook|queen) \((\S+)\)\. Try again\.$/.exec(T))){nWhy++;const a=mk(p,m);const r=legal(a).find(x=>san(a,x).replace(/[+#]$/,'')===mm[4].replace(/[+#]$/,''));
          const v=r&&target(a,r);const nameOf={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen'};
          // true when: the reply is legal, it takes a white piece of the kind named, on the square just moved to (hangs) or another (drops), and the taker is worth less or nothing takes back
          const okk=mm[1]===S&&!!r&&!!v&&v.c==='w'&&nameOf[v.t]===mm[3]&&((mm[2]==='hangs')===(to(r)===to(m)))&&(VAL[mover(a,r).t]<VAL[v.t]||!legal(mk(a,r)).some(x=>to(x)===to(r)));
          if(!okk)untrue.push(T);}
        else if(T==='Not '+S+'. '+row.miss){nMiss++;}
        else if(/^\S+ (?:gives up|only trades) /.test(T)){nWhy++;if(!swapped(T,S,p,mk(p,m),m))untrue.push(T);}   /* PZ22 */
        else other.push(S+' -> '+T);}
      L.say(wrongs.length>0&&bare.length===0,g+'TC-R246a '+nm+': each of its '+wrongs.length+' legal wrong moves, played, shows a reason or the card\'s own line - never the bare fixed line ('+bare.length+' bare)',bare.slice(0,6));
      L.say(other.length===0&&nWhy+nMiss===wrongs.length-bare.length,g+'TC-R246a '+nm+': every wrong-move line is one of the known forms - a mate allowed, a piece hung or given up for less, an even swap, or "Not <move>. <the card\'s line>" ('+nWhy+' from the board, '+nMiss+' the card\'s line)',other.slice(0,4));
      L.say(hasFn&&drift.length===0,g+'TC-R246g '+nm+': the line on screen for each of its '+wrongs.length+' wrong moves is exactly the shipped tacWrongLine for that move ('+drift.length+' differ)',drift.slice(0,3));
      L.say(untrue.length===0,g+'TC-R246a '+nm+': every line that names a mate or a piece hung is true of the board (the reply is legal and mates, or takes that piece there for profit)',untrue.slice(0,4));
      L.say(cut.length===0&&maxH>0,g+'TC-R246a '+nm+': the wrong-move line is wholly inside its box on every one of them (tallest '+maxH+'px)',cut.slice(0,4));
      // TC-R262 (batch 13, his Desk answer to q23: "Longer, friendlier wrong try lines"): the card's line is the longer one, the box keeps its place, and only a short phone draws it smaller
      L.say(typeof row.miss==='string'&&row.miss.length>=80&&/^(Have another look|Have a look around|Look again|Look for|Every|There is|The g6|Two)\b/.test(row.miss),g+'TC-R262 '+nm+': the card\'s wrong-try line is the longer, friendlier one ('+(row.miss||'').length+' characters, at least 80)',row.miss);
      L.say(jumped.length===0&&nMiss>0,g+'TC-R262 '+nm+': while a wrong-try line shows, the board, the card box and the button row stay exactly where they were and the page does not scroll ('+nMiss+' card lines shown)',jumped.slice(0,3));
      // #553 (his Q68 pick, 23 Nov 2026: "on short phones the lines stay at full size and the same text ... no 11.5px text"): this line read 'on a short phone the
      // line may be drawn smaller to fit, never below 11.5px'; it is now the same pin as on his phone, at every size - never shrunk, so nothing is drawn at 11.5px
      L.say(shrunk.length===0&&tiny.length===0&&minFs<99,g+'TC-R262 '+nm+': the wrong-try line is drawn at the box\'s own size on every wrong move, on every phone (never shrunk; smallest '+minFs+'px)',shrunk.slice(0,4));
      // TC-R298 [#553 Q68 'A more button'; RE-KEYED batch 18 LY26, his 'Yes, as drawn' on picture H]: the line is in the white bubble now, so no chip opens it:
      // it is drawn whole there, or the bubble's text scrolls to its last word, and it is over no square of the board. TC-R299: no faded sliver - while a line
      // shows, the card box under it does not fade and no line of it is drawn part in, part out. (TC-R412, the chip's room under the last line only, went with
      // the wrong-try line's chip; the task's more tap keeps that rule and gate 433 TC-LY21g3d reads it.)
      L.say(moreBad.length===0&&wrongs.length>0,g+'TC-R298 '+nm+': on each wrong move the whole line is in the white bubble - drawn whole, or scrolling to its last word - and over no square of the board ('+nScroll+' of '+wrongs.length+' scroll)',moreBad.slice(0,3));
      L.say(sliverBad.length===0&&wrongs.length>0,g+'TC-R299 '+nm+': while a wrong-try line shows, the card box does not fade and no line of it is drawn part inside, part outside it (no sliver)',sliverBad.slice(0,3));
      if(L.geoIs(geo,CUT[0],CUT[1]))nScrollAll+=nScroll;
      if(L.geoIs(geo,375,761))L.say(nScroll===0,g+'TC-R298 '+nm+': on his phone every wrong-try line is drawn whole, none scrolls ('+nScroll+')',nScroll);
      // a tap that is no legal move
      let ill=null;const lg=legal(p);for(let r=0;r<8&&!ill;r++)for(let c=0;c<8&&!ill;c++){const q=p.board[r][c];if(!q||q.c!=='w')continue;for(let R=0;R<8&&!ill;R++)for(let C=0;C<8&&!ill;C++){const t=p.board[R][C];if(t&&t.c==='w')continue;if(!lg.some(m=>m.fr===r&&m.fc===c&&m.tr===R&&m.tc===C))ill=[sqn(r,c),sqn(R,C)];}}
      await click(b,ill[0]);await click(b,ill[1]);s=await readTac(b);
      L.say(typeof row.miss==='string'&&s.wrong==='That piece cannot move there. '+row.miss&&s.wrongIn===true,g+'TC-R246a '+nm+': a tap that is no legal move ('+ill[0]+' to '+ill[1]+') says so, with the card\'s own line, inside its box',{shown:s.wrong,inBox:s.wrongIn});
      {moreBad.length=0;sliverBad.length=0;moreCheck('the tap that is no legal move',s);
        L.say(moreBad.length===0&&sliverBad.length===0,g+'TC-R298 '+nm+': on the tap that is no legal move the whole line is in the bubble too, and no sliver shows in the card box',moreBad.concat(sliverBad).slice(0,3));}
      {const [ir,ic]=rc(ill[0]),[jr,jc]=rc(ill[1]);const F=(()=>{try{return hasFn?E.tacWrongLine(row,p,ir,ic,jr,jc):null;}catch(e){return 'THREW '+(e&&e.message||e);}})();
        L.say(hasFn&&typeof row.miss==='string'&&F==='That piece cannot move there. '+row.miss,g+'TC-R246f '+nm+': the shipped tacWrongLine, in node, answers the same tap that is no legal move with "That piece cannot move there. <the card\'s line>"',F);
        L.say(hasFn&&s.wrong===F,g+'TC-R246g '+nm+': the line on screen for that tap is exactly what the shipped function returns',{shown:s.wrong,fn:F});}
      // TC-R246b: the claims, each against the position
      const x={p,key,a:mk(p,key),row};const claims=TCL[row.motif]||[];
      L.say(claims.length>=3&&claims.some(c=>c[0]==='miss'),g+'TC-R246b '+nm+': DENOMINATOR this gate holds '+claims.length+' claims for the card, its wrong-try line among them',claims.length);
      for(const [field,re,test] of claims){const txt=row[field];let ok=false,err='';const says=typeof txt==='string'&&re.test(txt);if(says){try{ok=!!test(x);}catch(e){err=String(e&&e.message||e);}}
        L.say(says&&ok,g+'TC-R246b '+nm+' '+field+': '+(says?'"'+re.source.replace(/\\(.)/g,'$1').replace(/^\^|\$$/g,'')+'" is true of the position':'the card no longer says the sentence this claim was checked for (re-check the new words against the board)'),err||(says?row.fen:txt));}
      // after all that, the key move still solves it, and the answer on screen is the row's explanation. RE-KEYED batch 18 TS6 (jobs/tactics-plays-the-win-out-2026-12-23): a card whose gain
      // comes a move later plays Black's reply by itself and asks for the follow-up, and the explanation comes after that one (gate 465 reads the moves between)
      const fin=row.then||row;await click(b,row.from);await click(b,row.to);if(row.then){await b.settle(900);await click(b,row.then.from);await click(b,row.then.to);}await b.settle(120);s=await readTac(b);
      L.say(s.ans==='\u2713 '+fin.san+', correct! '+row.explain.replace(/\s+/g,' ').trim(),g+'TC-R246a '+nm+': after every wrong try the key move '+row.san+(row.then?' and its follow-up '+fin.san+' are':' is')+' accepted and the explanation on screen is the row\'s',s.ans);
      await b.tapCt('tactics-next',250);
    }
    if(!LOOK&&L.geoIs(geo,CUT[0],CUT[1]))L.say(nScrollAll>0,g+'TC-R298 DENOMINATOR at '+CUT.join('x')+' some wrong-try lines are longer than the room over the board and scroll in their bubble ('+nScrollAll+')',nScrollAll);
    // ── Strategy: every card ──
    /* RE-KEYED batch 18, B14, 24 Dec 2026 [PZ14 with LY26, two jobs that met in this line]: Next is switched off on the last motif (PZ14, his pick A on question 259), so the loop's last tap
       leaves card 13 up with its answer open; and since LY26 the answer is the white bubble OVER THE CARD, the Tactics and Strategy switch under it. The tap on Strategy landed on the bubble, the
       two first Strategy lines read the Tactics card and the gate stopped on a strat-next that was not there. The answer is closed by its x first, as a player does, and the tab's arrival is a line of its own. */
    {const x=b.page.locator('button[aria-label="Close the answer"]').last();if(await x.isVisible().catch(()=>false)){const q=await x.boundingBox();await b.page.mouse.click(q.x+q.width/2,q.y+q.height/2);await b.settle(300);}}
    await b.tapText(/^Strategy$/);await b.settle(400);
    {const s0=await readTac(b);if(!L.say(s0.kind==='tactics-strat-text',g+'TC-R246d PRECONDITION the Strategy tab is up after the last Tactics card, its answer closed by its x (the card on screen is "'+s0.head+'")',{kind:s0.kind,head:s0.head})){await b.close();continue;}}
    for(let i=0;i<STR.length;i++){const row=STR[i];const nm='Strategy "'+row.title+'"';const p=P(row.fen);p._fen=row.fen;
      const s=await readTac(b);
      L.say(s.kind==='tactics-strat-text'&&s.head===row.title&&s.parts.length===2&&s.parts[0]==='👀 '+row.look&&s.parts[1]===row.text&&(s.cnt==null||s.cnt===cntW('Idea',i+1,STR.length)),g+'TC-R246d '+nm+': the screen shows the card\'s title, look line and text as the row has them',{head:s.head,parts:s.parts});
      const bm=boardMatches(s.cells,row.fen);L.say(bm==='',g+'TC-R246d '+nm+': the board on screen is the row\'s position, square by square'+(bm?' ('+bm+')':''),row.fen);
      /* TC-R299 on a STRATEGY card [batch 18, B14, 24 Dec 2026; no gate read it]: the eyes line and the lesson's line under the switch are whole or not drawn - at 320x520 the eyes
         line was drawn with its foot cut, by the same sum as the task */
      L.say(Array.isArray(s.sliver)&&s.bodyWhole>=1&&s.sliver.length===0,g+'TC-R299 '+nm+': no line of the card box is drawn part inside, part outside it (no sliver), and under its switch '+s.bodyWhole+' line(s) are drawn whole',s.sliver);
      if(i===0)cardAsWas(geo,g,nm,s);
      const claims=SCL[row.title]||[];
      L.say(claims.length>=1,g+'TC-R246c '+nm+': DENOMINATOR this gate holds '+claims.length+' claim(s) for the card',claims.length);
      for(const [field,re,test] of claims){const txt=row[field];let ok=false,err='';const says=typeof txt==='string'&&re.test(txt);if(says){try{ok=!!test(p);}catch(e){err=String(e&&e.message||e);}}
        L.say(says&&ok,g+'TC-R246c '+nm+' '+field+': '+(says?'"'+re.source.replace(/\\(.)/g,'$1')+'" is true of the position':'the card no longer says the sentence this claim was checked for (re-check the new words against the board)'),err||(says?row.fen:txt));}
      await b.tapCt('strat-next',220);
    }
    /* RE-KEYED batch 18 PZ14 (jobs/next-stops-at-the-last-puzzle-2026-12-23, his pick A on question 259, 23 Dec): Next is switched off on the last card, so the loop's last tap leaves
       it up, and Previous goes one back; it read 'Next past the last card comes round to the first, and Previous goes back to the last' (gate 463 holds both ends) */
    const back=await readTac(b);await b.tapCt('strat-prev',220);const last=await readTac(b);
    L.say(back.head===STR[STR.length-1].title&&last.head===STR[STR.length-2].title,g+'TC-R246d Strategy: a tap on Next on the last card leaves it up, and Previous goes back to the one before it',{afterNext:back.head,afterPrev:last.head});
    L.say(b.errs.length===0,g+'TC-R246d no page error while every card was played',b.errs.slice(0,3));
    await b.close();
  }
  // ── TC-R246e: SIDEWAYS (a short phone turned, 568x320) the column beside the board has no spare height, so the line must not move anything ──
  if(!process.env.CT_G175_NO_SIDEWAYS){const g='sideways568x320 ';
    const b=await L.launch({geo:L.geoKey({w:568,h:320,safe:'',label:'568x320'}),name:'g175-side'});await b.open();let reached=true;try{await D.states['tactics'](b);await b.settle(900);}catch(e){reached=false;}
    const rd=()=>b.page.evaluate(()=>new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>{const q=document.querySelector('[data-ct="tactics-board"]');const bd=q?q.getBoundingClientRect():null;
      /* RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H2]: sideways too the line is in the white bubble, over the card in the column (it scrolled inside a 40 slot) */
      const w=[...document.querySelectorAll('[role=dialog]')].filter(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)').find(e=>/^Not /.test((e.textContent||'').replace(/\s+/g,' ').trim()))||null;
      let sc=w?[w,...w.querySelectorAll('*')].find(e=>/(auto|scroll)/.test(getComputedStyle(e).overflowY)):null;const sr=sc?sc.getBoundingClientRect():null;const rg=document.createRange();if(sc)rg.selectNodeContents(sc);const wr=sc?[...rg.getClientRects()].filter(r=>r.width>1&&r.height>1)[0]:null;
      /* RE-KEYED [#557 B6, TS3]: by the word or, now they are icons, by the name */const btns=[...document.querySelectorAll('button')].filter(x=>/^(Hint|Show answer)$/.test((x.textContent||'').trim()||x.getAttribute('aria-label')||'')).map(x=>{const r=x.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)].join(',');});
      const root=document.getElementById('root');
      res({board:bd?[Math.round(bd.left),Math.round(bd.top),Math.round(bd.width)].join(','):null,wrong:w?(w.textContent||'').replace(/\s+/g,' ').trim():null,startSeen:(wr&&sr)?(wr.top>=sr.top-0.5&&wr.top<sr.bottom):null,btns:btns.join(' | '),nb:btns.length,onScreen:btns.length>0&&[...document.querySelectorAll('button')].filter(x=>/^(Hint|Show answer)$/.test((x.textContent||'').trim()||x.getAttribute('aria-label')||'')).every(x=>x.getBoundingClientRect().bottom<=innerHeight+0.5),scroll:root?root.scrollHeight-root.clientHeight:null});}))));
    const s0=reached?await rd():{};
    if(L.say(reached&&s0.nb===2&&!!s0.board,g+'TC-R246e PRECONDITION Tactics is on screen sideways with its board and its Hint and Show answer buttons',s0)){
      const moved=[],unseen=[];let n=0;
      for(let i=0;i<TAC.length;i++){const row=TAC[i];const p=P(row.fen);const key=legal(p).find(m=>from(m)===row.from&&to(m)===row.to);const before=await rd();let got=null;
        for(const m of legal(p).filter(m=>!(from(m)===row.from&&to(m)===row.to)).slice(0,8)){await click(b,from(m));await click(b,to(m));const s=await rd();if(s.wrong==='Not '+san(p,m)+'. '+row.miss){got=s;break;}}
        if(got){n++;if(got.board!==before.board||got.btns!==before.btns||got.onScreen!==true||got.scroll>0)moved.push(row.motif+': board '+before.board+' -> '+got.board+', buttons '+before.btns+' -> '+got.btns+', page scroll '+got.scroll);if(got.startSeen!==true)unseen.push(row.motif);}
        await b.tapCt('tactics-show',150);await b.tapCt('tactics-next',200);}   /* RE-KEYED [#557 B6, TS3 - his picture F]: sideways Hint and Show answer are icon buttons (named, no words) and Next motif is the motif row's, so they are found by name and by their hooks; the words this read are gone by design (gate 402 TC-TS3d) */
      L.say(n===TAC.length,g+'TC-R246e DENOMINATOR the card\'s own wrong-try line was shown on all '+TAC.length+' cards ('+n+')',n);
      L.say(moved.length===0,g+'TC-R246e while the line shows, the board and the Hint and Show answer buttons stay exactly where they were, on screen, and the page does not scroll',moved.slice(0,3));
      L.say(unseen.length===0,g+'TC-R246e the line starts at the top of its bubble (its first line is on screen; what does not fit scrolls inside the bubble)',unseen);}
    await b.close();}
},'175-tactics-strategy-claims-hold');
