'use strict';
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path. The assertions read SIGNS the
// screen prints and pin them to facts about the two games, not to another readout; they do not depend on which engine produced the numbers.
// gates/regress/414-scores-from-whites-side-whichever-way-the-board-faces.js - EVERY SCORE IS WRITTEN FROM WHITE'S SIDE, WHICHEVER WAY THE
// BOARD FACES: a mate for Black reads -M, a White edge reads plus, and flipping the board changes no number. TC-RV47-a..f.
//
// WHY [batch 18 RV47; jobs/scores-always-written-from-whites-side-whichever-way-the-board-faces-2026-12-21; Desk 243 B, 21 Dec 2026, after his
// screenshot of his game as Black showing M6 and M1: "where it says mate in six, shouldn't it be negative because it's mate in six for Black,
// even though I'm Black?"]. This REPLACES question 136's rule (#555 B2: every Review score counted from the side at the bottom, gate 331 until
// now) for the numbers: the line cards, the bubble, the eval bar's number and the graph. The bar's COLOURS still follow the board.
// WHAT IT READS, at kunal761 (375x761, insets 51/31) and sideways 761x375, each game on its own launch, once with White at the bottom and once
// after Flip board (so Black is at the bottom):
//  - the Opera Game at 9...b5 (ply 18; White is clearly better - the fact the signs are pinned to): the three card scores, the eval bar's number,
//    the card bubble's score, the graph's current mark against its middle line and which fill is drawn from the bottom;
//  - a short game Black wins, 1.f3 e5 2.Nc3 Nc6 3.g4 and Black mates in one with ...Qh4# (ply 5: Black to be mated nowhere, the mate is Black's - the
//    fact the minus is pinned to): the cards, the bar's number and the bubble must read -M1 whichever way the board faces.
//  TC-RV47-a DENOMINATOR for each position and orientation all of: three card scores, a bar number, a bubble score and (kunal761) a graph mark
//            off the middle line were read (its own L.say, so (b) to (e) cannot pass over nothing);
//  TC-RV47-b White's edge reads PLUS in every place, flipped as well as not: every card and the bar's number are above zero, the bubble too;
//  TC-RV47-c Black's mate reads -M1 in every place, flipped as well as not: cards that print a mate label print -M, the first card does, so does
//            the bar's number and the bubble; no readout prints a bare M for Black's mate;
//  TC-RV47-d flipping the board changes no number: the cards, the bar's number and the bubble read the same text before and after, in both games;
//  TC-RV47-e the graph is drawn from White's side whichever way the board faces: at the White-edge position the mark is above the middle line and
//            White's light fill is the one drawn from the bottom, flipped as well as not (kunal761; sideways draws no graph under its cards);
//  TC-RV47-f the bar's COLOURS follow the board: its light fill is anchored at the bottom (left when the bar is horizontal) with White at the
//            bottom, and at the top (right) once flipped, and the light fill is the larger share at the White-edge position either way; zero errors.
//
// THE RED OF 23 DEC 2026, AND WHY THE LINES BELOW EXIST. The orchestrator's recheck met it on one card: in the mistakes drill, on his game k050 (he is
// Black, White is winning), the bar read -6.4 -> -9.9. The drill's bar still counted from the side to move on the card (#547 item (111)), and this gate
// read Review only: a place the test does not read is how it got through. So every place of chess.jsx that writes a score was read once more
// (24 Dec 2026, tree c3d44714), and each is listed here with what it writes and the line that holds it:
//   PLACE (hook)                                            WHAT IT WRITES                                              HELD BY
//   Review, the bar's number (eval-bar-num)                 White's: +3.0, -M6, 1-0; 'White is winning' on a built-in review  -a -b -c -d
//   Review, the three line cards (rev-line-score)           White's (also in each card's accessible name)               -a -b -c -d
//   Review, an open card's bubble (rev-line-bubble-score,   White's                                                     -a -b -c -d
//     rev-side-bubble-score)
//   Review, the graph (eval-graph, rev-why-graph-plot, the  no number: White's edge is drawn upward, light from the bottom   -e
//     bar's small graph, Play's sideways graph)
//   Review, the bar's fill (eval-bar-v, eval-bar-h)         light is White's share, on White's side of the board        -f
//   the drills' bar (drill-eval: -before, -after, -num,     WAS THE MOVER'S; White's now. Its light part is White's     -g -h -i -j -k -l,
//     -fill, -was, and its accessible name)                 share on White's end of the bar; its name says whose side   gate 185 card Y, gate 72 D6
//   a Brilliant card's sentence ('the position still        NO NUMBER since batch 18 BR15: a stored '+9.0 for you' leaves    -m, gates 535 and 541
//     read -3.1'), and Show move's words                    the card as its list is read (it was said as '-9.0' by RV74)
//   the Brilliant drill's play-on line ('Black answers      WAS THE REPLYING SIDE'S ('+2.3 for Black'); White's now     -g -n
//     Kxh7, and the engine rates the position -8.1.')
//   Review, the engine line's number (rev-engline)          White's                                                     -o
//   Review on a computer or iPad, the move list's column    White's: +1.3, mate, -mate                                  -p
//     (rev-list-eval), the three line cards over it and
//     the bar's number (the comparison strip, rev-cmp, is gone: RV42 and LY40 gave its place to the cards)
//   a coach game, the engine's view (coach-engine-txt)      White's: 'Engine: -1.3. Best move: Nf6.'                    -q
//   a game from a photo, the best three (scan-best)         White's: +0.4, -M2, and # or -# from the app's own search   -q
//   the developer's rule readout (loss, sac, evAfter,       the MOVER's, as the Brilliant rule's own fields are; behind  not a score for the player
//     evBefore under Review, developer switch on)           the developer switch only
//   words that name a side ('White is better by about a pawn', 'Black has a forced mate'), a loss said as a size ('about 1.3 pawns', '1.1 pawns
//   worse') and results (1-0) carry no sign and are not held here. Puzzles, lessons, Tactics, Strategy and online play write no score.
// THE DRILLS (kunal761 and sideways 761x375; two cards with BLACK to move, so each opens with Black at the bottom):
//   K  the mistakes drill, the shape of his game k050: White a queen up (Qd1 and three pawns against three pawns), he plays ...h6.
//   B  the Brilliant drill: Black a queen up (Qb7 against a bare king), he plays ...Qb2; its stored sentence is an older card's '+9.0 for you'.
//  TC-RV47-g (node, the shipped functions through gates/engine-extract.js) the bar's label and fill value take a reading from White's side as it
//            is (+640 reads +6.4, a mate in six for Black -M6, the mate on the board # for White and -# for Black), and the play-on line writes
//            White's number ('-2.3.' when he is White and 2.3 down; '+2.3 for White.' when he is Black and 2.3 down);
//  TC-RV47-h DENOMINATOR for each drill and size: no bar before his move, Black at the bottom; after his move two values and a light part; after
//            Flip (White at the bottom) again; and flipped back (its own L.say, so (i) to (m) cannot pass over nothing);
//  TC-RV47-i the numbers are White's: card K reads PLUS before and after (5 or more), card B MINUS (-5 or under), whichever way the board faces;
//  TC-RV47-j Flip changes no number;
//  TC-RV47-k the light part is White's share and follows the board: on the right with Black at the bottom, on the left after Flip, over half on
//            card K and under half on card B both ways;
//  TC-RV47-l the bar's accessible name says whose side the numbers are counted from ('Evaluation from White's side: ... before your move, ...
//            after it'), never 'for you';
//  TC-RV47-m card B's sentence carries no number to disagree with its bar: the stored '+9.0 for you' is gone, the bar reads minus
//            (RE-KEYED batch 18 BR15, jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23: it held the sentence to '-9.0');
//  TC-RV47-n the play-on line on the screen: Edward Lasker v Thomas, 11.Qxh7+ Kxh7 and he castles (12.O-O) instead of the double check - White
//            is a queen down for a pawn, so the engine's number in '... Black answers X, and the engine rates the position N.' is MINUS and no
//            side is named after it (kunal761);
//  TC-RV47-o the engine line's own number (the row the why chip's bubble holds on an upright phone), in the two games of (a): plus at White's edge,
//            -M at Black's mate, the same flipped. Where a size draws no engine line row the line is not run there, and says so in a note;
//  TC-RV47-p on a computer (1440x900), the Opera Game at ply 18: the move list's column, the three best moves' scores and the bar's number, where they stand since LY40's one right
//            column. (The line read the comparison strip under the explanation until then, and was red three times on 1f646492, 24 Dec 2026, because that strip is no longer drawn: the
//            test's own fault, the scores on the screen were right.) From 9...b5 to the mate White is
//            better after every move, Black's as well as his own, so every score of the column reads plus and the last two 'mate' (a count from
//            the mover's side, or from the side at the bottom, would read minus on Black's rows or after Flip); Flip changes no number;
//  TC-RV47-q a kept coach game from a photo, White a queen up and Black, his side, to move with Black at the bottom (kunal761): each of the best
//            three under the board and the engine's view ('Engine: N. Best move: ...') read plus; Flip changes no number of the three.
// CONTROL-RECORD: b5e38902 2026-12-22 total=16 red=7 scope=trial:0f8073709d91 how=THE TREE BEFORE (the old flip restored: povTxt, _revPov and EvalGraph pov back, chess.jsx with 002a27b8's change reversed): flipped, the cards read -3.0 -1.3 -0.4, the bar and bubble -3.0, the short game's mate reads M1 and the graph mark moved 16.97 -> 34.53 with the dark fill at the bottom: TC-RV47-b, -c, -d, -e red at kunal761 and -b, -c, -d at sideways. The fix (trial 850144f560e0) 16/0
// CONTROL-RECORD: 9e6725a6 2026-12-24 total=30 red=15 scope=env:CT_G414_ONLY=drill,playon,trial:f9d1fe952562 how=THE TREE BEFORE the second mend (c3d44714's chess.jsx: the drills' bar counted from the mover and the play-on line for the replying side), the drills and the play-on line only: TC-RV47-i, -k and -l red in both drills at kunal761 and sideways (the mistakes card, White a queen up, read -6.0 -> -5.8 with the light part on the left whichever way the board faced and the name 'Evaluation for you'), TC-RV47-m red in the Brilliant drill at both sizes (the sentence -9.0 beside a bar reading +9.9) and TC-RV47-n red ('+4.7 for Black' where White is a queen down); -h, -j and -f green. The mend (trial 46f3fbe4cefe, 67138eb3) 30/0. TC-RV47-g is node only: 0 of 2 on that source (CT_SRC, 'no such function in this source'), 2/0 on the mend. TC-RV47-o, -p and -q were never wrong in the app; their controls are the three breaks of gates/pairs/jobs/scores-always-written-from-whites-side-whichever-way-the-board-faces-2026-12-21*.json
// NOT RUN IN A BROWSER SINCE: TC-RV47-p's three lines, put right on 24 Dec 2026 to read the best moves' cards and the bar. The rest of the gate was green on 1f646492 (54).
const L=require('../lib');const R=require('../drive/review');const E=require('../engine-extract.js');const K=require('../drive/kept');const P=require('../drive/play');
// CT_G414_ONLY=<blocks> narrows a run to some of: node, review, drill, playon, wide, play (a narrowed run is never the whole gate, and says so in its first line)
const ONLY=(process.env.CT_G414_ONLY||'').split(',').filter(Boolean);const on=(k)=>!ONLY.length||ONLY.indexOf(k)>=0;
// ── THE DRILLS (TC-RV47-g..m). Two cards with BLACK to move, so the board opens with Black at the bottom and a count from the mover's side has the other sign:
//    K, the mistakes drill, the shape of his game k050: White a queen up (Qd1 and three pawns against three pawns). Whatever Black plays White is winning:
//       plus before the move and plus after it.
//    B, the Brilliant drill: Black a queen up (Qb7 against a bare king): minus before and after. Its stored sentence is an older card's, '+9.0 for you',
//       which the app said as the bar has it since RV74 ('-9.0') and, since batch 18 BR15, does not say at all: the number leaves the card as its list is read.
const CARD_K={fen:'6k1/5ppp/8/8/8/8/5PPP/3Q2K1 b - - 0 1',uci:'h7h6',label:'Blunder',played:'Kh8',ts:1791000000000,last:null,why:'The pawn makes room for the king.',hint:'look at the king',wc:{g:'Blunder',drop:25}};
const CARD_K2={fen:'4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1',uci:'b2b7',label:'Blunder',played:'Kd1',ts:1791000001000,last:null,why:'the queen cuts the king off',hint:'look up the file',wc:{g:'Blunder',drop:25}};
const CARD_B={fen:'4k3/1q6/8/8/8/8/8/4K3 b - - 0 1',uci:'b7b2',label:'Brilliant',ts:1791000000000,last:null,why:'You gave up the rook for a knight and the position still read +9.0 for you. Hard to see, and it holds.'};
const CARD_B2={fen:'4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1',uci:'c2c7',label:'Brilliant',ts:1791000001000,last:null,why:'White card.'};
const DRILLS=[{k:'mistakes',card:CARD_K,from:'h7',to:'h6',sign:1,enter:/find the move you missed/,store:{ct_mymistakes:[CARD_K,CARD_K2],ct_pool:'3'},fact:'White a queen up, Black to move (his game k050\'s shape)'},
              {k:'brilliant',card:CARD_B,from:'b7',to:'b2',sign:-1,enter:/can you spot them again\?/,store:{ct_mybrilliancies:[CARD_B,CARD_B2],ct_bril_reset_v1:'1',ct_bril_lib:'0',ct_pool:'3'},fact:'Black a queen up, Black to move'}];
