'use strict';
// THE ENGINE BRANCH: the on-screen half launches with ct_pool '3' (the pooled path); the single-worker path and the engineFail 'pool'|'all'|'review' fallbacks are not visited. The card's lines come from that review, so the on-screen assertions depend on it; the node half reads recorded facts and does not.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: the drill cards of the kunal-40 corpus in node against its recorded engine facts (kunal-40-facts.json), and the real review's
//   14.Nd4 card on screen at kunal761, pool 3.
//   NEVER VISITS: a card from a game outside the corpus, a card stored by an older build (gate 260), a drill at 320x568.
// gates/regress/323-drill-card-keeps-the-engine-lines.js - A DRILL CARD MADE BY A REVIEW KEEPS THE ENGINE'S LINES, AND THE DRILL SAYS WHAT
// THE TRUTH JUDGE EXPECTS OF THEM. US-R129 / TC-R576a..d. (Placeholder number: the run assigns the gate's number.)
//
// WHY [#555 seat B2: jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04, part 7 in the app]. Part 7
// made the mistakes drill's why and verdict read the card's engine lines (drillFx, kept on the card as `fx`). Gate 318 TC-R570l holds the
// SENTENCES to the recorded engine facts in node, with the card built by hand from the recorded facts; nothing held THE APP to storing the
// lines on the card it makes, or the drill screen to reading them. This gate does both, through the real producer and the real consumer:
//  - a review of one of his games (183973696270, the 17.Nd4 / 18.Kd2 game of gates 318 and 319) through a stored chess.com account as the
//    WHITE player (wooden_rain) - White's slips are the ones whose card sentences change with the lines (10.Bb5, 14.Qc1, 18.Kd2, 19.Kd1,
//    25.Nf5 over the recorded facts) - so the app's own capture writes ct_mymistakes;
//  - each card then seeded alone and solved on the drill screen, and the verdict read off the screen.
//  TC-R576a DENOMINATOR the review saved cards for the player's side (at least 3).
//  TC-R576b every saved card carries its engine lines (fx: v 1, bu the card's own move, bl and al arrays) and its best line starts with
//           the card's move.
//  TC-R576c every card's stored why, judged by the truth judge (gates/explain-truth.js drillJudge: its own replay - lineNet, not the app's
//           fxLine - of the card's own stored lines) has no cause. The same judgement against the RECORDED depth-18 facts
//           (gates/fixtures/kunal/kunal-40-facts.json) is printed, not asserted: on the first run the review's line for 14.Nd4 was
//           14...Rxd4 15.Qxd4 (the exchange won) where depth 18 has 14...Qxg2 and depth 22 14...Qa6, so 'Nd4 attacks the queen on c6, which
//           is short of defenders' is true of the card's line and not of the deeper one - a depth question for Kunal, not a wording fault.
//           A card with no lines (the control) is judged on the recorded facts, so its sentences are still judged.
//  TC-R576e [#555 B2 q7 (b)] every card whose best line wins material without a mate carries fx.w2 (0 or 1): the review searched it a
//           second time, deeper, and the drill names the win only where that search agrees (gate 990 holds the wording in node).
//  TC-R576d on the drill screen, solved, each card's verdict is the one the app's drillVerdict gives for that card WITH its lines (node,
//           the same chess.jsx), and the judge finds no cause in why + the screen's verdict; and for at least one card the lines change
//           the verdict (drillVerdict without them reads differently) - the denominator that the screen reading the lines is visible.
// CONTROL: the tree before part 7 (acf514be, the parent of 08350970) - its cards carry no fx (TC-R576b red) and the judge finds causes on
// 18.Kd2's 'went from losing to completely losing' (an allowed mate unsaid; TC-R576c and d red).
// CONTROL-RECORD: bf5da4a2 2026-12-08 total=9 red=5 scope=trial:8624673e0e3b how=#555 B2 the tree before part 7 (acf514be's chess.jsx 396ace912409, CT_SRC that source): cards stored with no engine lines - TC-R576b, TC-R576c, TC-R576d on 10.Bb5 and 14.Qc1 and its denominator red [cited at bf5da4a2, the first commit carrying the gate under its number; run at 9568c97d, the head before the gate was committed; its L.say lines are identical at every commit of its history (log --follow), #555 B2 batch 16]
// CONTROL-RECORD: 922deeab 2026-12-10 total=10 red=2 scope=trial:ac1a4ec26a48 how=#555 B2 q7 (b), THE TREE BEFORE (b2913c7a's bundle, no second search): TC-R576e red (the 14.Nd4 card, whose review line f3d4 d8d4 d2d4 wins the exchange, carries no w2) and TC-R576d red on it (the drill says 'Nd4 attacks the queen on c6, which is short of defenders'); the head (trial 0f69562afb7e) 10/0 with that card's w2 0 - the deeper search disagreed
// Runs at kunal761. About 4 minutes (one fresh review at pool 3, then one launch per card, at most 4).
const L=require('../lib');const E=require('../engine-extract');const T=require('../explain-truth');const Z=require('../drive/puzzles');
const fs=require('fs'),path=require('path');
const FX=path.join(__dirname,'..','fixtures','kunal');
const GAMES=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
const PGN=GAMES.find(g=>/183973696270/.test(g));
const FACTS=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-facts.json'),'utf8')).facts;
const key=(fen)=>fen.split(' ').slice(0,4).join(' ');
const uci=(m)=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo?String(m.promo).toLowerCase():'');
const ID='cc:wooden_rain';
const ACCT={ct_ccuser:'',ct_liuser:'',ct_acctask_swept:'1',ct_accts:[ID],ct_acctgames:{[ID]:[{src:'cc',acct:'wooden_rain',pgn:PGN,white:'wooden_rain',black:'Kunal2023',wr:'loss',tc:'rapid',date:Date.now()-86400000}]},ct_pool:'3'};
const graded=(m)=>m&&!m.wc?Object.assign({},m,{wc:{g:m.label||'Mistake',drop:15,v:1}}):m;   // as gate 51: the Home re-grade keeps it
// the judge's row for a card: its position, move played, best move and engine facts before and after the move played - by default THE
// CARD'S OWN LINES (fx: bl/bm the best line and its mate from the card's position, al/am the line after the move played), so the judge
// replays exactly what the app had; with rec, the RECORDED depth-18 facts (a different search, reported beside it, not asserted: a line the
// review's search found and a deeper one did not is a depth question, not a wording one - 14.Nd4 below)
function rowOf(c,rec){try{const pos=E.fromFEN(c.fen);const best=E.uciToMove(pos,c.uci);const mv=c.played?E.findMoveBySAN(pos,c.played):null;if(!best||!mv)return null;
  const post=E.makeMove(pos,mv);let pre,af;
  if(rec){pre=FACTS[key(c.fen)]||null;af=FACTS[key(E.toFEN(post))]||null;}
  else if(c.fx&&Array.isArray(c.fx.bl)&&Array.isArray(c.fx.al)){pre={pv:c.fx.bl,mate:c.fx.bm||null};af={pv:c.fx.al,mate:c.fx.am||null};}
  if(!pre||!af)return null;
  return {pos,post,move:mv,a:{bestMove:best},eng:{raw:{pre,post:af}}};}catch(e){return null;}}
