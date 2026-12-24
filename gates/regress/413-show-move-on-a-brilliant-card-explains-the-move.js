'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; no review runs here - the brilliant store is seeded.
// gates/regress/413-show-move-on-a-brilliant-card-explains-the-move.js - SHOW MOVE ON A BRILLIANT-MOVE CARD SAYS, IN ONE PLAIN SENTENCE AFTER
// THE MOVE, WHAT THE MOVE DOES, NOT ONLY 'squares highlighted'. TC-R557sm1..sm6.
//
// WHY [#557 BR12, batch 18 B6; jobs/show-move-on-a-brilliant-card-explains-the-move-2026-12-20]. His #556 recording of Sat 19 Dec: Show move on a
// brilliant-move card printed only 'Play Nxg4: squares highlighted.' The job: "It should say in one plain sentence what the move does, as the rest of
// the card does", closed by "a gate that Show move prints a sentence naming what the move does, from the engine facts; his look".
// WHAT IT READS: the bundle under test (CT_APP) at kunal761 (375x761, insets 51/31) and se (320x568). The brilliant store is seeded with two of his
// played cards: FT01 (Bxh7+, the Greek gift) whose sentence is the one the review's own builder writes (the shipped brilCardWhy, from the engine
// facts - what it gave up and the refutation line - in the past tense), and FT12 (Rxe4) with no stored sentence, an older card. The drill is opened
// from the Review tile's brilliant library and Show move is tapped on each card, after interaction, before the find.
//  TC-R557sm1 PRECONDITION / DENOMINATOR: the drill is open on a card, Show move is there and live, and no 'Play' line shows before the tap.
//  TC-R557sm2 Show move on the card with a sentence prints the move and that sentence, said in the present tense (the move is not played yet):
//             exactly '👁 Play ' + the shipped brilShowTxt, which reads 'Bxh7+. You give up the bishop for a pawn. If Kxh7, ...' - it names what
//             the move does (gives up the bishop for a pawn) and the line that follows; never 'squares highlighted', never 'You gave up'.
//  TC-R557sm3 the board did not move or shrink when the line appeared (the board is sacred), and the line is in the white bubble over the card, on screen, over no
//             square of the board, every character of it painted or brought into the bubble by its own scroll. [RE-KEYED batch 18 LY26, his 'Yes, as drawn' on
//             picture H, 19 Dec 2026: it read 'whole or with its more chip', in the float over the card.]
//  TC-R557sm4 the move is still shown on the board: the line's move is the card's stored answer (the squares the reveal highlights).
//  TC-R557sm5 Show move on the card with no stored sentence reads the board: 'Play Rxe4. You give up the rook on e4 for a knight.' (shipped function).
//  TC-R557sm6 zero app errors.
// NOT COVERED: a famous player's card (its name opener is dropped by the same function, unit-checked below in sm0); the puzzles screen and the
// mistakes drill, whose Show move keeps 'squares highlighted' (out of this job); his look on his phone.
// CONTROL-RECORD: d30fdc49 2026-12-22 total=18 red=6 scope=trial:6ede3f481031 how=#557 BR12 B6, THE TREE BEFORE (ce2daa92's chess.jsx: Show move prints 'Play X: squares highlighted.'): TC-R557sm2, sm4 and sm5 red at kunal761 and se; the real tree (trial bab42f313e5f) 18/0
const L=require('../lib');const E=require('../engine-extract.js');const Z=require('../drive/puzzles');
const T=require('../brilliant-fixed-tests.json').tests;
const GEOS=(process.env.CT_G413_GEOS||'kunal761,se').split(',');
const san=(p,m)=>E.toSAN(p,m,E.applyMove(p.board,m));
const mk=(id,whyOf,ts)=>{const t=T.find(x=>x.id===id);const pos=E.fromFEN(t.fen);const m=E.getLegal(pos).find(x=>E.cleanSAN(san(pos,x))===E.cleanSAN(t.san));
  const S=san(pos,m);const why=whyOf?whyOf(pos,m):undefined;
  const c={fen:t.fen,uci:E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo||''),label:'Brilliant',ts,last:null,no:20};if(why!=null)c.why=why;return {c,pos,m,S,why};};