// the drill bar as it is painted: its two values, its name, where its light part is anchored and how much of the bar it takes, where the tick stands
const barRead=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="drill-eval"]');if(!e)return null;const q=(k)=>e.querySelector('[data-ct="'+k+'"]');
  const f=q('drill-eval-fill'),n=q('drill-eval-num'),bf=q('drill-eval-before'),af=q('drill-eval-after'),w=q('drill-eval-was');const c=e.getBoundingClientRect(),fr=f?f.getBoundingClientRect():null,wr=w?w.getBoundingClientRect():null;
  const near=(a,d)=>Math.abs(a-d)<1.5;const R=(x)=>Math.round(x*1000)/1000;
  return {num:n?(n.innerText||'').replace(/\s+/g,' ').trim():null,before:bf?(bf.innerText||'').trim():null,after:af?(af.innerText||'').trim():null,label:e.getAttribute('aria-label')||'',w:R(c.width),h:R(c.height),
    anchor:fr?(near(fr.left,c.left)&&!near(fr.right,c.right)?'left':(near(fr.right,c.right)&&!near(fr.left,c.left)?'right':'?')):null,share:fr&&c.width>0?R(fr.width/c.width):null,
    was:wr&&c.width>0?R(((wr.left+wr.right)/2-c.left)/c.width):null,on:c.width>0&&c.height>0&&c.left>=-0.5&&c.right<=innerWidth+0.5};});