L.run(async()=>{
  L.note('source: '+E.SRC_PATH+'  md5 '+E.SOURCE_MD5);
  const b=await L.launch({geo:'kunal761',name:'g323-capture',store:ACCT});await b.open();
  let cards=[];try{await b.tile('Review');await b.settle(1200);await b.page.locator('[data-ct="game-row"]').first().click();
    await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:300000});await b.settle(1500);
    cards=await b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_mymistakes')||'[]');}catch(e){return [];}});}catch(e){L.note('capture: '+String(e).slice(0,160));}
  await b.close();
  L.note('cards the review saved: '+cards.length+'  '+JSON.stringify(cards.map(c=>({uci:c.uci,played:c.played,label:c.label,why:c.why,fx:c.fx?{bu:c.fx.bu,bl:(c.fx.bl||[]).join(' '),al:(c.fx.al||[]).join(' '),bm:c.fx.bm,am:c.fx.am}:null}))));
  L.say(cards.length>=3,'TC-R576a DENOMINATOR the review of 183973696270 as White saved '+cards.length+' card(s) to the mistakes drill (at least 3)');
  if(!cards.length)return;
  const noFx=cards.filter(c=>!(c.fx&&c.fx.v===1&&c.fx.bu===c.uci&&Array.isArray(c.fx.bl)&&Array.isArray(c.fx.al)&&c.fx.bl[0]===c.uci));
  L.say(noFx.length===0,'TC-R576b every card the review saved keeps its engine lines, best line starting with the card\'s move ('+(cards.length-noFx.length)+' of '+cards.length+')',noFx.map(c=>({played:c.played,uci:c.uci,fx:c.fx||null})));
  /* #555 B2 q7 (b) (Desk B16-Q7): a card whose best line wins material (no mate) was searched a second time, deeper, and keeps whether that
     search agrees (fx.w2 0 or 1) - the drill names the win only on 1. The real producer, through the review this gate already runs. */
  {const winners=cards.filter(c=>{try{if(!(c.fx&&Array.isArray(c.fx.bl))||c.fx.bm)return false;const Lw=E.fxLine(E.fromFEN(c.fen),c.fx.bl);return !Lw.mate&&Lw.net>=1;}catch(e){return false;}});
    const noW2=winners.filter(c=>!(c.fx.w2===0||c.fx.w2===1));
    L.say(winners.length>=1&&noW2.length===0,'TC-R576e every card whose best line wins material keeps the second, deeper search\'s verdict on it (fx.w2): '+(winners.length-noW2.length)+' of '+winners.length,winners.map(c=>({played:c.played,uci:c.uci,w2:c.fx.w2,bl:c.fx.bl.join(' ')})));}
  const rows=cards.map(c=>rowOf(c,false)||rowOf(c,true)),recs=cards.map(c=>rowOf(c,true));const judged=rows.filter(Boolean).length;
  const whyBad=[];cards.forEach((c,i)=>{const r=rows[i];if(!r)return;const k=T.drillJudge(E,r,{why:c.why||'',verdict:''});if(k.length)whyBad.push({played:c.played,why:c.why,causes:k});});
  L.say(judged>=3&&whyBad.length===0,'TC-R576c every card\'s stored why says what the card\'s own engine lines show (truth judge, '+judged+' cards with lines, '+whyBad.length+' with a cause)',whyBad);
  // the drill screen: each card alone (the drill opens on it), the card's move played, the verdict read off the screen
  const pick=cards.map((c,i)=>({c,i})).filter(x=>rows[x.i]).slice(0,4);let diff=0;const scr=[];
  for(const {c,i} of pick){const d=await L.launch({geo:'kunal761',name:'g323-drill-'+i,store:{ct_mymistakes:[graded(c)],ct_pool:'3'}});await d.open();let v=null;
    try{await d.tile('Review');await d.settle(700);await d.tapText(/find the move you missed/,{wait:1500});await d.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});
      await d.move(c.uci.slice(0,2),c.uci.slice(2,4),900);await d.settle(1400);
      v=((await Z.said(d))||{}).t||null;   /* RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H, 19 Dec 2026]: the verdict is the white bubble's words, its bold first sentence and the text under it */}catch(e){v='<DRILL NOT REACHED: '+String(e).slice(0,80)+'>';}
    await d.close();
    const pos=E.fromFEN(c.fen),best=E.uciToMove(pos,c.uci),pm=c.played?E.findMoveBySAN(pos,c.played):null;
    let want='',bare='';try{want=E.drillVerdict(pos,best,pm,c.why,c.fx||null)||'';bare=E.drillVerdict(pos,best,pm,c.why,null)||'';}catch(e){want='THREW '+e.message;}
    if(want!==bare)diff++;
    const shown=String(v||'').replace(/^(?:🎉|✗)\s*/u,'');const k=T.drillJudge(E,rows[i],{why:c.why||'',verdict:shown});
    const kr=recs[i]?T.drillJudge(E,recs[i],{why:c.why||'',verdict:shown}):null;if(kr&&kr.length)L.note('NOT ASSERTED: against the RECORDED depth-18 facts '+c.played+' (best '+c.uci+') reads '+kr.join(',')+' - the card\'s best line is '+(c.fx&&c.fx.bl||[]).join(' ')+', the recorded one '+((FACTS[key(c.fen)]||{}).pv||[]).slice(0,6).join(' '));
    scr.push({played:c.played,best:c.uci,screen:v,want,bare:want===bare?'=':bare,causes:k});
    L.say(!!v&&shown.indexOf(want)>=0&&k.length===0,'TC-R576d '+c.played+' (best '+c.uci+'): the solved drill shows the verdict drillVerdict gives with the card\'s lines, and the judge finds no cause: "'+String(v).slice(0,160)+'"',{want,causes:k});}
  L.say(diff>=1,'TC-R576d DENOMINATOR the card\'s lines change the verdict on at least one solved card ('+diff+' of '+pick.length+')',scr.map(x=>({played:x.played,want:x.want,bare:x.bare})));
});
