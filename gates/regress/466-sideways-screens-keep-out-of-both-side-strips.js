'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; nothing here reads an engine number.
// gates/regress/466-sideways-screens-keep-out-of-both-side-strips.js - ON A PHONE HELD SIDEWAYS NO BUTTON AND NO LINE OF TEXT OF LESSONS, TACTICS,
// STRATEGY OR THE REVIEW SUMMARY ENTERS A SIDE STRIP (the left and right safe areas), WHICHEVER SIDE HAS ONE; THE BOARD KEEPS ITS SIZE AND ITS
// PLACE; AND THE LESSON'S ROW CARRIES SIX BUTTONS ON HIS PHONE. TC-LY30a..h.
//
// WHY [#557 batch 18 B5; jobs/sideways-screens-keep-out-of-both-side-strips-2026-12-23; Kunal, question 263, pick B, Wed 23 Dec 2026: every sideways
// screen keeps out of both strips, as Puzzles and the mistakes drill do (gate 400 TC-LY25e)]. A phone held sideways keeps a strip clear at each side
// for the camera cut-out and the rounded corners, 47 points each on his. Measured before the change at 812x375 with his insets: the lesson's foot ran
// to 809 (Forward a move 36 of its 45 points in the right strip, Next 36 of its 106); Tactics' and Strategy's column ran to 804 (Menu, Flip and Next
// up to 39 points in it, and text with them); the Review summary's back arrow and menu button each had 39 of their 44 points in a strip.
// No gate saw it: the ones that turn the real insets on (gates 429 and 431) printed it and did not judge it, because which of the two he wanted was his.
//
// THE READING, the same on every screen: every button, link and box to type in, by its BOX; every line of text, by its INK (one box per printed line,
// from a Range over its text node) - each cut down to the part its clipping ancestors leave drawn, and counted only when it is the thing on top there
// (a screen kept mounted under another is not on the screen). A thing is IN a strip when its drawn part starts left of the left inset or ends right of
// the window less the right inset. With no inset the same test reads 'outside the window'.
//
// CELLS: 812x375 with the insets top 0, bottom 21 and left, right = 47, 47 (his phone), 47, 0 and 0, 47 (a phone can report either side alone; the
// cut-out changes sides with the way he turns it), and 667x375 and 568x320 bare (older phones, no strips): his earlier picks for those sizes stand.
//  TC-LY30a PRECONDITION / DENOMINATOR per screen: it is the screen it says, and buttons and lines of text were read on it
//  TC-LY30b no button's box is in a strip     TC-LY30c no line of text is in a strip   (Lessons: the demo's first move, its end, and practice; Tactics:
//           all 13 motifs; Strategy: all 18 ideas; the Review summary at rest and scrolled to its end)
//  TC-LY30d the board is where it was and as big: its left edge 3 inside the left inset, its top 0 and as wide as the window is tall
//           (568x320 too since batch 18 WB6, B5: a lesson's was 278 at 3, 21 and Tactics' 312 at 3, 0) - the numbers of gates 429 and 431 before the change. RE-KEYED batch 18 TS11 (B14, 24 Dec 2026;
//           gate 543 TC-TS11q): Tactics' and Strategy's stood at the inset itself, 3 to the left of every other board sideways; they stand with the others now
//  TC-LY30e the lesson's row by its foot's measured width: seven buttons from 360, six from 310 (Back a move, Now I'll try it, Play or pause, More for
//           this lesson, Flip board, Forward a move), else five; each 44 tall and at least 44 wide; Analyze this line is in the More sheet exactly when
//           the row does not carry it; and on his phone the foot is 322 wide and the buttons are six
//  TC-LY30f the count's label lies inside its own button (gate 429 TC-LS12s reads it at every size)
//  TC-LY30g Tactics' and Strategy's column ends 8 before the right strip, and Previous and Next have their words from 330 of column, else the
//           triangles alone (his Desk 239)
//  TC-LY30h the Review summary's top row: the back arrow 8 inside the left inset and the menu 8 inside the right one, 44 by 44, on one line with Start
//           review, nothing over anything, the title centred between the insets, the row at its place (top 2, 46 tall)
// NOT COVERED: the sheets that open over these screens, Home, the coach screen, the Review move screen and Play - read once by the SWEEP below, printed
// and not judged (the job says to report them and not to fix them); how it looks on his phone, whose corners and cut-out are not drawn here.
// CELLS AND BLOCKS: CT_G466_CELLS narrows a run to some cells, separated by ';' (the insets carry commas), e.g. '812x375+0,21,47,47;568x320';
// CT_G466_SCREENS=lesson,tactics,summary to some screens. CT_G466_SWEEP=home,review,play,lesson,puzzles runs only the sweep of the other screens at
// 812x375 with his insets: notes, no line that can fail.
// CONTROL-RECORD: 0b642105 2026-12-25 total=8 red=2 scope=env:CT_G466_SCREENS=lesson,CT_G466_CELLS=812x375+0,21,47,47,trial:a97ece16cc7e how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/sideways-screens-keep-out-of-both-side-strips-2026-12-23.json, break lesson-foot-to-the-window-edge: the lesson's foot runs to 3 from the window's edge again: Forward a move and Next stand in the right strip - red: TC-LY30b, TC-LY30e; each of them passes on the code as it stands (106 of 106 in the checks' own run, k3)
const L=require('../lib');const D=require('../drive/lesson');const R=require('../drive/review');
const CELLS=[{n:'812x375+0,21,47,47',geo:'w812h375',ins:'0,21,47,47',l:47,r:47,his:true},{n:'812x375+0,21,47,0',geo:'w812h375',ins:'0,21,47,0',l:47,r:0},{n:'812x375+0,21,0,47',geo:'w812h375',ins:'0,21,0,47',l:0,r:47},
  {n:'667x375',geo:'w667h375',l:0,r:0},{n:'568x320',geo:'w568h320',l:0,r:0}];
