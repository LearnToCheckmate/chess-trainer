'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; a lesson's note and board use no engine number here.
// gates/regress/385-lesson-note-bubble.js - UPRIGHT, A LESSON'S NOTE IS THE WHITE BUBBLE OF GAME REVIEW IN THE ROOM ABOVE THE BOARD; ITS CLOSE FOLDS
// IT TO ONE 44 LINE WITH A MORE TAP; THE BOARD STAYS AT 226. TC-R557ln1..ln8.
//
// WHY [#557 LS13, batch 18 B4; jobs/the-upright-lesson-note-opens-in-the-review-bubble-2026-12-20]. His pick 'Yes, as drawn' on picture B (Sat 19
// Dec): "Upright, the lesson's note moves from the dark box into the white bubble, in the room above the board, with the whole note, its tail
// pointing at the move; x closes it to one 44 point line with a more tap. The board stays at 226." The bubble is RV39's look (gate 384); unlike
// Review's it stays INSIDE the room (the rows above hold the lesson's back, menu and lesson arrows, which gate 26 holds unoccluded), so a note longer
// than the room scrolls inside it with a fade. Folded, it stays folded for the rest of the lesson (this build's call: his words do not say; reported).
//
// HOW: drive/lesson's states - demo-m4 (the Italian, four moves into the demo: 2... Nc6), practice-m0 (its practice, move 1) and longnote (the
// back-rank lesson's long note). Lines prefixed with the geometry: kunal761 (375x761), app (his phone from the Home Screen icon), se (320x568).
//  TC-R557ln1 PRECONDITION / DENOMINATOR: the lesson state was reached with its board and a bubble (lesson-bubble) drawn, and no dark box painted.
//  TC-R557ln2 the whole note: demo-m4's bubble reads the move ("2… Nc6") in its header and the note ("Defend e5 and develop."); practice-m0's reads
//             'Your move (White) · 1 of 5'; the bubble's text is shown whole (scrollHeight within its height) or scrolls (overflow-y auto/scroll),
//             with no line clamp in it.
//  TC-R557ln3 the board is never covered: the bubble and its tail end above the board's top (within 0.5) and no square of the top rank hit-tests
//             into the bubble.
//  TC-R557ln4 the tail points at the move: in demo-m4 its centre lies in the c-file (the column of c6, read off the header's SAN, against the
//             board's own squares).
//  TC-R557ln5 the board stays at 226: at kunal761 and in the app the board's top is 226 (within 1) and full width; at se at or above 226; and in
//             every state - bubble open, folded, open again - the board's rectangle is the one the screen opened with (within 0.5).
//  TC-R557ln6 the close folds it: after a tap on × no bubble, one line (lesson-note-line) 44 tall (within 0.5), one text line, a 'more' tap
//             inside it, on screen and above the board; a tap on the line opens the bubble again; folded it stays folded one move on (fwd).
//  TC-R557ln7 a long note (longnote): whole (shown, or scrolling with the fade), the bubble under the top row (3 or more under it) and clear of the
//             board. RE-KEYED [batch 18 LS34, jobs/a-lessons-note-shows-whole-on-his-phone-2026-12-23]: WAS 'inside the room (its top at or under the
//             room's)'. Where a spacer stands between the top row and the room (LS14, LY19) the bubble now grows into it, to 4 under the top row, so
//             a long note's bubble starts above the room's own top; the sign that the note goes on keeps the fade's hook and is its more tap (gate 558).
//  TC-R557ln8 the close is a 44 tap (hit at its centre; with its 44 hit area 44 both ways).
//  and zero app errors.
// NOT COVERED: sideways (LS12's bubble), every lesson phase beyond demo, practice move 1 and the long note (a wrong move's note, Complete!),
// the gallery card, his look on his phone.
// CONTROL-RECORD: 32259210 2026-12-21 total=43 red=9 scope=trial:f913c8e00eba how=#557 LS13 B4, the pairs break 385-lesson-bubble-over-the-board (the bubble 30 into the board): TC-R557ln3 at demo-m4 and ln2/ln7 at practice-m0 and longnote red at kunal761, app and se; the real tree (trial 58b56725d444) 43/0, run-pairs CHECKED
// CONTROL-RECORD: 32259210 2026-12-21 total=43 red=3 scope=trial:2d484b207378 how=#557 LS13 B4, the pairs break 385-folded-note-takes-two-lines (the folded line 64 tall): TC-R557ln6 red at kunal761, app and se
// CONTROL-RECORD: 32259210 2026-12-21 total=43 red=6 scope=trial:28b73a777473 how=#557 LS13 B4, the pairs break 385-lesson-bubble-text-clamped (the bubble's text capped at 40 with no scroll): TC-R557ln7 and one more red at each of kunal761, app and se
// CONTROL-RECORD: 4380fd1d 2026-12-21 total=43 red=9 scope=trial:9074912d4a30 how=#557 LS13 B4 (after his answer A: the bubble's 14.5/19 text, its padding and 7 tail), the pairs break 385-lesson-bubble-over-the-board re-cut: ln3, and ln2/ln7 red at kunal761, app and se; the real tree (trial 7720cd1930b4) 43/0, run-pairs CHECKED
// CONTROL-RECORD: 4380fd1d 2026-12-21 total=43 red=3 scope=trial:0b4a203409fd how=#557 LS13 B4 (after answer A), the pairs break 385-folded-note-takes-two-lines: TC-R557ln6 red at kunal761, app and se
// CONTROL-RECORD: 4380fd1d 2026-12-21 total=43 red=6 scope=trial:3142acb9c446 how=#557 LS13 B4 (after answer A), the pairs break 385-lesson-bubble-text-clamped re-cut: ln7 and one more red at each of kunal761, app and se
const L=require('../lib');const D=require('../drive/lesson');
const GEOS=(process.env.CT_G385_GEOS||'kunal761,app,se').split(',');
const LAUNCH=(geo,name)=>{const s={ct_pool:'3'};return geo==='app'?L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name,store:Object.assign({},L.HOME_SCREEN_APP.store,s)}))):L.launch({geo,name,store:s});};
const READ=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();if(r.width<1&&r.height<1)return null;return {l:r1(r.left),t:r1(r.top),r:r1(r.right),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const q=k=>document.querySelector('[data-ct="'+k+'"]');const bb=q('lesson-bubble'),tx=q('lesson-bubble-txt'),ln=q('lesson-note-line'),note=q('lesson-note');
  const sq=g?[...g.children].slice(0,64).map(R):null;
  let hit=null;if(bb&&sq)hit=sq.slice(0,8).filter(Boolean).map(s=>{const e=document.elementFromPoint(s.l+s.w/2,s.t+Math.min(8,s.h/2));return !!e&&bb.contains(e);}).filter(Boolean).length;
  const tcs=tx?getComputedStyle(tx):null;const clamps=tx?[...tx.querySelectorAll('*')].filter(e=>{const v=getComputedStyle(e).webkitLineClamp;return v&&v!=='none';}).length:null;
  const cl=q('lesson-bubble-close');let clHit=null,clA=null;if(cl){const r=cl.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);clHit=!!e&&cl.contains(e);const a=getComputedStyle(cl,'::after');clA={w:r1(r.width-(parseFloat(a.left)||0)-(parseFloat(a.right)||0)),h:r1(r.height-(parseFloat(a.top)||0)-(parseFloat(a.bottom)||0))};}
  const lt=q('lesson-note-line-txt');const lm=q('lesson-note-line-more');
  // a painted dark box: the room's own background or border
  const ncs=note?getComputedStyle(note):null;const box=!!ncs&&(!/rgba\(0, 0, 0, 0\)|transparent/.test(ncs.backgroundColor)||!/rgba\(0, 0, 0, 0\)/.test(ncs.borderTopColor));
  return {vw:innerWidth,vh:innerHeight,board:R(g),sq,room:R(note),top:R(q('lesson-top')),fade:!!q('lesson-bubble-fade'),bub:R(bb),tail:R(q('lesson-bubble-tail')),move:((q('lesson-bubble-move')||{}).innerText||'').trim(),
    txt:tx?{sh:tx.scrollHeight,ch:tx.clientHeight,oy:tcs.overflowY,text:(tx.innerText||'').replace(/\s+/g,' ').trim(),clamps}:null,hit,clHit,clA,box,
    line:ln?{box:R(ln),lines:lt?(lt.getBoundingClientRect().height<=parseFloat(getComputedStyle(lt).fontSize)*1.7?1:2):null /* one text line: its box under 1.7 font sizes (line-height is 'normal' there) */,lh:lt?lt.getBoundingClientRect().height:null,more:R(lm),moreTxt:lm?(lm.innerText||'').trim():''}:null};};
