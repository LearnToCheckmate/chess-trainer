'use strict';
// gates/regress/433-after-a-move-the-white-bubble.js - IN TACTICS, PUZZLES AND THE MISTAKES DRILL, WHAT THE APP SAYS AFTER A MOVE OPENS IN THE
// WHITE BUBBLE, POINTING AT THE MOVE, AND NEVER COVERS THE BOARD, A BUTTON OR THE PREVIOUS, COUNT, NEXT ROW. TC-LY26a..p, TC-LY21g3a..d, TC-LY24e.
//
// WHY [batch 18 #557 B14; jobs/after-a-move-the-explanation-opens-in-the-white-bubble-in-tactics-puzzles-and-the-drill-2026-12-20; his 'Yes, as
// drawn' on pictures H (upright) and H2 (sideways), Sat 19 Dec 2026]: "In Tactics, Puzzles and the mistakes drill the task stays in its card.
// What the app says after a move (why it worked, or why not) opens in the same white bubble as Game review and lessons, pointing at the move,
// x to close; while open it covers the task card, never the board, the buttons or the Previous, count, Next row. Today Tactics' answer covers
// the bottom of the board, the king on g2 included. Sideways the bubble opens over the card in the right column and points left at the move's
// rank." With it, from the app audit of Wed 23 Dec 2026 (the job's auditScope_2026_12_23): (a) on a finished Tactics card the row under the
// board keeps Hint (switched off), Show answer (live, opening the answer again) and Flip (live) - it was 44 points of nothing; (b) Show answer
// clears a wrong try's line. And LY21's third gap (jobs/the-navigation-row-under-the-buttons-on-lessons-tactics-strategy-and-the-drill-2026-
// 12-19, auditGap3_2026_12_23): at 320x568 Tactics' task shows whole lines only, then a more tap that opens the full task in the white bubble.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing asserted depends on an engine's answer (the drill's wrong-move line is read by its
// first words, '✗ <move>', which the app writes before any engine reply and keeps whatever the reply adds).
// HOW IT FINDS THINGS (#432: never by a hook this change adds): the bubble is THE BOX THAT SAYS THE WORDS - the smallest painted element whose
// text holds them, then the dialog it stands in (role=dialog), else itself; its colour is its own computed background; its tail is its one
// child that sticks out of its box; every control is found by its NAME (aria-label, else its words), the board as the widest 8-column grid and
// the 64 squares as its children, the task by its WORDS and its card as the nearest box with a border and round corners round them; the move's
// square is counted off the squares (the board's own orientation).
// WHAT IT ASSERTS, per screen and size (upright: kunal761 = 375x761 with his insets, se = 320x568; sideways: 812x375 with the real insets
// 0,21,47,47 that a notched iPhone reports, and 812x375 bare; Tactics also at 820x1180, the tablet the audit's item a names, and its task at 360x640), after a WRONG move,
// after a RIGHT move, after the SOLVE, after Show move or Show answer, and with each closed:
//  TC-LY26a PRECONDITION the screen is up with its board, its task and its buttons, and the moves were taken: the words each one brings are on screen, in whatever box
//           (it asked only that the screen had been read, which is true whatever was played). On Tactics also: the wrong try is a legal move of motif 1 as the bundle
//           under test has it - the row read out of the bundle, the rules the app's own (gates/engine-extract.js) - and is not its key move.
//  TC-LY26b the words are in a WHITE bubble (rgb(245, 243, 238), a dialog) and whole: its text is the message, shown whole or scrolling inside
//           the bubble (overflow-y auto or scroll), with no line clamp; its close is 44 by 44, under its own centre, its x over no word of it.
//  TC-LY26c never the board: no point of any of the 64 squares (centre and four inner corners) hit-tests into the bubble, and the bubble's box
//           and its tail do not overlap the board's rectangle.
//  TC-LY26d never a button or the row: the bubble's box overlaps no control drawn outside the task card (the top row, the icon row, Previous,
//           the count, Next), each of them is still the element under its own centre, and the ones the screen needs are all there.
//  TC-LY26e the tail points at the move: upright its centre is in the move's file (the column of the square the move went to); sideways its
//           centre is in the move's rank row, or - where that row is above or below the bubble - at the bubble's end nearest it.
//  TC-LY26f x closes it and the task card is back: after a tap on the close (by its name) the words are gone and the task's first line is the
//           element under its own centre.
//  TC-LY26g the board does not move: its rectangle is the same fresh, with the bubble open and with it closed (within 0.5), and #root does not scroll.
//  TC-LY26h [Tactics, the audit's item a] on a finished card (after Show answer, after its close, and after a right move) the row under the
//           board is Hint (switched off), Show answer (live), Flip (live), each 44 tall where it was; Show answer opens the answer again.
//  TC-LY26i [Tactics, the audit's item b] after a wrong try and then Show answer the wrong try's line is nowhere on screen, and it is still
//           nowhere after the answer is closed.
//  TC-LY26j the task stays in its card: with the bubble open the task's words are still drawn in the card, where the fresh screen had them (or, at 320x568,
//           where a finished card's state takes the one line there is, the more tap that opens them is in the card).
//  TC-LY26k zero app errors.
//  TC-LY26l no line of the card is left cut by the bubble: upright its top edge runs through no line of text and no chip of the card; sideways
//           its foot is at or below the card's, and runs through no line of what stands under it.
//  TC-LY26m [Puzzles, the drill] after a solve, with its bubble closed, the eye (named 'Show the explanation') opens the words again.
//  TC-LY26n [the drill, upright] the row of mistake types (All, the kinds he has cards of, and since DR9 one faded chip for the rest) is not drawn behind the bubble and is back where it was when the bubble closes, with the same
//           type chosen (the lead's ruling, 23 Dec 2026: the bubble stands on the board's edge, where that row is).
//  TC-LY26o [the drill] at the end of the set the end card is up with no bubble over it, and its two buttons are under their own centres.
//  TC-LY26p [Tactics] Hint pressed with a wrong try's bubble open shows the hint: the wrong try's line is gone and the hint's words are under their own centre
//           (in the bubble itself since TS5, the same batch: gate 437 reads that bubble on all 13 motifs).
//  TC-LY21g3a [LY21's third gap] at 320x568, over ALL 13 motifs: no line of the task is cut by its box (each line box of the task's text that
//           shows any ink inside the box shows all of it), the box does not scroll and does not fade, and no part-line shows at its foot.
//  TC-LY21g3b where the task is longer than the box shows, a more tap (named 'Show the whole task') is drawn inside the box, 44 tall, and over
//           no word of the task; a tap opens the white bubble with the WHOLE task, clear of the board; its close closes it. At 375x761 the
//           task is whole on every motif and there is no more tap.
//  TC-LY21g3c the board does not move between the 13 motifs or when the task opens.
//  TC-LY21g3d the more tap's room is kept on the line it ends and on no other (his pick B on card 80, which gate 175 read on the wrong-try line until that
//           line went into the bubble): where two or more lines of the task show, each line above the last breaks where the same words break at the full
//           width of the box (laid out beside it for the comparison). RE-KEYED batch 18, B14, 24 Dec 2026: read at 375x640, where the box holds two lines and the longest tasks have
//           three. It was 360x640 until LY33's red (gate 493 TC-LY33e) gave the box there the 6 points the page had kept over a tab bar it no longer draws: every task is whole at that size
//           now, so TC-LY21g3b reads it with the sizes that show no more tap. At a size where no motif shows two lines over the tap a NOTE says so: it is not a pass.
//  TC-LY24e [LY24's short-phone part, the lead's ruling of 23 Dec 2026: 'The board is never covered' holds at the end of the drill too] the drill's end card is
//           over no square of the board, its words whole, its two buttons 44 tall and under their own centres, and Go again takes it away. Read at every size of the
//           list and at 375x667 (at 320x568 the card, 121 tall from 50, stood over rank 8 from 136 on the tree before; it is drawn compact there now).
// CT_G433_SCREENS=tactics,puzzles,drill,task,end and CT_G433_GEOS=kunal761,se,side-ins,side,tablet,w360,w375h640,w375h667 narrow a run (a subset is never the whole gate).
// CT_G433_SHOTS=<dir> also writes a picture of each state read.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=16 red=1 scope=trial:42c6bbd537cc how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/one-header-pattern-on-every-screen-take-2-2026-12-20--drill-end-card.json, break the-end-card-is-never-compact: the tree before: the end card keeps its two lines and its padding at 320x568, 121 tall from 50, and stands over 35px of rank 8 - red: TC-LY24e; the real code (bundle 7a2781b6144a) 16 of 16 in the same run
const L=require('../lib');const D=require('../drive/lesson');const Z=require('../drive/puzzles');const E=require('../engine-extract');const fs=require('fs'),path=require('path');
const INS='0,21,47,47';
const ALLG=[{k:'kunal761',geo:'kunal761'},{k:'se',geo:'se'},{k:'side-ins',geo:'w812h375',ins:INS,side:true},{k:'side',geo:'w812h375',side:true},{k:'tablet',geo:'w820h1180',only:['tactics']},{k:'w360',geo:'w360',only:['task']},{k:'w375h640',geo:'w375h640',only:['task']},{k:'w375h667',geo:'w375h667',only:['end']}];
const ONLYG=(process.env.CT_G433_GEOS||'').split(',').filter(Boolean),ONLYS=(process.env.CT_G433_SCREENS||'').split(',').filter(Boolean);
const SHOTS=process.env.CT_G433_SHOTS||'';
const {WHITE,READ,same,byName,pt,tapName,tapClose,shots,launch:LAUNCH,sqOf,until,bubble,closed}=require('../drive/bubble');const shot=shots(SHOTS);   /* the reading and the lines every bubble gets, shared with gate 437 */
/* TC-LY26a, 'the moves were taken': which of the states read has NO box that says its words (READ's m.bub is the box that says them, a bubble or not) */
const unsaid=(o)=>Object.keys(o).filter(k=>!(o[k]&&o[k].bub));
/* TC-LY26a on Tactics: IS THE WRONG TRY A MOVE AT ALL [batch 18, B14, 24 Dec 2026]. The row is read out of the bundle under test, as gate 175 reads it; the rules are the app's own. */
const TRY={from:'g2',to:'g1',san:'Kg1'};
const tryIs=()=>{try{const src=fs.readFileSync(process.env.CT_APP||path.join(__dirname,'..','..','app.js'),'utf8');const m=/\{motif:"Fork",level:"[^"]+",fen:"([^"]+)",from:"([a-h][1-8])",to:"([a-h][1-8])"/.exec(src);
    if(!m)return {ok:false,why:'the bundle has no row for motif 1 (Fork)'};const p=E.fromFEN(m[1]),sq=(r,c)=>'abcdefgh'[c]+(8-r);const mv=E.getLegal(p).find(x=>sq(x.fr,x.fc)===TRY.from&&sq(x.tr,x.tc)===TRY.to);
    if(!mv)return {ok:false,fen:m[1],why:TRY.from+' to '+TRY.to+' is NO LEGAL MOVE of it'};const san=E.toSAN(p,mv,E.applyMove(p.board,mv));const key=m[2]===TRY.from&&m[3]===TRY.to;
    return {ok:san===TRY.san&&!key,fen:m[1],san,why:key?'it is the KEY move':san!==TRY.san?'the move is called '+san:''};}catch(e){return {ok:false,why:String(e&&e.message||e).split('\n')[0].slice(0,160)};}};

// ── TACTICS: motif 1 (Fork; White K g2, N e4, R f1; the key move Nf6+). A wrong try (Kg1), Show answer, a right move, and Hint over a wrong try.
//    RE-KEYED batch 18, B14, 24 Dec 2026 [TS10, jobs/the-fork-and-pawn-fork-examples-end-in-a-win-2026-12-23]: the wrong try was Kf1. TS10 gave White a rook on f1
//    (fen 6k1/3q1p1p/8/8/4N3/8/6K1/5R2), so g2 to f1 is no move any more - the second tap picks the rook up and nothing is said - and six lines at each size read
//    'no box says them'. It is Kg1 now, the square beside it on the same rank. TC-LY26a asks first that the try IS a legal move of the card the bundle carries, and
//    that its line came (it read '!!w', which is true of any reading of the screen, so the precondition passed while no try had been made).
const TASK1='^White to play\\. One knight move hits two things at once\\.$';
const tactics=async(G)=>{const P=G.k+' tactics: ';const b=await LAUNCH(G,'g433-tac-'+G.k);let err=null,m0=null,w=null,wc=null,a=null,ac=null,a2=null,r=null,rc=null,h=null,g1=null,f6=null,d7=null;
  const rd=(says,show)=>b.page.evaluate(READ,{says,task:TASK1,gone:'^(Not Kg1|That piece cannot move there|Have another look)',show});
  try{await b.open();await D.states['tactics'](b);await b.settle(1000);m0=await rd(null);await shot(b,G.k+'-tactics-0-fresh');
    g1=await sqOf(b,'g1');f6=await sqOf(b,'f6');
    await b.move('g2','g1',500);await b.settle(300);w=await rd('Not Kg1\\.');await shot(b,G.k+'-tactics-1-wrong');
    await tapClose(b,w);wc=await rd('Not Kg1\\.');await shot(b,G.k+'-tactics-2-wrong-closed');
    await b.move('g2','g1',500);await b.settle(200);await tapName(b,'Hint');h=await rd('Not Kg1\\.','A knight check that also attacks');await shot(b,G.k+'-tactics-3-hint-over-a-wrong-try');await tapName(b,'Hint');
    await b.move('g2','g1',500);await b.settle(200);   /* the wrong try again, so Show answer is pressed with its line up (item b) */
    await tapName(b,'Show answer');await b.settle(300);a=await rd('Answer: Nf6\\+ Nf6\\+ forks');await shot(b,G.k+'-tactics-4-answer');
    await tapClose(b,a);ac=await rd('Answer: Nf6\\+ Nf6\\+ forks');await shot(b,G.k+'-tactics-5-answer-closed');
    await tapName(b,'Show answer');await b.settle(300);a2=await rd('Answer: Nf6\\+ Nf6\\+ forks');
    await tapName(b,'Next motif');await tapName(b,'Previous motif');await b.settle(400);
    await b.move('e4','f6',700);await b.settle(900);await b.move('f6','d7',700);await b.settle(400);r=await rd('Nxd7\\+, correct!');   /* TS6, the same batch: Fork plays its win out, so the explanation comes after the follow-up */
    d7=await sqOf(b,'d7');await shot(b,G.k+'-tactics-6-right');
    await tapClose(b,r);rc=await rd('Nxd7\\+, correct! Nf6\\+ forks');await shot(b,G.k+'-tactics-7-right-closed');
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const up=!!m0&&!!m0.board&&m0.n64===64&&!!m0.task&&byName(m0,/^Hint$/).length===1&&byName(m0,/^Show answer$/).length===1&&byName(m0,/^Flip$/).length===1;
  {const T=tryIs();L.say(T.ok,P+'TC-LY26a PRECONDITION the wrong try '+TRY.san+' ('+TRY.from+' to '+TRY.to+') is a legal move of motif 1 as this bundle has it, and not its key move'+(T.fen?' ('+T.fen+')':'')+(T.why?': '+T.why:''),T);}
  const miss=unsaid({'the wrong try\'s line':w,'the answer':a,'the key move\'s line':r});
  L.say(up&&!!w&&!!r&&!!a&&miss.length===0&&!err,P+'TC-LY26a PRECONDITION Tactics is up with its board ('+pt(m0&&m0.board)+'), its task and Hint, Show answer and Flip; a wrong try, Show answer and the key move were taken, and the words of each are on screen'+(miss.length?' - NOT ON SCREEN: '+miss.join(', '):'')+(err?' ('+err+')':''),m0&&{board:m0.board,task:m0.task,miss});
  if(up&&w&&r&&a){const GG=Object.assign({},G,{need:[/^Back$/,/^Menu and settings$/,/^Hint$/,/^Show answer$/,/^Flip$/,/^Previous motif$/,/^Next motif$/,/^Motif 1 of 13/],known:G.k==='tablet'?{'after the key move and its follow-up (Nf6+, Nxd7+)':'a long answer, four lines with its last one, lies over the task on an upright iPad (batch 19, the iPad finds; LY37 put the card under the top row for the shorter ones)'}:null});
    bubble(P,'after a wrong try (Kg1)',w,m0,g1,GG,/^Not Kg1\. Have another look: one knight jump checks the king and hits the queen at the same time\.$/);
    closed(P,'after a wrong try (Kg1)',wc,m0);
    L.say(!!h&&!h.bub&&!!h.show&&h.show.hit===true,P+'TC-LY26p Hint pressed with a wrong try\'s bubble open shows the hint: the wrong try\'s line is '+(h&&h.bub?'STILL THERE':'gone')+' and the hint\'s words are '+(h&&h.show?(h.show.hit?'under their own centre':'NOT under their own centre')+' at '+pt(h.show):'NOT DRAWN'),h&&{bub:h.bub&&h.bub.box,show:h.show});
    bubble(P,'after Show answer',a,m0,f6,GG,/^Answer: Nf6\+ Nf6\+ forks the king and queen\..*Attacking two things at once is a fork\.$/);
    closed(P,'after Show answer',ac,m0);
    bubble(P,'after the key move and its follow-up (Nf6+, Nxd7+)',r,m0,d7,GG,/^✓ Nxd7\+, correct! Nf6\+ forks the king and queen\..*Attacking two things at once is a fork\.$/);
    closed(P,'after the key move and its follow-up (Nf6+, Nxd7+)',rc,m0);
    /* (h) the row on a finished card */
    const row=(m)=>{const x=byName(m,/^Hint$/)[0],s=byName(m,/^Show answer$/)[0],f=byName(m,/^Flip$/)[0];const h0=byName(m0,/^Hint$/)[0],s0=byName(m0,/^Show answer$/)[0],f0=byName(m0,/^Flip$/)[0];
      return {ok:!!x&&!!s&&!!f&&x.dis&&x.op<0.9&&!s.dis&&s.op>=0.99&&!f.dis&&f.op>=0.99&&same(x,h0)&&same(s,s0)&&same(f,f0)&&Math.abs(s.h-(G.k==='tablet'?52:44))<=0.5/* LY38 (batch 18): on an iPad the row of buttons is 52 tall */,txt:[x,s,f].map((y,i)=>['Hint','Show answer','Flip'][i]+(y?(' '+(y.dis?'off':'live')+' @'+y.op+' '+y.l+','+y.t+' '+y.w+'x'+y.h):' MISSING')).join(' | ')};};
    for(const [what,m] of [['with the answer shown',a],['with the answer closed',ac],['after the key move',r],['after the key move, closed',rc]]){const q=m?row(m):{ok:false,txt:'not read'};
      L.say(q.ok,P+'TC-LY26h '+what+' the row under the board is Hint (switched off), Show answer and Flip (live), where they were: '+q.txt,m&&m.btns.filter(x=>/^(Hint|Show answer|Flip)$/.test(x.n)));}
    L.say(!!ac&&!ac.bub&&!!a2&&!!a2.bub&&WHITE.test(a2.bub.bg)&&/^Answer: Nf6\+ Nf6\+ forks/.test(a2.bub.text),P+'TC-LY26h Show answer on the finished card opens the answer again ('+(a2&&a2.bub?('"'+a2.bub.text.slice(0,40)+'" in '+a2.bub.bg):'no bubble')+'; closed before it: '+(ac&&!ac.bub)+')',a2&&a2.bub&&a2.bub.box);
    /* (i) the wrong try's line is cleared by Show answer */
    L.say(!!w&&w.gone>=1&&!!a&&a.gone===0&&!!ac&&ac.gone===0,P+'TC-LY26i a wrong try\'s line ("Not Kg1. Have another look...", on screen '+(w&&w.gone)+' time(s) after the try) is nowhere with the answer open ('+(a&&a.gone)+') and nowhere after its close ('+(ac&&ac.gone)+')',{wrong:w&&w.gone,answer:a&&a.gone,closed:ac&&ac.gone});}
  L.say(b.errs.length===0,P+'TC-LY26k zero app errors',b.errs.slice(0,3));await b.close();};

// ── PUZZLES: the first training puzzle (White: R e1; mate in 2, Re8+ Rf8 Rxf8#). A wrong move (Re7), the first right move, the solve; Show move on the next.
const TASK2='(White to move: mate in 2|Solved)$',TASK2b='to move: ';
const puzzles=async(G)=>{const P=G.k+' puzzles: ';const b=await LAUNCH(G,'g433-pz-'+G.k);let err=null,m0=null,w=null,wc=null,r=null,s=null,sc=null,s2=null,n0=null,v=null,vc=null,e7=null,e8=null,f8=null,vq=null;
  const rd=(says,task)=>b.page.evaluate(READ,{says,task:task||TASK2});
  try{await b.open();await Z.states['train'](b);await b.settle(1000);m0=await rd(null);await shot(b,G.k+'-puzzles-0-fresh');
    e7=await sqOf(b,'e7');e8=await sqOf(b,'e8');f8=await sqOf(b,'f8');
    await b.move('e1','e7',0);await until(b,'✗ Re7 ');await b.settle(500);w=await rd('✗ Re7 ');await shot(b,G.k+'-puzzles-1-wrong');
    await tapClose(b,w);wc=await rd('✗ Re7 ');await shot(b,G.k+'-puzzles-2-wrong-closed');
    await b.move('e1','e8',0);await until(b,'✓ Re8\\+: good!');await b.settle(1100);r=await rd('✓ Re8\\+: good!');await shot(b,G.k+'-puzzles-3-right');   /* Black's reply comes 450ms later */
    await b.move('e8','f8',0);await until(b,'🎉 Solved!');await b.settle(1700);s=await rd('🎉 Solved!');await shot(b,G.k+'-puzzles-4-solved');   /* past the burst (1.2s) */
    await tapClose(b,s);sc=await rd('🎉 Solved!');await shot(b,G.k+'-puzzles-5-solved-closed');
    await tapName(b,'Show the explanation');s2=await rd('🎉 Solved!');
    await tapName(b,'Next puzzle');await b.settle(700);n0=await rd(null,TASK2b);await tapName(b,'Show move');await until(b,'👁 Play ');await b.settle(400);v=await rd('👁 Play ',TASK2b);await shot(b,G.k+'-puzzles-6-show');
    const t=v&&v.bub&&/👁 Play [KQRBN]?[a-h]?[1-8]?x?([a-h][1-8])/.exec(v.bub.text);if(t)vq=await sqOf(b,t[1]);
    await tapClose(b,v);vc=await rd('👁 Play ',TASK2b);
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const up=!!m0&&!!m0.board&&m0.n64===64&&!!m0.task&&byName(m0,/^Hint$/).length===1&&byName(m0,/^Show move$/).length===1;
  const miss=unsaid({'the wrong move\'s line':w,'the first right move\'s line':r,'the solve\'s line':s,'Show move\'s line':v});
  L.say(up&&!!w&&!!r&&!!s&&!!v&&miss.length===0&&!err,P+'TC-LY26a PRECONDITION the puzzle is up with its board ('+pt(m0&&m0.board)+'), its task and Hint and Show move; a wrong move, the two right moves and Show move were taken, and the words of each are on screen'+(miss.length?' - NOT ON SCREEN: '+miss.join(', '):'')+(err?' ('+err+')':''),m0&&{board:m0.board,task:m0.task,miss});
  if(up&&w&&r&&s&&v){const need=[/^Back to Journey$/,/^Menu and settings$/,/^Hint$/,/^Show move$/,/^Reset$/,/^Flip$/,/^Previous puzzle$/,/^Next puzzle$/,/^(Puzzle )?\d+ of \d+/];   /* RE-KEYED batch 18 PZ24: this puzzle is number 15 of Novice now, it was the first */
    const GG=Object.assign({},G,{need}),G2=Object.assign({},G,{need:need.slice(0,8)});
    bubble(P,'after a wrong move (Re7)',w,m0,e7,GG,/^✗ Re7 /);closed(P,'after a wrong move (Re7)',wc,m0);
    bubble(P,'after the first right move (Re8+)',r,m0,e8,GG,/^✓ Re8\+: good! Now finish it\.$/);
    bubble(P,'after the solve (Rxf8#)',s,m0,f8,GG,/^🎉 Solved! Re8 checks, Rf8 is forced, and Rxf8 is mate\. ?Back-rank mate: A rook or queen mates a king trapped on its first rank behind its own pawns\.$/ /* RE-KEYED [batch 18 PZ23, B1]: under the solved line stands what the label means */);closed(P,'after the solve (Rxf8#)',sc,m0);
    L.say(!!sc&&!sc.bub&&!!s2&&!!s2.bub&&WHITE.test(s2.bub.bg)&&/^🎉 Solved! /.test(s2.bub.text)&&same(s2.board,m0.board),P+'TC-LY26m the eye opens the closed explanation again ('+(s2&&s2.bub?('"'+s2.bub.text.slice(0,40)+'" in '+s2.bub.bg):'no bubble')+'; closed before it: '+(sc&&!sc.bub)+')',s2&&s2.bub&&s2.bub.box);
    bubble(P,'after Show move on the next puzzle',v,n0,vq,G2,/^👁 Play \S+\. The two squares are lit\.$/ /* HM21: it ended ': squares highlighted.' */);closed(P,'after Show move on the next puzzle',vc,n0);}
  L.say(b.errs.length===0,P+'TC-LY26k zero app errors',b.errs.slice(0,3));await b.close();};

// ── THE MISTAKES DRILL: gate 351's three typed cards (material, fork, material), entered from Review as gate 123 does. A wrong move (Qb3), the solve
//    (Qb7), Show move on card 2, and the end card after the last.
const FENS=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1','4k3/8/8/8/8/8/3Q4/4K3 w - - 0 1'],UCIS=['b2b7','c2c7','d2d7'],TY=['material','fork','material'];
const WHY='The queen reaches the seventh rank and shuts the king in on its own back rank, so the rest is easy.';
const DROWS=FENS.map((f,i)=>({fen:f,uci:UCIS[i],label:'Blunder',played:'Kd1',ts:1791000000000+(3-i)*1000,last:null,why:WHY,hint:'Look at the seventh rank.',wc:{g:'Blunder',drop:25},type:TY[i],typeV:1}));
const TASK3='you played Kd1 here';
/* RE-KEYED batch 18, B14, 24 Dec 2026 [DR9, jobs/the-drills-kinds-are-44-tall-and-the-empty-ones-fold-2026-12-23, his answer A on question 272; gate 505]: THE ROW OF KINDS holds All and
   the kinds he has cards of - with this gate's three cards All, Fork and Material, in the list's order - and ONE faded chip at its end for the kinds he has none of ('7 more: none
   yet'), which is no button and is found by its words. TC-LY26n asked for ten chips, a chip a kind, which is the row as it was before DR9 (gate 437 TC-PZ13q was keyed to it on 23 Dec). */
const ROW=['All: 3 cards','Fork: 1 card','Material: 2 cards'],NONE='^\\d+ more: none yet$';
const drill=async(G)=>{const P=G.k+' drill: ';const b=await LAUNCH(G,'g433-dr-'+G.k,{ct_mymistakes:DROWS});let err=null,m0=null,w=null,wc=null,s=null,sc=null,s2=null,n0=null,v=null,vc=null,end=null,b3=null,b7=null,c7=null,f0=null,f1=null,f2=null;
  const rd=(says,show)=>b.page.evaluate(READ,{says,task:TASK3,show,gone:NONE});
  try{await b.open();await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1300);m0=await rd(null);await shot(b,G.k+'-drill-0-fresh');
    b3=await sqOf(b,'b3');b7=await sqOf(b,'b7');c7=await sqOf(b,'c7');
    await b.move('b2','b3',300);await until(b,'✗ Qb3 ');await b.settle(500);w=await rd('✗ Qb3 ');await shot(b,G.k+'-drill-1-wrong');
    await tapClose(b,w);wc=await rd('✗ Qb3 ');await shot(b,G.k+'-drill-2-wrong-closed');
    await b.move('b2','b7',300);await until(b,'🎉 The queen reaches');await b.settle(1500);s=await rd('🎉 The queen reaches');await shot(b,G.k+'-drill-3-solved');
    await tapClose(b,s);sc=await rd('🎉 The queen reaches');await shot(b,G.k+'-drill-4-solved-closed');
    await tapName(b,'Show the explanation');s2=await rd('🎉 The queen reaches');
    await tapName(b,'Next card');await b.settle(900);n0=await rd(null);await tapName(b,'Show move');await until(b,'👁 Play Qc7');await b.settle(400);v=await rd('👁 Play Qc7');await shot(b,G.k+'-drill-5-show');
    await tapClose(b,v);vc=await rd('👁 Play Qc7');
    await tapName(b,'Next card');await b.settle(900);await b.move('d2','d7',300);await until(b,'🎉 The queen reaches');await b.settle(1200);await tapName(b,'Next card');await b.settle(700);end=await rd('🎉 The queen reaches','(That\'s all 3 of your mistakes|All 3 done: you fixed 2)');   /* the compact card at 320x568 (LY24) says it in one line; the third card was shown, not found */await shot(b,G.k+'-drill-6-end');
    if(!G.side){await tapName(b,'↻ Go again');await b.settle(900);await tapName(b,'Fork: 1 card');await b.settle(900);f0=await rd(null);await b.move('c2','c3',300);await until(b,'✗ Qc3 ');await b.settle(500);f1=await rd('✗ Qc3 ');await tapClose(b,f1);f2=await rd('✗ Qc3 ');}   /* the types row with a type chosen, across one bubble */
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const up=!!m0&&!!m0.board&&m0.n64===64&&!!m0.task&&byName(m0,/^Hint$/).length===1&&byName(m0,/^Show move$/).length===1;
  const miss=unsaid({'the wrong move\'s line':w,'the solve\'s line':s,'Show move\'s line':v});
  L.say(up&&!!w&&!!s&&!!v&&miss.length===0&&!err,P+'TC-LY26a PRECONDITION the drill is up with its board ('+pt(m0&&m0.board)+'), its task and Hint and Show move; a wrong move, the solve and Show move were taken, and the words of each are on screen'+(miss.length?' - NOT ON SCREEN: '+miss.join(', '):'')+(err?' ('+err+')':''),m0&&{board:m0.board,task:m0.task,miss});
  if(up&&w&&s&&v){const need=[/^Back to Review$/,/^Menu and settings$/,/^Hint$/,/^Show move$/,/^Reset$/,/^Flip$/,/^Previous card$/,/^Next card$/,/^Card 1 of 3/];
    const GG=Object.assign({},G,{need}),GS=Object.assign({},G,{need:need.filter(re=>!/Hint|Show move/.test(String(re)))}),G2=Object.assign({},G,{need:need.slice(0,8).concat([/^Card 2 of 3/])});
    bubble(P,'after a wrong move (Qb3)',w,m0,b3,GG,/^✗ Qb3 /);closed(P,'after a wrong move (Qb3)',wc,m0);
    bubble(P,'after the solve (Qb7)',s,m0,b7,GS,new RegExp('^🎉 '+WHY.replace(/[.]/g,'\\.')+'$'));closed(P,'after the solve (Qb7)',sc,m0);
    L.say(!!sc&&!sc.bub&&!!s2&&!!s2.bub&&WHITE.test(s2.bub.bg)&&/^🎉 The queen reaches/.test(s2.bub.text)&&same(s2.board,m0.board),P+'TC-LY26m the eye opens the closed explanation again ('+(s2&&s2.bub?('"'+s2.bub.text.slice(0,40)+'" in '+s2.bub.bg):'no bubble')+'; closed before it: '+(sc&&!sc.bub)+')',s2&&s2.bub&&s2.bub.box);
    bubble(P,'after Show move on card 2',v,n0,c7,G2,/^👁 Play Qc7/);closed(P,'after Show move on card 2',vc,n0);
    if(!G.side){const ty=m=>m?m.btns.filter(x=>/: \d+ cards?$/.test(x.n)):[];const t0=ty(m0),tw=ty(w),tc=ty(wc);
      L.say(t0.map(x=>x.n).join('|')===ROW.join('|')&&m0.gone===1&&tw.length===0&&w.gone===0&&tc.length===ROW.length&&tc.every((x,i)=>same(x,t0[i]))&&wc.gone===1,P+'TC-LY26n the row of mistake types ('+t0.length+' chips fresh: '+t0.map(x=>x.n).join(', ')+'; the faded chip for the kinds with no card drawn '+m0.gone+' time) is not drawn behind the bubble ('+tw.length+' chips and '+w.gone+' faded chip with it open) and is back where it was once it closes ('+tc.length+' chips, the faded chip '+wc.gone+' time)',{fresh:t0.slice(0,3),open:tw.slice(0,3),closed:tc.slice(0,3),faded:[m0.gone,w.gone,wc.gone]});
      const on=m=>ty(m).filter(x=>x.pr==='true').map(x=>x.n).join(', ');const a0=ty(f0),a2=ty(f2);
      L.say(!!f1&&!!f1.bub&&ty(f1).length===0&&on(f0)==='Fork: 1 card'&&a2.length===a0.length&&a2.every((x,i)=>same(x,a0[i]))&&on(f2)==='Fork: 1 card',P+'TC-LY26n with a type chosen the row comes back after the x with the same chip chosen: "'+on(f0)+'" before the bubble, '+ty(f1).length+' chips with it open, "'+on(f2)+'" after ('+a2.length+' chips where they were)',{before:on(f0),after:on(f2),open:!!(f1&&f1.bub)});}
    {const go=end?byName(end,/Go again$/)[0]:null,rv=end?end.btns.filter(x=>/^‹ Review$/.test(x.n))[0]:null;
      L.say(!!end&&!end.bub&&!!end.show&&end.show.hit===true&&!!go&&go.hit&&!!rv&&rv.hit&&same(end.board,m0.board),P+'TC-LY26o at the end of the set its card is up with no bubble over it: '+(end?(end.bub?'the bubble is STILL OPEN':'no bubble')+', the words '+(end.show?(end.show.hit?'under their own centre':'COVERED'):'NOT DRAWN')+', Go again '+(go?(go.hit?'under its own centre':'COVERED'):'missing')+', Review '+(rv?(rv.hit?'under its own centre':'COVERED'):'missing'):'not read'),end&&{bub:end.bub&&end.bub.box,show:end.show,go,rv});}}
  L.say(b.errs.length===0,P+'TC-LY26k zero app errors',b.errs.slice(0,3));await b.close();};

// ── THE END OF THE DRILL (LY24's short-phone part; the lead's ruling, 23 Dec 2026): a set of one card, solved, and Next past it. Since the count row went under the buttons
//    the board starts at 136 at 320x568 and the end card, 121 tall from 50, stood over rank 8, the king on it included.
const ENDREAD=()=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const shown=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
  const own=e=>[...e.childNodes].filter(x=>x.nodeType===3).map(x=>x.data).join('').replace(/\s+/g,' ').trim();
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&shown(d)).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
  const e=[...document.querySelectorAll('div,span')].find(x=>shown(x)&&/(That's all \d+|All \d+ done|only card: )/i.test(own(x))/* DR8 (batch 18): a run of one card has words of its own */);let card=null;
  for(let x=e&&e.parentElement;x&&x!==document.body;x=x.parentElement){const cs=getComputedStyle(x);if(parseFloat(cs.borderTopWidth)>0&&parseFloat(cs.borderTopLeftRadius)>0){card=x;break;}}
  if(!e||!card||!g)return {board:R(g),words:null};const cq=card.getBoundingClientRect(),gq=g.getBoundingClientRect();
  const on=[];[...g.children].filter(c=>c.tagName==='DIV').slice(0,64).forEach((c,i)=>{const q=c.getBoundingClientRect();const pts=[[q.left+q.width/2,q.top+q.height/2],[q.left+2,q.top+2],[q.right-2,q.top+2],[q.left+2,q.bottom-2],[q.right-2,q.bottom-2]];if(pts.some(([x,y])=>{const h=document.elementFromPoint(x,y);return !!h&&card.contains(h);}))on.push('abcdefgh'[i%8]+(8-Math.floor(i/8)));});
  const rs=[...e.childNodes].filter(n=>n.nodeType===3).flatMap(n=>{const r=document.createRange();r.selectNodeContents(n);return [...r.getClientRects()];}).filter(q=>q.width>0.5);
  const btns=[...card.querySelectorAll('button')].map(x=>{const q=x.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return {n:x.getAttribute('aria-label')||(x.textContent||'').trim(),...R(x),hit:!!h&&x.contains(h),cut:x.scrollWidth>x.clientWidth+1||q.bottom>cq.bottom+0.5||q.right>cq.right+0.5};});
  const root=document.getElementById('root');
  return {board:R(g),card:R(card),words:own(e),lines:rs.length,whole:rs.length>0&&rs.every(q=>q.left>=cq.left-0.5&&q.right<=cq.right+0.5&&q.top>=cq.top-0.5&&q.bottom<=cq.bottom+0.5),on,over:r1(Math.max(0,Math.min(cq.right,gq.right)-Math.max(cq.left,gq.left))>0?Math.max(0,Math.min(cq.bottom,gq.bottom)-Math.max(cq.top,gq.top)):0),btns,root:[root.scrollHeight,root.clientHeight]};};
const endcard=async(G)=>{const P=G.k+' drill end: ';const b=await LAUNCH(G,'g433-end-'+G.k,{ct_mymistakes:[DROWS[0]]});let err=null,m0=null,r=null,again=null;
  try{await b.open();await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1300);m0=await b.page.evaluate(READ,{task:TASK3});
    await b.move('b2','b7',300);await until(b,'🎉 The queen reaches');await b.settle(1200);await tapName(b,'Next card');await b.settle(900);r=await b.page.evaluate(ENDREAD);await shot(b,G.k+'-drill-end-card');
    await tapName(b,'↻ Go again');await b.settle(700);again=await b.page.evaluate(ENDREAD);
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  L.say(!!m0&&!!m0.board&&!!r&&!!r.words&&/only card: you found it/i.test(r.words)/* RE-KEYED batch 18 DR8: it read 'you fixed 1 of 1' and this line asked for a number */&&!err,P+'TC-LY24e PRECONDITION the one card was solved and Next brought the end card: '+(r&&r.words?'"'+r.words+'"':'NOT FOUND')+(err?' ('+err+')':''),r&&{words:r.words});
  if(r&&r.words&&m0){
    L.say(r.on.length===0&&r.over===0&&same(r.board,m0.board)&&r.root[0]<=r.root[1],P+'TC-LY24e the board is never covered: the end card '+pt(r.card)+' is over '+r.over+'px of the board '+pt(r.board)+' and '+r.on.length+' of its 64 squares'+(r.on.length?' ('+r.on.join(' ')+')':'')+', and the board is where it was ('+pt(m0.board)+')',{card:r.card,board:r.board,on:r.on,over:r.over});
    L.say(r.whole&&r.btns.length===2&&r.btns.every(x=>x.h>=43.5&&x.hit&&!x.cut)&&/Go again$/.test(r.btns[0].n)&&/Review$/.test(r.btns[1].n),P+'TC-LY24e its words are whole in '+r.lines+' line(s) and its two buttons are 44 tall, whole and under their own centres: '+r.btns.map(x=>x.n+' '+x.w+'x'+x.h+(x.hit?'':' NOT HIT')+(x.cut?' CUT':'')).join(' | '),{whole:r.whole,btns:r.btns});
    L.say(!!again&&!again.words&&same(again.board,m0.board),P+'TC-LY24e Go again takes the card away and the board has not moved ('+(again&&again.words?'STILL THERE':'gone')+')',again&&{words:again.words,board:again.board});}
  L.say(b.errs.length===0,P+'TC-LY26k zero app errors',b.errs.slice(0,3));await b.close();};

// ── LY21's THIRD GAP: Tactics' task at 320x568 (and whole at 375x761), over all 13 motifs.
const TASKREAD=()=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const shown=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
  const norm=s=>(s||'').replace(/\s+/g,' ').trim();
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&shown(d)).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
  /* the task: the element whose own text starts 'White to play.' (every motif's idea does); its box: the nearest ancestor with a border and a radius */
  const idea=[...document.querySelectorAll('div')].find(e=>[...e.childNodes].some(x=>x.nodeType===3&&/^White to play\./.test(x.textContent.trim()))&&!e.closest('[role=dialog]'));
  let box=null;for(let e=idea&&idea.parentElement;e&&e!==document.body;e=e.parentElement){const cs=getComputedStyle(e);if(parseFloat(cs.borderTopWidth)>0&&parseFloat(cs.borderTopLeftRadius)>0){box=e;break;}}
  let lines=[],cut=0,part=0;const bq=box?box.getBoundingClientRect():null;
  /* the lines of the task's own words (its text alone: the empty float that keeps the more tap's room is no line) */
  const own=idea?[...idea.childNodes].filter(x=>x.nodeType===3).flatMap(n=>{const r=document.createRange();r.selectNodeContents(n);return [...r.getClientRects()];}):[];
  if(idea&&box){const cs=getComputedStyle(box);const top=bq.top+box.clientTop,bot=bq.top+box.clientTop+box.clientHeight;
    /* each line box of the task's text, clipped by every ancestor that clips up to the box: a line with ink inside the visible window must be wholly inside it */
    const seen=[];for(const q of own){if(q.width<1||q.height<1)continue;const k=Math.round(q.top);if(seen.includes(k))continue;seen.push(k);
      let vt=top,vb=bot;for(let e=idea;e&&e!==box.parentElement;e=e.parentElement){const c2=getComputedStyle(e);if(/hidden|auto|scroll|clip/.test(c2.overflowY)){const eq=e.getBoundingClientRect();vt=Math.max(vt,eq.top+e.clientTop);vb=Math.min(vb,eq.top+e.clientTop+e.clientHeight);}}
      const inkT=q.top+(q.height-parseFloat(getComputedStyle(idea).fontSize))/2,inkB=q.bottom-(q.height-parseFloat(getComputedStyle(idea).fontSize))/2;   /* the glyph band of the line box (the font's own size, centred in the line) */
      const vis=Math.min(inkB,vb)-Math.max(inkT,vt);const st=vis<=0.5?'out':(inkT>=vt-0.5&&inkB<=vb+0.5?'whole':'CUT');lines.push({t:r1(q.top),b:r1(q.bottom),st});if(st==='CUT')cut++;}
    part=lines.filter(x=>x.st==='CUT').length;}
  /* where the task's lines break (characters per line), and where the same words break at the full width of its line, with no tap to keep clear of */
  const perLine=(el)=>{const out=[];let at=null;for(const n of el.childNodes){if(n.nodeType!==3)continue;for(let i=0;i<n.data.length;i++){if(/\s/.test(n.data[i]))continue;const r=document.createRange();r.setStart(n,i);r.setEnd(n,i+1);const q=r.getClientRects()[0];if(!q||q.width<=0)continue;if(at===null||Math.abs(q.top-at)>4){out.push(0);at=q.top;}out[out.length-1]++;}}return out;};
  let brk=null;if(idea){const c2=getComputedStyle(idea),c=document.createElement('div');c.textContent=[...idea.childNodes].filter(x=>x.nodeType===3).map(x=>x.data).join('');c.style.cssText='position:absolute;visibility:hidden;left:0;top:0;padding:0;margin:0;box-sizing:content-box;width:'+(idea.getBoundingClientRect().width-parseFloat(c2.paddingLeft)-parseFloat(c2.paddingRight))+'px;font:'+c2.font+';letter-spacing:'+c2.letterSpacing+';line-height:'+c2.lineHeight+';white-space:'+c2.whiteSpace;idea.parentElement.appendChild(c);brk={own:perLine(idea),full:perLine(c)};c.remove();}
  const cs=box?getComputedStyle(box):null;const mask=cs?(cs.webkitMaskImage||cs.maskImage||'none'):'none';
  const more=[...document.querySelectorAll('button,[role=button]')].filter(e=>shown(e)&&(e.getAttribute('aria-label')||'')==='Show the whole task').map(e=>{const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
    /* the pill: the tap's painted child; a word of the task under it is a word whose range rect it overlaps */
    const pill=[...e.querySelectorAll('*')].find(x=>parseFloat(getComputedStyle(x).borderTopWidth)>0)||e;const pq=pill.getBoundingClientRect();let under=0;
    if(idea){const tn=[...idea.childNodes].filter(x=>x.nodeType===3);for(const t of tn){const s=t.textContent;const re=/\S+/g;let mm;while((mm=re.exec(s))){const rg=document.createRange();rg.setStart(t,mm.index);rg.setEnd(t,mm.index+mm[0].length);for(const wq of rg.getClientRects()){if(wq.width<1)continue;if(wq.left<pq.right-0.5&&pq.left<wq.right-0.5&&wq.top<pq.bottom-0.5&&pq.top<wq.bottom-0.5&&bq&&wq.top>=bq.top&&wq.bottom<=bq.bottom+0.5)under++;}}}}
    return {...R(e),hit:!!h&&e.contains(h),pill:R(pill),under,inBox:!!bq&&q.top>=bq.top-0.5&&q.bottom<=bq.bottom+0.5&&q.left>=bq.left-0.5&&q.right<=bq.right+0.5};});
  const dlg=[...document.querySelectorAll('[role=dialog]')].filter(shown).find(e=>(e.getAttribute('aria-label')||'')==='The task');
  let bub=null;if(dlg){const dq=dlg.getBoundingClientRect();const sc=[dlg,...dlg.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY));bub={...R(dlg),bg:getComputedStyle(dlg).backgroundColor,text:norm(dlg.textContent),sc:sc?{sh:sc.scrollHeight,ch:sc.clientHeight,oy:getComputedStyle(sc).overflowY}:null,overBoard:!!g&&dq.bottom>g.getBoundingClientRect().top+0.5&&dq.top<g.getBoundingClientRect().bottom-0.5};}
  const cnt=[...document.querySelectorAll('button')].map(e=>e.getAttribute('aria-label')||'').find(n=>/^Motif \d+ of \d+/.test(n))||'';
  return {vw:innerWidth,vh:innerHeight,board:R(g),idea:idea?norm(idea.textContent):null,box:R(box),boxSc:box?{sh:box.scrollHeight,ch:box.clientHeight,oy:cs.overflowY,mask:mask.slice(0,30)}:null,lines,cut,more,bub,cnt,brk};};
const task=async(G)=>{const P=G.k+' tactics task: ';const b=await LAUNCH(G,'g433-task-'+G.k);let err=null;const rows=[];let opened=null,shut=null,b0=null;
  try{await b.open();await D.states['tactics'](b);await b.settle(1200);
    for(let k=0;k<13;k++){const m=await b.page.evaluate(TASKREAD);rows.push(m);if(k===0){b0=m.board;await shot(b,G.k+'-task-motif-1');}
      if(k===0&&m.more.length){await b.page.mouse.click(m.more[0].l+m.more[0].w/2,m.more[0].t+m.more[0].h/2);await b.settle(500);opened=await b.page.evaluate(TASKREAD);await shot(b,G.k+'-task-open');
        await tapName(b,'Close the task');await b.settle(300);shut=await b.page.evaluate(TASKREAD);}
      await tapName(b,'Next motif');await b.settle(350);}
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const n=rows.filter(m=>m.idea&&m.box&&new RegExp('^Motif '+(rows.indexOf(m)+1)+' of 13').test(m.cnt)).length;
  L.say(rows.length===13&&n===13,P+'TC-LY21g3 PRECONDITION all 13 motifs were read, each with its task and its box ('+n+' of '+rows.length+')'+(err?' ('+err+')':''),rows.map(m=>m.cnt.slice(0,14)));
  if(rows.length===13&&n===13){
    const bad=rows.map((m,i)=>({i:i+1,cut:m.cut,oy:m.boxSc.oy,scrolls:m.boxSc.sh>m.boxSc.ch+1&&/auto|scroll/.test(m.boxSc.oy),mask:m.boxSc.mask,lines:m.lines.map(x=>x.st).join(',')})).filter(x=>x.cut>0||x.scrolls||(x.mask&&x.mask!=='none'));
    L.say(bad.length===0,P+'TC-LY21g3a no line of the task is cut by its box on any of the 13 motifs, and the box neither scrolls nor fades - '+(bad.length?bad.length+' motifs fail: '+bad.map(x=>x.i+' ['+x.lines+(x.scrolls?' scrolls':'')+(x.mask!=='none'?' fades':'')+']').join(' '):'lines per motif: '+rows.map(m=>m.lines.filter(x=>x.st==='whole').length+'/'+m.lines.length).join(' ')),bad);
    const folded=rows.filter(m=>m.lines.some(x=>x.st==='out'));const noTap=folded.filter(m=>!(m.more.length===1&&m.more[0].hit&&m.more[0].inBox&&m.more[0].h>=43.5&&m.more[0].under===0));const extra=rows.filter(m=>!m.lines.some(x=>x.st==='out')&&m.more.length>0);
    if(!G.side){
      const two=rows.map((m,i)=>({i:i+1,sh:m.lines.filter(x=>x.st==='whole').length,m})).filter(x=>x.m.more.length===1&&x.sh>=2);const early=[];
      for(const x of two)for(let k=0;k<x.sh-1;k++)if(x.m.brk.own[k]!==x.m.brk.full[k])early.push('motif '+x.i+' line '+(k+1)+': '+x.m.brk.own[k]+' characters, '+x.m.brk.full[k]+' at the full width');
      if(G.k!=='w375h640'&&two.length===0)L.note(P+'TC-LY21g3d NOT ASKED: no motif shows two lines or more over a more tap at this size (375x640 is the size that must)');
      else L.say(two.length>=1&&early.length===0,P+'TC-LY21g3d on the '+two.length+' motifs that show two lines or more over a more tap (motif '+two.map(x=>x.i).join(', ')+') every line above the last breaks where the full width breaks it: '+(early.length?early.join('; '):'none breaks early'),{early,two:two.map(x=>({i:x.i,own:x.m.brk.own,full:x.m.brk.full}))});}
    if(G.k==='se'||G.k==='w375h640'){
      L.say(folded.length>=1&&noTap.length===0&&extra.length===0,P+'TC-LY21g3b on the '+folded.length+' motifs whose task is longer than the box shows, a more tap is drawn inside the box, 44 tall, under its own centre and over no word ('+noTap.length+' fail'+(noTap.length?': motif '+noTap.map(m=>rows.indexOf(m)+1+' '+JSON.stringify(m.more)).join(' ').slice(0,300):'')+'); '+extra.length+' motifs show a more tap with nothing hidden',{folded:folded.length,noTap:noTap.length,extra:extra.length});
      const o=opened&&opened.bub;if(G.k==='se')
      L.say(!!o&&WHITE.test(o.bg)&&o.text.indexOf(rows[0].idea)>=0&&!o.overBoard&&!!o.sc&&(o.sc.sh<=o.sc.ch+1||/auto|scroll/.test(o.sc.oy))&&!!shut&&!shut.bub,P+'TC-LY21g3b a tap on it opens the white bubble with the whole task ('+(o?('"'+o.text.slice(0,60)+'" in '+o.bg+', '+o.t+'..'+o.b+', '+(o.overBoard?'OVER':'clear of')+' the board from '+(opened.board&&opened.board.t)):'no bubble')+'), and its close closes it ('+(shut&&!shut.bub)+')',o);
    }else L.say(folded.length===0&&extra.length===0,P+'TC-LY21g3b the task is whole on every motif ('+folded.length+' folded) and there is no more tap ('+extra.length+')',{folded:folded.length,extra:extra.length});
    const moved=rows.filter(m=>!same(m.board,b0)).length+((opened&&!same(opened.board,b0))?1:0);
    L.say(moved===0,P+'TC-LY21g3c the board is the same on all 13 motifs and with the task open ('+(b0&&[b0.l,b0.t,b0.w].join(','))+'; '+moved+' moved)',{b0,moved});}
  L.say(b.errs.length===0,P+'TC-LY26k zero app errors',b.errs.slice(0,3));await b.close();};

L.run(async()=>{
  for(const G of ALLG){if(ONLYG.length&&!ONLYG.includes(G.k))continue;const on=(k)=>(!ONLYS.length||ONLYS.includes(k))&&(!G.only||G.only.includes(k));
    if(on('tactics'))await tactics(G);
    if(on('task')&&!G.side)await task(G);
    if(on('puzzles'))await puzzles(G);
    if(on('drill'))await drill(G);
    if(on('end'))await endcard(G);
  }
},'433-after-a-move-the-white-bubble');