// read until the two values parse and three reads in a row agree (the fill glides for 0.35 s and the after value is searched after the before one)
async function barSettled(b){let last=null,same=0,r=null;const t0=Date.now();while(Date.now()-t0<25000){r=await barRead(b);const k=r?JSON.stringify([r.before,r.after,r.anchor,r.share,r.was]):'';
    if(r&&NUM(r.before)!=null&&NUM(r.after)!=null&&k===last){if(++same>=2)return r;}else same=0;last=k;await b.page.waitForTimeout(450);}return r;}
const drillWords=(b)=>b.page.evaluate(()=>{const t=(document.body.innerText||'').replace(/\s+/g,' ');return {gave:/You gave up the rook for a knight\./.test(t),old:/still reads? [+\-\u2212]?\d|Hard to see|\b9\.0\b/.test(t),kept:(()=>{try{return (JSON.parse(localStorage.getItem('ct_mybrilliancies')||'[]')[0]||{}).why||'';}catch(e){return '';}})()};});
const drillSaid=(b)=>b.page.evaluate(()=>{const top=document.querySelector('[data-ct="pz-top"]');const bub=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&/still read/.test(e.textContent||''));
  const t=((bub||top||document.body).textContent||'').replace(/\s+/g,' ');const m=/the position still reads? ([+\-\u2212]?\d+\.\d)( for you)?/.exec(t);return m?{n:m[1].replace('\u2212','-'),you:!!m[2],where:bub?'bubble':(top?'card':'page')}:null;});
const FOOL=`[Event "Live Chess"]
[Site "Chess.com"]
[Date "2026.12.21"]
[White "Alpha"]
[Black "Beta"]
[Result "0-1"]

1. f3 e5 2. Nc3 Nc6 3. g4 Qh4# 0-1`;
const read=(b)=>b.page.evaluate(()=>{
  const sc=[...document.querySelectorAll('[data-ct="rev-line-card"] [data-ct="rev-line-score"]')].map(e=>(e.innerText||'').trim());
  const bar=document.querySelector('[data-ct="eval-bar-num"]');
  const box=document.querySelector('[data-ct="eval-bar-v"],[data-ct="eval-bar-h"]');
  let anchor=null,share=null;if(box&&box.firstElementChild){const c=box.getBoundingClientRect(),f=box.firstElementChild.getBoundingClientRect();
    if(box.getAttribute('data-ct')==='eval-bar-v'){anchor=Math.abs(f.bottom-c.bottom)<2?'bottom':(Math.abs(f.top-c.top)<2?'top':'?');share=f.height/c.height;}
    else{anchor=Math.abs(f.left-c.left)<2?'left':(Math.abs(f.right-c.right)<2?'right':'?');share=f.width/c.width;}}
  const bub=[...document.querySelectorAll('[data-ct="rev-line-bubble-score"],[data-ct="rev-side-bubble-score"]')].map(e=>(e.innerText||'').trim()).filter(Boolean);
  const svg=[...document.querySelectorAll('[data-ct="eval-graph"] svg, [data-ct="rev-why-graph-plot"] svg')].find(s=>s.getBoundingClientRect().height>4);
  let gr=null;if(svg){const H=+svg.getAttribute('height');const cur=[...svg.querySelectorAll('circle')].find(c=>c.getAttribute('fill')==='#ffd84d');
    const path=svg.querySelector('path[data-ct^="eval-graph-"]');gr={H,cy:cur?+cur.getAttribute('cy'):null,bottomFill:path?path.getAttribute('data-ct'):null};}
  return {sc,bar:bar?(bar.innerText||'').trim():null,bub:bub[0]||null,anchor,share,gr};});
