'use strict';
// gates/regress/433-after-a-move-the-white-bubble.js - IN TACTICS, PUZZLES AND THE MISTAKES DRILL, WHAT THE APP SAYS AFTER A MOVE OPENS IN THE
// WHITE BUBBLE, POINTING AT THE MOVE, AND NEVER COVERS THE BOARD, A BUTTON OR THE PREVIOUS, COUNT, NEXT ROW. TC-LY26a..k, TC-LY21g3a..c.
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
// first words, '✗ <move>', which the app writes before any engine reply).
// HOW IT FINDS THINGS (#432: never by a hook this change adds): the bubble is THE BOX THAT SAYS THE WORDS - the smallest painted element whose
// text holds them, then the dialog it stands in (role=dialog), else itself; its colour is its own computed background; its tail is its one
// child that sticks out of its box; every control is found by its NAME (aria-label), the count by its WORDS, the board as the widest 8-column
// grid and the 64 squares as its children; the move's square is counted off those squares (the board's own orientation).
// WHAT IT ASSERTS, per screen and size (upright: kunal761 = 375x761 with his insets, se = 320x568; sideways: 812x375 with the real insets
// 0,21,47,47 that a notched iPhone reports, and 812x375 bare), after a WRONG move, after a RIGHT move, and on Tactics after Show answer:
//  TC-LY26a PRECONDITION the screen is up with its board, its task and its buttons, and the move was taken (the words are on screen).
//  TC-LY26b the words are in a WHITE bubble (rgb(245, 243, 238), a dialog) and whole: its text is the message, shown whole or scrolling inside
//           the bubble (overflow-y auto or scroll), with no line clamp.
//  TC-LY26c never the board: no point of any of the 64 squares (centre and four inner corners) hit-tests into the bubble, and the bubble's box
//           and its tail do not overlap the board's rectangle.
//  TC-LY26d never a button or the row: the bubble's box overlaps no named control outside it (the icon row, Previous, the count, Next, Back,
//           the menu), and each of them is still the element under its own centre.
//  TC-LY26e the tail points at the move: upright its centre is in the move's file (the column of the square the move went to); sideways its
//           centre is in the move's rank row, or - where that row is above or below the bubble - at the bubble's end nearest it.
//  TC-LY26f x closes it and the task card is back: after a tap on the close (by its name) the words are gone and the task's first line is the
//           element under its own centre.
//  TC-LY26g the board does not move: its rectangle is the same fresh, with the bubble open and with it closed (within 0.5).
//  TC-LY26h [Tactics, the audit's item a] on a finished card (after Show answer, after its close, and after a right move) the row under the
//           board is Hint (switched off), Show answer (live), Flip (live), each 44 tall where it was; Show answer opens the answer again.
//  TC-LY26i [Tactics, the audit's item b] after a wrong try and then Show answer the wrong try's line is nowhere on screen, and it is still
//           nowhere after the answer is closed.
//  TC-LY26k zero app errors.
//  TC-LY21g3a [LY21's third gap] at 320x568, over ALL 13 motifs: no line of the task is cut by its box (each line box of the task's text that
//           shows any ink inside the box shows all of it), the box does not scroll and does not fade, and no part-line shows at its foot.
//  TC-LY21g3b where the task is longer than the box shows, a more tap (named 'Show the whole task') is drawn inside the box, 44 tall, and over
//           no word of the task; a tap opens the white bubble with the WHOLE task, clear of the board; its close closes it. At 375x761 the
//           task is whole on every motif and there is no more tap.
//  TC-LY21g3c the board does not move between the 13 motifs or when the task opens.
// CT_G433_SCREENS=tactics,puzzles,drill,task and CT_G433_GEOS=kunal761,se,side-ins,side narrow a run (a subset is never the whole gate).
// CT_G433_SHOTS=<dir> also writes a picture of each state read.
const L=require('../lib');const D=require('../drive/lesson');const Z=require('../drive/puzzles');const path=require('path');const fs=require('fs');
const INS='0,21,47,47';
const ALLG=[{k:'kunal761',geo:'kunal761'},{k:'se',geo:'se'},{k:'side-ins',geo:'w812h375',ins:INS,side:true},{k:'side',geo:'w812h375',side:true}];
const ONLYG=(process.env.CT_G433_GEOS||'').split(',').filter(Boolean),ONLYS=(process.env.CT_G433_SCREENS||'').split(',').filter(Boolean);
const SHOTS=process.env.CT_G433_SHOTS||'';if(SHOTS)fs.mkdirSync(SHOTS,{recursive:true});
const WHITE=/^rgb\(245, 243, 238\)$/;
// One reading of the screen. a.says / a.task / a.gone are regular-expression sources.
const READ=(a)=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const shown=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
  const norm=s=>(s||'').replace(/\s+/g,' ').trim();const own=e=>[...e.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent).join('');
  const cross=(p,q)=>!!p&&!!q&&p.l<q.r-0.5&&q.l<p.r-0.5&&p.t<q.b-0.5&&q.t<p.b-0.5;
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&shown(d)).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
  const sqs=g?[...g.children].filter(c=>c.tagName==='DIV').slice(0,64):[];
  /* the box that says the words: the smallest painted element whose text holds them, then the dialog it stands in, else itself */
  let say=null;if(a.says){const re=new RegExp(a.says);let ba=1e12;for(const e of document.querySelectorAll('div,span,b,p')){if(!shown(e)||!re.test(norm(e.textContent)))continue;const q=e.getBoundingClientRect();if(q.width*q.height<ba){ba=q.width*q.height;say=e;}}}
  const box=say?(say.closest('[role=dialog]')||say):null;const bq=box?box.getBoundingClientRect():null;
  let bub=null;if(box){
    const tail=[...box.querySelectorAll('*')].find(e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&((q.top>=bq.bottom-0.5&&q.bottom>bq.bottom+0.5)||(q.right<=bq.left+0.5&&q.left<bq.left-0.5));})||null;
    const sc=[box,...box.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY))||null;
    const clamps=[box,...box.querySelectorAll('*')].filter(e=>{const v=getComputedStyle(e).webkitLineClamp;return v&&v!=='none';}).length;
    const cl=[...box.querySelectorAll('button')].find(e=>/^Close/.test(e.getAttribute('aria-label')||''))||null;let clHit=null;if(cl){const q=cl.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);clHit=!!h&&cl.contains(h);}
    /* the board under it: every square's centre and four inner corners */
    const on=[];sqs.forEach((c,i)=>{const q=c.getBoundingClientRect();const pts=[[q.left+q.width/2,q.top+q.height/2],[q.left+2,q.top+2],[q.right-2,q.top+2],[q.left+2,q.bottom-2],[q.right-2,q.bottom-2]];
      if(pts.some(([x,y])=>{if(x<0||y<0||x>=innerWidth||y>=innerHeight)return false;const h=document.elementFromPoint(x,y);return !!h&&box.contains(h);}))on.push('abcdefgh'[i%8]+(8-Math.floor(i/8)));});   /* named as the grid's cell, not the square's own name (a flipped board's a8 is its h1): only the count matters */
    bub={box:R(box),bg:getComputedStyle(box).backgroundColor,dialog:box.getAttribute('role')==='dialog',label:box.getAttribute('aria-label')||'',text:norm(box.textContent),tail:R(tail),
      sc:sc?{sh:sc.scrollHeight,ch:sc.clientHeight,oy:getComputedStyle(sc).overflowY}:null,clamps,close:cl?{...R(cl),n:cl.getAttribute('aria-label'),hit:clHit}:null,on,
      overBoard:g?(cross(R(box),R(g))||cross(R(tail),R(g))):null};}
  const btns=[...document.querySelectorAll('button,[role=button]')].filter(e=>shown(e)&&!(box&&box.contains(e))).map(e=>{const q=e.getBoundingClientRect();const cx=q.left+q.width/2,cy=q.top+q.height/2;const h=(cx>=0&&cy>=0&&cx<innerWidth&&cy<innerHeight)?document.elementFromPoint(cx,cy):null;let op=1;for(let x=e;x&&x.nodeType===1;x=x.parentElement)op*=+getComputedStyle(x).opacity;
    return {n:e.getAttribute('aria-label')||norm(e.textContent).slice(0,40),...R(e),dis:!!e.disabled||e.getAttribute('aria-disabled')==='true',op:r1(op),hit:!!h&&(h===e||e.contains(h)),under:!!bq&&cross(R(e),R(box))};});
  /* the task: the element whose own text is the task's words; its first line is hit at its centre when nothing covers it */
  let task=null;if(a.task){const re=new RegExp(a.task);const e=[...document.querySelectorAll('div,span')].find(x=>shown(x)&&re.test(norm(own(x))));if(e){const rg=document.createRange();rg.selectNodeContents(e);const f=[...rg.getClientRects()].filter(q=>q.width>1&&q.height>1)[0];let hit=null;if(f){const h=document.elementFromPoint(f.left+Math.min(20,f.width/2),f.top+f.height/2);hit=!!h&&(h===e||e.contains(h)||h.contains(e)&&!(box&&box.contains(h)));}task={...R(e),hit,first:f?{l:r1(f.left),t:r1(f.top),r:r1(f.right),b:r1(f.bottom)}:null};}}
  const gone=a.gone?[...document.querySelectorAll('div,span,b,p')].filter(e=>shown(e)&&new RegExp(a.gone).test(norm(own(e)))).length:null;
  const root=document.getElementById('root');
  return {vw:innerWidth,vh:innerHeight,root:[root.scrollHeight,root.clientHeight],board:R(g),flip:null,sq:sqs.map(R),bub,btns,task,gone};};