const ONLY=(process.env.CT_G466_CELLS||'').split(';').map(s=>s.trim()).filter(Boolean);const SCREENS=(process.env.CT_G466_SCREENS||'lesson,tactics,summary').split(',').map(s=>s.trim()).filter(Boolean);
const SWEEP=(process.env.CT_G466_SWEEP||'').split(',').map(s=>s.trim()).filter(Boolean);
const SEVEN=['Back a move',"Now I'll try it",'Play or pause','Analyze this line','More for this lesson','Flip board','Forward a move'];
const SIX=SEVEN.filter(x=>x!=='Analyze this line'),FIVE=SIX.filter(x=>x!=='Flip board');
// a short game for the summary (Scholar's mate): what is read there is the page's own rows, not the game
const PGN='[Event "Live Chess"]\n[Site "Chess.com"]\n[Date "2025.11.12"]\n[White "Jfiddler1112"]\n[Black "DukeKarl"]\n[Result "1-0"]\n\n1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7# 1-0';
const STORE={ct_pool:'3',ct_ccuser:'',ct_liuser:'',ct_acctask_swept:'1',ct_bril_reset_v1:'1',ct_accts:['cc:jfiddler1112'],ct_acctgames:{'cc:jfiddler1112':[{src:'cc',acct:'jfiddler1112',white:'Jfiddler1112',black:'DukeKarl',wr:'win',tc:'blitz',date:1762900000000,pgn:PGN}]}};
// THIS GATE'S CHECKS GO THROUGH `say`, ITS OWN NAME FOR L.say [batch 18, QA49]: gates/control-audit.js counts `L.say(` lines, and with none in the file no control record of this gate could be read.
// CONTROL-ASSERT-CALL: say
const short=(e)=>String(e&&e.message||e).split('\n')[0].slice(0,200);const say=L.say;

