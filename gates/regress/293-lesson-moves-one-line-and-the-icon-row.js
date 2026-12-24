'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761, 375x761, R19) and the narrowest named screen (se, 320x568): the two ends of the phone range US-INV-01 names, where the lesson's moves line and icon row runs out of room first.
// gates/regress/293-lesson-moves-one-line-and-the-icon-row.js - LESSONS LAID OUT LIKE GAME REVIEW: CLOSE TOP LEFT BESIDE THE NAME, THE MOVES ON
// ONE LINE UNDER THE BOARD (THE COMING MOVES GREYED), THE EXPLANATION, THE ICON ROW AT THE FOOT AND "LESSON N OF M" UNDER IT. TC-R534a..i.
//
// WHY [#554 item 116; jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18, his pick on questions/Q28:
// "I like the buttons. But they should be under the moves list like the other screens. And the moves list should just be one line" (about
// 11:35pm EST Tue 17 Nov 2026) and "This is good." (11:41pm)]. Picture: claude/agents/desk/Q28-v3.png, the middle panel.
// THE DECISIONS WIN WHERE THEY DIFFER FROM THE PICTURE (the orchestrator's ruling orchestrator-B15-Q8-RULING-2026-12-01): the lesson-switching
// triangles are card 70's NavTri (hollow, with a bar, never blue), not the picture's blue ones; the row is icons only (his q1 pick A), so Now
// I'll try it is the hand, its name in aria-label. AT 320 WIDE SEVEN 44px ICONS DO NOT FIT (7x44 + 6x6 + 16 = 360 > 320), so under 360 Flip
// and Analyze are rows in the More sheet and the demo row is five icons; asserted here as the row's order at each width (TC-R534f).
// WHAT IT ASSERTS, at kunal761 and se, Classic and Playful, in the Italian Game's demo at its start, at 2...Nc6 and at its end, and in practice:
//  a  DENOMINATOR the state was reached (the note box names the ply) and every part of the screen exists;
//  b  Close is the top-left control, beside the lesson's name, above the board, at least 44 wide;
//  c  the order top to bottom: the top row, the board, the moves line, the explanation, the icon row. RE-PINNED AT #555 (his q17, run-answers
//     orchestrator-B15-DESK-ANSWERS-Q12-TO-Q19-2026-12-01 part 6: previous and next 'consistent here too and all other places'): the Lesson N of
//     M count and its two triangles are IN THE TOP ROW on every phone (it was the row under the icon row, or the More sheet's first row under
//     700 tall), so c now asserts the count is inside the top row, above the board, and nowhere in the foot;
//  d  the moves are ONE line: the line is at most 32 tall and every move in it shares one top - with, at the demo's end, the whole line
//     (ten moves) in it and wider than the box (so a line allowed to wrap would wrap);
//  e  the coming moves are greyed: in the demo the moves after the current one are drawn darker than the ones played, the current move is
//     the note's move (2...Nc6 at ply 4); in practice no coming move is shown (the line is what he is asked for);
//  f  the icon row, by name, in Q28's order, each at least 44x44 and on the screen;
//  g  the top row's count reads "Lesson 1 of M Italian Game" (the count over the lesson's name, #555), its previous-lesson triangle switched
//     off, both triangles NavTri and not blue; its next triangle opens lesson 2 (a different name, "Lesson 2 of M") and the previous triangle
//     then brings back the Italian Game;
//  h  the board does not move between the demo and practice, and keeps the screen's width (375 at kunal761, 320 at se);
//  i  zero app errors;
//  k  Now I'll try it is the picture's amber (240,180,41) with dark ink, at least 4.5 to 1, in both skins - which also keeps Play the only blue
//     control (card 70; the lead's ruling: it was the theme accent, blue in Classic).
// Plus TC-R534j at kunal761 Classic: a gambit's lesson is the same screen (its top-row count is the Gambits group's own M, not the openings', #555).
// KNOW ITS LIMIT: it drives the Italian Game (and the King's Gambit for j); other lessons share the code path, not this gate's eyes. Sideways
// lessons are not this layout and are not asserted here.
// CONTROL-RECORD: 33b2b008 2026-12-01 total=134 red=121 scope=trial:fcb228ea9ec7 how=#554 item 116: THE TREE BEFORE THE CHANGE (aec6e635's chess.jsx, src cd337accb349: the note box above the board, Now I'll try it and Flip under it, the several-line MOVES box, Close in the foot, no count row) - TC-R534a..g red at both phones and both skins (no top row, no moves line, no count row; Close not first; the row's order), TC-R534j red; TC-R534h and TC-R534i green there, the board being 375 and 320 on that tree too, which is the lead's 'same board as today' check. The fix 134/0 (trial a07b4ad23cc8)
// CONTROL-RECORD: aeb9b703 2026-12-01 total=146 red=133 scope=trial:fcb228ea9ec7 how=#554 item 116, the gate with TC-R534k: THE TREE BEFORE THE CHANGE (aec6e635's chess.jsx, src cd337accb349) - TC-R534a..g, j and k red at both phones and both skins (k: no Now I'll try it in the foot row at kunal761, the theme accent where it is); TC-R534h (board 375 and 320 there too), TC-R534i and practice's e green. The fix 146/0 (trial 342b36f71c61, the merge with 9e2fb486)
// CONTROL-RECORD: 61b1c57e 2026-12-08 total=146 red=61 scope=trial:3543f3d6c339 how=#555 RE-PIN (his q17: Lesson N of M and its triangles are the top row on every phone): THE TREE BEFORE THE RE-PIN (61b1c57e's chess.jsx, src a734220e1f9e: the count row under the icon row at kunal761, the More sheet's first row at se) - TC-R534b, c, g red in every state at both phones and both skins, TC-R534a red at se (no count on the screen with the sheet down), TC-R534j red; h, i, d, e, f, k green. The fixed tree (trial b49424381168) 146/0.
// CONTROL-RECORD: a685175e 2026-12-08 total=75 red=9 scope=trial:dec6371aab95 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18--554-q28.json, run at base 15c04624; the real tree bundle b3e86ff8ef7c passed every checked line): break moves-line-wraps, the moves line is allowed to wrap, so at the demo's end the ten moves run onto a second line - the several-line box he asked to be one line - red: TC-R534d, TC-R534j
// CONTROL-RECORD: a685175e 2026-12-08 total=75 red=9 scope=trial:d0e57c7c1833 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18--554-q28.json, run at base 15c04624; the real tree bundle b3e86ff8ef7c passed every checked line): break icon-row-above-the-moves, the icon row sits just under the board, over the moves and the explanation, instead of at the foot under them - red: TC-R534c, TC-R534j
// CONTROL-RECORD: a685175e 2026-12-08 total=75 red=4 scope=trial:024c25fa75e1 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18--554-q28.json, run at base 15c04624; the real tree bundle b3e86ff8ef7c passed every checked line): break next-lesson-reopens-the-same, the next-lesson triangle reopens the lesson he is on instead of the next one - red: TC-R534g
// CONTROL-RECORD: f36c94f8 2026-12-09 total=38 red=13 scope=env:CT_G293_GEO=kunal761,CT_G293_SKIN=classic how=#555 B2, THE TREE BEFORE q1 (048f2296's chess.jsx, trial 6c20eb607dd4: q17's merged top row, the note box under the board at 48) on the q1 re-key: TC-R534b (no Lesson row under Close's), c (the order: no Lesson row, the explanation 458-533 under the board 48-423), g ('Lesson 1 of 92 Italian Game', not over the group word) in all four states, and j; the fix green
// CONTROL-RECORD: 6a0b9ce6 2026-12-09 total=73 red=2 scope=trial:64cd1168f1af how=#555 B2, the board-max rule (the Lesson row read in the More sheet under 700 tall), CT_G293_GEO=se: the tree before it (7aea262e's chess.jsx) - TC-R534h red in both skins (169/310.9, want 320), 71/2; the fix (trial 6542cbe49cf1) 73/0
// CONTROL-RECORD: 0b7517de 2026-12-16 total=146 red=16 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - (run by seat B4) TC-R534f (the icon row in pick A's order) red at kunal761 and se in both skins in demo-m0, demo-m4, demo-end and practice-m0. Trial 35612533357e 146/0
// CONTROL-RECORD: 1a285998 2026-12-23 total=38 red=5 scope=env:CT_G293_GEO=kunal761,CT_G293_SKIN=classic,trial:32bdcdfefcff how=batch 18 B8, LY21's audit gap 1 (the upright count box is a button with the small arrow that opens the lesson list), the re-key of TC-R534g and TC-R534j to the count's arrow: THE TREE BEFORE (b6eb08c4's chess.jsx) - TC-R534g red in demo-m0, demo-m4, demo-end and practice-m0 (the count reads 'Lesson 1 of 92 Openings', no arrow) and TC-R534j red (the gambit's count the same way); 33/5.
// SELECTOR-OPENED: lesson-close reading=presence B6 batch 17: TC-R534b needs the Close lesson button read through this hook, 44 wide, labelled and first
// SELECTOR-OPENED: lesson-count reading=presence B6 batch 17: TC-R534g matches the count's words (Lesson N of M ...) read through this hook; the inTop/inFoot absence reads sit behind that presence
// SELECTOR-OPENED: lesson-count-row reading=presence B6 batch 17: at 761 tall TC-R534b/c need the count row under the top row (below(top,countRow)); the under-700 fold read (its absence) sits behind that presence on the same hook
// SELECTOR-OPENED: lesson-icon-row reading=presence B6 batch 17: TC-R534a needs the icon row (r.row), and the button checks read its buttons through this hook
// SELECTOR-OPENED: lesson-moves-line reading=presence B6 batch 17: TC-R534a needs the moves line (r.line); the one-line checks read its moves through this hook
// SELECTOR-OPENED: lesson-next-lesson reading=presence B6 batch 17: TC-R534g needs the next triangle's label, icon and 44 width read through this hook
// SELECTOR-OPENED: lesson-prev-lesson reading=presence B6 batch 17: TC-R534g needs the previous triangle disabled on lesson 1 and its icon, read through this hook
// SELECTOR-OPENED: lesson-top reading=presence B6 batch 17: TC-R534a needs the top row (r.top) and the column order starts from it
const L=require('../lib');const D=require('../drive/lesson');const fs=require('fs'),path=require('path');
const src=fs.readFileSync(process.env.CT_SRC||path.join(L.ROOT,'chess.jsx'),'utf8');
const skinIdx=(key)=>{const a=src.indexOf('const SKINS=[');const keys=[...src.slice(a,src.indexOf('\n];',a)).matchAll(/\{ key:'([a-z]+)'/g)].map(m=>m[1]);return keys.indexOf(key);};
const SKIN={classic:{store:{ct_skin:String(skinIdx('classic'))},pro:false},playful:{store:{ct_skin:String(skinIdx('playful'))},pro:true}};
const DEMO7=['Back a move',"Now I'll try it",'Play or pause','Analyze this line','More for this lesson','Flip board','Forward a move']; // RE-KEYED batch 17 LY20 (his q6 = Desk 202 A, pick A): back arrows left, the screen's own buttons, Flip, forward arrows right
const DEMO5=['Back a move',"Now I'll try it",'Play or pause','More for this lesson','Forward a move'];
const PRAC=['Hints','Try again','Analyze this line','More for this lesson','Flip board'];
const SHOTS=process.env.CT_Q116_SHOTS||'';
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return Math.round(((Math.max(x,y)+0.05)/(Math.min(x,y)+0.05))*100)/100;};
const lum=(c)=>{const v=(String(c).match(/[\d.]+/g)||[]).slice(0,3).map(Number).map(x=>x/255).map(x=>x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4));return 0.2126*v[0]+0.7152*v[1]+0.0722*v[2];};
const read=(b)=>b.page.evaluate(()=>{
  const R=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();return {t:Math.round(r.top*10)/10,b:Math.round(r.bottom*10)/10,l:Math.round(r.left*10)/10,r:Math.round(r.right*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10};};
  const q=(s)=>document.querySelector(s);
  const g=[...document.querySelectorAll('div')].find(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));
  const line=q('[data-ct="lesson-moves-line"]');
  const mv=line?[...line.querySelectorAll('[data-lm-ply]')].map(e=>{const r=e.getBoundingClientRect();return {k:+e.getAttribute('data-lm-ply'),st:e.getAttribute('data-lm-state'),san:(e.textContent||'').trim(),top:Math.round(r.top),color:getComputedStyle(e).color};}):[];
  const row=q('[data-ct="lesson-icon-row"]');
  const btns=row?[...row.querySelectorAll('button')].map(x=>({n:x.getAttribute('aria-label')||'',bg:getComputedStyle(x).backgroundColor,ink:getComputedStyle(x).color,...R(x)})):[];
  const prev=q('[data-ct="lesson-prev-lesson"]'),next=q('[data-ct="lesson-next-lesson"]');const inFoot=!!q('[data-ct="lesson-footer"] [data-ct="lesson-count"]');const inTop=!!q('[data-ct="lesson-top"] [data-ct="lesson-count"]')&&!!q('[data-ct="lesson-top"] [data-ct="lesson-prev-lesson"]')&&!!q('[data-ct="lesson-top"] [data-ct="lesson-next-lesson"]');
  const tri=(e)=>{const s=e&&e.querySelector('svg[data-icon]');const p=s&&s.querySelector('polygon');return s?{icon:s.getAttribute('data-icon'),fill:p&&p.getAttribute('fill'),stroke:p&&p.getAttribute('stroke')}:null;};
  const close=q('[data-ct="lesson-close"]');const ctrls=[...document.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(x).visibility!=='hidden';});
  const firstCtl=ctrls.slice().sort((a,b2)=>{const A=a.getBoundingClientRect(),B=b2.getBoundingClientRect();return (Math.round(A.top/8)-Math.round(B.top/8))||(A.left-B.left);})[0];
  return {vw:innerWidth,top:R(q('[data-ct="lesson-top"]')),name:(q('[data-ct="lesson-name"]')||{}).textContent||null,nameR:R(q('[data-ct="lesson-name"]')),close:R(close),closeLab:close&&close.getAttribute('aria-label'),firstIsClose:!!(firstCtl&&firstCtl===close),
    board:R(g),line:R(line),lineSW:line?line.scrollWidth:0,lineCW:line?line.clientWidth:0,mv,note:R(q('[data-ct="lesson-note"]')),noteTxt:(()=>{const bb=q('[data-ct="lesson-bubble"]');if(bb){const mv=((bb.querySelector('[data-ct="lesson-bubble-move"]')||{}).innerText||'').trim(),tx=((bb.querySelector('[data-ct="lesson-bubble-txt"]')||{}).innerText||'').replace(/\s*\n\s*/g,' ').trim();return (mv?mv+(tx?': '+tx:''):tx).slice(0,60);}return ((q('[data-ct="lesson-note"]')||{}).innerText||'').trim().slice(0,60);})() /* RE-KEYED [batch 18 LS13, jobs/the-upright-lesson-note-opens-in-the-review-bubble-2026-12-20]: the bubble's move and note, in the box's shape */,
    row:R(row),btns,inFoot,inTop,fold:innerHeight<700&&!document.querySelector('[data-ct="lesson-count-row"]') /* RE-KEYED [#555 B2, his rule of 9 Dec (the board is always as big as it can be), q14's option B]: under 700 tall the Lesson N of M row is the More sheet's first row again, as on main - so it is read there (g) and the column reads top row | explanation | board (b, c). WAS false (q1 put it under the top row on every phone) */,count:R(q('[data-ct="lesson-count"]')),countRow:R(q('[data-ct="lesson-count-row"]')),countTxt:((q('[data-ct="lesson-count"]')||{}).innerText||'').replace(/\s+/g,' ').trim(),
    prev:prev?{dis:prev.disabled,lab:prev.getAttribute('aria-label'),tri:tri(prev),...R(prev)}:null,next:next?{dis:next.disabled,lab:next.getAttribute('aria-label'),tri:tri(next),...R(next)}:null};});
