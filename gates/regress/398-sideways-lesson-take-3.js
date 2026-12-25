'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; a lesson's note, board and rows use no engine number here.
// gates/regress/398-sideways-lesson-take-3.js - SIDEWAYS LESSONS AS DRAWN IN TAKE 3: NOTHING OVER THE BOARD, THE NOTE IN REVIEW'S BUBBLE, THE TOP ROW
// AND THE TWO ROWS UNDER THE RIGHT COLUMN. TC-LS12a..i.
//
// WHY [#557 LS12, batch 18 B6; jobs/sideways-lessons-take-3-the-footer-under-the-right-column-the-note-in-the-bubble-and-the-lesson-row-2026-12-20].
// His 'Yes, take 3' on picture 5c (Sat 19 Dec): "The footer sits under the right column only; Close sits beside the lesson's name; the lesson's note
// opens on each move in the Review bubble with the whole note, x to close, and closed it leaves one line under the name that reopens it. Rows: the
// buttons (demo: Back, Try it, Replay, Analyze, More, Flip, Forward; practice: Hint, Retry, Analyze, More, Flip), then Previous, Lesson N of M (tap
// for the list) and Next." Close is LY24's back chevron (his A2 'lessons lose their x', 'Sideways follows the same') and the top row has no house
// (his q3); both are later answers than picture 5c.
//
// HOW: drive/lesson's demo-m4 (the Italian, 2... Nc6) and practice-m0, sideways at 761x375, 667x375, 568x320, 844x390, 812x375 (his phone held
// sideways, the full width) and a laptop 1280x720; upright at his phone (kunal761) to show upright did not move. Lines are prefixed with the size.
// AND HIS PHONE HELD SIDEWAYS AS IT REALLY IS, 812x375+0,21,47,47 [batch 18 B5, the audit's gap of 23 Dec; auditGap_2026_12_23 on the job]: the
// same size with L.launch's realInsets (Chromium reports env(safe-area-inset-*): bottom 21, left 47, right 47, as every notched iPhone held
// sideways does). Every cell above is a bare GEOS key, where env() is 0, and that is why this gate was green over a foot that covered h1 and h2
// on his phone: the foot's fixed left edge was a number that never counted the left inset, and with the inset 0 nothing shows. The cell is
// written 'w812h375+ins' in CT_G398_GEOS and its lines are prefixed '812x375+0,21,47,47 '. The states and the sheets are gate 429's.
//  TC-LS12a PRECONDITION / DENOMINATOR: the lesson state reached sideways - the board, the foot and the note (bubble or line).
//  TC-LS12b nothing crosses the board's edge: the top row, the bubble and its tail, the folded line and the foot (and every button in them) start at
//           or right of the board's right edge, and the h-file squares (h8..h1, the column next to the right column) hit-test to the board's squares.
//  TC-LS12c the top row: the back chevron (aria 'Close lesson', drawn) at the column's left, the lesson's name ('Italian Game') beside it, the menu
//           at its right, each 44x44; one 'Menu and settings' on the page; no Home on the page.
//  TC-LS12d the bubble on the move: demo-m4 reads '2… Nc6' over 'Defend e5 and develop.', practice-m0 'Your move (White) · 1 of 5'; the text whole
//           (or scrolling, never clamped); its top under the top row; its foot inside the column; the tail on its LEFT edge, pointing left, at the
//           height of c6's square (demo, clamped inside the bubble).
//  TC-LS12e × closes it to ONE 44 line under the name, with a 'more' tap; the first card under it moves up 31 (within 1); a tap on the line opens
//           the bubble again; the close is hit at its centre.
//  TC-LS12f the icon row, his list in his order: demo [Back a move, Now I'll try it, Play or pause, Analyze this line, More for this lesson, Flip
//           board, Forward a move] where the foot has 360 (Flip and Analyze in the More sheet under 360, as upright under 360); practice [Hints, Try
//           again, Analyze this line, More for this lesson, Flip board]; every button 44 tall and at least 44 wide, inside the foot, none overlapping.
//  TC-LS12g the lesson row under it: Previous, 'Lesson 1 of 92' over 'Openings', Next - each 44 tall and at least 44 wide, inside the foot, under
//           the icon row; the foot inside the window; a tap on the count opens the list of the group's lessons (this one marked) and a row in it
//           opens that lesson (demo-m4 at 761x375 and 568x320).
//  TC-LS12h the board does not move: its rectangle is the one the tree before measured (each size, both states), and the same open and folded.
//  TC-LS12i upright did not move (kunal761): the board, the top row, the count row, the bubble and the foot at the run branch's rectangles (LS14's).
//  and zero app errors.
// NOT COVERED: the real insets at any size but his phone's (844x390, 761x375 and 667x375 run bare here; gate 429 runs 844x390 and 761x375 with
// them), every lesson phase beyond demo move 4 and practice move 1 (gate 429 walks the demo's first move, its end, practice and Complete!), the
// gallery card, his look on his phone. [Until batch 18 B5 this line read 'the real safe-area insets of a phone held sideways (env() is 0 in
// headless Chromium ...)' - a limit that was written down and was the defect: see the audit's gap above.]
// CONTROL-RECORD: de626a3f 2026-12-21 total=112 red=60 scope=trial:33c52566ddd6 how=#557 LS12 B6, THE TREE BEFORE (85fb27eb's chess.jsx, this gate as at de626a3f): TC-LS12c (no top row in the column: the corner menu only), d (the bubble from the room's foot with its tail down under it), e (the folded line leaves the cards where they were: 0 of 31), f (the old one-row bar: no icon row) and g (no lesson row) red in demo-m4 and practice-m0 at all six sideways sizes; a, b, h, the upright TC-LS12i and every zero-errors line green; the fixed tree (trial 3b1dd4b4d876) 114/0
// CONTROL-RECORD: 944ac928 2026-12-23 total=96 red=2 scope=trial:0a0ce8200107 how=#557 B5, pairs break foot-left-ignores-the-inset, the foot's left edge never counts the left inset (the tree before the audit's gap of 23 Dec): TC-LS12b red at 812x375 with the real insets in demo-m4 and practice-m0 and at no bare size, which is why this gate was green over that fault until it had the cell; CT_G398_GEOS=w812h375+ins,w812h375,w761h375,w568h320,w1280h720 and kunal761 (the real tree, trial d2df6f9e1b83, 96/0)
// CONTROL-RECORD: 944ac928 2026-12-23 total=96 red=10 scope=trial:2943fcb19bae how=#557 B5, pairs break foot-over-the-board, the foot starts at the window's left edge: TC-LS12b red in both states at all five sideways cells; CT_G398_GEOS=w812h375+ins,w812h375,w761h375,w568h320,w1280h720 and kunal761 (the real tree, trial d2df6f9e1b83, 96/0)
const L=require('../lib');const D=require('../drive/lesson');
const SIDE=(process.env.CT_G398_GEOS||'w761h375,w667h375,w568h320,w844h390,w812h375,w812h375+ins,w1280h720').split(',');
const INS='0,21,47,47';   // a notched iPhone held sideways: top 0, bottom 21, left 47, right 47 (L.launch realInsets)
const CELL=s=>{const m=/^(\w+)\+ins$/.exec(s);return m?{geo:m[1],ins:INS}:{geo:s,ins:''};};
const UPRIGHT=process.env.CT_G398_NO_UP?[]:['kunal761'];
// the board as the tree before (85fb27eb, trial 33c52566ddd6) measured it, [left, top, width], the same in demo and practice
const BOARD={w761h375:[3,0,375],w667h375:[3,0,375],w568h320:[3,0,320] /* WB6 (batch 18, B5): was 278 at 21 */,w844h390:[3,0,390],w812h375:[3,0,375],'w812h375+ins':[50,0,375] /* the 47 left inset and the root's 3: b6eb08c4, trial 7988c501ed7a */,w1280h720:null};
// upright at kunal761 (demo-m4): board, lesson-top, lesson-count-row, lesson-bubble, lesson-footer as [l,t,r,b]. RE-PINNED [#557 B6, the merge onto
// the run branch]: LS14 (gate 387, jobs/upright-lesson-buttons-and-the-lesson-row-sit-right-under-the-board-with-the-moves-line-above-2026-12-20)
// moved the count row and the foot into the column under the board and the bubble up on purpose; these are the run branch head's own rectangles
// (0f9ba4d7, trial ea6370048fa3, read by this gate), which the merged tree must hold - LS12 changes nothing upright. Was cnt 0,46,375,90, bub
// 8,163.4,367,216.4, foot 0,706,375,761 (85fb27eb, trial 33c52566ddd6).
const UP={board:[0,226.4,375,601.4],top:[0,2,375,46],cnt:[4,658.9,371,702.9],bub:[8,130.9,367,183.9],foot:[0,600.9,375,702.9]};
const LAUNCH=(geo,name,ins)=>L.launch(Object.assign({geo,name,store:{ct_pool:'3'}},ins?{realInsets:ins}:{}));
const READ=()=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();if(r.width<1&&r.height<1)return null;return {l:r1(r.left),t:r1(r.top),r:r1(r.right),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const vis=e=>{const r=e.getBoundingClientRect();if(r.width<1||r.height<1)return false;const cs=getComputedStyle(e);return cs.visibility!=='hidden'&&cs.display!=='none';};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const q=k=>document.querySelector('[data-ct="'+k+'"]');const sq=g?[...g.children].slice(0,64):[];
  const top=q('lesson-top'),foot=q('lesson-footer'),bub=q('lesson-bubble'),tail=q('lesson-bubble-tail'),line=q('lesson-note-line'),tx=q('lesson-bubble-txt'),irow=q('lesson-icon-row'),crow=q('lesson-count-row');
  const btns=el=>el?[...el.querySelectorAll('button')].filter(vis).map(b=>({a:b.getAttribute('aria-label')||(b.innerText||'').trim(),dis:b.disabled,...R(b)})):[];
  // the h-file: the column of squares nearest the right column (index 7 of each rank on an unflipped board)
  const hfile=[];for(let k=0;k<8;k++){const s=sq[k*8+7];if(!s)continue;const r=s.getBoundingClientRect();const e=document.elementFromPoint(r.right-4,r.top+r.height/2);hfile.push(!!e&&s.contains(e));}
  const tcs=tx?getComputedStyle(tx):null;const clamps=tx?[...tx.querySelectorAll('*')].filter(e=>{const v=getComputedStyle(e).webkitLineClamp;return v&&v!=='none';}).length:0;
  let tb=null;if(tail){const cs=getComputedStyle(tail);tb={rt:cs.borderRightWidth,rc:cs.borderRightColor,top:cs.borderTopColor,side:tail.getAttribute('data-side')};}
  const c6=sq[2*8+2]?R(sq[2*8+2]):null;   // c6: rank 6 is row 2 of the unflipped board, file c column 2
  const cl=q('lesson-bubble-close');let clHit=null;if(cl){const r=cl.getBoundingClientRect();const e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);clHit=!!e&&cl.contains(e);}
  const firstCard=[...document.querySelectorAll('.ctside [data-ct="lesson-plans-fold"], .ctside button')].filter(e=>vis(e)&&!e.closest('[data-ct="lesson-note"]'))[0];
  const menus=[...document.querySelectorAll('button')].filter(b=>vis(b)&&b.getAttribute('aria-label')==='Menu and settings').length;
  const homes=[...document.querySelectorAll('button')].filter(b=>vis(b)&&/^Home$/.test(b.getAttribute('aria-label')||'')).length;
  const back=top?top.querySelector('button[aria-label="Close lesson"]'):null;const nm=q('lesson-name');const mn=top?top.querySelector('button[aria-label="Menu and settings"]'):null;
  const lt=q('lesson-note-line-txt'),lm=q('lesson-note-line-more');
  return {vw:innerWidth,vh:innerHeight,board:R(g),col:R(document.querySelector('.ctside')),top:R(top),foot:R(foot),bub:R(bub),tail:R(tail),tb,line:R(line),
    lineTxt:lt?{h:lt.getBoundingClientRect().height,fs:parseFloat(getComputedStyle(lt).fontSize)}:null,more:lm?(lm.innerText||'').trim():'',
    move:((q('lesson-bubble-move')||{}).innerText||'').trim(),txt:tx?{sh:tx.scrollHeight,ch:tx.clientHeight,oy:tcs.overflowY,text:(tx.innerText||'').replace(/\s+/g,' ').trim(),clamps}:null,
    hfile,c6,clHit,card:R(firstCard),menus,homes,back:back?{svg:!!back.querySelector('svg'),...R(back)}:null,name:nm?{...R(nm),tx:(nm.innerText||'').trim()}:null,menu:R(mn),
    irow:R(irow),crow:R(crow),ib:btns(irow),cb:btns(crow),cntTxt:((q('lesson-count-txt')||{}).innerText||'').replace(/\s+/g,' ').trim(),cntAll:((q('lesson-count')||{}).innerText||'').replace(/\s+/g,' ').trim(),
    sheetAna:!!q('lesson-sheet-analyze'),cnt:R(q('lesson-count-row'))};};
