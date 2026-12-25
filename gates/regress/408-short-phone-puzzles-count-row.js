'use strict';
// gates/regress/408-short-phone-puzzles-count-row.js - ON A PHONE UNDER 700 TALL, PUZZLES' PREVIOUS, COUNT AND NEXT STAY IN THE ROW UNDER THE
// BUTTONS, THE TOP ROW IS THE ONE HEADER, THE BOARD STAYS FULL WIDTH AND NOTHING SCROLLS. TC-LY24s1..s6.
//
// WHY [batch 18 #557 B2; jobs/one-header-pattern-on-every-screen-take-2-2026-12-20 field answerDesk227_2026_12_20, his own option on Desk 227,
// 8:59pm ET Sun 20 Dec 2026]: "on phones under 700 tall, shrink the task box above the board so Previous, the count and Next stay in the row under
// the buttons and the board stays full width ... measure that it covers the 31 points at 375x667 and 320x568 with no screen scrolling, else a run
// question with pictures rather than shrink the board". On Puzzles the room is the slot above the board (boardAtSlotRef, which kept the board at
// 188 at 320x568 and 226 at 375x667 with the count in the top row): the count row's 50 (44 and its 6) comes out of it whole and the board moves up,
// full width. TACTICS follows (his Desk 230 A: the text box gives the room and scrolls, as on lessons) and is read by TC-LY24t. The DRILL
// follows since his Desk 248 B (TC-LY24d): at 320x568 its task folds to one line with a more tap so the row of types keeps its room.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing asserted depends on the engine.
// WHAT IT READS: the bundle under test (CT_APP), the training puzzle (drive/puzzles 'train', 'train-hint', 'train-fail', 'train-solved'), at
// 375x667 (w375h667) and 320x568 (se), and at 320x568 with the text 1.6 times larger (drive/textscale). Every control by its NAME (aria-label),
// the count by its WORDS, the board as the widest 8-column grid - never by a hook this change added (#432).
//  TC-LY24s1 the count row is under the buttons: 'Previous puzzle' and 'Next puzzle' are under the board and under the Hint button, level, 44
//            tall, with the count 'Puzzle 1 of N' between them; the row ends on screen.
//  TC-LY24s2 the top row is the one header: no Previous or Next puzzle and no count in the top 50px, and 'Puzzles' is there.
//  TC-LY24s3 the space: the count row takes at least 31 under the buttons (its bottom less the Hint row's bottom), the board is the screen's full
//            width, and #root holds its content (no screen scrolling).
//  TC-LY24s4 the board does not move: after a hint, a wrong move and a solve the board's top and width are those of the fresh puzzle (within 0.5),
//            and the screen still does not scroll.
//  TC-LY24s5 a larger text (x1.6 at 320x568): the board stays 320 wide and the screen does not scroll (the row folds into the top row there, as on a
//            tall phone at a larger text, rather than take the board).
//  TC-LY24s6 zero app errors.
//  TC-LY24d1..d5 THE MISTAKES DRILL (his Desk 248 B) at 375x667 and 320x568 - see its block below; CT_G408_DGEOS=- runs none.
//  TC-LY24s7 at 375x568 (short375) the board stays 375 wide and nothing scrolls: the row goes into the top row there (no room under the buttons).
// TACTICS (his Desk 230 A, 11:3xam ET Mon 21 Dec: 'the row goes under the buttons and the text box gives the room (it scrolls, as on lessons)'),
// at 375x667 and 320x568, the Tactics tab's first motif (drive/home 'discover-tactics'):
//  TC-LY24t1 Previous motif and Next motif are under the board and under the Hint button, level, 44 tall, with the count ('Motif 1 of 13', or the
//            shorter '1 of 13' at 320) between them, on screen.
//  TC-LY24t2 the top row is the one header: no motif arrows and no count in the top 50px, and 'Tactics' there.
//  TC-LY24t3 the row takes at least 31 under the buttons, the board is the screen's full width, and #root holds its content.
//  TC-LY24t4 no line of the motif's idea is cut by its box: each line of its text that shows any ink inside the box shows all of it, the box neither
//            scrolls nor fades, and where a line is not shown a more tap ('Show the whole task') is drawn. [RE-KEYED batch 18 B14, LY21's third gap,
//            the app audit of 23 Dec 2026: it read 'it fits its box, or the box scrolls to it', and so passed the faded half of the second line this
//            screen showed at 320x568 on 11 of the 13 motifs. The 13 motifs are gate 433 TC-LY21g3a..c; this is motif 1.]
// The four records cited at 21d39b45 (where this file was named 405, so control-audit read them BAD-RECORD) were re-run at 6eafaeee, after the
// run-head merge (ce2daa92), by the grading machine (both pairs jobs ALL CHECKED, base 6eafaeeed661), and replace them:
// CONTROL-RECORD: 6eafaeee 2026-12-22 total=31 red=6 scope=trial:388ad78fb865 how=batch 18 B2 pairs break count-back-in-the-top-row (557-408-count-back-in-the-top-row.diff, CT_G408_TGEOS=-): TC-LY24s1, s2, s3 red at w375h667 and se; the real tree (eb67bb548a57) 14/14 and 17/17
// CONTROL-RECORD: 6eafaeee 2026-12-22 total=31 red=2 scope=trial:0207c8dfc8ef how=batch 18 B2 pairs break count-in-the-top-row-and-under (CT_G408_TGEOS=-): one line red at w375h667 and one at se (the count in the top row as well as the row under)
// CONTROL-RECORD: 6eafaeee 2026-12-22 total=31 red=1 scope=trial:23e2b475feba how=batch 18 B2 pairs break no-fold-at-larger-text (557-408-no-fold-at-larger-text.diff, CT_G408_TGEOS=-): TC-LY24s5 red at se x1.6 (the board pays for the row)
// CONTROL-RECORD: 6eafaeee 2026-12-22 total=10 red=6 scope=trial:0d33d089b2c4 how=batch 18 B2 pairs break tactics-count-back-in-the-top-row (557-408-tactics-count-back-in-the-top-row.diff, CT_G408_GEOS=-): TC-LY24t1, t2, t3 red at w375h667 and se; the real tree (e5d90d03725c) 5/5 and 5/5
// CONTROL-RECORD: 6eafaeee 2026-12-22 total=10 red=1 scope=trial:71476cc9b2ba how=batch 18 B2 pairs break tactics-idea-box-clips (557-408-tactics-idea-box-clips.diff, CT_G408_GEOS=-): TC-LY24t4 red at se (the idea clipped, not scrolled)
// CONTROL-RECORD: 6eafaeee 2026-12-22 total=10 red=4 scope=trial:189205c4ddfb how=batch 18 B2 pairs break tactics-fit-ignores-the-count-row (CT_G408_GEOS=-): two lines red at w375h667 and two at se (the board sized as if the count row took no room)
// CONTROL-RECORD: 19eb9dd2 2026-12-23 total=13 red=4 scope=trial:3ca5e3f14dee how=batch 18 B2 pairs break drill-count-back-in-the-top-row (557-408-drill-count-back-in-the-top-row.diff; the drill job's checked lines): 1 red at 375x667 and 3 at se (the drill's pair back in the top row on short phones); the real tree (a517aaa62eae) 6/6 and 7/7
// CONTROL-RECORD: 19eb9dd2 2026-12-23 total=13 red=3 scope=trial:0cbc60deaaf4 how=batch 18 B2 pairs break drill-task-never-folds (557-408-drill-task-never-folds.diff; the drill job's checked lines): 3 red at se (the mistakes task keeps its three lines at 320x568, so the row of types loses its room); 375x667 green
// CONTROL-RECORD: 9d31ebe1 2026-12-23 total=34 red=1 scope=trial:6d5ab588b0e4 how=batch 18 B2 pairs break short375-row-takes-the-board (557-408-short375-row-takes-the-board.diff; the Puzzles job's checked lines): TC-LY24s7 red at short375 (375x568: the row stays under the buttons and the board pays for it); the real tree (56f76a8d6383) 14/14, 17/17 and 3/3
const L=require('../lib');const Z=require('../drive/puzzles');const H=require('../drive/home');const TS=require('../drive/textscale');
const read=(b)=>b.page.evaluate(()=>{
  const R=e=>{const q=e.getBoundingClientRect();return {l:Math.round(q.left*10)/10,r:Math.round(q.right*10)/10,t:Math.round(q.top*10)/10,b:Math.round(q.bottom*10)/10,w:Math.round(q.width*10)/10,h:Math.round(q.height*10)/10};};
  const vis=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
  const by=n=>[...document.querySelectorAll('button,[role=button]')].filter(e=>vis(e)&&(e.getAttribute('aria-label')||'')===n).map(R);
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
  /* the count: the smallest painted element whose text starts 'Puzzle N of M' or reads 'N of M' / 'N/M' (the top row's count steps down to fit) */
  const cnt=[...document.querySelectorAll('div,span')].filter(e=>vis(e)&&[...e.childNodes].some(x=>x.nodeType===3)&&/^(Puzzle )?\d+( of |\/)\d+/.test((e.textContent||'').trim())).map(e=>({...R(e),txt:e.textContent.trim().slice(0,40)})).sort((p,q)=>p.w*p.h-q.w*q.h);
  const title=[...document.querySelectorAll('div,span')].filter(e=>vis(e)&&[...e.childNodes].some(x=>x.nodeType===3&&/^Puzzles$/.test(x.textContent.trim()))).map(R).filter(q=>q.t<50);
  const root=document.getElementById('root');
  return {vw:innerWidth,vh:innerHeight,root:[root.scrollHeight,root.clientHeight],board:g?R(g):null,prev:by('Previous puzzle'),next:by('Next puzzle'),hint:by('Hint')[0]||null,cnt,title};});
