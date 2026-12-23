// regress/84-lesson-free-defender.js   THE FREE-DEFENDER LESSON: Two Bishops Mate practised against a king that chooses.
// #549 item (85), jobs/bench-lesson-one-format-two-content-types-2026-09-28, Kunal's 'one-first' on
// questions/endgame-lessons-should-the-defender-choose-2026-10-10: ONE lesson rebuilt as a trial, so he can judge it before
// anything spreads. TC-LS-054..056, TC-LS-077 / US-R107. The judgement calls the card did not settle are flags/amber-549-two-bishops-free-defender.
//
// WHAT IT GUARDS
//   TC-LS-054 (node, no browser) the net test itself, read out of chess.jsx by declaration: a stalemate and a piece the lone king
//             can take are refused without an engine; the engine verdict refuses a mate distance that rises by 3 or more, a mate
//             lost once it was 5 or fewer, and a position no longer winning, and accepts the slack Stockfish's own mating play
//             needs (a rise of 1 or 2). lessons.js: the lessons whose king picks its own replies are exactly the ones named in FREE and EXACT below - Two Bishops
//             Mate from the engine, and since LS17 (#557, his pick A on question 264) the four other mates from an exact table, each with its own gate, 458 to 461.
//   TC-LS-055 (browser, THE LESSON THREE's sizes 375x761 / 320x568 / 390x844 - read by width and height from L.GEOS, never by
//             name) practice from an OFF-BOOK first move (Bc4+, which the scripted format refused as "isn't the line") is
//             accepted, the defender answers with a legal move of its own, at least one of its replies differs from the
//             script's move at that ply, and the run - white played by an engine in the page, independent of the app's -
//             ends in checkmate inside 50 moves with no refusal, and banks the day (ct_learnprog has one day). The lesson
//             screen's pins hold before and after: board top 92, note box 75, footer 61, practice buttons 44, no page scroll,
//             and the practice board is the demo board's size (it does not jump). The progress text reads "move n", not
//             "n of 23", and the line-length strip is not drawn.
//   TC-LS-056 (browser, 375x761) the refusals in the app: Bf6 (the king takes it) is refused and the board does not move; once
//             the in-page engine sees mate in 4 or fewer, the white move that loosens the net most (measured by that engine,
//             and required to be a real loosening: no mate seen, or a mate 3+ moves further) is refused with "out of the net"
//             and the board does not move; the hint on the book line paints the book move; the run still ends in mate and
//             banks nothing, because a refused move is not flawless.
//   TC-LS-080 [batch 17 B6, LS5; Kunal's Desk 194 B "convert ... Two Bishops Mate to stages", the lead's ruling that the engine defender
//             stays] (browser, the three sizes) the lesson now has stages and the engine still answers: in the same engine-defended run,
//             the note closes stage 1 on exactly the white move after which the king's box is first in a corner by THIS gate's own flood
//             (ownCorner84), and the run goes on to mate. TC-LS-077's replyMismatch 0 is what shows the replies are still the engine's.
//             The two older lines this change touched: the driver's mate test reads ' is checkmate!' (the stage goal 'checkmate it there.'
//             matched the bare word), and the 'move 1' line takes the 'Stage 1 of 2 · ' prefix off before its ' of N' test.
//
// CT_G84_UNIT=1 runs the node half alone (TC-LS-054, a few seconds). CONTROLS: CT_APP trial bundles, one change each to chess.jsx; NC2 also runs its unit layer on the mutated source (CT_SRC). Baseline on
// the shipped trial a943b81e0a47: 94 pass / 0 fail, twice.
// CONTROL-RECORD: 4b6f9ddf 2026-12-01 total=100 red=21 scope=trial:fcb228ea9ec7 how=#554 item 116 (Q28), THE TREE BEFORE THE CHANGE: TC-LS-055's board top 48 and foot 55 / 102 red at kunal761, se and 390 in all three moments (18); TC-LS-077 red at all three (3) and ALSO RED ON THE FIX (97/3, trial ec85a531474c) - one king reply the driver did not predict, on both trees, so not this change's; left for the lead
// CONTROL-RECORD: 8652829 2026-11-06 total=55 red=17 scope=trial:13835aeec175 how=startPractice sets the free run off (on:false&&...), so the lesson practises the script again - every TC-LS-055 move/strip/Bc4+/reply line red at all three sizes and TC-LS-056 red (Bf6 refused as "isn't the line", no mate, no loosening reached); the run stops early, hence total 55
// CONTROL-RECORD: 8652829 2026-11-06 total=94 red=6 scope=trial:2457021b0763 how=freeNetVerdict's slack widened to K+30 and its lost-mate arm disabled (K<=-1), bundle and CT_SRC - TC-LS-054 looser x2 and lost-mate red, TC-LS-056 the loosening move (Kd7, mate 4 to none) ACCEPTED and the run's last three lines red
// CONTROL-RECORD: f8fb292 2026-11-13 total=97 red=2 scope=trial:37af39a67536 how=#550 HEX-T-15: the branch tip bundle t0 (before the kept-move note and the named reply) - both TC-LS-063 lines red at kunal761 (no note after Be5 Kd7; the refusal names no reply); every TC-LS-054..056 line green
// CONTROL-RECORD: 603bf4c2 2026-12-01 total=100 red=3 scope=trial:b6a6b31055a2 how=#554 B3 the gate as committed at 603bf4c2, i.e. WITHOUT the driver's table (its worker on Stockfish's default 16 MB) against the head's bundle, whose analysis worker the free defender uses is sent 64 MB since e6aeb3ac: TC-LS-077 red at kunal761, se and 390 (1 king reply of 11 differs at each); with the driver given the app's table (this commit) the same bundle reads 100/0. Bisected: the 603bf4c2 gate on the head with ONLY that worker's Hash line removed (trial 2d68a6a8972f) reads 100/0, so e6aeb3ac's Hash on ensureAna's worker is the whole cause
// CONTROL-RECORD: f36c94f8 2026-12-09 total=100 red=15 scope=trial:6c20eb607dd4 how=#555 B2, THE TREE BEFORE q1 (048f2296's chess.jsx, trial 6c20eb607dd4: q17's merged top row, the note box under the board at 48) on the q1 re-key: TC-LS-055 the board top (48, not 226.4 or 169) and the box (75, not 132.4) at kunal761, 390 and se; the fix green
// CONTROL-RECORD: ff9e2136 2026-12-10 total=100 red=6 scope=trial:974f78e0e8b9 how=#555 B2, THE TREE BEFORE the board-always-as-big-as-it-can-be change (e96a3dde's chess.jsx, the commit before 6a0b9ce6; Lesson N of M row still above the text box at 320x568) on the se re-key: TC-LS-055 se board top (169, not 144.1) and text box (75, not 94.1) red at all three moments; the head (trial 4fa2063595df) 100/0
// CONTROL-RECORD: 650f04d7 2026-12-14 total=103 red=3 scope=trial:1d45d879032d how=batch 17 B6 LS5 Two Bishops stages (CT_SRC the mutant's chess.jsx): stageNext returns K, so no stage ever closes - TC-LS-080 red at all three sizes (the gate's corner reached, no 'Stage 1 done' note). The fix trial 50464c459838 is 103 pass 0 fail
// CONTROL-RECORD: 0b7517de 2026-12-16 total=103 red=9 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - (run by seat B4) TC-LS-055 (the practice buttons Hints, Try again, Flip board in that order) red at kunal761, se and 390 at practice move 1, after the first exchange and at the mate. Trial 35612533357e 103/0
// CONTROL-RECORD: 08bc79b5 2026-12-23 total=17 red=1 scope=env:CT_G84_UNIT=1 how=#557 LS17 B9, THE TREE BEFORE for the re-keyed line: CT_LESSONS=03f5f867's lessons.js, where the four other mates still play one fixed line - TC-LS-054's list of lessons whose king picks its own replies red (it finds Two Bishops Mate alone); this tree 17/0
'use strict';
const L=require('../lib');
const D=require('../drive/lesson');
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..','..');
const FREE=['Two Bishops Mate'],EXACT=['King & Queen Mate','Two-Rook Checkmate','Rook & Knight Mate','Bishop & Knight Mate'];   // the lessons whose king picks its own replies: from the engine, and since LS17 from an exact table