const same=(a,b)=>!!a&&!!b&&['l','t','w','h'].every(k=>Math.abs(a[k]-b[k])<=0.5);
const clear=m=>!!m.bub&&!!m.board&&m.bub.b<=m.board.t+0.5&&(!m.tail||m.tail.b<=m.board.t+0.5)&&m.hit===0;
const whole=m=>!!m.txt&&(m.txt.sh<=m.txt.ch+1||/auto|scroll/.test(m.txt.oy))&&m.txt.clamps===0;
L.run(async()=>{
  for(const geo of GEOS){const T=geo+': ';const tall=geo!=='se';
    // ── demo-m4: open, fold, reopen, fold one move on
    {const b=await LAUNCH(geo,'g385-'+geo+'-demo');let m=null,f=null,o=null,f2=null,err=null;
      try{await b.open();await D.states['demo-m4'](b);await b.settle(1200);m=await b.page.evaluate(READ);
        await b.page.click('[data-ct="lesson-bubble-close"]');await b.settle(500);f=await b.page.evaluate(READ);
        await b.page.click('[data-ct="lesson-note-line"]');await b.settle(500);o=await b.page.evaluate(READ);
        await b.page.click('[data-ct="lesson-bubble-close"]');await b.settle(400);await D.fwd(b,1);await b.settle(900);f2=await b.page.evaluate(READ);}catch(e){err=String(e).slice(0,200);}
      const ok=!!m&&!!m.board&&!!m.bub&&!m.box;
      L.say(ok,T+'demo-m4: TC-R557ln1 PRECONDITION the demo four moves in, its board, a bubble and no dark box'+(err?' ('+err+')':''),m&&{bub:m.bub,box:m.box,board:m.board});
      if(ok){
        L.say(/^2\S*\s*Nc6$/.test(m.move)&&!!m.txt&&/Defend e5 and develop\./.test(m.txt.text)&&whole(m),T+'demo-m4: TC-R557ln2 the bubble reads "'+m.move+'" over "'+(m.txt&&m.txt.text)+'", whole ('+(m.txt&&(m.txt.sh+' of '+m.txt.ch+', '+m.txt.oy+', '+m.txt.clamps+' clamps'))+')',m.txt);
        L.say(clear(m),T+'demo-m4: TC-R557ln3 the bubble '+m.bub.t+'-'+m.bub.b+' and its tail (to '+(m.tail&&m.tail.b)+') end above the board\'s top '+m.board.t+'; '+m.hit+' top-rank squares hit the bubble',{bub:m.bub,tail:m.tail,board:m.board});
        const c=m.sq&&m.sq[2];const tc=m.tail?(m.tail.l+m.tail.r)/2:null;   /* c6: column 2 of the unflipped board (White at the bottom in this lesson) */
        L.say(!!c&&tc!=null&&tc>=c.l-0.5&&tc<=c.r+0.5,T+'demo-m4: TC-R557ln4 the tail ('+tc+') points at c6\'s column ('+(c&&(c.l+'-'+c.r))+')',{tail:m.tail,c});
        const at226=tall?Math.abs(m.board.t-226)<=1:m.board.t<=227;
        L.say(at226&&Math.abs(m.board.w-m.vw)<=0.5&&same(m.board,f&&f.board)&&same(m.board,o&&o.board)&&same(m.board,f2&&f2.board),T+'demo-m4: TC-R557ln5 the board at '+m.board.t+(tall?' (226 within 1)':' (226 or above)')+', '+m.board.w+' wide, and the same open, folded, open again and folded a move on ('+[f,o,f2].map(x=>x&&x.board&&x.board.t).join(', ')+')',{open:m.board,folded:f&&f.board,reopened:o&&o.board,next:f2&&f2.board});
        const lo=!!f&&!f.bub&&!!f.line&&Math.abs(f.line.box.h-44)<=0.5&&f.line.lines===1&&!!f.line.more&&/^more/.test(f.line.moreTxt)&&f.line.more.l>=f.line.box.l-0.5&&f.line.more.r<=f.line.box.r+0.5&&f.line.box.t>=0&&f.line.box.b<=f.board.t+0.5;
        L.say(lo&&!!o&&!!o.bub&&!o.line&&!!f2&&!f2.bub&&!!f2.line,T+'demo-m4: TC-R557ln6 × folds it to one line ('+(f&&f.line&&(f.line.box.h+' tall, '+f.line.lines+' line, "'+f.line.moreTxt+'"'))+'), a tap on it opens the bubble again ('+!!(o&&o.bub)+'), and folded it stays folded a move on ('+!!(f2&&f2.line&&!f2.bub)+')',{folded:f&&f.line,reopened:!!(o&&o.bub),next:f2&&{bub:!!f2.bub,line:!!f2.line}});
        L.say(m.clHit===true&&!!m.clA&&m.clA.w>=43.5&&m.clA.h>=43.5,T+'demo-m4: TC-R557ln8 the close is hit at its centre and its tap area is '+(m.clA&&(m.clA.w+' x '+m.clA.h)),m.clA);}
      L.say(b.errs.length===0,T+'demo-m4: TC-R557ln zero app errors',b.errs.slice(0,3));await b.close();}
    // ── practice-m0 and longnote
    for(const st of ['practice-m0','longnote']){const b=await LAUNCH(geo,'g385-'+geo+'-'+st);let m=null,err=null;
      try{await b.open();await D.states[st](b);await b.settle(1200);m=await b.page.evaluate(READ);}catch(e){err=String(e).slice(0,200);}
      const ok=!!m&&!!m.board&&!!m.bub&&!m.box;
      L.say(ok,T+st+': TC-R557ln1 PRECONDITION the lesson state, its board, a bubble and no dark box'+(err?' ('+err+')':''),m&&{bub:m.bub,box:m.box});
      if(ok){if(st==='practice-m0')L.say(!!m.txt&&/Your move \(White\) · 1 of 5/.test(m.txt.text)&&whole(m)&&clear(m),T+st+': TC-R557ln2 the bubble reads "'+(m.txt&&m.txt.text)+'", whole, clear of the board ('+m.bub.b+' over '+m.board.t+')',m.txt);
        else L.say(whole(m)&&!!m.txt&&m.txt.text.length>150&&clear(m)&&!!m.room&&!!m.top&&m.bub.t>=m.top.b+3-0.5 /* RE-KEYED [batch 18 LS34]: was m.bub.t>=m.room.t-0.5, inside the room */&&(m.txt.sh>m.txt.ch+1?m.fade:true)&&(tall?Math.abs(m.board.t-226)<=1:true),T+st+': TC-R557ln7 the long note ('+(m.txt&&m.txt.text.length)+' characters) is whole ('+(m.txt&&(m.txt.sh+' of '+m.txt.ch+', '+m.txt.oy))+(m.fade?', with its fade':'')+'), the bubble '+m.bub.t+'-'+m.bub.b+' under the top row (to '+(m.top&&m.top.b)+'; the room from '+(m.room&&m.room.t)+') and clear of the board at '+m.board.t,{bub:m.bub,txt:m.txt,room:m.room,top:m.top,fade:m.fade});}
      L.say(b.errs.length===0,T+st+': TC-R557ln zero app errors',b.errs.slice(0,3));await b.close();}
  }
},'385-lesson-note-bubble');
