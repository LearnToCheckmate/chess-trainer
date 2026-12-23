'use strict';
// gates/regress/271-brilliant-claims-are-checked.js - A PIECE IS GIVEN ONLY IF IT CAN BE TAKEN FOR FREE, AND EVERY CLAIM OF THE
// BRILLIANT SENTENCE IS CHECKED ON THE BOARD BEFORE IT IS SHOWN. US-R490 / TC-R490a..h.
//
// WHY. Three jobs, one change to the Brilliant rule (#554 seat B3):
//  * jobs/explanation-claims-are-checked-before-they-are-shown-2026-12-01 (batch 15 item 83; decisions/batch-15-checks-every-explanation-
//    claim-before-it-is-shown-2026-11-27). Kunal, Fri 27 Nov 2026, after our Review called 12.Bxf5 Brilliant ("You give up the bishop for
//    a pawn") where taking the bishop loses the queen to 13.Rxe7: "what's the point of being able to give if people will lose confidence
//    in the explanations even if one of them is wrong". The rule counts a piece as sacrificed only when the opponent can take it without
//    losing more than it wins (brilTakeFree), and the sentence's claims are checked before they are shown (brilClaimCheck), falling back
//    to what the move did (brilPlainTxt).
//  * docs/run-answers orchestrator-B14-CHESSCOM-BRILLIANT-RXA8-AND-PIECE-ICONS-2026-11-26 parts (1) and (2): Chess.com grades his 21.Rxa8
//    Brilliant and we did not. WHY WE MISSED IT, measured: neither q25 nor "only the piece that moved" - the hanging arm DID ask the queen
//    left on d1, and priced it net of the mover's recapture (Nxd1 Rxd1: 9-3 = 6) less the rook the move took (5): sac 1, under 2. On a
//    move that captures, the piece left is now priced as the capture arm prices the piece it puts down (9-5 = 4).
//  * jobs/the-brilliant-rule-does-not-grade-famous-brilliant-moves-brilliant-2026-11-19, his pick B on q25
//    (orchestrator-B14-Q25-PICK-B-2026-11-25): "A piece counts as already lost only when it had no safe square" (brilHasEscape in clause E).
// WHAT IT READS: chess.jsx through gates/engine-extract.js (CT_SRC=<a chess.jsx> for a control); gates/fixtures/explanation-library.json
// (21.Rxa8 and the constructed 12.Bxf5, on the app engine's own numbers); the famous games with the app engine's kept numbers
// (gates/fixtures/brilliancy-classics-engine.json, written by gates/measure-brilliant-554.js --search); his 39 games with the review's
// recorded numbers (gates/fixtures/kunal/kunal-40-evals.json). No browser: every line is a node line, so the bundle is not read.
// CONTROL-RECORD: 2ee1c897 2026-12-01 total=34 red=22 scope=env:CT_SRC=chess.jsx-of-a4182f6e-md5-7c9b0ced4ccc how=#554 B3 item 112: the tree before, with block h added - the 19 reds above plus TC-R510a's three lines (20.Nxg6 Best, refused by clause E alone); on chess.jsx 270b97ecffcc (2ee1c897) 34/0
// ON THE REAL TREE: 31/0 on chess.jsx d8bb82a95f9b (commit 4cb9b7bd), 1 Dec 2026.
// CONTROL-RECORD: a4182f6e 2026-12-01 total=31 red=19 scope=env:CT_SRC=chess.jsx-of-a4182f6e-md5-7c9b0ced4ccc how=#554 B3: THE TREE BEFORE - 12.Bxf5 Brilliant, 21.Rxa8 Excellent (sac 1), the three famous queen moves Best, no checker (the stored-sentence lines read 'You give up the bishop for a pawn'), his games 2 of 20 claims failing, classics 75; green there by design are the preconditions, the rook-on-f1 control position, the Opera/BRIL_CLASSICS/13-fixed-tests keep lines (they are what a break that refuses every take reddens - pair break every-take-is-refused, 12 red)
// CONTROL-RECORD: dbc3abc6 2026-12-01 total=23 red=6 scope=pairs:explanation-claims-are-checked-before-they-are-shown-2026-12-01--554 how=break the-take-test-is-gone (brilTakeFree calls every take free): TC-R490a, e and f red
// CONTROL-RECORD: dbc3abc6 2026-12-01 total=23 red=12 scope=pairs:explanation-claims-are-checked-before-they-are-shown-2026-12-01--554 how=break every-take-is-refused: the Opera Game, the BRIL_CLASSICS cards, the rook-on-f1 control and the classics count red
// CONTROL-RECORD: dbc3abc6 2026-12-01 total=7 red=3 scope=pairs:the-brilliant-rule-does-not-grade-famous-brilliant-moves-brilliant-2026-11-19--554 how=break an-attacked-piece-counts-as-lost (clause E without the safe-square test): TC-R490c's three famous moves red
// CONTROL-RECORD: dbc3abc6 2026-12-01 total=7 red=3 scope=pairs:the-brilliant-rule-does-not-grade-famous-brilliant-moves-brilliant-2026-11-19--554 how=break the-piece-left-is-priced-net: TC-R490b's three 21.Rxa8 lines red
// CONTROL-RECORD: bfadcbc3 2026-12-01 total=34 red=22 scope=env:CT_SRC=chess.jsx-of-a4182f6e-md5-7c9b0ced4ccc how=#554 B3, the gate as committed at bfadcbc3 (TC-R490f re-pinned to the 64 MB re-recording of kunal-40-evals.json (21 Brilliants at this tree)) run with CT_SRC = the tree before the take test (a4182f6e's chess.jsx), on the new recording - TC-R490f red on both lines (the checker line and the re-pinned 21-with-7...Nxe5-gone line: 7...Nxe5 Brilliant and 10...Bxa2 absent at that tree), 22 red as on the 16 MB recording; this tree 34 pass / 0 fail
// CONTROL-RECORD: adb76d37 2026-12-01 total=38 red=3 scope=env:CT_SRC=chess.jsx-of-04dd9174-md5-ed8c208ce1c2 how=#554 B3 item 69, the gate as committed at adb76d37 against the tree before the Q11 rule (04dd9174's chess.jsx): the three TC-R490h lines red - 35...Qxc7 Brilliant, 16.exf4 Brilliant, 6...Bxf2+ Great; every other line green
// CONTROL-RECORD: 8a7d3ec4 2026-12-14 total=38 red=4 scope=env:CT_SRC=D.jsx-md5-3ca3233f35de how=BR7 (batch 17, B6): the tree before rule A (a84fa9cd's chess.jsx, clause A at 8.2096) with the rule-A classics record - TC-R490f (21 not 18), TC-R490g fixed tests (13 not 12), famous games (84 not 77) and the record line red; the rule-A tree 38/0
const L=require('../lib');
const E=require('../engine-extract.js');
const M=require('../measure-brilliant-554.js');
const C=require('../make-brilliancy-classics.js');
const LIB=require('../fixtures/explanation-library.json').entries;
const KEPT=require('../fixtures/brilliancy-classics-engine.json').fens;
console.log('271-brilliant-claims-are-checked: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const has=(n)=>typeof E[n]==='function';
const find=(pos,san)=>E.getLegal(pos).find(m=>E.cleanSAN(E.toSAN(pos,m,E.applyMove(pos.board,m)))===E.cleanSAN(san));
const pick=g=>g&&{ok:g.ok,arm:g.arm,gT:g.gT,gSq:g.gSq,sac:g.sac,capT:g.capT,lossWin:g.lossWin,gapWin:g.gapWin,originPre:g.originPre,escape:g.escape,take:g.take};
// one library entry through the review's own grader (sfGradePly) on the app engine's numbers
const gradeEntry=(x)=>{const pos=E.fromFEN(x.fen),m=find(pos,x.san);if(!m)return null;const r=E.sfGradePly(pos,m,x.cpBefore,x.cpAfter,x.cp2,x.best,null,null,undefined,false,null);return {pos,m,r};};
// one classics ply on the kept engine numbers
const classic=(id,move)=>{const g=C.load().games.find(x=>x.id===id);if(!g)return null;const RR=C.replay(g);const R=RR.r;
  const i=R.plies.findIndex((p,k)=>RR.name(k)===move);if(i<0)return null;const ev=R.positions.map(p=>KEPT[E.toFEN(p)]||[0,null,null,null]);
  const evW=ev.map(x=>x[0]),ev2W=ev.map(x=>x[1]),bU=ev.map(x=>x[2]),aU=ev.map(x=>x[3]);const h=E.gradeHist(R,evW,bU,i);
  return E.sfGradePly(R.positions[i],R.plies[i].move,evW[i],evW[i+1],ev2W[i],bU[i],aU[i],null,undefined,false,h);};
// the review's sentence for a Brilliant with a given gate (a stored review carries the gate it was graded with)
const sentence=(pos,m,gate)=>{const a={cls:{label:'Brilliant'},loss:0,evalAfter:1,gist:E.moveGist(pos,m),motifs:E.moveMotifs(pos,m)||[],gate};
  const r=E.reviewText(a,{label:'Brilliant',userColor:pos.turn,pos,ply:{move:m,san:E.toSAN(pos,m,E.applyMove(pos.board,m))},nextPos:E.makeMove(pos,m),moveNo:12,maxw:150});return r?(r.line||''):'';};

L.run(async()=>{
  L.say(LIB.length===3&&Object.keys(KEPT).length>1000,'TC-R490 PRECONDITION the library holds its 3 entries and the kept classics numbers are present ('+LIB.length+', '+Object.keys(KEPT).length+' positions)');
  const BX=LIB.find(x=>x.id==='EX02'),RA=LIB.find(x=>x.id==='EX01');

  // ── a. 12.Bxf5 (the constructed position): THE MUST-NOT-FIRE TEST ────────────────────────────────────────────────────────────
  {const e=gradeEntry(BX);const g=e&&e.r.gate;
   const g2=e&&E.brilliantGate(e.pos,e.m,0,1.35,1.45,0.44,2);
   L.say(!!g2&&g2.ok===true&&g2.arm==='land'&&g2.gT==='b'&&g2.gSq==='f5','TC-R490a PRECONDITION the fixture has the defect\'s shape: rule 2 (no take test) calls 12.Bxf5 a bishop sacrifice on f5, Brilliant',pick(g2));
   L.say(!!e&&e.r.cls.label!=='Brilliant','TC-R490a 12.Bxf5 is NOT Brilliant: taking the bishop with the e-pawn opens the file and Rxe7 wins the queen ('+(e&&e.r.cls.label)+')',pick(g));
   L.say(!!g&&!!g.take&&g.take.sq==='f5'&&g.take.won===3&&g.take.back>g.take.won,'TC-R490a the rule says why: the bishop on f5 wins the taker 3 and loses it '+(g&&g.take&&g.take.back)+' (the queen for the e8 rook)',g&&g.take);
   // the same position with the rook off the e-file: now exf5 costs Black nothing, the bishop IS given, and the move is Brilliant
   const OPEN=BX.fen.replace('R2QR1K1','R2Q1RK1');const p2=E.fromFEN(OPEN),m2=find(p2,'Bxf5');const go=m2&&E.brilliantGate(p2,m2,0,1.35,1.45,0.44);
   L.say(!!go&&go.ok===true&&go.take==null,'TC-R490a the control position (rook on f1, the e-file shut to it): the same 12.Bxf5 is a sacrifice the opponent can take for free, Brilliant',pick(go));}

  // ── b. 21.Rxa8 (his game, Chess.com Brilliant +5.53) ────────────────────────────────────────────────────────────────────────
  {const e=gradeEntry(RA);const g=e&&e.r.gate;
   L.say(!!e&&e.r.cls.label==='Brilliant','TC-R490b 21.Rxa8 is Brilliant on the app engine\'s numbers (loss 9, lossWin '+(g&&g.lossWin)+'), as Chess.com grades it ('+(e&&e.r.cls.label)+')',pick(g));
   L.say(!!g&&g.arm==='hang'&&g.gT==='q'&&g.gSq==='d1'&&g.capT==='r'&&g.sac===4,'TC-R490b what it gives is the queen left on d1, priced as a capture prices its piece: 9 less the rook taken = 4 (net of Rxd1 it read 1)',pick(g));
   L.say(!!e&&E.brilGiveTxt(g,false)===RA.give,'TC-R490b the sentence names it: "'+(g?E.brilGiveTxt(g,false):'')+'"');}

  // ── c. q25 pick B: the three famous moves, on the app engine's kept numbers ─────────────────────────────────────────────────
  for(const [id,mv] of [['gold-coins','23...Qg3'],['nezhmetdinov','12.Qxf6'],['adams','18.Qg4']]){const a=classic(id,mv);
    L.say(!!a&&a.cls.label==='Brilliant'&&a.gate.originPre>=3&&a.gate.escape===true,'TC-R490c '+id+' '+mv+' is Brilliant: its queen could be won where it stood (originPre '+(a&&a.gate.originPre)+') but had a safe square (escape '+(a&&a.gate.escape)+'), so it was not already lost ('+(a&&a.cls.label)+')',a&&pick(a.gate));}
  {const TR='6k1/8/8/8/1p6/4p3/2pp4/1N4K1 w - - 0 1';const p=E.fromFEN(TR),m=find(p,'Nxd2');const g=m&&E.brilliantGate(p,m,0,0.5,0.5,0.5,3);
   L.say(!!g&&g.ok===false&&g.escape===false&&g.sacLand===2,'TC-R490c a truly trapped piece grabbing something on its way out still does not count: the knight on b1 has no safe square (escape '+(g&&g.escape)+'), 1.Nxd2 not Brilliant',pick(g));}

  // ── d. the reference brilliancies keep firing ────────────────────────────────────────────────────────────────────────────────
  for(const mv of ['10.Nxb5','13.Rxd7','16.Qb8+']){const a=classic('opera',mv);
    L.say(!!a&&a.cls.label==='Brilliant'&&(a.gate.take==null),'TC-R490d the Opera Game\'s '+mv+' is still Brilliant ('+(a&&a.cls.label)+')',a&&pick(a.gate));}
  {const CL=E.BRIL_CLASSICS||[];let n=0;const bad=[];
   for(const r of CL){const [id,,fen,uci]=r;const g=C.load().games.find(x=>x.id===id.split(':')[0]);const RR=g&&C.replay(g);let ok=false;
     if(RR){const i=RR.r.positions.findIndex((p,k)=>k<RR.r.plies.length&&E.toFEN(p)===fen&&(E.rc2sq(RR.r.plies[k].move.fr,RR.r.plies[k].move.fc)+E.rc2sq(RR.r.plies[k].move.tr,RR.r.plies[k].move.tc)+(RR.r.plies[k].move.promo||''))===uci);
       if(i>=0){const a=classic(g.id,RR.name(i));ok=!!a&&a.cls.label==='Brilliant'&&(!has('brilClaimCheck')||E.brilClaimCheck(RR.r.positions[i],RR.r.plies[i].move,a.gate,null).give);}}
     if(ok)n++;else bad.push(id);}
   L.say(CL.length>0&&n===CL.length,'TC-R490d every famous-games card on the shelf ('+CL.length+') is still Brilliant on the app engine\'s kept numbers, and its give claim checks ('+n+' of '+CL.length+')',bad);}

  // ── e. THE CHECKER, and the sentence a stored review shows ───────────────────────────────────────────────────────────────────
  L.say(has('brilClaimCheck')&&has('brilPlainTxt'),'TC-R490e the checker and its fallback exist (brilClaimCheck, brilPlainTxt)');
  {const p=E.fromFEN(BX.fen),m=find(p,'Bxf5');
   // a review stored before #554 carries the gate it was graded with: Brilliant, the bishop given on f5 for a pawn
   const stale={ok:true,arm:'land',gT:'b',gSq:'f5',capT:'p',sac:2,given:2};
   const ck=has('brilClaimCheck')?E.brilClaimCheck(p,m,stale,null):null;
   L.say(!!ck&&ck.give===false&&/loses/.test(ck.why.join(' ')),'TC-R490e the checker refuses "You give up the bishop for a pawn" on 12.Bxf5: '+(ck&&ck.why.join('; ')),ck);
   const s=sentence(p,m,stale);
   L.say(!/give up the bishop/i.test(s)&&/^You take the pawn on f5\./.test(s),'TC-R490e the Review sentence of a stored 12.Bxf5 Brilliant falls back to what the move did: "'+s+'"');
   let cw='';try{cw=E.brilCardWhy({gate:stale,motifs:[],evalAfter:1.35},'w',undefined,{pos:p,move:m});}catch(e){cw='THREW '+e.message;}
   L.say(/^You took the pawn on f5/.test(cw)&&!/gave up/.test(cw),'TC-R490e the practice card\'s sentence falls back the same way: "'+cw+'"');
   const pr=E.fromFEN(RA.fen),mr=find(pr,'Rxa8');const er=gradeEntry(RA);const sr=er?sentence(pr,mr,er.r.gate):'';
   L.say(/^You leave the queen on d1 to be taken\./.test(sr),'TC-R490e a claim that holds is shown as it is: 21.Rxa8 reads "'+sr+'"');
   // the line claim: replayed from the position after the move; a mate claimed must be a mate
   const ok1=has('brilClaimCheck')?E.brilClaimCheck(pr,mr,er.r.gate,['Nxd1','Bc5+','Qd8']):null;
   L.say(!!ok1&&ok1.line===true&&ok1.ok===true,'TC-R490e a line that replays legally from the position after the move (21...Nxd1 22.Bc5+ Qd8) is accepted',ok1&&ok1.why);
   // 23.Rxd8+ is NOT mate (the f6 knight blocks on e8): measured on the board here, so the claim below is false whatever the checker says
   const g2=E.makeMove(pr,mr);const n1=E.makeMove(g2,find(g2,'Nxd1'));const n2=E.makeMove(n1,find(n1,'Bc5+'));const n3=E.makeMove(n2,find(n2,'Qd8'));
   const r1=find(n3,'Rxd8+');const notMate=!!r1&&E.getStatus(E.makeMove(n3,r1))!=='checkmate';
   const bad1=has('brilClaimCheck')?E.brilClaimCheck(pr,mr,er.r.gate,['Nxd1','Bc5+','Qd8','Rxd8#']):null;
   const bad2=has('brilClaimCheck')?E.brilClaimCheck(pr,mr,er.r.gate,['Kh8','Bxg7+']):null;
   const bad3=has('brilClaimCheck')?E.brilClaimCheck(pr,mr,er.r.gate,['Nxd1','Qxa8']):null;
   L.say(notMate&&!!bad1&&bad1.line===false&&/not checkmate/.test(bad1.why.join(' ')),'TC-R490e a line that says mate where the board has none (23.Rxd8# when Ne8 blocks) is refused ('+(bad1&&bad1.why.join('; '))+')');
   L.say(!!bad2&&bad2.line===false&&!!bad3&&bad3.line===false,'TC-R490e a line that does not start with a capture, and a line with an illegal move, are refused ('+(bad2&&bad2.why.join('; '))+' | '+(bad3&&bad3.why.join('; '))+')');}

  // ── f. THE MEASURE OVER HIS OWN GAMES (item 83 part 3): Brilliant sentences that fail the checker, driven to zero ─────────────
  {const K=M.corpusK();const fails=K.rows.filter(x=>/CLAIM FAILS|claim ERR/.test(x));
   L.say(K.plies===2405,'TC-R490f PRECONDITION his 39 games replay with their recorded numbers ('+K.plies+' plies)');
   L.say(K.rows.length>0&&fails.length===0,'TC-R490f over his own games no Brilliant sentence fails the checker ('+fails.length+' of '+K.rows.length+'; on the tree before #554 B3 it was 2 of 20 on the 16 MB recording, 1 of 21 on the 64 MB one)',fails);
   /* PINNED WITH THE MEASURED REASON (gates/measure-brilliant-554.js, chess.jsx 7c9b0ced4ccc before, d8bb82a95f9b after): 20 Brilliants
      before, 19 after. Two leave because taking the piece loses more than it wins - 174150686016 7...Nxe5 (Nxe5 Nxe5 Bxd1: the queen) and
      996009534 36.Bh6+ (the take loses 5 for 3) - and one arrives with the capture pricing, 174109203248 10...Bxa2 (the d6 bishop left,
      3 less the pawn taken). Nothing else in his games moves. */
   const has1=(s)=>K.rows.some(x=>x.indexOf(s)>=0);
   /* RE-PINNED #554 B3 (jobs/a-long-endgame-position-takes-90-to-160-seconds-at-the-reviews-depth-16-2026-11-25): kunal-40-evals.json was re-recorded
      at the review's 64 MB table (his q10 answer B; 1934 of 2445 recorded evaluations moved). On the 16 MB recording this read 19 (20 before the
      take test): 7...Nxe5 and 36.Bh6+ left, 10...Bxa2 arrived. On the 64 MB recording: 21 at this tree and 21 on the tree before (a4182f6e) -
      7...Nxe5 still leaves on the take test and 10...Bxa2 still arrives; 36.Bh6+ is not Brilliant on the 64 MB numbers at either tree, and
      16.Bd4 (174109203248) and 17...Qf5 (174188369534) are Brilliant at both. */
   /* RE-PINNED BR7 (batch 17, rule A - Kunal's Desk 191 answer of about 9:11pm EST Mon 14 Dec 2026): 18, measured by
      gates/measure-brilliant-554.js on this tree against the tree before (chess.jsx 3ca3233f35de, 21). Rule A cuts clause A's line to
      3.6754 (the top of the Excellent band) and drops exactly three, each a sacrifice whose lossWin is Good, not Excellent, on the
      recording's numbers: 174109203248 16.Bd4 (6.25, Obaidnazari's), 174109203248 26.Be2 (5.14, Obaidnazari's) and 173899498196 21.R1xb6
      (4.36, his). Nothing arrives, and 10...Bxa2 and 17...Qf5 stay. */
   const DROP_A=['174109203248 16.Bd4','174109203248 26.Be2','173899498196 21.R1xb6'];
   /* RE-PINNED BR14 (batch 18, Kunal's Desk 262 answer of about 10am ET Wed 23 Dec 2026, option 1: a move that only offers a trade is not
      Brilliant): 9, measured by gates/measure-brilliant-554.js on this tree against the tree before (chess.jsx 56bf6c6ac25e, 18). Nine leave,
      every one on the swap test (a piece LEFT where it can be taken, and as much comes back through a capture the move set up, the piece the
      move took counted): each was read on the board (claude/agents/BR14-a-trade-is-not-brilliant-557.md). 10...Bxa2, which the capture pricing
      had brought in at #554, is one of them: a bishop left for a bishop, with a pawn on top. Nothing arrives, and 17...Qf5 stays. */
   const TRADES=['180022403422 9.Bxf6','1028125854 14.Nxe5','174422119718 31.Bd5','174360652272 14...Qg2','174163160162 17...Bf5','174143105562 22.Qh6','174109203248 10...Bxa2','174055211202 27...Qxc3','174016896342 23.Rad1'];
   L.say(K.rows.length===9&&!has1('174150686016 7...Nxe5')&&!has1('996009534 36.Bh6+')&&has1('174188369534 17...Qf5')&&DROP_A.every(d=>!has1(d+' ')),'TC-R490f his games: 9 Brilliants with the two trade tests (18 under rule A without them): 16.Bd4, 26.Be2 and 21.R1xb6 stay out at the Excellent line, 7...Nxe5 and 36.Bh6+ stay out, 17...Qf5 stays in ('+K.rows.length+')',K.rows);
   L.say(TRADES.every(d=>!has1(d+' ')),'TC-R490f and the nine moves of his games that only offered a trade are not Brilliant ('+(TRADES.filter(d=>has1(d+' ')).join(', ')||'none of the nine reads Brilliant')+')',K.rows);}

  // ── g. the famous games and the chess.com Brilliants: nothing lost by accident ─────────────────────────────────────────────
  {const Cc=await M.corpusC(false);const F=M.corpusF();
   const BEFORE=require('../fixtures/brilliancy-classics-measured.json');   // the record is re-written by #554 B3 from the same kept numbers
   // RE-PINNED BR7 (rule A): 12 of 13 - FT01 17.Bxh7+ (lossWin 4.86, Good) leaves; chess.com's own 10 Nov reading grades it Good (gate 116 TC-R194h says why)
   L.say(F.rows.length===12&&!F.rows.some(x=>x.indexOf('FT01 ')===0),'TC-R490g 12 of the 13 named chess.com Brilliants of brilliant-fixed-tests.json are Brilliant under rule A, FT01 17.Bxh7+ the one not ('+F.rows.length+')');
   /* PINNED WITH THE MEASURED REASON: on the tree before, the famous games held 75 Brilliants on these kept numbers (equal, game by game,
      to the record committed at 76d9e736); after, 84 - none of the 75 lost; added the three famous queen moves of job (109) and Adams
      20.Qc7 and 23.Qxb7 and Anand 23...Be3 (q25 pick B, as #553 B2 measured), and Boden 6.dxe5, Nezhmetdinov 21.Nxf6 and Anand 14...cxd4
      (the capture pricing). */
   const was=['opera 10.Nxb5','opera 13.Rxd7','opera 16.Qb8+','steinitz 22.Rxe7+','evergreen 20.Rxe7+','kasparov-topalov 24.Rxd4','kasparov-topalov 37.Rd7','steinitz 21.Ng5+'];
   /* RE-PINNED BR7 (rule A, Desk 191): 77, BR1's figure (claude/agents/BR1-BRILLIANT-RULE-MEASURE-2026-12-15.md, "A ... 77 (27)") reproduced
      by gates/measure-brilliant-554.js on this tree from the kept numbers. Seven leave at the Excellent line, four of them moves the games
      file explains (the shelf drops them: 50 of its 54 rows), and the reference moves all stay. */
   const goneA=['immortal 10.g4','immortal 19.e5','rubinstein 21...Qh4','adams 21.a4','boden 6.dxe5','nezhmetdinov 28.Bxf7+','petrosian-spassky 24.Rxf4'];
   /* RE-PINNED BR14 (Desk 262, option 1): 75. Two leave on the swap test, neither of them a move the games file explains (the shelf keeps its
      50 rows): Nezhmetdinov 24.f4 leaves the f1 rook and threatens as much, Petrosian-Spassky 15...e4 leaves the g4 knight the same way. */
   const goneT=['nezhmetdinov 24.f4','petrosian-spassky 15...e4'];
   L.say(Cc.rows.length===75&&was.every(w=>Cc.rows.some(x=>x.indexOf(w+' ')===0))&&goneA.concat(goneT).every(w=>!Cc.rows.some(x=>x.indexOf(w+' ')===0)),'TC-R490g the famous games: 75 Brilliants with the two trade tests (77 without them; Nezhmetdinov 24.f4 and Petrosian-Spassky 15...e4 gone, the reference moves all still there)',Cc.rows.length);
   L.say(Cc.rows.every(x=>!/CLAIM FAILS/.test(x)),'TC-R490g no famous-games Brilliant sentence fails the checker');
   L.say(BEFORE.games&&Object.values(BEFORE.games).reduce((s,x)=>s+x.brilliant.length,0)===Cc.rows.length,'TC-R490g the classics record (brilliancy-classics-measured.json) agrees with this tree\'s grade ('+Object.values(BEFORE.games||{}).reduce((s,x)=>s+x.brilliant.length,0)+')');}
  // ── h. 20.Nxg6 (his game, Chess.com Brilliant +7.87): jobs/review-missed-a-brilliant-that-chess-com-gives-2026-11-20 ─────────
  // WHY WE MISSED IT, measured on the tree before #554 B3 (chess.jsx 7c9b0ced4ccc, app engine depth 16, Nxg6 the engine's first line):
  // Best, refused by clause E ALONE - the h4 knight could be won where it stood (originPre 3, the d8 queen) and the next best is as good
  // (gapWin -1.16). The knight had safe squares, so his pick B on q25 already makes it Brilliant; this block holds it there, both with
  // the app engine's numbers and with the orchestrator's depth-23 numbers where 20.Bxg6 is first and 20.Nxg6 second (a sound sacrifice
  // that wins clearly but is not the engine's first choice still counts: lossWin is under clause A's 8.21).
  {const N=LIB.find(x=>x.id==='EX03');const e=N&&gradeEntry(N);const g=e&&e.r.gate;
   L.say(!!e&&e.r.cls.label==='Brilliant'&&g.originPre===3&&g.escape===true,'TC-R510a 20.Nxg6 is Brilliant on the app engine\'s numbers (the engine\'s first line): the h4 knight was attacked (originPre '+(g&&g.originPre)+') but had a safe square (escape '+(g&&g.escape)+') ('+(e&&e.r.cls.label)+')',pick(g));
   const e2=N&&gradeEntry(Object.assign({},N,N.asSecond));const g2=e2&&e2.r.gate;
   L.say(!!e2&&e2.r.cls.label==='Brilliant'&&g2.lossWin<8.2096,'TC-R510a and when 20.Bxg6 is the engine\'s first line (the depth-23 numbers, loss '+(g2&&g2.loss)+', lossWin '+(g2&&g2.lossWin)+'): still Brilliant ('+(e2&&e2.r.cls.label)+')',pick(g2));
   L.say(!!g&&g.ok===true&&E.brilGiveTxt(g,false)===N.give&&(!has('brilClaimCheck')||E.brilClaimCheck(e.pos,e.m,g,null).give),'TC-R510a the Brilliant sentence it is shown with, checked on the board: "'+(g?E.brilGiveTxt(g,false):'')+'"');}
  // ── i. THE Q11 RULING'S THREE NAMED CASES (#554 B3, item 69; docs/run-answers orchestrator-B15-Q11-RULING-2026-12-01) ──────────────
  // Each graded as the app grades a review ply - its game replayed, gradeHist over the game's own numbers (gates/fixtures/q11-named-
  // brilliant-cases.json: the app's engine, depth 16, Hash 64) - and held to Chess.com's grade on the Brilliant question:
  //   174331795882 35...Qxc7 (Chess.com Good): the queen takes the rook that attacked it and is taken back while a better move kept it - not Brilliant
  //   184628225358 16.exf4 (Chess.com Great): the queen left on d1 is a queen trade offered (exf4 hits the g5 queen) - not Brilliant, Great
  //   185887758904 6...Bxf2+ (Chess.com Brilliant, his own): a check is not asked the take test - Brilliant
  {const Q=require('../fixtures/q11-named-brilliant-cases.json').games;
   const gradeQ=(gid)=>{const G=Q[gid];const R=E.loadSANs(E.parsePGN(G.pgn));const i=R.plies.findIndex((p,k)=>(Math.floor(k/2)+1+(k%2?'...':'.')+p.san)===G.ply);if(i<0)return null;
     const evW=G.ev.map(x=>x[0]),ev2W=G.ev.map(x=>x[1]),bU=G.ev.map(x=>x[2]),aU=G.ev.map(x=>x[3]);const h=E.gradeHist(R,evW,bU,i);
     return E.sfGradePly(R.positions[i],R.plies[i].move,evW[i],evW[i+1],ev2W[i],bU[i],aU[i],null,undefined,false,h);};
   const a=gradeQ('174331795882'),b=gradeQ('184628225358'),c=gradeQ('185887758904');
   L.say(!!a&&!!b&&!!c,'TC-R490h PRECONDITION the three named plies replay from their games (35...Qxc7, 16.exf4, 6...Bxf2+)');
   L.say(!!a&&a.cls.label!=='Brilliant','TC-R490h 174331795882 35...Qxc7 is not Brilliant, as Chess.com grades it (Good): the queen takes its attacker and is taken back while a better move kept it ('+(a&&a.cls.label)+')',a&&pick(a.gate));
   L.say(!!b&&b.cls.label==='Great','TC-R490h 184628225358 16.exf4 is Great, as Chess.com grades it: the queen left on d1 is a queen trade offered, not a gift ('+(b&&b.cls.label)+')',b&&pick(b.gate));
   L.say(!!c&&c.cls.label==='Brilliant','TC-R490h 185887758904 6...Bxf2+ is Brilliant, as Chess.com grades it: a check is not asked the take test ('+(c&&c.cls.label)+')',c&&pick(c.gate));}
},'271-brilliant-claims-are-checked');