// ── the reading ──
const READ=({l:SL,r:SR})=>{const W=innerWidth,H=innerHeight,r1=v=>Math.round(v*10)/10;const M=new Map();const C=e=>{let c=M.get(e);if(!c){c=getComputedStyle(e);M.set(e,c);}return c;};
  const shown=e=>{for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=C(x);if(c.display==='none'||+c.opacity===0)return false;}return C(e).visibility==='visible';};
  // what is left of a box after every ancestor that clips it, up to the fixed layer it is in, and after the window's top and foot (never its sides: past a side is what is being asked)
  const drawn=(q,from)=>{const a={l:q.left,t:q.top,r:q.right,b:q.bottom};for(let x=from;x&&x.nodeType===1&&x!==document.body;x=x.parentElement){const c=C(x);if(c.overflowX!=='visible'||c.overflowY!=='visible'){const p=x.getBoundingClientRect();if(c.overflowX!=='visible'){a.l=Math.max(a.l,p.left);a.r=Math.min(a.r,p.right);}if(c.overflowY!=='visible'){a.t=Math.max(a.t,p.top);a.b=Math.min(a.b,p.bottom);}}if(c.position==='fixed')break;}
    a.t=Math.max(a.t,0);a.b=Math.min(a.b,H);return a.r-a.l>0.5&&a.b-a.t>0.5?a:null;};
  // is it the thing on top somewhere in this part (five points of it that are in the window)
  const top=(e,a)=>[[.5,.5],[.15,.5],[.85,.5],[.5,.2],[.5,.8]].some(([p,q])=>{const x=a.l+(a.r-a.l)*p,y=a.t+(a.b-a.t)*q;if(x<0||y<0||x>=W||y>=H)return false;const h=document.elementFromPoint(x,y);return !!h&&(h===e||e.contains(h)||h.contains(e));});
  const inStrip=(e,a)=>{const o=[];if(a.l<SL-0.5&&top(e,{...a,r:Math.min(a.r,Math.max(SL,1))}))o.push('left by '+r1(Math.min(a.r,SL)-a.l));if(a.r>W-SR+0.5&&(a.r>W+0.5||top(e,{...a,l:Math.max(a.l,W-Math.max(SR,1))})))o.push('right by '+r1(a.r-Math.max(a.l,W-SR)));return o;};
  const out={nb:0,nt:0,bad:[]};
  for(const e of document.querySelectorAll('button,[role=button],a[href],input,select,textarea')){if(!shown(e))continue;const q=e.getBoundingClientRect();if(q.width<1||q.height<1)continue;const a=drawn(q,e.parentElement);if(!a||!top(e,a))continue;out.nb++;
    for(const s of inStrip(e,a))out.bad.push({k:'button',n:(e.getAttribute('aria-label')||(e.innerText||e.placeholder||'').replace(/\s+/g,' ').trim()||e.getAttribute('data-ct')||e.tagName).slice(0,44),s,at:r1(a.l)+'..'+r1(a.r)+' x '+r1(a.t)+'..'+r1(a.b)});}
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const tx=n.nodeValue.replace(/\s+/g,' ').trim();if(!tx)continue;const p=n.parentElement;if(!p||/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|OPTION)$/.test(p.tagName)||!shown(p))continue;
    const rg=document.createRange();rg.selectNodeContents(n);for(const q of rg.getClientRects()){if(q.width<0.5||q.height<0.5)continue;const a=drawn(q,p);if(!a||!top(p,a))continue;out.nt++;for(const s of inStrip(p,a))out.bad.push({k:'text',n:tx.slice(0,44),s,at:r1(a.l)+'..'+r1(a.r)+' x '+r1(a.t)+'..'+r1(a.b)});}}
  const R=(e)=>{if(!e)return null;const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&shown(d)&&d.getBoundingClientRect().width>40).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  out.board=R(g);out.vw=W;out.vh=H;return out;};
