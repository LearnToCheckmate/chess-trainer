'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3', so the app runs its POOLED Stockfish path; the Opera Game
// review comes from the eval cache the review driver seeds, and no assertion here depends on which engine branch searched it.
// gates/regress/369-laptop-review-move-list.js - DSK-07, THE LAPTOP REVIEW MOVE LIST.
//
// WHY [batch 17 LY4, seat B6; jobs/desktop-check-remaining-2026-11-12]: Kunal's Desk pick of 11:39pm EST Sun 15 Nov 2026 on
// questions/B10-REVIEW-WIDE-SPACE, "Move list with grades": "On a laptop the Review page keeps the board at full height and the player bar at
// the foot of the right column; above the bar the right column shows every move with its grade mark and evaluation, a note under each graded
// move, tap a move to jump; and a switch lets him show only the key moments instead of the full list." Until this build the right column
// ended at the bottom player bar 409px down a 1080 window, with 620px of empty column under it (measured on d9da8c73's tree).
//
// WHAT IT READS: the bundle under test (CT_APP), the Opera Game reviewed (drive/review.js), at 1920x1080, 1440x900 and 1280x600 (his laptop
// sizes), and for absence at 761x375 (his phone turned sideways: a sideways Review with no room) and kunal761 (his phone upright).
// NOT THE SAME OBJECT TWICE: the list's current move is checked against rev-move-line and the counter (rev-count), which are drawn by other
// code; the key rows are checked against the GRADE each row prints (the six key grades and no others), and against the domain: the Opera Game
// has 33 plies. A note is checked against the sentence the Review shows under that move when the board is on it (rev-why-txt).
// ASSERT PRESENCE BEFORE ABSENCE: the two phone lines first assert the sideways / upright Review was reached.
// RE-KEYED [#557, batch 18, seat B20; LY40, jobs/review-on-ipad-sideways-and-computer-2026-12-23, his A on question 285]: (a) read 'under the move strip' and 'the bar within 8 of
// the foot'. The strip is gone where the list shows (the moves are written once), the column ends with the one row of buttons RV42 put under the bottom player's bar, and that row
// ends 12 over the edge (LY39). (c) and (e) read the move and its sentence where sideways Review writes them since RV42: in the white bubble (rev-side-bubble-head and -txt).
// CONTROL-RECORD: 37ab30cb 2026-12-14 total=52 red=36 scope=trial:292011995a53 how=LY4 (batch 17, B6), THE SUBJECT REMOVED: today's app.js (c8688f8c's tree before DSK-07, no move list) - every TC-369a..f line red at 1920x1080, 1440x900 and 1280x600, and TC-369g's in-list line; the page-scroll line and the phone absence lines (TC-369h) green there by design; the DSK-07 tree 55/0 on trial d79b4e7ea101
// CONTROL-RECORD: 37ab30cb 2026-12-14 total=55 red=1 scope=trial:d5f66834e04b how=LY4: the DSK-07 tree with the 600-tall condition removed (_dskRevList=wide), so the list also draws on a phone turned sideways - TC-369h red at 761x375 alone
const L=require('../lib');const R=require('../drive/review');
const G=(w,h)=>({w,h,safe:'',label:w+'x'+h});
const KEY=['Brilliant','Great','Miss','Inaccuracy','Mistake','Blunder'];
const read=(b)=>b.page.evaluate(()=>{const q=s=>document.querySelector(s);const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return {l:Math.round(r.left),t:Math.round(r.top),r:Math.round(r.right),b:Math.round(r.bottom),w:Math.round(r.width),h:Math.round(r.height)};};
  const rows=[...document.querySelectorAll('[data-ct="rev-list-row"]')].map(el=>({ply:+el.getAttribute('data-ply'),key:el.getAttribute('data-key')==='1',cur:el.getAttribute('data-cur')==='1',
    no:(el.querySelector('[data-ct="rev-list-no"]')||{}).textContent||'',san:(el.querySelector('[data-ct="rev-list-san"]')||{}).textContent||'',grade:((el.querySelector('[data-ct="rev-list-grade"]')||{}).textContent||'').trim(),
    ev:(el.querySelector('[data-ct="rev-list-eval"]')||{}).textContent||'',note:(el.querySelector('[data-ct="rev-list-note"]')||{}).textContent||'',rect:R(el)}));
  const sc=q('[data-ct="rev-list-rows"]');const sw=q('[data-ct="rev-list-switch"]');
  return {vw:innerWidth,vh:innerHeight,docW:document.documentElement.scrollWidth,docH:document.documentElement.scrollHeight,list:R(q('[data-ct="rev-list"]')),rowsBox:R(sc),scH:sc?sc.scrollHeight:0,scC:sc?sc.clientHeight:0,
    mode:(q('[data-ct="rev-list"]')||{getAttribute:()=>null}).getAttribute('data-mode'),strip:R(q('[data-ct="strip-row"]')),graph:R(q('[data-ct="eval-graph"]')),foot:R(q('[data-ct="rev-foot"]')),cards:(()=>{const c=[...document.querySelectorAll('[data-ct="rev-line-card"]')].map(R).filter(x=>x&&x.w>0);return c.length?{n:c.length,b:Math.max(...c.map(x=>x.b))}:null;})(),pbTop:R(q('[data-ct="pbar-top"]')),pbBot:R(q('[data-ct="pbar-bottom"]')),board:R([...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).gridTemplateColumns.trim().split(/\s+/).length===8&&getComputedStyle(d).display==='grid').sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0]),
    count:((q('[data-ct="rev-count"]')||{}).textContent||'').trim(),line:((q('[data-ct="rev-move-line"]')||q('[data-ct="rev-side-bubble-head"]')||{}).textContent||'').trim(),why:((q('[data-ct="rev-why-txt"]')||q('[data-ct="rev-side-bubble-txt"]')||{}).textContent||'').trim(),
    allP:(q('[data-ct="rev-list-all"]')||{getAttribute:()=>null}).getAttribute('aria-pressed'),keyP:(q('[data-ct="rev-list-key"]')||{getAttribute:()=>null}).getAttribute('aria-pressed'),keyLbl:((q('[data-ct="rev-list-key"]')||{}).textContent||''),
    store:(()=>{try{return localStorage.getItem('ct_revlist');}catch(e){return 'ERR';}})(),rows};});