const same=(p,q)=>!!p&&!!q&&['l','t','w','h'].every(k=>Math.abs(p[k]-q[k])<=0.5);
const byName=(m,re)=>m.btns.filter(x=>re.test(x.n));
const tapName=async(b,name)=>{const p=await b.page.evaluate((n)=>{const sh=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none')return false;}return true;};
  const e=[...document.querySelectorAll('button,[role=button]')].filter(x=>sh(x)&&(x.getAttribute('aria-label')||'')===n).sort((p,q)=>q.getBoundingClientRect().top-p.getBoundingClientRect().top)[0];if(!e)return null;const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];},name);
  if(!p)return false;await b.page.mouse.click(p[0],p[1]);await b.page.waitForTimeout(500);return true;};
const tapClose=async(b,m)=>{if(!m||!m.bub||!m.bub.close)return false;const c=m.bub.close;await b.page.mouse.click(c.l+c.w/2,c.t+c.h/2);await b.page.waitForTimeout(500);return true;};
let shotN=0;const shot=async(b,tag)=>{if(!SHOTS)return;try{await b.page.screenshot({path:path.join(SHOTS,String(++shotN).padStart(2,'0')+'-'+tag.replace(/[^a-z0-9+]+/gi,'-')+'.png')});}catch(e){}};
const LAUNCH=(G,name,store)=>L.launch(Object.assign({geo:G.geo,name,store:Object.assign({ct_pool:'3'},store||{})},G.ins?{realInsets:G.ins}:{}));
/* the square a move went to, on the screen: counted off the board's own squares (the grid's cells run from the top-left as drawn) */
const sqOf=async(b,sq)=>{const c=await b.sqCenter(sq);return {x:c.x,y:c.y,half:c.bd.sq/2};};
// The lines every bubble gets. P: the line prefix; m: the reading with the bubble open; m0: the fresh screen; at: the move's square on screen.
const bubble=(P,what,m,m0,at,G,words)=>{const u=m&&m.bub;
  L.say(!!u&&u.dialog&&WHITE.test(u.bg)&&words.test(u.text)&&!!u.sc&&(u.sc.sh<=u.sc.ch+1||/auto|scroll/.test(u.sc.oy))&&u.clamps===0,P+'TC-LY26b '+what+': the words are in a white bubble and whole - '+(u?('"'+u.text.slice(0,70)+'" in a '+(u.dialog?'dialog':'box that is no dialog')+' of '+u.bg+', its text '+(u.sc?(u.sc.sh+' of '+u.sc.ch+' ('+u.sc.oy+')'):'with no scroller')+', '+u.clamps+' clamps'):'no box says them'),u&&{box:u.box,bg:u.bg,text:u.text,sc:u.sc});
  L.say(!!u&&u.on.length===0&&u.overBoard===false&&m.sq.length===64,P+'TC-LY26c '+what+': never the board - '+(u?(u.on.length+' of the 64 squares hit-test into the bubble'+(u.on.length?' ('+u.on.slice(0,10).join(' ')+')':'')+', its box '+[u.box.l,u.box.t,u.box.r,u.box.b].join(',')+(u.tail?' and tail '+[u.tail.l,u.tail.t,u.tail.r,u.tail.b].join(','):'')+(u.overBoard?' OVERLAP':' clear of')+' the board '+(m.board&&[m.board.l,m.board.t,m.board.r,m.board.b].join(','))):'no bubble'),u&&{on:u.on,box:u.box,tail:u.tail,board:m.board});
  {const named=m?m.btns.filter(x=>x.n&&x.h>=20):[];const bad=named.filter(x=>x.under||!x.hit);const need=G.need||[];const miss=need.filter(re=>!named.some(x=>re.test(x.n)));
    L.say(!!u&&named.length>=need.length&&miss.length===0&&bad.length===0,P+'TC-LY26d '+what+': never a button or the row - '+named.length+' named controls outside the bubble ('+named.map(x=>x.n.replace(/[:,].*/,'')).join(', ')+'), '+bad.length+' under it or not under their own centre'+(bad.length?' ('+bad.map(x=>x.n.replace(/[:,].*/,'')+(x.under?' UNDER':'')+(x.hit?'':' NOT HIT')).join(', ')+')':'')+(miss.length?'; MISSING '+miss.map(String).join(' '):''),{bad,miss:miss.map(String)});}
  {const t=u&&u.tail;let ok=false,how='no tail';
    if(t&&at){if(!G.side){const c=(t.l+t.r)/2;ok=c>=at.x-at.half-0.5&&c<=at.x+at.half+0.5&&t.t>=u.box.b-0.5;how='its centre '+c+' in the move\'s file ('+(at.x-at.half)+'..'+(at.x+at.half)+'), under the bubble\'s foot';}
      else{const c=(t.t+t.b)/2;const inRow=c>=at.y-at.half-0.5&&c<=at.y+at.half+0.5;const above=at.y<u.box.t,below=at.y>u.box.b;const atEnd=(above&&t.t-u.box.t<=28)||(below&&u.box.b-t.b<=28);ok=(inRow||atEnd)&&t.r<=u.box.l+0.5;how='its centre '+c+(inRow?' in the move\'s rank row ('+(at.y-at.half)+'..'+(at.y+at.half)+')':atEnd?' at the bubble\'s end nearest the move\'s row ('+(at.y-at.half)+'..'+(at.y+at.half)+', the bubble '+u.box.t+'..'+u.box.b+')':' NOT at the move\'s row ('+(at.y-at.half)+'..'+(at.y+at.half)+')')+', on the bubble\'s left edge';}}
    L.say(ok,P+'TC-LY26e '+what+': the tail points at the move - '+how,{tail:t,at,box:u&&u.box});}
  L.say(!!m&&!!m0&&same(m.board,m0.board)&&m.root[0]<=m.root[1],P+'TC-LY26g '+what+': the board is where the fresh screen had it ('+(m&&m.board&&[m.board.l,m.board.t,m.board.w].join(','))+', was '+(m0&&m0.board&&[m0.board.l,m0.board.t,m0.board.w].join(','))+') and the screen does not scroll ('+(m&&m.root.join(' of '))+')',{open:m&&m.board,fresh:m0&&m0.board});};
