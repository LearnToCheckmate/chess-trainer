// regress/156-lesson-stages.js   THE STAGE LESSON: a technique taught as stages, each move judged on the board by the stage's own test.
// #550, jobs/lessons-teach-the-finish-not-the-method-2026-09-24 (its remainder: "the lesson schema still cannot express a technique: one
// fixed line, with no stages, no progress test and no free defender"). Built in its smallest checkable form: a `stages` field in
// lessons.js, the stage player in chess.jsx (stageBox / stageVerdict / stageHint / stageMove), and ONE worked example, "Queen Mate: the
// Box Method" (king and queen against king). Two Bishops was not taken: its free-defender engine test is calibrated on a 300ms search and
// falsely rejects correct engine moves on this machine, so it cannot carry a test that must be reliable. TC-LS-070..074.
//
// WHAT IT GUARDS
//   TC-LS-070 (node) the schema: exactly one lesson carries `stages`, it is the worked example, every stage has a name, a goal, a rule, a
//             keep list of known tests and a done test, and the last stage's done is mate. No other lesson changes format.
//   TC-LS-071 (node) the progress test, PINNED TO THE BOARD rather than to the code under test: after 1.Qe4 the king's box is exactly the
//             twelve squares listed below (read off the board by hand: files a-d, ranks 5-8, less the queen's diagonal b7, c6, d5 and a8),
//             and the gate's own flood (written here, not read from chess.jsx) agrees with stageBox on every position of the book line and of
//             the refusal positions. The book line replays: every white move passes its stage, every black move is the reply the app's
//             defender actually gives, stage 1 closes at 6.Kc4 (ply 11) and 7.Qb4 mates. A non-book move (2.Ke2) passes; 2.Qe2 is refused
//             because the box grows 12 -> 20; in stage 2, Qd5 is refused because the king can reach b2, off the edge; and where NO move can
//             keep the rule the rule is relaxed rather than leaving the learner without a move.
//   TC-LS-072 (browser, 375x761) a flawless run that leaves the book on move 2 (Ke2 for Kd2) is ACCEPTED move after move, the lone king
//             answers with legal moves of its own, stage 2 opens on screen, the run mates and banks the day.
//   TC-LS-073 (browser, 375x761) the refusals, with their reasons as the board shows them: 2.Qe2 "its box grows from 12 squares to 20",
//             stage 2's Qd5 "it can reach b2", Qc5 stalemate; the board does not move on any of them, and the run banks nothing. Off the
//             book the hint paints the stage's own move (Kd3 after 2.Ke2 Kd6).
//   TC-LS-075 THE FAILURE LINE IS PART OF THE LESSON (the job's theFailureLineIsPartOfTheLesson: "a technique lesson should show what
//             goes WRONG, not only the line that works"). (node) stageEscape gives, for every stage refusal from the two refusal positions
//             (after 1.Qe4 Kc5 and after 6.Kc4 Ka4), a LEGAL king move in the refused position, and its claim holds against the gate's own
//             flood: a king that "stands on" a square stands on one the old box did not hold (or off the rim, for an edge refusal), and a
//             square it is "heading for" is in the new box and was won by the refused move; 2.Qe2 -> Kd5 and stage 2's Qd5 -> Ka3 heading
//             for b2 are pinned. (browser, 375x761) the refusal's note names that line, the board PLAYS it - the refused move, then the king's
//             step, two distinct positions - and goes back to the position before the refusal, where the next move is taken as before.
//   TC-LS-077 [batch 17 B4, LS5; the job's theFailureLineIsPartOfTheLesson: "a technique lesson carries at least one named failure line
//             with the reason it fails"] (node) the worked example - and only it - carries fails: each has a name, a why and a line that is
//             legal from the lesson's own fen with one note a ply, and the 'Stalemate' line really ends in stalemate (getStatus), the white
//             side to blame. (browser, 375x761) the lesson's More sheet shows 'What goes wrong' with a '▶ Stalemate' button; it plays the line
//             from the lesson's position (not the standard start: the board ends with exactly three pieces, on a5, c6 and c3) to the note
//             that says why it is a draw; and 'Now I'll try it' after it practises the LESSON (stage 1's text, the start position), never the
//             failure line.
//   TC-LS-079 [batch 17 LS5, his Desk 195 B] (browser, 375x761) a move that grows the box by at most 2 while the queen holds the king is ACCEPTED
//             with a note naming the growth: 2.Qe6 after 1.Qe4 Kc5 (12 -> 14); 2.Qe2 (12 -> 20) is still refused with the way out (TC-LS-073).
//   TC-LS-080 [batch 17 B6, LS5; Kunal's Desk 194 B, 15 Dec 2026: "convert King and Rook Mate and Two Bishops Mate to stages"] TWO BISHOPS
//             MATE AS STAGES, converted in place, with a king that picks its own replies (from the engine then; from the exact table since LS24,
//             #557). (node) the lesson says defender:'exact' and has its book, and carries two stages that keep only 'net' and close on 'corner', then mate; no lesson without
//             a king on the table keeps 'net'; on the book line stage 1 closes at 8.Bh4+ (ply 15), the first white move after which the box is
//             in a corner by the gate's OWN corner (a8 b8 c8), and stageCorner agrees with the gate on every book position; a box on the edge
//             but not in a corner (7.Kc6 in a measured engine game) leaves the stage open; the failure line 'Stalemate in the corner' follows
//             the book to 10...Ka8 and ends 11.Be5 stalemate, which freeSyncVerdict refuses, while the book's 11.Bb7+ is kept. (browser,
//             375x761) practice opens on stage 1's goal; Be5 is answered through the table's path ('the king is thinking'), not the
//             centre-seeking king's ('is moving'); the More sheet's 'Stalemate in the corner' plays from the lesson's own position to its
//             reason (four pieces on a8 a6 b6 e5); 'Now I'll try it' after it practises the lesson. Gate 503 (TC-LS-503g) checks the
//             stage closing inside whole runs (until LS24 that was gate 84's, against the engine). Two Bishops Mate is added to B4's STAGED list (TC-LS-070, TC-LS-077).
//   TC-LS-074 (browser, 375x761) THE OLD LESSONS PLAY AS BEFORE: King & Pawn: the 6th Rank (scripted, no stages) opens practice with no stage text,
//             refuses the good non-book Kd6 with the board unmoved, and accepts its book Ke6. (Until batch 18 LS17 this line read King & Queen Mate,
//             which has stages and a king of its own now, gate 459.) CT_G156_ONLY=<case id> runs the node half and that case's browser blocks alone.
//
// CONTROLS: CT_APP trial bundles (one change each to chess.jsx), CT_SRC for the node layer, CT_LESSONS for the schema lines. Every one of
// the 32 assertions is red under at least one record below. Baseline on the trial ecbe2f65a71a (chess.jsx 88ca01b7a240 = 16e5a75): 32 pass /
// 0 fail, twice. Under the scripted controls (NC1, NC5) the TC-LS-073 lines read "not legal here": the gate's player follows the lone king's
// answers from the note, and a scripted run prints none, so the board it tracks stops - red for the right cause (no stage play), named here.
// CONTROL-RECORD: 68b829c 2026-11-13 total=22 red=14 scope=trial:64d439092772 how=NC5 THE SUBJECT REMOVED: the branch tip e28dc81's app.js and chess.jsx (CT_SRC) before the stage player - TC-LS-071 PRECONDITION red (no stage functions, so its ten node lines do not run, hence total 22), every TC-LS-072 and TC-LS-073 line red; the lesson practises as a script
// CONTROL-RECORD: 68b829c 2026-11-13 total=32 red=13 scope=trial:72f90331de97 how=NC1 startPractice's _stg forced false, so the stage lesson practises the script - every TC-LS-072 line and every TC-LS-073 line red (Ke2 refused as not the line, no stage note, no hint Kd3)
// CONTROL-RECORD: 68b829c 2026-11-13 total=32 red=7 scope=trial:0754f9e44185+env:CT_SRC=nc2.jsx how=NC2 stageKeepFail returns null (both keep tests off), bundle and CT_SRC - TC-LS-071 Qe2 refused / Qd5 refused / relaxed red, TC-LS-073 Qe2 ACCEPTED ("Its box: 20 squares") and the run's later lines red
// CONTROL-RECORD: 68b829c 2026-11-13 total=32 red=2 scope=trial:69051aa642a0 how=NC3 the OLD LESSONS CHANGE FORMAT: every lesson with a fen practises free (on: ...||!!op.fen) - TC-LS-074 Qd3 accepted in King & Queen Mate, and its book Qd8 never reached
// CONTROL-RECORD: 68b829c 2026-11-13 total=32 red=1 scope=trial:8435816ec142 how=NC7 the stage intro is written into every lesson's practice - TC-LS-074 "no stage text" red in King & Queen Mate
// CONTROL-RECORD: 68b829c 2026-11-13 total=32 red=1 scope=trial:7afe84df0fad how=NC6 a stage refusal no longer marks the run (learnRepRef miss) - TC-LS-073 "banks nothing" red: the run with two stage refusals banked a day
// CONTROL-RECORD: 68b829c 2026-11-13 total=32 red=3 scope=env:CT_LESSONS=nc4-lessons.js how=NC4 lessons.js with stages added to King & Queen Mate and the worked example's stage 1 rule removed - all three TC-LS-070 schema lines red
// CONTROL-RECORD: 68b829c 2026-11-13 total=32 red=4 scope=env:CT_LESSONS=none.js how=NC11 a lessons path that does not exist - TC-LS-070 PRECONDITION red and the three schema lines with it
// CONTROL-RECORD: 68b829c 2026-11-13 total=32 red=5 scope=env:CT_SRC=nc8.jsx how=NC8 stageBox floods orthogonally only - TC-LS-071 the twelve-square pin, the gate's-flood agreement (4 of 7), Ke2 passes, Qe2 12->20 and the relaxed line red
// CONTROL-RECORD: 68b829c 2026-11-13 total=32 red=1 scope=env:CT_SRC=nc9.jsx how=NC9 freeFallbackReply plays the first legal move - TC-LS-071 "every black move is the defender's reply" red (ply 2 Kc7)
// CONTROL-RECORD: 68b829c 2026-11-13 total=32 red=1 scope=env:CT_SRC=nc10.jsx how=NC10 freeSyncVerdict's stalemate arm removed - TC-LS-071 "Qc5 is refused as stalemate" red
// CONTROL-RECORD: 68b829c 2026-11-13 total=32 red=1 scope=env:CT_SRC=nc12.jsx how=NC12 stageEdge always false - TC-LS-071 "stage 1 closes at 6.Kc4" red (closedAt null)
// CONTROL-RECORD: 68b829c 2026-11-13 total=32 red=3 scope=env:CT_SRC=nc13.jsx how=NC13 the box keep refuses an equal box (>= for >) - TC-LS-071 book line passes (ply 3 relaxed), Ke2 passes and Qe2 refused red
// CONTROL-RECORD: d1db502 2026-11-13 total=26 red=5 scope=trial:8c042255bfce+env:CT_SRC=chess.jsx@d1db502 how=TC-LS-075 THE SUBJECT REMOVED: the tree before the failure line (no stageEscape, no replay) - TC-LS-071 PRECONDITION red (stageEscape missing, so the node lines do not run, hence total 26) and all four browser TC-LS-075 lines red (no way out in the note, the board never moves); on ca983e6d2945 39 pass, 0 fail
// CONTROL-RECORD: d1db502 2026-11-13 total=39 red=2 scope=trial:ca983e6d2945+env:CT_SRC=nc-esc2.jsx how=stageEscape counts EVERY square of the new box as won and prefers the step AWAY from the centre - TC-LS-075's 43-refusal claim check red (Qb7 -> Kd6 'stands on' a square the old box held) and the 2.Qe2 -> Kd5 pin red (Kb6). Counted with it: the won-set mutation ALONE stays green (39/0) - in these two positions the centre-most step always lands on a won square anyway, so that half is not shown able to fail by itself
'use strict';
const L=require('../lib');
const D=require('../drive/lesson');
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..','..');
const NAME='Queen Mate: the Box Method';
const START='8/8/3k4/8/8/8/8/4K2Q w - - 0 1';
const BOOK=['Qe4','Kc5','Kd2','Kd6','Kc3','Kc5','Qe6','Kb5','Qd6','Ka5','Kc4','Ka4','Qb4#'];
const BOX_QE4=['a5','a6','a7','b5','b6','b8','c5','c7','c8','d6','d7','d8'];
// batch 17 B4 (jobs/lessons-teach-the-finish-not-the-method-2026-09-24 work item 3, Kunal's B on Desk 194): THE SECOND STAGE LESSON, King & Rook Mate.
const KR='King & Rook Mate',KR_START='8/8/4k3/8/4K3/8/8/R7 w - - 0 1';
const KR_BOOK=['Ra6+','Kd7','Rf6','Ke7','Ke5','Kd7','Re6','Kc7','Rd6','Kb7','Ke6','Kc7','Kd5','Kb7','Rc6','Kb8','Kd6','Kb7','Kd7','Kb8','Rc7','Ka8','Kc6','Kb8','Kb6','Ka8','Rc8#'];
// read off the board by hand: after 1.Ra6+ the king is held on the 7th and 8th ranks, and the a-file takes a7 and a8
const BOX_RA6=['b7','b8','c7','c8','d7','d8','e7','e8','f7','f8','g7','g8','h7','h8'];
const TB='Two Bishops Mate';
const STAGED=[NAME,KR,TB,'Two-Rook Checkmate','King & Queen Mate'];   // batch 17 B6 (LS5, Desk 194 B): Two Bishops Mate converted in place, TC-LS-080; batch 18 LS17: Two-Rook Checkmate (gate 458) and King & Queen Mate (gate 459), whose king answers from an exact table
const FAILED=STAGED.concat(['Rook & Knight Mate','Bishop & Knight Mate']);   // batch 18 LS17: the lessons that carry a named failure line - every stage lesson, and the two knight mates, which have no stages (gates 460 and 461)
// LS5 (batch 17): the lessons that carry stages and failure lines. The Box Method is the worked example; Two Bishops Mate was converted
// in place by B6 (Desk 194 B) and has a king that picks its own replies (TC-LS-080).
const TB_START='8/8/4k3/8/3BK3/8/4B3/8 w - - 0 1';
const TB_BOOK=['Be5','Kd7','Kd5','Kc8','Kd6','Kb7','Kc5','Kc8','Bb5','Kb7','Bg3','Kc8','Kb6','Kd8','Bh4+','Kc8','Bf6','Kb8','Ba6','Ka8','Bb7+','Kb8','Be5#'];
// the gate's own corner (written from the stage goal, not read from stageCorner): the box non-empty, on the rim, inside one corner's 3x3 block
const ownCornerSq=(bx)=>bx.length>0&&['a1','a8','h1','h8'].some(k=>bx.every(q=>/^[ah]|[18]$/.test(q)&&Math.abs(q.charCodeAt(0)-k.charCodeAt(0))<=2&&Math.abs(+q[1]-(+k[1]))<=2));
function tbHelpers(){const E=require('../engine-extract.js');const src=fs.readFileSync(process.env.CT_SRC||path.join(ROOT,'chess.jsx'),'utf8').split('\n');
  const want=['freeHangs','freeSyncVerdict','stageBox','stageRim','stageEdge','stageCorner','stageDone','stageNext'];const out={};
  const starts=[];for(let i=0;i<src.length;i++)if(/^(async\s+function|function|const|let|var)\s/.test(src[i]))starts.push(i);
  for(let s=0;s<starts.length;s++){const m=/^(?:function|const)\s+([A-Za-z_$][\w$]*)/.exec(src[starts[s]]);if(m&&want.includes(m[1]))out[m[1]]=src.slice(starts[s],s+1<starts.length?starts[s+1]:src.length).join('\n');}
  if(want.some(n=>!out[n]))return {missing:want.filter(n=>!out[n])};
  return {H:new Function('opp','isAttacked','FILES','getStatus','getLegal','findKing','makeMove',want.map(n=>out[n]).join('\n')+'\nreturn {'+want.join(',')+'};')(E.opp,E.isAttacked,E.FILES,E.getStatus,E.getLegal,E.findKing,E.makeMove)};}

