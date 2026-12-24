'use strict';
// gates/regress/474-the-notation-page-uses-the-standard-board.js - READ CHESS NOTATION IS DRAWN ON THE STANDARD BOARD, AND A WRONG TAP NAMES THE SQUARE. TC-LS20a..k.
//
// WHY [batch 18 #557 B2, LS20; jobs/notation-trainer-on-the-standard-board-2026-12-23; the app audit's finding A5-09; US-R285]: the trainer's board was 300 wide of 375 and started 369
// from the top, its three tabs were 38 tall and its quiz answers 36, and a wrong tap flashed red without saying which square it was. The board is the Tactics page's now - the same
// box at every size, its letters the same size - the tabs and the answers are 44, and a wrong tap reads "That is c4." A round from Black's side is not part of the job.
// GEOMETRY: the two sizes the record names, 375x812 and se (320x568); kunal761 (his phone, R19); the short phones 375x667 and 360x640; an iPad upright (820x1180); and sideways his phone
// with its real insets (812x375, 0,21,47,47), 568x320 and a laptop window (1280x800).
// THE ENGINE BRANCH: nothing here asks an engine for anything (Discover, Tactics and the notation page); ct_pool '3' keeps the review pool off.
// WHAT IT READS: the bundle under test (CT_APP). The board is found as every gate finds it, the widest grid of eight columns (b.board()); the tabs, the answers and the sentences by
// their words. The Tactics board is measured in the same launch, on the page the app opens from the tile beside it.
//  At each size:
//  (a) PRECONDITION both pages open from their tiles on Discover;
//  (b) the notation board's box is the Tactics board's: left, top, width and height within half a point;
//  (c) and its letters are the Tactics board's size, 9 or more;
//  (d) the three tabs are 44 or more tall, whole, inside the screen less its safe areas and under a finger;
//  (e) a tap on a wrong square says which square it is, "That is c4." naming the one tapped, counts it (0/1) and keeps the task; a second wrong tap names the second square;
//  (f) a tap on the right one counts (1/3), puts the sentence away and asks another; and through all of it the board has not moved;
//  (g) the words are whole: the task, the sentence and the score on one line each, the rule and the page's line in whole lines, the last of them reached by scrolling their own box;
//  (h) Symbols: the quiz's answers are 44 or more tall and whole and can be brought under a finger; the right one is ticked; Next is 44 and asks another; Pieces: its six lines are whole;
//  (i) one Back and one menu; no tab bar, as on every page with a board; Back leads to Discover;
//  (j) no words under 12 points on the three tabs; (k) zero app errors;
//  (l) [batch 18 LY37 and LY39, B20; his A on questions 282 and 284, gates 591 and 593] on an upright iPad and in a computer's window what he reads is larger, as on every other page
//      with a board: the rule 17 points, the page's line 16, the two lists and the quiz 17, and no word on the three tabs under 13.
// CT_G474_SHOT=<path prefix> takes a picture of each tab at each size it runs. CT_G474_CELLS=<a,b> runs some sizes.
// KNOW ITS LIMIT: the target square is drawn by chance, so the squares tapped are chosen from the task on the screen; headless DejaVu is wider than his phone's face.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=118 red=16 scope=trial:9ce7430d6d01 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/notation-trainer-on-the-standard-board-2026-12-23.json, break the-board-is-300-wide-again: the board is no wider than 300 again, as before the job - red: TC-LS20b, TC-LS20c; the real code (bundle 04773baa79c6) 118 of 118 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=118 red=18 scope=trial:a17e94fb8c27 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/notation-trainer-on-the-standard-board-2026-12-23.json, break a-wrong-tap-says-nothing: a wrong tap flashes red and does not say which square it was, as before the job - red: TC-LS20e, TC-LS20g; the real code (bundle 04773baa79c6) 118 of 118 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=118 red=18 scope=trial:32d4d265c139 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/notation-trainer-on-the-standard-board-2026-12-23.json, break tabs-38-and-answers-36-again: the tabs are 38 tall and the quiz's answers 36 again, as before the job - red: TC-LS20d, TC-LS20h; the real code (bundle 04773baa79c6) 118 of 118 in the same run
const L=require('../lib');
const CELLS=[{tag:'w375h812'},{tag:'se'},{tag:'kunal761'},{tag:'w375h667'},{tag:'w360'},{tag:'w820h1180'},{tag:'w812h375-insets',geo:'w812h375',ins:'0,21,47,47'},{tag:'w568h320'},{tag:'w1280h800'}];
const ONLY=(process.env.CT_G474_CELLS||'').split(',').filter(Boolean),SHOT=process.env.CT_G474_SHOT||'';
const norm=`const norm=s=>(s||'').replace(/\\s+/g,' ').trim(),r1=x=>Math.round(x*10)/10,vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1;};`;
const click=(b,re)=>b.page.evaluate(([src,n])=>{const f=new Function(n+'return {norm,vis};')();const re=new RegExp(src,'u');const e=[...document.querySelectorAll('button')].filter(x=>f.vis(x)&&re.test(f.norm(x.innerText))).sort((p,q)=>p.getBoundingClientRect().width*p.getBoundingClientRect().height-q.getBoundingClientRect().width*q.getBoundingClientRect().height)[0];if(!e)return false;e.click();return true;},[re,norm]);
// the board (b.board()) with its letters: the single signs drawn inside the grid, by their own words
const BOARD=async b=>{const g=await b.board();if(!g)return null;const fs=await b.page.evaluate(g=>{const el=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).find(d=>Math.abs(d.getBoundingClientRect().left-g.x)<0.6&&Math.abs(d.getBoundingClientRect().width-g.w)<0.6);
    return el?[...new Set([...el.querySelectorAll('span')].filter(e=>/^[a-h1-8]$/.test((e.textContent||'').trim())).map(e=>parseFloat(getComputedStyle(e).fontSize)))]:[];},g);return {x:g.x,y:g.y,w:g.w,h:g.h,letters:fs};};
