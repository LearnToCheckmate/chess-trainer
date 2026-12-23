// CONTROL-RECORD: ad34c09 2026-11-11 total=39 red=1 scope=env:CT_SRC=nc-A how=clause A removed (no lossWin test in rule 3's ok) - TC-R194b A1 red alone
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: its assertions read the app's move grading (the brilliant rule), which the screen size does not change, so his phone (kunal761, 375x761, R19) is the one geometry; the layout at other widths is the sweep gates' (26, 35, 177/178).
// CONTROL-RECORD: ad34c09 2026-11-11 total=39 red=1 scope=env:CT_SRC=nc-B how=clause B removed (originPre not subtracted on the hanging arm) - TC-R194c B1 red alone
// CONTROL-RECORD: ad34c09 2026-11-11 total=39 red=2 scope=env:CT_SRC=nc-C how=clause C removed (hangAge read, never applied) - TC-R194d C3 and TC-R194i G2 red
// CONTROL-RECORD: ad34c09 2026-11-11 total=39 red=1 scope=env:CT_SRC=nc-D how=clause D removed (the landing arm counts in check) - TC-R194e D1 red alone
// CONTROL-RECORD: ad34c09 2026-11-11 total=39 red=1 scope=env:CT_SRC=nc-E how=clause E removed (a lost piece's landing arm always counts) - TC-R194f E1 red alone
// CONTROL-RECORD: ad34c09 2026-11-11 total=39 red=1 scope=env:CT_SRC=nc-K how=clause K removed (no forking-check arm) - TC-R194g K1 red alone
// CONTROL-RECORD: ad34c09 2026-11-11 total=39 red=1 scope=env:CT_SRC=nc-def how=BRIL_RULE_DEFAULT back to 1 - TC-R194a H1 red alone
// CONTROL-RECORD: ad34c09 2026-11-11 total=44 red=3 scope=trial:ae73915f78b8 how=the bundle before rule 3 (t64, no New features row for it) - TC-R194k Z1, Z2 and Z3 red; the node blocks green
// CONTROL-RECORD: a4182f6e 2026-12-01 total=40 red=2 scope=env:CT_SRC=chess.jsx-of-a4182f6e-md5-7c9b0ced4ccc how=#554 B3, his pick B on q25: the tree before - TC-R194f E1b red (the d4 knight with safe squares is not Brilliant at gap 0) and E1 red on its escape field only (its verdict, not Brilliant, is the same before and after: E1's verdict control is the nc-E row above); on chess.jsx d8bb82a95f9b 45/0 with block Z (trial 83aca49967b0)
// CONTROL-RECORD: d8f11e60 2026-12-08 total=40 red=1 scope=env:CT_SRC=ctl116.jsx-md5-63474dc3fb43 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): 0fd75fcb's chess.jsx with clause A removed from rule 3's ok (no lossWin<BRIL_A) - TC-R194b A1 red alone; the real tree 45/0
// CONTROL-RECORD: 8a7d3ec4 2026-12-14 total=46 red=6 scope=env:CT_SRC=D.jsx-md5-3ca3233f35de how=BR7 (batch 17, B6): the tree before rule A (a84fa9cd's chess.jsx, rule D: clause A at 8.2096, GRADE_VER 14; CT_APP /home/user/chess-trainer/app.js) - H3, H4, H5, A4, FT01 and F-ALL red; the rule-A tree 51/0 on trial 2f79d7ffe155
// CONTROL-RECORD: 8a7d3ec4 2026-12-14 total=46 red=3 scope=env:CT_SRC=m-noext-md5-95a7372f3ee9 how=BR7: rule-A chess.jsx with the review's handed-in lossWin ignored (brilliantGate recomputes it) - A3, A4 and A5 red
// CONTROL-RECORD: 8a7d3ec4 2026-12-14 total=46 red=2 scope=env:CT_SRC=m-nolinea-md5-52827ea07ebb how=BR7: rule-A chess.jsx with ext.lineA ignored (the regrade preview's old side graded at 3.6754 too) - H5 and A5 red
// CONTROL-RECORD: 8a7d3ec4 2026-12-14 total=46 red=2 scope=env:CT_SRC=m-nobump-md5-242929b11d63 how=BR7: rule-A chess.jsx with GRADE_VER's rule-3 digit left at 4 - H4 and H6 red (a review stamped with the current version lists 21.R1xb6)
// CONTROL-RECORD: 0c68e64b 2026-12-23 total=51 red=3 scope=env:CT_SRC=ruleA.jsx-md5-48b6e9086f0a how=BR10 (batch 18, B4): RULE A AS IT STOOD, the nearest thing to the tree before that this gate can load (0c68e64b's chess.jsx with GRADE_VER's rule-3 digit back at 5, the grader ignoring the Quick numbers (_lwQ null) and the cap never waived (capWaived false); 356f686c's own chess.jsx lacks names engine-extract reads, so it cannot run here at all) - TC-R194a H4 (GRADE_VER 15), H7 (the regrade of a Deep review stamped 15 lists nothing for 33.Reg6+) and H10 (the gate refuses 33.Reg6+ at Deep) red; the real tree 56/0
'use strict';
// gates/regress/116-brilliant-rule-3.js - BRILLIANT RULE 3, ON BY DEFAULT WITH ITS SWITCH. US-R127 / TC-R194a..k.
//
// WHY [#550 item (17), jobs/one-brilliant-rule-with-its-sentence-replaces-twelve-items-2026-11-03]: Kunal's answers -
// questions/B9C-BRIL-RULE2 "on" (on now, then trim: miss none, few extras), questions/B10-SHIP-ON "on" (a new feature ships on with
// its switch in Settings), and in chat on docs/brilliant-rule-3-design-2026-11-10 (about 11:40pm EST Tue 10 Nov 2026): "at least
// we're not missing anything that chess.com does". Rule 3 is that design at its recommended dial: rule 2's two arms with NO needed
// test, plus clauses A (never an Inaccuracy), B (a piece saved is not a piece offered), C (the third time a piece is left is stale),
// D (nothing given while answering a check), E (a piece already lost must be clearly the best move) and K (a counter-capture under
// a forking check).
// WHAT IT READS. Blocks A-H are NODE blocks over chess.jsx through gates/engine-extract.js (the bundle is minified and cannot be
// extracted, as gate 68 says), so their control is CT_SRC=<a mutated chess.jsx>. Every clause is asserted on BOTH sides: the position
// rule 2 calls Brilliant and rule 3 does not (or the reverse, for K), so a clause deleted from rule 3 turns its line red. Block F is the
// thirteen chess.com Brilliants of gates/brilliant-fixed-tests.json (the app engine's own numbers), every one still Brilliant under
// rule 3. Block Z is a BROWSER block over the bundle under test (CT_APP): the menu's New features switch, found by its label.
// ── CONTROL-RECORD lines. Node controls are CT_SRC (chess.jsx with one clause removed); the bundle control is a CT_APP trial bundle.
const L=require('../lib');
const E=require('../engine-extract.js');
console.log('116-brilliant-rule-3: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5+' (blocks A-H); bundle '+(process.env.CT_APP||'app.js')+' (block Z)');
const sq=s=>[8-parseInt(s[1],10),'abcdefgh'.indexOf(s[0])];
const mv=(pos,from,to)=>{const [fr,fc]=sq(from),[tr,tc]=sq(to);return E.getLegal(pos).find(m=>m.fr===fr&&m.fc===fc&&m.tr===tr&&m.tc===tc&&!m.promo);};
const G=(fen,from,to,loss,evA,evB,evN,rule,ext)=>{const pos=E.fromFEN(fen),pl=mv(pos,from,to);return {pos,pl,g:pl?E.brilliantGate(pos,pl,loss,evA,evB,evN,rule,ext):null};};
const pick=g=>g&&{ok:g.ok,arm:g.arm,gT:g.gT,gSq:g.gSq,sac:g.sac,lossWin:g.lossWin,gapWin:g.gapWin,originPre:g.originPre,hangAge:g.hangAge,chk:g.chk,escape:g.escape,take:g.take};

L.run(async()=>{
  // ── H. THE DEFAULT AND ITS NUMBER ────────────────────────────────────────────────────────────────────────────────────────────
  L.say(E.BRIL_RULE_DEFAULT===3&&E.BRIL_RULE===3,'TC-R194a H1 rule 3 is the default (BRIL_RULE_DEFAULT '+E.BRIL_RULE_DEFAULT+', BRIL_RULE with no key '+E.BRIL_RULE+')');
  L.say(E.BRIL_A===E.CLS_BANDS[2][0]&&E.BRIL_A===8.2096,'TC-R194a H2 clauses E and K read the top of the Good band, 8.2096 (CLS_BANDS[2][0] '+E.CLS_BANDS[2][0]+')');
  /* RE-PINNED BR7 (batch 17, Kunal's Desk 191 answer of about 9:11pm EST Mon 14 Dec 2026, "A: keep your pick"): RULE A - clause A's line
     is cut to 3.6754, the top of the Excellent band, as BR1 measured it (claude/agents/BR1-BRILLIANT-RULE-MEASURE-2026-12-15.md: 33 of
     chess.com's 33 kept, 9 extras). The line is asserted by its BEHAVIOUR on both sides of it (A3, A4 below), not by the constant alone. */
  L.say(E.BRIL_A_LINE===E.CLS_BANDS[1][0]&&E.BRIL_A_LINE===3.6754,'TC-R194a H3 BR7 rule A: clause A\'s own line is the top of the Excellent band, 3.6754 (CLS_BANDS[1][0] '+E.CLS_BANDS[1][0]+', BRIL_A_LINE '+E.BRIL_A_LINE+')');
  /* BR7: a review graded before rule A (stamped 14: rule 3 at clause A 8.2096, grades on) is regraded ONCE and the Grading changed sheet
     lists what rule A takes away. His game 173899498196 (Kunal2023 v fernando1967, 2 Sep 2026) on its recorded numbers
     (gates/fixtures/kunal/kunal-40-evals.json): 21.R1xb6 costs lossWin 4.36 (Good), Brilliant at 8.2096 and not under rule A. */
  {const fs=require('fs'),path=require('path');const P=fs.readFileSync(path.join(__dirname,'../fixtures/kunal/kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(x=>x.trim()).filter(x=>/^\[/.test(x));
   const KD=JSON.parse(fs.readFileSync(path.join(__dirname,'../fixtures/kunal/kunal-40-evals.json'),'utf8'));const url=Object.keys(KD.games).find(u=>/173899498196$/.test(u));
   const KG=url&&KD.games[url];const R=KG&&E.loadSANs(E.parsePGN(P[KG.gi]));
   const r14=R?E.regradeGame(R,KG.entry,'w',undefined,14):null,rNow=R?E.regradeGame(R,KG.entry,'w',undefined,E.GRADE_VER):null;
   const ch=(r)=>r?r.changes.map(c=>c.no+c.side+' '+c.san+' '+c.from+'->'+c.to):null;
   /* RE-PINNED BR10 (batch 18, Kunal's Desk 250 answer, option 1: rule E with the cap waived at +5): 16. Rule 3's digit moves 5 -> 6 because the line reads the Quick numbers on a deeper review and the centipawn cap is waived when the mover is still 5 pawns ahead. */
   /* RE-PINNED BR14 (batch 18, Kunal's Desk 262 answer, option 1: both board tests of a trade offered): 17. Rule 3's digit moves 6 -> 7 because a move that only offers a trade is not Brilliant. */
   L.say(E.GRADE_VER===18,'TC-R194a H4 RV52 GRADE_VER moves to 18 with the forced reply and the second look (17, BR14\'s two trade tests, graded each move on its neighbours\' scores), so every saved review is graded again once ('+E.GRADE_VER+')');
   L.say(!!r14&&r14.changes.length===1&&r14.changes[0].san==='R1xb6'&&r14.changes[0].from==='Brilliant'&&r14.delta.bril===-1,'TC-R194a H5 BR7 the regrade of a review stamped 14 lists 21.R1xb6 Brilliant -> not Brilliant (its old side graded at 8.2096, its new side at 3.6754)',ch(r14));
   L.say(!!rNow&&rNow.changes.length===0,'TC-R194a H6 BR7 and a review already stamped with this GRADE_VER lists nothing',ch(rNow));}
  /* BR10 (batch 18, jobs/a-deeper-review-drops-a-chesscom-brilliant-2026-12-19): THE REGRADE OF A REVIEW STAMPED 15, FROM ITS OWN CACHED NUMBERS, NO ENGINE.
     His game against bono2 (chess.com 174087094684) on the measuring harness's numbers of 33.Reg6+ (gates/fixtures/417-brilliant-at-every-depth.json,
     its `harness` part: each position from a cleared table, Hash 16 - the numbers the cap's waiver was chosen on, not what a review of the game
     stores): at Deep 33.Reg6+ is 960 centipawns behind 33.Re3 with White still +7.71 (5.36 winning chances given up there, 2.91 on the Quick numbers). */
  {const fs=require('fs'),path=require('path');const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'../fixtures/417-brilliant-at-every-depth.json'),'utf8'));const g=FX.harness.games.find(x=>x.id==='174087094684');
   const R=E.loadSANs(E.parsePGN(g.pgn));const ent=(D)=>({evW:g.depth[D].evW,ev2W:g.depth[D].ev2W,bU:g.depth[D].bU});const Q=E.revQuickOf(ent('16'),g.plies,R.positions);
   const reg=(r)=>r?r.changes.filter(c=>c.san==='Reg6+').map(c=>c.from+'->'+c.to):null;
   const d18=E.regradeGame(R,ent('18'),'w',undefined,15,Q),d18no=E.regradeGame(R,ent('18'),'w',undefined,15),q15=E.regradeGame(R,ent('16'),'w',undefined,15),d18now=E.regradeGame(R,ent('18'),'w',undefined,E.GRADE_VER,Q);
   L.say(!!Q&&!!d18&&reg(d18).length===1&&reg(d18)[0]==='Good->Brilliant','TC-R194a H7 BR10 the regrade of a Deep review stamped 15, read with the game\'s Quick review, lists 33.Reg6+ Good -> Brilliant (its old side by rule A with the cap asked) ('+JSON.stringify(reg(d18))+')',reg(d18));
   L.say(!!d18no&&reg(d18no).length===0,'TC-R194a H8 BR10 THE FALLBACK: the same Deep review with no Quick numbers anywhere is graded on its own numbers at 3.6754, as before - 33.Reg6+ does not change ('+JSON.stringify(reg(d18no))+')',reg(d18no));
   L.say(!!q15&&reg(q15).length===0&&!!d18now&&d18now.changes.length===0,'TC-R194a H9 BR10 a Quick review stamped 15 keeps 33.Reg6+ as it was (Brilliant on both sides: '+JSON.stringify(reg(q15))+'), and a Deep review already stamped '+E.GRADE_VER+' lists nothing ('+(d18now&&d18now.changes.length)+')',{q15:reg(q15)});
   // the two halves of the rule, on the gate itself (Reg6+ at Deep: every other test passes)
   const P=R.positions[64],M=R.plies[64].move,B=g.depth['18'].evW[64],A=g.depth['18'].evW[65];const G=(ext)=>E.brilliantGate(P,M,Math.min(1500,B-A),A/100,B/100,null,3,Object.assign({lossWin:E.winDrop(B,A,'w'),playedIsBest:false,positions:R.positions,i:64},ext));
   const gE=G({lossWinQ:2.91}),gNoQ=G({}),gOld=G({lossWinQ:2.91,ruleE:false}),gQhigh=G({lossWinQ:3.7});
   L.say(gE.ok===true&&gE.capWaived===true&&gE.loss===960&&gE.cap===220&&gNoQ.ok===false&&gNoQ.wantQ===true&&gOld.ok===false&&gOld.capWaived===false&&gQhigh.ok===false,
     'TC-R194a H10 BR10 the gate on 33.Reg6+ at Deep: Brilliant with 2.91 given up on the Quick numbers and the cap waived at +'+gE.evAfter+' (loss '+gE.loss+' against '+gE.cap+'); not with 3.7 on the Quick numbers ('+gQhigh.ok+'); not with none (own numbers '+gNoQ.lossWin+', wantQ '+gNoQ.wantQ+'); not by rule A as it stood ('+gOld.ok+')',{gE,gNoQ});
   const A2=499;const gLow=E.brilliantGate(P,M,Math.min(1500,B-A2),A2/100,B/100,null,3,{lossWin:2,playedIsBest:false,positions:R.positions,i:64,lossWinQ:2});
   L.say(gLow.capWaived===false&&gLow.ok===false&&gLow.evAfter===4.99,'TC-R194a H11 BR10 the waiver stops under 5 pawns: the same move with the mover +4.99 after is asked the cap and is not Brilliant (capWaived '+gLow.capWaived+', ok '+gLow.ok+')',gLow);}

  // ── A. NEVER AN INACCURACY: lossWin < 8.2096 ─────────────────────────────────────────────────────────────────────────────────
  // The bishop on c4 left to the b5 pawn (gate 82's HANG). Loss 200 with the mover +3 after: under the 220 cap, so rule 2 calls it
  // Brilliant; in win percent it costs winPct(500)-winPct(300), about 11.2, an Inaccuracy, so rule 3 does not.
  const HANG='6k1/8/8/1p6/2B5/8/r7/6K1 w - - 0 1';
  {const a2=G(HANG,'g1','f1',200,3.0,5.0,null,2).g,a3=G(HANG,'g1','f1',200,3.0,5.0,null,3).g,a0=G(HANG,'g1','f1',0,3.0,3.0,null,3).g;
   L.say(!!a2&&a2.ok===true,'TC-R194b A0 PRECONDITION rule 2 calls 1.Kf1 Brilliant at loss 200, +3 after (the 220 cap)',pick(a2));
   L.say(!!a3&&a3.ok===false&&a3.lossWin>=8.2096,'TC-R194b A1 rule 3 does not: it costs '+(a3&&a3.lossWin)+' points of win chance, an Inaccuracy',pick(a3));
   L.say(!!a0&&a0.ok===true&&a0.lossWin===0,'TC-R194b A2 the same move at loss 0 IS Brilliant under rule 3 (lossWin '+(a0&&a0.lossWin)+')',pick(a0));
   // RE-PINNED BR7 (rule A, Desk 191): this read 4.0 passes, which was true at clause A's old line 8.2096. A lossWin of 4.0 is Good, not
   // Excellent, so under rule A it fails (A4); 3.0 is Excellent and passes (A3). The two together put the line between 3.0 and 4.0.
   const ax=G(HANG,'g1','f1',200,3.0,5.0,null,3,{lossWin:3.0}).g;
   L.say(!!ax&&ax.ok===true&&ax.lossWin===3,'TC-R194b A3 a lossWin handed in by the review (sfGradePly\'s _wd) is the one read: 3.0 (Excellent) passes',pick(ax));
   const a4=G(HANG,'g1','f1',200,3.0,5.0,null,3,{lossWin:4.0}).g;
   L.say(!!a4&&a4.ok===false&&a4.lossWin===4&&a4.sac>=2,'TC-R194b A4 BR7 rule A: the same sacrifice at lossWin 4.0 (Good, not Excellent) is NOT Brilliant - clause A\'s line is 3.6754, not 8.2096 (sac '+(a4&&a4.sac)+')',pick(a4));
   // ... and the regrade preview's old side: a review stamped before rule A hands in its own line (ext.lineA 8.2096), and 4.0 passes there
   const a5=G(HANG,'g1','f1',200,3.0,5.0,null,3,{lossWin:4.0,lineA:8.2096}).g;
   L.say(!!a5&&a5.ok===true,'TC-R194b A5 BR7: with the old line handed in (ext.lineA 8.2096, what regradeGame passes for a review graded before rule A) 4.0 passes',pick(a5));}

  // ── B. A PIECE SAVED IS NOT A PIECE OFFERED (originPre) ──────────────────────────────────────────────────────────────────────
  // Knight d4 attacked by the e5 pawn and bishop c4 by the b5 pawn: 1.Nf3 saves the knight and leaves the bishop, which was lost anyway.
  {const B='7k/8/8/1p2p3/2BN4/8/8/6K1 w - - 0 1';   // Kh8: on g8 the c4 bishop would already be giving check
   const b2=G(B,'d4','f3',0,0.5,0.5,0.5,2).g,b3=G(B,'d4','f3',0,0.5,0.5,0.5,3).g;
   L.say(!!b2&&b2.ok===true&&b2.arm==='hang'&&b2.gSq==='c4','TC-R194c B0 PRECONDITION rule 2 calls 1.Nf3 a bishop sacrifice on c4 (Brilliant)',pick(b2));
   L.say(!!b3&&b3.originPre===3&&b3.ok===false,'TC-R194c B1 rule 3: the knight could already be won for 3 where it stood (originPre '+(b3&&b3.originPre)+'), so the bishop is not offered: not Brilliant',pick(b3));}

  // ── C. THE THIRD TIME IS STALE (hangAge) ─────────────────────────────────────────────────────────────────────────────────────
  // Bishop c4 left to the b5 pawn while both kings shuffle: White's 1st move (ply 0), 2nd (ply 2) and 3rd (ply 4) all leave it.
  {let p=E.fromFEN('7k/8/8/1p6/2B5/8/8/6K1 w - - 0 1');const P=[p];
   for(const [f,t] of [['g1','h1'],['h8','h7'],['h1','g1'],['h7','h8'],['g1','h1']]){p=E.makeMove(p,mv(p,f,t));P.push(p);}
   const at=(i,f,t)=>E.brilliantGate(P[i],mv(P[i],f,t),0,0.5,0.5,0.5,3,{positions:P,i});
   const c0=at(0,'g1','h1'),c2=at(2,'h1','g1'),c4=at(4,'g1','h1');
   L.say(c0.ok===true&&c0.hangAge===1,'TC-R194d C1 the first move that leaves the bishop: age 1, Brilliant',pick(c0));
   L.say(c2.ok===true&&c2.hangAge===2,'TC-R194d C2 the second consecutive move: age 2, still Brilliant (as 7...Nf6 and 21.g3)',pick(c2));
   L.say(c4.ok===false&&c4.hangAge===3,'TC-R194d C3 the third: age 3, stale, NOT Brilliant (as 8...Nd4 and 22.b5)',pick(c4));
   const c4n=E.brilliantGate(P[4],mv(P[4],'g1','h1'),0,0.5,0.5,0.5,3);
   L.say(c4n.ok===true&&c4n.hangAge===1,'TC-R194d C4 the same position with no history (a single FEN) reads age 1',pick(c4n));}

  // ── D. NOTHING GIVEN WHILE ANSWERING A CHECK (the landing arm too) ──────────────────────────────────────────────────────────
  // Bb4 checks Ke1; 1.Nc3 blocks on a square the d4 pawn takes. Rule 2 counts the landing arm in check; rule 3 does not.
  {const D='4k3/8/8/8/1b1p4/8/8/1N2K3 w - - 0 1';
   const d2=G(D,'b1','c3',0,0.5,0.5,0.5,2).g,d3=G(D,'b1','c3',0,0.5,0.5,0.5,3).g;
   L.say(!!d2&&E.isInCheck(E.fromFEN(D).board,'w')&&d2.ok===true&&d2.arm==='land','TC-R194e D0 PRECONDITION White is in check and rule 2 calls the block 1.Nc3 a knight sacrifice',pick(d2));
   L.say(!!d3&&d3.ok===false&&d3.sac===0,'TC-R194e D1 rule 3: a piece given while answering check is not a sacrifice (sac '+(d3&&d3.sac)+')',pick(d3));}

  // ── E. A PIECE ALREADY LOST MUST BE CLEARLY THE BEST MOVE (gapWin) ──────────────────────────────────────────────────────────
  // Knight d4, attacked by the e5 pawn, takes c6 where the b7 pawn takes back (a desperado: sacLand 2). Only when every other move is
  // an Inaccuracy worse does it count.
  {const X='6k1/1p6/2p5/4p3/3N4/8/8/6K1 w - - 0 1';
   const e2=G(X,'d4','c6',0,0.5,0.5,0.5,2).g,e3=G(X,'d4','c6',0,0.5,0.5,0.5,3).g,e3b=G(X,'d4','c6',0,0.5,0.5,-2.0,3).g,e3n=G(X,'d4','c6',0,0.5,0.5,null,3).g;
   L.say(!!e2&&e2.ok===true&&e2.sacLand===2,'TC-R194f E0 PRECONDITION rule 2 calls the desperado 1.Nxc6 Brilliant (sacLand 2)',pick(e2));
   /* #554 B3, his pick B on q25 (docs/run-answers orchestrator-B14-Q25-PICK-B-2026-11-25): "A piece counts as already lost only when it
      had no safe square." RE-PINNED WITH THE MEASURED REASON: on this fixture the knight on d4 has safe squares (b3, f3 and more), so
      it was never lost and #554 grades 1.Nxc6 Brilliant (ok true, escape true, measured on chess.jsx d8bb82a95f9b); E1 now asks the
      clause on a knight that IS trapped - b1, attacked by the c2 pawn, a3 and c3 both covered by the b4 pawn - taking on d2 where
      the e3 pawn takes back. E1b is the old fixture's new verdict, the pick itself. */
   const TR='6k1/8/8/8/1p6/4p3/2pp4/1N4K1 w - - 0 1';const e3t=G(TR,'b1','d2',0,0.5,0.5,0.5,3).g;
   L.say(!!e3t&&e3t.ok===false&&e3t.originPre===3&&e3t.gapWin===0&&e3t.escape===false,'TC-R194f E1 rule 3: the knight on b1 was lost anyway (originPre 3, no safe square) and the next best is as good (gap '+(e3t&&e3t.gapWin)+'): 1.Nxd2 not Brilliant',pick(e3t));
   L.say(!!e3&&e3.ok===true&&e3.originPre===3&&e3.gapWin===0&&e3.escape===true,'TC-R194f E1b q25 pick B: the knight on d4 had a safe square (escape '+(e3&&e3.escape)+'), so it was not already lost and 1.Nxc6 IS Brilliant at gap 0',pick(e3));
   L.say(!!e3b&&e3b.ok===true&&e3b.gapWin>=8.2096,'TC-R194f E2 the same move when the next best is -2.0 (gap '+(e3b&&e3b.gapWin)+'): clearly best, Brilliant (as 31...Bxf3+)',pick(e3b));
   L.say(!!e3n&&e3n.ok===true,'TC-R194f E3 no next best at all (the only move): Brilliant',pick(e3n));}

  // ── K. THE COUNTER-CAPTURE UNDER A FORKING CHECK (how 10.Kxf2 counts) ──────────────────────────────────────────────────────
  // Ne2 checks Kg1 and eyes the c1 rook; 1.Kxf2 takes the OTHER knight and leaves the rook to the checker.
  {const K='6k1/8/8/8/8/8/4nn2/2R3K1 w - - 0 1';
   const k2=G(K,'g1','f2',0,0.5,0.5,-3.0,2).g,k3=G(K,'g1','f2',0,0.5,0.5,-3.0,3).g,k3g=G(K,'g1','f2',0,0.5,0.5,0.4,3).g,k3b=G(K,'g1','f2',30,0.5,0.8,0.8,3,{playedIsBest:false}).g;
   L.say(!!k2&&k2.ok===false,'TC-R194g K0 PRECONDITION rule 2 has no arm for 1.Kxf2 (in check: no hanging arm; f2 is safe)',pick(k2));
   L.say(!!k3&&k3.ok===true&&k3.chk===5&&k3.gSq==='c1'&&k3.gT==='r','TC-R194g K1 rule 3: the rook on c1 is left to the CHECKING knight (chk '+(k3&&k3.chk)+'), the move is best and clearly so: Brilliant',pick(k3));
   L.say(!!k3g&&k3g.ok===false,'TC-R194g K2 not clearly best (next best +0.4, gap '+(k3g&&k3g.gapWin)+'): not Brilliant',pick(k3g));
   L.say(!!k3b&&k3b.ok===false,'TC-R194g K3 not the engine\'s first line: not Brilliant',pick(k3b));
   // Nf3 checks Kg1; 1.Kxg2 takes a pawn that is not the checker but leaves nothing the knight can win
   const kc=G('6k1/8/8/8/8/5n2/6p1/2R3K1 w - - 0 1','g1','g2',0,0.5,0.5,-3.0,3).g;
   L.say(!!kc&&kc.chk===0&&kc.ok===false,'TC-R194g K4 taking a piece that is not the checker but leaving nothing the checker can win: chk 0, not Brilliant',pick(kc));}

  // ── F. THE THIRTEEN CHESS.COM BRILLIANTS (the app engine's numbers), ALL STILL BRILLIANT ─────────────────────────────────────
  /* RE-PINNED BR7 (rule A, Desk 191): 12 of the 13. FT01 17.Bxh7+ (174386847848) costs lossWin 4.86 on the app engine's numbers - Good,
     not Excellent - so rule A drops it; chess.com itself no longer grades it Brilliant (Good on the 10 Nov saved-review reading:
     claude/agents/brilliant/br1-rules-d-a-c-best-move.txt, "DROPS 174386847848 Kunal2023-madefrom_WAR 17.Bxh7+ [chess.com Good]"), which is
     why BR1's 33 of 33 does not count it. brilliant-fixed-tests.json keeps want:true for it because gate 82 grades it under rule 2. */
  {const T=require('../brilliant-fixed-tests.json').tests;let n=0;const DROP_A={FT01:true};
   for(const t of T){const pos=E.fromFEN(t.fen);const pl=E.getLegal(pos).find(m=>E.cleanSAN(E.toSAN(pos,m,E.applyMove(pos.board,m)))===E.cleanSAN(t.san));
     const g=pl?E.brilliantGate(pos,pl,t.loss,t.evA,t.evB,t.evN,3):null;if(g&&g.ok)n++;
     const want=DROP_A[t.id]?false:(t.want!==false);
     L.say(!!g&&g.ok===want&&(!DROP_A[t.id]||(g.isSac&&g.lossWin>=3.6754&&g.lossWin<8.2096)),'TC-R194h '+t.id+' '+t.label+' ('+t.game+') is '+(want?'':'NOT ')+'Brilliant under rule 3'+(DROP_A[t.id]?' with rule A (a sacrifice whose lossWin is Good, not Excellent)':'')+': '+(g&&g.arm)+' sac '+(g&&g.sac)+', lossWin '+(g&&g.lossWin),pick(g));}
   L.say(T.length===13&&n===12,'TC-R194h F-ALL 12 of 13 named chess.com Brilliants are Brilliant under rule A, FT01 17.Bxh7+ the one dropped ('+n+' of '+T.length+')');}

  // ── G. THE REVIEW'S GRADER HANDS RULE 3 ITS INPUTS ───────────────────────────────────────────────────────────────────────────
  // sfGradePly over the clause-C game: ply 4's move is graded with the game's own positions (the third leave is stale) when the
  // caller passes them, and the review's _wd is the lossWin read.
  {let p=E.fromFEN('7k/8/8/1p6/2B5/8/8/6K1 w - - 0 1');const P=[p];
   for(const [f,t] of [['g1','h1'],['h8','h7'],['h1','g1'],['h7','h8'],['g1','h1']]){p=E.makeMove(p,mv(p,f,t));P.push(p);}
   const u=E.rc2sq(...sq('g1'))+'h1';
   const r4=E.sfGradePly(P[4],mv(P[4],'g1','h1'),50,50,40,u,null,null,3,false,{positions:P,i:4});
   const r2=E.sfGradePly(P[2],mv(P[2],'h1','g1'),50,50,40,'h1g1',null,null,3,false,{positions:P,i:2});
   L.say(r2&&r2.cls&&r2.cls.label==='Brilliant','TC-R194i G1 the review grader, second leave: Brilliant ('+(r2&&r2.cls&&r2.cls.label)+')',r2&&r2.gate&&pick(r2.gate));
   L.say(r4&&r4.cls&&r4.cls.label!=='Brilliant'&&r4.gate&&r4.gate.hangAge===3,'TC-R194i G2 the review grader, third leave: stale, not Brilliant ('+(r4&&r4.cls&&r4.cls.label)+', age '+(r4&&r4.gate&&r4.gate.hangAge)+')',r4&&r4.gate&&pick(r4.gate));}

  // ── Z. THE SWITCH ON THE MENU (bundle under test) ───────────────────────────────────────────────────────────────────────────
  if(!process.env.CT_SRC){
   const b=await L.launch({geo:'kunal761',name:'bril-rule-switch',store:{}});await b.open();
   const MD=require('../drive/menu');
   const row=async()=>{await MD.states['menu-bottom'](b);await b.settle(400);return b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(e=>/^Brilliant moves/.test((e.innerText||'').trim()));if(!x)return null;x.scrollIntoView({block:'center'});const r=x.getBoundingClientRect();return {t:(x.innerText||'').replace(/\s+/g,' ').trim(),x:r.left+r.width/2,y:r.top+r.height/2,h:r.height,key:localStorage.getItem('ct_bril_rule')};});};
   let r0=null,r1=null,r2=null;try{r0=await row();}catch(e){}
   L.say(!!r0&&/ON$/.test(r0.t)&&r0.key===null,'TC-R194k Z1 on a fresh store the New features section shows the Brilliant rule ON (no key stored: the default)',r0);
   if(r0){await b.page.mouse.click(r0.x,r0.y);await b.page.waitForLoadState('domcontentloaded').catch(()=>{});await b.settle(1500);try{r1=await row();}catch(e){}}
   L.say(!!r1&&/OFF$/.test(r1.t)&&r1.key==='1','TC-R194k Z2 a tap turns it OFF: ct_bril_rule is written 1 (the old rule) and, after the reload, the row reads OFF',r1);
   if(r1){await b.page.mouse.click(r1.x,r1.y);await b.page.waitForLoadState('domcontentloaded').catch(()=>{});await b.settle(1500);try{r2=await row();}catch(e){}}
   L.say(!!r2&&/ON$/.test(r2.t)&&r2.key==='3','TC-R194k Z3 a second tap turns it back ON (written 3)',r2);
   L.say(b.errs.length===0,'TC-R194k Z4 zero app errors',b.errs.slice(0,3));
   await b.close();}
},'116-brilliant-rule-3');