const GO={train:'train-first','train-solved':'first-solved','train-hint':'first-hint','train-fail':'first-fail'}; /* RE-KEYED batch 18 PZ24 (jobs/novice-opens-with-the-simplest-boards-2026-12-23) */ /* these states on the rank's first puzzle: the count reads number 1 */
L.run(async()=>{
  const GEOS=(process.env.CT_G408_GEOS||'w375h667,se').split(',').filter(x=>x&&x!=='-'&&x!=='short375');   /* short375 names the TC-LY24s7 block only */   /* '-' runs none (Tactics only); CT_G408_TGEOS the same for Tactics */
  for(const geo of GEOS){const base={};
    for(const st of ['train','train-hint','train-fail','train-solved']){const tag=geo+' '+st;
      const b=await L.launch({geo,name:'g408-'+st+'-'+geo,store:{ct_pool:'3'}});await b.open();let ok=true;
      try{await Z.states[GO[st]||st](b);await b.settle(1200);}catch(e){ok=false;L.note(tag+' could not reach the state: '+String(e&&e.message||e).split('\n')[0]);}
      const m=await read(b);
      L.say(ok&&!!m.board&&m.vh<700,'TC-LY24s '+tag+' PRECONDITION the puzzle is up on a phone under 700 tall (board '+(m.board&&(m.board.t+' / '+m.board.w))+', '+m.vw+'x'+m.vh+')',m.board);
      if(st==='train'){
        const pv=m.prev.find(x=>m.board&&x.t>=m.board.b-0.5),nx=m.next.find(x=>m.board&&x.t>=m.board.b-0.5);const h=m.hint;
        const c=m.cnt.find(x=>pv&&nx&&x.l>=pv.r-0.5&&x.r<=nx.l+0.5&&x.t>=pv.t-1&&x.b<=pv.b+1&&/^Puzzle \d+ of \d+/.test(x.txt));
        L.say(!!pv&&!!nx&&!!h&&pv.t>=h.b-0.5&&Math.abs(pv.t-nx.t)<=1&&Math.abs(pv.h-44)<=1&&Math.abs(nx.h-44)<=1&&pv.b<=m.vh+0.5&&!!c,
          'TC-LY24s1 '+tag+' Previous and Next puzzle are under the board ('+(m.board&&m.board.b)+') and the Hint button ('+(h&&h.b)+'), level and 44 tall (prev '+(pv&&(pv.t+' '+pv.w+'x'+pv.h))+', next '+(nx&&nx.t)+'), the count "'+(c&&c.txt)+'" between them, on screen ('+(pv&&pv.b)+' of '+m.vh+')',{prev:m.prev,next:m.next,hint:h,cnt:m.cnt.slice(0,4)});
        const topNav=m.prev.concat(m.next).filter(x=>x.b<=50),topCnt=m.cnt.filter(x=>x.b<=50);
        L.say(topNav.length===0&&topCnt.length===0&&m.title.length===1,'TC-LY24s2 '+tag+' the top row is the one header: '+topNav.length+' puzzle arrows and '+topCnt.length+' counts in it, and the title "Puzzles" '+(m.title.length===1?'there':'missing'),{topNav,topCnt,title:m.title});
        const room=pv&&h?Math.round((pv.b-h.b)*10)/10:null;
        L.say(room!=null&&room>=31&&!!m.board&&Math.abs(m.board.w-m.vw)<=0.6&&m.root[0]<=m.root[1],'TC-LY24s3 '+tag+' the row takes '+room+' under the buttons (at least 31), the board is '+(m.board&&m.board.w)+' of '+m.vw+' wide, and #root holds its content ('+m.root[0]+' of '+m.root[1]+')',{room,board:m.board,root:m.root});
        Object.assign(base,{board:m.board});
      }else{
        const bd=m.board,b0=base.board;
        L.say(!!bd&&!!b0&&Math.abs(bd.t-b0.t)<=0.5&&Math.abs(bd.w-b0.w)<=0.5&&m.root[0]<=m.root[1],'TC-LY24s4 '+tag+' the board is where the fresh puzzle had it ('+(bd&&(bd.t+' / '+bd.w))+', was '+(b0&&(b0.t+' / '+b0.w))+') and the screen does not scroll ('+m.root[0]+' of '+m.root[1]+')',{bd,b0,root:m.root});
      }
      L.say(b.errs.length===0,'TC-LY24s6 '+tag+' zero app errors',b.errs.slice(0,3));
      await b.close();}}
  if(!process.env.CT_G408_GEOS||process.env.CT_G408_GEOS.split(',').includes('se')){const tag='se text x1.6 train';
    const b=await L.launch({geo:'se',name:'g408-x16',store:{ct_pool:'3'}});await TS.install(b,1.6);await b.open();let ok=true;
    try{await Z.states['train-first'](b);await b.settle(2000);}catch(e){ok=false;L.note(tag+': '+String(e&&e.message||e).split('\n')[0]);}
    const m=await read(b);const st=await TS.stats(b);
    L.say(ok&&!!m.board&&st.scaled>=10,'TC-LY24s '+tag+' PRECONDITION the puzzle is up and the text scaler reached '+st.scaled+' elements',st);
    L.say(!!m.board&&Math.abs(m.board.w-m.vw)<=0.6&&m.root[0]<=m.root[1],'TC-LY24s5 '+tag+' the board stays '+(m.board&&m.board.w)+' of '+m.vw+' wide at '+(m.board&&m.board.t)+' and #root holds its content ('+m.root[0]+' of '+m.root[1]+')',{board:m.board,root:m.root});
    L.say(b.errs.length===0,'TC-LY24s6 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  /* TC-LY24s7 [batch 18 B2, LY24/PZ9]: a 375 phone only 568 tall (short375, a 375 phone inside a browser's toolbars) has no room for the row under the
     buttons with the board 375 wide (the board 375 -> 354 on trial cb5f93e73622, gate 211 TC-R344): there the row goes into the top row rather than
     take the board (his Desk 227 'rather than shrink the board', Desk 237 B 'until the row no longer fits'). Read: the board full width, #root holds its
     content, and Previous / Next puzzle are in ONE place (the count row or the top row, never both and never neither). */
  if(!process.env.CT_G408_GEOS||process.env.CT_G408_GEOS.split(',').includes('short375')){const tag='short375 train';
    const b=await L.launch({geo:'short375',name:'g408-short375',store:{ct_pool:'3'}});await b.open();let ok=true;
    try{await Z.states['train-first'](b);await b.settle(1500);}catch(e){ok=false;L.note(tag+': '+String(e&&e.message||e).split('\n')[0]);}
    const m=await read(b);
    const under=m.prev.filter(x=>m.board&&x.t>=m.board.b-0.5).length,top=m.prev.filter(x=>x.b<=50).length;
    L.say(ok&&!!m.board&&m.vh<700,'TC-LY24s '+tag+' PRECONDITION the puzzle is up on a phone under 700 tall ('+m.vw+'x'+m.vh+')',m.board);
    L.say(!!m.board&&Math.abs(m.board.w-m.vw)<=0.6&&m.root[0]<=m.root[1]&&under+top===1,'TC-LY24s7 '+tag+' the board is '+(m.board&&m.board.w)+' of '+m.vw+' wide, #root '+m.root[0]+' of '+m.root[1]+', and Previous puzzle is in one place ('+under+' under the board, '+top+' in the top row)',{board:m.board,root:m.root,under,top});
    L.say(b.errs.length===0,'TC-LY24s6 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  /* THE MISTAKES DRILL [batch 18 B2, his Desk 248 B (the lead's q12, Tue 22 Dec): 'on short phones the mistakes drill matches Puzzles: Previous, the count
     and Next go in the row under the buttons; at 375x667 it fits as is; at 320x568 the task shows one line ending in a more tap that opens the white bubble,
     so the row of mistake types keeps its place; the board stays full size (Desk 244)']. Gate 351's three typed cards (material, fork, material), entered
     from Review as gate 123 does. TC-LY24d1 the pair under the board and the buttons with the count between them, and no card arrow or count in the top
     row; TC-LY24d2 the board full width and #root holds its content; TC-LY24d3 the row of types (All and the two he has cards of, and one faded chip for
     the other seven: RE-KEYED batch 18 DR9, it was ten chips) between the task and the board, each at least 26 tall (DR5); TC-LY24d4 at 320x568 the task is ONE line with a more tap, the tap opens the bubble with the whole task and the board does not move,
     and its close closes it; at 375x667 the task is whole and there is no more tap. */
  {const FENS=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1','4k3/8/8/8/8/8/3Q4/4K3 w - - 0 1'],UCIS=['b2b7','c2c7','d2d7'],TY=['material','fork','material'];
   const rows=FENS.map((f,i)=>({fen:f,uci:UCIS[i],label:'Blunder',played:'Kd1',ts:1791000000000+(3-i)*1000,last:null,why:'w',hint:'h',wc:{g:'Blunder',drop:25},type:TY[i],typeV:1}));
   const rdD=(b)=>b.page.evaluate(()=>{
     const R=e=>{const q=e.getBoundingClientRect();return {l:Math.round(q.left*10)/10,r:Math.round(q.right*10)/10,t:Math.round(q.top*10)/10,b:Math.round(q.bottom*10)/10,w:Math.round(q.width*10)/10,h:Math.round(q.height*10)/10};};
     const vis=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
     const by=n=>[...document.querySelectorAll('button,[role=button]')].filter(e=>vis(e)&&(e.getAttribute('aria-label')||'')===n).map(R);
     const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
     const cnt=[...document.querySelectorAll('div,span,button')].filter(e=>vis(e)&&[...e.childNodes].some(x=>x.nodeType===3)&&/^(Card )?\d+( of |\/)\d+/.test((e.textContent||'').trim())).map(e=>({...R(e),txt:e.textContent.trim().slice(0,40)})).sort((p,q)=>p.w*p.h-q.w*q.h);
     /* the task: the painted element whose own text starts with the target and names the played move; cut = its text is wider than its box */
     const task=[...document.querySelectorAll('div')].filter(e=>vis(e)&&[...e.childNodes].some(x=>x.nodeType===3&&/^(White|Black) to move/.test(x.textContent) /* RE-KEYED batch 18 HM28: the bullseye before the goal is gone, the words stay */)&&/you played Kd1/.test(e.textContent)).map(e=>({...R(e),cut:e.scrollWidth>e.clientWidth+0.5||e.scrollHeight>e.clientHeight+0.5,lines:Math.round(e.getBoundingClientRect().height/parseFloat(getComputedStyle(e).lineHeight||'20'))}));
     const more=by('Show the whole task');
     const chips=[...document.querySelectorAll('[data-ct="pz-type"]')].filter(vis).map(R);   /* gate 351's hook for a chip (an older build's, not this change's) */
     const none=[...document.querySelectorAll('span')].filter(vis).map(e=>/^(\d+) more: none yet$/.exec((e.textContent||'').trim())).find(Boolean);
     const root=document.getElementById('root');
     return {vw:innerWidth,vh:innerHeight,root:[root.scrollHeight,root.clientHeight],board:g?R(g):null,prev:by('Previous card'),next:by('Next card'),hint:by('Hint')[0]||null,cnt,task,more,chips,none:none?+none[1]:0};});
   for(const geo of (process.env.CT_G408_DGEOS||'w375h667,se').split(',').filter(x=>x&&x!=='-')){const tag=geo+' drill';
     const b=await L.launch({geo,name:'g408-drill-'+geo,store:{ct_mymistakes:rows,ct_pool:'3'}});await b.open();let ok=true;
     try{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1500);}catch(e){ok=false;L.note(tag+' could not reach the drill: '+String(e&&e.message||e).split('\n')[0]);}
     const m=await rdD(b);
     L.say(ok&&!!m.board&&m.vh<700&&m.task.length>=1,'TC-LY24d '+tag+' PRECONDITION the mistakes drill is up on a phone under 700 tall with its task (board '+(m.board&&(m.board.t+' / '+m.board.w))+', '+m.task.length+' task)',{board:m.board,task:m.task});
     const pv=m.prev.find(x=>m.board&&x.t>=m.board.b-0.5),nx=m.next.find(x=>m.board&&x.t>=m.board.b-0.5),h=m.hint;
     const c=m.cnt.find(x=>pv&&nx&&x.l>=pv.r-0.5&&x.r<=nx.l+0.5&&x.t>=pv.t-1&&x.b<=pv.b+1);
     const topNav=m.prev.concat(m.next).filter(x=>x.b<=50),topCnt=m.cnt.filter(x=>x.b<=50);
     L.say(!!pv&&!!nx&&!!h&&pv.t>=h.b-0.5&&Math.abs(pv.t-nx.t)<=1&&pv.h>=43.5&&pv.b<=m.vh+0.5&&!!c&&topNav.length===0&&topCnt.length===0,'TC-LY24d1 '+tag+' Previous and Next card are under the board ('+(m.board&&m.board.b)+') and the Hint button ('+(h&&h.b)+'), level (prev '+(pv&&(pv.t+' '+pv.w+'x'+pv.h))+', next '+(nx&&nx.t)+'), the count "'+(c&&c.txt)+'" between them; the top row holds '+topNav.length+' card arrows and '+topCnt.length+' counts',{prev:m.prev,next:m.next,cnt:m.cnt.slice(0,3)});
     L.say(!!m.board&&Math.abs(m.board.w-m.vw)<=0.6&&m.root[0]<=m.root[1],'TC-LY24d2 '+tag+' the board is '+(m.board&&m.board.w)+' of '+m.vw+' wide and #root holds its content ('+m.root[0]+' of '+m.root[1]+')',{board:m.board,root:m.root});
     const tk=m.task[0];
     L.say(m.chips.length===3&&m.none===7&&!!tk&&!!m.board&&m.chips.every(x=>x.h>=25.5&&x.t>=tk.b-0.5&&x.b<=m.board.t+0.5),'TC-LY24d3 '+tag+' the row of types is drawn: '+m.chips.length+' chips (three wanted) and a faded one for the other '+m.none+', each at least 26 tall ('+m.chips.map(x=>x.h).slice(0,3).join(',')+'), between the task (ends '+(tk&&tk.b)+') and the board (from '+(m.board&&m.board.t)+')',m.chips.slice(0,3));
     if(geo==='se'){const one=!!tk&&tk.h<=26,mo=m.more[0];
       L.say(one&&!!tk.cut&&!!mo&&mo.h>=43.5&&mo.l>=0&&mo.r<=m.vw+0.5,'TC-LY24d4 '+tag+' the task is ONE line ('+(tk&&tk.h)+' tall), cut, with a more tap ('+(mo&&(mo.w+'x'+mo.h+' at '+mo.l+'..'+mo.r))+')',{tk,more:m.more});
       const b0=m.board;let bub=null,b1=null,shut=null;
       if(mo){try{await b.page.getByRole('button',{name:'Show the whole task'}).click({timeout:4000});await b.settle(600);
         const r=await b.page.evaluate(()=>{const d=document.querySelector('[role=dialog][aria-label="The task"]');const q=d&&d.getBoundingClientRect();return d?{txt:d.textContent,t:q.top,b:q.bottom,bg:getComputedStyle(d).backgroundColor}:null;});bub=r;b1=(await rdD(b)).board;
         await b.page.getByRole('button',{name:'Close the task'}).click({timeout:4000});await b.settle(500);shut=await b.page.evaluate(()=>!document.querySelector('[role=dialog][aria-label="The task"]'));}catch(e){L.note(tag+' the more tap: '+String(e).slice(0,120));}}
       L.say(!!bub&&/Find the stronger move\.$/.test(bub.txt.trim().replace(/\u2715$/,'').trim())&&/rgb\(245, 243, 238\)/.test(bub.bg)&&!!b1&&!!b0&&Math.abs(b1.t-b0.t)<=0.5&&Math.abs(b1.w-b0.w)<=0.5&&shut===true,'TC-LY24d4 '+tag+' the more tap opens the white bubble with the whole task ('+(bub&&JSON.stringify(bub.txt.slice(0,70)))+', '+(bub&&bub.bg)+'), the board stays ('+(b1&&(b1.t+' / '+b1.w))+'), and its close closes it ('+shut+')',{bub,b0,b1,shut});}
     else L.say(!!tk&&!tk.cut&&m.more.length===0,'TC-LY24d4 '+tag+' the task is whole ('+(tk&&tk.h)+' tall, cut '+(tk&&tk.cut)+') and there is no more tap ('+m.more.length+')',{tk,more:m.more});
     L.say(b.errs.length===0,'TC-LY24d5 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}}
  // TACTICS [his Desk 230 A]
  for(const geo of (process.env.CT_G408_TGEOS||'w375h667,se').split(',').filter(x=>x&&x!=='-')){const tag=geo+' tactics';
    const b=await L.launch({geo,name:'g408-tac-'+geo,store:{ct_pool:'3'}});await b.open();let ok=true;
    try{await H.states['discover-tactics'](b);await b.settle(1500);}catch(e){ok=false;L.note(tag+' could not reach Tactics: '+String(e&&e.message||e).split('\n')[0]);}
    const m=await b.page.evaluate(()=>{
      const R=e=>{const q=e.getBoundingClientRect();return {l:Math.round(q.left*10)/10,r:Math.round(q.right*10)/10,t:Math.round(q.top*10)/10,b:Math.round(q.bottom*10)/10,w:Math.round(q.width*10)/10,h:Math.round(q.height*10)/10};};
      const vis=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
      const by=n=>[...document.querySelectorAll('button,[role=button]')].filter(e=>vis(e)&&(e.getAttribute('aria-label')||'')===n).map(R);
      const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
      const cnt=[...document.querySelectorAll('div,span,button')].filter(e=>vis(e)&&[...e.childNodes].some(x=>x.nodeType===3)&&/^(Motif )?\d+( of |\/)\d+/.test((e.textContent||'').trim())).map(e=>({...R(e),txt:e.textContent.trim().slice(0,40)})).sort((p,q)=>p.w*p.h-q.w*q.h);
      const title=[...document.querySelectorAll('div,span')].filter(e=>vis(e)&&[...e.childNodes].some(x=>x.nodeType===3&&/^Tactics$/.test(x.textContent.trim()))).map(R).filter(q=>q.t<50&&q.b<=50);
      /* the idea: the element whose own text is the first motif's idea; its box: the nearest ancestor with a border and round corners */
      const idea=[...document.querySelectorAll('div')].find(e=>[...e.childNodes].some(x=>x.nodeType===3&&/^White to play\. One knight move hits two things at once\.$/.test(x.textContent.trim())));
      let box=null;for(let x=idea&&idea.parentElement;x&&x!==document.body;x=x.parentElement){const cs=getComputedStyle(x);if(parseFloat(cs.borderTopWidth)>0&&parseFloat(cs.borderTopLeftRadius)>0){box=x;break;}}
      let fit=null;if(idea&&box){const bcs=getComputedStyle(box),bq=box.getBoundingClientRect();const top=bq.top+box.clientTop,bot=top+box.clientHeight;const fs=parseFloat(getComputedStyle(idea).fontSize);const own=[...idea.childNodes].filter(x=>x.nodeType===3).flatMap(n=>{const r=document.createRange();r.selectNodeContents(n);return [...r.getClientRects()];});   /* the lines of its own words, not of the empty float beside them */
        let vt=top,vb=bot;for(let x=idea;x&&x!==box;x=x.parentElement){if(/hidden|auto|scroll|clip/.test(getComputedStyle(x).overflowY)){const r=x.getBoundingClientRect();vt=Math.max(vt,r.top);vb=Math.min(vb,r.bottom);}}
        const seen=[],lines=[];for(const q of own){if(q.width<1||q.height<1)continue;const k=Math.round(q.top);if(seen.includes(k))continue;seen.push(k);const it=q.top+(q.height-fs)/2,ib=q.bottom-(q.height-fs)/2;const v=Math.min(ib,vb)-Math.max(it,vt);lines.push(v<=0.5?'out':(it>=vt-0.5&&ib<=vb+0.5?'whole':'CUT'));}
        const mask=bcs.webkitMaskImage||bcs.maskImage||'none';fit={lines:lines.join(','),scrolls:/auto|scroll/.test(bcs.overflowY)&&box.scrollHeight>box.clientHeight+1,fades:mask!=='none',more:by('Show the whole task').length};
        fit.ok=lines.length>0&&!lines.includes('CUT')&&lines.includes('whole')&&!fit.scrolls&&!fit.fades&&(lines.includes('out')?fit.more===1:fit.more===0);}
      const root=document.getElementById('root');
      return {vw:innerWidth,vh:innerHeight,root:[root.scrollHeight,root.clientHeight],board:g?R(g):null,prev:by('Previous motif'),next:by('Next motif'),hint:by('Hint')[0]||null,cnt,title,fit};});
    L.say(ok&&!!m.board&&m.vh<700,'TC-LY24t '+tag+' PRECONDITION Tactics is up on a phone under 700 tall (board '+(m.board&&(m.board.t+' / '+m.board.w))+')',m.board);
    const pv=m.prev.find(x=>m.board&&x.t>=m.board.b-0.5),nx=m.next.find(x=>m.board&&x.t>=m.board.b-0.5),h=m.hint;
    const c=m.cnt.find(x=>pv&&nx&&x.l>=pv.r-0.5&&x.r<=nx.l+0.5&&x.t>=pv.t-1&&x.b<=pv.b+1);
    L.say(!!pv&&!!nx&&!!h&&pv.t>=h.b-0.5&&Math.abs(pv.t-nx.t)<=1&&Math.abs(pv.h-44)<=1&&Math.abs(nx.h-44)<=1&&pv.b<=m.vh+0.5&&!!c,'TC-LY24t1 '+tag+' Previous and Next motif are under the board ('+(m.board&&m.board.b)+') and the Hint button ('+(h&&h.b)+'), level and 44 tall (prev '+(pv&&(pv.t+' '+pv.w+'x'+pv.h))+'), the count "'+(c&&c.txt)+'" between them, on screen',{prev:m.prev,next:m.next,hint:h,cnt:m.cnt.slice(0,4)});
    const topNav=m.prev.concat(m.next).filter(x=>x.b<=50),topCnt=m.cnt.filter(x=>x.b<=50);
    L.say(topNav.length===0&&topCnt.length===0&&m.title.length>=1,'TC-LY24t2 '+tag+' the top row is the one header: '+topNav.length+' motif arrows and '+topCnt.length+' counts in it, and the title "Tactics" '+(m.title.length?'there':'missing'),{topNav,topCnt,title:m.title});
    const room=pv&&h?Math.round((pv.b-h.b)*10)/10:null;
    L.say(room!=null&&room>=31&&!!m.board&&Math.abs(m.board.w-m.vw)<=0.6&&m.root[0]<=m.root[1],'TC-LY24t3 '+tag+' the row takes '+room+' under the buttons (at least 31), the board is '+(m.board&&m.board.w)+' of '+m.vw+' wide, #root '+m.root[0]+' of '+m.root[1],{room,board:m.board,root:m.root});
    L.say(!!m.fit&&m.fit.ok,'TC-LY24t4 '+tag+' no line of the idea is cut by its box (its lines: '+(m.fit&&m.fit.lines)+'), the box '+(m.fit&&m.fit.scrolls?'SCROLLS':'does not scroll')+' and '+(m.fit&&m.fit.fades?'FADES':'does not fade')+', '+(m.fit&&m.fit.more)+' more tap',m.fit);
    L.say(b.errs.length===0,'TC-LY24s6 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
},'408-short-phone-puzzles-count-row');
