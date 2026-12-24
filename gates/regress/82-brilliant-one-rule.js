// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#554 B2 item 62; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: every launch in this file passes ct_pool (recounted at #554 by reading every L.launch's store), so the app runs its POOLED Stockfish path and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Its assertions do NOT depend on that branch: the engine output it grades from is seeded in ct_evalcache.
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761, 375x761, R19) and the narrowest named screen (se, 320x568): the two ends of the phone range US-INV-01 names, where the brilliant rule's chips and words runs out of room first.
// gates/regress/82-brilliant-one-rule.js
// US-R105 / TC-R122..TC-R130. #549 item (28), jobs/one-brilliant-rule-with-its-sentence-replaces-twelve-items-2026-11-03.
//
// THE RULE UNDER TEST (chess.jsx brilliantGate, the one place every brilliant in the app is decided): a move is Brilliant when
//   1 SOUND        loss < cap (220 when the sacrifice leaves the mover at least +1.2, else 90; kept exactly),
//   2 A SACRIFICE  sac >= 2, on the landing square OR on any other square holding one of the mover's pieces (the HANGING arm;
//                  only when the mover was not in check),
//   3 NOT BAD AFTER the mover's eval after the move >= BRIL_FLOOR (-1.0),
//   4 NEEDED       the next best move would not have left the mover at or above BRIL_NEEDED (+7.0) - Kunal, 4 Nov 2026.
// and the old evBefore window (> -1.0, < 4.5) and evAfter >= 0.8 floor are GONE.
//
// WHAT IT READS. Blocks A-G are NODE blocks over chess.jsx through gates/engine-extract.js (as gate 68: the bundle is minified and
// cannot be extracted, so a CT_APP trial bundle cannot redden these; their control is CT_SRC=<pre-fix chess.jsx>). Block F reads
// gates/brilliant-fixed-tests.json: the thirteen chess.com Brilliants the job names, each with the numbers THE APP'S OWN ENGINE
// gave the gate (stockfish-18-lite-single, depth 16, MultiPV 2, measured by gates/measure-brilliant-one-rule.js), so the verdict
// asserted is the gate's on the app engine's inputs. Block H is a BROWSER block over the bundle under test (CT_APP): the
// 'Grading changed' sheet on a stored review graded by an older build, its Update and its Not now.
// ── CONTROL-RECORD lines for gates/control-audit.js. Node controls are CT_SRC (a mutated copy of chess.jsx; the bundle is minified and
// cannot be extracted, as gate 68 says); bundle controls are CT_APP trial bundles built from chess.jsx with one change.
// CONTROL-RECORD: 3720349 2026-11-06 total=79 red=24 scope=env:CT_SRC=nc1-nohang how=hanging arm disabled (if(false&&hs>sac)) - A2 A3 B1 B3 B4 B6 C1 C3-C7 E1 FT06 FT07 FT08 FT10 FT11 G1 H1 H2 H9 Z2 red
// CONTROL-RECORD: 3720349 2026-11-06 total=79 red=2 scope=env:CT_SRC=nc2-noneeded how=needed forced true - B2 and B5 red
// CONTROL-RECORD: 3720349 2026-11-06 total=79 red=2 scope=env:CT_SRC=nc3-frame how=brilCardWhy reads evalAfter in White's frame - E6 and E8 red
// CONTROL-RECORD: 3720349 2026-11-06 total=79 red=1 scope=env:CT_SRC=nc4-checkhang how=hanging scan runs when the mover is in check - A6 red
// CONTROL-RECORD: 3720349 2026-11-06 total=79 red=25 scope=env:CT_SRC=nc5-oldfloor how=rule 2 keeps the old evAfter>=0.8 floor and evBefore window - C1 C3-C6 FT01 FT03-FT06 FT08 FT11-FT13 G1 H1 H2 H9 Z2 and more red
// CONTROL-RECORD: 3720349 2026-11-06 total=79 red=2 scope=trial:20f9b6fd7e42 how=regradeAnswer applies the changes on Not now - H13 red at kunal761 and se
// CONTROL-RECORD: 3720349 2026-11-06 total=79 red=16 scope=trial:ea84253b6902 how=no sheet, the regrade applied silently on arrival - H4-H7 H9 H10 H12 H13 red at both geometries
// CONTROL-RECORD: ad34c09 2026-11-11 total=80 red=3 scope=trial:ae73915f78b8 how=#550 item (17): CT_SRC with BRIL_RULE_DEFAULT back to 1 and the bundle before rule 3 (t64) - Z1, Z2 and H0b red; every other line green
// CONTROL-RECORD: c33e447 2026-11-11 total=80 red=3 scope=trial:1ddf30c42dc4 how=#550 item (20): a mutant whose ct_grades2 switch is ignored (GRADES2 always true, t78) - H0 and both H9 lines red (GRADE_VER 11 and 12 where the rule's own 1 and 2 are expected)
// CONTROL-RECORD: 3835b96 2026-11-12 total=80 red=3 scope=trial:1ddf30c42dc4 how=#550 round 5, H9 re-key: the mutant whose ct_grades2 switch is ignored (t78) - H0 and both H9 lines red (great 13, the grades-on ladder, where the switch-off copy expects 18); on 764a0b1dc097 80/0
// CONTROL-RECORD: b1861b0 2026-11-13 total=91 red=1 scope=trial:37af39a67536 how=#550 HEX-T-08: the branch tip bundle t0 - TC-R209f E16 red (10.Nxb5 reads "... still read +3.0 for you. Hard to see, and it holds.", 16.Qb8+ "... it leads to mate. Hard to see, and it holds."); E15, E17-E19 and block H green
// CONTROL-RECORD: b1861b0 2026-11-13 total=6 red=3 scope=env:CT_SRC=tip-chess.jsx how=#550 HEX-T-08: the branch tip's chess.jsx (no brilTaker, no brilRefuteTxt, brilCardWhy without the line) - TC-R209f E9, E10 and E12 red; E11, E13 and E14 green (counted over the E2 block alone)
'use strict';
const path=require('path'),fs=require('fs');
const L=require('../lib');
const E=require('../engine-extract.js');
console.log('82-brilliant-one-rule: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5+' (blocks A-G); bundle '+(process.env.CT_APP||'app.js')+' (block H)');

const sq=s=>[8-parseInt(s[1],10),'abcdefgh'.indexOf(s[0])];
const mv=(pos,from,to)=>{const [fr,fc]=sq(from),[tr,tc]=sq(to);return E.getLegal(pos).find(m=>m.fr===fr&&m.fc===fc&&m.tr===tr&&m.tc===tc&&!m.promo);};
const G=(fen,from,to,loss,evA,evB,evN)=>{const pos=E.fromFEN(fen),pl=mv(pos,from,to);return {pos,pl,g:pl?E.brilliantGate(pos,pl,loss,evA,evB,evN,2):null};};

L.run(async()=>{
  // ── A. THE HANGING ARM, AND ITS IN-CHECK EXCLUSION ──────────────────────────────────────────────────────────────────────────
  // White Kg1, Bc4 attacked by the b5 pawn, black rook on a2 (no check). 1.Kf1 lands on a safe square and LEAVES the bishop.
  const HANG='6k1/8/8/1p6/2B5/8/r7/6K1 w - - 0 1';
  {const {pl,g}=G(HANG,'g1','f1',0,0.5,0.5,0.5);
   L.say(!!pl&&!!g,'TC-R122 A0 PRECONDITION Kf1 is legal in '+HANG+' and the gate answers',g);
   L.say(g&&g.sacLand===0,'TC-R122 A1 the landing square f1 is safe, so the landing arm alone reads 0 (sacLand='+(g&&g.sacLand)+') - the old measure could not see this sacrifice',g&&{sacLand:g.sacLand});
   L.say(g&&g.arm==='hang'&&g.gT==='b'&&g.gSq==='c4'&&g.sac===3,'TC-R122 A2 the HANGING arm finds the bishop on c4: arm='+(g&&g.arm)+' piece='+(g&&g.gT)+' square='+(g&&g.gSq)+' sac='+(g&&g.sac),g&&{arm:g.arm,gT:g.gT,gSq:g.gSq,sac:g.sac});
   L.say(g&&g.ok===true,'TC-R122 A3 with loss 0, after +0.5, next best +0.5, it is Brilliant (ok='+(g&&g.ok)+')');}
  // The same position with the rook on a1 GIVING CHECK: 1.Kf2 answers the check and leaves the same bishop. Not a choice to leave it.
  {const {pos,pl,g}=G('6k1/8/8/1p6/2B5/8/8/r5K1 w - - 0 1','g1','f2',0,0.5,0.5,0.5);
   L.say(!!pl&&E.isInCheck(pos.board,'w'),'TC-R123 A4 PRECONDITION White is in check before Kf2, and Kf2 is legal');
   L.say(g&&E.seeSq(E.makeMove(pos,pl),4,2,'b')===3,'TC-R123 A5 PRECONDITION the bishop on c4 IS winnable after Kf2 (seeSq 3), so only the exclusion can stop it');
   L.say(g&&g.isSac===false&&g.arm==='land'&&g.ok===false,'TC-R123 A6 a piece left while answering check is NOT a sacrifice: isSac='+(g&&g.isSac)+' arm='+(g&&g.arm)+' ok='+(g&&g.ok));}

  // ── B. NEEDED AT +7, BOTH SIDES OF THE EDGE AND BOTH COLOURS ───────────────────────────────────────────────────────────────
  {const a=G(HANG,'g1','f1',0,0.5,0.5,6.99).g,b=G(HANG,'g1','f1',0,0.5,0.5,7.0).g,n=G(HANG,'g1','f1',0,0.5,0.5,null).g;
   L.say(E.BRIL_NEEDED===7.0,'TC-R124 B0 the NEEDED number is +7.0, Kunal\'s answer (got '+E.BRIL_NEEDED+')');
   L.say(a.ok===true&&a.needed===true,'TC-R124 B1 White, next best +6.99: needed, Brilliant (ok='+a.ok+')');
   L.say(b.ok===false&&b.needed===false,'TC-R124 B2 White, next best +7.00: the next best already wins easily, NOT Brilliant (ok='+b.ok+' needed='+b.needed+')');
   L.say(n.ok===true&&n.needed===true,'TC-R124 B3 no next best at all (null: the only move): needed by definition (ok='+n.ok+')');}
  // Black to move, mirrored: Bc5 attacked by the b4 pawn, white rook on a7; 1...Kf8 leaves it. White-frame evals, so -7 is +7 for Black.
  {const BH='6k1/R7/8/2b5/1P6/8/8/6K1 b - - 0 1';
   const a=G(BH,'g8','f8',0,-0.5,-0.5,-6.99).g,b=G(BH,'g8','f8',0,-0.5,-0.5,-7.0).g,c=G(BH,'g8','f8',0,-0.5,-0.5,7.0).g;
   L.say(a&&a.arm==='hang'&&a.ok===true,'TC-R124 B4 Black, next best -6.99 (White frame): needed, Brilliant (arm='+(a&&a.arm)+' ok='+(a&&a.ok)+')');
   L.say(b&&b.ok===false&&b.needed===false,'TC-R124 B5 Black, next best -7.00: NOT Brilliant - the frame is the mover\'s (ok='+(b&&b.ok)+')');
   L.say(c&&c.ok===true,'TC-R124 B6 Black, next best +7.00 (good for WHITE): needed, Brilliant - a White-frame reading would have refused it (ok='+(c&&c.ok)+')');}

  // ── C. NOT BAD AFTER, AND THE TWO DROPPED CONDITIONS ───────────────────────────────────────────────────────────────────────
  {const f1=G(HANG,'g1','f1',0,-1.0,0.0,0.0).g,f2=G(HANG,'g1','f1',0,-1.01,0.0,0.0).g,lo=G(HANG,'g1','f1',0,0.31,0.0,0.0).g,hi=G(HANG,'g1','f1',0,4.0,5.0,4.0).g,neg=G(HANG,'g1','f1',0,0.0,-2.0,0.0).g;
   L.say(E.BRIL_FLOOR===-1.0&&f1.ok===true,'TC-R125 C1 after -1.00 for the mover: not bad after, Brilliant (floor '+E.BRIL_FLOOR+', ok='+f1.ok+')');
   L.say(f2.ok===false,'TC-R125 C2 after -1.01: bad after, NOT Brilliant (ok='+f2.ok+')');
   L.say(lo.ok===true,'TC-R125 C3 after +0.31 (18.Rxe4\'s chess.com reading): Brilliant - the old evAfter >= 0.8 floor is gone (ok='+lo.ok+')');
   L.say(hi.ok===true,'TC-R125 C4 before +5.0 (above the old 4.5 ceiling), next best +4.0: Brilliant - who was winning before does not gate it (ok='+hi.ok+')');
   L.say(neg.ok===true,'TC-R125 C5 before -2.0 (below the old -1.0 floor): Brilliant - decisions/brilliant-is-not-gated-by-who-is-winning-2026-09-23 (ok='+neg.ok+')');}
  // SOUND, the cap kept exactly
  {const c=(loss,evA)=>G(HANG,'g1','f1',loss,evA,0.0,0.0).g.ok;
   L.say(c(89,0.5)===true&&c(90,0.5)===false,'TC-R125 C6 the cap below +1.2 is 90: loss 89 Brilliant, loss 90 not ('+c(89,0.5)+','+c(90,0.5)+')');
   L.say(c(219,1.2)===true&&c(220,1.2)===false,'TC-R125 C7 the cap at +1.2 or better is 220: loss 219 Brilliant, loss 220 not ('+c(219,1.2)+','+c(220,1.2)+')');}

  // ── D. THE NEXT BEST, ONE DEFINITION FOR EVERY SITE ────────────────────────────────────────────────────────────────────────
  L.say(E.nextBestW(300,120,true)===120&&E.nextBestW(300,120,false)===300&&E.nextBestW(300,null,true)===null,'TC-R124 D1 nextBestW: the second line when the move was the engine\'s first, the first line when it was not, null when there is none');

  // ── E. THE SENTENCE ─────────────────────────────────────────────────────────────────────────────────────────────────────────
  {const gh=G(HANG,'g1','f1',0,0.5,0.5,0.5).g;
   const rx=E.brilliantGate(E.fromFEN('r3r1k1/pppq2pp/4p3/3pB3/PP1Pn3/2PQ4/5PPP/R3R1K1 w - - 1 18'),mv(E.fromFEN('r3r1k1/pppq2pp/4p3/3pB3/PP1Pn3/2PQ4/5PPP/R3R1K1 w - - 1 18'),'e1','e4'),0,0.46,0.71,0.71,2);
   const qf=E.brilliantGate(E.fromFEN('5rk1/r6p/2p1p1p1/P3B3/1P1P4/2P4Q/5qPP/2R4K b - - 3 30'),mv(E.fromFEN('5rk1/r6p/2p1p1p1/P3B3/1P1P4/2P4Q/5qPP/2R4K b - - 3 30'),'f2','f1'),0,-99,-99,1.16,2);
   const t1=E.brilGiveTxt(gh,false),t2=E.brilGiveTxt(rx,false),t3=E.brilGiveTxt(qf,false),t4=E.brilGiveTxt({given:3,sac:3},false);
   L.say(t1==='You leave the bishop on c4 to be taken','TC-R126 E1 the hanging arm names the piece and its square: "'+t1+'"');
   L.say(t2==='You give up the rook for a knight','TC-R126 E2 18.Rxe4 names what was given AND what it took, where the old ladder said "a piece": "'+t2+'"');
   L.say(t3==='You give up the queen on f1','TC-R126 E3 30...Qf1+ names the queen and its square: "'+t3+'"');
   L.say(t4==='You give up a piece','TC-R126 E4 a gate stored before #549 (no piece type) falls back to the old ladder, not to nothing: "'+t4+'"');
   L.say(![t1,t2,t3,t4].some(t=>/trade/i.test(t)),'TC-R126 E5 none of the four calls the sacrifice a trade');
   // the practice card: the MOVER's frame, in words. RE-KEYED batch 18 BR15 (jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23): the card carries no number any
   // more. With no line it says how the mover stands by the review's score (+2.5 for him "you keep a clear edge", -2.5 "you stay in the game"); a mate is named only where the
   // review's line plays it out (gate 541), so a mating score alone reads "you are winning". E6 to E8 pinned "+2.5 for you", "-2.5 for you" and "leads to mate".
   const wb=E.brilCardWhy({gate:rx,motifs:[],evalAfter:-2.5},'b'),wm=E.brilCardWhy({gate:qf,motifs:['check'],evalAfter:-99},'b'),ww=E.brilCardWhy({gate:rx,motifs:[],evalAfter:-2.5},'w');
   L.say(wb==='You gave up the rook for a knight, and you keep a clear edge.','TC-R126 E6 a Black brilliancy at White-frame -2.5 reads as the edge it is for the mover, with no number: "'+wb+'"');
   L.say(ww==='You gave up the rook for a knight, and you stay in the game.','TC-R126 E7 the same number for a White mover reads the other way (the frame turns, it is not an absolute value): "'+ww+'"');
   L.say(wm==='You gave up the queen on f1, and you are winning.'&&!/99/.test(wm),'TC-R126 E8 a mating score is said in words, never "+99.0": "'+wm+'"');}
  // ── E2. THE LINE AFTER THE CAPTURE, IN PLACE OF THE NUMBER [#550 HEX-T-08; jobs/brilliant-drill-hint-and-explanation-concrete-2026-11-12] ──
  // The audit's own card: 6k1/1pp3pn/1p1p2pp/3P4/4P1P1/2PB1P2/rrQK3P/3R3R w, h4 with the queen LEFT on c2 (the hanging arm), then Rxc2+ Bxc2 Rxc2+ Kxc2, all captures.
  // RE-KEYED batch 18 BR15 (jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23): the card reads this line off the review's own line (brilLineRead, brilWinTxt)
  // where a search of its own after the review wrote it; brilTaker and brilRefuteTxt, which E9 to E12 called, are gone. Same card, same line, same six lines: what each pinned is
  // said in its own words below. The check signs are not printed any more and a comma stands before "and" (the words the lead read on 23 Dec 2026).
  {const p=E.fromFEN('6k1/1pp3pn/1p1p2pp/3P4/4P1P1/2PB1P2/rrQK3P/3R3R w - - 0 1'),m=mv(p,'h2','h4');const hg={arm:'hang',gSq:'c2',gT:'q',given:9};const LN=['h2h4','b2c2','d3c2','a2c2','d2c2'];
   const R=E.brilLineRead(p,LN,'c2');
   L.say(!!R&&R.sans.length===5&&!!R.taken&&R.taken.k===1&&R.taken.t==='q'&&R.sans[1]==='Rxc2','TC-R209f E9 the hanging arm\'s capture is of the piece left on c2 ('+(R&&R.sans[1])+' takes the '+(R&&R.taken&&R.taken.t)+'), read off the line, where the landing-square taker finds '+(E.sacTaker(p,m)?'one':'none'));
   const wq=E.brilCardWhy({gate:hg,motifs:[],evalAfter:4.4},'w',LN,{pos:p,move:m});
   L.say(wq==='You left the queen on c2 to be taken. If Rxc2, Bxc2 Rxc2 Kxc2, and you are winning.','TC-R209f E10 the card reads the forcing line after the capture with the verdict in the player\'s frame ("'+wq+'")');
   const w1=E.brilCardWhy({gate:hg,motifs:[],evalAfter:4.4},'w',['h2h4'],{pos:p,move:m}),wx=E.brilCardWhy({gate:hg,motifs:[],evalAfter:4.4},'w',['h2h4','zzzz'],{pos:p,move:m});
   L.say(w1==='You left the queen on c2 to be taken, and you are winning.'&&wx===w1,'TC-R209f E11 a line that does not reach the reply (one move, or a second move that is not legal) gives NO line: the card says how he stands ("'+w1+'" / "'+wx+'")');
   L.say(!/Hard to see|4\.4/.test(wq),'TC-R209f E12 the card prints the line in place of the number and "Hard to see, and it holds." ("'+wq+'")');
   const w0=E.brilCardWhy({gate:hg,motifs:[],evalAfter:4.4},'w');
   L.say(w0==='You left the queen on c2 to be taken, and you are winning.'&&!/Hard to see|4\.4/.test(w0),'TC-R209f E13 with no line the card says how he stands, in words ("'+w0+'")');
   const wf=E.brilCardWhy({gate:hg,motifs:['fork'],forkT:['queen','rook'],evalAfter:4.4},'w',LN,{pos:p,move:m});
   L.say(/It forks the queen and the rook\.$/.test(wf)&&wf.indexOf(wq)===0,'TC-R209f E14 a fork card keeps its own closing after the line, which shows nothing won here ("'+wf+'")');}

  // ── F. THE FORK, NAMED ──────────────────────────────────────────────────────────────────────────────────────────────────────
  {const p=E.fromFEN('6k1/3q1p1p/8/8/4N3/8/6K1/8 w - - 0 1'),m=mv(p,'e4','f6');const ft=E.forkTargets(p,m),tx=E.forkTxt(ft);
   L.say(E.moveMotifs(p,m).includes('fork'),'TC-R126 F0 PRECONDITION Nf6+ is a fork by moveMotifs');
   L.say(tx==='It forks the king and the queen.','TC-R126 F1 the fork sentence names both targets: "'+tx+'"',ft);
   const q=E.fromFEN('6k1/8/8/8/4N3/8/6K1/8 w - - 0 1'),qm=mv(q,'e4','f6');
   L.say(E.forkTargets(q,qm).length===0,'TC-R126 F2 a lone check is not a fork: no targets');}

  // ── G. THE THIRTEEN FIXED TESTS, ON THE APP ENGINE'S NUMBERS ───────────────────────────────────────────────────────────────
  {const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','brilliant-fixed-tests.json'),'utf8'));
   L.say(FX.tests&&FX.tests.length===13,'TC-R127 G0 DENOMINATOR the fixture holds the thirteen chess.com Brilliants the job names (got '+(FX.tests&&FX.tests.length)+')');
   let fires=0,old=0;
   for(const t of FX.tests){
     const pos=E.fromFEN(t.fen),pl=E.getLegal(pos).find(m=>E.toSAN(pos,m,E.applyMove(pos.board,m)).replace(/[+#]/g,'')===t.san.replace(/[+#]/g,''));
     if(!pl){L.say(false,'TC-R127 '+t.id+' '+t.san+' is not legal in its own position');continue;}
     const g=E.brilliantGate(pos,pl,t.loss,t.evA,t.evB,t.evN,2);
     if(g.ok)fires++;if(E.brilliantV1ok(g))old++;
     L.say(g.ok===t.want,'TC-R127 '+t.id+' '+t.game+' '+t.label+': '+(t.want?'Brilliant on the app engine':'NOT Brilliant, measured reason: '+t.reason)+' (ok='+g.ok+' loss='+g.loss+' sac='+g.sac+' arm='+g.arm+' after='+g.evAfter+' next='+g.evNext+')');
   }
   L.say(fires===FX.expectFires,'TC-R127 G1 the one rule takes '+fires+' of 13 (pinned '+FX.expectFires+')');
   L.say(old===FX.expectOld,'TC-R127 G2 the rule it replaced takes '+old+' of the same 13 on the same numbers (pinned '+FX.expectOld+') - the job\'s "today it takes 3 of the 11"');}

  // ── Z. THE SWITCH: THIS BUILD SHIPS THE RULE OFF, UNTIL KUNAL HAS SEEN WHAT IT ADDS ──────────────────────────────────────────
  // The job's close condition: "before it ships he sees every new Brilliant it fires across his reviewed games". So the default
  // is the rule it replaces, verdict for verdict. #550 item (17) turned rule 3 on (his B9C-BRIL-RULE2 "on"), so Z1-Z2 flip with it:
  // the default is rule 3, rule 1 is what the switch's OFF reads, and Z3 asks rule 1 by name.
  {const d=E.fromFEN(HANG),dp=mv(d,'g1','f1');const g0=E.brilliantGate(d,dp,0,0.5,0.5,0.5),g1=E.brilliantGate(d,dp,0,0.5,0.5,0.5,1),g2=E.brilliantGate(d,dp,0,0.5,0.5,0.5,2);
   L.say(E.BRIL_RULE_DEFAULT===3&&E.BRIL_RULE===3,'TC-R130 Z1 the app grades by rule 3 since #550 (BRIL_RULE_DEFAULT '+E.BRIL_RULE_DEFAULT+')');
   L.say(g0.rule===3&&g0.ok===true&&g0.arm==='hang'&&g1.rule===1&&g1.ok===false&&g1.arm==='land'&&g2.ok===true,'TC-R130 Z2 with no rule named the gate answers by rule 3 (Kf1 Brilliant on the hanging arm); rule 1, asked by name, does not use that arm, rule 2 does (ok '+g0.ok+' / '+g1.ok+' / '+g2.ok+')');
   let same=0,n=0;for(const t of JSON.parse(fs.readFileSync(path.join(__dirname,'..','brilliant-fixed-tests.json'),'utf8')).tests){const p=E.fromFEN(t.fen),m=E.getLegal(p).find(x=>E.toSAN(p,x,E.applyMove(p.board,x)).replace(/[+#]/g,'')===t.san.replace(/[+#]/g,''));if(!m)continue;n++;const g=E.brilliantGate(p,m,t.loss,t.evA,t.evB,t.evN,1);if(g.ok===E.brilliantV1ok(g))same++;}
   L.say(n===13&&same===13,'TC-R130 Z3 rule 1 is the old verdict exactly: on all '+n+' fixed tests brilliantGate (rule 1) agrees with brilliantV1ok ('+same+'/'+n+')');}

  // ── H. THE REGRADE PREVIEW, IN NODE AND THEN ON THE BUNDLE ─────────────────────────────────────────────────────────────────
  const FXR=JSON.parse(fs.readFileSync(path.join(__dirname,'..','brilliant-fixed-tests.json'),'utf8')).regrade;
  const res=E.loadSANs(E.parsePGN(FXR.pgn));
  const rg=E.regradeGame(res,FXR.cache,'w',2);
  /* #550 round 5: block H's browser runs are seeded ct_grades2='0' (so GRADE_VER is the rule's own), but E grades with the switch at its
     default (on) - Node has no localStorage - so H9's 'great' expectation came from the other ladder (-7 against the browser's -2; red at
     both geometries on 4ae72bc14b68). H9 now reads its expectation from a second copy of the shipped functions loaded with the switch off. */
  const E0=(()=>{const k=require.resolve('../engine-extract.js');const keep=require.cache[k];delete require.cache[k];global.localStorage={getItem:(x)=>x==='ct_grades2'?'0':null};
    try{return require('../engine-extract.js');}finally{delete global.localStorage;require.cache[k]=keep;}})();
  const rg0=E0.regradeGame(E0.loadSANs(E0.parsePGN(FXR.pgn)),FXR.cache,'w',2);
  const want=FXR.expectChanges;
  L.say(!!rg&&rg.changes.length===want.length&&want.every(w=>rg.changes.some(c=>c.no===w.no&&c.side===w.side&&c.san===w.san&&c.to===w.to)),'TC-R128 H1 regradeGame lists exactly the changed Brilliants of the cached 3 Nov game: '+(rg?rg.changes.map(c=>c.no+(c.side==='w'?'.':'...')+c.san+' '+c.from+'->'+c.to).join(', '):'null'),want);
  L.say(!!rg&&rg.delta.bril===want.filter(w=>w.to==='Brilliant').length-want.filter(w=>w.from==='Brilliant').length,'TC-R128 H2 the tally delta moves bril by the changes alone ('+(rg&&JSON.stringify(rg.delta))+')');
  L.say(E.regradeGame(res,null,'w')===null&&E.regradeGame(res,{evW:[0,1]},'w')===null,'TC-R128 H3 no cached engine output (or the wrong length): null, so the game is left for its next review and never estimated');
  // the same in the bundle: a stored review graded under GRADE_VER 1, its engine output in ct_evalcache under the app's own key
  const ckey=(sans)=>{let h=5381;const str=sans.join(' ')+'|sf18c';for(let i=0;i<str.length;i++){h=((h<<5)+h+str.charCodeAt(i))>>>0;}return 'g'+h.toString(36)+'-'+sans.length;};   // chess.jsx evalCacheKey, replicated: if it drifts H4 goes red, loudly
  const sans=res.plies.map(p=>p.san);
  const row={src:'cc',acct:'kunal2023',pgn:FXR.pgn,white:'Kunal2023',black:'AmberTempo6',wr:'win',tc:'blitz',date:1793640000000};
  const gk='cc:'+row.date+':Kunal2023:AmberTempo6';
  const stored={bril:1,great:20,inacc:3,mist:2,blun:1,obril:0,src:'review',engine:'sf',gv:1};
  const store=(gv)=>({ct_ccuser:'kunal2023',ct_acctask_swept:'1',ct_accts:['cc:kunal2023'],ct_acctgames:{'cc:kunal2023':[row]},ct_pool:'3',ct_gamestats:{[gk]:{...stored,gv}},ct_evalcache:{[ckey(sans)]:{...FXR.cache,at:Date.now()}},ct_mybrilliancies:[],ct_bril_rule:'2',ct_grades2:'0'});   // #550 item (20): the grades switch off, so GRADE_VER is the rule's own (1, 2 or 3) and the H block reads the brilliant regrade alone
  // #550 [jobs/an-assertion-keyed-to-a-selector-its-own-build-adds-cannot-control-2026-09-29]: the sheet is found by WHAT IT SAYS - its
  // "Grading changed" heading, up to the box that carries its Update button - and its answers by their words; the hooks regrade-preview /
  // -confirm / -later (added in #549 with this gate) are a fallback only. Keyed on the hook alone, H0 and H14 ("opens NO sheet") and
  // H8/H13 ("closes the sheet") read PASS on any bundle that showed the sheet under another name - the #432 costume.
  const tapAns=(b,re,ct)=>b.page.evaluate(([src,ct])=>{const re=new RegExp(src);const t=[...document.querySelectorAll('button')].find(x=>re.test((x.innerText||'').trim())&&x.getBoundingClientRect().height>0)||document.querySelector('[data-ct="'+ct+'"]');if(!t)return false;t.click();return true;},[re,ct]);
  const read=(b)=>b.page.evaluate(()=>{const s=(()=>{const l=[...document.querySelectorAll('body *')].find(x=>(typeof __ctLeaf==='function'?__ctLeaf(x):x.children.length===0)&&(x.textContent||'').trim()==='Grading changed'&&x.getBoundingClientRect().height>0);let e=l&&l.parentElement;while(e&&![...e.querySelectorAll('button')].some(x=>/^Update$/.test((x.innerText||'').trim())))e=e.parentElement;return e||document.querySelector('[data-ct="regrade-preview"]');})();let gs={},mb=[];try{gs=JSON.parse(localStorage.getItem('ct_gamestats')||'{}');}catch(e){}try{mb=JSON.parse(localStorage.getItem('ct_mybrilliancies')||'[]');}catch(e){}
    return {shown:!!s,text:s?s.innerText.replace(/\s+/g,' '):'',adds:[...document.querySelectorAll('[data-ct="regrade-add"]')].map(e=>e.innerText),drops:[...document.querySelectorAll('[data-ct="regrade-drop"]')].map(e=>e.innerText),gs,mb};});
  if(process.env.CT_G82_NODE_ONLY){L.note('CT_G82_NODE_ONLY set: the browser half of block H is skipped');return;}   // #550 HEX-T-08: node blocks alone, no browser
  {const st=store(1);st.ct_bril_rule='1';const b=await L.launch({geo:'kunal761',name:'r105-off',store:st});await b.open();await b.tile('Review');await b.settle(1500);
   const r=await read(b);L.say(!r.shown&&r.gs[gk]&&r.gs[gk].gv===1&&r.gs[gk].bril===1,'kunal761: TC-R130 H0 with the rule OFF (ct_bril_rule 1, the switch at off) a review graded under version 1 opens NO sheet and is not touched');
   await b.close();}
  // #550 item (17): with NO key stored the app grades by rule 3 (GRADE_VER 3), so the same version-1 review IS graded again: the sheet opens
  {const st=store(1);delete st.ct_bril_rule;const b=await L.launch({geo:'kunal761',name:'r105-default3',store:st});await b.open();await b.tile('Review');await b.settle(1500);
   const r=await read(b);L.say(r.shown&&r.gs[gk]&&r.gs[gk].gv===1,'kunal761: TC-R130 H0b with no rule key (rule 3, the default since #550) the version-1 review opens the Grading changed sheet and is not touched before he answers ("'+r.text.slice(0,70)+'")',{shown:r.shown,gv:r.gs[gk]&&r.gs[gk].gv});
   await b.close();}
  for(const geo of ['kunal761','se']){
    {const b=await L.launch(L.geoOpts({geo,name:'r105-confirm-'+geo,store:store(1)}));await b.open();await b.tile('Review');await b.settle(1500);
     const r=await read(b);
     L.say(r.shown,geo+': TC-R129 H4 a review graded by an older build opens the "Grading changed" sheet on the games list before anything changes',r.text.slice(0,160));
     L.say(r.gs[gk]&&r.gs[gk].gv===1&&r.gs[gk].bril===1,geo+': TC-R129 H5 while the sheet is up the stored tally is UNCHANGED (gv '+(r.gs[gk]&&r.gs[gk].gv)+', bril '+(r.gs[gk]&&r.gs[gk].bril)+')');
     L.say(r.adds.length===want.filter(w=>w.to==='Brilliant').length&&want.filter(w=>w.to==='Brilliant').every(w=>r.adds.some(a=>a.includes(w.no+(w.side==='w'?'. ':'... ')+w.san))),geo+': TC-R129 H6 the sheet lists every Brilliant that appears, by move: '+r.adds.join(' | '));
     const box=await b.page.evaluate(()=>{const s=(()=>{const l=[...document.querySelectorAll('body *')].find(x=>(typeof __ctLeaf==='function'?__ctLeaf(x):x.children.length===0)&&(x.textContent||'').trim()==='Grading changed'&&x.getBoundingClientRect().height>0);let e=l&&l.parentElement;while(e&&![...e.querySelectorAll('button')].some(x=>/^Update$/.test((x.innerText||'').trim())))e=e.parentElement;return e||document.querySelector('[data-ct="regrade-preview"]');})();if(!s)return null;const q=s.getBoundingClientRect();const c0=[...s.querySelectorAll('button')].find(x=>/^Update$/.test((x.innerText||'').trim()))||document.querySelector('[data-ct="regrade-confirm"]');if(!c0)return null;const c=c0.getBoundingClientRect();return {l:q.left,r:q.right,b:q.bottom,vw:innerWidth,vh:innerHeight,cb:c.bottom,ch:c.height};});
     L.say(!!box&&box.l>=0&&box.r<=box.vw+0.5&&box.cb<=box.vh+0.5&&box.ch>=44,geo+': TC-R129 H7 the sheet fits the screen and Update is on it at 44px or more',box);
     if(r.shown){await tapAns(b,'^Update$','regrade-confirm');await b.settle(500);}   // guarded: a missing sheet goes red on H4 and the rest still runs
     const r2=await read(b);const nt=r2.gs[gk]||{};
     L.say(!r2.shown,geo+': TC-R129 H8 Update closes the sheet');
     L.say(nt.gv===2&&E0.GRADES2===false&&nt.bril===1+rg0.delta.bril&&nt.great===20+rg0.delta.great&&nt.src==='review',geo+': TC-R129 H9 Update restamps the tally gv 2 and moves bril '+stored.bril+' -> '+nt.bril+' by the listed changes (src '+nt.src+')',nt);
     L.say(want.filter(w=>w.to==='Brilliant').every(w=>r2.mb.some(x=>x.fen===w.fen)),geo+': TC-R129 H10 every new Brilliant joins the practice list with its sentence ('+r2.mb.length+' cards: '+r2.mb.map(x=>x.why).join(' / ').slice(0,200)+')');
     L.say(b.errs.length===0,geo+': TC-R129 H11 zero app errors',b.errs.slice(0,2));
     await b.close();}
    {const b=await L.launch(L.geoOpts({geo,name:'r105-later-'+geo,store:store(1)}));await b.open();await b.tile('Review');await b.settle(1500);
     const r=await read(b);L.say(r.shown,geo+': TC-R130 H12 PRECONDITION the sheet is up');
     if(r.shown){await tapAns(b,'^Not now$','regrade-later');await b.settle(500);}
     const r2=await read(b);
     L.say(!r2.shown&&r2.gs[gk]&&r2.gs[gk].gv===1&&r2.gs[gk].bril===1&&r2.mb.length===0,geo+': TC-R130 H13 Not now keeps every stored verdict as it was (gv '+(r2.gs[gk]&&r2.gs[gk].gv)+', bril '+(r2.gs[gk]&&r2.gs[gk].bril)+', cards '+r2.mb.length+')');
     await b.close();}
    {const b=await L.launch(L.geoOpts({geo,name:'r105-current-'+geo,store:store(2)}));await b.open();await b.tile('Review');await b.settle(1500);
     const r=await read(b);L.say(!r.shown&&r.gs[gk]&&r.gs[gk].bril===1,geo+': TC-R130 H14 a review already graded under this version opens NO sheet and is not touched');
     await b.close();}
  }
  // ── E3. THE CARD THE REVIEW STORES, ON THE BUNDLE [#550 HEX-T-08] ─────────────────────────────────────────────────────────────
  // The Opera Game from the seeded account's own games list (drive/review SEED: Jfiddler1112 as White), reviewed by the app's engine; the
  // Brilliant cards it writes to ct_mybrilliancies are read back. Measured on trial 983bc1598719: 10.Nxb5 reads "If cxb5, Bxb5+ ..." and
  // 16.Qb8+ "If Nxb8, Rd8#." - both the game's own continuation; the fork card (13.Rxd7) keeps its fork sentence.
  // RE-KEYED batch 18 BR15 (jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23), NOT RUN ON A BUNDLE YET: each card's words are now read off the review's own
  // line and the card keeps that line (bl). E16 pins 16.Qb8+ (its line is forced: Nxb8, Rd8 mate) and that 10.Nxb5 opens with what was given; E17 holds every card to the
  // reader: its closing is what the app's own reader says of the line the card kept (so the fork card says what its line wins, and names the fork only where the line shows
  // nothing won); E18 also wants the line on every card.
  const closeOf=(c)=>{try{const p=E.fromFEN(c.fen),m=E.uciToMove(p,c.uci);const was=p.board[m.tr][m.tc];const W=E.brilWinTxt(p,m,[String(c.uci).toLowerCase()].concat(c.bl||[]),{gSq:E.rc2sq(m.tr,m.tc),capT:was?was.t:null},null);return {k:W[0],t:W[1]};}catch(e){return {k:'threw',t:String(e&&e.message||e)};}};
  {const R=require('../drive/review');const st=Object.assign({},R.SEED,{ct_ccuser:'jfiddler1112',ct_pool:'3'});
   const b=await L.launch({geo:'kunal761',name:'r209f-cards',store:st});await b.open();let ok=true;
   try{await b.tile('Review');await b.settle(1200);await b.tapText(/DukeKarlCountIsouard99/,{wait:1500});await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:240000});await b.settle(10000);}catch(e){ok=false;}
   const cards=await b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_mybrilliancies')||'[]');}catch(e){return [];}});
   const by=u=>(cards.find(c=>c.uci===u)||{}).why||'';
   L.say(ok&&cards.length>=3&&!!by('c3b5')&&!!by('b3b8'),'TC-R209f E15 PRECONDITION the Opera Game was reviewed and its Brilliant cards stored ('+cards.length+': '+cards.map(c=>c.uci).join(', ')+')');
   L.say(/^You gave up the knight for a pawn\. /.test(by('c3b5'))&&by('b3b8')==='You gave up the queen on b8. If Nxb8, Rd8 is mate.'&&!cards.some(c=>/Hard to see|still read|\d\.\d/.test(c.why||'')),'TC-R209f E16 the two sacrifice cards say what the review\'s line shows, not the number and "Hard to see" ("'+by('c3b5')+'" / "'+by('b3b8')+'")');
   {const told=cards.filter(c=>Array.isArray(c.bl)&&c.bl.length).map(c=>({c,x:closeOf(c)})).filter(o=>['no line','by the score','nothing lost','still ahead'].indexOf(o.x.k)<0);const bad=told.filter(o=>String(o.c.why||'').replace(/\u2019/g,"'").slice(-o.x.t.length)!==o.x.t.replace(/\u2019/g,"'"));
    L.say(told.length>=1&&bad.length===0&&/^You gave up the rook for a knight\. /.test(by('d1d7')),'TC-R209f E17 each card closes on what the app\'s own reader says of the line the card kept ('+told.length+' cards whose line shows something: '+told.map(o=>o.x.k).join(', ')+'); the fork card reads "'+by('d1d7')+'"',bad.map(o=>({why:o.c.why,reader:o.x.t})));}
   L.say(!cards.some(c=>'_o' in c||'_mc' in c)&&[by('c3b5'),by('b3b8'),by('d1d7')].every(Boolean)&&['c3b5','b3b8','d1d7'].every(u=>{const c=cards.find(x=>x.uci===u);return c&&Array.isArray(c.bl)&&c.bl.length>=1;}),'TC-R209f E18 the stored cards carry no working fields (_o, _mc) and each keeps the review\'s line after its move ('+['c3b5','b3b8','d1d7'].map(u=>{const c=cards.find(x=>x.uci===u);return c&&c.bl?c.bl.length:'none';}).join(', ')+' moves)');
   L.say(b.errs.length===0,'TC-R209f E19 zero app errors',b.errs.slice(0,3));
   await b.close();}
},'82-brilliant-one-rule');
// CONTROL-RECORD: a564f4d 2026-11-13 total=91 red=6 scope=trial:e87644680e52 how=#550 #432 sweep (the Grading changed sheet found by its heading): c6, regrade-preview/-confirm/-later renamed AND the sheet opened even when no game needs regrading - TC-R130 H0 and H14 x2 ('opens NO sheet') red, E15-E17 red as a side effect of the always-open sheet; the hook-keyed version (55ca2c7) is 77/14 with H0 and H14 GREEN; on t0 6c4245e05ecc 91/0
// CONTROL-RECORD: c33d8904 2026-12-24 total=61 red=1 scope=env:CT_G82_NODE_ONLY=1 how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/breaks/541-the-card-does-not-read-the-line.diff - red: TC-R209f; the code as it stands 61 of 61 in the same scope
// SELECTOR-OPENED: regrade-preview control=a564f4d round 1: the sheet found under its Grading changed heading; c6 renamed the hooks and always opened the sheet, H0 and H14 red
// SELECTOR-OPENED: regrade-confirm control=a564f4d round 1: Update and Not now tapped by their words; same c6 control