const inkOf=`const r1=v=>Math.round(v*10)/10;const R=(e)=>{if(!e)return null;const q=e.getBoundingClientRect();return q.width>0?{l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)}:null;};
  const ink=(e)=>{if(!e)return null;const rg=document.createRange();rg.selectNodeContents(e);const q=rg.getBoundingClientRect();return q.width>0?{l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)}:null;};
  const q=s=>[...document.querySelectorAll('[data-ct="'+s+'"]')].find(x=>x.getBoundingClientRect().width>0)||null;const btns=(e)=>e?[...e.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width>0).map(x=>({a:x.getAttribute('aria-label')||(x.innerText||'').replace(/\\s+/g,' ').trim(),words:x.querySelector('[data-navword]')?[...x.querySelectorAll('[data-navword="1"]')].map(k=>k.innerText.trim()).join(''):(x.innerText||'').replace(/\\s+/g,' ').trim(),...R(x)})):[];`;
const FOOT=new Function(inkOf+`return {foot:R(q('lesson-footer')),row:btns(q('lesson-icon-row')),crow:btns(q('lesson-count-row')),cnt:R(q('lesson-count')),label:ink(q('lesson-count-txt')),labelTx:(q('lesson-count-txt')||{}).innerText||''};`);
const SHEET=new Function(inkOf+`return {flip:!!q('lesson-more-flip'),analyze:!!q('lesson-sheet-analyze')};`);
const COL=new Function(inkOf+`return {bar:R(q('tactics-bar')),row:btns(q('tactics-row')),crow:btns(q('tactics-count-row')),cnt:((q('tactics-count')||q('strat-count')||{}).innerText||'').replace(/\\s+/g,' ').trim()};`);
const SUM=new Function(inkOf+`return {top:R(q('rev-summary-top')),back:R(q('rev-summary-back')),start:R(q('rev-summary-start')),menu:R(q('rev-summary-menu')),title:ink([...document.querySelectorAll('[data-ct="rev-summary-top"] [data-ct="top-title"]')][0]),titleTx:([...document.querySelectorAll('[data-ct="rev-summary-top"] [data-ct="top-title"]')].map(e=>e.innerText)[0]||'')};`);
const read=(b,c)=>b.page.evaluate(READ,{l:c.l,r:c.r});
const list=(bad)=>bad.slice(0,6).map(x=>'"'+x.n+'" '+x.s+' ('+x.at+')').join('; ')+(bad.length>6?' and '+(bad.length-6)+' more':'');
const where=(c)=>c.l||c.r?('the strips '+(c.l?'0..'+c.l:'')+(c.l&&c.r?' and ':'')+(c.r?(812-c.r)+'..812':'')):'the window\'s two sides';
// b and c over one or more readings of a screen
function strips(T,c,ms,what){const nb=ms.map(m=>m.nb),nt=ms.map(m=>m.nt);const B=[],X=[];ms.forEach((m,i)=>m.bad.forEach(x=>(x.k==='button'?B:X).push({...x,n:(ms.length>1&&what?what(i)+': ':'')+x.n})));
  say(ms.length>0&&Math.min(...nb)>=3&&B.length===0,T+'TC-LY30b no button is in '+where(c)+': '+(ms.length>1?ms.length+' readings of '+Math.min(...nb)+' to '+Math.max(...nb):nb[0])+' buttons'+(B.length?' - IN IT: '+list(B):''),B.slice(0,8));
  say(ms.length>0&&Math.min(...nt)>=3&&X.length===0,T+'TC-LY30c no line of text is in '+where(c)+': '+(ms.length>1?ms.length+' readings of '+Math.min(...nt)+' to '+Math.max(...nt):nt[0])+' lines'+(X.length?' - IN IT: '+list(X):''),X.slice(0,8));}
function board(T,ms,pin){const b0=ms[0]&&ms[0].board;const ok=ms.length>0&&ms.every(m=>m.board&&Math.abs(m.board.l-pin[0])<=0.5&&Math.abs(m.board.t-pin[1])<=0.5&&Math.abs(m.board.w-pin[2])<=0.5&&Math.abs(m.board.h-pin[2])<=0.5);
  say(ok,T+'TC-LY30d the board is where it was and as big: '+(b0?b0.w+' wide at '+b0.l+', '+b0.t:'not read')+' (before the change: '+pin[2]+' at '+pin[0]+', '+pin[1]+')'+(ms.length>1?', at all '+ms.length+' readings':''),ms.filter(m=>!m.board||Math.abs(m.board.l-pin[0])>0.5||Math.abs(m.board.w-pin[2])>0.5).slice(0,3).map(m=>m.board));}