const notePly=(t)=>{if(/Tap the round play button/.test(t))return 0;const m=String(t).match(/^(\d+)(\.|…)\s*(\S+?)(:|$)/);return m?{p:m[2]==='.'?2*(+m[1])-1:2*(+m[1]),san:m[3]}:null;};
const below=(a,b)=>!!(a&&b)&&b.t>=a.b-0.5;
/* RE-KEYED [#555 B2, his q1 final answer, run-answers build__1796689671409-q1-answer-final-tue-8-dec (Desk question 149 A)]: the q17 merge is
   undone and the text box moves above the board. Top to bottom on an upright phone: the top row (Close and the name), the Lesson N of M row
   (lesson-count-row: previous, 'Lesson N of M' over the GROUP word, next), the explanation (six lines where the room allows), the board, the
   moves line, the room left over, the icon row. So TC-R534b reads the count in its own row under Close's (was centred on Close's line),
   TC-R534c the new order (the count in neither the top row nor the foot), TC-R534g the count over the group word ('Openings', was the
   lesson's name), TC-R534j the gambit's over 'Gambits & Traps', and TC-R534h's width at 320x568 is the 310.88 the three-line box leaves
   (gate 997 TC-R555q1e). WAS (Q28 with q17): the board at 48 under one top row, the explanation under the moves line. */
