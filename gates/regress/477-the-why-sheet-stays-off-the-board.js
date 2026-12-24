'use strict';
// GEOMETRY [batch 17 B4, QA9]: upright, the narrowest and shortest named phone (se, 320x568, where the audit saw the sheet cover 35 points of the board), a wide and short one (short375),
// 360x640, 375x667, his phone (kunal761) and his phone as the Home Screen app lays it out (app: L.HOME_SCREEN_APP, real insets 51/31, where the page is taller than the layout viewport,
// so a sheet pinned to the viewport's foot stands elsewhere); his phone held sideways with its real insets (side: 812x375+0,21,47,47), where the sentence is in the white bubble and
// there is no sheet; and 1280x800 for the buttons alone.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: four reviews opened from recorded engine numbers - the audit's g5-long-endgame (its 21...Rd8 has the longest sentence with a why pill of the audit's games) and g4-club-b
//   (11.Qb3, the longest of all, with a best move to show), the Opera Game at 7.Qb3 (the audit's own steps) and a quiet game with no key moment; the sheet opened, its why pill played
//   out, its best move shown, scrolled to its end; the button row at the start, after one step and at the last move, and First and Last in the ... sheet.
//   NEVER VISITS: the analysis board's own row, a tablet's band (the sentence has a line of its own there), a game with no moves, real touch, larger system text.
// THE ENGINE BRANCH: every launch passes ct_pool '3'. The reviews are recorded; the play-out sentence and the engine's line are the app's live engine's, waited for: what they say is not
// asserted, only that they stand whole inside the sheet.
// gates/regress/477-the-why-sheet-stays-off-the-board.js - RV61. TC-RV61a..l. US-R288.
//
// WHY [batch 18, jobs/why-sheet-stays-off-the-board-and-its-sentence-wraps-2026-12-23; Kunal picked it on Wed 23 Dec 2026 (question 267) from the app audit of 22 Dec, findings A3-12,
// A3-08 and A3-05]: on a 320x568 phone the sheet behind the why chip grew over the board's bottom rank once its why pill was pressed (and at 375x761 a slip's sheet stood over two ranks);
// its play-out sentence was one line cut mid-word at the sheet's edge ("wins the pawn, w", 397 points in 337), the engine's line under it cut the same way with nothing to show that it
// scrolls; and First, Previous, Next, Last and the star were drawn at full strength where they do nothing. His rules: the board is never covered, long text scrolls inside.
//   a  the sheet's top is never above the board's bottom edge, whatever it holds
//   b  its foot is above the buttons, and every button that is on takes its tap with the sheet up
//   c  on opening, the first two lines of the move's sentence (or all of it) are in view
//   d  what does not fit scrolls inside it: at its end Ask why is whole and takes its tap, the first line and the cross have stayed, and the cross closes it
//   e  the foot fades while there is more below, and only then
//   f  the play-out sentence wraps inside the sheet, and nothing in the sheet but the engine's moves runs past its edge
//   g  the engine's moves are one line that scrolls sideways, its right edge faded while there is more that way, plain at its end
//   h  at the start First and Previous are switched off: faded, dead, and said so to a screen reader; one step later they are on
//   i  at the last move Next and Last are, and First and Previous are on; the same two buttons in the ... sheet
//   j  the star is, in a game with no key moment, and not in the others
//   k  the board stands where it was with the sheet closed, open and played out
//   l  sideways: the bubble's sentence inside the bubble, and h and i in its row; 1280x800: h, i and j in its row
// RE-KEYED RV64 (batch 18, his A on question 274): the sheet is the white bubble under the board now (gate 501 has what is new about it); every line of this gate still holds of it. What
// changed here is where the instrument looks: the part that scrolls is found from the sentence (it was from Ask why, which stands still under the text where there is room), and the fade is
// looked for at that part's own foot (it was the sheet's).
// THE INSTRUMENT finds what it reads by hooks older than this build (rev-grade-sheet, rev-playwhy, rev-engline, rev-ask-open, the buttons by their names), the scroller by its computed style
// and the fades by what is painted, never by a hook the change added (#432).
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=77 red=2 scope=trial:a6f7952b2fc2 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/why-sheet-stays-off-the-board-and-its-sentence-wraps-2026-12-23.json, break the-sheet-grows-over-the-board: the box (the white bubble since RV64) stands on the buttons and is as tall as its text up to 55% of the screen again, not the room under the board: a slip's text stands over the board's bottom ranks - red: TC-RV61a; the real code (bundle 523db7a4b561) 77 of 77 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=77 red=4 scope=trial:9509ff1ea7be how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/why-sheet-stays-off-the-board-and-its-sentence-wraps-2026-12-23.json, break the-play-out-sentence-is-one-line: the play-out's words stay on one line and are cut at the bubble's edge ('wins the pawn, w') - red: TC-RV61f; the real code (bundle 523db7a4b561) 77 of 77 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=77 red=6 scope=trial:6b13cb042be0 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/why-sheet-stays-off-the-board-and-its-sentence-wraps-2026-12-23.json, break buttons-that-do-nothing-look-live: First and Previous at the start and Next and Last at the last move are drawn and announced as live buttons again - red: TC-RV61h, TC-RV61i; the real code (bundle 523db7a4b561) 77 of 77 in the same run
const L=require('../lib');
const RV=require('../drive/review');
const AG=require('../drive/audit-games');
const fs=require('fs'),path=require('path');
const FX=path.join(__dirname,'..','fixtures');
const OPERA=JSON.parse(fs.readFileSync(path.join(FX,'opera-review-cache.json'),'utf8')).ct_evalcache;
const QUIET=JSON.parse(fs.readFileSync(path.join(FX,'477-a-quiet-game-reviewed.json'),'utf8'));   // twelve half moves of the closed Ruy Lopez, recorded by gates/record-audit-reviews.js: no key moment
const H=L.HOME_SCREEN_APP;
const CELLS={se:{geo:'se'},short375:{geo:'short375'},w360:{geo:'w360'},w375h667:{geo:'w375h667'},kunal761:{geo:'kunal761'},app:Object.assign({},H,{geo:L.geoKey(H.geo)}),
  side:{geo:'w812h375',realInsets:'0,21,47,47',side:true},wide:{geo:'w1280h800',wide:true}};