// ── Lessons ──
async function lesson(b,c){const ms=[],F=[];let err=null,sh=null;const names=['the demo\'s first move','its end','practice'];
  try{await D.openLesson(b,'Openings',/^Italian Game$/);await D.startDemoPaused(b);await D.fwd(b,1);await b.settle(400);ms.push(await read(b,c));F.push(await b.page.evaluate(FOOT));
    await D.tapBtn(b,/^More for this lesson$/,600);sh=await b.page.evaluate(SHEET);await D.closeSheet(b);await b.settle(300);
    await D.toEnd(b);await b.settle(400);ms.push(await read(b,c));F.push(await b.page.evaluate(FOOT));
    await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,700);await b.settle(500);ms.push(await read(b,c));F.push(await b.page.evaluate(FOOT));}catch(e){err=short(e);}
  const T=c.n+' Lessons: ';const f=F[0];
  say(!err&&ms.length===3&&F.every(x=>x.foot&&x.row.length>=5&&x.crow.length===3),T+'TC-LY30a the Italian Game was read at its demo\'s first move, at its end and in practice, each with the board and both rows',{err});if(!ms.length||!f||!f.foot)return;
  strips(T,c,ms,i=>names[i]);board(T,ms,c.geo==='w568h320'?[3,0,320]:[c.l+3,0,375]);
  const fw=f.foot.w,want=fw>=360?SEVEN:(fw>=310?SIX:FIVE),got=f.row.map(x=>x.a),all=F.flatMap(x=>[...x.row,...x.crow]);
  say(JSON.stringify(got)===JSON.stringify(want)&&all.every(x=>Math.abs(x.h-44)<=0.5&&x.w>=43.5)&&!!sh&&sh.flip&&sh.analyze===!got.includes('Analyze this line')&&(!c.his||(got.length===6&&Math.abs(fw-322)<=1)),
    T+'TC-LY30e the foot is '+fw+' wide, so the row has '+want.length+' buttons ['+got.join(', ')+'], '+f.row.map(x=>x.w).join(', ')+' wide; the More sheet '+(sh&&sh.analyze?'carries':'does not carry')+' Analyze this line; every button of the two rows is 44 tall and at least 44 wide (the narrowest '+Math.min(...all.map(x=>x.w))+')',{got,want,sh});
  const lab=F.map(x=>!!x.cnt&&!!x.label&&x.label.l>=x.cnt.l-0.25&&x.label.r<=x.cnt.r+0.25);
  say(lab.every(Boolean),T+'TC-LY30f "'+f.labelTx.replace(/\s+/g,' ').trim()+'" lies inside its own button: '+(f.label?f.label.l+'..'+f.label.r:'?')+' in '+(f.cnt?f.cnt.l+'..'+f.cnt.r:'?'),F.map(x=>[x.label,x.cnt]));}