/* batch 18 LS14 RE-KEY (jobs/upright-lesson-buttons-and-the-lesson-row-sit-right-under-the-board-with-the-moves-line-above-2026-12-20, his C2):
   at 700 tall and up the order is the top row, the note, the MOVES LINE, the board, the icon row, then the Lesson N of M row under it (in the
   foot, not the top row); under 700 tall (fold) it is as before - the note, the board, the moves line, the icon row, the count in the More sheet. */
const orderUp=(r)=>below(r.top,r.note)&&below(r.note,r.line)&&below(r.line,r.board)&&below(r.board,r.row)&&below(r.row,r.countRow)&&inRow(r)&&!r.inTop&&r.inFoot;
const inRow=(r)=>!!r.countRow&&!!r.count&&r.count.t>=r.countRow.t-0.5&&r.count.b<=r.countRow.b+0.5;
L.run(async()=>{
  const GEOS=(process.env.CT_G293_GEO||'kunal761,se').split(','),SKS=(process.env.CT_G293_SKIN||'classic,playful').split(',');   // the pairs file runs one geometry and one skin per situation
  for(const geo of GEOS)for(const sk of SKS){const K=SKIN[sk];
    const b=await L.launch({geo,name:'293',store:K.store,pro:K.pro});const T=geo+' '+sk+' ';const boards={};
    try{await b.open();
      for(const st of ['demo-m0','demo-m4','demo-end','practice-m0']){let r=null,err=null;
        try{await D.states[st](b);await b.settle(700);r=await read(b);}catch(e){err=String(e&&e.message||e).slice(0,140);}
        const t=T+st+': ';const prac=st.startsWith('practice');
        const np=r&&!prac?notePly(r.noteTxt):null;const wantP={'demo-m0':0,'demo-m4':4,'demo-end':10}[st];
        const reached=!!r&&(prac?/Your move/.test(r.noteTxt):(wantP===0?np===0:(np&&np.p===wantP)));
        L.say(reached&&!!(r.top&&r.board&&r.line&&r.note&&r.row&&(r.count||r.fold)),t+'TC-R534a DENOMINATOR the state was reached (note: '+(r&&r.noteTxt)+') and the top row, board, moves line, explanation, icon row and count row all exist'+(err?' '+err:''),r&&{top:!!r.top,board:!!r.board,line:!!r.line,note:!!r.note,row:!!r.row,count:!!r.count,fold:r.fold});
        if(!r)continue;boards[st]=r.board;
        if(SHOTS&&geo==='kunal761'&&sk==='classic'){try{await b.page.screenshot({path:path.join(SHOTS,'554-q116-'+st+'.png')});}catch(e){}}
        L.say(!!r.close&&r.firstIsClose&&r.closeLab==='Close lesson'&&r.close.w>=44&&r.close.l<=12&&!!r.board&&r.close.b<=r.board.t+0.5&&(r.fold||(!!r.count&&inRow(r)&&r.countRow.t>=r.close.b-0.5))&&!!r.nameR&&r.nameR.t>=r.close.t-0.5&&r.nameR.b<=r.close.b+0.5&&r.nameR.l>=r.close.r-0.5&&r.name==='Italian Game',
          t+'TC-R534b Close is the top-left control (first: '+r.firstIsClose+', '+(r.close&&r.close.l+','+r.close.t+' '+r.close.w+'x'+r.close.h)+'), above the board, the name "'+r.name+'" beside it',{close:r.close,name:r.nameR});
        L.say(r.fold?(below(r.top,r.note)&&below(r.note,r.board)&&below(r.board,r.line)&&below(r.line,r.row)&&!r.inTop&&!r.inFoot):orderUp(r),
          t+'TC-R534c top to bottom: top row '+(r.top&&r.top.b)+' | Lesson row '+(r.countRow&&r.countRow.t+'-'+r.countRow.b)+' | explanation '+(r.note&&r.note.t+'-'+r.note.b)+' | board '+(r.board&&r.board.t+'-'+r.board.b)+' | moves line '+(r.line&&r.line.t+'-'+r.line.b)+' | explanation '+(r.note&&r.note.t+'-'+r.note.b)+' | icon row '+(r.row&&r.row.t+'-'+r.row.b)+' | count '+(r.count&&r.count.t+'-'+r.count.b)+' in the top row '+r.inTop+', in the foot '+r.inFoot);
        const tops=[...new Set(r.mv.map(m=>m.top))];
        L.say(!!r.line&&r.line.h<=32&&tops.length<=1,t+'TC-R534d the moves are ONE line ('+(r.line&&r.line.h)+'px tall, ceiling 32; '+r.mv.length+' moves on '+tops.length+' row(s))',{h:r.line&&r.line.h,tops});
        if(st==='demo-end')L.say(r.mv.length===10&&r.lineSW>r.lineCW,t+'TC-R534d ... and at the end the whole line is in it ('+r.mv.length+' of 10 moves), wider than the box ('+r.lineSW+' > '+r.lineCW+'), so a line allowed to wrap would wrap here');
        if(!prac){const cur=r.mv.filter(m=>m.st==='cur'),ahead=r.mv.filter(m=>m.st==='ahead'),past=r.mv.filter(m=>m.st==='past');
          const wantAhead=10-wantP;const curOk=wantP===0?cur.length===0:(cur.length===1&&cur[0].k===wantP&&np&&cur[0].san===np.san);
          const la=ahead.length?Math.max(...ahead.map(m=>lum(m.color))):0,lp=[...past,...cur].length?Math.min(...[...past,...cur].map(m=>lum(m.color))):1;
          L.say(r.mv.length===10&&ahead.length===wantAhead&&curOk&&(ahead.length===0||lp>la*1.8),t+'TC-R534e the coming moves greyed: '+ahead.length+' of '+r.mv.length+' ahead (want '+wantAhead+'), the current move '+(cur[0]?cur[0].san+' at '+cur[0].k:'none')+' (the note: '+(np&&np.san)+'), played lum '+lp.toFixed(3)+' against ahead '+la.toFixed(3),{cur,ahead:ahead.length});}
        else L.say(r.mv.every(m=>m.st!=='ahead'),t+'TC-R534e in practice no coming move is shown ('+r.mv.length+' moves, none ahead)');
        const names=r.btns.map(x=>x.n);const want=prac?PRAC:(r.vw>=360?DEMO7:DEMO5);const ord=names.length===want.length&&want.every((w,i)=>names[i]===w);
        const bad=r.btns.filter((x,i)=>x.w<44||x.h<44||x.l<-0.5||x.r>r.vw+0.5||(i>0&&x.l<r.btns[i-1].r-0.5));   // and none over the one before it (#554: the practice three once ran under Analyze)
        L.say(ord&&bad.length===0,t+'TC-R534f the icon row in pick A\'s order (LY20; want '+want.join(' | ')+'; reads '+names.join(' | ')+'), each at least 44x44 on the screen, none over another ('+r.btns.map(x=>x.w+'x'+x.h).join(', ')+')',{want,bad});
        // g: on a short phone (under 700 tall) the count row is the More sheet's first row (the board is sacred), so it is read there
        if(r.fold){try{await b.page.click('button[aria-label="More for this lesson"]',{timeout:3000});await b.settle(500);const r2=await read(b);r.countTxt=r2.countTxt;r.prev=r2.prev;r.next=r2.next;
          await b.page.mouse.click(8,8);await b.settle(400);}catch(e){L.note(t+'the More sheet: '+String(e).slice(0,120));}}
        if(!prac){const h=r.btns.find(x=>x.n==="Now I'll try it");const cr=h?ratio(h.bg,h.ink):0;
          L.say(!!h&&/^rgb\(240, 180, 41\)$/.test(h.bg)&&cr>=4.5,t+'TC-R534k Now I\'ll try it is the picture\'s amber with dark ink in every skin ('+(h&&h.bg)+' / '+(h&&h.ink)+', '+cr+':1, at least 4.5) - which also keeps Play the only blue (card 70)',h);}
        const nT=r.next&&r.next.tri,pT=r.prev&&r.prev.tri;
        L.say(/^Lesson 1 of \d{2,3}\u25be Openings$/.test(r.countTxt) /* RE-KEYED batch 18 #557 B8 (LY21's gap, the app audit of 23 Dec 2026; his picture C2 draws the arrow): the count is a button that opens the lesson list and carries the small arrow, in the row under the buttons and in the More sheet alike; WAS 'Lesson 1 of M Openings' with no arrow */&&r.name==='Italian Game'&&!!r.prev&&r.prev.dis&&!!r.next&&!r.next.dis&&/^Next lesson: /.test(r.next.lab||'')&&!!nT&&nT.icon==='nav-right'&&nT.fill==='none'&&/^#fff/i.test(nT.stroke||'')&&!!pT&&pT.icon==='nav-left'&&r.next.w>=44,
          t+'TC-R534g (in the Lesson row, over the group word; the name in the top row) "'+r.countTxt+'", previous switched off ('+(r.prev&&r.prev.dis)+'), next "'+(r.next&&r.next.lab)+'", both NavTri, hollow and white ('+JSON.stringify(nT)+')');
      }
      // g: the triangles' targets
      let a=null,c=null,e2=null;try{await D.states['demo-m0'](b);await b.settle(500);a=await read(b);if(a.fold){await b.page.click('button[aria-label="More for this lesson"]');await b.settle(500);a=await read(b);}await b.page.click('[data-ct="lesson-next-lesson"]');await b.settle(1200);
        c=await read(b);
        const gotIt=b.page.locator('button',{hasText:/^Watch the moves/});if(await gotIt.count())await gotIt.first().click({timeout:3000});await b.settle(400);   // the next lesson opens with its intro card up, over the foot
        if(c.fold){await b.page.click('button[aria-label="More for this lesson"]');await b.settle(500);c=await read(b);}
        await b.page.click('[data-ct="lesson-prev-lesson"]',{timeout:3000});await b.settle(1200);e2=await read(b);
        if(e2.fold){const gi2=b.page.locator('button',{hasText:/^Watch the moves/});if(await gi2.count())await gi2.first().click({timeout:3000});await b.settle(400);await b.page.click('button[aria-label="More for this lesson"]');await b.settle(500);e2=await read(b);await b.page.mouse.click(8,8);await b.settle(300);}}catch(e){L.note(T+'triangles: '+String(e).slice(0,160));}
      const M=a&&(a.countTxt.match(/of (\d+)/)||[])[1];
      L.say(!!c&&c.name&&c.name!=='Italian Game'&&new RegExp('^Lesson 2 of '+M+'\\b').test(c.countTxt)&&c.prev&&!c.prev.dis,T+'TC-R534g the next triangle opens the NEXT lesson ("'+(c&&c.name)+'", "'+(c&&c.countTxt)+'"), not the same one, and its previous triangle is switched on');
      L.say(!!e2&&e2.name==='Italian Game'&&/^Lesson 1 of /.test(e2.countTxt),T+'TC-R534g the previous triangle brings back the Italian Game ("'+(e2&&e2.name)+'", "'+(e2&&e2.countTxt)+'")');
      const bw=geo==='se'?320:375;   /* RE-PINNED [#555 B2, his rule of 9 Dec, run-answers build__1796689671409-the-board-is-always-as-big-as-it-can-be-wed-9-dec: "The board size should always be maximized"]: q14's option B - under 700 tall the Lesson N of M row is the More sheet's first row again (as on main), so at 320x568 the lesson board is 320 again (top 144.1, a four-line box) and in the installed 320x568 320 (top 145, three lines), measured on trial 6542cbe49cf1 (was 310.88) */   /* #555 q1: the three-line box above the board at 320x568 */const bs=['demo-m4','demo-end','practice-m0'].map(s=>boards[s]).filter(Boolean);
      L.say(bs.length===3&&bs.every(x=>Math.abs(x.t-bs[0].t)<0.5&&Math.abs(x.w-bs[0].w)<0.5)&&Math.abs(bs[0].w-bw)<=1,T+'TC-R534h the board does not move between the demo and practice and keeps the screen width ('+bs.map(x=>x.t+'/'+x.w).join(', ')+', want width '+bw+')');
      if(geo==='kunal761'&&sk==='classic'){let gr=null;try{await D.states['gambit-demo-end'](b);await b.settle(700);gr=await read(b);}catch(e){L.note(T+'gambit: '+String(e).slice(0,160));}
        if(SHOTS&&gr){try{await b.page.screenshot({path:path.join(SHOTS,'554-q116-gambit-demo-end.png')});}catch(e){}}
        L.say(!!gr&&orderUp(gr)&&gr.name==="King's Gambit"&&new RegExp("^Lesson \\d+ of (\\d+)\u25be Gambits & Traps$").test(gr.countTxt) /* RE-KEYED batch 18 B8: the small arrow, as TC-R534g */&&(gr.countTxt.match(/of (\d+)/)||[])[1]!==((a&&a.countTxt.match(/of (\d+)/))||[])[1]&&!!gr.line&&gr.line.h<=32,T+'TC-R534j a gambit\'s lesson is the same screen, its count the Gambits group\'s own M, not the openings\' ("'+(gr&&gr.name)+'", "'+(gr&&gr.countTxt)+'")');}
      L.say(b.errs.length===0,T+'TC-R534i zero app errors',b.errs.slice(0,3));
    }catch(e){L.say(false,T+'TC-R534 the run reached the lesson ('+String(e).slice(0,140)+')');}
    await b.browser.close();}
});