const closed=(P,what,c,m0,words)=>{
  L.say(!!c&&!c.bub&&!!c.task&&c.task.hit===true,P+'TC-LY26f '+what+': x closes it and the task card is back - '+(c?(c.bub?'the words are STILL in a box ("'+c.bub.text.slice(0,40)+'")':'the words are gone')+', the task\'s first line '+(c.task?(c.task.hit?'is under its own centre':'is NOT under its own centre')+' ('+(c.task.first&&[c.task.first.l,c.task.first.t].join(','))+')':'NOT FOUND'):'not read'),c&&{bub:c.bub&&c.bub.box,task:c.task});
  L.say(!!c&&!!m0&&same(c.board,m0.board),P+'TC-LY26g '+what+', closed: the board is where the fresh screen had it ('+(c&&c.board&&[c.board.l,c.board.t,c.board.w].join(','))+')',{closed:c&&c.board,fresh:m0&&m0.board});};

// ── TACTICS: motif 1 (Fork; White K g2, N e4; the key move Nf6+). A wrong try (Kf1), Show answer, a right move.
const TASK1='^White to play\\. One knight move hits two things at once\\.$';
const tactics=async(G)=>{const P=G.k+' tactics: ';const b=await LAUNCH(G,'g433-tac-'+G.k);let err=null,m0=null,w=null,wc=null,a=null,ac=null,a2=null,r=null,rc=null,f1=null,f6=null;
  const rd=(says)=>b.page.evaluate(READ,{says,task:TASK1,gone:'Not Kf1'});
  try{await b.open();await D.states['tactics'](b);await b.settle(1200);m0=await rd(null);await shot(b,G.k+'-tactics-0-fresh');
    f1=await sqOf(b,'f1');f6=await sqOf(b,'f6');
    await b.move('g2','f1',500);await b.settle(400);w=await rd('Not Kf1\\.');await shot(b,G.k+'-tactics-1-wrong');
    await tapClose(b,w);wc=await rd('Not Kf1\\.');await shot(b,G.k+'-tactics-2-wrong-closed');
    await b.move('g2','f1',500);await b.settle(300);   /* the wrong try again, so Show answer is pressed with its line up (item b) */
    await tapName(b,'Show answer');await b.settle(400);a=await rd('Answer: Nf6\\+');await shot(b,G.k+'-tactics-3-answer');
    await tapClose(b,a);ac=await rd('Answer: Nf6\\+ Nf6\\+ forks');await shot(b,G.k+'-tactics-4-answer-closed');
    await tapName(b,'Show answer');await b.settle(400);a2=await rd('Answer: Nf6\\+ Nf6\\+ forks');
    await tapName(b,'Next motif');await tapName(b,'Previous motif');await b.settle(500);
    await b.move('e4','f6',700);await b.settle(500);r=await rd('Nf6\\+, correct!');await shot(b,G.k+'-tactics-5-right');
    await tapClose(b,r);rc=await rd('Nf6\\+, correct! Nf6\\+ forks');await shot(b,G.k+'-tactics-6-right-closed');
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const up=!!m0&&!!m0.board&&m0.sq.length===64&&!!m0.task&&byName(m0,/^Hint$/).length===1&&byName(m0,/^Show answer$/).length===1&&byName(m0,/^Flip$/).length===1;
  L.say(up&&!!w&&!!r&&!!a,P+'TC-LY26a PRECONDITION Tactics is up with its board ('+(m0&&m0.board&&[m0.board.l,m0.board.t,m0.board.w].join(','))+'), its task and Hint, Show answer and Flip; a wrong try, Show answer and the key move were taken'+(err?' ('+err+')':''),m0&&{board:m0.board,task:m0.task});
  if(up&&w&&r&&a){const GG=Object.assign({},G,{need:[/^Back$/,/^Menu and settings$/,/^Hint$/,/^Show answer$/,/^Flip$/,/^Previous motif$/,/^Next motif$/,/^Motif 1 of 13/]});
    bubble(P,'after a wrong try (Kf1)',w,m0,f1,GG,/^Not Kf1\. Have another look: one knight jump checks the king and hits the queen at the same time\.$/);
    closed(P,'after a wrong try (Kf1)',wc,m0);
    bubble(P,'after Show answer',a,m0,f6,GG,/^Answer: Nf6\+ Nf6\+ forks the king and queen\..*Attacking two things at once is a fork\.$/);
    closed(P,'after Show answer',ac,m0);
    bubble(P,'after the key move (Nf6+)',r,m0,f6,GG,/^✓ Nf6\+, correct! Nf6\+ forks the king and queen\..*Attacking two things at once is a fork\.$/);
    closed(P,'after the key move (Nf6+)',rc,m0);
    /* (h) the row on a finished card */
    const row=(m)=>{const h=byName(m,/^Hint$/)[0],s=byName(m,/^Show answer$/)[0],f=byName(m,/^Flip$/)[0];const h0=byName(m0,/^Hint$/)[0],s0=byName(m0,/^Show answer$/)[0],f0=byName(m0,/^Flip$/)[0];
      return {ok:!!h&&!!s&&!!f&&h.dis&&h.op<0.9&&!s.dis&&s.op>=0.99&&!f.dis&&f.op>=0.99&&same(h,h0)&&same(s,s0)&&same(f,f0)&&Math.abs(s.h-44)<=0.5,txt:[h,s,f].map((x,i)=>['Hint','Show answer','Flip'][i]+(x?(' '+(x.dis?'off':'live')+' @'+x.op+' '+x.l+','+x.t+' '+x.w+'x'+x.h):' MISSING')).join(' | ')};};
    for(const [what,m] of [['with the answer shown',a],['with the answer closed',ac],['after the key move',r],['after the key move, closed',rc]]){const q=m?row(m):{ok:false,txt:'not read'};
      L.say(q.ok,P+'TC-LY26h '+what+' the row under the board is Hint (switched off), Show answer and Flip (live), where they were: '+q.txt,m&&m.btns.filter(x=>/^(Hint|Show answer|Flip)$/.test(x.n)));}
    L.say(!!ac&&!ac.bub&&!!a2&&!!a2.bub&&WHITE.test(a2.bub.bg)&&/^Answer: Nf6\+ Nf6\+ forks/.test(a2.bub.text),P+'TC-LY26h Show answer on the finished card opens the answer again ('+(a2&&a2.bub?('"'+a2.bub.text.slice(0,40)+'" in '+a2.bub.bg):'no bubble')+'; closed before it: '+(ac&&!ac.bub)+')',a2&&a2.bub&&a2.bub.box);
    /* (i) the wrong try's line is cleared by Show answer */
    L.say(!!w&&w.gone>=1&&!!a&&a.gone===0&&!!ac&&ac.gone===0,P+'TC-LY26i a wrong try\'s line ("Not Kf1...", on screen '+(w&&w.gone)+' time(s) after the try) is nowhere with the answer open ('+(a&&a.gone)+') and nowhere after its close ('+(ac&&ac.gone)+')',{wrong:w&&w.gone,answer:a&&a.gone,closed:ac&&ac.gone});}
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
  if(idea&&box){const rg=document.createRange();rg.selectNodeContents(idea);const cs=getComputedStyle(box);const top=bq.top+box.clientTop,bot=bq.top+box.clientTop+box.clientHeight;
    /* each line box of the task's text, clipped by every ancestor that clips up to the box: a line with ink inside the visible window must be wholly inside it */
    const seen=[];for(const q of rg.getClientRects()){if(q.width<1||q.height<1)continue;const k=Math.round(q.top);if(seen.includes(k))continue;seen.push(k);
      let vt=top,vb=bot;for(let e=idea;e&&e!==box.parentElement;e=e.parentElement){const c2=getComputedStyle(e);if(/hidden|auto|scroll|clip/.test(c2.overflowY)){const eq=e.getBoundingClientRect();vt=Math.max(vt,eq.top+e.clientTop);vb=Math.min(vb,eq.top+e.clientTop+e.clientHeight);}}
      const inkT=q.top+(q.height-parseFloat(getComputedStyle(idea).fontSize))/2,inkB=q.bottom-(q.height-parseFloat(getComputedStyle(idea).fontSize))/2;   /* the glyph band of the line box (the font's own size, centred in the line) */
      const vis=Math.min(inkB,vb)-Math.max(inkT,vt);const st=vis<=0.5?'out':(inkT>=vt-0.5&&inkB<=vb+0.5?'whole':'CUT');lines.push({t:r1(q.top),b:r1(q.bottom),st});if(st==='CUT')cut++;}
    part=lines.filter(x=>x.st==='CUT').length;}
  const cs=box?getComputedStyle(box):null;const mask=cs?(cs.webkitMaskImage||cs.maskImage||'none'):'none';
  const more=[...document.querySelectorAll('button,[role=button]')].filter(e=>shown(e)&&(e.getAttribute('aria-label')||'')==='Show the whole task').map(e=>{const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
    /* the pill: the tap's painted child; a word of the task under it is a word whose range rect it overlaps */
    const pill=[...e.querySelectorAll('*')].find(x=>parseFloat(getComputedStyle(x).borderTopWidth)>0)||e;const pq=pill.getBoundingClientRect();let under=0;
    if(idea){const tn=[...idea.childNodes].filter(x=>x.nodeType===3);for(const t of tn){const s=t.textContent;const re=/\S+/g;let mm;while((mm=re.exec(s))){const rg=document.createRange();rg.setStart(t,mm.index);rg.setEnd(t,mm.index+mm[0].length);for(const wq of rg.getClientRects()){if(wq.width<1)continue;if(wq.left<pq.right-0.5&&pq.left<wq.right-0.5&&wq.top<pq.bottom-0.5&&pq.top<wq.bottom-0.5&&bq&&wq.top>=bq.top&&wq.bottom<=bq.bottom+0.5)under++;}}}}
    return {...R(e),hit:!!h&&e.contains(h),pill:R(pill),under,inBox:!!bq&&q.top>=bq.top-0.5&&q.bottom<=bq.bottom+0.5&&q.left>=bq.left-0.5&&q.right<=bq.right+0.5};});
  const dlg=[...document.querySelectorAll('[role=dialog]')].filter(shown).find(e=>(e.getAttribute('aria-label')||'')==='The task');
  let bub=null;if(dlg){const dq=dlg.getBoundingClientRect();const sc=[dlg,...dlg.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY));bub={...R(dlg),bg:getComputedStyle(dlg).backgroundColor,text:norm(dlg.textContent),sc:sc?{sh:sc.scrollHeight,ch:sc.clientHeight,oy:getComputedStyle(sc).overflowY}:null,overBoard:!!g&&dq.bottom>g.getBoundingClientRect().top+0.5&&dq.top<g.getBoundingClientRect().bottom-0.5};}
  const cnt=[...document.querySelectorAll('button')].map(e=>e.getAttribute('aria-label')||'').find(n=>/^Motif \d+ of \d+/.test(n))||'';
  return {vw:innerWidth,vh:innerHeight,board:R(g),idea:idea?norm(idea.textContent):null,box:R(box),boxSc:box?{sh:box.scrollHeight,ch:box.clientHeight,oy:cs.overflowY,mask:mask.slice(0,30)}:null,lines,cut,more,bub,cnt};};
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
    if(G.k==='se'){
      L.say(folded.length>=1&&noTap.length===0&&extra.length===0,P+'TC-LY21g3b on the '+folded.length+' motifs whose task is longer than the box shows, a more tap is drawn inside the box, 44 tall, under its own centre and over no word ('+noTap.length+' fail'+(noTap.length?': motif '+noTap.map(m=>rows.indexOf(m)+1+' '+JSON.stringify(m.more)).join(' ').slice(0,300):'')+'); '+extra.length+' motifs show a more tap with nothing hidden',{folded:folded.length,noTap:noTap.length,extra:extra.length});
      const o=opened&&opened.bub;
      L.say(!!o&&WHITE.test(o.bg)&&o.text.indexOf(rows[0].idea)>=0&&!o.overBoard&&!!o.sc&&(o.sc.sh<=o.sc.ch+1||/auto|scroll/.test(o.sc.oy))&&!!shut&&!shut.bub,P+'TC-LY21g3b a tap on it opens the white bubble with the whole task ('+(o?('"'+o.text.slice(0,60)+'" in '+o.bg+', '+o.t+'..'+o.b+', '+(o.overBoard?'OVER':'clear of')+' the board from '+(opened.board&&opened.board.t)):'no bubble')+'), and its close closes it ('+(shut&&!shut.bub)+')',o);
    }else L.say(folded.length===0&&extra.length===0,P+'TC-LY21g3b the task is whole on every motif ('+folded.length+' folded) and there is no more tap ('+extra.length+')',{folded:folded.length,extra:extra.length});
    const moved=rows.filter(m=>!same(m.board,b0)).length+((opened&&!same(opened.board,b0))?1:0);
    L.say(moved===0,P+'TC-LY21g3c the board is the same on all 13 motifs and with the task open ('+(b0&&[b0.l,b0.t,b0.w].join(','))+'; '+moved+' moved)',{b0,moved});}
  L.say(b.errs.length===0,P+'TC-LY26k zero app errors',b.errs.slice(0,3));await b.close();};

L.run(async()=>{
  for(const G of ALLG){if(ONLYG.length&&!ONLYG.includes(G.k))continue;
    if(!ONLYS.length||ONLYS.includes('tactics'))await tactics(G);
    if((!ONLYS.length||ONLYS.includes('task'))&&!G.side)await task(G);
  }
},'433-after-a-move-the-white-bubble');