function stageHelpers(){
  const E=require('../engine-extract.js');
  const src=fs.readFileSync(process.env.CT_SRC||path.join(ROOT,'chess.jsx'),'utf8').split('\n');
  const want=['freeHangs','freeSyncVerdict','freeFallbackReply','stageBox','stageRim','stageEdge','stageKeepFail','stageVerdict','stageEscape','stageHint','stageIntro','stageKey'];const out={};
  const starts=[];for(let i=0;i<src.length;i++)if(/^(async\s+function|function|const|let|var)\s/.test(src[i]))starts.push(i);
  for(let s=0;s<starts.length;s++){const m=/^(?:function|const)\s+([A-Za-z_$][\w$]*)/.exec(src[starts[s]]);if(m&&want.includes(m[1]))out[m[1]]=src.slice(starts[s],s+1<starts.length?starts[s+1]:src.length).join('\n');}
  if(want.some(n=>!out[n]))return {missing:want.filter(n=>!out[n]),E};
  const code=want.map(n=>out[n]).join('\n')+'\nreturn {'+want.join(',')+'};';
  const H=new Function('opp','isAttacked','FILES','getStatus','getLegal','findKing','makeMove',code)(E.opp,E.isAttacked,E.FILES,E.getStatus,E.getLegal,E.findKing,E.makeMove);
  return {H,E};
}
const sanOf=(E,g,m)=>E.toSAN(g,m,E.applyMove(g.board,m));
const bySan=(E,g,san)=>E.getLegal(g).find(m=>E.cleanSAN(sanOf(E,g,m))===E.cleanSAN(san))||null;
const sqs=(E,m)=>[E.FILES[m.fc]+(8-m.fr),E.FILES[m.tc]+(8-m.tr)];
// THE GATE'S OWN BOX: every square the black king can step to, square by square, that no white piece attacks with the king lifted off.
// Written here from the definition so stageBox is checked against something that is not itself.
function ownBox(E,board){const b=board.map(r=>r.slice());let k=null;for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(b[r][c]&&b[r][c].c==='b'&&b[r][c].t==='k'){k=[r,c];b[r][c]=null;}
  const ok=(r,c)=>!b[r][c]&&!E.isAttacked(b,r,c,'w');const seen={},res=[];const st=[k];seen[k[0]*8+k[1]]=1;if(ok(k[0],k[1]))res.push(k);
  while(st.length){const [r,c]=st.pop();for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){const nr=r+dr,nc=c+dc;if(nr<0||nr>7||nc<0||nc>7||seen[nr*8+nc])continue;seen[nr*8+nc]=1;if(ok(nr,nc)){res.push([nr,nc]);st.push([nr,nc]);}}}
  return res.map(([r,c])=>'abcdefgh'[c]+(8-r)).sort();}
const loadLessons=()=>{const LP=process.env.CT_LESSONS||path.join(ROOT,'lessons.js');try{const ctx={};new Function('window',fs.readFileSync(LP,'utf8'))(ctx);const C=ctx.CTLESSONS;return [].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]);}catch(e){return [];}};