// what the page says: the task, the sentence, the score, the tabs, the rows at its corners, and every painted run of words
const READ=(b)=>b.page.evaluate(n=>{const {norm,r1,vis}=new Function(n+'return {norm,r1,vis};')();const R=e=>{const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const met=e=>{const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h));};
  const all=[...document.querySelectorAll('div,span,button')].filter(vis);const by=re=>all.filter(e=>re.test(norm(e.innerText))&&![...e.children].some(c=>re.test(norm(c.innerText)))).pop();
  const ask=by(/^Tap [a-h][1-8]$/),said=by(/^That is [a-h][1-8]\.?$/),score=by(/^Score \d+\/\d+/);const btn=re=>[...document.querySelectorAll('button')].filter(e=>vis(e)&&re.test(norm(e.innerText)||e.getAttribute('aria-label')||''));
  const words=[];const w=document.createTreeWalker(document.getElementById('root')||document.body,NodeFilter.SHOW_TEXT);let x;while((x=w.nextNode())){const t=norm(x.textContent),p=x.parentElement;if(!t||!p||!vis(p))continue;const g=document.createRange();g.selectNodeContents(x);const q=g.getBoundingClientRect();if(q.width<1)continue;
    if(/repeat\(8,/.test((p.closest('div[style*="repeat(8"]')||{style:{}}).style.gridTemplateColumns||''))continue;words.push({t:t.slice(0,60),fs:parseFloat(getComputedStyle(p).fontSize),l:r1(q.left),r:r1(q.right)});}
  const one=e=>e?{x:norm(e.innerText),...R(e),cut:e.scrollWidth>e.clientWidth+1&&e.clientWidth>0,lines:Math.round(e.getBoundingClientRect().height/parseFloat(getComputedStyle(e).lineHeight)||1)}:null;
  // the rule's own box: the nearest thing round it that a finger can scroll
  const last=all.filter(e=>e.children.length===0&&/written down\.$/.test(norm(e.textContent))).pop();const rule=all.filter(e=>/^Files are the columns/.test(norm(e.innerText))).pop();let box=rule;while(box&&!/auto|scroll/.test(getComputedStyle(box).overflowY))box=box.parentElement;
  let words2=null;if(rule){const q0=rule.getBoundingClientRect();const bb=box&&box.id!=='root'?box:null;const lh=parseFloat(getComputedStyle(rule).lineHeight);const o={lh,ruleTop:r1(q0.top),box:bb?R(bb):null,sh:bb?bb.scrollHeight:0,ch:bb?bb.clientHeight:0};
    if(bb){const a=bb.scrollTop;bb.scrollTop=bb.scrollHeight;const e=(last&&bb.contains(last))?last:rule;const q=e.getBoundingClientRect(),c=bb.getBoundingClientRect();o.end={b:r1(q.bottom),in:q.bottom<=c.bottom+0.6&&c.bottom<=innerHeight+0.5};bb.scrollTop=a;}else o.end={b:r1(q0.bottom),in:q0.bottom<=innerHeight+0.5};words2=o;}
  const bar=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).position==='fixed'&&vis(d)&&/Discover/.test(d.innerText||'')&&/Puzzles/.test(d.innerText||''));
  const lineQ=last?last.getBoundingClientRect():null;
  return {vw:innerWidth,vh:innerHeight,ask:one(ask),said:one(said),score:one(score),tabs:['Squares','Pieces','Symbols'].map(k=>{const e=btn(new RegExp('^'+k+'$')).pop();return e?{k,...R(e),met:met(e),cut:e.scrollWidth>e.clientWidth+1}:null;}),
    back:btn(/^(\u2039 Back|Back)$/).filter(met).length,menu:btn(/^(\u2630|Menu and settings)$/).filter(met).length,bar:bar.length,words,rule:words2,intro:!!lineQ};},norm);