const READ=()=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return q.width<1&&q.height<1?null:{l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const vis=e=>{if(!e)return false;const q=e.getBoundingClientRect(),cs=getComputedStyle(e);return q.width>=1&&q.height>=1&&cs.visibility!=='hidden'&&cs.display!=='none';};const q=(k,p)=>[...(p||document).querySelectorAll('[data-ct="'+k+'"]')].find(vis)||null;
  const hit=(e)=>{const b=e.getBoundingClientRect(),h=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);return !!h&&(h===e||e.contains(h));};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const cells=g?[...g.children].slice(0,64).map(e=>e.getBoundingClientRect()):[];const board=cells.length?{t:r1(Math.min(...cells.map(x=>x.top))),b:r1(Math.max(...cells.map(x=>x.bottom))),l:r1(Math.min(...cells.map(x=>x.left))),r:r1(Math.max(...cells.map(x=>x.right)))}:null;
  const lines=(e)=>{if(!e)return [];const rg=document.createRange();rg.selectNodeContents(e);const o=[];for(const x of rg.getClientRects()){if(x.width<1||x.height<6)continue;const l=o.find(y=>Math.abs((y.t+y.b)/2-(x.top+x.bottom)/2)<6);if(l){l.r=Math.max(l.r,x.right);l.l=Math.min(l.l,x.left);l.t=Math.min(l.t,x.top);l.b=Math.max(l.b,x.bottom);}else o.push({l:x.left,r:x.right,t:x.top,b:x.bottom});}return o.map(x=>({l:r1(x.l),r:r1(x.r),t:r1(x.t),b:r1(x.b)}));};
  const sheet=q('rev-grade-sheet');const cmp=document.querySelector('[data-ct="rev-compact"]');const out={vw:innerWidth,vh:innerHeight,ply:cmp?+cmp.getAttribute('data-ply'):null,board};
  // the buttons of the row, by name
  const want=['First move','Previous move','Next move','Last move'];const row=q('rev-row1');out.btns={};for(const e of (row?[...row.querySelectorAll('button')]:[])){const n=e.getAttribute('aria-label')||'';const k=want.includes(n)?n:/key moment/.test(n)?'star':/^(Auto-play|Pause)$/.test(n)?'play':n;const cs=getComputedStyle(e);let op=1;for(let x=e;x&&x!==row;x=x.parentElement){const o=parseFloat(getComputedStyle(x).opacity);op*=isNaN(o)?1:o;}
    out.btns[k]={n,off:!!e.disabled,op:Math.round(op*100)/100,cx:r1(e.getBoundingClientRect().left+e.getBoundingClientRect().width/2),cy:r1(e.getBoundingClientRect().top+e.getBoundingClientRect().height/2),hit:hit(e),t:r1(e.getBoundingClientRect().top)};}
  if(sheet){const S=out.sheet=R(sheet);const ask=q('rev-ask-open',sheet),x=q('rev-grade-close',sheet),head=q('rev-move-line',sheet),txt=q('rev-why-txt',sheet),play=q('rev-playwhy',sheet),eng=q('rev-engline',sheet);
    let sc=txt||ask;while(sc&&sc!==document.body&&!(/auto|scroll/.test(getComputedStyle(sc).overflowY)))sc=sc.parentElement;if(sc&&!sheet.contains(sc))sc=null;const V=sc?sc.getBoundingClientRect():null;
    out.sc=sc?{sh:sc.scrollHeight,ch:sc.clientHeight,top:Math.round(sc.scrollTop),t:r1(V.top),b:r1(V.bottom)}:null;out.head=Object.assign({txt:(head&&head.innerText||'').replace(/\s+/g,' ').trim()},R(head));out.x=x?Object.assign(R(x),{hit:hit(x)}):null;out.ask=ask?Object.assign(R(ask),{hit:hit(ask)}):null;
    out.txt=txt?{s:(txt.innerText||'').replace(/\s+/g,' ').trim(),lines:lines(txt)}:null;out.play=play?{s:(play.innerText||'').replace(/\s+/g,' ').trim(),lines:lines(play)}:null;
    // anything but the engine's own row (and what it holds) whose ink runs past the sheet's inner edge
    out.past=[];const inner=S.r-8;for(const e of sheet.querySelectorAll('*')){if(eng&&(e===eng||eng.contains(e)))continue;const bl=e.closest('[data-ct="rev-bestline"]');if(bl&&!play&&bl.contains(e))continue;if(e.closest('[data-ct="rev-engwhy"]'))continue;for(const n of e.childNodes)if(n.nodeType===3&&n.nodeValue.trim()){const rg=document.createRange();rg.selectNodeContents(n);for(const y of rg.getClientRects())if(y.width>1&&y.right>inner+0.5){out.past.push({s:n.nodeValue.trim().slice(0,24),r:r1(y.right),inner:r1(inner)});break;}}}
    const mask=(e)=>{const cs=getComputedStyle(e);return /gradient/.test(cs.maskImage||cs.webkitMaskImage||'');};
    out.eng=eng?{sw:eng.scrollWidth,cw:eng.clientWidth,sl:Math.round(eng.scrollLeft),h:r1(eng.getBoundingClientRect().height),ws:getComputedStyle(eng).whiteSpace,ox:getComputedStyle(eng).overflowX,mask:mask(eng),s:(eng.innerText||'').replace(/\s+/g,' ').trim().slice(0,60),n:lines(eng).length}:null;
    out.fade=[...sheet.querySelectorAll('*')].some(e=>/linear-gradient/.test(getComputedStyle(e).backgroundImage)&&vis(e)&&e.getBoundingClientRect().bottom>=(V?V.bottom:S.b)-6&&getComputedStyle(e).pointerEvents==='none');}
  const bub=q('rev-side-bubble-txt');if(bub)out.bub=Object.assign(R(bub),{s:(bub.innerText||'').replace(/\s+/g,' ').trim(),lines:lines(bub),sh:bub.scrollHeight,ch:bub.clientHeight,oy:getComputedStyle(bub).overflowY});
  return out;};