// ── Tactics and Strategy: every motif, every idea ──
async function tactics(b,c){for(const [name,n,next,re] of [['Tactics',13,'Next motif',/^Motif (\d+) of 13\b/],['Strategy',18,'Next idea',/^Idea (\d+) of 18\b/]]){const ms=[],K=[];let err=null;const T=c.n+' '+name+': ';
    try{if(name==='Tactics')await D.states['tactics'](b);else await b.tapText(/^Strategy$/,{wait:700});await b.settle(800);
      for(let k=0;k<n;k++){ms.push(await read(b,c));K.push(await b.page.evaluate(COL));if(k<n-1){await b.page.evaluate((nx)=>{const e=[...document.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')===nx&&x.getBoundingClientRect().width>1);if(e)e.click();},next);await b.settle(260);}}}catch(e){err=short(e);}
    const inOrder=K.filter((k,i)=>{const m=re.exec(k.cnt);return m&&+m[1]===i+1;}).length,k0=K[0];
    say(!err&&inOrder===n&&!!k0.bar&&k0.crow.length===3,T+'TC-LY30a all '+n+' were read in order ('+inOrder+'), each with the board beside its column',{err,cnt:K.map(k=>k.cnt).slice(0,3)});if(!ms.length||!k0||!k0.bar)continue;
    strips(T,c,ms,i=>(name==='Tactics'?'motif ':'idea ')+(i+1));board(T,ms,c.geo==='w568h320'?[3,0,320]:[c.l+3,0,375]);
    const end=(c.geo==='w568h320'?568:c.geo==='w667h375'?667:812)-c.r-8,cw=k0.bar.w,p=k0.crow[0],x=k0.crow[2],words=cw>=330;
    say(Math.abs(k0.bar.r-end)<=0.6&&!!p&&!!x&&p.words===(words?'Previous':'')&&x.words===(words?'Next':'')&&[p,x].every(q=>Math.abs(q.h-44)<=0.5&&q.w>=43.5),T+'TC-LY30g the column is '+cw+' wide and ends at '+k0.bar.r+' (8 before '+(c.r?'the strip':'the window\'s edge')+': '+end+'), so Previous and Next show '+(words?'their words':'their triangles alone')+': "'+(p&&p.words)+'" and "'+(x&&x.words)+'", '+(p&&p.w)+' and '+(x&&x.w)+' wide',{bar:k0.bar,p,x});}}

// ── the Review summary ──
async function toSummary(b){await b.home();await b.tile('Review');await b.settle(1200);await b.page.locator('[data-ct="game-opp"]').first().click();await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});await b.settle(900);}
async function summary(b,c){const T=c.n+' Review summary: ';const ms=[];let s=null,err=null;
  try{await toSummary(b);ms.push(await read(b,c));s=await b.page.evaluate(SUM);const moved=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-summary"] .scroll');if(!e||e.scrollHeight<=e.clientHeight+1)return false;e.scrollTop=e.scrollHeight;return true;});if(moved){await b.settle(400);ms.push(await read(b,c));}}catch(e){err=short(e);}
  say(!err&&ms.length>0&&!!s&&!!s.top&&!!s.back&&!!s.start&&!!s.menu&&!!s.title,T+'TC-LY30a the summary is up with its top row (back, "'+(s&&s.titleTx)+'", Start review, menu), read '+(ms.length>1?'at rest and scrolled to its end':'whole at rest'),{err,s});if(!ms.length||!s||!s.top||!s.back||!s.menu||!s.start||!s.title)return;
  strips(T,c,ms,i=>i?'scrolled':'at rest');const W=ms[0].vw,mid=(W+c.l-c.r)/2,cy=x=>(x.t+x.b)/2;
  say(Math.abs(s.back.l-(c.l+8))<=0.6&&Math.abs(s.menu.r-(W-c.r-8))<=0.6&&[s.back,s.menu].every(x=>Math.abs(x.w-44)<=0.6&&Math.abs(x.h-44)<=0.6)&&Math.abs(cy(s.back)-cy(s.menu))<=1&&Math.abs(cy(s.start)-cy(s.menu))<=1&&s.start.r<=s.menu.l-7.5&&s.title.r<=s.start.l-4&&s.title.l>=s.back.r+4&&Math.abs((s.title.l+s.title.r)/2-mid)<=1.5&&Math.abs(s.top.t-2)<=0.6&&Math.abs(s.top.h-46)<=0.6,
    T+'TC-LY30h the top row keeps its layout clear of the strips: the back arrow '+s.back.l+'..'+s.back.r+', the title '+s.title.l+'..'+s.title.r+' (centred on '+mid+'), Start review '+s.start.l+'..'+s.start.r+', the menu '+s.menu.l+'..'+s.menu.r+'; the row '+s.top.h+' tall at '+s.top.t,s);}

// ── the other sideways screens, once, printed and not judged ──
async function sweep(){const c=CELLS[0];const P=require('../drive/play'),Z=require('../drive/puzzles');
  const note=async(b,n)=>{await b.settle(500);const m=await read(b,c);const B=m.bad.filter(x=>x.k==='button'),X=m.bad.filter(x=>x.k==='text');L.note('SWEEP '+c.n+' '+n+': '+m.nb+' buttons and '+m.nt+' lines of text read; in a strip: '+(m.bad.length?(B.length+' buttons'+(B.length?' ('+list(B)+')':'')+', '+X.length+' lines'+(X.length?' ('+list(X)+')':'')):'nothing'));};
  const go=async(name,steps,store)=>{if(!SWEEP.includes(name))return;const b=await L.launch({geo:c.geo,realInsets:c.ins,name:'g466-sweep-'+name,store:{...STORE,...store}});await b.open();
    for(const [n,f] of steps){try{await f(b);await note(b,n);}catch(e){L.note('SWEEP '+c.n+' '+n+' NOT REACHED: '+short(e));}}await b.close();};
  await go('home',[['Home',async b=>{await b.home();}],['the coach screen',async b=>{await b.page.locator('[data-fix44="1"]').first().click();}],['the menu sheet over Home',async b=>{await b.open();await b.tapCt('home-menu',600);}],['the look sheet',async b=>{await b.open();await b.tapCt('home-look',600);}],['Discover',async b=>{await b.open();await b.tile('Discover');}],['the Openings list',async b=>{await D.group(b,'Openings');}]]);
  await go('lesson',[['the lesson\'s first card',async b=>{await D.openLesson(b,'Openings',/^Italian Game$/);}],['the lesson\'s More sheet',async b=>{await D.startDemoPaused(b);await D.tapBtn(b,/^More for this lesson$/,600);}],['the lesson list',async b=>{await D.closeSheet(b);await b.settle(300);await b.page.locator('[data-ct="lesson-count"]').first().click();}],
    ['the Tactics chooser',async b=>{await b.open();await D.states['tactics'](b);await b.page.locator('[data-ct="tactics-count"]').first().click();}]]);
  await go('review',[['the games list',async b=>{await b.tile('Review');await b.settle(900);}],['the Review move screen',async b=>{await toSummary(b);await R.startReview(b);await b.settle(700);}],['its More sheet',async b=>{await b.tapCt('rev-more',600);}],['analysis on the board',async b=>{await b.page.mouse.click(406,4);await b.settle(300);await b.tapCt('rev-fab',700);}]]);
  await go('play',[['the Play setup sheet',async b=>{await b.tile('Play');}],['a game against the computer',async b=>{await P.states['cpu-reply'](b);}],['its More sheet',async b=>{await P.tapBtn(b,/^More$/,600);}],['a finished game',async b=>{await P.states['pp-mate'](b);await b.settle(3500);}]]);
  await go('puzzles',[['the Puzzles roadmap',async b=>{await Z.states['roadmap'](b);}],['a puzzle',async b=>{await Z.states['train'](b);}],['a solved puzzle',async b=>{await Z.states['train-solved'](b);}]]);}

L.run(async()=>{
  if(SWEEP.length){await sweep();return;}
  for(const c of CELLS){if(ONLY.length&&!ONLY.includes(c.n))continue;
    const b=await L.launch({geo:c.geo,...(c.ins?{realInsets:c.ins}:{}),name:'g466-'+c.n.replace(/[^\d]+/g,'-'),store:STORE});await b.open();
    if(SCREENS.includes('lesson'))await lesson(b,c);if(SCREENS.includes('tactics'))await tactics(b,c);if(SCREENS.includes('summary'))await summary(b,c);
    say(b.errs.length===0,c.n+' TC-LY30 zero app errors',b.errs.slice(0,3));await b.close();}
},'466-sideways-screens-keep-out-of-both-side-strips');