const QUIZ=(b,bring)=>b.page.evaluate(([n,bring])=>{const {norm,r1,vis}=new Function(n+'return {norm,r1,vis};')();const q=[...document.querySelectorAll('div')].filter(e=>vis(e)&&/^What does \S+ mean\?$/.test(norm(e.innerText))).pop();if(!q)return null;const card=q.parentElement;
  const met=e=>{const r=e.getBoundingClientRect();return [r.top+2,r.top+r.height/2,r.bottom-2].every(y=>{const h=document.elementFromPoint(r.left+r.width/2,y);return !!h&&(h===e||e.contains(h));});};
  const into=e=>{if(!met(e))for(let p=e.parentElement;p;p=p.parentElement)if(/auto|scroll/.test(getComputedStyle(p).overflowY)&&p.scrollHeight>p.clientHeight+1){const a=p.getBoundingClientRect(),r=e.getBoundingClientRect();p.scrollTop+=r.top-a.top-(p.clientHeight-r.height)/2;}return met(e);};
  return {q:norm(q.innerText),btns:[...card.querySelectorAll('button')].map(e=>{const m=bring?into(e):null;const r=e.getBoundingClientRect();return {x:norm(e.innerText),h:r1(r.height),met:m,cut:e.scrollWidth>e.clientWidth+1,l:r1(r.left),r:r1(r.right)};})};},[norm,bring]);
