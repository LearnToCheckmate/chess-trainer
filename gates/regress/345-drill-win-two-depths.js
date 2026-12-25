'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: the shorter-phone column (kunal, 375x679): its assertions read the app's engine search agreement, which the screen size does not change; it was written there and kept.
// gates/regress/345-drill-win-two-depths.js - A MISTAKES DRILL CARD NAMES A MATERIAL WIN ONLY WHEN TWO SEARCH DEPTHS AGREE ON IT.
// US-R129 / TC-R555q7a..f. (Placeholder number: the run assigns the gate's number.)
//
// WHY [#555 B2; jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04, his q7 (b), Desk B16-Q7, answered
// 9:36pm EST Wed 9 Dec 2026]. The drill card for 14.Nd4 in game 841217380733 said 'Nd4 attacks the queen on c6, which is short of
// defenders' because the review's own line was 14...Rxd4 15.Qxd4 (the exchange won), while depth 18 gives 14...Qxg2 and depth 22 14...Qa6,
// with no material won. His rule: name the win only when two depths agree; when they disagree, name the threat without the win.
// The app now searches the position after the best move once more, four plies deeper than the review (d2U, chess.jsx), and keeps on the
// card w2 = 1 (the deeper line nets the material too) or 0 (it does not); drillFxRead's `wins` needs w2 1 and its `thr` says the line wins
// at one depth only (or no second search ran), and drillVerdict, mistakeWhy and mistakeHint then say the threat (drillThreatSay).
// All in node over the shipped functions (gates/engine-extract.js), so it costs seconds:
//  TC-R555q7a 14.Nd4 with the review's line and the RECORDED depth-18 line as the second search (gates/fixtures/kunal/kunal-40-facts.json):
//             the fact sheet's card carries w2 0, and the verdict and hint name the attack on the queen with no win ('short of defenders').
//  TC-R555q7b the same card with a second search that agrees (the review's line again): w2 1 and the win IS named - the denominator that
//             the threat wording is the rule, not a lost sentence.
//  TC-R555q7c the same card with no second search (no w2, a card stored before this build): the threat, not the win.
//  TC-R555q7d over every drill card of his 40 games (the recorded depth-18 facts as the review's lines, no second search): no card whose
//             best line wins material without a mate names a win (wins the / wins material / forks / short of defenders), and at least
//             5 such cards exist (the denominator).
//  TC-R555q7e the same cards with w2 1 injected name a win on at least one of them (the wording reaches the win when the depths agree).
//  TC-R555q7f a mate is not a material win: every card whose best line mates still says mate with no second search.
// CONTROL: the chess.jsx before q7 (b) (CT_SRC) - drillFx keeps no w2 and the card says 'short of defenders' at q7a, q7c and q7d.
// CONTROL-RECORD: 6c9e247f 2026-12-10 total=9 red=5 scope=env:CT_SRC=9691cf24-chess.jsx-md5-be25cd2c5231 how=(run at 922deeab) #555 B2 q7 (b), THE TREE BEFORE (9691cf24's chess.jsx, no w2, no drillThreatSay): TC-R555q7a twice, q7b, q7c and q7d red (31 of 48 cards whose best line wins at one depth name the win; 14.Nd4 'attacks the queen on c6, which is short of defenders'); the head 9/0 (src f6991e59df14). Pairs --555-q7 CHECKED at 687969ba (3 of 3 breaks caught)
const L=require('../lib');const E=require('../engine-extract');const T=require('../explain-truth');
const fs=require('fs'),path=require('path');
console.log('345-drill-win-two-depths: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const FX=path.join(__dirname,'..','fixtures','kunal');
const GAME=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8').split(/(?=\[Event )/).find(g=>/841217380733/.test(g));
const FACTS=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-facts.json'),'utf8')).facts;
const key=(f)=>f.split(' ').slice(0,4).join(' ');
const WIN=/\b(?:wins (?:the|a|material)|forks|short of defenders|with a smaller piece|by a smaller piece)\b/;   /* RE-KEYED batch 18 PZ21: a guarded piece is won by a smaller one, and the card says that (it said 'short of defenders' of a queen with guards) */
L.run(async()=>{
  const pos=E.loadSANs(E.parsePGN(GAME)).positions;const p=pos[26];
  const best=E.uciToMove(p,'f3d4'),pm=E.findMoveBySAN(p,'Qc1');
  L.say(!!best&&!!pm&&E.toFEN(p).startsWith('2kr3r/pp3p1p/2q2p2/8/1bb5/2N1PN2/PPPQ1PPP/R3K2R w'),'TC-R555q7 PRECONDITION game 841217380733 move 14 for White reached (best 14.Nd4, played 14.Qc1)',E.toFEN(p));
  if(!best||!pm)return;
  const post=E.makeMove(p,pm),afterBest=E.makeMove(p,best);
  const REV=['f3d4','d8d4','d2d4'];   // the review's own line (the q7 question): 14...Rxd4 15.Qxd4, the exchange won
  const D18=['f3d4',...((FACTS[key(E.toFEN(afterBest))]||{}).pv||[])];const AF=(FACTS[key(E.toFEN(post))]||{}).pv||[];
  const n18=E.fxLine(p,D18).net,nRev=E.fxLine(p,REV).net;
  L.say(nRev>=1&&!(n18>=1),'TC-R555q7 PRECONDITION the two depths disagree on 14.Nd4: the review line nets '+nRev+', depth 18 ('+D18.slice(0,4).join(' ')+') nets '+n18);
  const sheet=(pre2)=>E.factSheet(p,pm,{pre:{pv:REV,cpW:80},post:{pv:AF,cpW:-475},pre2});
  const card=(D)=>({D,v:E.drillVerdict(p,best,pm,'',D)||'',h:E.mistakeHint(p,best,pm,D)||'',why:E.mistakeWhy(p,best,'Nd4','Qc1',0.8,-4.75,'w',pm,D)||''});
  const a=card(E.drillFx(sheet(D18)));
  L.say(!!a.D&&a.D.w2===0,'TC-R555q7a the card from the fact sheet with the depth-18 line as the second search carries w2 0',a.D);
  L.say(/^Nd4 attacks the queen on c6\.$/.test(a.v)&&!WIN.test(a.v+' '+a.h+' '+a.why)&&/queen on c6/.test(a.h),'TC-R555q7a 14.Nd4 names the threat without the win: verdict "'+a.v+'", hint "'+a.h+'", why "'+a.why+'"');
  const b=card(E.drillFx(sheet(REV)));
  L.say(!!b.D&&b.D.w2===1&&WIN.test(b.v)&&/queen on c6/.test(b.v),'TC-R555q7b with a second search that agrees (w2 '+(b.D&&b.D.w2)+') the win is named: "'+b.v+'"');
  const c=card(E.drillFx(sheet(null)));
  L.say(!!c.D&&c.D.w2===undefined&&a.v===c.v&&!WIN.test(c.v+' '+c.h),'TC-R555q7c with no second search (no w2) the card says the threat: "'+c.v+'"');
  // over his 40 games
  const w=T.walk(E,{});const rows=T.drillRows(E,w);let won=[],bad=[],named=0,mates=[],mateBad=[];
  for(const r of rows){const D=E.drillFx(r.a.fx);if(!D)continue;const Lb=D.bu&&D.bl&&D.bl[0]===D.bu?E.fxLine(r.pos,D.bl):null;if(!Lb)continue;
    const cc=T.drillCard(E,r);const txt=cc.why+' '+cc.verdict;
    if(Lb.mate||D.bm){mates.push(r);if(!/\bmate\b/.test(txt))mateBad.push({g:r.id,mv:r.mv,txt});continue;}
    if(!(Lb.net>=1))continue;won.push(r);if(WIN.test(txt))bad.push({g:r.id,mv:r.mv,txt});
    const D1={...D,w2:1};const why1=E.mistakeWhy(r.pos,r.a.bestMove,r.a.bestSan,r.san,r.a.evalBefore,r.a.evalAfter,r.pos.turn,r.move,D1);const v1=E.drillVerdict(r.pos,r.a.bestMove,r.move,why1,D1)||'';
    if(WIN.test(why1+' '+v1))named++;}
  L.say(won.length>=5&&bad.length===0,'TC-R555q7d over his 40 games no drill card whose best line wins material at one depth only names a win ('+bad.length+' of '+won.length+' do)',bad.slice(0,6));
  L.say(named>=1,'TC-R555q7e the same cards with the two depths agreeing (w2 1) name the win on '+named+' of '+won.length);
  L.say(mates.length>=1&&mateBad.length===0,'TC-R555q7f a mate is not a material win: every card whose best line mates says mate with no second search ('+(mates.length-mateBad.length)+' of '+mates.length+')',mateBad.slice(0,4));
});