const right=(m,x)=>!!x&&!!m.board&&x.l>=m.board.r-0.5;
const inBox=(x,o)=>!!x&&!!o&&x.l>=o.l-0.5&&x.r<=o.r+0.5&&x.t>=o.t-0.5&&x.b<=o.b+0.5;
const overlap=a=>{for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const p=a[i],q=a[j];if(p.l<q.r-0.5&&q.l<p.r-0.5&&p.t<q.b-0.5&&q.t<p.b-0.5)return p.a+' / '+q.a;}return null;};
const eqR=(a,arr)=>!!a&&!!arr&&Math.abs(a.l-arr[0])<=0.5&&Math.abs(a.t-arr[1])<=0.5&&Math.abs(a.r-arr[2])<=0.5&&Math.abs(a.b-arr[3])<=0.5;
const sameB=(a,b)=>!!a&&!!b&&['l','t','w','h'].every(k=>Math.abs(a[k]-b[k])<=0.5);
const DEMO7=['Back a move',"Now I'll try it",'Play or pause','Analyze this line','More for this lesson','Flip board','Forward a move'];
const DEMO5=['Back a move',"Now I'll try it",'Play or pause','More for this lesson','Forward a move'];
const PRAC=['Hints','Try again','Analyze this line','More for this lesson','Flip board'];
L.run(async()=>{
  for(const geo of SIDE){const PAD=geo==='w1280h720',ROWH=PAD?50:44;   /* RE-KEYED batch 18 LY39 (B20; his A on question 284, 'yes, one right column on every screen with a board'; gate 593): in a window 600 or more tall, an iPad's or a computer's, the two rows are 50 tall and the bubble's room is 132, so the cards move up 88 where they moved 31 */
    const C=CELL(geo);const T=C.geo.replace(/^w(\d+)h(\d+)$/,'$1x$2')+(C.ins?'+'+C.ins:'')+' ';
    for(const st of ['demo-m4','practice-m0']){const b=await LAUNCH(C.geo,'g398-'+C.geo+(C.ins?'-ins':'')+'-'+st,C.ins);let m=null,f=null,o=null,err=null,pick=null,after=null;
      try{await b.open();await D.states[st](b);await b.settle(1200);await b.page.evaluate(()=>{const c=document.querySelector('.ctside');if(c)c.scrollTop=0;});await b.settle(300);m=await b.page.evaluate(READ);
        if(m&&m.bub){await b.page.click('[data-ct="lesson-bubble-close"]');await b.settle(500);f=await b.page.evaluate(READ);
          if(f&&f.line){await b.page.click('[data-ct="lesson-note-line"]');await b.settle(500);o=await b.page.evaluate(READ);}}
        if(st==='demo-m4'&&(geo==='w761h375'||geo==='w568h320')&&m&&m.cb.length===3){await b.page.click('[data-ct="lesson-count"]');await b.settle(600);
          pick=await b.page.evaluate(()=>{const rows=[...document.querySelectorAll('[data-ct="lesson-pick-row"]')];const on=rows.filter(r=>r.getAttribute('data-on')==='1');const r0=on[0]?on[0].getBoundingClientRect():null;
            return {open:!!document.querySelector('[data-ct="lesson-pick"]'),n:rows.length,on:on.map(r=>(r.getAttribute('aria-label')||'')),onVis:!!r0&&r0.top>=0&&r0.bottom<=innerHeight,minH:rows.length?Math.min(...rows.map(r=>r.getBoundingClientRect().height)):0};});
          if(pick&&pick.n>2){await b.page.evaluate(()=>{const r=[...document.querySelectorAll('[data-ct="lesson-pick-row"]')][2];r.scrollIntoView({block:'center'});});await b.settle(200);await b.page.locator('[data-ct="lesson-pick-row"]').nth(2).click();await b.settle(1500);
            after=await b.page.evaluate(()=>({pick:!!document.querySelector('[data-ct="lesson-pick"]'),name:((document.querySelector('[data-ct="lesson-name"]')||{}).innerText||'').trim(),cnt:((document.querySelector('[data-ct="lesson-count-txt"]')||{}).innerText||'').replace(/\s+/g,' ').trim()}));}}
      }catch(e){err=String(e).slice(0,200);}
      const P=T+st+': ';const ok=!!m&&!!m.board&&!!m.foot&&(!!m.bub||!!m.line);
      L.say(ok,P+'TC-LS12a PRECONDITION the sideways lesson is up - the board, the foot and the note (bubble or line)'+(err?' ('+err+')':''),m&&{board:m.board,top:m.top,foot:m.foot,bub:m.bub});
      if(!ok){L.say(b.errs.length===0,P+'TC-LS12 zero app errors',b.errs.slice(0,3));await b.close();continue;}
      // (b) nothing crosses the board's edge
      const parts=[['top row',m.top],['bubble',m.bub],['tail',m.tail],['foot',m.foot],...m.ib.map(x=>[x.a,x]),...m.cb.map(x=>[x.a,x])].concat(f?[['folded line',f.line]]:[]).filter(p=>p[1]);
      const cross=parts.filter(p=>!right(m,p[1])).map(p=>p[0]+'@'+p[1].l);
      L.say(cross.length===0&&m.hfile.length===8&&m.hfile.every(Boolean)&&(!f||(f.hfile.length===8&&f.hfile.every(Boolean))),P+'TC-LS12b nothing crosses the board\'s right edge ('+m.board.r+'): '+(cross.join(', ')||'top row, bubble, tail, foot and '+(m.ib.length+m.cb.length)+' buttons right of it')+'; h8..h1 hit their squares ('+m.hfile.map(x=>x?1:0).join('')+')',{cross,hfile:m.hfile});
      // (c) the top row
      const tr=!!m.back&&m.back.svg&&!!m.name&&!!m.menu&&m.name.tx==='Italian Game'&&m.back.r<=m.name.l+0.5&&m.name.r<=m.menu.l+0.5&&[m.back,m.menu].every(x=>Math.abs(x.w-44)<=0.5&&Math.abs(x.h-44)<=0.5)&&!!m.col&&m.back.l>=m.col.l-0.5&&m.back.l<=m.col.l+8.5&&m.menu.r<=m.col.r+0.5&&m.menu.r>=m.col.r-8.5;
      L.say(tr&&m.menus===1&&m.homes===0,P+'TC-LS12c the top row: back chevron '+(m.back&&(m.back.l+'-'+m.back.r))+', "'+(m.name&&m.name.tx)+'", the menu '+(m.menu&&(m.menu.l+'-'+m.menu.r))+' over the column '+(m.col&&(m.col.l+'-'+m.col.r))+'; '+m.menus+' menu button(s), '+m.homes+' Home',{back:m.back,name:m.name,menu:m.menu,col:m.col,menus:m.menus,homes:m.homes});
      // (d) the bubble
      if(m.bub){const whole=!!m.txt&&(m.txt.sh<=m.txt.ch+1||/auto|scroll/.test(m.txt.oy))&&m.txt.clamps===0;
        const words=st==='demo-m4'?(/^2\S*\s*Nc6$/.test(m.move)&&/Defend e5 and develop\./.test(m.txt&&m.txt.text)):/Your move \(White\) · 1 of 5/.test(m.txt&&m.txt.text);
        const place=!!m.top&&m.bub.t>=m.top.b-0.5&&!!m.col&&m.bub.b<=m.col.b+0.5;
        const tl=!!m.tail&&!!m.tb&&m.tb.side==='left'&&m.tail.r<=m.bub.l+0.5&&m.tail.l<m.bub.l&&parseFloat(m.tb.rt)>0&&m.tail.t>=m.bub.t-0.5&&m.tail.b<=m.bub.b+0.5;
        let aim=true,aimTxt='';if(st==='demo-m4'){const want=Math.max(m.bub.t+10,Math.min(m.bub.b-24,m.c6.t+m.c6.h/2-7))+7;const at=(m.tail.t+m.tail.b)/2;aim=Math.abs(at-want)<=1.5;aimTxt=', tail at '+at+' for c6 at '+(m.c6.t+m.c6.h/2)+' (clamped '+want+')';}
        L.say(words&&whole&&place&&tl&&aim,P+'TC-LS12d the bubble reads "'+m.move+'" / "'+(m.txt&&m.txt.text.slice(0,60))+'", whole ('+(m.txt&&(m.txt.sh+' of '+m.txt.ch+' '+m.txt.oy+', '+m.txt.clamps+' clamps'))+'), at '+m.bub.t+'-'+m.bub.b+' under the top row ('+(m.top&&m.top.b)+') inside the column (to '+(m.col&&m.col.b)+'), its tail on its left '+(m.tail&&(m.tail.l+'-'+m.tail.r))+aimTxt,{bub:m.bub,tail:m.tail,tb:m.tb,c6:m.c6,txt:m.txt});}
      else L.say(false,P+'TC-LS12d the bubble is open when the lesson opens (it is not)',null);
      // (e) the close and the one line
      {const lo=!!f&&!f.bub&&!!f.line&&Math.abs(f.line.h-44)<=0.5&&!!f.lineTxt&&f.lineTxt.h<=f.lineTxt.fs*1.7&&/^more/.test(f.more)&&!!f.top&&f.line.t>=f.top.b-0.5;
        const dy=(m.card&&f&&f.card)?Math.round((m.card.t-f.card.t)*10)/10:null,DY=PAD?88:31;
        L.say(lo&&dy!=null&&Math.abs(dy-DY)<=1&&!!o&&!!o.bub&&!o.line&&m.clHit===true,P+'TC-LS12e × folds it to one line ('+(f&&f.line&&(f.line.t+'-'+f.line.b+', '+f.line.h+' tall, "'+f.more+'"'))+') under the name, the first card moves up '+dy+', a tap on the line opens it again ('+!!(o&&o.bub)+'), the close hit at its centre ('+m.clHit+')',{line:f&&f.line,dy,reopen:!!(o&&o.bub)});}
      // (f) the icon row
      {const fw=m.foot.w;const want=st==='practice-m0'?PRAC:(fw>=360?DEMO7:fw>=310?DEMO7.filter(x=>x!=='Analyze this line')/* LY30 (batch 18): from 310 of foot the row keeps Flip */:DEMO5);const got=m.ib.map(x=>x.a);
        const size=m.ib.every(x=>Math.abs(x.h-ROWH)<=0.5&&x.w>=43.5&&inBox(x,m.foot));const ov=overlap(m.ib);
        L.say(JSON.stringify(got)===JSON.stringify(want)&&size&&!ov,P+'TC-LS12f the icon row (foot '+fw+' wide) is ['+got.join(', ')+'] (want ['+want.join(', ')+']), each '+ROWH+' tall and at least 44 wide inside the foot'+(ov?', OVERLAP '+ov:''),{got,want,ib:m.ib.map(x=>[x.a,x.l,x.w,x.h])});}
      // (g) the lesson row
      {const cb=m.cb;const okRow=cb.length===3&&/^Previous lesson/.test(cb[0].a)&&/^Lesson 1 of \d+, Openings: choose a lesson$/.test(cb[1].a)&&/^Next lesson/.test(cb[2].a)&&cb.every(x=>Math.abs(x.h-ROWH)<=0.5&&x.w>=43.5&&inBox(x,m.foot))&&!overlap(cb)&&!!m.irow&&!!m.crow&&m.crow.t>=m.irow.b-0.5&&/^Lesson 1 of \d+/.test(m.cntTxt)&&/Openings/.test(m.cntAll)&&m.foot.r<=m.vw+0.5&&m.foot.b<=m.vh+0.5&&m.foot.t>=0;
        L.say(okRow,P+'TC-LS12g the lesson row ['+cb.map(x=>x.a.replace(/:.*/,'')+' '+x.w+'x'+x.h).join(', ')+'] reads "'+m.cntAll+'", under the icon row ('+(m.crow&&m.crow.t)+' after '+(m.irow&&m.irow.b)+'), the foot '+m.foot.l+'-'+m.foot.r+' x '+m.foot.t+'-'+m.foot.b+' in the window',{cb,irow:m.irow,crow:m.crow,foot:m.foot});
        if(pick)L.say(pick.open&&pick.n>=10&&pick.on.length===1&&/^1\. Italian Game, this lesson$/.test(pick.on[0])&&pick.onVis&&pick.minH>=43.5&&!!after&&!after.pick&&after.name&&after.name!=='Italian Game'&&/^Lesson 3 of/.test(after.cnt),P+'TC-LS12g a tap on the count opens the list ('+pick.n+' lessons, marked "'+pick.on.join('|')+'", rows at least '+pick.minH+' tall) and its third row opens "'+(after&&after.name)+'" ('+(after&&after.cnt)+')',{pick,after});}
      // (h) the board
      {const want=BOARD[geo];const at=want?(Math.abs(m.board.l-want[0])<=0.5&&Math.abs(m.board.t-want[1])<=0.5&&Math.abs(m.board.w-want[2])<=0.5):true;
        L.say(at&&(!f||sameB(m.board,f.board))&&(!o||sameB(m.board,o.board)),P+'TC-LS12h the board at '+m.board.l+','+m.board.t+' '+m.board.w+' wide'+(want?' (the tree before: '+want.join(',')+')':' (no pin at this size: the same open and folded only)')+', the same folded ('+(f&&f.board&&f.board.t)+') and open again',{board:m.board,want});}
      L.say(b.errs.length===0,P+'TC-LS12 zero app errors',b.errs.slice(0,3));await b.close();}
  }
  for(const geo of UPRIGHT){const b=await LAUNCH(geo,'g398-'+geo);let m=null,err=null;
    try{await b.open();await D.states['demo-m4'](b);await b.settle(1200);m=await b.page.evaluate(READ);}catch(e){err=String(e).slice(0,200);}
    const P=geo+' demo-m4: ';
    L.say(!!m&&!!m.board&&!!m.foot,P+'TC-LS12a PRECONDITION the upright lesson is up'+(err?' ('+err+')':''),m&&{board:m.board,foot:m.foot});
    if(m){const got={board:m.board,top:m.top,cnt:m.cnt,bub:m.bub,foot:m.foot};const bad=Object.keys(UP).filter(k=>!eqR(got[k],UP[k]));
      L.say(bad.length===0,P+'TC-LS12i upright did not move: the board, top row, count row, bubble and foot at the run branch\'s (LS14\'s) rectangles'+(bad.length?' - MOVED: '+bad.map(k=>k+' '+JSON.stringify(got[k])+' (was '+UP[k].join(',')+')').join('; '):''),got);}
    L.say(!!m&&b.errs.length===0,P+'TC-LS12 zero app errors',b.errs.slice(0,3));await b.close();}
},'398-sideways-lesson-take-3');