// ── the net test, read out of chess.jsx by declaration (control: CT_SRC) ──────────────────────────────────────────
function freeHelpers(){
  const E=require('../engine-extract.js');
  const src=fs.readFileSync(process.env.CT_SRC||path.join(ROOT,'chess.jsx'),'utf8').split('\n');
  const want=['freeHangs','freeSyncVerdict','freeNetVerdict','freeFallbackReply'];const out={};
  const starts=[];for(let i=0;i<src.length;i++)if(/^(async\s+function|function|const|let|var)\s/.test(src[i]))starts.push(i);
  for(let s=0;s<starts.length;s++){const m=/^(?:function|const)\s+([A-Za-z_$][\w$]*)/.exec(src[starts[s]]);if(m&&want.includes(m[1]))out[m[1]]=src.slice(starts[s],s+1<starts.length?starts[s+1]:src.length).join('\n');}
  if(want.some(n=>!out[n]))return {missing:want.filter(n=>!out[n])};
  const code=want.map(n=>out[n]).join('\n')+'\nreturn {'+want.join(',')+'};';
  const H=new Function('opp','isAttacked','FILES','getStatus','getLegal',code)(E.opp,E.isAttacked,E.FILES,E.getStatus,E.getLegal);
  return {H,E,md5:E.SOURCE_MD5};
}
const sanOf=(E,g,m)=>E.toSAN(g,m,E.applyMove(g.board,m));
const bySan=(E,g,san)=>E.getLegal(g).find(m=>E.cleanSAN(sanOf(E,g,m))===E.cleanSAN(san))||null;
const uciOf=(E,m)=>E.FILES[m.fc]+(8-m.fr)+E.FILES[m.tc]+(8-m.tr);
/* LS5 (batch 17, B6; Desk 194 B): THE GATE'S OWN CORNER, written here from the lesson's stage goal ("every square it can reach is on the edge
   within two squares of one corner") and not read from chess.jsx's stageCorner: the black king's box is every square it can walk to over
   squares no white piece attacks with the king lifted off; it is in a corner when it is non-empty and inside one corner's 3x3 block on the rim. */
function ownBox84(E,board){const b=board.map(r=>r.slice());let k=null;for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(b[r][c]&&b[r][c].c==='b'&&b[r][c].t==='k'){k=[r,c];b[r][c]=null;}
  if(!k)return [];const ok=(r,c)=>!b[r][c]&&!E.isAttacked(b,r,c,'w');const seen={},res=[];const st=[k];seen[k[0]*8+k[1]]=1;if(ok(k[0],k[1]))res.push(k);
  while(st.length){const [r,c]=st.pop();for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){const nr=r+dr,nc=c+dc;if(nr<0||nr>7||nc<0||nc>7||seen[nr*8+nc])continue;seen[nr*8+nc]=1;if(ok(nr,nc)){res.push([nr,nc]);st.push([nr,nc]);}}}
  return res;}