const ANS={'Nf3':'Knight to f3','exd5':'Pawn on the e-file captures on d5','O-O':'Castle kingside','Qxh7#':'Queen captures h7, checkmate','e8=Q':'A pawn promotes to a queen on e8','Rxe8+':'Rook captures on e8, with check'};
const sq=(g,n)=>({x:g.x+(n.charCodeAt(0)-97+0.5)*g.w/8,y:g.y+(8-(+n[1])+0.5)*g.h/8});
const same=(a,b)=>!!a&&!!b&&['x','y','w','h'].every(k=>Math.abs(a[k]-b[k])<=0.5);const xy=a=>a?r(a.x)+','+r(a.y)+' '+r(a.w)+'x'+r(a.h):'no board';const r=x=>Math.round(x*10)/10;
async function page(b,re){try{await b.home();await b.tile('Discover');await b.settle(900);}catch(e){L.note('Discover: '+String(e&&e.message||e).split('\n')[0]);return false;}const ok=await click(b,re);await b.settle(900);return ok;}
L.run(async()=>{
  for(const cell of CELLS){if(ONLY.length&&!ONLY.includes(cell.tag))continue;const T=cell.tag+' ';const ins=(cell.ins||'0,0,0,0').split(',').map(Number);   // top, bottom, left, right
    const b=await L.launch(Object.assign({geo:cell.geo||cell.tag,name:'g474-'+cell.tag,store:{ct_pool:'3'}},cell.ins?{realInsets:cell.ins}:{}));await b.open();await b.settle(500);
    const t0=await page(b,'Tactics & strategy');const tac=await BOARD(b);const t1=await page(b,'Read chess notation');const nb=await BOARD(b);const a=await READ(b);if(SHOT)await b.page.screenshot({path:SHOT+'-squares-'+cell.tag+'.png'});
    L.say(t0&&t1&&!!tac&&!!nb&&!!a.ask,'TC-LS20a '+T+'PRECONDITION Tactics & strategy and Read chess notation open from their tiles, each with its board, and the task is on the page ("'+(a.ask?a.ask.x:'no task')+'")',{t0,t1,ask:a.ask});
    L.say(same(tac,nb),'TC-LS20b '+T+'its board is the Tactics board: '+xy(nb)+', Tactics '+xy(tac),{nb,tac});
    L.say(!!nb&&!!tac&&nb.letters.length===1&&tac.letters.length===1&&Math.abs(nb.letters[0]-tac.letters[0])<=0.05&&nb.letters[0]>=9,'TC-LS20c '+T+'its letters are the Tactics board\'s size ('+(nb?nb.letters.join('/'):'?')+', Tactics '+(tac?tac.letters.join('/'):'?')+')',{});
    L.say(a.tabs.every(x=>x&&x.h>=44-0.05&&x.met&&!x.cut&&x.t>=ins[0]-0.5&&x.b<=a.vh-ins[1]+0.5&&x.l>=ins[2]-0.5&&x.r<=a.vw-ins[3]+0.5),'TC-LS20d '+T+'its three tabs are 44 tall, whole and in reach ('+a.tabs.map(x=>x?x.k+' '+x.h:'absent').join(', ')+')',a.tabs);
    // ════════ two wrong squares, then the right one ════════
    let e1=null,e2=null,f=null,n1='c4',n2='g7',g1=null;const want=a.ask?a.ask.x.slice(4):'';if(want===n1)n1='b4';if(want===n2)n2='f7';
    if(nb&&want){let p=sq(nb,n1);await b.page.mouse.click(p.x,p.y);await b.settle(250);e1=await READ(b);if(SHOT)await b.page.screenshot({path:SHOT+'-a-wrong-tap-'+cell.tag+'.png'});await b.settle(700);p=sq(nb,n2);await b.page.mouse.click(p.x,p.y);await b.settle(950);e2=await READ(b);g1=await BOARD(b);
      p=sq(nb,want);await b.page.mouse.click(p.x,p.y);await b.settle(1100);f=await READ(b);}
    const g2=await BOARD(b);const clean=s=>(s||'').replace(/\.$/,'');
    L.say(!!e1&&!!e1.said&&clean(e1.said.x)==='That is '+n1&&/^Score 0\/1/.test(e1.score?e1.score.x:'')&&!!e1.ask&&e1.ask.x==='Tap '+want&&!!e2&&!!e2.said&&clean(e2.said.x)==='That is '+n2,'TC-LS20e '+T+'a wrong tap names the square: '+n1+' says "'+(e1&&e1.said?e1.said.x:'nothing')+'", then '+n2+' "'+(e2&&e2.said?e2.said.x:'nothing')+'"; '+(e1&&e1.score?e1.score.x:'no score')+', the task still "'+(e1&&e1.ask?e1.ask.x:'?')+'"',{want,e1:e1&&e1.said,e2:e2&&e2.said});
    L.say(!!f&&!f.said&&/^Score 1\/3/.test(f.score?f.score.x:'')&&!!f.ask&&same(nb,g1)&&same(nb,g2),'TC-LS20f '+T+'the right one counts and puts the sentence away ('+(f&&f.score?f.score.x:'no score')+', next "'+(f&&f.ask?f.ask.x:'?')+'"), and the board has not moved ('+xy(g2)+')',{said:f&&f.said});
    const L1=[a.ask,e1&&e1.said,e1&&e1.score];const ru=a.rule;const whole=ru&&(!ru.box||ru.sh<=ru.ch+1||Math.abs(ru.ch/ru.lh-Math.round(ru.ch/ru.lh))<0.06);
    L.say(L1.every(x=>x&&!x.cut&&x.lines<=1&&x.l>=ins[2]-0.5&&x.r<=a.vw-ins[3]+0.5&&x.b<=a.vh-ins[1]+0.5)&&!!ru&&whole&&ru.end.in&&a.intro,'TC-LS20g '+T+'its words are whole: the task, the sentence and the score on a line each, the rule in whole lines'+(ru&&ru.box&&ru.sh>ru.ch+1?', '+ru.ch+' of '+ru.sh+' shown, the rest by scrolling':', all shown'),{L1,ru});
    // ════════ Symbols and Pieces ════════
    await click(b,'^Symbols$');await b.settle(500);const y=await READ(b);if(SHOT)await b.page.screenshot({path:SHOT+'-symbols-'+cell.tag+'.png'});const q=await QUIZ(b,true);const good=q&&ANS[(q.q.match(/^What does (\S+) mean/)||[])[1]];let q2=null,q3=null;
    if(good){await click(b,'^'+good.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$');await b.settle(300);q2=await QUIZ(b,true);await click(b,'^Next');await b.settle(300);q3=await QUIZ(b,true);}
    const next=q2&&q2.btns.find(x=>/^Next/.test(x.x));
    L.say(!!q&&q.btns.length===3&&q.btns.every(x=>x.h>=44-0.05&&x.met&&!x.cut)&&!!q2&&q2.btns.some(x=>x.x.replace(/\s*\u2713$/,'')===good&&/\u2713$/.test(x.x))&&!!next&&next.h>=44-0.05&&next.met&&!!q3&&q3.q!==q.q&&q3.btns.length===3,'TC-LS20h '+T+'Symbols: the quiz\'s answers are 44 tall and in reach ('+(q?q.btns.map(x=>x.h).join('/'):'no quiz')+'), the right one is ticked, and Next ('+(next?next.h:'absent')+') asks another',{q,q2,q3:q3&&q3.q});
    await click(b,'^Pieces$');await b.settle(400);const z=await READ(b);if(SHOT)await b.page.screenshot({path:SHOT+'-pieces-'+cell.tag+'.png'});
    const six=['King, the most important piece.','Queen.','Rook.','Bishop.','Knight (N, because K is already taken).','Pawns have no letter. Just write the square:'].map(t=>z.words.find(x=>x.t===t.slice(0,60)));
    L.say(six.every(x=>x&&x.l>=ins[2]-0.5&&x.r<=z.vw-ins[3]+0.5),'TC-LS20h '+T+'Pieces: its six lines are there and inside the screen ('+six.filter(Boolean).length+' of 6)',six);
    const small=[...a.words,...y.words,...z.words].filter(x=>x.fs<12);
    L.say(a.words.length>5&&y.words.length>10&&z.words.length>6&&small.length===0,'TC-LS20j '+T+'no words under 12 points on its three tabs ('+(a.words.length+y.words.length+z.words.length)+' read)',small.slice(0,5));
    if(/^w(820h1180|1280h800)$/.test(cell.tag)){const all=[...a.words,...y.words,...z.words],at=(l,re)=>l.filter(x=>re.test(x.t)).map(x=>x.fs),R1=at(a.words,/^Files are the columns$/),I1=at(a.words,/^Every square has a name/),P1=at(z.words,/^(Queen|Rook|Bishop)\.$/),Q1=at(y.words,/^What does$/);
      L.say(R1.length===1&&R1[0]>=17&&I1.length===1&&I1[0]>=16&&P1.length===3&&P1.every(f=>f>=17)&&Q1.length===1&&Q1[0]>=17&&all.every(x=>x.fs>=13||!/[A-Za-z0-9]/.test(x.t)),'TC-LS20l '+T+'what he reads is larger there: the rule '+R1+', the page\'s line '+I1+', the pieces '+P1.join('/')+', the quiz '+Q1+'; no word under '+Math.min(...all.filter(x=>/[A-Za-z0-9]/.test(x.t)).map(x=>x.fs)),{small:all.filter(x=>x.fs<13).slice(0,5)});}
    L.say(a.back===1&&a.menu===1&&a.bar===0,'TC-LS20i '+T+'one Back, one menu and no tab bar on the page ('+a.back+', '+a.menu+', '+a.bar+')',{});
    await click(b,'^Squares$');const bk=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width>1&&(/^\u2039? ?Back$/.test((x.innerText||'').trim())||x.getAttribute('aria-label')==='Back')).pop();if(!e)return false;e.click();return true;});await b.settle(700);
    const dis=await b.page.evaluate(()=>[...document.querySelectorAll('button')].some(x=>x.getBoundingClientRect().width>1&&/Read chess notation/.test(x.innerText||'')));
    L.say(bk&&dis,'TC-LS20i '+T+'its Back leads to Discover',{bk,dis});
    L.say(b.errs.length===0,'TC-LS20k '+T+'zero app errors',b.errs.slice(0,3));await b.close();}
},'474-the-notation-page-uses-the-standard-board');