const NUM=(t)=>{if(t==null)return null;const m=String(t).match(/^([+-]?)(\d+(?:\.\d+)?)$/);if(m)return (m[1]==='-'?-1:1)*parseFloat(m[2]);const k=String(t).match(/^(-?)M(\d+)$/);if(k)return (k[1]?-1:1)*(100+ +k[2]);const h=String(t).match(/^(-?)#$/);if(h)return (h[1]?-1:1)*100;return null;};
// the move list's column writes a mate as a word: 'mate' for White, '-mate' for Black
const LNUM=(t)=>{const x=String(t==null?'':t).trim();return x==='mate'?100:x==='-mate'?-100:NUM(x);};
// the engine line's own number, the first thing in its row (on an upright phone the row is in the bubble that the why chip opens)
async function engNum(b,ms){let t=null;const t0=Date.now();while(Date.now()-t0<(ms||20000)){t=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="rev-engline"]')].find(x=>x.getBoundingClientRect().width>0);const n=e&&e.querySelector('b');return n?(n.innerText||'').trim():null;});if(NUM(t)!=null)break;await b.page.waitForTimeout(400);}return t;}
// a computer's Review: every row of the move list (its place in the game, its column, whether it is the move he is on), the three best moves over the list and the bar's number
const wideRead=(b)=>b.page.evaluate(()=>{const on=(e)=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0;};
  const rows=[...document.querySelectorAll('[data-ct="rev-list-row"]')].map(el=>({ply:+el.getAttribute('data-ply'),ev:((el.querySelector('[data-ct="rev-list-eval"]')||{}).textContent||'').trim(),cur:el.getAttribute('data-cur')==='1'}));
  const cards=[...document.querySelectorAll('[data-ct="rev-line-card"]')].filter(on).map(e=>({san:((e.querySelector('[data-ct="rev-line-first"]')||{}).innerText||'').trim(),ev:((e.querySelector('[data-ct="rev-line-score"]')||{}).innerText||'').trim()}));
  const bar=[...document.querySelectorAll('[data-ct="eval-bar-num"]')].find(on);return {rows,at:rows.filter(x=>x.cur).map(x=>x.ply),cards,bar:bar?(bar.innerText||'').trim():null};});
// the three best moves are asked of the engine at the move he is on: read until all three have a score and two reads in a row agree
async function wideSettled(b){let r=null,last='',same=0;const t0=Date.now();while(Date.now()-t0<25000){r=await wideRead(b);const k=JSON.stringify([r.cards,r.bar]);if(r.cards.length===3&&r.cards.every(x=>NUM(x.ev)!=null)&&NUM(r.bar)!=null&&k===last){if(++same>=1)return r;}else same=0;last=k;await b.page.waitForTimeout(400);}return r;}
// the best three of a game from a photo, and the coach game's engine card (found by its words)
const bestRead=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="scan-best"]');if(!e)return null;const r=e.getBoundingClientRect();
  return {wait:e.getAttribute('data-wait'),src:e.getAttribute('data-src'),on:r.width>0&&r.height>0,ev:[...e.querySelectorAll('[data-ct="scan-best-ev"]')].map(x=>(x.innerText||'').trim()),san:[...e.querySelectorAll('[data-ct="scan-best-move"]')].map(x=>x.getAttribute('data-san')||'')};});
async function bestSettled(b){let r=null,last='',same=0;const t0=Date.now();while(Date.now()-t0<25000){r=await bestRead(b);const k=r?JSON.stringify(r.ev):'';if(r&&r.wait==='0'&&r.ev.length===3&&r.ev.every(x=>NUM(x)!=null)&&k===last){if(++same>=2)return r;}else same=0;last=k;await b.page.waitForTimeout(400);}return r;}
const engCard=(b)=>b.page.evaluate(()=>{const re=/^Engine: /;const vis=(e)=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1;};
  const c=[...document.querySelectorAll('body *')].filter(e=>!['SCRIPT','STYLE'].includes(e.tagName)&&vis(e)&&re.test((e.innerText||'').trim())&&![...e.children].some(x=>vis(x)&&re.test((x.innerText||'').trim())));return c.length?(c[0].innerText||'').replace(/\s+/g,' ').trim():null;});