const ownCorner84=(E,board)=>{const bx=ownBox84(E,board);return bx.length>0&&[[0,0],[0,7],[7,0],[7,7]].some(([cr,cc])=>bx.every(([r,c])=>(r===0||r===7||c===0||c===7)&&Math.abs(r-cr)<=2&&Math.abs(c-cc)<=2));};
const sqs=(E,m)=>[E.FILES[m.fc]+(8-m.fr),E.FILES[m.tc]+(8-m.tr)];

// ── page helpers (the same readings gate 48 takes; copied, not imported, because that file is a gate and not a library) ──
const footer=(b)=>b.page.evaluate(()=>{const f=[...document.querySelectorAll('div')].find(d=>d.style.position==='fixed'&&d.style.zIndex==='471')||document.querySelector('[data-ct="lesson-footer"][data-flow="1"]');   /* batch 18 LS14: at 700 tall and up the foot is in the column under the board */
  if(!f)return null;const r=f.getBoundingClientRect();return {top:+r.top.toFixed(1),h:+r.height.toFixed(1),bottom:+r.bottom.toFixed(1)};});
const note=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-note"]');if(!e)return null;const r=e.getBoundingClientRect();return {h:+r.height.toFixed(1),top:+r.top.toFixed(1)};});
const row=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('button')]
  .filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&/^(Flip board|Hints|Try again|More actions)$/.test(x.getAttribute('aria-label')||'');})
  .map(x=>{const r=x.getBoundingClientRect();return {a:x.getAttribute('aria-label'),h:+r.height.toFixed(1)};}));
const position=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  if(!g)return null;const h=(s)=>{let x=5381;for(let i=0;i<s.length;i++)x=((x*33)^s.charCodeAt(i))>>>0;return x.toString(36)[0];};
  return [...g.children].slice(0,64).map(k=>{const im=k.querySelector('img');return im?h(im.getAttribute('src')||''):'.';}).join('');});
const hintSquares=(b)=>b.page.evaluate(()=>{
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  if(!g)return null;const kids=[...g.children].slice(0,64);const bl=kids[56]?(kids[56].innerText||''):'',br=kids[63]?(kids[63].innerText||''):'';
  const flip=/h/.test(bl)&&!/a/.test(bl)?true:(/a/.test(br)&&!/h/.test(br)?true:false);
  const nm=(i)=>{const c=i%8,rw=Math.floor(i/8);const f=flip?7-c:c,r=flip?rw:7-rw;return String.fromCharCode(97+f)+(r+1);};
  const out=[];kids.forEach((k,i)=>{if([...k.children].some(d=>d.style&&d.style.background==='rgba(255, 200, 30, 0.75)'))out.push(nm(i));});return out.sort();});
const near=(a,c,tol)=>a!=null&&c!=null&&Math.abs(a-c)<(tol==null?0.6:tol);
const learnDays=(b)=>b.page.evaluate(()=>{try{const p=JSON.parse(localStorage.getItem('ct_learnprog')||'{}');const c=p['Two Bishops Mate'];return c&&Array.isArray(c.days)?c.days.length:0;}catch(e){return -1;}});
// The pins the card names, read the same way at every moment they are asserted.
async function pins(b,geo,when,demoW){
  const m=await b.metrics(),n=await note(b),f=await footer(b),r=await row(b);
  const sw=await b.page.evaluate(()=>document.documentElement.scrollWidth);
  /* RE-PINNED [#554 item 116; jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18, Q28]: the board starts at
     48 under the 44 top row (Close and the name; the note box is under the moves line now), and the foot is the icon row, 55 tall, with the Lesson N
     of M row under it at 700 tall and more, 102. */
  /* RE-PINNED [#555 B2, his q1 final answer]: the top row, the Lesson row and the text box sit above the board, so the board starts under the box - 226.4 with the six-line box (132.4) at kunal761 and 390x844, 169 with the three-line box (75) at 320x568 (was 48, and the box 75 at every phone) */
  /* RE-PINNED [#555 B2, his rule of 9 Dec, 6a0b9ce6: the board is always as big as it can be]: under 700 tall the Lesson N of M row is the
     More sheet's first row, so at 320x568 the text box starts at 48 (was 92), grows to 94.1 (was 75) and the board, now the screen's 320 wide
     (was 310.9), starts at 144.1 (was 169). Measured on trial 4fa2063595df; the tree before (e96a3dde, trial 974f78e0e8b9) reads 169 and 75. */
  const _BT={kunal761:226.4,'390':226.4,se:144.1}[geo],_NH={kunal761:132.4,'390':132.4,se:94.1}[geo];
  L.say(!!m.board&&near(m.board.top,_BT,1)&&(demoW==null||near(m.board.w,demoW,0.6)),'TC-LS-055 '+geo+' '+when+': the board top is '+_BT+''+(demoW==null?'':' and the board is the demo board\'s '+demoW+' wide (no jump into practice)'),m.board);
  L.say(!!n&&near(n.h,_NH),'TC-LS-055 '+geo+' '+when+': the note box is '+_NH+' tall',n);
  const _fh=m.vh<700?55:102;   /* RE-PINNED batch 18 LS14 (his C2): at 700 tall and up the foot is 8, the icon row, 6 and the Lesson N of M row, in the column under the board (102); under 700 the bar, 55. */ /* WAS, RE-PINNED [#555, his q17]: the Lesson N of M row is the top row on every phone, so the foot is the icon row alone at every height (was innerHeight<700?55:102); measured on trial b49424381168 */
  L.say(!!f&&near(f.h,_fh),'TC-LS-055 '+geo+' '+when+': the footer is '+_fh+' tall',f);
  // At the mate "Try again" gives way to the finished-lesson button (as in every lesson), so three of the four remain.
  const want=/mate/.test(when)?['Hints','Flip board']:['Hints','Try again','Flip board']; // RE-KEYED batch 17 LY20 (his q6 = Desk 202 A, pick A): back arrows left, the screen's own buttons, Flip, forward arrows right   // #550 re-keyed (formatting audit FMT-A-05, Kunal's pick 12 Nov): one ⋯ per screen - the row's More actions went into the bar's ⋯ sheet
  L.say(r.map(x=>x.a).join()===want.join()&&r.every(x=>near(x.h,44)),'TC-LS-055 '+geo+' '+when+': the practice buttons are '+want.join(', ')+' in that order (LY20: Flip last) and 44 tall - reads '+r.map(x=>x.a).join(', '),r);
  L.say(m.over.over<=0&&sw===m.vw,'TC-LS-055 '+geo+' '+when+': no page scroll (over '+m.over.over+', scrollWidth '+sw+' of '+m.vw+')');
}
// The white side, played by a Stockfish of the gate's own in the page - a separate worker, so it shares nothing with the app's.
/* #554 B3 (the lead's TC-LS-077 red, 3 of 3 geometries): THE DRIVER'S TABLE IS THE APP'S. The free defender searches on the app's analysis
   worker (ensureAna + sfBestLine), and since e6aeb3ac (item 107, his q10 answer B) that worker is sent 'setoption name Hash value
   '+REVIEW_HASH_MB (64); before, it kept Stockfish's default 16 MB, which is what this driver's own worker still had. A node-count search
   from a cleared table is repeatable for ONE table size but not across sizes, so one king reply in eleven came out differently: the
   app's reply was a legitimate, repeatable choice of its own engine, and the driver was predicting a different engine. The size is read
   from the same source the free-run helpers are (CT_SRC, else chess.jsx): REVIEW_HASH_MB when the tree has it, else 16 (a tree before
   e6aeb3ac sent no Hash to that worker). A wrapper records what the page's own workers are sent, printed beside it (APP_HASH note). */