// ── page helpers ──
const position=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  if(!g)return null;const h=(s)=>{let x=5381;for(let i=0;i<s.length;i++)x=((x*33)^s.charCodeAt(i))>>>0;return x.toString(36)[0];};
  return [...g.children].slice(0,64).map(k=>{const im=k.querySelector('img');return im?h(im.getAttribute('src')||''):'.';}).join('');});
const hintSquares=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  if(!g)return null;const kids=[...g.children].slice(0,64);const bl=kids[56]?(kids[56].innerText||''):'',br=kids[63]?(kids[63].innerText||''):'';
  const flip=/h/.test(bl)&&!/a/.test(bl)?true:(/a/.test(br)&&!/h/.test(br)?true:false);
  const nm=(i)=>{const c=i%8,rw=Math.floor(i/8);const f=flip?7-c:c,r=flip?rw:7-rw;return String.fromCharCode(97+f)+(r+1);};
  const out=[];kids.forEach((k,i)=>{if([...k.children].some(d=>d.style&&d.style.background==='rgba(255, 200, 30, 0.75)'))out.push(nm(i));});return out.sort();});
const learnDays=(b,name)=>b.page.evaluate((n)=>{try{const p=JSON.parse(localStorage.getItem('ct_learnprog')||'{}');const c=p[n];return c&&Array.isArray(c.days)?c.days.length:0;}catch(e){return -1;}},name);
// Tap one white move and wait until the lone king has answered (the note stops saying it is moving), or a refusal shows.
async function tapMove(b,E,g,m){const [f,t]=sqs(E,m);await b.move(f,t,150);let n='';for(let i=0;i<40;i++){n=(await D.noteText(b))||'';if(!/is moving/.test(n))break;await b.page.waitForTimeout(150);}await b.settle(200);return n;}
async function openPractice(b,re){await D.openLesson(b,'Endgames',re);await D.startDemoPaused(b);await D.toEnd(b);await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,700);await D.ready(b);}

