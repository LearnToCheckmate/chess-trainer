'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761, 375x761, R19) and the narrowest named screen (se, 320x568): the two ends of the phone range US-INV-01 names, where the one-line wrong-move explanation runs out of room first.
// gates/regress/124-wrong-move-says-why.js - A WRONG MOVE ON PUZZLES AND IN THE DRILL SAYS WHY, IN ONE LINE. US-R132 / TC-R200a..e.
//
// WHY [#550 item (24), jobs/pz-one-message-slot-overwrites-the-hint-2026-09-28, its folded lead
// jobs/wrong-move-line-says-why-instead-of-isnt-it-try-again-2026-10-13 (Kunal's Desk answer say-why, 13 Oct 2026)]: every wrong move
// read "<move> isn't it. Try again", the same to the character for a blunder and a fair alternative. His bar: the line names the move and
// gives one reason in words; it differs between the two benchmark drill positions (cxb5 and Nxd7); it is never "isn't it" where a reason
// exists; where none exists it stays as it is (a miss is never blank); on Puzzles it fits the one-line row.
// HOW THE APP DOES IT (chess.jsx): wrongWhy reads the board alone - the reply that mates, the moved piece left en prise, another piece
// left en prise - and names the capture; failing that, the analysis engine's reply (300ms) is described by replyWhy, by what the board
// proves after it or by the engine's own score in the drill's band words. Over the 890 library puzzles the board alone gives a reason for
// 8141 of 25978 wrong first moves (31.3%: 1123 mate, 5822 hangs, 1196 drops), measured at #550; the rest wait on the engine.
// WHAT IT READS: A-B are NODE blocks over chess.jsx through gates/engine-extract.js (the shipped functions). C-E are BROWSER blocks over the
// bundle under test (CT_APP): the Puzzles screen's first library puzzle (Re7, drive/puzzles 'train-fail') and the mistakes drill on the
// job's two benchmark positions, each card's stored move set to another legal move so cxb5 and Nxd7 are wrong there.
// CONTROL-RECORD: c539ae4 2026-11-11 total=21 red=5 scope=trial:8b141ccb9067 how=#550 item (24): the tree before say-why - TC-R200c at both geometries and the three TC-R200d lines red; A, B and E green
// CONTROL-RECORD: c539ae4 2026-11-11 total=8 red=5 scope=env:CT_SRC=c124-null how=wrongWhy and replyWhy both returning null - TC-R200a A1 A3 and TC-R200b B1 B2 B3 red
// CONTROL-RECORD: 66bcd7f 2026-11-13 total=12 red=2 scope=env:CT_SRC=tip-chess.jsx how=#550 HEX-T-03: the branch tip's chess.jsx (before the gist and the baseline) - TC-R209e B5 and B7 red; B6, B8 and every A/B line green
// CONTROL-RECORD: 359de94 2026-11-13 total=15 red=2 scope=env:CT_SRC=tip-chess.jsx how=#550 jobs/drill-reply-description-leads-with-a-side-effect-not-the-capture-2026-11-13: the branch tip's chess.jsx (fbd9ff8) - TC-R209e B9 and B10 red, reading 'allows Qxh6, which hits the bishop on d2: you go from winning to clearly better'; B9 PRECONDITION and every other A/B line green; with the fix 15/0, and the full gate (C-E browser blocks) 28/0 on t3 18c1452bf0b3
// CONTROL-RECORD: 55ca2c7 2026-11-13 total=69 red=12 scope=trial:f04242ef6603 how=#550 cg7: the branch tip's bundle (before missWhy) - TC-R210c red on K2 K5 K6 at kunal761 and 320x568 (two lines each); every other line green, K7 K8 K10 included
// CONTROL-RECORD: 55ca2c7 2026-11-13 total=23 red=3 scope=env:CT_SRC=tip-chess.jsx how=#550 cg7: the branch tip's chess.jsx d04a8ed0b851 (no missWhy) - TC-R210a K2 K5 K6 red; the null cards and every TC-R210b must-not line green
// CONTROL-RECORD: e14a1d6 2026-11-13 total=83 red=16 scope=trial:aee112168086 how=#550 jobs/drill-engine-reason-overflows-its-box-2026-11-13: the bundle before 8b5bfe7's drill-box fix (and before cg7) - TC-R211 x4 red (kunal761: 3 of 4 lines shown, the chip over 2, one tap shows 3; se: a line cut at the 74px box's edge, the chip over 2, one tap leaves 1 hidden); the other 12 red are cg7's block F, which that bundle predates (K5 at se there reads the job's own case, '...chases the knight off f3: you go from slightly better to level. Try again.', cut true); on t5 bade581b40e6 83/0
// CONTROL-RECORD: 2878e1b 2026-11-13 total=31 red=4 scope=env:CT_SRC=tip-chess.jsx how=#550 helper B (jobs/drill-reply-capture-with-check-described-by-its-side-effect-2026-11-13): the branch tip's chess.jsx (f901598, md5 9089e1e7b7ee) - TC-R212a H1 and H2 red ('lets them guard the rook on f8 (Qxf2+)'), TC-R212b H3 red ('allows Ne3+, which chases the queen off c2, ...') and H4 red ('allows Qxe6+, trading queens, ...'); H5 (a pawn taken with check keeps no phrase) and every older A/B/G line green. With the fix 31/0, and the full gate (C-F browser blocks) 88/0 on t3 ba391150e6f8
// CONTROL-RECORD: 1330c7e 2026-11-14 total=96 red=4 scope=trial:d61a28998af1 how=#550 helper lessons, cg7 second pass: the branch tip's bundle (29bb4ce, before missWhy (4) guardhit) - TC-R210c K7 red at kunal761 and 320x568 (first line "isn't it", then the engine's "allows f5, which chases the bishop off e4"); with the fix 97/0 on t2 c13e41843219
// CONTROL-RECORD: 1330c7e 2026-11-14 total=35 red=1 scope=env:CT_SRC=tip-chess.jsx how=#550 helper lessons: 29bb4ce's chess.jsx (12951933e096, no guardhit) - TC-R210a K7 red (null); arms defanged one at a time on 1330c7e's source: the push-is-safe SEE test removed reddens N7 (35/1), the hits-the-moved-piece test removed reddens N2 N3 N6 (35/3), the moved-piece-not-lost SEE test removed reddens N9 (35/1)
// CONTROL-RECORD: 0b642105 2026-12-26 total=99 red=4 scope=trial:b7847037eb3c how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--124.json, break the-bubble-hangs-over-the-board: the bubble hangs from the board's top edge down over its first ranks instead of standing on it, so the wrong-move line covers squares of the board - red: TC-R200c, TC-R211; each of them passes on the code as it stands (99 of 99 in the checks' own run, k4)
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: SOME launches in this file pass ct_pool and the others take the app's own default, so where an engine runs it is the POOLED Stockfish path (or this machine's default) and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Whether each assertion depends on that branch was not judged per launch (gates/audit/engine-branch-stated.sh asks for this line on any gate naming ct_pool).
const L=require('../lib');const Z=require('../drive/puzzles');
const E=require('../engine-extract.js');
console.log('124-wrong-move-says-why: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5+' (blocks A-B); bundle '+(process.env.CT_APP||'app.js')+' (blocks C-E)');
const mvOf=(p,from,to)=>E.getLegal(p).find(m=>E.rc2sq(m.fr,m.fc)===from&&E.rc2sq(m.tr,m.tc)===to);
// his six cards that read "isn't it" for his own move (claude/agents/HINT-TEXTS-550.md, cards 2, 5, 6, 7, 8, 10): [id, fen, his move, the
// review's best move, the board reason the line must carry (null: none is provable, so none is printed)]
const SIX=[
  ['K2','rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq e3 0 1','Bb4+','exd4','is met by c3, which blocks and hits the bishop'],
  ['K5','rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq e6 0 1','Nf3','dxe5','lets the pawn on e5 get away (e4)'],
  ['K6','r2qk2r/ppp2ppp/2nbpn2/3p4/3P2b1/2PBPN2/PP3PPP/RNBQ1RK1 w kq - 0 1','Qc2','h3','unguards f3: only gxf3 meets Bxf3'],
  ['K7','rnb2r1k/ppqp1ppB/3bp3/8/3P2n1/2P2NN1/PPQ2PPP/R1B1R1K1 w - - 0 1','Be4','Re4','is met by f5, which guards g4 and hits the bishop'],   // #550 cg7 second pass: missWhy (4) guardhit
  // K8 and K10 stay null, measured at depth 16-18 (stockfish-18-lite): K8 Ba6 +5.9 -> +3.5, the reply Bxe5 an even trade that breaks the Ne5/Bg3
  // battery on the queen (the point lies three plies deep, past any two-ply board reading); the drill's engine line names it ("allows Bxe5, trading
  // its bishop for your knight"). K10 Re7 -0.4 -> -1.4, the reply e5 captures, checks and hits nothing (moveGist: "stakes out the centre") and the
  // engine's follow-up is Re8 back; at the drill's 300ms the drop reads 0.97 (-0.38 to -1.35), under replyWhy's floors (1.5 for a band, 1.0 for a described reply), so no line is printed. Positional.
  ['K8','5rk1/pBqb1pbp/4p1p1/1p1nN3/2pP4/2P3B1/PP3PPP/R2QR1K1 w - - 0 1','Ba6','Bxd5',null],
  ['K10','r3r1k1/p2q1p1p/1p1p2pB/1Pp5/3bPP2/1Q6/1PP3PP/3RR2K b - - 0 1','Re7','Qb7',null],
];
const B1='rn2kb1r/p3qppp/2p2n2/1N2p1B1/2B1P3/1Q6/PPP2PPP/R3K2R b KQkq - 0 1',B2='4kb1r/p2B1ppp/4qn2/4p1B1/4P3/1Q6/PPP2PPP/2KR4 b k - 0 1';
L.run(async()=>{
  // ── A. THE BOARD ALONE (wrongWhy) ─────────────────────────────────────────────────────────────────────────────────────────────
  {const p=E.fromFEN('7k/pb3rpp/2p5/5p2/3P4/8/PPP2PPP/4R1K1 w - - 0 1');   // the library's first generated puzzle; Re7 drops the rook to Rxe7
   const w=E.wrongWhy(p,mvOf(p,'e1','e7'));
   L.say(!!w&&w.kind==='hangs'&&w.text==='hangs the rook (Rxe7)','TC-R200a A1 Re7 hangs the rook, named with the capture that takes it ('+(w&&w.text)+')',w);
   const q=E.fromFEN('6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1');const m=E.wrongWhy(q,mvOf(q,'g2','g3'));   // any quiet move: Black has no mate, nothing hangs
   L.say(m===null,'TC-R200a A2 a move that leaves nothing en prise and allows no mate has NO board reason (null), so the line stays as it was',m);
   const k=E.fromFEN('4r1k1/5ppp/8/8/8/8/P4PPP/6K1 w - - 0 1');   // the back rank: White's king boxed by its own pawns, Black's rook on e8
   const a3=E.wrongWhy(k,mvOf(k,'a2','a3')),h3=E.wrongWhy(k,mvOf(k,'h2','h3'));
   L.say(!!a3&&a3.kind==='mate'&&a3.text==='allows mate (Re1#)','TC-R200a A3 a3 leaves the back rank open: "allows mate (Re1#)" ('+(a3&&a3.text)+')',a3);
   L.say(h3===null,'TC-R200a A4 h3 makes room for the king, so the same position gives no reason for it (the mate branch is not a default)',h3);}
  // ── B. THE ENGINE'S REPLY (replyWhy), fed the score the analysis worker would send ─────────────────────────────────────────────
  {const p1=E.fromFEN(B1),g1=E.makeMove(p1,mvOf(p1,'c6','b5')),r1=mvOf(g1,'c4','b5');
   const p2=E.fromFEN(B2),g2=E.makeMove(p2,mvOf(p2,'f6','d7')),r2=mvOf(g2,'b3','b8');
   const t1=E.replyWhy(g1,r1,{cp:509,mate:null}),t2=E.replyWhy(g2,r2,{cp:null,mate:2});
   L.say(t1==='allows Bxb5+ and then you are losing','TC-R200b B1 cxb5: the engine\'s reply Bxb5+ at +5.09 for White reads "allows Bxb5+ and then you are losing" (PZ22, the second reader: "leaves you losing" is no plain English) ('+t1+')');
   L.say(t2==='allows mate in 2 (Qb8+)','TC-R200b B2 Nxd7: the engine\'s mate in 2 reads "allows mate in 2 (Qb8+)" ('+t2+')');
   L.say(!!t1&&!!t2&&t1!==t2,'TC-R200b B3 the two benchmark positions get DIFFERENT reasons');
   const t3=E.replyWhy(g1,r1,{cp:40,mate:null});
   L.say(t3===null,'TC-R200b B4 the same reply at +0.40 (not clearly worse) and only a pawn captured gives NO reason: a pawn won is not named, a level band is not a reason ('+t3+')');
   // #550 HEX-T-03 (docs/hint-audit-2026-11-12; jobs/drill-hints-name-the-positions-point-2026-11-12): the reply described by what it does
   // (moveGist's threat, board-proven) and the drill's baseline (base: the engine's score BEFORE the wrong move, mover's side). B5-B8.
   const q=E.fromFEN('4k3/8/2n5/8/8/8/8/4KB2 b - - 0 1'),gq=E.makeMove(q,mvOf(q,'e8','d8')),rq=mvOf(gq,'f1','b5');   // after Kd8 the c6 knight has no guard; Bb5 is a new attack on it
   const t5=E.replyWhy(gq,rq,{cp:300,mate:null});
   L.say(t5==='allows Bb5, which hits the knight on c6, and then you are losing','TC-R209e B5 a reply that hits an unguarded piece is described by what it does, beside the band ('+t5+')');
   const t6=E.replyWhy(gq,rq,{cp:20,mate:null});
   L.say(t6===null,'TC-R209e B6 the same reply with the position level (no band, no baseline) gives NO reason: a threat that costs nothing is not one ('+t6+')');
   const t7=E.replyWhy(g1,r1,{cp:40,mate:null},3.0);
   L.say(t7==='allows Bxb5+: you go from winning to level','TC-R209e B7 cxb5 with the drill\'s baseline (+3.0 before, -0.4 after, for Black): the slide from winning to level is named ('+t7+')');
   const t8=E.replyWhy(g1,r1,{cp:40,mate:null},0.6);
   L.say(t8===null,'TC-R209e B8 the same reply from a baseline of +0.6 (a drop of 1.0, one band) gives no reason, as B4 ('+t8+')');
   // #550 jobs/drill-reply-description-leads-with-a-side-effect-not-the-capture-2026-11-13: after 1.h3 here Black's Qxh6 TAKES White's queen
   // and Bxh6 takes back; the line read "allows Qxh6, which hits the bishop on d2". A capture is named first, and an even trade is not a threat.
   const pc=E.fromFEN('r4rk1/np6/3pNq1Q/p2p4/2bP4/2P5/3B1PPP/R3R1K1 w - - 0 1'),gc=E.makeMove(pc,mvOf(pc,'h2','h3')),rc=mvOf(gc,'f6','h6');
   const t9=E.replyWhy(gc,rc,{cp:-200,mate:null},3.5);
   L.say(!!rc&&!!E.getLegal(E.makeMove(gc,rc)).find(m=>E.rc2sq(m.tr,m.tc)==='h6'),'TC-R209e B9 PRECONDITION after 1.h3 Qxh6 White can take back on h6 (Bxh6), so it is an even trade',!!rc);
   L.say(t9==='allows Qxh6, trading queens: you go from winning to clearly better','TC-R209e B9 a reply that captures is described by its capture first, and an even queen trade is called a trade ('+t9+')');
   L.say(!!t9&&!/\b(hits|chases|pins)\b/.test(t9),'TC-R209e B10 an even trade is not called a threat: no "hits", "chases" or "pins" in the line ('+t9+')');}
  // ── G. HIS SIX CARDS, THE BOARD READ AGAINST THE CARD'S BEST MOVE (missWhy) [#550 cg7; jobs/drill-hints-name-the-positions-point-2026-11-12,
  // the independent checker's gap: playing his own move on his ten cards (claude/agents/HINT-TEXTS-550.md) gave a reason on 4; these 6 read
  // "isn't it. Try again" whenever the 300ms engine reply named nothing]. Each line is what the drill puts after "✗ <move> " from the board
  // alone: wrongWhy, else missWhy. Four are provable on the board (K7 since the second pass, missWhy (4)); two are not (K8, K10), and must stay null so the line stays honest.
  {const mw=(f,ps,bs)=>{try{const p=E.fromFEN(f);const pm=E.findMoveBySAN(p,ps),bm=E.findMoveBySAN(p,bs);const w=E.wrongWhy(p,pm);if(w)return w.text;return (typeof E.missWhy==='function'&&E.missWhy(p,pm,bm)||{}).text||null;}catch(e){return 'THREW '+e.message;}};
   for(const [id,f,ps,bs,want] of SIX){const t=mw(f,ps,bs);
     if(want)L.say(t===want,'TC-R210a '+id+' '+ps+' (best '+bs+') reads "'+ps+' '+want+'" from the board ("'+t+'")',{t});
     else L.say(t===null,'TC-R210a '+id+' '+ps+' (best '+bs+'): nothing on the board alone proves a point, so NO board reason - the line keeps what it had ('+t+')',{t});}
   // where each reading must NOT fire
   const NOT=[
     ['N1','rnbqkbnr/pppp1ppp/8/4p3/3P4/8/PPP1PPPP/RNBQKBNR w KQkq e6 0 1','dxe5','dxe5','the best move itself is not a wrong move'],
     ['N2','r2qk2r/ppp2ppp/2nbpn2/3p4/3P2b1/2PBPN2/PP3PPP/RNBQ1RK1 w kq - 0 1','Qe2','h3','Qe2 still guards the knight on f3'],
     ['N3','r2qk2r/ppp2ppp/2nbpn2/3p4/3P2b1/2PBPN2/PP3PPP/RNBQ1RK1 w kq - 0 1','Nbd2','h3','the knight on d2 adds a guard, and the queen stays on d1'],
     ['N4','rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PP3PPP/RNBQKBNR b KQkq - 0 1','Bb4+','exd4','with no c-pawn only a piece can block the check, so nothing blocks and hits'],
     ['N5','rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq e3 0 1','Nf6','exd4','Nf6 takes nothing, and exd4 was an even trade (not a win of material), so there is nothing it lets go'],
   // #550 cg7 second pass, missWhy (4) guardhit: where it must stay silent
   ['N6','rnb2r1k/ppqp1ppB/3bp3/8/3P2n1/2P2NN1/PPQ2PPP/R1B1R1K1 w - - 0 1','Bd3','Re4','f5 still guards g4 but does not hit a bishop on d3, so no push both guards and hits'],
   ['N7','rnb2r1k/ppqp1ppB/3b4/8/3P2n1/2P2NN1/PPQ2PPP/R1B1R1K1 w - - 0 1','Be4','Re4','with no pawn on e6 the push f5 is simply lost (Bxf5 or Nxf5), so it is no answer'],
   ['N8','rnb2r1k/ppqp1ppB/3bp3/8/3P2n1/2P2NN1/PPQ2PPP/R1B1R1K1 w - - 0 1','Kf1','Re4','a king move: nothing for a pawn push to hit'],
   ['N9','1r1q1rk1/1pp2ppp/p3p3/n2n4/3P4/2P4P/P1PBBPP1/1R1Q1RK1 w - - 0 1','Bb5','c4','Bb5 gives the bishop for a pawn to axb5, so c6 guarding d5 and hitting it is not the point (a generated puzzle; the one other firing over 1127 wrong moves)'],
   ];
   for(const [id,f,ps,bs,why] of NOT){const t=mw(f,ps,bs);L.say(t===null,'TC-R210b '+id+' '+ps+' (best '+bs+'): '+why+' - no board reason ('+t+')',{t});}}
  // ── H. A REPLY THAT CAPTURES OR GIVES CHECK IS DESCRIBED BY THAT FIRST [#550 helper B, jobs/drill-reply-capture-with-check-described-by-its-
  // side-effect-2026-11-13]: on B9's position (best Nxf8) Bg5 read "lets them guard the rook on f8 (Qxf2+)" - a queen taking a pawn WITH CHECK,
  // named by its side effect. missWhy's letsgo and replyWhy each name a capture or a check first; the gist (hits, chases, pins) comes after it.
  {const pb=E.fromFEN('r4rk1/np6/3pNq1Q/p2p4/2bP4/2P5/3B1PPP/R3R1K1 w - - 0 1');let h1=null;try{const w=E.wrongWhy(pb,E.findMoveBySAN(pb,'Bg5'));h1=w?w.text:((typeof E.missWhy==='function'&&E.missWhy(pb,E.findMoveBySAN(pb,'Bg5'),E.findMoveBySAN(pb,'Nxf8')))||{}).text||null;}catch(e){h1='THREW '+e.message;}
   L.say(h1==='lets them take the pawn with check (Qxf2+)','TC-R212a H1 Bg5 (best Nxf8): the saving reply Qxf2+ is described as what it is, a capture with check - "lets them take the pawn with check (Qxf2+)" ("'+h1+'")',{h1});
   L.say(!!h1&&!/\bguard\b/.test(h1),'TC-R212a H2 the line does not describe Qxf2+ by its side effect (no "guard") ("'+h1+'")',{h1});
   const pk=E.fromFEN('rnb2r1k/ppqp1ppB/3bp3/8/3P2n1/2P2NN1/PPQ2PPP/R1B1R1K1 w - - 0 1'),gk=E.makeMove(pk,mvOf(pk,'g1','f1')),rk=mvOf(gk,'g4','e3');
   const h3=E.replyWhy(gk,rk,{cp:300,mate:null});
   L.say(h3==='allows Ne3+, a check that chases the queen off c2, and then you are losing','TC-R212b H3 K7\'s position, Kf1: the engine\'s reply Ne3+ is a check first and a chase after ("'+h3+'")',{h3});
   const pq=E.fromFEN('4kb1r/p2B1ppp/4qn2/4p1B1/4P3/1Q6/PPP2PPP/2KR4 b k - 0 1'),gq2=E.makeMove(pq,mvOf(pq,'e8','e7')),rq2=mvOf(gq2,'b3','e6');
   const h4=E.replyWhy(gq2,rq2,{cp:300,mate:null});
   L.say(h4==='allows Qxe6+, trading queens with check, and then you are losing','TC-R212b H4 B2\'s position, Ke7: Qxe6+ is a queen trade WITH CHECK, said as one ("'+h4+'")',{h4});
   const h5=E.replyWhy(E.makeMove(E.fromFEN(B1),mvOf(E.fromFEN(B1),'c6','b5')),mvOf(E.makeMove(E.fromFEN(B1),mvOf(E.fromFEN(B1),'c6','b5')),'c4','b5'),{cp:509,mate:null});
   L.say(h5==='allows Bxb5+ and then you are losing','TC-R212b H5 a PAWN taken with check keeps no phrase (B1, B4: its SAN says both) ("'+h5+'")',{h5});}
  if(process.env.CT_SRC){L.note('CT_SRC set: browser blocks C-F skipped');return;}
  // ── C. PUZZLES: Re7 on the first library puzzle, the one-line row ──────────────────────────────────────────────────────────────
  /* RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H, 19 Dec 2026]: the ✗ line of Puzzles and of the drill opens in the white bubble over the card (drive/puzzles said()), so C to H
     read the bubble: the same words, every character painted (it was 'not cut by its row / its box'), and H's longest reason whole or one scroll away under the fade (it was one tap on a chip) */
  {for(const geo of ['kunal761','se']){const b=await L.launch(L.geoOpts({geo,name:'say-why-pz-'+geo}));await b.open();let ok=true;
    try{await Z.states['train-fail'](b);await b.settle(400);}catch(e){ok=false;}
    const w=await Z.said(b);const r=w&&/^✗/.test(w.t)?{t:w.t,cut:w.painted<w.chars||w.sh>w.ch+1,painted:w.painted,chars:w.chars,over:w.over}:null;
    L.say(ok&&!!r,'TC-R200c '+geo+' PRECONDITION the wrong move Re7 was played and a ✗ line is on screen',r);
    L.say(!!r&&r.t==='✗ Re7 hangs the rook (Rxe7).'&&!r.cut&&!r.over,'TC-R200c '+geo+' Puzzles: the line names the move and its reason, whole in the white bubble and over no square of the board ("'+(r&&r.t)+'")',r);
    L.say(b.errs.length===0,'TC-R200c '+geo+' zero app errors',b.errs.slice(0,3));
    await b.close();}}
  // ── D. THE DRILL: the two benchmark positions, the engine's reason arriving within five seconds ─────────────────────────────────
  {const lines={};
   for(const [fen,from,to,key] of [[B1,'c6','b5','cxb5'],[B2,'f6','d7','Nxd7']]){
    const p=E.fromFEN(fen);const alt=E.getLegal(p).find(m=>!(E.rc2sq(m.fr,m.fc)===from&&E.rc2sq(m.tr,m.tc)===to));const uci=E.rc2sq(alt.fr,alt.fc)+E.rc2sq(alt.tr,alt.tc);
    const row={fen,uci,label:'Blunder',played:'Kd1',ts:1791000000000,last:null,why:'w',hint:'h'};
    const b=await L.launch({geo:'kunal761',name:'say-why-drill-'+key,store:{ct_mymistakes:[row,{...row,ts:1791000001000,fen:'4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1',uci:'b2b7'}],ct_pool:'3'}});await b.open();let ok=true;
    try{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(2500);await b.move(from,to,0);}catch(e){ok=false;}
    let t=null;const t0=Date.now();while(Date.now()-t0<9000){const w=await Z.said(b);t=w&&/^✗/.test(w.t)?w.t:null;if(t&&!/isn't it/.test(t))break;await b.page.waitForTimeout(300);}
    lines[key]=t;
    L.say(ok&&!!t,'TC-R200d '+key+' PRECONDITION the drill rejected the move with a ✗ line',{t});
    L.say(!!t&&!/isn't it/.test(t)&&new RegExp('^✗ '+key.replace('+','\\+')+' (allows|hangs|drops) .+\\. Try again\\.$').test(t),'TC-R200d '+key+' the drill line names the move and one reason, within 9s of the move ("'+t+'")',{t,ms:Date.now()-t0});
    await b.close();}
   L.say(!!lines.cxb5&&!!lines.Nxd7&&lines.cxb5.replace('cxb5','')!==lines.Nxd7.replace('Nxd7',''),'TC-R200d the two benchmark positions read DIFFERENT reasons',lines);}
  // ── E. NO REASON: the line stays as it was ─────────────────────────────────────────────────────────────────────────────────────
  // #550: the fixture carries wc (already graded), as gate 123's does. Without it the a41 Home re-grade correctly finds Kd1 is no Mistake or
  // Blunder (K+Q v K, still completely winning) and removes the card before the drill can open - measured on t164: no practice card on Review.
  {const row={fen:'4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1',uci:'b2b7',label:'Blunder',played:'Kd1',ts:1791000000000,last:null,why:'w',hint:'h',wc:{g:'Blunder',drop:30,v:1}};
   const b=await L.launch({geo:'kunal761',name:'say-why-none',store:{ct_mymistakes:[row,{...row,ts:1791000001000,fen:'4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1',uci:'c2c7'}],ct_pool:'3'}});await b.open();let ok=true;
   try{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(2500);await b.move('e1','d1',0);}catch(e){ok=false;}
   await b.page.waitForTimeout(6000);
   const w=await Z.said(b);const t=w&&/^✗/.test(w.t)?w.t:null;
   L.say(ok&&!!t&&/^✗ Kd1 isn't it/.test(t),'TC-R200e a wrong move with no reason (Kd1, still completely winning) keeps the line it had, six seconds on ("'+t+'")',{t});
   await b.close();}
  // ── F. HIS SIX CARDS IN THE DRILL [#550 cg7]: his own move played on each, at 375x761. The FIRST ✗ line painted is read (polled every
  // 40ms, so it is the board's line and not the engine's, which cannot arrive before its 300ms search), then again three seconds on.
  // A board reason must be the first line, must not be replaced, and must not be cut by its box. The two with no board reason (K8, K10) must open
  // on the honest "isn't it" line (what the engine may add later is block D's business, and is not asserted here).
  // The four with a board reason are read at 320x568 too, where the box is narrowest (74- and 66-character drafts of the Qc2 line were cut there).
  for(const [geo,id,fen,ps,bs,want] of [...SIX.map(x=>['kunal761',...x]),...SIX.filter(x=>x[4]).map(x=>['se',...x])]){
    const p=E.fromFEN(fen);const bm=E.findMoveBySAN(p,bs),pm=E.findMoveBySAN(p,ps);const uci=E.rc2sq(bm.fr,bm.fc)+E.rc2sq(bm.tr,bm.tc);
    const row={fen,uci,label:'Mistake',played:ps,ts:1791000000000,last:null,why:bs+' was stronger.',hint:'h',wc:{g:'Mistake',drop:15,v:1}};
    const b=await L.launch(L.geoOpts({geo,name:'say-why-card-'+id+'-'+geo,store:{ct_mymistakes:[row,{...row,ts:1791000001000,fen:'4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1',uci:'b2b7',played:'Kd1'}],ct_pool:'3'}}));await b.open();let ok=true;
    try{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(2500);
      ok=await b.page.evaluate((ps)=>((document.querySelector('[data-ct="pz-top"]')||{}).innerText||'').includes('you played '+ps+' here'),ps);
      await b.move(E.rc2sq(pm.fr,pm.fc),E.rc2sq(pm.tr,pm.tc),0);}catch(e){ok=false;}
    const read=async()=>{const w=await Z.said(b);return w&&/^✗/.test(w.t)?{t:w.t,cut:w.painted<w.chars||w.sh>w.ch+1,painted:w.painted,chars:w.chars}:null;};
    let first=null;const t0=Date.now();while(Date.now()-t0<2500){first=await read();if(first)break;await b.page.waitForTimeout(40);}
    await b.page.waitForTimeout(3000);const later=await read();
    L.say(ok&&!!first,'TC-R210c '+geo+' '+id+' PRECONDITION the drill opened on his card ("you played '+ps+' here") and rejected '+ps+' with a ✗ line',{first});
    if(want){const exp='✗ '+ps+' '+want+'. Try again.';
      L.say(!!first&&first.t===exp,'TC-R210c '+geo+' '+id+' the first line is the board\'s reason: "'+(first&&first.t)+'"',{first,exp});
      L.say(!!later&&later.t===exp&&!later.cut,'TC-R210c '+geo+' '+id+' three seconds on it is unchanged and whole in the white bubble, nothing left to scroll ("'+(later&&later.t)+'", cut '+(later&&later.cut)+')',{later});}
    else L.say(!!first&&/^✗ \S+ isn't it/.test(first.t),'TC-R210c '+geo+' '+id+' no board reason: the first line is the honest one ("'+(first&&first.t)+'")',{first});
    L.say(b.errs.length===0,'TC-R210c '+geo+' '+id+' zero app errors',b.errs.slice(0,3));
    await b.close();}
  // ── H. THE LONGEST ENGINE REASON IN THE DRILL'S BOX [#550 jobs/drill-engine-reason-overflows-its-box-2026-11-13]: '✗ Nf3 allows e4, which chases
  // the knight off f3: you go from slightly better to slightly worse. Try again.' was 111px of content in a 72px box at 320x568. The longest line
  // replyWhy's grammar can write (a promotion SAN, the longest gist - 'pins the knight to the queen' - the widest band drop the ':' clause allows,
  // and the second-try ending) is put into the drill's message box on the E card and the box is asked to measure again (a scroll event). Asserted
  // at kunal761 and 320x568: folded, every line that shows is whole and the 'more' chip covers none of them; one tap shows every line inside the
  // message and the screen; the board does not move. [RE-KEYED batch 18 LY26: it is planted in the white bubble; at rest every line that shows is whole and, where there is
  // more, the last one fades; every character of it can be read, the last painted once it is really scrolled to its end; the board does not move and the bubble is over none
  // of it.] The string is computed below, not observed, because which reply the 300ms engine picks
  // is not under the gate's control (CLAUDE.md: a predicate on which answer an engine returns is a coin flip).
  {const LONG='\u2717 exd8=Q+ allows Qxe7+, which pins the knight to the queen: you go from completely winning to slightly worse. Tap \u{1F441} to see the move.';
   const p0=E.fromFEN('4k3/8/2n5/8/8/8/8/4KB2 b - - 0 1');
   L.say(LONG.length>=String(E.replyWhy(E.makeMove(p0,mvOf(p0,'e8','d8')),mvOf(E.makeMove(p0,mvOf(p0,'e8','d8')),'f1','b5'),{cp:300,mate:null})||'').length+40,'TC-R211 PRECONDITION the planted line ('+LONG.length+' characters) is longer than a real engine reason (gate B5) by 40 or more');
   for(const geo of ['kunal761','se']){
    const row={fen:'4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1',uci:'b2b7',label:'Blunder',played:'Kd1',ts:1791000000000,last:null,why:'w',hint:'h',wc:{g:'Blunder',drop:30,v:1}};
    const b=await L.launch(L.geoOpts({geo,name:'say-why-long-'+geo,store:{ct_mymistakes:[row,{...row,ts:1791000001000,fen:'4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1',uci:'c2c7'}],ct_pool:'3'}}));await b.open();let ok=true;
    try{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(2500);await b.move('e1','d1',0);await b.settle(1500);}catch(e){ok=false;}
    const bd0=await b.board();
    /* the planted text takes the place of the bubble's own words: the head and the text after it, wherever each is drawn */
    const planted=ok&&await b.page.evaluate((LONG)=>{const e=[...document.querySelectorAll('[role=dialog]')].find(x=>x.getBoundingClientRect().height>1&&getComputedStyle(x).backgroundColor==='rgb(245, 243, 238)');if(!e)return false;
      const sc=[...e.querySelectorAll('*')].find(x=>/auto|scroll/.test(getComputedStyle(x).overflowY));if(!sc)return false;
      for(const t of [...e.querySelectorAll('sm-tx')])t.replaceWith(document.createTextNode(t.textContent));/* batch 18 HM31: 'Try again, or tap' and his bulb are a text with a sign in it, three nodes that would keep their words; one plain text again before it is overwritten */
      const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);const ns=[];let n;while((n=w.nextNode()))if(/\S/.test(n.data))ns.push(n);if(!ns.length)return false;
      const i=LONG.indexOf(',')+1;const inS=ns.filter(x=>sc.contains(x)),out=ns.filter(x=>!sc.contains(x));if(!inS.length)return false;
      for(const x of ns){const g=x.parentElement&&x.parentElement.closest('[data-san-piece]');if(g)g.remove();else x.data='';}
      const host=inS.find(x=>x.isConnected)||null;if(!host)return false;if(out.length&&out[0].isConnected){out[0].data=LONG.slice(0,i);host.data=LONG.slice(i+1);}else host.data=LONG;return true;},LONG);
    await b.settle(500);await b.page.evaluate(()=>window.dispatchEvent(new Event('resize')));await b.settle(400);
    const f=await Z.said(b);const lns=f?Math.round(f.sh/19):0;
    L.say(ok&&planted&&!!f&&f.chars>=100&&lns>=3,'TC-R211 '+geo+' PRECONDITION the drill showed its ✗ line and the longest engine reason was planted in its bubble ('+(f&&f.chars)+' characters, about '+lns+' lines in a '+(f&&f.h)+'px bubble)',f);
    L.say(!!f&&f.part===0&&(f.painted===f.chars||f.fades===true),'TC-R211 '+geo+' the lines that show are whole ('+(f&&f.painted)+' of '+(f&&f.chars)+' characters, cut by the edge '+(f&&f.part)+')'+(f&&f.painted<f.chars?', and the last line fades to say there is more':': all of it, at once'),f);
    const o=f?await Z.saidEnd(b):null;
    L.say(!!f&&!!o&&f.reach===f.chars&&o.atBottom,'TC-R211 '+geo+' the whole reason can be read: '+(f&&f.reach)+' of '+(f&&f.chars)+' characters, the last one painted at the end of its scroll ('+(o&&o.moved)+'px)',{f,o});
    L.say(!!f&&!f.over&&f.top>=-0.5,'TC-R211 '+geo+' and the bubble is on the screen, over no square of the board ('+(f&&f.top)+'..'+(f&&f.bot)+')',f);
    const bd1=await b.board();
    L.say(!!bd0&&!!bd1&&Math.abs(bd0.y-bd1.y)<0.5&&Math.abs(bd0.w-bd1.w)<0.5,'TC-R211 '+geo+' the board did not move',{bd0,bd1});
    L.say(b.errs.length===0,'TC-R211 '+geo+' zero app errors',b.errs.slice(0,3));await b.close();}}
},'124-wrong-move-says-why');