const APP_HASH=(()=>{try{const m=/^const REVIEW_HASH_MB=(\d+);/m.exec(fs.readFileSync(process.env.CT_SRC||path.join(ROOT,'chess.jsx'),'utf8'));return m?+m[1]:16;}catch(e){return 16;}})();
const hashSeen=(b)=>b.page.evaluate(()=>(window.__g84h||[]).slice());
async function sfInit(b){await b.page.evaluate((hm)=>{window.__g84=new Worker('./stockfish-18-lite-single.js');window.__g84o=[];window.__g84.onmessage=e=>window.__g84o.push(String(e.data));window.__g84.postMessage('uci');window.__g84.postMessage('setoption name Hash value '+hm);window.__g84.postMessage('isready');},APP_HASH);
  for(let i=0;i<100;i++){await b.page.waitForTimeout(100);if(await b.page.evaluate(()=>window.__g84o.includes('readyok')))return true;}return false;}
// #551 batch 12 (jobs/gate-84-holds-on-a-busy-machine-2026-11-15): THE GATE'S ENGINE IS REPEATABLE AND READS THE APP'S OWN VERDICT.
// THE CAUSE, from the 30 runs on main ffc8fa2 (overnight 16 Nov and the 20 of 17 Nov, claude/TESTS-2026-11-17/gate84/): 7 of 20 runs red,
// as often quiet as busy, so not load. (1) TC-LS-055: this driver played white with its own 400ms search and never asked whether the
// app would accept the move. The app refuses a white move that loosens the net (freeNetVerdict, on ITS OWN 500ms search of the position
// after the move), so on a long game the driver's choice was refused, it asked its engine again about the SAME position, got the same
// or a similar move, and after 4 refusals stopped - or drifted to the app's 50-move limit; a refused move also makes the run not
// flawless, which is what TC-LS-055 asserts. (2) TC-LS-056/063: the loosening move was picked with this driver's own 250ms searches, so
// on some runs the app's deeper search judged the same move as no looser and ACCEPTED it (same:false). Both are the driver guessing the
// app's verdict with a different search. THE FIX, in the gate: every search here is the app's own under test - a cleared table and a
// node count (ct_engdet, which gates/lib.js seeds; chess.jsx ENGDET_NODES_PER_MS = 800), MultiPV 2 like the app's analysis worker - so
// for the position after a candidate move this driver gets the SAME score the app will, and freeNetVerdict (chess.jsx, read through
// engine-extract) PREDICTS the app's verdict exactly. The driver plays only moves the app will accept; when its first choice would be
// refused it asks its engine again with that move excluded (searchmoves). TC-LS-056 picks a loosening move by that same prediction.
// Nothing the app checks is loosened: the assertions are unchanged.
const NODES_PER_MS=800;
async function sfGo(b,fen,ms,o){o=o||{};await b.page.evaluate((a)=>{window.__g84o=[];const w=window.__g84;w.postMessage('setoption name MultiPV value '+a[3]);w.postMessage('ucinewgame');w.postMessage('position fen '+a[0]);w.postMessage('go nodes '+a[1]+(a[2]?' searchmoves '+a[2]:''));},[fen,Math.round(ms*NODES_PER_MS),o.only||'',o.mpv||1]);
  for(let i=0;i<(ms/25+300);i++){await b.page.waitForTimeout(100);const r=await b.page.evaluate(()=>{const bl=window.__g84o.find(x=>x.startsWith('bestmove'));if(!bl)return null;const inf=window.__g84o.filter(x=>/^info .* score /.test(x)&&!/ multipv [2-9]/.test(x));const l=inf[inf.length-1]||'';const mm=l.match(/score mate (-?\d+)/),cm=l.match(/score cp (-?\d+)/);return {best:bl.split(' ')[1],mate:mm?+mm[1]:null,cp:cm?+cm[1]:null};});if(r)return r;}return null;}
