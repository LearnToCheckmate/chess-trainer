'use strict';
// gates/regress/183-play-short-phone-board-full-width.js - PLAY AGAINST THE COMPUTER ON A SHORT UPRIGHT PHONE: THE EVAL BAR ABOVE, THE
// BOARD THE FULL WIDTH, THE ROWS GIVING WAY (playFit). US-R174 (the Play clause) / TC-R260a..e.
//
// WHY: jobs/short-upright-boards-sized-to-height-2026-11-12 and jobs/every-screen-stays-clean-at-every-phone-width-and-text-size-2026-11-19,
// the Play part, on Kunal's answer to run-question q29 (about 3:01-3:05pm EST Fri 20 Nov 2026, "The run's picks (Recommended)"): Play
// against the computer on the short phones (375x667, 360x640, 320x568 at normal text), live and finished, gets the eval bar ABOVE the
// board and a FULL-WIDTH board, the player bars thinner and, on 320x568, the move list behind its Moves button - as Review does. It
// REVERSES his 11 Nov 2026 pick a35 (the bar beside the board on short screens), on his own word. Before it, those boards were 353, 338
// and 298 wide, 20px from the left edge and 2px from the right (trial a5a69f3a4462 of 54754943).
// WHAT IT READS: the bundle under test (CT_APP), vs Pip at 4 plies (drive/play cpu-4ply) and the same game resigned (cpu-resigned), at
// 375x667, 360x640, 320x568 (no insets) and his 375x761 (insets 51,31) to show the tall phone unchanged. The board by its 8-column grid;
// the rows by their hooks (eval-bar-h, eval-bar-v, pbar-top, pbar-bottom, moves-panel, play-toolbar), all older than this build except
// the panel's data-sheet, which is why (e) also reads the panel's painted visibility and its words, not only the attribute.
// WHAT IT ASSERTS:
//  a  the board is the full width: left and right gaps to the screen 1.5px or less
//  b  the eval bar is the horizontal one, between the top player bar and the board; no bar beside the board
//  c  the rows stack in order and on screen: top bar, eval bar, board, bottom bar, (move list,) button row ending inside the screen
//  d  his 375x761 is unchanged: board 375 at top 140.5 and the bars 64.5 tall, as on 54754943's tree (trial a5a69f3a4462)
//  e  the move list: on 320x568 it is a sheet (out of the column), closed; Moves opens it with the game's moves in it and closes it,
//     and the board does not move by 0.5px either way; on the other phones it is in the column, shown, under the bottom bar
//  f  (batch 13, after the full suite's gate 130 red at se) A GAME STARTED FROM A SCAN at 320x568 against the computer: with the Moves sheet
//     closed nothing is painted over the board - the centre of every square on ranks 1 to 3 hits that square - and the BEST row (scan-best,
//     the Moves heading of a scanned game) is not painted; Moves opens the sheet with the BEST row in it and closes it again, and the board
//     does not move. On cb86e4dc's parent the BEST row was styled visible inside the closed sheet, floated over ranks 3-2 and took the
//     tap meant for f3 (gate 130 TC-R206d: Qf3-f7 never played). Found by the hit test, not by the row's own visibility alone.
// KNOW ITS LIMIT: one game, two states, four phones at normal text; the text sizes and the other screens are gates 177 and 178's
// (they read play-cpu and play-cpu-resigned in all 32 cells). Headless Chromium, not his phone.
// CONTROL-RECORD: 54754943 2026-11-20 total=55 red=18 scope=trial:a5a69f3a4462 how=batch 13, the tree before playFit (bar beside on the short phones): TC-R260a and b red at 375x667, 360x640 and 320x568 in both states (353, 338 and 298 wide, 20px from the left, eval-bar-v), TC-R260e red at 320x568 (the list in the column, no sheet) - 18; the 375x761 lines, TC-R260d among them, green; the fix's trial a4e4b10faa66 reads 55/0
// CONTROL (pairs, not in the control-audit format): the two Play breaks of gates/pairs/jobs/short-upright-boards-sized-to-height-2026-11-12.json are graded on gates 177/178 by the grading machine; see that job's report line
// CONTROL-RECORD: f853d63e 2026-11-21 total=61 red=3 scope=trial:81d3ffd0b7ba how=batch 13, TC-R260f on 448a848a's bundle (before cb86e4dc): the BEST row floats over the board inside the closed Moves sheet - the ranks 1-3 hit test names scan-best on all seven squares a3..g3 it covers, the row reads visible while closed, and after Moves twice the same seven squares are still covered; the landing bundle 73249bd45e30 reads 61/0
// CONTROL-RECORD: cc278cb4 2026-12-08 total=61 red=6 scope=trial:ff5fa0c02dfb how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): the play moves-panel's marginTop 4:10 changed to 34:40, so on a short phone the board is no longer full width - red: TC-R260a, TC-R260d; CT_SRC the mutant's chess.jsx
// CONTROL-RECORD: b3d5ea0f 2026-12-10 total=61 red=8 scope=trial:425964f38c18 how= #555 B2, the one board height re-key (jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09): THE TREE BEFORE (a33b4ddf's chess.jsx) - TC-R260c red at 375x667, 360x640 and 375x761 in both states (the list under the bottom bar), TC-R260d red at 375x761 (140.5 and bars 64.5); on trial 430548cddc07 (the re-keyed tree) green
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: SOME launches in this file pass ct_pool and the others take the app's own default, so where an engine runs it is the POOLED Stockfish path (or this machine's default) and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Whether each assertion depends on that branch was not judged per launch (gates/audit/engine-branch-stated.sh asks for this line on any gate naming ct_pool).
const L=require('../lib');
const P=require('../drive/play');
const PHONES=[['375x667',{w:375,h:667,safe:'',label:'375x667'}],['360x640',{w:360,h:640,safe:'',label:'360x640'}],['320x568','se'],['375x761','kunal761']];
const read=(b)=>b.page.evaluate(()=>{const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();if(r.width<=0)return null;return {l:Math.round(r.left*100)/100,t:Math.round(r.top*100)/100,r:Math.round(r.right*100)/100,b:Math.round(r.bottom*100)/100,w:Math.round(r.width*100)/100,h:Math.round(r.height*100)/100};};
  const q=s=>document.querySelector('[data-ct="'+s+'"]');
  const grid=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const mp=q('moves-panel');const cs=mp?getComputedStyle(mp):null;
  return {vw:innerWidth,vh:innerHeight,board:R(grid),evH:R(q('eval-bar-h')),evV:R(q('eval-bar-v')),top:R(q('pbar-top')),bot:R(q('pbar-bottom')),tb:R(q('play-toolbar')),
    mp:mp?{rect:R(mp),sheet:mp.getAttribute('data-sheet')==='1',pos:cs.position,vis:cs.visibility,txt:(mp.innerText||'').replace(/\s+/g,' ').trim().slice(0,80)}:null};});
