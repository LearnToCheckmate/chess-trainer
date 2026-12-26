'use strict';
// gates/regress/437-a-hint-opens-in-the-white-bubble.js - ON PUZZLES, IN THE DRILL AND ON TACTICS A HINT OPENS IN THE WHITE BUBBLE JUST ABOVE THE BOARD, WITH ITS CLOSE; THE
// TOP ROW STAYS WHOLE, THE COUNT IS DRAWN ONCE, AND AFTER A WRONG MOVE THE HINT BUTTON SHOWS THE HINT. TC-PZ13a..r, TC-TS5a..r.
//
// WHY [batch 18 #557 B14]: jobs/a-puzzle-hint-opens-in-the-white-bubble-2026-12-23 (PZ13), his pick A on question 258, 10:12am ET Wed 23 Dec 2026: "The white bubble: the top
// row stays whole, the hint opens in the white bubble just above the board with a close button, and a long hint grows upward over the task as Review's bubble does." With
// it, from the question's own words: "the 1 / 890 line goes, because the count box already names the puzzle and its rating" and "the hint also clears once its move is
// played". Until then a tap on Hint upright put the hint in the top row: the title and the menu went and nothing closed it (the app audit's A4-03).
// jobs/a-tactics-hint-shows-after-a-wrong-move-2026-12-23 (TS5, the audit's A6-01, one of his eleven plain bugs): "After a wrong move a tap on Hint puts the hint in place of the
// wrong-move line. Today the button lights and nothing shows until a piece is tapped, on all 13 motifs." And the older job pz-one-message-slot-overwrites-the-hint-2026-09-28
// (P1): a wrong move must not take the hint away - it stands under the line that says why, in the same bubble, until he closes it or its move is played.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing asserted depends on an engine's answer (a wrong move's line is read by its first words, '✗ <move>', and the
// Tactics lines are the board's own reading or the card's sentence).
// HOW IT FINDS THINGS: gates/drive/bubble.js - by words, colour, geometry and names, never by a hook this change adds (#432). The 13 motifs' hints are read out of the
// bundle under test.
// WHAT IT ASSERTS (upright: his phone 375x761 with his insets, 320x568, 375x667 and the tablet 820x1180; sideways 812x375 with a notched iPhone's insets and bare):
//  TC-PZ13a PRECONDITION the first training puzzle is up with no hint on screen, and Hint was tapped.
//  TC-PZ13b..g, j, l the lines of gate 433 (gates/drive/bubble.js) for the hint's bubble: b white, a dialog, whole or scrolling inside itself, its close 44 by 44 and over no
//           word; c over no point of the 64 squares; d over no control outside the card, every one of them under its own centre; e it is about no move, so it has NO tail;
//           f x closes it and the task card is back; g the board where the fresh screen had it; j the task still in its card; l no line of the card cut by its edge.
//  TC-PZ13h [upright] the top row is whole with the hint open: Back, the title 'Puzzles' and the menu, each where the fresh screen had it and under its own centre.
//  TC-PZ13i one count: with the hint open the screen names the puzzle's place ('Puzzle 1 of 111') once, as fresh, and no second count ('1 / 890') or rating appears.
//  TC-PZ13k a wrong move with the hint open says why AND keeps the hint, under the line, in the one bubble, its tail at the move.
//  TC-PZ13m Hint pressed then puts the hint in place of the wrong-move line.
//  TC-PZ13n once he has closed it, the next wrong move's bubble does not bring the hint back.
//  TC-PZ13o the hint goes once its move is played: the right move's bubble has no hint in it, nor has the next wrong move's.
//  TC-PZ13p a hand written hint of two sentences (c0, number 3 of Novice since PZ24, 96 before) grows up over the task: its bubble is taller than the short hint's, and it reads to its last word - whole, or
//           whole lines at rest and the rest one scroll away.
//  TC-PZ13q [the drill] its hint too (the same message and the same bubble): the b..l lines on card 1, the row of types hidden behind it and back after the x.
//  TC-TS5a  PRECONDITION all 13 motifs were read, each with a wrong try played and its line in the bubble.
//  TC-TS5b..g, j, l the same lines for the Tactics hint on motif 1.
//  TC-TS5m  on EVERY motif, after a wrong try, a tap on Hint shows that motif's own hint, whole, in the bubble, in place of the wrong try's line (which is nowhere), and the
//           Hint button is lit.
//  TC-TS5n  on every motif the bubble is over no square of the board and the board is where it was.
//  TC-TS5o  a second tap on Hint puts the hint away, the button's light goes out and the task card is back.
//  TC-TS5p  a wrong try with the hint open keeps the hint under its line, and the x closes both and puts the light out.
//  TC-TS5q  on every motif no line of text round the bubble is cut by its edge: upright the card's line at its top, sideways the line under the card at its foot.
//  TC-PZ13r / TC-TS5r zero app errors.
// CT_G437_SCREENS=puzzles,long,drill,tactics and CT_G437_GEOS=kunal761,se,w375h667,tablet,side-ins,side narrow a run (a subset is never the whole gate); CT_G437_SHOTS=<dir>
// also writes a picture of each state read.
// CONTROL-RECORD: 0b642105 2026-12-25 total=17 red=1 scope=env:CT_G437_SCREENS=tactics,CT_G437_GEOS=kunal761,trial:a25a86dc5b5f how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/a-tactics-hint-shows-after-a-wrong-move-2026-12-23.json, break a-second-tap-leaves-the-hint-up: Hint no longer puts the hint away: a second tap changes nothing - red: TC-TS5o; each of them passes on the code as it stands (291 of 291 in the checks' own run, k1)
const L=require('../lib');const D=require('../drive/lesson');const Z=require('../drive/puzzles');const fs=require('fs');
const {WHITE,READ,same,byName,pt,tapName,tapClose,shots,launch,sqOf,until,bubble,closed}=require('../drive/bubble');
const INS='0,21,47,47';
const ALLG=[{k:'kunal761',geo:'kunal761'},{k:'se',geo:'se'},{k:'w375h667',geo:'w375h667',only:['puzzles']},{k:'tablet',geo:'w820h1180',only:['puzzles','tactics']},{k:'side-ins',geo:'w812h375',ins:INS,side:true},{k:'side',geo:'w812h375',side:true,only:['puzzles','tactics']}];
const ONLYG=(process.env.CT_G437_GEOS||'').split(',').filter(Boolean),ONLYS=(process.env.CT_G437_SCREENS||'').split(',').filter(Boolean);
const shot=shots(process.env.CT_G437_SHOTS||'');
const esc=(s)=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
/* the top row and the counts, by what they say: the title is the element whose own words are the screen's name; a count is any drawn text 'N of M' or 'N / M' with M at
   least 100 (the tier's or the pack's size; '0/10' is the rank's progress), a rating any drawn 'level N' ('rating N' until HM21) - the bubble's own text is not read */