// the app's verdict on white move m from g: its sync check (stalemate, a hanging piece), then freeNetVerdict(K, the score of ITS search
// of the position after m - FREE_MS 500 in chess.jsx, so 500 here), and the king's reply that search returns
async function appVerdict(b,E,H,g,m,K){const ng=E.makeMove(g,m);const sv=H.freeSyncVerdict(ng);if(!sv.ok)return Object.assign({ok:false},sv);if(sv.mate)return {ok:true,mate:true,M:K};
  const sc=await sfGo(b,E.toFEN(ng),500,{mpv:2});const v=H.freeNetVerdict(K,sc?{mate:sc.mate,cp:sc.cp}:null);return Object.assign({},v,{reply:sc&&sc.best});}
// Play one white move by tapping, then wait for the app's answer (the note stops saying the king is thinking).
async function tapMove(b,E,g,m){const [f,t]=sqs(E,m);await b.move(f,t,150);let n='';for(let i=0;i<60;i++){n=(await D.noteText(b))||'';if(!/thinking/.test(n))break;await b.page.waitForTimeout(150);}await b.settle(150);return n;}
async function openPractice(b){await D.openLesson(b,'Endgames',/^Two Bishops Mate$/);await D.startDemoPaused(b);const dm=await b.metrics();await D.toEnd(b);await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,700);return dm.board?dm.board.w:null;}
// Drive the rest of the game with the gate's engine; returns {mated, moves, replies:[{ply,san}], refused, predictedRefused, replyMismatch}.
// opts.K is the app's mate distance after the last kept move (its F.K), opts.H the free-run helpers; each white move is one the app
// will accept (appVerdict), found by excluding the refused candidates one at a time.
async function driveToMate(b,E,g0,startPly,opts){
  const o=opts||{};const H=o.H;let g=g0,ply=startPly,refused=0,last='',K=o.K==null?null:o.K,predictedRefused=0,replyMismatch=0;const replies=[];
  for(let k=0;k<55;k++){
    if(o.beforeMove){const r=await o.beforeMove(g,K);if(r&&r.g){g=r.g;}}
    const legal=E.getLegal(g);const excl=new Set();let mv=null,v=null;
    for(let t=0;t<8&&excl.size<legal.length;t++){const only=excl.size?legal.filter(x=>!excl.has(uciOf(E,x))).map(x=>uciOf(E,x)).join(' '):'';
      const r=await sfGo(b,E.toFEN(g),400,{only});const c=r&&legal.find(x=>uciOf(E,x)===r.best);if(!c)break;
      const cv=await appVerdict(b,E,H,g,c,K);if(cv.ok){mv=c;v=cv;break;}excl.add(uciOf(E,c));predictedRefused++;}
    if(!mv)return {mated:false,why:'no engine move the app would keep ('+excl.size+' excluded)',ply,replies,refused,last,predictedRefused,replyMismatch};
    last=await tapMove(b,E,g,mv);
    /* LS5 (batch 17, B6): the app's mate line is '🎉 <move> is checkmate!'; since Two Bishops Mate has stages its notes also carry the stage
       goal 'Mate in the corner: checkmate it there.', which the bare word matched, so the driver stopped at move 11 and called it mate */
    if(/ is checkmate!/.test(last))return {mated:true,ply:ply+1,replies,refused,last,predictedRefused,replyMismatch};
    if(/^✗/.test(last)){refused++;excl.add(uciOf(E,mv));if(refused>3)return {mated:false,why:'refused 4 engine moves',ply,replies,refused,last,predictedRefused,replyMismatch};continue;}
    g=E.makeMove(g,mv);ply++;K=v.M;
    if(o.stage){if(o.stage.corner==null&&ownCorner84(E,g.board))o.stage.corner=ply;if(o.stage.done==null&&/ Stage 1 done\. Stage 2 of 2/.test(last))o.stage.done=ply;}
    const rs=(last.match(/answers (\S+?)\./)||[])[1];const rm=rs&&bySan(E,g,rs);if(!rm)return {mated:false,why:'no defender reply read from "'+last+'"',ply,replies,refused,last,predictedRefused,replyMismatch};
    if(v.reply&&uciOf(E,rm)!==v.reply)replyMismatch++;
    replies.push({ply,san:sanOf(E,g,rm)});g=E.makeMove(g,rm);ply++;
  }
  return {mated:false,why:'55 moves without mate',ply,replies,refused,last,predictedRefused,replyMismatch};
}