const S1=(m)=>m&&m.sheet?('sheet '+m.sheet.t+'..'+m.sheet.b+', board to '+(m.board&&m.board.b)):'no sheet';
RV.keepGradeOpen(false);
L.run(async()=>{
  const V=(process.env.CT_G477_GEOS||Object.keys(CELLS).join(',')).split(',');if(V.length<Object.keys(CELLS).length)L.note('CT_G477_GEOS='+V.join(',')+': some sizes only - a part, never the suite');
  for(const cn of V){const c=CELLS[cn];if(!c)throw new Error('no cell '+cn);const {side,wide,...opt}=c;const P=(side?'812x375+0,21,47,47':wide?'1280x800':cn)+' ';
    const b=await L.launch(Object.assign({},opt,{store:Object.assign({ct_pool:'3',ct_evalcache:Object.assign({},OPERA,AG.cache(['g4-club-b','g5-long-endgame']),{[QUIET.key]:Object.assign({},QUIET.entry,{at:1766400000000})})},opt.store||{}),name:'g477-'+cn}));await b.open();
    const rd=()=>b.page.evaluate(READ);const open=async(pgn)=>{try{await RV.importPgn(b,pgn,90000);await RV.startReview(b);await b.settle(300);return await b.page.evaluate(()=>{const r=window.__ctReview;return r&&r.engine?{path:r.engine.path,plies:r.plies.length}:null;});}catch(e){L.note(P+String(e).slice(0,160));return null;}};
    const tap=async(bt)=>{if(!bt)return;await b.page.mouse.click(bt.cx,bt.cy);await b.settle(350);};
    // what a screen reader is told of the row's buttons: the browser's own accessibility tree
    const ax=async()=>{try{const s=await b.ctx.newCDPSession(b.page);const t=(await s.send('Accessibility.getFullAXTree')).nodes;await s.detach();const o={};for(const n of t){if(!n.role||n.role.value!=='button'||!n.name)continue;const d=(n.properties||[]).find(p=>p.name==='disabled');o[n.name.value]=!!(d&&d.value&&d.value.value);}return o;}catch(e){return {err:String(e).slice(0,120)};}};
    const offs=(m,names)=>names.map(n=>{const x=m&&m.btns[n];return !!x&&x.off&&x.op<=0.6;});const ons=(m,names)=>names.every(n=>{const x=m&&m.btns[n];return !!x&&!x.off&&x.op>=0.99;});
    const has=(m,n)=>!!(m&&m.btns[n]);const sayB=(m)=>m?Object.keys(m.btns).filter(k=>/move$|star/.test(k)).map(k=>k.replace(' move','')+(m.btns[k].off?' off ':' on ')+m.btns[k].op).join(', '):'none';
    // ── j. the star of a game with no key moment ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    const q0=await open(QUIET.pgn),m0=await rd();const bd=m0.board;
    L.say(!!q0&&q0.path==='cache'&&q0.plies===QUIET.plies,P+'TC-RV61 PRECONDITION the quiet game is open from its recorded review ('+(q0&&q0.path)+', '+(q0&&q0.plies)+' half moves)',q0);
    if(!side){await tap(m0.btns.star);const m1=await rd();const a=await ax();
      L.say(has(m0,'star')&&m0.btns.star.n==='No key moments in this game'&&offs(m0,['star'])[0]&&m1.ply===m0.ply&&a['No key moments in this game']===true,P+'TC-RV61j in a game with no key moment the star is switched off: faded ('+(m0.btns.star&&m0.btns.star.op)+'), a tap changes nothing, and a screen reader is told so',{star:m0.btns.star,ply:[m0.ply,m1.ply],ax:a['No key moments in this game']});}
    // ── h, i. the two ends of a long game ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    const g5=await open(AG.pgn('g5-long-endgame')),N=g5&&g5.plies;const back=['First move','Previous move'],fwd=['Next move','Last move'];
    {const s0=await rd(),bk=back.filter(n=>has(s0,n)),fw=fwd.filter(n=>has(s0,n));const a0=await ax();for(const n of bk)await tap(s0.btns[n]);const s1=await rd();
     L.say(!!s0&&s0.ply===0&&bk.length===2&&fw.length===2&&offs(s0,bk).every(Boolean)&&ons(s0,fw)&&s1.ply===0&&bk.every(n=>a0[n]===true)&&fw.every(n=>a0[n]===false),P+'TC-RV61h at the start '+bk.map(n=>n.replace(' move','')).join(' and ')+' switched off - faded, a tap does nothing, said to a screen reader - and '+fw.map(n=>n.replace(' move','')).join(' and ')+' on ('+sayB(s0)+')',{ply:[s0.ply,s1.ply],btns:s0.btns,ax:bk.concat(fw).map(n=>[n,a0[n]])});
     if(has(s0,'star'))L.say(ons(s0,['star']),P+'TC-RV61j (must still) with key moments the star is on ('+s0.btns.star.n+')',s0.btns.star);
     if(wide){await b.page.keyboard.press('ArrowRight');await b.settle(500);}else await RV.goPly(b,1);const s2=await rd();L.say(s2.ply===1&&ons(s2,bk.concat(fw)),P+'TC-RV61h one move in, all of them are on ('+sayB(s2)+')',s2.btns);
     if(wide)await RV.navTap(b,'Last move');else await RV.goPly(b,N);await b.settle(400);const e0=await rd(),a1=await ax();for(const n of fw)await tap(e0.btns[n]);const e1=await rd();
     L.say(e0.ply===N&&offs(e0,fw).every(Boolean)&&ons(e0,bk)&&e1.ply===N&&fw.every(n=>a1[n]===true)&&bk.every(n=>a1[n]===false),P+'TC-RV61i at the last move '+fw.map(n=>n.replace(' move','')).join(' and ')+' switched off, '+bk.map(n=>n.replace(' move','')).join(' and ')+' on ('+sayB(e0)+')',{ply:[e0.ply,e1.ply],btns:e0.btns,ax:bk.concat(fw).map(n=>[n,a1[n]])});
     if(!wide){let sh=null;try{await b.tapCt('rev-more',400);sh=await b.page.evaluate(()=>{const o={};for(const n of ['First move','Last move']){const e=document.querySelector('[data-ct="rev-sheet-nav"] button[aria-label="'+n+'"]');const v=e?parseFloat(getComputedStyle(e).opacity):0;o[n]=e?{off:!!e.disabled,op:isNaN(v)?1:v}:null;}return o;});await RV.closeSheet(b);}catch(e){L.note(P+String(e).slice(0,160));}
       L.say(!!sh&&!!sh['Last move']&&sh['Last move'].off&&sh['Last move'].op<=0.6&&!!sh['First move']&&!sh['First move'].off&&sh['First move'].op>=0.99,P+'TC-RV61i the ... sheet says the same there: Last off, First on',sh);}}
    if(wide){L.say(b.errs.length===0,P+'zero app errors',b.errs.slice(0,3));await b.close();continue;}
    // ── the sheet, in five states ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    const waitPlay=async()=>{for(let k=0;k<40;k++){const m=await rd();const e=m.eng;if((m.play||!m.sheet)&&(side||(e&&/\d/.test(e.s)&&e.sw>0&&!/^\S*\s*…?$/.test(e.s))))break;await b.page.waitForTimeout(300);}await b.page.waitForTimeout(700);};
    const states=[];const upd=async(name,m)=>{states.push([name,m]);if(process.env.CT_G477_SHOT)await b.shot(process.env.CT_G477_SHOT+'-'+cn+'-'+name.replace(/[^A-Za-z0-9]+/g,'-'));};
    const G=[['21...Rd8',null,42,'rev-playout'],['7.Qb3',RV.PGN_OPERA,13,'rev-playout'],['11.Qb3',AG.pgn('g4-club-b'),21,'rev-best']];
    for(const [nm,pgn,n,pill] of G){let r=g5;if(pgn)r=await open(pgn);
      L.say(!!r&&r.path==='cache',P+'TC-RV61 PRECONDITION the game of '+nm+' is open from its recorded review ('+(r&&r.path)+')',r);if(!r)continue;
      await RV.goPly(b,n);
      if(side){await b.settle(500);const m=await rd();const B=m.bub;L.say(!!B&&B.lines.length>0&&B.lines.every(l=>l.l>=B.l-0.5&&l.r<=B.r+0.5)&&(B.sh<=B.ch+1||/auto|scroll/.test(B.oy)),P+'TC-RV61l '+nm+': the bubble\'s sentence stands inside it, '+(B&&B.lines.length)+' lines, the widest to '+(B&&Math.max(...B.lines.map(l=>l.r)))+' of '+(B&&B.r),B);
        if(process.env.CT_G477_SHOT&&nm==='7.Qb3')await b.shot(process.env.CT_G477_SHOT+'-side');continue;}
      await RV.gradeSheet(b,true);await b.settle(500);const m1=await rd();await upd(nm+' opened',m1);
      // c, d, e, b on the sheet as it opens
      const L1=(m1.txt&&m1.txt.lines)||[],SC=m1.sc,seen=SC?L1.filter(l=>l.t>=SC.t-1&&l.b<=SC.b+1.5).length:0;
      L.say(!!m1.sheet&&L1.length>0&&(seen===L1.length||seen>=2),P+'TC-RV61c '+nm+' ('+(m1.head&&m1.head.txt)+'): on opening, '+seen+' of the sentence\'s '+L1.length+' lines are in view',{lines:L1,sc:SC});
      L.say(!!m1.sheet&&Object.keys(m1.btns).length>0&&m1.sheet.b<=Math.min(...Object.values(m1.btns).map(x=>x.t))+0.5&&Object.values(m1.btns).filter(x=>!x.off).every(x=>x.hit),P+'TC-RV61b '+nm+': the sheet ends at '+(m1.sheet&&m1.sheet.b)+', above the buttons ('+Math.min(...Object.values(m1.btns).map(x=>x.t))+'), and each takes its tap',m1.btns);
      if(await b.page.$('[data-ct="rev-grade-sheet"] [data-ct="'+pill+'"]')){await b.page.click('[data-ct="rev-grade-sheet"] [data-ct="'+pill+'"]');if(pill==='rev-playout')await waitPlay();else await b.settle(2600);}else L.note(P+nm+': no '+pill+' in the sheet');
      const m2=await rd();await upd(nm+(pill==='rev-best'?' its best move shown':' played out'),m2);
      if(pill==='rev-playout'){const pl=m2.play&&m2.play.lines||[];
        L.say(!!m2.play&&/\S+ \S+/.test(m2.play.s)&&pl.length>=1&&pl.every(l=>l.r<=m2.sheet.r-8)&&m2.past.length===0,P+'TC-RV61f '+nm+' played out: "'+(m2.play&&m2.play.s)+'" stands in '+pl.length+' line'+(pl.length===1?'':'s')+' inside the sheet, and nothing else but the engine\'s moves runs past its edge ('+m2.past.length+')',{play:m2.play,past:m2.past,sheet:m2.sheet});
        const e1=m2.eng;const e2=e1&&e1.sw>e1.cw+1?await b.page.evaluate(async()=>{const e=document.querySelector('[data-ct="rev-grade-sheet"] [data-ct="rev-engline"]');e.scrollLeft=e.scrollWidth;await new Promise(r=>setTimeout(r,300));const cs=getComputedStyle(e);return {sl:Math.round(e.scrollLeft),left:Math.round(e.scrollWidth-e.clientWidth-e.scrollLeft),mask:/gradient/.test(cs.maskImage||cs.webkitMaskImage||'')};}):null;
        L.say(!!e1&&e1.ws==='nowrap'&&e1.n===1&&/auto|scroll/.test(e1.ox)&&(e1.sw>e1.cw+1?(e1.mask&&!!e2&&e2.left<=1&&e2.sl>0&&!e2.mask):!e1.mask),P+'TC-RV61g '+nm+': the engine\'s moves are one line'+(e1&&e1.sw>e1.cw+1?(' that scrolls ('+e1.sw+' in '+e1.cw+'), its right edge faded, and plain once scrolled to its end'):(' that fits ('+(e1&&e1.sw)+' in '+(e1&&e1.cw)+'), with no fade')),{before:e1,end:e2});}
      // d, e: scrolled to its end
      const d1=await b.page.evaluate(async()=>{const s=document.querySelector('[data-ct="rev-grade-sheet"]');let e=s&&s.querySelector('[data-ct="rev-why-txt"]');while(e&&s.contains(e)&&!/auto|scroll/.test(getComputedStyle(e).overflowY))e=e.parentElement;if(!e||!s.contains(e))return false;e.scrollTop=e.scrollHeight;await new Promise(r=>setTimeout(r,300));return true;});
      const m3=await rd();const more=!!(m2.sc&&m2.sc.sh>m2.sc.ch+1);
      L.say(!!m2.sheet&&!!m2.sc&&m2.fade===more&&(!d1||m3.fade===false),P+'TC-RV61e '+nm+': '+(more?('there is more below ('+m2.sc.sh+' in '+m2.sc.ch+') and the foot fades; at its end it does not'):('all of it fits ('+(m2.sc&&m2.sc.sh)+' in '+(m2.sc&&m2.sc.ch)+') and nothing fades')),{open:m2.fade,end:m3.fade,sc:m2.sc});
      L.say(!!m3.sheet&&!!m3.ask&&m3.ask.h>=44&&m3.ask.t>=m3.sheet.t&&m3.ask.b<=m3.sheet.b+0.5&&m3.ask.hit&&!!m3.x&&m3.x.hit&&m3.x.t>=m3.sheet.t-0.5&&Math.abs(m3.head.t-m2.head.t)<=0.5&&m3.head.b<=m3.ask.t+0.5,P+'TC-RV61d '+nm+': scrolled to its end, Ask why is whole ('+(m3.ask&&(m3.ask.t+'..'+m3.ask.b))+' in '+(m3.sheet&&(m3.sheet.t+'..'+m3.sheet.b))+') and takes its tap; the first line and the cross have stayed',{ask:m3.ask,x:m3.x,head:m3.head});
      await upd(nm+' at its end',m3);
      await b.page.click('[data-ct="rev-grade-close"]').catch(()=>{});await b.settle(350);const m4=await rd();L.say(!m4.sheet,P+'TC-RV61d '+nm+': the cross closes it',m4.sheet);states.push([nm+' closed',m4]);}
    if(side){L.say(b.errs.length===0,P+'zero app errors',b.errs.slice(0,3));await b.close();continue;}
    // ── a, k over every state ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
    const up=states.filter(x=>x[1].sheet);const over=up.filter(([,m])=>!(m.sheet.t>=m.board.b-0.5));
    L.say(up.length>=9&&over.length===0,P+'TC-RV61a the sheet never covers the board: '+up.map(([n,m])=>n+' '+m.sheet.t).join('; ')+' (the board ends at '+(bd&&bd.b)+'; '+over.length+' of '+up.length+' over it)',over.map(([n,m])=>[n,m.sheet,m.board]));
    const mv=states.filter(([,m])=>!m.board||['t','b','l','r'].some(k=>Math.abs(m.board[k]-bd[k])>0.5));L.say(states.length>=9&&mv.length===0,P+'TC-RV61k the board stands where it was in all '+states.length+' states ('+(bd&&(bd.t+'..'+bd.b))+')',mv.map(([n,m])=>[n,m.board]));
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,P+'zero app errors',b.errs.slice(0,3));await b.close();}
});