// FT01's sentence, written by the review's own builder from the engine facts it stores (the give and the line)
// RE-KEYED batch 18 BR15 (jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23): the builder takes the review's line (engine moves, the Brilliant first) where it
// took the finished sentence of a search of its own. The line here is 17.Bxh7+ Kh8: the sentence this gate used to hand in, "If Kxh7, Qxh5+ Kg8 and you are winning.", is not a
// line of this position (the queen on c2 holds the bishop, so the king cannot take it).
const A=mk('FT01',(pos,m)=>E.brilCardWhy({gate:{gT:'b',gSq:'h7',capT:'p'},motifs:[],evalAfter:2.4},'w',['e4h7','g8h8'],{pos,move:m}),1791000000000);
const B=mk('FT12',null,1791000000100);
const WANT_A='👁 Play '+E.brilShowTxt({explain:A.why},A.pos,A.S);
const WANT_B='👁 Play '+E.brilShowTxt({},B.pos,B.S);
const msgOf=async(b)=>{const x=await Z.said(b);return x?{txt:x.t,top:x.top,bot:x.bot,vh:x.vh,sh:x.sh,ch:x.ch,chars:x.chars,reach:x.reach,over:x.over}:null;};
const showBtn=(b)=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('[aria-label="Show move"]')].find(x=>{const q=x.getBoundingClientRect();return q.width>0&&q.height>0&&getComputedStyle(x).visibility!=='hidden';});return e?{dis:e.disabled||e.getAttribute('aria-disabled')==='true'}:null;});
L.run(async()=>{
  // sm0: the shipped function's own fixtures (pure)
  const s0=E.brilShowTxt({explain:A.why},A.pos,A.S),s1=E.brilShowTxt({explain:'Tal. Tal gave up a piece and the position still read +2.0 for Tal. Hard to see, and it holds.',who:'Tal'},A.pos,A.S);
  L.say(A.why==='You gave up the bishop for a pawn. Black does best to leave it, and you win a pawn.'&&s0==='Bxh7+. You give up the bishop for a pawn. Black does best to leave it, and you win a pawn.'&&s1==='Bxh7+. Tal gives up a piece and the position still reads +2.0 for Tal. Hard to see, and it holds.',
    'TC-R557sm0 PRECONDITION the shipped brilShowTxt: the review\'s sentence "'+A.why+'" -> "'+s0+'"; a famous card -> "'+s1+'" (source '+E.SOURCE_MD5+')');
  for(const geo of GEOS){const G=geo+': ';
    const b=await L.launch({geo,name:'g413-'+geo,store:{ct_mybrilliancies:[A.c,B.c],ct_bril_reset_v1:'1',ct_pool:'3'}});let ok=true;
    try{await b.open();await b.tile('Review');await b.settle(900);await b.page.locator('[data-ct="bril-tile"]').click({timeout:4000});await b.settle(700);
      await b.page.locator('[data-ct="bril-lib-go"]').click({timeout:3000});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1200);}catch(e){ok=false;L.note(G+'open: '+String(e).slice(0,160));}
    const seen={};
    for(let k=0;k<2&&ok;k++){
      const sb=await showBtn(b);const m0=await msgOf(b);const bd0=await b.board();
      L.say(!!sb&&!sb.dis&&!(m0&&/Play /.test(m0.txt))&&!!bd0,G+'TC-R557sm1 PRECONDITION card '+(k+1)+': the drill is open, Show move is there and live, and no Play line shows yet',{sb,m0});
      try{await b.page.locator('[aria-label="Show move"]').first().click({timeout:3000});await b.settle(700);}catch(e){L.note(G+'show: '+String(e).slice(0,120));}
      const m1=await msgOf(b);const bd1=await b.board();const txt=m1?m1.txt:'';
      const which=txt.indexOf('👁 Play '+A.S)===0?'A':(txt.indexOf('👁 Play '+B.S)===0?'B':'?');seen[which]={m1,bd0,bd1};
      L.say(!!bd0&&!!bd1&&Math.abs(bd1.y-bd0.y)<0.5&&Math.abs(bd1.w-bd0.w)<0.5&&!!m1&&m1.top>=0&&m1.bot<=m1.vh+0.5&&!m1.over&&m1.chars>0&&m1.reach===m1.chars,
        G+'TC-R557sm3 card '+(k+1)+': the board did not move ('+(bd0&&Math.round(bd0.y))+','+(bd0&&Math.round(bd0.w))+' -> '+(bd1&&Math.round(bd1.y))+','+(bd1&&Math.round(bd1.w))+') and the line is in the bubble on screen ('+(m1&&Math.round(m1.top))+'..'+(m1&&Math.round(m1.bot))+(m1&&m1.over?', OVER THE BOARD':'')+', words '+(m1&&m1.sh)+' in '+(m1&&m1.ch)+', '+(m1&&m1.reach)+' of '+(m1&&m1.chars)+' characters readable)',{m1});
      if(k===0){try{const nx=b.page.locator('[data-ct="drill-next"]');await nx.first().click({timeout:3000});await b.settle(1000);}catch(e){L.note(G+'next: '+String(e).slice(0,120));}}
    }
    const a=seen.A&&seen.A.m1,bb=seen.B&&seen.B.m1;
    L.say(!!a&&a.txt===WANT_A&&!/The two squares are lit/.test(a.txt)&&/You give up the bishop for a pawn/.test(a.txt)&&!/You gave up/.test(a.txt),
      G+'TC-R557sm2 Show move on the card with a sentence says what the move does: "'+(a&&a.txt)+'"',{want:WANT_A,got:a&&a.txt});
    L.say(!!a&&a.txt.indexOf('👁 Play '+A.S+'.')===0&&A.c.uci==='e4h7',G+'TC-R557sm4 the line names the card\'s stored answer, '+A.S+' ('+A.c.uci+'), the move the reveal shows on the board');
    L.say(!!bb&&bb.txt===WANT_B&&!/The two squares are lit/.test(bb.txt)&&/You give up the rook on e4 for a knight/.test(bb.txt),
      G+'TC-R557sm5 Show move on a card with no stored sentence reads the board: "'+(bb&&bb.txt)+'"',{want:WANT_B,got:bb&&bb.txt});
    L.say(b.errs.length===0,G+'TC-R557sm6 zero app errors',b.errs.slice(0,3));await b.close();
  }
},'413-show-move-on-a-brilliant-card-explains-the-move');