L.run(async()=>{
  // ════════ TC-LS-054: the net test, no browser ════════
  const X=freeHelpers();
  L.say(!!X.H,'TC-LS-054 PRECONDITION chess.jsx declares freeHangs, freeSyncVerdict, freeNetVerdict and freeFallbackReply'+(X.md5?' (source '+X.md5+')':''),X.missing||null);
  if(X.H){const {H,E}=X;
    const start=E.fromFEN('8/8/4k3/8/3BK3/8/4B3/8 w - - 0 1');
    const after=(fen,san)=>{const g=E.fromFEN(fen);const m=bySan(E,g,san);return m?E.makeMove(g,m):null;};
    const vSt=H.freeSyncVerdict(after('k7/8/1K6/8/8/8/8/2B1B3 w - - 0 1','Bf4'));
    const vHang=H.freeSyncVerdict(after(E.toFEN(start),'Bf6'));
    const vOk=H.freeSyncVerdict(after(E.toFEN(start),'Be5'));
    L.say(vSt.ok===false&&vSt.why==='stalemate','TC-LS-054 a stalemating move (Ka8, Kb6, Bc1 Be1: Bf4) is refused as stalemate, with no engine',vSt);
    L.say(vHang.ok===false&&vHang.why==='hangs'&&vHang.sq==='f6'&&vHang.t==='b','TC-LS-054 Bf6 from the start, where the king takes it, is refused and names the bishop on f6',vHang);
    L.say(vOk.ok===true&&!vOk.mate,'TC-LS-054 the book move Be5 (defended by the king) passes the engine-free check',vOk);
    const mk=(K,mate,cp)=>H.freeNetVerdict(K,{mate,cp});
    const cases=[
      [mk(4,-8,null),false,'looser','mate in 4 -> mate in 8 (a rise of 4)'],
      [mk(4,-7,null),false,'looser','mate in 4 -> mate in 7 (a rise of 3, the first refused)'],
      [mk(4,-6,null),true,null,'mate in 4 -> mate in 6 (a rise of 2: the slack, accepted)'],
      [mk(10,-11,null),true,null,'mate in 10 -> mate in 11 (Stockfish\'s own d5d6 at 300 ms)'],
      [mk(4,-3,null),true,null,'mate in 4 -> mate in 3 (the best move)'],
      [mk(5,null,-900),false,'lost-mate','mate in 5 -> no mate seen (+9.00)'],
      [mk(9,null,-900),true,null,'mate in 9 -> no mate seen (+9.00): too deep to read as a release'],
      [mk(null,null,-50),false,'not-winning','no mate, +0.50: no longer winning'],
      [mk(null,null,-500),true,null,'no mate, +5.00: still winning']];
    for(const [v,ok,why,what] of cases)L.say(v.ok===ok&&(ok||v.why===why),'TC-LS-054 freeNetVerdict '+what+' -> '+(ok?'accepted':'refused ('+why+')'),v);
    const ne=H.freeNetVerdict(4,null);L.say(ne.ok===true&&ne.M===4,'TC-LS-054 with no engine score the verdict accepts and keeps the last mate distance',ne);
    // With no engine the defender's reply is the legal king move nearest the centre: from 5k2/8/8/8/3BK3/8/4B3/8 b (Kf8, free to come
    // in) it must step to e7 (its legal moves are e8, g8, e7 and f7; e7 is the one nearest the centre).
    const gf=E.fromFEN('5k2/8/8/8/3BK3/8/4B3/8 b - - 0 1');const fb=H.freeFallbackReply(gf);
    L.say(!!fb&&uciOf(E,fb)==='f8e7','TC-LS-054 with no engine the defender king steps toward the centre (Kf8 -> Ke7)',fb&&uciOf(E,fb));
  }
  {const LP=process.env.CT_LESSONS||path.join(ROOT,'lessons.js');let C=null;try{const ctx={};new Function('window',fs.readFileSync(LP,'utf8'))(ctx);C=ctx.CTLESSONS;}catch(e){C=null;}
   const all=C?[].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]):[];const free=all.filter(o=>o&&o.defender!=null).map(o=>o.name+'='+o.defender),want=FREE.map(n=>n+'=free').concat(EXACT.map(n=>n+'=exact'));   /* 'exact' kings answer from a table and not from the engine: gates 458 to 461 */
   L.say(all.length>100,'TC-LS-054 PRECONDITION lessons.js loads ('+all.length+' lessons)');
   L.say(free.length===want.length&&want.every(n=>free.includes(n)),'TC-LS-054 the engine gives the king its replies in '+FREE.join(', ')+' alone, an exact table in '+EXACT.join(', ')+', and no other lesson changes format',free);}

  if(process.env.CT_G84_UNIT==='1'){L.note('CT_G84_UNIT=1: the node half only (TC-LS-054); no browser line was run');L.done();return;}
  // ════════ TC-LS-055: a flawless off-book run to mate, at THE LESSON THREE's three sizes ════════
  const SIZES=[[375,761],[320,568],[390,844]];
  const geos=SIZES.map(([w,h])=>Object.keys(L.GEOS).find(k=>L.GEOS[k].w===w&&L.GEOS[k].h===h&&(w!==375||!!L.GEOS[k].safe)));
  L.say(geos.every(Boolean),'TC-LS-055 PRECONDITION L.GEOS has the three sizes the card names (375x761 with insets, 320x568, 390x844)',geos);
  const E=require('../engine-extract.js');const BOOK=['Be5','Kd7','Kd5','Kc8','Kd6','Kb7','Kc5','Kc8','Bb5','Kb7','Bg3','Kc8','Kb6','Kd8','Bh4+','Kc8','Bf6','Kb8','Ba6','Ka8','Bb7+','Kb8','Be5#'];
  for(const geo of geos.filter(Boolean)){
    const b=await L.launch(L.geoOpts({geo,name:'g84-free-'+geo}));await b.ctx.addInitScript(()=>{const RW=window.Worker;window.__g84h=[];function W(u,o){const w=new RW(u,o);const pm=w.postMessage.bind(w);w.postMessage=(m)=>{const t=String(m);if(t.startsWith('setoption name Hash'))window.__g84h.push(t.replace(/\D+/g,''));return pm(m);};return w;}W.prototype=RW.prototype;window.Worker=W;});await b.open();L.note(geo+': bundle stamp '+(await b.stamp()));
    const demoW=await openPractice(b);
    await pins(b,geo,'at practice move 1',demoW);
    const t0=(await D.noteText(b))||'';
    /* LS5 (batch 17, B6): the lesson has stages, so the note opens on 'Stage 1 of 2 · Into the corner: ...' - a stage count, not a line length;
       it is taken off before the ' of N' test (the stage text itself is TC-LS-080's, gate 156) */
    const t0p=t0.replace(/Stage \d+ of \d+ · /,'');
    L.say(/· move 1\b/.test(t0p)&&!/ of \d/.test(t0p),'TC-LS-055 '+geo+': the progress text counts moves ("move 1") and not a fixed length ("1 of 12")',t0);
    L.say(!(await b.page.$('[data-ct="lesson-progress"]')),'TC-LS-055 '+geo+': the line-length progress strip is not drawn in this lesson');
    const ok=await sfInit(b);L.say(ok,'TC-LS-055 '+geo+' PRECONDITION the gate\'s own engine is up in the page');
    let g=E.fromFEN('8/8/4k3/8/3BK3/8/4B3/8 w - - 0 1');const p0=await position(b);
    const first=bySan(E,g,'Bc4+');const v1=await appVerdict(b,E,X.H,g,first,null);const n1=await tapMove(b,E,g,first);const p1=await position(b);
    L.say(/^✓ Bc4\+/.test(n1)&&p1!==p0,'TC-LS-055 '+geo+': the off-book first move Bc4+ is ACCEPTED (the scripted lesson refused it as "isn\'t the line") and the board moves',{note:n1});
    const rs=(n1.match(/answers (\S+?)\./)||[])[1];g=E.makeMove(g,first);const rm=rs&&bySan(E,g,rs);
    L.say(!!rm,'TC-LS-055 '+geo+': the defender answers with a legal king move of its own ('+(rs||'none')+')',n1);
    if(!rm){await b.close();continue;}
    const replies=[{ply:1,san:sanOf(E,g,rm)}];g=E.makeMove(g,rm);
    await pins(b,geo,'after the first exchange',demoW);
    const STG={corner:null,done:null};const R=await driveToMate(b,E,g,2,{H:X.H,K:v1.M,stage:STG});replies.push(...R.replies);
    L.note('    TC-LS-055 '+geo+': the driver set aside '+R.predictedRefused+' engine choice(s) the app would have refused; the app refused '+R.refused+'; its replies differed from the predicted ones '+R.replyMismatch+' time(s) (0 means the driver and the app searched alike)');
    L.note('APP_HASH '+geo+': the driver searches with a '+APP_HASH+' MB table; the page\'s workers were sent Hash '+((await hashSeen(b)).join(', ')||'nothing')+' (the gate\'s own worker is one of them)');
    L.say(R.replyMismatch===0&&R.replies.length>0,'TC-LS-077 '+geo+': the driver predicts the app exactly - every king reply the app played ('+R.replies.length+') is the one the driver\'s copy of the app\'s search returned ('+R.replyMismatch+' differ), so no move it plays can be refused by a search it did not foresee',{mismatch:R.replyMismatch,setAside:R.predictedRefused});
    const diff=replies.filter(x=>E.cleanSAN(x.san)!==E.cleanSAN(BOOK[x.ply]||''));
    L.say(diff.length>=1,'TC-LS-055 '+geo+': the defender\'s replies are its own - '+diff.length+' of '+replies.length+' differ from the script\'s move at that ply',replies.map(x=>x.ply+':'+x.san).join(' '));
    L.say(R.mated&&STG.corner!=null&&STG.done===STG.corner,'TC-LS-080 '+geo+': in the engine-defended run the note closes stage 1 ("Stage 1 done. Stage 2 of 2") on exactly the white move after which the king\'s box is first in a corner by the gate\'s own flood (ply '+STG.done+'; gate\'s corner at ply '+STG.corner+'), and the run goes on to mate',STG);
    L.say(R.mated&&R.refused===0,'TC-LS-055 '+geo+': a game that left the book on move 1 still ends in checkmate, with no engine move refused ('+(R.mated?'mate at ply '+R.ply:R.why)+')',R.last);
    L.say(/Flawless/.test(R.last||'')&&(await learnDays(b))===1,'TC-LS-055 '+geo+': the flawless run banks the day whatever its length (ct_learnprog: '+(await learnDays(b))+' day)',R.last);
    await pins(b,geo,'at the mate',demoW);
    if(geo===geos[0])await b.shot('g84-mate-'+geo);
    await b.close();
  }

  // ════════ TC-LS-056: the refusals, at 375x761 ════════
  if(geos[0]){const geo=geos[0];
    const b=await L.launch(L.geoOpts({geo,name:'g84-refuse-'+geo}));await b.open();
    await openPractice(b);await sfInit(b);
    await D.tapBtn(b,/^Hints$/,400);
    const hs=await hintSquares(b);L.say(!!hs&&hs.join(',')==='d4,e5','TC-LS-056 '+geo+': on the book line the hint paints the book move Be5 (d4, e5)',hs);
    await D.tapBtn(b,/^Hints$/,300);
    let g=E.fromFEN('8/8/4k3/8/3BK3/8/4B3/8 w - - 0 1');let K56=null,vb={M:null};
    const p0=await position(b);const nh=await tapMove(b,E,g,bySan(E,g,'Bf6'));const ph=await position(b);
    L.say(/^✗ Bf6 leaves your bishop on f6/.test(nh)&&ph===p0,'TC-LS-056 '+geo+': Bf6, where the king takes the bishop, is refused and the board does not move',nh);
    // TC-LS-063 [#550 HEX-T-15]: a kept move on the book line reads the lesson's own note for it, after the king's answer, and only while the
    // move and the reply are both the book's. Be5 is the book's first move; the note expected is READ from window.CTLESSONS, not typed here.
    {const bn=await b.page.evaluate(()=>{const C=window.CTLESSONS||{};for(const k of Object.keys(C))for(const o of (C[k]||[]))if(o.name==='Two Bishops Mate')return o.notes[0];return null;});
     const be5=bySan(E,g,'Be5');vb=await appVerdict(b,E,X.H,g,be5,null);const nb=await tapMove(b,E,g,be5);const rs=(nb.match(/answers (\S+?)\./)||[])[1];const ng=E.makeMove(g,be5);const rm=rs&&bySan(E,ng,rs);
     L.say(/^✓ Be5/.test(nb)&&!!rm&&!!bn,'TC-LS-063 '+geo+' PRECONDITION the book move Be5 is kept and the king answers with a legal move ('+(rs||'none')+')',nb);
     const onBook=!!rm&&E.cleanSAN(rs)==='Kd7';
     L.say(onBook?(nb.indexOf(String(bn).trim())>0&&nb.indexOf('answers '+rs+'.')<nb.indexOf(String(bn).trim())):(nb.indexOf(String(bn).trim())<0),'TC-LS-063 '+geo+': '+(onBook?'move and reply on the book (Be5 Kd7): the line gives the lesson\'s note for Be5 after the king\'s answer':'the reply left the book ('+rs+'): the book\'s note is NOT shown'),{note:nb,bookNote:bn});
     L.note('TC-LS-063 '+geo+': arm run = '+(onBook?'on-book (note present)':'off-book (note absent)'));
     if(rm){g=E.makeMove(ng,rm);}K56=vb.M;}
    let tested=null,testedAt=null;
    // the loosening move is the one the APP will refuse as looser (or as losing the mate), picked by appVerdict once the app's mate
    // distance K is 4 or less; if no such move exists at this position the next one is tried, so a skip is only ever 'none in the game'
    const before=async(gg,K)=>{if(tested)return null;if(K==null||K>4)return null;let worst=null;
      for(const m of E.getLegal(gg)){const v=await appVerdict(b,E,X.H,gg,m,K);if(v.ok||!(v.why==='looser'||v.why==='lost-mate'))continue;const M=v.M==null?99:v.M;if(!worst||M>worst.M)worst={m,M};}
      if(!worst)return null;
      tested={K,worst:{san:sanOf(E,gg,worst.m),M:worst.M}};
      const pa=await position(b);const n=await tapMove(b,E,gg,worst.m);const pb=await position(b);tested.note=n;tested.same=pa===pb;testedAt={gg,m:worst.m};return null;};
    const R=await driveToMate(b,E,g,2,{beforeMove:before,H:X.H,K:K56});
    L.say(!!tested&&!tested.skip,'TC-LS-056 '+geo+' PRECONDITION the run reached mate in 4 or fewer and found a move that loosens it by 3 or more',tested);
    // TC-LS-063 [#550 HEX-T-15]: the refusal names the king's answer from the app's own search, and that answer is a legal king move in the
    // position after the refused move (checked here with the app's own move code, so the line cannot name a move that is not on the board).
    {const mm=(tested&&tested.note||'').match(/out of the net: after (\S+) the mate is further away/);let legal=false;
     if(mm&&testedAt){const ng=E.makeMove(testedAt.gg,testedAt.m);const rm=bySan(E,ng,mm[1]);legal=!!rm&&ng.board[rm.fr][rm.fc]&&ng.board[rm.fr][rm.fc].t==='k';}
     L.say(!!mm&&legal,'TC-LS-063 '+geo+': the loosening move\'s refusal names where the king goes ("'+(mm?mm[1]:'no reply named')+'"), a legal king move after it',tested&&tested.note);}
    L.say(!!tested&&!tested.skip&&/^✗ .* lets the king out of the net/.test(tested.note||'')&&tested.same,'TC-LS-056 '+geo+': that loosening move ('+(tested&&tested.worst&&tested.worst.san)+', mate in '+(tested&&tested.K)+' -> '+(tested&&tested.worst&&(tested.worst.M===99?'none seen':tested.worst.M))+') is refused and the board does not move',tested&&tested.note);
    L.say(R.mated,'TC-LS-056 '+geo+': after the refusals the run still ends in checkmate ('+(R.mated?'ply '+R.ply:R.why)+')',R.last);
    L.say(/wrong try/i.test(R.last||'')&&(await learnDays(b))===0,'TC-LS-056 '+geo+': a run with a refused move banks nothing (ct_learnprog: '+(await learnDays(b))+' days)',R.last);
    await b.close();
  }
  L.done();
});