L.run(async()=>{
  const X=stageHelpers();const E=X.E;
  // ════════ TC-LS-070: the schema ════════
  {const all=loadLessons();const st=all.filter(o=>o&&o.stages!=null);const op=st.find(o=>o.name===NAME);
   L.say(all.length>100,'TC-LS-070 PRECONDITION lessons.js loads ('+all.length+' lessons)');
   /* batch 17 B4 (Desk 194 B, "the mates first"): King & Rook Mate is the second stage lesson; Two Bishops and the king-and-pawn lessons are not yet */
   L.say(st.length===STAGED.length&&STAGED.every(n=>st.some(o=>o.name===n)),'TC-LS-070 exactly '+STAGED.length+' lessons carry stages, and they are '+STAGED.map(n=>'"'+n+'"').join(' and ')+' - no other lesson changes format',st.map(o=>o.name));
   const okSt=!!op&&Array.isArray(op.stages)&&op.stages.length>=2&&op.stages.every(s=>s&&s.name&&s.goal&&s.rule&&Array.isArray(s.keep)&&s.keep.length&&s.keep.every(k=>k==='box'||k==='edge')&&(s.done==='edge'||s.done==='mate'));
   L.say(okSt&&op.stages[op.stages.length-1].done==='mate','TC-LS-070 every stage has a name, a goal, a rule, keep tests from {box, edge} and a done test, and the last stage ends in mate',op&&op.stages);
   L.say(!!op&&op.fen===START&&JSON.stringify(op.line)===JSON.stringify(BOOK)&&Array.isArray(op.notes)&&op.notes.length===BOOK.length,'TC-LS-070 the worked example starts from '+START+' and its demo line is the 13 plies this gate replays, each with a note',op&&{fen:op.fen,line:op.line});}

  // ════════ TC-LS-071: the progress test, on the board ════════
  L.say(!!X.H,'TC-LS-071 PRECONDITION chess.jsx declares the stage functions',X.missing||null);
  const ST=(loadLessons().find(o=>o&&o.name===NAME)||{}).stages||[{keep:['box'],done:'edge'},{keep:['edge'],done:'mate'}];
  if(X.H){const {H}=X;
    let g=E.fromFEN(START),si=0,agree=0,cmp=0,allPass=true,repliesMatch=true,closedAt=null,mated=false;const why=[];
    const g1=E.makeMove(g,bySan(E,g,'Qe4'));
    L.say(JSON.stringify(H.stageBox(g1.board,'b'))===JSON.stringify(BOX_QE4)&&JSON.stringify(ownBox(E,g1.board))===JSON.stringify(BOX_QE4),'TC-LS-071 after 1.Qe4 the box is exactly the twelve squares read off the board ('+BOX_QE4.join(' ')+'), by stageBox and by the gate\'s own flood',{stageBox:H.stageBox(g1.board,'b'),own:ownBox(E,g1.board)});
    for(let i=0;i<BOOK.length;i++){const m=bySan(E,g,BOOK[i]);if(!m){allPass=false;why.push('ply '+(i+1)+' illegal');break;}const ng=E.makeMove(g,m);
      if(i%2===0){const sv=H.freeSyncVerdict(ng);if(sv.mate){mated=i===BOOK.length-1;}else{const v=H.stageVerdict(ST[si],g,ng);if(!v.ok||v.relaxed){allPass=false;why.push('ply '+(i+1)+' '+JSON.stringify(v));}if(v.done){closedAt=i+1;si++;}}
        cmp++;if(JSON.stringify(H.stageBox(ng.board,'b'))===JSON.stringify(ownBox(E,ng.board)))agree++;
        if(!sv.mate){const rp=H.freeFallbackReply(ng);if(!rp||E.cleanSAN(sanOf(E,ng,rp))!==E.cleanSAN(BOOK[i+1]||'')){repliesMatch=false;why.push('ply '+(i+2)+' defender plays '+(rp&&sanOf(E,ng,rp)));}}}
      g=ng;}
    L.say(allPass,'TC-LS-071 every white move of the book line passes its stage\'s test, none by relaxation',why);
    L.say(repliesMatch,'TC-LS-071 every black move of the book line is the reply the app\'s defender gives (the demo is what practice plays)',why);
    L.say(closedAt===11&&mated,'TC-LS-071 stage 1 closes at 6.Kc4 (ply 11: the king can reach only a4 and a5) and 7.Qb4 is mate',{closedAt,mated});
    L.say(cmp>=7&&agree===cmp,'TC-LS-071 the gate\'s own flood agrees with stageBox on all '+cmp+' positions after a book white move',{agree,cmp});
    const p2=E.makeMove(g1,bySan(E,g1,'Kc5'));
    const ke2=E.makeMove(p2,bySan(E,p2,'Ke2')),qe2=E.makeMove(p2,bySan(E,p2,'Qe2'));
    const vK=H.stageVerdict(ST[0],p2,ke2),vQ=H.stageVerdict(ST[0],p2,qe2);
    L.say(vK.ok===true&&!vK.relaxed&&vK.size===12&&ownBox(E,ke2.board).length===12,'TC-LS-071 the NON-book 2.Ke2 (the book plays Kd2) passes stage 1: the box stays 12 (gate\'s flood: '+ownBox(E,ke2.board).length+')',vK);
    L.say(vQ.ok===false&&vQ.why==='box'&&vQ.from===12&&vQ.to===20&&ownBox(E,qe2.board).length===20,'TC-LS-071 2.Qe2 is refused: the box grows from 12 to 20 (gate\'s flood: '+ownBox(E,qe2.board).length+')',vQ);
    const s2=E.fromFEN('8/8/3Q4/8/k1K5/8/8/8 w - - 0 7');const qd5=E.makeMove(s2,bySan(E,s2,'Qd5'));const vE=H.stageVerdict(ST[1],s2,qd5);const ob=ownBox(E,qd5.board);
    L.say(vE.ok===false&&vE.why==='edge'&&vE.sq==='b2'&&ob.includes('b2'),'TC-LS-071 stage 2 (after 6.Kc4 Ka4): Qd5 is refused because the king can reach b2, off the edge (b2 is in the gate\'s flood: '+ob.join(' ')+')',vE);
    const vM=H.freeSyncVerdict(E.makeMove(s2,bySan(E,s2,'Qb4')));const vS=H.freeSyncVerdict(E.makeMove(s2,bySan(E,s2,'Qc5')));
    L.say(vM.mate===true&&vS.ok===false&&vS.why==='stalemate','TC-LS-071 there, Qb4 is mate and Qc5 is refused as stalemate',{vM,vS});
    // Kc6, Qe2 against Kd4: every legal safe white move grows the box (the gate counts them with its own flood), so the rule cannot be kept
    // and the stage relaxes it for that move rather than refusing every move on the board.
    const dl=E.fromFEN('8/8/2K5/8/3k4/8/4Q3/8 w - - 0 2');const b0=ownBox(E,dl.board).length;let safe=0,grow=0;
    for(const m of E.getLegal(dl)){const n2=E.makeMove(dl,m);if(!H.freeSyncVerdict(n2).ok)continue;safe++;if(ownBox(E,n2.board).length>b0)grow++;}
    const anyM=E.getLegal(dl).find(m=>H.freeSyncVerdict(E.makeMove(dl,m)).ok);const vR=anyM&&H.stageVerdict(ST[0],dl,E.makeMove(dl,anyM));
    L.say(safe>0&&grow===safe&&!!vR&&vR.ok===true&&vR.relaxed===true,'TC-LS-071 where every one of the '+safe+' safe moves grows the box ('+grow+' grow, by the gate\'s flood) the rule is relaxed, not a dead end',vR);
    // ── TC-LS-075 (node): the way out, checked move by move with the app's own move code and against the gate's own flood ──
    const rim=(q)=>/^[ah]|[18]$/.test(q);let nRef=0,bad=[];
    for(const [pos,si] of [[p2,0],[s2,1]])for(const m of E.getLegal(pos)){const ng=E.makeMove(pos,m);if(!H.freeSyncVerdict(ng).ok)continue;const v=H.stageVerdict(ST[si],pos,ng);if(v.ok)continue;nRef++;
      const e=H.stageEscape(pos,ng,v);const o=ownBox(E,pos.board),n=ownBox(E,ng.board);const won=n.filter(q=>v.why==='edge'?!rim(q):!o.includes(q));
      const legal=!!e&&E.getLegal(ng).some(x=>x.fr===e.mv.fr&&x.fc===e.mv.fc&&x.tr===e.mv.tr&&x.tc===e.mv.tc);
      const to=e&&('abcdefgh'[e.mv.tc]+(8-e.mv.tr));
      const ok=legal&&to===e.to&&won.includes(e.target)&&(e.out?(e.to===e.target):(!won.includes(e.to)&&n.includes(e.to)));
      if(!ok)bad.push(sanOf(E,pos,m)+' -> '+(e?sanOf(E,ng,e.mv)+' '+JSON.stringify({to:e.to,target:e.target,out:e.out}):'null')+' won '+won.join(' '));}
    L.say(nRef>=20&&bad.length===0,'TC-LS-075 for all '+nRef+' stage refusals from the two refusal positions, the way out is a legal king move and its square claim holds against the gate\'s own flood',bad.slice(0,6));
    const eQ=H.stageEscape(p2,qe2,vQ),qd5e=H.stageEscape(s2,qd5,vE);
    L.say(!!eQ&&sanOf(E,qe2,eQ.mv)==='Kd5'&&eQ.out===true&&!ownBox(E,p2.board).includes('d5')&&ownBox(E,qe2.board).includes('d5'),'TC-LS-075 2.Qe2: the way out is Kd5, a square the 12-square box did not hold (gate\'s flood)',eQ&&{k:sanOf(E,qe2,eQ.mv),to:eQ.to,out:eQ.out});
    L.say(!!qd5e&&sanOf(E,qd5,qd5e.mv)==='Ka3'&&qd5e.out===false&&qd5e.target==='b2','TC-LS-075 stage 2\'s Qd5: the way out is Ka3, heading for b2, off the edge',qd5e&&{k:sanOf(E,qd5,qd5e.mv),target:qd5e.target,out:qd5e.out});
  }

  // ════════ browser ════════ each block runs in its own launch and a throw is its own red, so one missing control cannot hide the rest
  const geo='kunal761';
  const ONLY=process.env.CT_G156_ONLY||'';if(ONLY)L.note('CT_G156_ONLY='+ONLY+': of the browser blocks only this case is run');
  const block=async(tag,name,fn)=>{if(ONLY&&tag.indexOf(ONLY)<0)return;let b=null;try{b=await L.launch(L.geoOpts({geo,name}));await b.open();await fn(b);}catch(e){L.say(false,tag+' could not run to the end: '+String(e&&e.message||e).slice(0,160));}finally{if(b)try{await b.close();}catch(e){}}};
  // play a white move by SAN and take the lone king's answer from the note; a move that is not legal here is reported, never tapped
  const mkPlayer=(b)=>{const P={g:E.fromFEN(START)};
    P.play=async(san)=>{const m=bySan(E,P.g,san);if(!m)return '(not legal here: '+san+')';const n=await tapMove(b,E,P.g,m);if(/^✗/.test(n))return n;P.g=E.makeMove(P.g,m);const rs=(n.match(/answers (\S+?)\./)||[])[1];const rm=rs&&bySan(E,P.g,rs);if(rm)P.g=E.makeMove(P.g,rm);return n;};
    // a refusal: tap it, then watch the board for 3.5s (the failure line plays the refused move and the king's step, then goes back) and
    // return the distinct positions it showed in order; `same` is the board back where it was before the tap
    P.refuse=async(san)=>{const m=bySan(E,P.g,san);if(!m)return {n:'(not legal here: '+san+')',same:false,seq:[]};const p0=await position(b);const [f,t]=sqs(E,m);await b.move(f,t,0);
      const seq=[p0];const t0=Date.now();while(Date.now()-t0<3500){const p=await position(b);if(p!==seq[seq.length-1])seq.push(p);await b.page.waitForTimeout(60);}
      await b.settle(200);const n=(await D.noteText(b))||'';const p1=await position(b);return {n,same:p0===p1&&p0!=null,seq,p0,m};};
    return P;};
  // TC-LS-072: a flawless off-book run to mate
  await block('TC-LS-072','g156-run',async(b)=>{L.note(geo+': bundle stamp '+(await b.stamp()));
   await openPractice(b,/^Queen Mate: the Box Method$/);
   const t0=(await D.noteText(b))||'';
   L.say(/Stage 1 of 2 · Box it in: drive the king to the edge/.test(t0),'TC-LS-072 practice opens on stage 1\'s goal',t0);
   const W=['Qe4','Ke2','Kd3','Qd4+','Kc3','Qd6','Kc4','Qb4#'];let g=E.fromFEN(START),accepted=0,legalReplies=0,last='',keNote='',stNote='';const replies=[];
   for(let i=0;i<W.length;i++){const m=bySan(E,g,W[i]);if(!m)break;const p0=await position(b);last=await tapMove(b,E,g,m);const p1=await position(b);
     if(i===1)keNote=last;if(/Stage 1 done\./.test(last))stNote=last;
     if(!(new RegExp('^(✓|🎉) '+W[i].replace(/[+#]/g,'\\$&')).test(last))||p0===p1)break;accepted++;
     g=E.makeMove(g,m);if(/ is checkmate!/.test(last))break;
     const rs=(last.match(/answers (\S+?)\./)||[])[1];const rm=rs&&bySan(E,g,rs);if(!rm)break;legalReplies++;replies.push(rs);g=E.makeMove(g,rm);}
   L.say(/^✓ Ke2(?: —|:) the king answers/.test(keNote),'TC-LS-072 the non-book 2.Ke2 (the book plays Kd2) is ACCEPTED and the king answers',keNote);
   L.say(accepted===W.length,'TC-LS-072 all '+W.length+' moves of the off-book run are accepted ('+accepted+')',last);
   L.say(legalReplies===W.length-1,'TC-LS-072 the lone king answers every move with a legal move of its own ('+replies.join(' ')+')',replies);
   L.say(/^✓ Kc4(?: —|:) the king answers Ka4\. Stage 1 done\. Stage 2 of 2 · Mate on the edge/.test(stNote),'TC-LS-072 after 7.Kc4 Ka4 (the king can reach only a4 and a5) the note closes stage 1 and opens stage 2',stNote);
   L.say(/ is checkmate!/.test(last)&&E.getStatus(g)==='checkmate','TC-LS-072 the run ends in a checkmate the board bears out',last);
   L.say(/No mistakes/.test(last)&&(await learnDays(b,NAME))===1,'TC-LS-072 the flawless run banks the day (ct_learnprog: '+(await learnDays(b,NAME))+')',last);
   await b.shot('g156-mate');});

  // TC-LS-075 (browser): the refusal's note names the way out, every claim in it is re-derived here from the board with the app's own move
  // code (engine-extract) and the gate's own flood, and the board played it - two distinct positions - and went back
  const wayOut=(tag,g,r,why)=>{const mm=/ The way out: (\S+) (\S+?), (?:and the king stands on ([a-h][1-8])|heading for ([a-h][1-8]))/.exec(r.n||'');
    let ok=false,det={note:r.n};if(mm&&r.m){const ng=E.makeMove(g,r.m);const km=bySan(E,ng,mm[2]);const sq=mm[3]||mm[4];const o=ownBox(E,g.board),n=ownBox(E,ng.board);
      const won=(q)=>why==='edge'?!/^[ah]|[18]$/.test(q)&&n.includes(q):(!o.includes(q)&&n.includes(q));
      const kto=km&&('abcdefgh'[km.tc]+(8-km.tr));det={refused:mm[1],king:mm[2],sq,kto,won:won(sq)};
      ok=E.cleanSAN(mm[1])===E.cleanSAN(sanOf(E,g,r.m))&&!!km&&won(sq)&&(mm[3]?kto===sq:true)&&(why==='box'?new RegExp('a square its box of '+o.length+' did not reach').test(r.n):/off the edge\./.test(r.n));}
    L.say(ok,'TC-LS-075 '+tag+': the note names the way out ('+(mm?mm[1]+' '+mm[2]+', '+(mm[3]?'stands on '+mm[3]:'heading for '+mm[4]):'none')+') and the board bears it out: a legal king move, onto or toward a square the refused move won',det);
    const mid=(r.seq||[]).slice(1,-1);
    L.say((r.seq||[]).length>=4&&r.seq[r.seq.length-1]===r.p0&&mid.length>=2&&mid.every(p=>p!==r.p0)&&mid[0]!==mid[1],'TC-LS-075 '+tag+': the board played the line - the refused move, then the king\'s step ('+mid.length+' positions between) - and went back',{n:(r.seq||[]).length});};
  // TC-LS-076 [#550 lead, jobs/lesson-practice-small-defects-2026-11-13 (3)]: A REPEATED POSITION IS CALLED OUT AND THE THIRD TIME IS A DRAW.
  // It accepted 30+ repetitions of a king shuffle. Node finds, with the app's own stage test and the lone king's own reply, a pair of
  // white moves after 1.Qe4 Kc5 that the stage accepts and that bring the position straight back; the browser then plays the pair twice.
  if(X.H){const key=g=>X.H.stageKey(g.board)+g.turn;let cyc=null,pre=null,stAt=null;
   // walk the book; at each position with White to move (and the stage that applies there) look for a shuffle that comes straight back
   let gb=E.fromFEN(START),K=0;const played=[];
   for(let i=0;i+1<BOOK.length&&!cyc;i+=2){const g0=gb;
     for(const m1 of E.getLegal(g0)){if(cyc)break;const n1=E.makeMove(g0,m1);if(/mate$/.test(E.getStatus(n1)))continue;
       let v1;try{v1=X.H.stageVerdict(ST[K],g0,n1);}catch(e){continue;}if(!v1||!v1.ok||v1.done)continue;const r1=X.H.freeFallbackReply(n1);if(!r1)continue;const g1=E.makeMove(n1,r1);
       for(const m2 of E.getLegal(g1)){const n2=E.makeMove(g1,m2);if(/mate$/.test(E.getStatus(n2)))continue;let v2;try{v2=X.H.stageVerdict(ST[K],g1,n2);}catch(e){continue;}if(!v2||!v2.ok||v2.done)continue;const r2=X.H.freeFallbackReply(n2);if(!r2)continue;
         if(key(E.makeMove(n2,r2))===key(g0)){cyc=[sanOf(E,g0,m1),sanOf(E,g1,m2)];pre=played.slice();stAt=K+1;break;}}}
     if(cyc)break;
     const wm=bySan(E,gb,BOOK[i]);const ng=E.makeMove(gb,wm);let v;try{v=X.H.stageVerdict(ST[K],gb,ng);}catch(e){v=null;}played.push(BOOK[i]);
     const rp=X.H.freeFallbackReply(ng);if(!rp)break;gb=E.makeMove(ng,rp);played.push(sanOf(E,ng,rp));if(v&&v.done&&K+1<ST.length)K++;}
   const cycTxt=cyc?('after '+(pre.join(' ')||'the start')+', stage '+stAt+': '+cyc.join(' ')):'none';
   L.say(!!cyc,'TC-LS-076 PRECONDITION a two-move shuffle the stage accepts that brings the same position straight back ('+cycTxt+')',cyc);
   if(cyc)await block('TC-LS-076','g156-repeat',async(b)=>{
     await openPractice(b,/^Queen Mate: the Box Method$/);const P=mkPlayer(b);
     let n0='';for(const w of pre.filter((x,j)=>j%2===0))n0=await P.play(w);const nA=await P.play(cyc[0]);const nB=await P.play(cyc[1]);const nC=await P.play(cyc[0]);const nD=await P.play(cyc[1]);
     L.say((pre.length===0||/^✓ /.test(n0))&&/^✓ /.test(nA)&&!/come up before|repetition/.test(n0+nA),'TC-LS-076 PRECONDITION the book moves and '+cyc[0]+' are accepted, with no repetition word yet',[n0,nA]);
     L.say(/^✓ /.test(nB)&&/This position has come up before: a third time is a draw by repetition\./.test(nB),'TC-LS-076 the second time the position comes up the note says so ("'+nB.slice(-90)+'")',nB);
     L.say(/^✓ /.test(nC)&&/This position has come up before/.test(nC),'TC-LS-076 the shuffle\'s other position, seen a second time, is called out too ("'+nC.slice(-90)+'")',nC);
     L.say(/^✗ /.test(nD)&&/this position has now come up three times: a draw by repetition/.test(nD)&&/Try again/.test(nD),'TC-LS-076 the third time is a draw by repetition and the run ends honestly ("'+nD.slice(0,150)+'")',nD);
     // the run is over: put the gate's own board where the app's is (after the refused-for-draw move and the king's answer), tap a move that is
     // legal there, and the board and the note do not change
     {const gD=E.makeMove(P.g,bySan(E,P.g,cyc[1]));const rsD=(nD.match(/answers (\S+?),/)||[])[1];const rmD=rsD&&bySan(E,gD,rsD);if(rmD)P.g=E.makeMove(gD,rmD);}
     const p0=await position(b);const m5=bySan(E,P.g,cyc[0]);if(m5){const [f5,t5]=sqs(E,m5);await b.move(f5,t5,150);await b.settle(900);}const p1=await position(b);const n5=(await D.noteText(b))||'';
     L.say(!!m5&&p0===p1&&n5===nD,'TC-LS-076 the run is over: '+cyc[0]+' (legal on the board) is not played and the note stays ("'+n5.slice(0,60)+'")',{legal:!!m5,same:p0===p1});});}
  // TC-LS-073: the refusals, and the hint off the book
  await block('TC-LS-073','g156-refuse',async(b)=>{
   await openPractice(b,/^Queen Mate: the Box Method$/);const P=mkPlayer(b);
   await P.play('Qe4');
   const g1=P.g;const r1=await P.refuse('Qe2');
   L.say(/^✗ Qe2 lets the king out: its box grows from 12 squares to 20\./.test(r1.n)&&r1.same,'TC-LS-073 2.Qe2 is refused with the box it opens (12 squares to 20) and the board ends where it was',r1.n);
   wayOut('2.Qe2',g1,r1,'box');
   for(const s of ['Kd2','Kc3','Qe6','Qd6'])await P.play(s);
   const n6=await P.play('Kc4');
   L.say(/Stage 1 done\. Stage 2 of 2/.test(n6),'TC-LS-073 PRECONDITION the book reaches stage 2 at 6.Kc4 Ka4',n6);
   const g6=P.g;const r2=await P.refuse('Qd5');
   L.say(/^✗ Qd5 lets the king off the edge: it can reach b2\./.test(r2.n)&&r2.same,'TC-LS-073 stage 2: Qd5 is refused because the king can reach b2, and the board ends where it was',r2.n);
   wayOut('stage 2 Qd5',g6,r2,'edge');
   const n7=await P.play('Qb4#');
   L.say(/ is checkmate!/.test(n7)&&(await learnDays(b,NAME))===0,'TC-LS-073 the run still mates, and with the two stage refusals in it (and nothing else refused) it banks nothing (ct_learnprog: '+(await learnDays(b,NAME))+')',n7);});
  /* TC-LS-079 [batch 17 LS5, his Desk 195 B (1:51am EST Tue 15 Dec 2026)]: a move that lets the box grow by at most 2 squares while the queen still
     holds the king is ACCEPTED with a note that names the growth ("This lets the box grow by 2. It still wins, but the method keeps it from
     growing."); a bigger growth is still refused with the way out (TC-LS-073's 2.Qe2, 12 -> 20). After 1.Qe4 Kc5, 2.Qe6 takes the box from 12 to 14
     (the gate's own flood counts it) and is played and the king answers. */
  await block('TC-LS-079','g156-grow2',async(b)=>{
   await openPractice(b,/^Queen Mate: the Box Method$/);const P=mkPlayer(b);
   await P.play('Qe4');const g1=P.g;const m6=bySan(E,g1,'Qe6');const ng6=m6&&E.makeMove(g1,m6);
   const b0=ownBox(E,g1.board).length,b1=ng6?ownBox(E,ng6.board).length:null;
   L.say(E.toFEN(g1).split(' ')[0].indexOf('2k')>=0&&b0===12&&b1===14,'TC-LS-079 PRECONDITION after 1.Qe4 Kc5 the box is 12 and 2.Qe6 makes it 14 (the gate\'s own flood: '+b0+' -> '+b1+')',{fen:E.toFEN(g1),b0,b1});
   const p0=await position(b);const n=await P.play('Qe6');const p1=await position(b);
   L.say(/^✓ Qe6: the king answers \S+\. This lets the box grow by 2\. It still wins, but the method keeps it from growing\./.test(n)&&p0!==p1,'TC-LS-079 2.Qe6 (12 -> 14) is accepted with the note naming the growth, and the board moves on ("'+n.slice(0,140)+'")',{n,moved:p0!==p1});
   });
  await block('TC-LS-073 stalemate','g156-stalemate',async(b)=>{
   await openPractice(b,/^Queen Mate: the Box Method$/);const P=mkPlayer(b);
   for(const s of ['Qe4','Kd2','Kc3','Qe6','Qd6','Kc4'])await P.play(s);
   const r3=await P.refuse('Qc5');
   L.say(/^✗ Qc5 is stalemate/.test(r3.n)&&r3.same,'TC-LS-073 stage 2 (6.Kc4 Ka4): Qc5 is refused as stalemate and the board does not move',r3.n);});
  await block('TC-LS-073 hint','g156-hint',async(b)=>{
   await openPractice(b,/^Queen Mate: the Box Method$/);const P=mkPlayer(b);
   for(const s of ['Qe4','Ke2'])await P.play(s);
   await D.tapBtn(b,/^Hints$/,400);const hs=await hintSquares(b);
   L.say(E.toFEN(P.g).split(' ')[0]==='8/8/3k4/8/4Q3/8/4K3/8'&&!!hs&&hs.join(',')==='d3,e2','TC-LS-073 off the book (2.Ke2 Kd6) the hint paints the stage\'s move Kd3 (e2, d3), which keeps the box at 12 and brings the king',{hs,fen:E.toFEN(P.g)});});

  // TC-LS-074: the old lessons play as before
  await block('TC-LS-074','g156-old',async(b)=>{
   await openPractice(b,/^King & Pawn: the 6th Rank$/);
   const t0=(await D.noteText(b))||'';
   L.say(!/Stage \d/.test(t0),'TC-LS-074 King & Pawn: the 6th Rank (no stages) opens practice with no stage text',t0);
   const g=E.fromFEN('4k3/8/8/4K3/4P3/8/8/8 w - - 0 1');
   const p0=await position(b);const n1=await tapMove(b,E,g,bySan(E,g,'Kd6'));const p1=await position(b);
   L.say(/^✗/.test(n1)&&p0===p1,'TC-LS-074 King & Pawn: the 6th Rank still refuses a good move that is not its line (Kd6) and the board does not move',n1);
   const n2=await tapMove(b,E,g,bySan(E,g,'Ke6'));
   L.say(/^2 of 6 · ✓ Ke6/.test(n2),'TC-LS-074 and accepts its book move Ke6 (its line led by the count, #553 card 83 pick A)',n2);});
  // TC-LS-077: the failure line (batch 17 LS5)
  {const op=loadLessons().find(o=>o&&o.name===NAME)||{};const withF=loadLessons().filter(o=>o&&o.fails!=null);const F=Array.isArray(op.fails)?op.fails:[];
   L.say(F.length>=1&&withF.length===FAILED.length&&FAILED.every(n=>withF.some(o=>o.name===n)),'TC-LS-077 the worked example carries named failure lines ('+F.length+'), and the lessons that carry them are exactly the ones this gate names: the stage lessons and the mates added since ('+withF.map(o=>o.name).join(', ')+')');
   const chk=F.map(f=>{let g=E.fromFEN(op.fen||START),ok=!!(f&&f.name&&f.why&&Array.isArray(f.line)&&Array.isArray(f.notes)&&f.notes.length===f.line.length),bad=null;
     for(let i=0;ok&&i<f.line.length;i++){const m=bySan(E,g,f.line[i]);if(!m){ok=false;bad='ply '+(i+1)+' '+f.line[i];break;}g=E.makeMove(g,m);}
     return {name:f&&f.name,ok,bad,status:ok?E.getStatus(g):null,turn:g.turn};});
   L.say(chk.length>0&&chk.every(c=>c.ok),'TC-LS-077 every failure line has a name, a why and one note a ply, and is legal from the lesson\'s own position',chk);
   const sm=chk.find(c=>c.name==='Stalemate');
   L.say(!!sm&&sm.status==='stalemate'&&sm.turn==='b','TC-LS-077 the "Stalemate" line ends in stalemate with Black to move (White\'s mistake): '+(sm&&sm.status),sm);}
  // ════════ TC-LS-080 (LS5, batch 17 B6; Desk 194 B): TWO BISHOPS MATE AS STAGES, WITH A KING THAT PICKS ITS OWN REPLIES ════════
  const TBX=tbHelpers();const tbOp=loadLessons().find(o=>o&&o.name===TB)||{};const TS=Array.isArray(tbOp.stages)?tbOp.stages:[];
  {const all=loadLessons();
   L.say(tbOp.defender==='exact'&&TS.length===2&&TS.every(x=>x&&x.name&&x.goal&&x.rule&&JSON.stringify(x.keep)==='["net"]')&&TS[0].done==='corner'&&TS[1].done==='mate'&&tbOp.fen===TB_START&&JSON.stringify(tbOp.line)===JSON.stringify(TB_BOOK),'TC-LS-080 '+TB+' has a king that answers from the exact table and its book line, and carries two stages that keep only "net" (they refuse nothing of their own) and close on "corner", then mate',TS);
   const netOff=all.filter(o=>o&&Array.isArray(o.stages)&&o.stages.some(x=>x&&Array.isArray(x.keep)&&x.keep.includes('net'))&&o.defender!=='exact').map(o=>o.name);
   L.say(netOff.length===0,'TC-LS-080 no lesson without a king on the exact table keeps "net" (only the table can judge it)',netOff);}
  L.say(!!TBX.H,'TC-LS-080 PRECONDITION chess.jsx declares stageCorner, stageDone and stageNext',TBX.missing||null);
  if(TBX.H){const H2=TBX.H;
   // the book line: the stage counter against the gate's own corner, white move by white move
   let g=E.fromFEN(TB_START),K=0,closedAt=null,firstCorner=null,agree=0,cmp=0,boxAt=null;
   for(let i=0;i<TB_BOOK.length;i++){const m=bySan(E,g,TB_BOOK[i]);if(!m)break;const ng=E.makeMove(g,m);
     if(i%2===0&&!/mate$/.test(E.getStatus(ng))){const ob=ownBox(E,ng.board),oc=ownCornerSq(ob);cmp++;if(H2.stageCorner(H2.stageBox(ng.board,'b'))===oc)agree++;
       if(oc&&firstCorner==null){firstCorner=i+1;boxAt=ob.join(' ');}const K2=H2.stageNext(TS.length?TS:[{done:'corner'},{done:'mate'}],K,ng);if(K2!==K&&closedAt==null)closedAt=i+1;K=K2;}
     g=ng;}
   L.say(closedAt===15&&firstCorner===15&&boxAt==='a8 b8 c8'&&E.getStatus(g)==='checkmate','TC-LS-080 on the book line stage 1 closes at 8.Bh4+ (ply 15), the first white move after which the box is in a corner by the gate\'s own flood (a8 b8 c8), and 12.Be5 mates',{closedAt,firstCorner,boxAt});
   L.say(cmp>=11&&agree===cmp,'TC-LS-080 stageCorner agrees with the gate\'s own corner on all '+cmp+' positions after a book white move',{agree,cmp});
   // on the edge but NOT in a corner: an engine game measured at LS5 (Stockfish 300 ms a side) reaches a 2-square box on the back rank at
   // 7.Kc6 (king c8, box c8 d8: d8 is three files from a8): the edge test passes, the corner test must not, and the stage stays open
   const EG=['Be5','Kd7','Kd5','Ke7','Bg4','Kf7','Bh5+','Ke7','Bg6','Kd7','Bd6','Kc8','Kc6'];let ge=E.fromFEN(TB_START),pe=null,okE=true;
   for(let i=0;i<EG.length;i++){const m=bySan(E,ge,EG[i]);if(!m){okE=false;break;}pe=ge;ge=E.makeMove(ge,m);}
   const eb=okE?ownBox(E,ge.board):[];
   L.say(okE&&eb.length>0&&eb.every(q=>/^[ah]|[18]$/.test(q))&&!ownCornerSq(eb)&&H2.stageCorner(H2.stageBox(ge.board,'b'))===false&&H2.stageNext(TS,0,ge)===0,'TC-LS-080 after 7.Kc6 in a measured engine game the box ('+eb.join(' ')+') is on the edge but not in a corner: stage 1 stays open',{eb,okE});
   // the failure line: from the lesson's position, the book to 10...Ka8, then 11.Be5 - stalemate, refused by the free run's own check
   const fl=(Array.isArray(tbOp.fails)?tbOp.fails:[]).find(f=>f&&f.name==='Stalemate in the corner');let gf=E.fromFEN(TB_START),okF=!!fl&&Array.isArray(fl.line)&&Array.isArray(fl.notes)&&fl.notes.length===fl.line.length&&!!fl.why,prev=null;
   if(okF)for(let i=0;i<fl.line.length;i++){const m=bySan(E,gf,fl.line[i]);if(!m){okF=false;break;}prev=gf;gf=E.makeMove(gf,m);}
   const same20=!!fl&&JSON.stringify((fl.line||[]).slice(0,20))===JSON.stringify(TB_BOOK.slice(0,20));
   const vS=okF?H2.freeSyncVerdict(gf):null;const bk=prev&&bySan(E,prev,'Bb7+');const vB=bk?H2.freeSyncVerdict(E.makeMove(prev,bk)):null;
   L.say(okF&&same20&&fl.line.length===21&&E.getStatus(gf)==='stalemate'&&gf.turn==='b'&&!!vS&&vS.ok===false&&vS.why==='stalemate'&&!!vB&&vB.ok===true,'TC-LS-080 the failure line "Stalemate in the corner" is legal from the lesson\'s own position, follows the book to 10...Ka8 and ends 11.Be5 in stalemate (Black to move), which the free run refuses; the book\'s own 11.Bb7+ there is kept',{okF,same20,status:okF&&E.getStatus(gf),vS,vB});}
  await block('TC-LS-080','g156-tb',async(b)=>{
   await openPractice(b,/^Two Bishops Mate$/);
   const t0=(await D.noteText(b))||'';
   L.say(/^Stage 1 of 2 · Into the corner: herd the king into a corner/.test(t0),'TC-LS-080 Two Bishops practice opens on stage 1\'s goal',t0);
   // the reply comes from the table's path ("the king is thinking", freeMove's) and not the centre-seeking king's ("the king is moving", stageMove's)
   const g=E.fromFEN(TB_START);const m=bySan(E,g,'Be5');const [f,t]=sqs(E,m);await b.move(f,t,0);const seen=[];let n='';
   for(let i=0;i<80;i++){n=(await D.noteText(b))||'';if(!seen.includes(n))seen.push(n);if(/answers/.test(n)||/^✗/.test(n))break;await b.page.waitForTimeout(100);}
   const rs=(n.match(/answers (\S+?)\./)||[])[1];const g1=E.makeMove(g,m);const rm=rs&&bySan(E,g1,rs);
   L.say(seen.some(x=>/the king is thinking/.test(x))&&!seen.some(x=>/the king is moving/.test(x))&&/^✓ Be5: the king answers /.test(n)&&!!rm,'TC-LS-080 Be5 is kept and the king\'s reply ('+(rs||'none')+', legal) comes from the table\'s path ("the king is thinking"), not the centre-seeking king ("is moving")',seen);
   // the failure line in the More sheet
   await D.tapBtn(b,/^Try again$/,600).catch(()=>{});
   await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')==='More for this lesson');if(e)e.click();});await b.settle(500);
   const fb=await b.page.evaluate(()=>{const w=document.querySelector('[data-ct="lesson-sheet-fails"]');const btn=document.querySelector('[data-ct="lesson-fail"]');return {block:w?(w.innerText||'').replace(/\s+/g,' ').trim():null,btn:btn?(btn.innerText||'').trim():null};});
   L.say(!!fb.block&&/What goes wrong/.test(fb.block)&&/Stalemate in the corner/.test(fb.btn||''),'TC-LS-080 the More sheet shows "What goes wrong" with a "Stalemate in the corner" button ('+JSON.stringify(fb)+')',fb);
   await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-fail"]');if(e)e.click();});
   let nf='';for(let i=0;i<120;i++){nf=(await D.noteText(b))||'';if(/Stalemate: a draw/.test(nf))break;await b.page.waitForTimeout(300);}await b.settle(1500);
   const occ=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;return [...g.children].slice(0,64).map((k,i)=>k.querySelector('img')?i:-1).filter(i=>i>=0);});
   L.say(/Stalemate: a draw/.test(nf)&&!!occ&&JSON.stringify(occ)==='[0,16,17,28]','TC-LS-080 it plays from the lesson\'s own position to the note that says why it fails, ending with four pieces on a8, a6, b6 and e5 (cells '+JSON.stringify(occ)+'; "'+nf.slice(0,70)+'")',{occ,nf});
   await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,900);
   const t2=(await D.noteText(b))||'';const occ2=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;return [...g.children].slice(0,64).map((k,i)=>k.querySelector('img')?i:-1).filter(i=>i>=0);});
   L.say(/^Stage 1 of 2 · Into the corner/.test(t2)&&!!occ2&&JSON.stringify(occ2)==='[20,35,36,52]','TC-LS-080 "Now I\'ll try it" after it practises the lesson: stage 1\'s text and the start position e6, d4, e4, e2 (cells '+JSON.stringify(occ2)+')',{t2,occ2});});
  await block('TC-LS-077','g156-fail',async(b)=>{
   await D.openLesson(b,'Endgames',/^Queen Mate: the Box Method$/);await D.startDemoPaused(b);   /* past the intro card ('Got it'), the demo paused at its start */
   await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')==='More for this lesson');if(e)e.click();});await b.settle(500);
   const fb=await b.page.evaluate(()=>{const w=document.querySelector('[data-ct="lesson-sheet-fails"]');const btn=document.querySelector('[data-ct="lesson-fail"]');return {block:w?(w.innerText||'').replace(/\s+/g,' ').trim():null,btn:btn?(btn.innerText||'').trim():null};});
   L.say(!!fb.block&&/What goes wrong/.test(fb.block)&&/Stalemate/.test(fb.btn||''),'TC-LS-077 the lesson\'s More sheet shows "What goes wrong" with a Stalemate button ('+JSON.stringify(fb)+')',fb);
   await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-fail"]');if(e)e.click();});
   let n='';for(let i=0;i<80;i++){n=(await D.noteText(b))||'';if(/Stalemate: a draw/.test(n))break;await b.page.waitForTimeout(300);}await b.settle(1500);   /* past the last move's slide, so the queen is in its square */
   const occ=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;return [...g.children].slice(0,64).map((k,i)=>k.querySelector('img')?i:-1).filter(i=>i>=0);});
   L.say(/Stalemate: a draw/.test(n),'TC-LS-077 the failure line plays to the note that says why it fails ("'+n.slice(0,90)+'")',n);
   L.say(!!occ&&JSON.stringify(occ)==='[18,24,42]','TC-LS-077 and it is played from the lesson\'s own position: the board ends with exactly three pieces, on c6, a5 and c3 (cells '+JSON.stringify(occ)+')',occ);
   await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,900);
   const t=(await D.noteText(b))||'';const occ2=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;return [...g.children].slice(0,64).map((k,i)=>k.querySelector('img')?i:-1).filter(i=>i>=0);});
   L.say(/Stage 1 of 2/.test(t)&&!!occ2&&JSON.stringify(occ2)==='[19,60,63]','TC-LS-077 "Now I\'ll try it" after the failure line practises the lesson itself: stage 1\'s text and the start position d6, e1, h1 ('+t.slice(0,60)+'; cells '+JSON.stringify(occ2)+')',{t,occ2});});
  // ════════ TC-LS-078: KING & ROOK MATE AS STAGES [batch 17 B4; jobs/lessons-teach-the-finish-not-the-method-2026-09-24 work item 3, Desk 194 B] ════════
  // (node) the lesson's schema (two stages, box then edge, ending in mate), the box after 1.Ra6+ pinned to the 14 squares read off the board, the book
  // line replayed with the app's own stage test - every white move passes (none by relaxation), every black move is the lone king's own reply, stage 1
  // closes at 11.Rc7 (ply 21: the king can reach only a8 and b8) and 14.Rc8# mates - and the gate's own flood agreeing with stageBox on every position;
  // after 1.Ra6+ Kd7 the non-book 2.Rg6 passes (14 -> 12), 2.Ra1 is refused (the box grows 14 -> 40) and 2.Rd6+ is refused as a hanging rook; the
  // failure line 'The rook left hanging' is legal from the lesson's own position and ends with the two kings alone.
  // (browser, kunal761) practice opens on stage 1's goal; 1.Ra6+ is accepted and the king answers with its own move; 2.Rd6+ is refused with the
  // hanging-rook note and the board unmoved; the More sheet offers 'The rook left hanging', and it plays to the note that says why.
  {const kr=loadLessons().find(o=>o&&o.name===KR)||{};const sts=Array.isArray(kr.stages)?kr.stages:[];
   L.say(kr.fen===KR_START&&sts.length===2&&sts[0].keep.join()==='box'&&sts[0].done==='edge'&&sts[1].keep.join()==='edge'&&sts[1].done==='mate'&&sts.every(x=>x.name&&x.goal&&x.rule)&&JSON.stringify(kr.line)===JSON.stringify(KR_BOOK)&&Array.isArray(kr.notes)&&kr.notes.length===KR_BOOK.length,
     'TC-LS-078 King & Rook Mate is a stage lesson from '+KR_START+': stage 1 keeps the box and closes on the edge, stage 2 keeps the edge and closes on mate, and its demo is the '+KR_BOOK.length+' plies this gate replays, each with a note',{fen:kr.fen,stages:sts.map(x=>x.name),n:(kr.line||[]).length});
   if(X.H){const {H}=X;const ST2=sts.length===2?sts:[{keep:['box'],done:'edge'},{keep:['edge'],done:'mate'}];
     const g0=E.fromFEN(KR_START),g1=E.makeMove(g0,bySan(E,g0,'Ra6+'));
     L.say(JSON.stringify(H.stageBox(g1.board,'b'))===JSON.stringify(BOX_RA6)&&JSON.stringify(ownBox(E,g1.board))===JSON.stringify(BOX_RA6),'TC-LS-078 after 1.Ra6+ the box is exactly the fourteen squares read off the board ('+BOX_RA6.join(' ')+'), by stageBox and by the gate\'s own flood',{stageBox:H.stageBox(g1.board,'b'),own:ownBox(E,g1.board)});
     let g=g0,si=0,allPass=true,replies=true,closedAt=null,mated=false,agree=0,cmp=0;const why=[];
     for(let i=0;i<KR_BOOK.length;i++){const m=bySan(E,g,KR_BOOK[i]);if(!m){allPass=false;why.push('ply '+(i+1)+' illegal');break;}const ng=E.makeMove(g,m);
       if(i%2===0){const sv=H.freeSyncVerdict(ng);if(!sv.ok){allPass=false;why.push('ply '+(i+1)+' '+JSON.stringify(sv));}else if(sv.mate){mated=i===KR_BOOK.length-1;}else{const v=H.stageVerdict(ST2[si],g,ng);if(!v.ok||v.relaxed){allPass=false;why.push('ply '+(i+1)+' '+JSON.stringify(v));}if(v.done&&closedAt==null){closedAt=i+1;si++;}}
         cmp++;if(JSON.stringify(H.stageBox(ng.board,'b'))===JSON.stringify(ownBox(E,ng.board)))agree++;
         if(!sv.mate){const rp=H.freeFallbackReply(ng);if(!rp||E.cleanSAN(sanOf(E,ng,rp))!==E.cleanSAN(KR_BOOK[i+1]||'')){replies=false;why.push('ply '+(i+2)+' defender plays '+(rp&&sanOf(E,ng,rp)));}}}
       g=ng;}
     L.say(allPass,'TC-LS-078 every white move of the King & Rook book line passes its stage\'s test, none by relaxation',why);
     L.say(replies,'TC-LS-078 every black move of the book line is the reply the app\'s lone king gives (the demo is what practice plays)',why);
     L.say(closedAt===21&&mated&&E.getStatus(g)==='checkmate','TC-LS-078 stage 1 closes at 11.Rc7 (ply 21: the king can reach only a8 and b8) and 14.Rc8# is mate',{closedAt,mated});
     L.say(cmp>=13&&agree===cmp,'TC-LS-078 the gate\'s own flood agrees with stageBox on all '+cmp+' positions after a book white move',{agree,cmp});
     const p2=E.makeMove(g1,bySan(E,g1,'Kd7'));const rg6=E.makeMove(p2,bySan(E,p2,'Rg6')),ra1=E.makeMove(p2,bySan(E,p2,'Ra1')),rd6=E.makeMove(p2,bySan(E,p2,'Rd6+'));
     const vG=H.stageVerdict(ST2[0],p2,rg6),vA=H.stageVerdict(ST2[0],p2,ra1),sD=H.freeSyncVerdict(rd6);
     L.say(vG.ok===true&&!vG.relaxed&&vG.size===12&&ownBox(E,rg6.board).length===12,'TC-LS-078 after 1.Ra6+ Kd7 the NON-book 2.Rg6 (the book plays Rf6) passes stage 1: the box shrinks 14 -> 12 (gate\'s flood: '+ownBox(E,rg6.board).length+')',vG);
     L.say(vA.ok===false&&vA.why==='box'&&vA.from===14&&vA.to===40&&ownBox(E,ra1.board).length===40,'TC-LS-078 2.Ra1 is refused: the box grows from 14 to 40 (gate\'s flood: '+ownBox(E,ra1.board).length+')',vA);
     L.say(sD.ok===false&&sD.why==='hangs'&&sD.sq==='d6'&&sD.t==='r','TC-LS-078 2.Rd6+ is refused: it leaves the rook on d6 for the king to take',sD);}
   const F=Array.isArray(kr.fails)?kr.fails:[];const f=F.find(x=>x&&x.name==='The rook left hanging');let gf=E.fromFEN(KR_START),fok=!!(f&&f.why&&Array.isArray(f.line)&&Array.isArray(f.notes)&&f.notes.length===f.line.length);
   if(fok)for(const sn of f.line){const m=bySan(E,gf,sn);if(!m){fok=false;break;}gf=E.makeMove(gf,m);}
   const left=fok?gf.board.flat().filter(Boolean).map(p=>p.c+p.t).sort().join(','):null;
   L.say(fok&&left==='bk,wk','TC-LS-078 the failure line "The rook left hanging" has a why and one note a ply, is legal from the lesson\'s own position, and ends with the two kings alone ('+left+')',{name:f&&f.name,left});}
  await block('TC-LS-078','g156-kr',async(b)=>{
   await openPractice(b,/^King & Rook Mate$/);
   const t0=(await D.noteText(b))||'';
   L.say(/Stage 1 of 2 · Cut it off: cut the king off with the rook/.test(t0),'TC-LS-078 King & Rook Mate practice opens on stage 1\'s goal ("'+t0.slice(0,70)+'")',t0);
   let g=E.fromFEN(KR_START);const n1=await tapMove(b,E,g,bySan(E,g,'Ra6+'));g=E.makeMove(g,bySan(E,g,'Ra6+'));
   const rs=(n1.match(/answers (\S+?)\./)||[])[1];const rm=rs&&bySan(E,g,rs);
   L.say(/^✓ Ra6\+/.test(n1)&&!!rm,'TC-LS-078 1.Ra6+ is accepted and the lone king answers with a legal move of its own ('+(rs||'none')+')',n1);
   if(rm){g=E.makeMove(g,rm);const m=bySan(E,g,'Rd6+')||bySan(E,g,'Rd6');const p0=await position(b);const n2=m?await tapMove(b,E,g,m):'(Rd6 not legal here)';const p1=await position(b);
     L.say(/^✗ Rd6\+? leaves your rook on d6 for the king to take/.test(n2)&&p0===p1,'TC-LS-078 2.Rd6 next to the king is refused as a hanging rook and the board does not move ("'+n2.slice(0,80)+'")',n2);}
   else L.say(false,'TC-LS-078 2.Rd6 could not be tried: the king\'s answer to 1.Ra6+ was not read');});
  await block('TC-LS-078 fail','g156-kr-fail',async(b)=>{
   await D.openLesson(b,'Endgames',/^King & Rook Mate$/);await D.startDemoPaused(b);
   await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')==='More for this lesson');if(e)e.click();});await b.settle(500);
   const btn=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-fail"]');return e?(e.innerText||'').trim():null;});
   L.say(/The rook left hanging/.test(btn||''),'TC-LS-078 the lesson\'s More sheet offers the failure line "'+btn+'"',btn);
   await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-fail"]');if(e)e.click();});
   let n='';for(let i=0;i<60;i++){n=(await D.noteText(b))||'';if(/Only the two kings are left: a draw/.test(n))break;await b.page.waitForTimeout(300);}await b.settle(1200);
   const occ=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;return [...g.children].slice(0,64).map((k,i)=>k.querySelector('img')?i:-1).filter(i=>i>=0);});
   L.say(/Only the two kings are left: a draw/.test(n)&&!!occ&&JSON.stringify(occ)==='[19,36]','TC-LS-078 it plays from the lesson\'s own position to the note that says why it fails, and the board ends with the two kings alone, on d6 and e4 (cells '+JSON.stringify(occ)+')',{n:n.slice(0,90),occ});});
  L.done();
},'156-lesson-stages');
// CONTROL-RECORD: 92ac3d4c 2026-12-15 total=67 red=9 scope=trial:64687354ff45 how=batch 17 B4 LS5 work item 3, THE SUBJECT REMOVED, run with lessons.js at 931ab728 on disk: 931ab728's lessons.js on disk (King & Rook Mate scripted, no stages, no failure line) with the same bundle (chess.jsx unchanged by this build) - TC-LS-070 (two stage lessons), TC-LS-077 (the lessons with fails), TC-LS-078's schema and failure-line node lines and all five of its browser lines red (practice reads '1 of 11', 1.Ra6+ 'isn't the line', no failure button); the replay lines stay green because they test the app's stage code against this gate's own book, which the content cannot change; the tree with the lesson 67/0
// CONTROL-RECORD: 8eb78e0 2026-11-13 total=45 red=4 scope=trial:68181e018d4e how=TC-LS-076 THE SUBJECT REMOVED: t179, the tree before the repetition rule - the second and third occurrence lines and the draw line red, and the over-check throws (no draw to read); with the rule (t180 9aa49ab2df6f) 45/0
// CONTROL-RECORD: cc278cb4 2026-12-08 total=45 red=2 scope=trial:9fc956aa6ea8 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): the repetition sentence removed (_repTail='') - red: TC-LS-076; CT_SRC the mutant's chess.jsx
// CONTROL-RECORD: d9ce0aea 2026-12-14 total=52 red=3 scope=trial:0adbc03f8ab2 how=batch 17 B4 LS5 THE SUBJECT REMOVED (app): the tree before (06ddd998's chess.jsx: no pickFail, no 'What goes wrong' block) with this build's lessons.js - TC-LS-077's three browser lines red (no sheet block, the demo never leaves 'Press Play to watch', the start position stays); the node lines and the practice line green; the fix (trial a8f5a3b38a9a) 52/0
// CONTROL-RECORD: d9ce0aea 2026-12-14 total=52 red=3 scope=env:CT_LESSONS=lessons-06ddd998.js how=batch 17 B4 LS5 THE SUBJECT REMOVED (content): 06ddd998's lessons.js (no fails) for the node layer, on the fix bundle a8f5a3b38a9a - TC-LS-077's three node lines red (no failure line, nothing to replay, no stalemate)
// CONTROL-RECORD: 00904ec6 2026-12-15 total=54 red=4 scope=trial:292011995a53 how=batch 17 LS5, THE SUBJECT REMOVED: today's bundle (ae6eae65's app.js, before the change) - TC-LS-078 red: 2.Qe6 is refused ('its box grows from 12 squares to 14', the way out Kd4); its precondition (12 -> 14 by the gate's flood) green. Also red there, not this change's subject: the three TC-LS-077 lines (that bundle predates B4's failure-line build). Trial 7273b5ec77f5: 54 pass, 0 fail
// CONTROL-RECORD: 721958b2 2026-12-15 total=69 red=6 scope=trial:292011995a53 how=batch 17, the whole gate on the merged text (B4's King & Rook TC-LS-078 and B2's box-growth TC-LS-079), today's bundle (before both changes): TC-LS-079 red (2.Qe6 refused, 'grows from 12 squares to 14'), the three TC-LS-077 failure-line lines red (that bundle predates the Box Method's failure line), and B4's two browser TC-LS-078 failure-line lines red (no 'The rook left hanging' in the More sheet; the line not played); every node line and every other browser line green. Trial c8c561b66e17 (d6beca7c's chess.jsx): 69 pass, 0 fail
// CONTROL-RECORD: 650f04d7 2026-12-14 total=81 red=10 scope=trial:292011995a53 how=batch 17 B6, the whole gate on the merged text (B4's TC-LS-078, B2's TC-LS-079, B6's TC-LS-080), today's bundle (before all three changes; this tree's lessons.js served, node layer on this tree's chess.jsx): TC-LS-080 red x4 (Be5 answered by the centre-seeking king, 'is moving'; no 'What goes wrong' block; the failure line never plays; 'Now I'll try it' absent), TC-LS-079 red (2.Qe6 refused 12 -> 14), TC-LS-077 red x3 and TC-LS-078 red x2 (no failure-line UI). The fix trial 50464c459838 is 81 pass 0 fail
// CONTROL-RECORD: 08bc79b5 2026-12-23 total=39 red=2 scope=env:CT_G156_ONLY=none how=#557 LS17 B9, the node half alone with CT_LESSONS the lessons.js of 03f5f867 (Two-Rook Checkmate and King & Queen Mate still one fixed line, no stages, no failure line) - TC-LS-070 and TC-LS-077 (the lists of stage lessons and of lessons with failure lines) red; this tree 39/0. The re-keyed browser line TC-LS-074 (King & Pawn in place of King & Queen) has NOT been run against a control: CT_G156_ONLY=TC-LS-074 on a bundle where every lesson with a position practises free is the one to run