async function flipBoard(b){if(await b.page.locator('[data-ct="rev-flip"]').first().isVisible().catch(()=>false)){await b.tapCt('rev-flip',400);}else{await b.tapCt('rev-more',400);await b.tapText(/^Flip board$/);}await b.settle(700);
  if(await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-more-sheet"],[data-ct="sheet-x"]')))await b.page.keyboard.press('Escape').catch(()=>{});await b.settle(300);}
async function snap(b,G){const t0=Date.now();let r=null;
  while(Date.now()-t0<25000){r=await read(b);if(r.sc.length===3&&r.sc.every(s=>NUM(s)!=null)&&r.bar&&(!G||(r.gr&&r.gr.cy!=null)))break;await b.page.waitForTimeout(250);}
  // the card bubble: tap the first card (the bubble opens at the move / in the side slot) and read its score
  try{const c=b.page.locator('[data-ct="rev-line-card"]').first();await c.waitFor({state:'visible',timeout:8000});if(await b.page.locator('[data-ct="rev-side-bubble-close"]').first().isVisible().catch(()=>false)){await b.tapCt('rev-side-bubble-close',400);}   /* sideways, the sentence's bubble can sit over the cards at this ply (measured: elementFromPoint at card 1's centre is rev-side-bubble-txt), so its x is tapped first */
    await c.scrollIntoViewIfNeeded().catch(()=>{});const bx=await c.boundingBox();await b.page.mouse.click(bx.x+bx.width/2,bx.y+bx.height/2);await b.settle(800);let r2=await read(b);for(let i=0;i<8&&!r2.bub;i++){await b.page.waitForTimeout(400);r2=await read(b);}r.bub=r2.bub;
    if(await b.page.locator('[data-ct="rev-line-close"]').first().isVisible().catch(()=>false)){await b.tapCt('rev-line-close',500);}}catch(e){r.bubErr=String(e).slice(0,80);}
  return r;}
L.run(async()=>{
  if(ONLY.length)L.note('*** NARROWED by CT_G414_ONLY='+ONLY.join(',')+' - NOT the whole gate ***');
  // ── NODE: the shipped functions the drill writes with (gates/engine-extract.js reads them out of chess.jsx) ──
  if(on('node')){const lb=E.drillBarLbl,vl=E.drillBarVal,po=E.playOnRateTxt;const has=typeof lb==='function'&&typeof vl==='function'&&typeof po==='function';
    const got=has?[{cp:640},{cp:988},{cp:-310},{cp:0},{mate:-6},{mate:3},{mate:0.5},{mate:-0.5},null].map(lb):null;
    L.say(has&&got.join(' ')==='+6.4 +9.9 -3.1 0.0 -M6 M3 # -# \u2026'&&vl({cp:640})===6.4&&vl({cp:-310})===-3.1&&vl({mate:-6})===-10&&vl({mate:2})===10&&vl(null)===null,
      'node: TC-RV47-g the drill bar\'s label and the value its fill is drawn from take a reading from White\'s side as it is, whoever is to move on the card: +640 and +988 (his game k050) read '+(got?got.slice(0,2).join(' and '):'(no such function in this source)')+', a mate in six for Black '+(got?got[4]:'-')+', the mate on the board '+(got?got[6]+' for White and '+got[7]+' for Black':'-')+' (source '+E.SOURCE_MD5+')',got);
    const p1=has?po('Black','Qxg2',-230,'w'):null,p2=has?po('White','Rxe5',-230,'b'):null,p3=has?po('Black','Kg8',300,'w'):null;
    L.say(has&&p1==='Black answers Qxg2, and the engine rates the position -2.3.'&&p2==='White answers Rxe5, and the engine rates the position +2.3 for White.'&&p3==='Black answers Kg8, and the engine rates the position +3.0.',
      'node: TC-RV47-g the Brilliant drill\'s play-on line writes the score from White\'s side: he is White and 2.3 down "'+p1+'"; he is Black and 2.3 down "'+p2+'"; he is White and still 3.0 up "'+p3+'"',[p1,p2,p3]);}
  if(on('review'))for(const geo of ['kunal761','w761h375']){const T=(geo==='kunal761'?'kunal761: ':'sideways: ');const G=geo==='kunal761';
    const out={};
    for(const game of ['opera','fool']){
      const b=await L.launch({geo,name:'g414-'+game+'-'+geo,store:{ct_pool:'3'}});await b.open();let u=null,f=null;
      try{if(game==='opera'){await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,18);}
          else{await R.importPgn(b,FOOL,240000);await R.startReview(b);await R.goPly(b,5);}
        await b.settle(800);u=await snap(b,G&&game==='opera');await flipBoard(b);f=await snap(b,G&&game==='opera');}catch(e){L.note(T+game+': '+String(e).slice(0,200));}
      // the engine line's number: switched on while the board is still flipped, read, then with White at the bottom again
      let ef=null,eu=null;try{await R.engineSet(b,true);ef=await engNum(b);await R.gradeSheet(b,false);await flipBoard(b);await R.engineSet(b,true);eu=await engNum(b);}catch(e){L.note(T+game+' engine line: '+String(e).slice(0,160));}
      out[game]={u,f,ef,eu};L.say(b.errs.length===0,T+'TC-RV47-f zero app errors in '+game,b.errs.slice(0,3));await b.close();}
    const O=out.opera,F=out.fool;
    const all=(r)=>r?r.sc.concat([r.bar,r.bub]):[];
    const full=(r,g)=>!!r&&r.sc.length===3&&r.sc.every(s=>NUM(s)!=null)&&NUM(r.bar)!=null&&NUM(r.bub)!=null&&(!g||(!!r.gr&&r.gr.cy!=null&&Math.abs(r.gr.cy-r.gr.H/2)>=1));
    L.say(full(O.u,G)&&full(O.f,G)&&full(F.u,false)&&full(F.f,false),T+'TC-RV47-a DENOMINATOR Opera ply 18: '+JSON.stringify([O.u&&all(O.u),O.f&&all(O.f)])+'; short game ply 5: '+JSON.stringify([F.u&&all(F.u),F.f&&all(F.f)]),out);
    L.say([O.u,O.f].every(r=>!!r&&all(r).every(s=>NUM(s)>0)),T+'TC-RV47-b White\'s edge reads plus in every place, White at the bottom and flipped: '+JSON.stringify([O.u&&all(O.u),O.f&&all(O.f)]),null);
    const isNegM=(s)=>/^-M\d+$/.test(String(s));
    L.say([F.u,F.f].every(r=>!!r&&isNegM(r.sc[0])&&isNegM(r.bar)&&isNegM(r.bub)&&all(r).every(s=>!/^M\d+$/.test(String(s)))),T+'TC-RV47-c Black\'s mate reads -M in the first card, the bar and the bubble, White at the bottom and flipped: '+JSON.stringify([F.u&&all(F.u),F.f&&all(F.f)]),null);
    L.say(!!O.u&&!!O.f&&!!F.u&&!!F.f&&all(O.u).join('|')===all(O.f).join('|')&&all(F.u).join('|')===all(F.f).join('|'),T+'TC-RV47-d flipping the board changes no number (Opera and the short game)',null);
    if(G)L.say(!!O.u&&!!O.f&&!!O.u.gr&&!!O.f.gr&&[O.u,O.f].every(r=>r.gr.cy<r.gr.H/2&&r.gr.bottomFill==='eval-graph-white'),T+'TC-RV47-e the graph is drawn from White\'s side flipped or not: the mark '+(O.u&&O.u.gr?O.u.gr.cy:'-')+' -> '+(O.f&&O.f.gr?O.f.gr.cy:'-')+' above the middle '+(O.u&&O.u.gr?O.u.gr.H/2:'-')+', the bottom fill '+(O.u&&O.u.gr?O.u.gr.bottomFill:'-')+' -> '+(O.f&&O.f.gr?O.f.gr.bottomFill:'-'),{u:O.u&&O.u.gr,f:O.f&&O.f.gr});
    {const e=[O.ef,O.eu,F.ef,F.eu];const drawn=e.some(x=>x!=null);
     if(G||drawn){L.say(e.every(x=>NUM(x)!=null),T+'TC-RV47-o DENOMINATOR the engine line\'s number was read in all four states: Opera ply 18 flipped and not '+JSON.stringify([O.ef,O.eu])+', the short game ply 5 '+JSON.stringify([F.ef,F.eu]),e);
       L.say(e.every(x=>NUM(x)!=null)&&NUM(O.ef)>0&&NUM(O.eu)>0&&isNegM(F.ef)&&isNegM(F.eu)&&O.ef===O.eu&&F.ef===F.eu,T+'TC-RV47-o the engine line\'s number is White\'s: plus at White\'s edge ('+O.ef+', '+O.eu+'), -M at Black\'s mate ('+F.ef+', '+F.eu+'), and Flip changes neither',e);}
     else L.note(T+'no engine line row is drawn at this size, so TC-RV47-o is not run here (not credited)');}
    const vert=!!O.u&&(O.u.anchor==='bottom'||O.u.anchor==='top');const uA=vert?'bottom':'left',fA=vert?'top':'right';
    L.say(!!O.u&&!!O.f&&O.u.anchor===uA&&O.f.anchor===fA&&O.u.share>0.5&&O.f.share>0.5,T+'TC-RV47-f the bar\'s colours follow the board: the light fill anchored '+(O.u&&O.u.anchor)+' ('+(O.u&&O.u.share&&O.u.share.toFixed(2))+') with White at the bottom, '+(O.f&&O.f.anchor)+' ('+(O.f&&O.f.share&&O.f.share.toFixed(2))+') flipped',{u:O.u&&[O.u.anchor,O.u.share],f:O.f&&[O.f.anchor,O.f.share]});
  }
  // ── DRILL: the advantage bar of the mistakes drill and of the Brilliant drill, on a card with Black to move, as it opens and after Flip ──
  if(on('drill'))for(const geo of ['kunal761','w761h375'])for(const d of DRILLS){const T=(geo==='kunal761'?'kunal761: ':'sideways: ')+d.k+' drill: ';
    const b=await L.launch({geo,name:'g414-drill-'+d.k+'-'+geo,store:d.store});await b.open();let ok=true,r0=null,bd0=null,r1=null,bd1=null,r2=null,bd2=null,r3=null,say=null,words=null;
    try{await b.tile('Review');await b.settle(700);await b.tapText(d.enter,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1200);
      r0=await barRead(b);bd0=await b.board();await b.move(d.from,d.to,900);r1=await barSettled(b);bd1=await b.board();say=await drillSaid(b);words=await drillWords(b);
      await b.tapCt('drill-flip',500);await b.settle(700);r2=await barSettled(b);bd2=await b.board();
      await b.tapCt('drill-flip',500);await b.settle(700);r3=await barSettled(b);}catch(e){ok=false;L.note(T+'drive: '+String(e).slice(0,200));}
    const v=(r)=>r?[NUM(r.before),NUM(r.after)]:[null,null];const two=(r)=>!!r&&NUM(r.before)!=null&&NUM(r.after)!=null&&(r.anchor==='left'||r.anchor==='right')&&r.share>0&&r.on;
    const txt=(r)=>r?(r.before+' -> '+r.after):'no bar';
    L.say(ok&&r0===null&&!!bd0&&bd0.flip===true&&two(r1)&&!!bd1&&bd1.flip===true&&two(r2)&&!!bd2&&bd2.flip===false&&two(r3),
      T+'TC-RV47-h DENOMINATOR the card ('+d.fact+') opens with Black at the bottom and no bar; after his move the bar shows two values and a light part ('+txt(r1)+'); after Flip, White at the bottom, again ('+txt(r2)+'); and flipped back ('+txt(r3)+')',{r0,r1,r2,r3,flips:[bd0&&bd0.flip,bd1&&bd1.flip,bd2&&bd2.flip]});
    const side=(r)=>two(r)&&v(r).every(x=>d.sign>0?x>=5:x<=-5);
    L.say(side(r1)&&side(r2),T+'TC-RV47-i the numbers are White\'s: '+d.fact+' reads '+(d.sign>0?'PLUS (5 or more, or a mate for White)':'MINUS (-5 or under, or a mate for Black)')+' before and after his move, with Black at the bottom ('+txt(r1)+') and with White there ('+txt(r2)+')',{r1:r1&&[r1.before,r1.after],r2:r2&&[r2.before,r2.after]});
    L.say(two(r1)&&two(r2)&&two(r3)&&r1.before===r2.before&&r1.after===r2.after&&r3.before===r1.before&&r3.after===r1.after,T+'TC-RV47-j Flip changes no number: '+txt(r1)+' | '+txt(r2)+' | '+txt(r3),null);
    const wide=(r)=>d.sign>0?r.share>0.5:r.share<0.5;
    L.say(two(r1)&&two(r2)&&two(r3)&&r1.anchor==='right'&&r2.anchor==='left'&&r3.anchor==='right'&&wide(r1)&&wide(r2)&&Math.abs(r1.share-r2.share)<0.02,
      T+'TC-RV47-k the light part is White\'s share and follows the board: on the right with Black at the bottom ('+(r1&&r1.anchor)+', '+(r1&&r1.share)+' of the bar), on the left after Flip ('+(r2&&r2.anchor)+', '+(r2&&r2.share)+'), back on the right ('+(r3&&r3.anchor)+'); '+(d.sign>0?'over':'under')+' half both ways',{r1:r1&&[r1.anchor,r1.share,r1.was],r2:r2&&[r2.anchor,r2.share,r2.was]});
    L.say(!!r1&&/^Evaluation from White's side: /.test(r1.label)&&r1.label.indexOf(E.spoken(r1.before)+' before your move, '+E.spoken(r1.after)+' after it')>=0/* RE-KEYED #557 LS47: 'plus 0.4', 'mate in 3 for Black', as a voice says them */&&!/for you/.test(r1.label),T+'TC-RV47-l its name says whose side the numbers are counted from: "'+(r1&&r1.label)+'"',r1&&r1.label);
    /* RE-KEYED batch 18 BR15 (jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23), NOT RUN ON A BUNDLE YET: a Brilliant card says no number any more, so the
       sentence cannot disagree with the bar. The line held the sentence to "-9.0"; it now holds that the stored "+9.0 for you" is gone from the card on the screen and from the
       list on the phone, what was given is still said, and the bar reads minus. */
    if(d.k==='brilliant')L.say(say===null&&!!words&&words.gave&&!words.old&&words.kept==='You gave up the rook for a knight.'&&side(r1),T+'TC-RV47-m the card\'s sentence carries no number to disagree with its bar: the screen says what was given ('+(words&&words.gave)+') with no "+9.0 for you" ('+(words&&!words.old)+'), the list on the phone reads "'+(words&&words.kept)+'", and the bar '+txt(r1)+' is minus on a card Black is winning',{say,words,bar:r1&&[r1.before,r1.after]});
    L.say(b.errs.length===0,T+'TC-RV47-f zero app errors',b.errs.slice(0,3));await b.close();}
  // ── PLAYON: the Brilliant drill's play-on line. Edward Lasker v Thomas, 11.Qxh7+ Kxh7, and he castles instead of the double check: White is a queen down ──
  if(on('playon')){const T='kunal761: play-on: ';const r=(E.BRIL_CLASSICS||[]).find(x=>x[0]==='lasker-thomas:11Qxh7');const LAS=r?{fen:r[2],uci:r[3],label:'Brilliant',ts:1791000000000,last:null,why:r[6],no:r[4],line:String(r[5]).split(' ')}:null;
    const b=await L.launch({geo:'kunal761',name:'g414-playon',store:{ct_mybrilliancies:LAS?[LAS]:[],ct_bril_reset_v1:'1',ct_bril_lib:'0',ct_pool:'3'}});await b.open();let ok=!!LAS,s0=null,s1=null;
    const box=()=>b.page.evaluate(()=>{const g=(q)=>{const e=document.querySelector(q);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;};return {on:g('[data-ct="pz-on-say"]'),lost:!!document.querySelector('[data-ct="pz-on-say"][data-lost="1"]'),say:g('[data-ct="pz-line-say"]')};});
    try{await b.tile('Review');await b.settle(800);await b.page.locator('[data-ct="bril-tile"]').click({timeout:4000});await b.settle(1500);await b.move('h5','h7',0);await b.settle(2500);
      await b.page.locator('[data-ct="pz-line-fwd"]').first().click({timeout:3000});await b.settle(700);s0=await box();
      await b.move('e1','g1',0);const t0=Date.now();while(Date.now()-t0<20000){s1=await box();if(s1&&s1.on&&/^\u2717|works too|could not judge/.test(s1.on))break;await b.settle(300);}}catch(e){ok=false;L.note(T+'drive: '+String(e).slice(0,200));}
    const m=s1&&s1.on?/^\u2717 12\.O-O gives no check, and it loses\. Black answers ([^,]+), and the engine rates the position ([+\-\u2212]?\d+\.\d)( for Black| for White)?\./.exec(s1.on):null;
    L.say(ok&&!!s0&&/^1 of 14: 11\u2026Kxh7\.$/.test(s0.say||'')&&!!m,T+'TC-RV47-n DENOMINATOR the Lasker card stepped to 11...Kxh7 ("'+(s0&&s0.say)+'"), he castles, and the line names Black\'s answer and the engine\'s number: "'+(s1&&s1.on)+'"',{s0,s1});
    L.say(!!m&&NUM(m[2].replace('\u2212','-'))<=-2&&!m[3],T+'TC-RV47-n the number is White\'s: a queen down for a pawn, White reads MINUS (-2 or under) and no side is named after it: '+(m?m[2]+(m[3]||''):'(no number)'),m&&[m[1],m[2],m[3]||'']);
    L.say(b.errs.length===0,T+'TC-RV47-f zero app errors',b.errs.slice(0,3));await b.close();}
  // ── WIDE: Review on a computer (1440x900): the move list's column, the three best moves over it and the bar, the Opera Game at ply 18, as it opens and flipped ──
  if(on('wide')){const T='1440x900: ';const b=await L.launch({geo:L.geoKey({w:1440,h:900,safe:'',label:'1440x900'}),name:'g414-wide',store:{ct_pool:'3'}});await b.open();let u=null,f=null;
    try{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,18);await b.settle(1500);u=await wideSettled(b);await flipBoard(b);await b.settle(600);f=await wideSettled(b);}catch(e){L.note(T+'drive: '+String(e).slice(0,200));}
    const late=(r)=>r?r.rows.filter(x=>x.ply>=18):[];const evs=(r)=>r?r.rows.map(x=>x.ev):[];const cs=(r)=>r?r.cards.map(x=>x.ev):[],three=(r)=>cs(r).length===3&&cs(r).every(x=>NUM(x)!=null),best=(r)=>r?r.cards.map(x=>x.san+' '+x.ev).join(', '):'-';
    L.say(!!u&&!!f&&u.rows.length===33&&u.rows.every(x=>LNUM(x.ev)!=null)&&late(u).length===16&&u.at.join()==='18'&&three(u)&&three(f)&&NUM(u.bar)!=null&&NUM(f.bar)!=null,
      T+'TC-RV47-p DENOMINATOR the move list shows the 33 moves each with a score in its column, ply '+(u&&u.at.join())+' marked, and over it stand three best moves with a score each, and the bar with one: the column from 9...b5 on '+JSON.stringify(late(u).map(x=>x.ev))+', the three '+best(u)+', the bar '+(u&&u.bar),{rows:u&&u.rows.length,cards:u&&u.cards,flipped:f&&f.cards});
    L.say(!!u&&late(u).length===16&&late(u).every(x=>LNUM(x.ev)>0)&&late(u).slice(-2).every(x=>x.ev==='mate')&&three(u)&&cs(u).every(x=>NUM(x)>0)&&NUM(u.bar)>0,
      T+'TC-RV47-p the column, the three best moves and the bar are White\'s: from 9...b5 to the mate White is better after every move, Black\'s as well as his own, so every score reads plus and the last two read mate, never -mate; the three moves White can play ('+best(u)+') and the bar ('+(u&&u.bar)+') read plus',{col:late(u).map(x=>x.ev),cards:u&&u.cards});
    L.say(!!u&&!!f&&evs(u).length===33&&evs(u).join('|')===evs(f).join('|')&&three(u)&&cs(u).join('|')===cs(f).join('|')&&NUM(u.bar)!=null&&u.bar===f.bar,T+'TC-RV47-p Flip changes no number in the column, the three best moves ('+cs(u).join(' ')+' -> '+cs(f).join(' ')+') or the bar ('+(u&&u.bar)+' -> '+(f&&f.bar)+')',{u:u&&u.cards,f:f&&f.cards});
    L.say(b.errs.length===0,T+'TC-RV47-f zero app errors',b.errs.slice(0,3));await b.close();}
  // ── PLAY: a kept coach game from a photo, he is Black to move and White is a queen up: the best three under the board and the engine's view ──
  if(on('play')){const T='kunal761: play: ';const FEN='6k1/5ppp/8/8/8/8/5PPP/3Q2K1 b - - 0 1';
    const rec={v:1,id:'g414-kept',at:1798000000000,opp:'computer',pc:'b',elo:800,bot:null,tc:null,clk:null,start:FEN,began:true,mv:[],fen:FEN,coach:{notes:{},reqs:[],id:null},scan:{fen:FEN,flip:true,kind:'play'}};
    const b=await L.launch({geo:'kunal761',name:'g414-play',store:{ct_pool:'3',[K.KEY]:rec}});await b.open();let ok=true,bd0=null,r1=null,card=null,bd2=null,r2=null;
    try{await b.settle(600);await K.tapRow(b,900);await b.settle(900);bd0=await b.board();r1=await bestSettled(b);
      await P.tapBtn(b,/^More$/,450);await b.page.locator('[data-ct="more-coach-engine"]').first().click({timeout:4000});for(let i=0;i<60;i++){await b.settle(300);card=await engCard(b);if(card&&/^Engine: \S+\. Best move: /.test(card))break;}
      await b.tapCt('play-flip',500);await b.settle(700);bd2=await b.board();r2=await bestSettled(b);}catch(e){ok=false;L.note(T+'drive: '+String(e).slice(0,200));}
    const cm=card?/^Engine: ([+\-\u2212]?\d+\.\d|-?M\d+|1-0|0-1)\. Best move: /.exec(card):null;const three=(r)=>!!r&&r.on&&r.ev.length===3&&r.ev.every(x=>NUM(x)!=null);
    L.say(ok&&!!bd0&&bd0.flip===true&&three(r1)&&!!cm&&!!bd2&&bd2.flip===false&&three(r2),T+'TC-RV47-q DENOMINATOR the kept game is on the board with Black at the bottom, the best three each show a score '+JSON.stringify(r1&&r1.ev)+' (from '+(r1&&r1.src)+'), the engine\'s view says "'+card+'", and after Flip the three show again '+JSON.stringify(r2&&r2.ev),{bd0:bd0&&bd0.flip,r1,card,bd2:bd2&&bd2.flip,r2});
    L.say(three(r1)&&r1.ev.every(x=>NUM(x)>=5)&&!!cm&&NUM(cm[1].replace('\u2212','-'))>=5,T+'TC-RV47-q the scores are White\'s: White a queen up with Black, his side, to move reads PLUS (5 or more, or a mate for White) on each of the best three '+JSON.stringify(r1&&r1.ev)+' and in the engine\'s view ('+(cm?cm[1]:'no number')+')',{ev:r1&&r1.ev,card});
    L.say(three(r1)&&three(r2)&&r1.ev.join('|')===r2.ev.join('|')&&r1.san.join('|')===r2.san.join('|'),T+'TC-RV47-q Flip changes no number of the best three: '+JSON.stringify(r1&&r1.ev)+' -> '+JSON.stringify(r2&&r2.ev),null);
    L.say(b.errs.length===0,T+'TC-RV47-f zero app errors',b.errs.slice(0,3));await b.close();}
},'414-scores-from-whites-side-whichever-way-the-board-faces');