const TOPREAD=(title)=>{const r1=v=>Math.round(v*10)/10;const R=e=>{const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const shown=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
  const own=e=>[...e.childNodes].filter(x=>x.nodeType===3).map(x=>x.data).join('').replace(/\s+/g,' ').trim();
  const hit=e=>{const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h)||h.contains(e));};   /* or a box the title stands in: the title takes no taps itself, and a bubble over it is neither */
  const t=[...document.querySelectorAll('div,span,h1,h2')].find(e=>own(e)===title&&shown(e));
  const counts=[],ratings=[];const w=document.createTreeWalker(document.getElementById('root'),NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const p=n.parentElement;if(!p||!shown(p)||p.closest('[role=dialog]'))continue;const s=p.textContent.replace(/\s+/g,' ').trim();
    const m=/(\d+)\s*(?:\/|of)\s*(\d+)/.exec(n.data)||(/^\d+$/.test(n.data.trim())?/(\d+)\s*(?:\/|of)\s*(\d+)/.exec(s):null);if(m&&+m[2]>=100){const k=m[0].replace(/\s+/g,' ');if(!counts.some(c=>c.e===p)){counts.push({e:p,k,at:Math.round(p.getBoundingClientRect().top)});}}
    if(/(rating|level) \d/.test(n.data))ratings.push(n.data.trim());}
  return {title:t?{...R(t),hit:hit(t)}:null,counts:counts.map(c=>c.k+' @'+c.at),ratings};};