const clickRow=async(b,p)=>{const el=b.page.locator('[data-ct="rev-list-row"][data-ply="'+p+'"]');await el.scrollIntoViewIfNeeded({timeout:4000});const bx=await el.boundingBox();await b.page.mouse.click(bx.x+bx.width/2,bx.y+Math.min(14,bx.height/2));await b.settle(900);};

L.run(async()=>{
  for(const [w,h] of [[1920,1080],[1440,900],[1280,600]]){const tag=w+'x'+h;
    const b=await L.launch({geo:L.geoKey(G(w,h)),name:'g995',store:{ct_pool:'3'}});await b.open();let ok=true;
    try{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,6);await b.settle(1500);}catch(e){ok=false;}
    let m=await read(b);
    L.say(ok&&!!m.pbTop&&!!m.board&&m.pbTop.l>=m.board.r&&/^6\/33$/.test(m.count),tag+': TC-369 PRECONDITION the Opera Game is reviewed sideways at ply 6 of 33, the player bars in the right column ('+JSON.stringify({count:m.count,pbTop:m.pbTop,boardR:m.board&&m.board.r})+')');
    // (a) the list is there and the moves are written once, and the bottom player bar is over the one row of buttons at the foot of the column
    L.say(!!m.list&&!m.strip&&!!m.cards&&!!m.board&&m.list.t>=m.cards.b&&(!m.graph||m.list.t>=m.graph.b)&&m.list.l>=m.board.r,tag+': TC-369a the right column carries the move list, under the best moves and the graph and beside the board, and no strip of the same moves beside it',{list:m.list,strip:m.strip,cards:m.cards,graph:m.graph});
    L.say(!!m.foot&&m.foot.b>=m.vh-13&&m.foot.b<=m.vh-11&&!!m.pbBot&&m.pbBot.b<=m.foot.t&&m.foot.t-m.pbBot.b<=8&&!!m.list&&m.list.b<=m.pbBot.t,tag+': TC-369a the one row of buttons ends 12 over the foot of the window ('+(m.foot&&m.foot.b)+' of '+m.vh+'), the bottom player bar stands on it ('+(m.pbBot&&m.pbBot.b)+' over '+(m.foot&&m.foot.t)+') and the list above that (list ends '+(m.list&&m.list.b)+', bar starts '+(m.pbBot&&m.pbBot.t)+')',{pbBot:m.pbBot,foot:m.foot,list:m.list});
    // (b) every move, with its number, move, grade and evaluation
    L.say(m.mode==='all'&&m.allP==='true'&&m.rows.length===33&&m.rows.every((r,i)=>r.ply===i+1),tag+': TC-369b "All moves" lists all 33 plies of the Opera Game in order ('+m.rows.length+')');
    const bad=m.rows.filter(r=>!/^\d+(\.|…)$/.test(r.no)||!r.san||!r.grade||!/^([+-]\d+\.\d|-?mate)$/.test(r.ev));
    L.say(m.rows.length>0&&bad.length===0,tag+': TC-369b every row shows its move number, the move, its grade and its evaluation',bad.slice(0,3));
    // (c) the current move is the board's move: read against the counter and the move line, which other code draws
    const cur=m.rows.filter(r=>r.cur);
    L.say(cur.length===1&&cur[0].ply===6&&m.line.indexOf(cur[0].san.replace(/[^A-Za-z0-9+#=]/g,''))>=0,tag+': TC-369c exactly one row is current, ply 6, and its move is the one the move line names ('+(cur[0]&&cur[0].san)+' / "'+m.line.slice(0,40)+'")',cur);
    // (d) the key rows are the key grades, and only they carry a note
    const keyRows=m.rows.filter(r=>r.key);const gradeOf=r=>KEY.find(k=>r.grade.indexOf(k)>=0)||null;
    L.say(keyRows.length>0&&m.rows.every(r=>r.key===!!gradeOf(r)),tag+': TC-369d the rows marked key are exactly the rows whose printed grade is Brilliant, Great, Miss, Inaccuracy, Mistake or Blunder ('+keyRows.length+')',m.rows.filter(r=>r.key!==!!gradeOf(r)).map(r=>r.ply+' '+r.grade));
    L.say(keyRows.length>0&&keyRows.every(r=>r.note.trim().length>0)&&m.rows.filter(r=>!r.key).every(r=>!r.note),tag+': TC-369d a note under every key move and under no other',m.rows.filter(r=>r.key!==(r.note.trim().length>0)).map(r=>r.ply+' '+r.grade+' "'+r.note+'"'));
    // (e) a tap jumps: the counter, the move line and the current row follow; and the note is the sentence the board shows at that move
    const tgt=keyRows.find(r=>/Inaccuracy|Mistake|Blunder/.test(r.grade))||keyRows[0];
    if(tgt){await clickRow(b,tgt.ply);await b.settle(1500);m=await read(b);const c2=m.rows.find(r=>r.cur);
      L.say(new RegExp('^'+tgt.ply+'/33$').test(m.count)&&!!c2&&c2.ply===tgt.ply,tag+': TC-369e a tap on '+tgt.no+' '+tgt.san+' takes the board there (counter '+m.count+', current row '+(c2&&c2.ply)+')');
      L.say(!!m.why&&!!tgt.note&&m.why===tgt.note,tag+': TC-369e its note is the sentence the Review shows at that move ("'+tgt.note.slice(0,60)+'" against "'+m.why.slice(0,60)+'")',{note:tgt.note,why:m.why});}
    else L.say(false,tag+': TC-369e no key row to tap (the denominator is empty)');
    // (f) the switch: key moments only, kept on the device, and back
    try{await b.tapCt('rev-list-key',900);}catch(e){}m=await read(b);
    L.say(m.mode==='key'&&m.keyP==='true'&&m.rows.length===keyRows.length&&m.rows.every(r=>r.key&&r.note)&&new RegExp('\\('+keyRows.length+'\\)').test(m.keyLbl),tag+': TC-369f "Key moments" lists only the '+keyRows.length+' key moves, each with its note ('+m.rows.length+' rows)');
    L.say(m.store==='key',tag+': TC-369f the choice is kept on the device (ct_revlist '+m.store+')');
    try{await b.tapCt('rev-list-all',900);}catch(e){}m=await read(b);
    L.say(m.mode==='all'&&m.rows.length===33&&m.store==='all',tag+': TC-369f "All moves" brings the 33 back ('+m.rows.length+', ct_revlist '+m.store+')');
    // (g) the page itself never scrolls; a long list scrolls inside its own box and keeps the current move in view
    L.say(m.docW<=m.vw&&m.docH<=m.vh,tag+': TC-369g the page does not scroll either way ('+m.docW+'x'+m.docH+' in '+m.vw+'x'+m.vh+')');
    try{await R.goPly(b,33);await b.settle(1200);}catch(e){}m=await read(b);const last=m.rows.find(r=>r.cur);
    L.say(!!m.rowsBox&&(m.scH>m.scC?(!!last&&last.ply===33&&last.rect.t>=m.rowsBox.t-1&&last.rect.b<=m.rowsBox.b+1):(!!last&&last.ply===33)),tag+': TC-369g at the last move the list (scrolls '+(m.scH>m.scC)+') shows the current row in its box',{last:last&&last.rect,box:m.rowsBox});
    L.say(b.errs.length===0,tag+': TC-369 zero app errors',b.errs.slice(0,3));await b.close();}
  // ── absence where there is no room: his phone sideways (761x375) and upright (kunal761) ─────────────────────────────────────
  for(const geo of ['w761h375','kunal761']){const b=await L.launch({geo,name:'g995-ph',store:{ct_pool:'3'}});await b.open();let ok=true;
    try{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,6);await b.settle(1200);}catch(e){ok=false;}const m=await read(b);
    L.say(ok&&!!m.pbBot&&!!m.strip&&(geo==='kunal761'||(!!m.board&&!!m.pbTop&&m.pbTop.l>=m.board.r)),geo+': TC-369h PRECONDITION the Review move screen is reached'+(geo==='kunal761'?'':' sideways, the bars in the right column'),{pbBot:m.pbBot,line:m.line.slice(0,30)});
    L.say(!m.list&&m.rows.length===0,geo+': TC-369h no move list where the window is under 600 tall or upright (his phone keeps its Review as it was)');
    L.say(b.errs.length===0,geo+': TC-369h zero app errors',b.errs.slice(0,3));await b.close();}
});