L.run(async()=>{
  for(const [name,geo] of PHONES)for(const st of ['cpu-4ply','cpu-resigned']){const tag=name+' '+(st==='cpu-4ply'?'vs Pip at 4 plies':'resigned');
    const b=await L.launch({geo:L.geoKey(geo),name:'g183-'+name+'-'+st});await b.open();let ok=true;
    try{await P.states[st](b);await b.settle(900);}catch(e){ok=false;L.note(tag+': '+String(e).slice(0,160));}
    const m=await read(b);
    L.say(ok&&!!m.board&&!!m.top&&!!m.bot&&!!m.tb&&!!m.mp,'TC-R260 '+tag+': DENOMINATOR - the state was reached and the board, both player bars, the button row and the move list were found',{ok,board:m.board,mp:!!m.mp});
    if(!m.board||!m.top||!m.bot||!m.tb||!m.mp){await b.close();continue;}
    const gl=m.board.l,gr=m.vw-m.board.r;
    L.say(gl<=1.5&&gl>=-1.5&&gr<=1.5&&gr>=-1.5,'TC-R260a '+tag+': the board is the full width ('+m.board.w+' of '+m.vw+', '+gl+'px from the left and '+Math.round(gr*100)/100+'px from the right)',{board:m.board,vw:m.vw});
    L.say(!!m.evH&&!m.evV&&m.evH.t>=m.top.b-0.5&&m.evH.b<=m.board.t+0.5&&m.evH.w>=m.board.w-1,'TC-R260b '+tag+': the eval bar is the horizontal one, between the top player bar and the board, and none is beside the board',{evH:m.evH,evV:m.evV,top:m.top,board:m.board});
    const inCol=!m.mp.sheet;
    /* RE-KEYED [#555 B2, jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09, his pick docs/run-answers
       build__1796689671409-q18-answer: "Play: the moves box goes above the opponent's bar"]: where the move list is in the column it now sits ABOVE
       the top player bar (was: under the bottom bar), and the buttons follow the bottom bar; where it is a sheet nothing changed. TC-R260d: his
       phone's board is 375 at the one height, 226, with both bars at their floor 46 (the spare is the moves box's and the foot's). */
    const order=m.top.b<=(m.evH?m.evH.t:m.board.t)+0.5&&m.bot.t>=m.board.b-0.5&&(inCol?(m.mp.rect.b<=m.top.t+0.5&&m.tb.t>=m.bot.b-0.5):m.tb.t>=m.bot.b-0.5)&&m.tb.b<=m.vh+0.5;
    L.say(order,'TC-R260c '+tag+': the rows stack in order and on screen (top bar, eval bar, board, bottom bar, '+(inCol?'the move list above the top bar, ':'')+'buttons ending at '+m.tb.b+' of '+m.vh+')',{top:m.top,evH:m.evH,board:m.board,bot:m.bot,mp:m.mp.rect,tb:m.tb});
    if(L.geoIs(geo,375,761))L.say(Math.abs(m.board.w-375)<0.5&&Math.abs(m.board.t-226)<0.5&&Math.abs(m.top.h-46)<0.6&&Math.abs(m.bot.h-46)<0.6&&inCol,'TC-R260d '+tag+': his phone - board '+m.board.w+' at top '+m.board.t+', bars '+m.top.h+' and '+m.bot.h+' (the one height: 375 at 226, 46 and 46; 54754943 had 375 at 140.5, 64.5 and 64.5), the move list in the column',{board:m.board,top:m.top,bot:m.bot,sheet:m.mp.sheet});
    if(L.geoIs(geo,320,568)){
      L.say(m.mp.sheet&&m.mp.pos==='fixed'&&m.mp.vis==='hidden','TC-R260e '+tag+': the move list is behind its Moves button - a sheet out of the column, closed',{mp:m.mp});
      let opened=null,closed=null;
      try{await P.tapBtn(b,/^Moves$/,700);opened=await read(b);await P.tapBtn(b,/^Moves$/,700);closed=await read(b);}catch(e){L.note(tag+': Moves tap: '+String(e).slice(0,140));}
      const same=(x)=>!!x&&!!x.board&&Math.abs(x.board.t-m.board.t)<0.5&&Math.abs(x.board.w-m.board.w)<0.5&&Math.abs(x.board.l-m.board.l)<0.5;
      L.say(!!opened&&opened.mp.vis==='visible'&&/\b1\.\s*e4\b/.test(opened.mp.txt)&&opened.mp.rect.b<=opened.tb.t+0.5&&same(opened),'TC-R260e '+tag+': Moves opens the sheet, with the game\'s moves in it, above the button row, and the board does not move',{mp:opened&&opened.mp,board:opened&&opened.board,before:m.board});
      L.say(!!closed&&closed.mp.vis==='hidden'&&same(closed),'TC-R260e '+tag+': Moves again closes it, and the board does not move',{mp:closed&&closed.mp,board:closed&&closed.board});
    }else L.say(inCol&&m.mp.vis==='visible'&&m.mp.pos!=='fixed'&&/\b1\.\s*e4\b/.test(m.mp.txt),'TC-R260e '+tag+': the move list is in the column, shown, with the game\'s moves',{mp:m.mp});
    const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));L.say(bad.length===0,'TC-R260 '+tag+': no app error',{errs:bad.slice(0,3)});
    await b.close();
  }
  // f. a scanned game at 320x568: nothing over the board while the Moves sheet is closed
  {const SC=require('../drive/scan');const tag='320x568 a game from a scan';
    const b=await L.launch({geo:'se',name:'g183-scan',store:{ct_pool:'3'}});await b.open();let st='';
    try{st=await SC.through(b,{fen:'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',turn:'w',side:'w',kind:'Play',settle:900});await b.settle(1500);}catch(e){st='threw '+String(e).slice(0,120);}
    const hits=()=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;
      const sq=[...g.children].slice(0,64);const r=g.getBoundingClientRect();const bad=[];let n=0;
      for(let i=40;i<64;i++){const q=sq[i].getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);n++;if(!h||!(h===sq[i]||sq[i].contains(h))){const a=h&&h.closest('[data-ct]');bad.push(i+':'+(a?a.getAttribute('data-ct'):(h?h.tagName:'none')));}}
      const bs=document.querySelector('[data-ct="scan-best"]');const br=bs?bs.getBoundingClientRect():null;
      const mp=document.querySelector('[data-ct="moves-panel"]');
      return {n,bad,board:{l:r.left,t:r.top,w:r.width},best:bs?{vis:getComputedStyle(bs).visibility,t:br.top,b:br.bottom,h:br.height}:null,sheet:!!mp&&mp.getAttribute('data-sheet')==='1',mpVis:mp?getComputedStyle(mp).visibility:null};});
    const h0=await hits();
    L.say(st==='ok'&&!!h0&&h0.sheet&&h0.mpVis==='hidden'&&!!h0.best,'TC-R260f '+tag+': DENOMINATOR - the scanned game is on against the computer ('+st+'), the move list is the closed sheet and the BEST row exists',{st,h0});
    L.say(!!h0&&h0.n===24&&h0.bad.length===0,'TC-R260f '+tag+': with the Moves sheet closed nothing is painted over the board - all '+(h0&&h0.n)+' squares of ranks 1 to 3 take their own tap'+(h0&&h0.bad.length?' (NOT: '+h0.bad.slice(0,8).join(', ')+')':''),h0);
    L.say(!!h0&&!!h0.best&&h0.best.vis==='hidden','TC-R260f '+tag+': and the BEST row is not painted while the sheet is closed ('+(h0&&h0.best&&h0.best.vis)+')',h0&&h0.best);
    let h1=null,h2=null;try{await P.tapBtn(b,/^Moves$/,700);h1=await hits();await P.tapBtn(b,/^Moves$/,700);h2=await hits();}catch(e){L.note(tag+': Moves tap: '+String(e).slice(0,140));}
    const same=(x)=>!!x&&!!h0&&Math.abs(x.board.t-h0.board.t)<0.5&&Math.abs(x.board.w-h0.board.w)<0.5&&Math.abs(x.board.l-h0.board.l)<0.5;
    L.say(!!h1&&h1.mpVis==='visible'&&!!h1.best&&h1.best.vis==='visible'&&h1.best.h>0&&same(h1),'TC-R260f '+tag+': Moves opens the sheet with the BEST row in it, and the board does not move',{h1});
    L.say(!!h2&&h2.mpVis==='hidden'&&!!h2.best&&h2.best.vis==='hidden'&&h2.bad.length===0&&same(h2),'TC-R260f '+tag+': Moves again closes it, the BEST row with it, the squares take their taps again, and the board does not move',{h2});
    const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));L.say(bad.length===0,'TC-R260f '+tag+': no app error',{errs:bad.slice(0,3)});
    await b.close();}
},'PLAY-SHORT-PHONE-FULL-WIDTH');