const PZTASK='(White to move: mate in 2|Solved)$';
const HINT1='There is mate in two, and it starts with a check\\.';   /* the first training puzzle's own hint; a short upright phone writes its motif and level before it (#550 a42) */
const H1=new RegExp('^💡 (Back-rank mate · Easy: )?'+HINT1+'$');
const NEEDP=[/^Back to Journey$/,/^Menu and settings$/,/^Hint$/,/^Show move$/,/^Reset$/,/^Flip$/,/^Previous puzzle$/,/^Next puzzle$/,/^(Puzzle )?\d+ of \d+/];

// ── PUZZLES: the first training puzzle (White: R e1; mate in 2, Re8+ Rf8 Rxf8#)
const puzzles=async(G)=>{const P=G.k+' puzzles: ';const b=await launch(G,'g437-pz-'+G.k);let err=null,m0=null,t0=null,h=null,th=null,hc=null,w=null,h2=null,w2=null,r=null,w3=null,e7=null,e6=null,e8=null;
  const rd=(says,show)=>b.page.evaluate(READ,{says,task:PZTASK,show});const top=()=>b.page.evaluate(TOPREAD,'Puzzles');
  try{await b.open();await Z.states['train'](b);await b.settle(1000);m0=await rd(HINT1);t0=await top();await shot(b,G.k+'-puzzles-0-fresh');
    e7=await sqOf(b,'e7');e6=await sqOf(b,'e6');e8=await sqOf(b,'e8');
    await tapName(b,'Hint');await b.settle(300);h=await rd(HINT1);th=await top();await shot(b,G.k+'-puzzles-1-hint');
    await tapClose(b,h);hc=await rd(HINT1);await shot(b,G.k+'-puzzles-2-hint-closed');
    await tapName(b,'Hint');await b.move('e1','e7',0);await until(b,'✗ Re7 ');await b.settle(500);w=await rd('✗ Re7 ',HINT1);await shot(b,G.k+'-puzzles-3-wrong-with-the-hint');
    await tapName(b,'Hint');await b.settle(200);h2=await rd(HINT1,'✗ Re7 ');await shot(b,G.k+'-puzzles-4-hint-over-the-wrong-line');
    await tapClose(b,h2);await b.move('e1','e6',0);await until(b,'✗ Re6 ');await b.settle(500);w2=await rd('✗ Re6 ',HINT1);
    await tapName(b,'Hint');await b.move('e1','e8',0);await until(b,'✓ Re8\\+: good!');await b.settle(1100);r=await rd('✓ Re8\\+: good!',HINT1);await shot(b,G.k+'-puzzles-5-right');   /* Black's reply comes 450ms later */
    await b.move('e8','e7',0);await until(b,'✗ Re7 ');await b.settle(500);w3=await rd('✗ Re7 ',HINT1);
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const up=!!m0&&!!m0.board&&m0.n64===64&&!!m0.task&&!m0.bub&&byName(m0,/^Hint$/).length===1;
  L.say(up&&!!h&&!!hc&&!err,P+'TC-PZ13a PRECONDITION the puzzle is up with its board ('+pt(m0&&m0.board)+') and its task, no hint on screen, and Hint was tapped'+(err?' ('+err+')':''),m0&&{board:m0.board,task:m0.task});
  if(up&&h&&t0&&th){const GG=Object.assign({},G,{need:NEEDP});
    bubble(P,'a hint',h,m0,null,GG,H1,'TC-PZ13');closed(P,'a hint',hc,m0,'TC-PZ13');
    if(!G.side){const bk=x=>byName(x,/^Back to Journey$/)[0],mn=x=>byName(x,/^Menu and settings$/)[0];const B=bk(h),M=mn(h);
      L.say(!!t0.title&&!!th.title&&same(t0.title,th.title)&&th.title.hit&&!!B&&same(B,bk(m0))&&B.hit&&!!M&&same(M,mn(m0))&&M.hit,P+'TC-PZ13h the top row is whole with the hint open: Back '+(B?(B.hit?'there':'COVERED'):'GONE')+', the title '+(th.title?('"Puzzles" at '+pt(th.title)+(same(t0.title,th.title)?', as fresh':', WAS '+pt(t0.title))+(th.title.hit?'':' COVERED')):'GONE')+', the menu '+(M?(M.hit?'there':'COVERED'):'GONE'),{title:th.title,was:t0.title,back:B,menu:M});}
    L.say(t0.counts.length===1&&JSON.stringify(th.counts)===JSON.stringify(t0.counts)&&JSON.stringify(th.ratings)===JSON.stringify(t0.ratings),P+'TC-PZ13i one count: with the hint open the screen reads ['+th.counts.join(' | ')+']'+(th.ratings.length?' and ['+th.ratings.join(' | ')+']':'')+', fresh ['+t0.counts.join(' | ')+']'+(t0.ratings.length?' and ['+t0.ratings.join(' | ')+']':''),{open:th,fresh:t0});
    if(w)bubble(P,'a wrong move (Re7) with the hint open',w,m0,e7,GG,new RegExp('^✗ Re7 .+ 💡 (Back-rank mate · Easy: )?'+HINT1+'$'),'TC-PZ13');
    L.say(!!w&&!!w.bub&&w.bub.dialog&&/^✗ Re7 /.test(w.bub.text)&&new RegExp('💡 .*'+HINT1+'$').test(w.bub.text),P+'TC-PZ13k a wrong move with the hint open says why and keeps the hint under it, in the one bubble: '+(w&&w.bub?'"'+w.bub.text.slice(0,140)+'"':'no bubble'),w&&w.bub&&{text:w.bub.text});
    L.say(!!h2&&!!h2.bub&&h2.bub.dialog&&H1.test(h2.bub.text)&&!h2.show,P+'TC-PZ13m Hint then puts the hint in place of the wrong-move line: '+(h2&&h2.bub?'"'+h2.bub.text.slice(0,90)+'"':'no bubble')+', the wrong move\'s line '+(h2&&h2.show?'STILL DRAWN':'nowhere'),h2&&{bub:h2.bub&&h2.bub.text,wrong:h2.show});
    L.say(!!w2&&!!w2.bub&&/^✗ Re6 /.test(w2.bub.text)&&!new RegExp(HINT1).test(w2.bub.text)&&!w2.show,P+'TC-PZ13n once closed, the hint is not brought back by the next wrong move: '+(w2&&w2.bub?'"'+w2.bub.text.slice(0,110)+'"':'no bubble')+(w2&&w2.show?', the hint DRAWN at '+pt(w2.show):''),w2&&w2.bub&&{text:w2.bub.text});
    L.say(!!r&&!!r.bub&&/^✓ Re8\+: good! Now finish it\.$/.test(r.bub.text)&&!r.show&&!!w3&&!!w3.bub&&/^✗ Re7 /.test(w3.bub.text)&&!new RegExp(HINT1).test(w3.bub.text)&&!w3.show,P+'TC-PZ13o the hint goes once its move is played: after Re8+ '+(r&&r.bub?'"'+r.bub.text.slice(0,60)+'"':'no bubble')+(r&&r.show?', the hint STILL DRAWN at '+pt(r.show):'')+'; the next wrong move '+(w3&&w3.bub?'"'+w3.bub.text.slice(0,90)+'"':'no bubble')+(w3&&w3.show?', the hint STILL DRAWN at '+pt(w3.show):''),{right:r&&r.bub&&r.bub.text,wrong:w3&&w3.bub&&w3.bub.text});}
  L.say(b.errs.length===0,P+'TC-PZ13r zero app errors',b.errs.slice(0,3));await b.close();return h&&h.bub&&h.bub.box;};

// ── A LONG HINT: c0's, two sentences (puzzle 3 since batch 18 PZ24, puzzle 96 before)
const longHint=async(G,short)=>{const P=G.k+' puzzle c0: ';const b=await launch(G,'g437-long-'+G.k);let err=null,m0=null,h=null,s=null,e=null;
  try{await b.open();await Z.states['long-hint'](b);await b.settle(700);h=await b.page.evaluate(READ,{says:'^💡',task:'to move: mate in 1$'});s=await Z.said(b);e=await Z.saidEnd(b);await shot(b,G.k+'-puzzle-96-long-hint');await tapClose(b,h);m0=await b.page.evaluate(READ,{task:'to move: mate in 1$'});
  }catch(x){err=String(x&&x.message||x).split('\n')[0].slice(0,200);}
  const u=h&&h.bub;const up=!!u&&!!m0&&!err;
  L.say(up&&u.text.length>=70,P+'TC-PZ13p PRECONDITION puzzle c0 is up with its hint, '+(u?u.text.length+' characters: "'+u.text.slice(0,120)+'"':'NOT FOUND')+(err?' ('+err+')':''),u&&{text:u.text});
  if(up){bubble(P,'a long hint',h,m0,null,Object.assign({},G,{need:NEEDP.slice(0,8)}),/^💡 .{40,}[.?!]$/,'TC-PZ13');
    const whole=!!s&&s.sh<=s.ch+1,lines=s&&e?Math.round((s.ch-5)/e.lh*100)/100:null;
    L.say(!!s&&!!e&&s.outX===0&&s.reach===s.chars&&s.part===0&&(whole?e.atRest:(e.atBottom&&s.fades))&&(!short||G.side||u.box.h>short.h+0.5||(!whole&&u.box.h>=short.h-0.5)) /* at 320x568 the short hint, its motif and level before it, takes the bubble's whole room too */,P+'TC-PZ13p it grows up over the task and reads to its last word: the bubble is '+u.box.h+' tall'+(short&&!G.side?' (the short hint\'s '+short.h+')':'')+', '+(whole?'its text whole':'whole lines at rest ('+(s&&s.ch)+' of '+(s&&s.sh)+', '+(s&&s.part)+' characters of a cut line), the rest one scroll away under a fade')+', '+(s&&s.reach)+' of '+(s&&s.chars)+' characters readable',{said:s,end:e,short});}
  L.say(b.errs.length===0,P+'TC-PZ13r zero app errors',b.errs.slice(0,3));await b.close();};

// ── THE MISTAKES DRILL: two typed cards, entered from Review as gate 433 does
const FENS=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1'],UCIS=['b2b7','c2c7'],TY=['material','fork'];
const DHINT='Look for a queen check on the seventh rank, where the king has only two squares left.';
const DROWS=FENS.map((f,i)=>({fen:f,uci:UCIS[i],label:'Blunder',played:'Kd1',ts:1791000000000+(3-i)*1000,last:null,why:'The queen reaches the seventh rank.',hint:DHINT,wc:{g:'Blunder',drop:25},type:TY[i],typeV:1}));
const DTASK='you played Kd1 here';
const drill=async(G)=>{const P=G.k+' drill: ';const b=await launch(G,'g437-dr-'+G.k,{ct_mymistakes:DROWS});let err=null,m0=null,h=null,hc=null,w=null,b3=null;
  const rd=(says,show)=>b.page.evaluate(READ,{says,task:DTASK,show});
  try{await b.open();await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1300);m0=await rd(null);await shot(b,G.k+'-drill-0-fresh');
    b3=await sqOf(b,'b3');await tapName(b,'Hint');await b.settle(300);h=await rd(esc(DHINT));await shot(b,G.k+'-drill-1-hint');
    await tapClose(b,h);hc=await rd(esc(DHINT));await tapName(b,'Hint');await b.move('b2','b3',300);await until(b,'✗ Qb3 ');await b.settle(500);w=await rd('✗ Qb3 ',esc(DHINT));await shot(b,G.k+'-drill-2-wrong-with-the-hint');
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const up=!!m0&&!!m0.board&&m0.n64===64&&!!m0.task&&byName(m0,/^Hint$/).length===1;
  L.say(up&&!!h&&!!hc&&!!w&&!err,P+'TC-PZ13q PRECONDITION the drill is up with its board ('+pt(m0&&m0.board)+'), its task and Hint, and Hint was tapped'+(err?' ('+err+')':''),m0&&{board:m0.board,task:m0.task});
  if(up&&h&&w){const GG=Object.assign({},G,{need:[/^Back to Review$/,/^Menu and settings$/,/^Hint$/,/^Show move$/,/^Reset$/,/^Flip$/,/^Previous card$/,/^Next card$/,/^Card 1 of 2/]});
    bubble(P,'a hint',h,m0,null,GG,new RegExp('^💡 '+esc(DHINT)+'$'),'TC-PZ13');closed(P,'a hint',hc,m0,'TC-PZ13');
    L.say(!!w.bub&&w.bub.dialog&&/^✗ Qb3 /.test(w.bub.text)&&w.bub.text.endsWith('💡 '+DHINT),P+'TC-PZ13k a wrong move with the hint open says why and keeps the hint under it, in the one bubble: '+(w.bub?'"'+w.bub.text.slice(0,170)+'"':'no bubble'),w.bub&&{text:w.bub.text});
    if(!G.side){const ty=m=>m?m.btns.filter(x=>/: \d+ cards?$/.test(x.n)):[];const t0=ty(m0),th=ty(h),tc=ty(hc);
      /* since DR9 the kinds he has no card of are one faded chip at the end (all ten were drawn before) */L.say(t0.length===3&&th.length===0&&tc.length===3&&tc.every((x,i)=>same(x,t0[i])),P+'TC-PZ13q the row of mistake types ('+t0.length+' chips fresh: '+t0.map(x=>x.n).join(', ')+') is not drawn behind the hint ('+th.length+' with it open) and is back where it was once it closes ('+tc.length+')',{fresh:t0.slice(0,2),open:th.slice(0,2),closed:tc.slice(0,2)});}}
  L.say(b.errs.length===0,P+'TC-PZ13r zero app errors',b.errs.slice(0,3));await b.close();};

// ── TACTICS: every motif, a wrong try and then Hint. The motifs' squares and hints are read out of the bundle under test.
const APP=process.env.CT_APP||require('path').join(__dirname,'..','..','app.js');
const ROWS=[...fs.readFileSync(APP,'utf8').matchAll(/\{motif:("(?:[^"\\]|\\.)*"),level:"[^"]*",fen:("[^"]*"),from:("[^"]*"),to:("[^"]*"),san:"[^"]*",idea:("(?:[^"\\]|\\.)*"),hint:("(?:[^"\\]|\\.)*")/g)].map(m=>({motif:JSON.parse(m[1]),fen:JSON.parse(m[2]),from:JSON.parse(m[3]),to:JSON.parse(m[4]),idea:JSON.parse(m[5]),hint:JSON.parse(m[6])}));
/* a wrong try: the key piece to an empty square that is not the key square (legal or not: the app has a line for both) */
const wrongSq=(row)=>{const occ={};row.fen.split(' ')[0].split('/').forEach((rk,i)=>{let f=0;for(const c of rk){if(/\d/.test(c)){f+=+c;continue;}occ['abcdefgh'[f]+(8-i)]=c;f++;}});return ['a3','c3','a4','h3','c4','h4','a2'].find(s=>!occ[s]&&s!==row.to);};
const TACWRONG='^(Not |That piece cannot move there\\. |.*Try again\\.$)';
const tactics=async(G)=>{const P=G.k+' tactics: ';const b=await launch(G,'g437-tac-'+G.k);let err=null,m0=null,h1=null,hc=null,off=null,wh=null,whc=null,lit0=null;const rows=[];
  const rd=(says,task,show)=>b.page.evaluate(READ,{says,task,gone:TACWRONG,show});const task=(r)=>'^'+esc(r.idea)+'$';const lit=(m)=>{const x=m&&byName(m,/^Hint$/)[0];return x?x.pr==='true':null;};
  try{await b.open();await D.states['tactics'](b);await b.settle(1000);m0=await rd(null,task(ROWS[0]));lit0=lit(m0);await shot(b,G.k+'-tactics-0-fresh');
    for(let i=0;i<ROWS.length;i++){const r=ROWS[i],to=wrongSq(r);const f0=i?await rd(null,task(r)):m0;await b.move(r.from,to,200);await b.settle(200);const w=await rd(TACWRONG,task(r));if(i===0)await shot(b,G.k+'-tactics-1-wrong');
      await tapName(b,'Hint');const h=await rd(esc(r.hint),task(r));if(i===0){h1=h;await shot(b,G.k+'-tactics-2-hint-after-a-wrong-try');}
      rows.push({i:i+1,motif:r.motif,hint:r.hint,to,wrong:w&&w.bub&&w.bub.text,h:h&&h.bub?{t:h.bub.text,white:WHITE.test(h.bub.bg)&&h.bub.dialog,sc:h.bub.sc,on:h.bub.on.length,over:h.bub.overBoard}:null,cut:[...(w&&w.bub?w.bub.cut.map(x=>'wrong: '+x):['no wrong line']),...(h&&h.bub?h.bub.cut.map(x=>'hint: '+x):['no hint'])],gone:h&&h.gone,lit:lit(h),board:h&&h.board,fresh:f0&&f0.board});
      if(i===0){await tapClose(b,h);hc=await rd(esc(r.hint),task(r));await tapName(b,'Hint');await tapName(b,'Hint');off=await rd(esc(r.hint),task(r));
        await tapName(b,'Hint');await b.move(r.from,to,200);await b.settle(200);wh=await rd(TACWRONG,task(r),esc(r.hint));await shot(b,G.k+'-tactics-3-wrong-with-the-hint');await tapClose(b,wh);whc=await rd(esc(r.hint),task(r));}
      await tapName(b,'Next motif');}
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const n=rows.filter(r=>r.wrong).length;
  L.say(ROWS.length===13&&rows.length===13&&n===13&&lit0===false&&!err,P+'TC-TS5a PRECONDITION the bundle carries 13 motifs ('+ROWS.length+'), a wrong try was played on each and its line is on screen ('+n+' of '+rows.length+'), and Hint is not lit at the start'+(err?' ('+err+')':''),rows.map(r=>r.i+' '+String(r.wrong).slice(0,24)));
  if(rows.length===13&&m0){
    const bad=rows.filter(r=>!(r.h&&r.h.white&&r.h.t==='💡 '+r.hint&&r.gone===0&&r.lit===true&&!!r.h.sc&&(r.h.sc.sh<=r.h.sc.ch+1||/auto|scroll/.test(r.h.sc.oy))));const scr=rows.filter(r=>r.h&&r.h.sc&&r.h.sc.sh>r.h.sc.ch+1).length;
    L.say(bad.length===0,P+'TC-TS5m on every motif a tap on Hint after a wrong try shows that motif\'s own hint in the white bubble, in place of the wrong try\'s line, with the button lit: '+(13-bad.length)+' of 13 ('+scr+' scroll inside it)'+(bad.length?'; NOT on '+bad.map(r=>r.i+' '+r.motif+' ['+(r.h?(r.h.white?'':'not white ')+JSON.stringify(r.h.t.slice(0,40)):'the hint is not drawn')+(r.gone?', the wrong line is still there':'')+(r.lit?'':', not lit')+']').join(' '):''),bad.slice(0,4));
    const ov=rows.filter(r=>!r.h||r.h.on>0||r.h.over!==false||!same(r.board,r.fresh)||!same(r.board,m0.board));
    L.say(ov.length===0,P+'TC-TS5n on every motif the hint is over no square of the board and the board is where it was ('+pt(m0.board)+'): '+(13-ov.length)+' of 13'+(ov.length?'; NOT on '+ov.map(r=>r.i+(r.h?(' ('+r.h.on+' squares, '+pt(r.board)+')'):' (no bubble)')).join(' '):''),ov.slice(0,4).map(r=>({i:r.i,h:r.h&&{on:r.h.on,over:r.h.over},board:r.board,fresh:r.fresh})));
    const ct=rows.filter(r=>r.cut.length);
    L.say(ct.length===0&&!!wh&&!!wh.bub&&wh.bub.cut.length===0,P+'TC-TS5q on every motif no line of text round the bubble is cut by its edge, with the wrong try\'s line in it and with the hint, nor on motif 1 with both: '+(13-ct.length)+' of 13'+(ct.length?'; CUT on '+ct.map(r=>r.i+' ['+r.cut.join(' | ')+']').join(' '):'')+(wh&&wh.bub?(wh.bub.cut.length?'; with both CUT: '+wh.bub.cut.join(' | '):''):'; with both: no bubble'),ct.slice(0,6).map(r=>({i:r.i,cut:r.cut})));
    const GG=Object.assign({},G,{need:[/^Back$/,/^Menu and settings$/,/^Hint$/,/^Show answer$/,/^Flip$/,/^Previous motif$/,/^Next motif$/,/^Motif 1 of 13/]});
    bubble(P,'the hint after a wrong try',h1,m0,null,GG,new RegExp('^💡 '+esc(ROWS[0].hint)+'$'),'TC-TS5');closed(P,'the hint after a wrong try',hc,m0,'TC-TS5');
    L.say(!!off&&!off.bub&&lit(off)===false&&!!hc&&lit(hc)===false,P+'TC-TS5o a second tap on Hint puts the hint away and the button\'s light goes out ('+(off?(off.bub?'the hint is STILL up':'gone')+', '+(lit(off)?'STILL LIT':'not lit'):'not read')+'), and so does its x ('+(hc?(lit(hc)?'STILL LIT':'not lit'):'not read')+')',{off:off&&off.bub&&off.bub.text,lit:lit(off),x:lit(hc)});
    L.say(!!wh&&!!wh.bub&&wh.bub.dialog&&/^(Not |That piece cannot move there\. )/.test(wh.bub.text)&&wh.bub.text.endsWith('💡 '+ROWS[0].hint)&&lit(wh)===true&&!!whc&&!whc.bub&&whc.gone===0&&lit(whc)===false,P+'TC-TS5p a wrong try with the hint open keeps the hint under its line ('+(wh&&wh.bub?'"'+wh.bub.text.slice(0,170)+'"':'no bubble')+'), and the x closes both and puts the light out ('+(whc?(whc.bub?'STILL up':'gone')+', '+(lit(whc)?'STILL LIT':'not lit'):'not read')+')',{text:wh&&wh.bub&&wh.bub.text,lit:lit(wh)});}
  L.say(b.errs.length===0,P+'TC-TS5r zero app errors',b.errs.slice(0,3));await b.close();};

L.run(async()=>{
  for(const G of ALLG){if(ONLYG.length&&!ONLYG.includes(G.k))continue;const on=(k)=>(!ONLYS.length||ONLYS.includes(k))&&(!G.only||G.only.includes(k));let short=null;
    if(on('puzzles'))short=await puzzles(G);
    if(on('long'))await longHint(G,short);
    if(on('drill'))await drill(G);
    if(on('tactics'))await tactics(G);
  }
},'437-a-hint-opens-in-the-white-bubble');
