'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; no line here reads an engine number.
// gates/regress/502-new-game-sheet-sideways-is-two-halves-at-full-size.js - ON A PHONE HELD SIDEWAYS NEW GAME IS TWO HALVES AT FULL SIZE: THE OPPONENTS AND
// THE TWO SCAN BUTTONS AT THE LEFT, WHITE OR BLACK, COACH MODE, TIME AND START GAME AT THE RIGHT. TC-LY27k..s (gate 422 holds the job's a to i).
//
// WHY [#557 batch 18 B5, on seat B3's trial; jobs/smallest-text-is-12-points-board-letters-grow-with-the-board-2026-12-21 and its gap of 23 Dec 2026; his A
// on question 268, "two halves", picked on pictures]. The sheet was a 660 column drawn at 75 to 86 in a hundred to fit 375 points of height, so its
// 12 point words were 9 to 10.4 on the glass and its 44 point buttons 33 to 38, while 150 to 300 points of the width stood empty. Gate 422 reads font sizes
// before any scaling and could not see it.
//
// HOW IT READS. DRAWN SIZE is the font size times every zoom and every transform's scale above it. A second instrument uses neither: the width a line of
// words takes on the page over the width the same words take on a canvas at the font size; the two must agree. Buttons are found by what they say. The
// strips and the home bar are what env() says on the page. Overlaps, cut words and words past their box are gates/drive/layout.js's reading (gate 177).
//  TC-LY27k PRECONDITION the sheet is up in that state, held sideways, with its words, its buttons and the strips the launch asked for
//  TC-LY27l every word is drawn at 12 points or more, and both instruments say the sheet is not scaled
//  TC-LY27m every button, the time row and the strength slider are 44 points or more both ways
//  TC-LY27n two halves: the six opponents and the two scan buttons are left of White, Black, Coach mode, Time and Start game, and the scan buttons and
//           Start game stand on one line at the foot; on the opponent screen the five cards stand in one row over both halves, Strength at the left under them
//  TC-LY27o nothing scrolls, no words are cut, past their box or over others, and the line under Start game is one line. AT 568x320 the choices alone may
//           scroll where a line stands over them or the Online note is long (days a move, the kept game, Review's note): Start game stays, the rest is reached
//  TC-LY27p nothing is in a side strip, under the home bar or off the screen
//  TC-LY27q Start game is in one place in every state of that size, whichever opponent is picked, and takes a tap there
//  TC-LY27r upright (375x761 with his insets, 320x568) and in a computer window (1280x800) the sheet is as it was: one column 351, 296 and 660 wide with
//           Start game across it
//  TC-LY27s zero app errors
// STATES: the computer; the same with Coach mode, Viktor and a clock (the longest line under Start game); the opponent screen; Pass and Play; Online; Online
// with days a move; over a kept game (Pass and Play, the computer, Start game tapped once); from Review's Play from here (his phone's size only).
// NOT COVERED: a scan's answers on this sheet (seat B3 measured the four at 812x375 on the trial: nothing under 12, nothing scrolled, Start game in place).
// CELLS AND BLOCKS: CT_G502_CELLS=his,w761h375,w667h375,w568h320,big and CT_G502_BLOCKS=main,kept,review,forms narrow the run (a scoped run is never the
// whole gate).
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=67 red=47 scope=trial:ae1a97eba563 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/smallest-text-is-12-points-board-letters-grow-with-the-board-2026-12-21--new-game-sideways.json, break the-shrunk-column-again: a phone held sideways gets the 660 column drawn small to fit (or, under 720 wide, the upright column that scrolls) again: words of 9 to 10.4 points, 33 point buttons, no halves - red: TC-LY27l, TC-LY27m, TC-LY27n, TC-LY27o, TC-LY27p, TC-LY27q; the real code (bundle e8b82e280412) 67 of 67 in the same run (the run with the most red of 5)
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=67 red=9 scope=trial:a473c4c40c53 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/smallest-text-is-12-points-board-letters-grow-with-the-board-2026-12-21--new-game-sideways.json, break into-the-side-strips: the sheet runs to 12 from the window's edges whatever the strips are, so the opponents start in the left one and the choices end in the right one - red: TC-LY27p; the real code (bundle e8b82e280412) 67 of 67 in the same run (the run with the most red of 5)
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=67 red=7 scope=trial:28ad80709ba9 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/smallest-text-is-12-points-board-letters-grow-with-the-board-2026-12-21--new-game-sideways.json, break start-game-follows-the-choices: the halves take the height of what is in them, so Start game stands right under them and moves when the opponent changes - red: TC-LY27q; the real code (bundle e8b82e280412) 67 of 67 in the same run (the run with the most red of 5)
const L=require('../lib');const P=require('../drive/play');const R=require('../drive/review');const LAY=require('../drive/layout');const K=require('../drive/kept');
const pick=(k,all)=>(process.env[k]?process.env[k].split(','):all).map(s=>s.trim()).filter(Boolean);
const BLOCKS=pick('CT_G502_BLOCKS',['main','kept','review','forms']);
const SIDE={his:{geo:'w812h375',realInsets:'0,21,47,47',at:'812x375+0,21,47,47',ins:[47,47,21]},w761h375:{geo:'w761h375',at:'761x375',ins:[0,0,0]},w667h375:{geo:'w667h375',at:'667x375',ins:[0,0,0]},
  w568h320:{geo:'w568h320',at:'568x320',ins:[0,0,0]},big:{geo:'w932h430',realInsets:'0,21,59,59',at:'932x430+0,21,59,59',ins:[59,59,21]}};
const CELLS=pick('CT_G502_CELLS',Object.keys(SIDE));
const FORMS=[['kunal761','375x761+51,31',351],['se','320x568',296],['w1280h800','1280x800',660]];
const short=(e)=>String(e&&e.message||e).split('\n')[0].slice(0,200);

const READ=()=>{
  const r1=v=>Math.round(v*10)/10,r2=v=>Math.round(v*100)/100;const R=q=>({l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)});
  const pr=document.createElement('div');pr.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';document.body.appendChild(pr);
  const pc=getComputedStyle(pr),ins={r:parseFloat(pc.paddingRight)||0,b:parseFloat(pc.paddingBottom)||0,l:parseFloat(pc.paddingLeft)||0};pr.remove();
  const sheet=document.querySelector('[data-ct="setup-sheet"]');if(!sheet)return null;let fx=sheet;while(fx&&getComputedStyle(fx).position!=='fixed')fx=fx.parentElement;if(!fx)return null;
  const cs=getComputedStyle,gone=e=>{for(let p=e;p&&p.nodeType===1;p=p.parentElement){const c=cs(p);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<0.05)return true;}return false;};
  const scale=e=>{let z=1;for(let p=e;p&&p.nodeType===1;p=p.parentElement){const c=cs(p),v=parseFloat(c.zoom);if(v>0)z*=v;if(c.transform&&c.transform!=='none'){const m=new DOMMatrixReadOnly(c.transform);z*=Math.hypot(m.a,m.b)||1;}if(c.scale&&c.scale!=='none')z*=parseFloat(c.scale)||1;}return z;};
  const cv=document.createElement('canvas').getContext('2d');const say=e=>(e.innerText||'').replace(/\s+/g,' ').trim();
  const texts=[];const w=document.createTreeWalker(fx,NodeFilter.SHOW_TEXT);
  for(let n;(n=w.nextNode());){const p=n.parentElement;if(!n.nodeValue.trim()||!p||p.closest('script,style,option,optgroup')||gone(p))continue;
    const g=document.createRange();g.selectNodeContents(n);const rs=[...g.getClientRects()].filter(q=>q.width>0.5&&q.height>0.5);if(!rs.length)continue;
    const c=cs(p),f=parseFloat(c.fontSize),z=scale(p);let ratio=null;
    if(rs.length===1&&cv){let s=n.nodeValue.replace(/\s+/g,' ');if(c.textTransform==='uppercase')s=s.toUpperCase();cv.font=(c.fontStyle!=='normal'?c.fontStyle+' ':'')+c.fontWeight+' '+f+'px '+c.fontFamily;try{cv.letterSpacing=(parseFloat(c.letterSpacing)||0)+'px';}catch(e){}const m=cv.measureText(s).width;if(m>8)ratio=r2(rs[0].width/m);}
    const q={left:Math.min(...rs.map(x=>x.left)),top:Math.min(...rs.map(x=>x.top)),right:Math.max(...rs.map(x=>x.right)),bottom:Math.max(...rs.map(x=>x.bottom))};q.width=q.right-q.left;q.height=q.bottom-q.top;
    texts.push({s:n.nodeValue.replace(/\s+/g,' ').trim().slice(0,60),f:r2(f),z:Math.round(z*1000)/1000,drawn:r2(f*z),ratio,lines:new Set(rs.map(x=>Math.round(x.top/3))).size,...R(q)});}
  const ctl=[];for(const e of fx.querySelectorAll('button,label,input[type=range]')){if(gone(e))continue;const q=e.getBoundingClientRect();if(q.width<2||q.height<2)continue;const x=q.left+q.width/2,y=q.top+q.height/2;const h=x>=0&&y>=0&&x<innerWidth&&y<innerHeight?document.elementFromPoint(x,y):null;
    ctl.push({n:(say(e)||e.getAttribute('aria-label')||(e.type==='range'?'the strength slider':'?')).slice(0,80),...R(q),tap:!!h&&(h===e||e.contains(h))});}
  const scr=[];for(const e of [fx,...fx.querySelectorAll('*')]){const c=cs(e);if(!/auto|scroll/.test(c.overflowY+' '+c.overflowX))continue;const dy=e.scrollHeight-e.clientHeight,dx=e.scrollWidth-e.clientWidth;if(dy>1||dx>1)scr.push({id:e===fx||e===sheet?'the sheet':(say(e).slice(0,18)+'..'),dy,dx,own:e===fx||e===sheet});}
  return {vw:innerWidth,vh:innerHeight,ins,sheet:R(sheet.getBoundingClientRect()),texts,ctl,scr};};
// where a choice may scroll: what is under the fold of an inner box comes whole into it when that box is scrolled to its end
const REACH=()=>{const sheet=document.querySelector('[data-ct="setup-sheet"]');const bad=[];for(const e of sheet.querySelectorAll('*')){if(!/auto|scroll/.test(getComputedStyle(e).overflowY)||e.scrollHeight-e.clientHeight<=1)continue;const was=e.scrollTop;e.scrollTop=e.scrollHeight;
    const k=e.getBoundingClientRect();const last=[...e.querySelectorAll('button,label,div')].filter(x=>(x.innerText||'').trim()).map(x=>x.getBoundingClientRect()).filter(q=>q.height>1).sort((a,b)=>b.bottom-a.bottom)[0];if(!last||last.bottom>k.bottom+0.6)bad.push((e.innerText||'').replace(/\s+/g,' ').trim().slice(0,24));e.scrollTop=was;}return bad;};

const LEFT=['Online','Computer','Pass & Play','Friends','Play nearby','Tournaments','Scan with camera','Upload a photo'],BOTS=['Pip','Rosa','Milo','Astrid','Viktor'];
const START=/^(Start game|Continue|Play this position|Tap again to discard your game)/;
const named=(m,w)=>m.ctl.find(c=>c.n===w||c.n.endsWith(' '+w)||c.n.startsWith(w+' ')||c.n.includes(' '+w+' '));
const box=x=>x?x.l+'..'+x.r+' x '+x.t+'..'+x.b:'none';
const list=(a,f)=>a.length?a.slice(0,5).map(f).join('; ')+(a.length>5?' and '+(a.length-5)+' more':''):'none';
const starts={};   // the first Start game box of each size: every later state of that size is held to it

// one state of the sheet: every line about it. o.right: what stands in the right half; o.cards: the opponent screen; o.scroll: the choices may scroll at 568x320
async function look(b,c,name,o){const T=c.at+' '+name+' TC-LY27';await P.scrollSheetTop(b).catch(()=>{});await b.settle(250);let m=null,lay=null,err=null;
  try{m=await b.page.evaluate(READ);lay=await b.page.evaluate(LAY.MEASURE);}catch(e){err=short(e);}
  const ok=!!m&&!err&&m.vw>m.vh&&m.texts.length>=18&&m.ctl.length>=9&&[m.ins.l,m.ins.r,m.ins.b].every((v,i)=>v===c.ins[i]);
  L.say(ok,T+'k PRECONDITION the New game sheet is up and read: '+(m?m.texts.length+' words and lines, '+m.ctl.length+' controls; the strips '+m.ins.l+' and '+m.ins.r+', the home bar '+m.ins.b:'NOT READ'),{err});if(!ok)return;
  const small=m.texts.filter(x=>x.drawn<11.95),off=m.texts.filter(x=>x.ratio!=null&&Math.abs(x.ratio-1)>0.03),n2=m.texts.filter(x=>x.ratio!=null).length,z=[...new Set(m.texts.map(x=>x.z))],lo=m.texts.slice().sort((p,q)=>p.drawn-q.drawn)[0];
  L.say(!small.length&&!off.length&&n2>=12,T+'l every word is drawn at 12 points or more: the smallest is '+lo.drawn+' ("'+lo.s.slice(0,24)+'"), under 12: '+list(small,x=>'"'+x.s.slice(0,18)+'" '+x.drawn)+'; the scale is '+z.join(' and ')+', and '+n2+' lines measured by their width say so too ('+(off.length?list(off,x=>'"'+x.s.slice(0,18)+'" '+x.ratio):'all 1')+')',{small:small.slice(0,8),off:off.slice(0,5)});
  const low=m.ctl.filter(x=>x.h<43.95||x.w<43.95),least=m.ctl.slice().sort((p,q)=>Math.min(p.w,p.h)-Math.min(q.w,q.h))[0];
  L.say(!low.length,T+'m every control is 44 points or more both ways ('+m.ctl.length+' read; the least is '+least.n.slice(0,20)+', '+least.w+' by '+least.h+'): under 44 '+list(low,x=>x.n.slice(0,18)+' '+x.w+' by '+x.h),{low:low.slice(0,8)});
  const st=m.ctl.find(x=>START.test(x.n)),may=!!o.scroll&&c.geo==='w568h320';   /* may: the one size and the states where the choices alone may scroll, so a tile's box may run on under its half's fold */
  if(o.cards){const cs=BOTS.map(n=>named(m,n)),sl=m.ctl.find(x=>x.n==='the strength slider'),all=cs.every(Boolean);
    L.say(all&&!!sl&&!!st&&cs.every(x=>Math.abs(x.t-cs[0].t)<=1)&&cs[0].l<=sl.l+12&&cs[4].r>=st.r-1.5&&cs.every(x=>x.b<=Math.min(sl.b-20,st.t)+0.5)&&sl.r<=st.l+0.5,T+'n the five opponents stand in one row over both halves ('+(all?cs[0].l+'..'+cs[4].r+' at '+cs[0].t:'NOT FOUND')+'), Strength at the left under them ('+box(sl)+') and Start game at the right ('+box(st)+')',{cards:cs.map(box)});}
  else{const lf=LEFT.map(n=>named(m,n)),rt=o.right.map(n=>named(m,n)).concat(st||null),miss=LEFT.concat(o.right,['Start game']).filter((n,i)=>!lf.concat(rt)[i]);const maxL=Math.max(...lf.filter(Boolean).map(x=>x.r)),minR=Math.min(...rt.filter(Boolean).map(x=>x.l)),scan=lf[6];
    L.say(!miss.length&&maxL<=minR-6&&!!scan&&!!st&&Math.abs(scan.t-st.t)<=1&&lf.slice(0,6).every(x=>x&&(may||x.b<=scan.t+0.5)),T+'n two halves: the six opponents with the two scan buttons under them end at '+maxL+', '+o.right.concat('Start game').join(', ')+' begin at '+minR+', and the scan buttons and Start game stand on one line ('+(scan&&scan.t)+' and '+(st&&st.t)+')'+(miss.length?' - NOT FOUND '+miss.join(', '):''),{left:lf.map(box),right:rt.map(box)});}
  const inner=m.scr.filter(x=>!x.own),own=m.scr.filter(x=>x.own);let bad=[];if(may&&inner.length)bad=await b.page.evaluate(REACH).catch(e=>[short(e)]);
  const F=((lay&&lay.findings)||[]).filter(x=>/^(overlap|cut|spill|sideways)$/.test(x.kind||x[0]||'')),cap=m.texts.filter(x=>/^(vs |Pass & play on one device|Online \u00b7)/.test(x.s));
  L.say(!own.length&&(may?!bad.length:!inner.length)&&!!lay&&!!lay.findings&&!F.length&&cap.length===1&&cap[0].lines===1,T+'o nothing scrolls ('+(m.scr.length?m.scr.map(x=>x.id+' by '+Math.max(x.dy,x.dx)).join(', ')+(may&&!own.length?': allowed at this size, and the rest of it is reached':''):'nothing hidden')+'), no words are cut, past their box or over others ('+list(F,x=>JSON.stringify(x).slice(0,140))+'), and the line under Start game is one line ('+cap.map(x=>'"'+x.s+'"').join(', ')+')',{scr:m.scr,bad,found:F.slice(0,5)});
  const out=m.texts.map(x=>({n:x.s,...x})).concat(m.ctl).filter(x=>x.l<m.ins.l-0.5||x.r>m.vw-m.ins.r+0.5||x.t<-0.5||(x.b>m.vh-m.ins.b+0.5&&!(may&&inner.length)));
  L.say(!out.length,T+'p nothing is in a side strip, under the home bar or off the screen: '+list(out,x=>x.n.slice(0,18)+' '+box(x)),{out:out.slice(0,6)});
  const k=c.at;if(st&&!starts[k])starts[k]={...st,name};const s0=starts[k];
  L.say(!!st&&st.tap&&['l','t','w','h'].every(q=>Math.abs(st[q]-s0[q])<=0.6),T+'q "'+(st?st.n:'NO START BUTTON')+'" is in the place Start game has at this size ('+box(st)+(s0&&s0.name!==name?'; '+s0.name+' '+box(s0):'')+') and takes a tap there: '+(st&&st.tap),{st,first:s0});}

const open=async(c,name)=>{const b=await L.launch({geo:c.geo,...(c.realInsets?{realInsets:c.realInsets}:{}),name:'g502-'+name+'-'+c.geo,store:{ct_pool:'3'}});await b.open();return b;};
const tap=(b,re,wait)=>P.tapBtn(b,re,wait==null?350:wait);
const guard=async(T,f)=>{try{await f();}catch(e){L.say(false,T+' DENOMINATOR every state was reached ('+short(e)+')');}};
const CPU=['White','Black','Coach mode','Time:'];

async function main(c){const b=await open(c,'main'),shot=(n)=>c.realInsets?b.shot('557-ly27-new-game-sideways-'+c.geo+'-'+n):null;
  await guard(c.at+' the sheet TC-LY27k',async()=>{await P.states['setup'](b);await look(b,c,'Computer:',{right:CPU});await shot('computer');
    await tap(b,/^Computer$/,450);await tap(b,/^Viktor\n/);await look(b,c,'Choose your opponent:',{cards:true});await shot('choose-your-opponent');
    await P.botBack(b);await b.tapCt('setup-coach',250);await P.selectTime(b,'10 min');await look(b,c,'Computer, Viktor, Coach mode, 10 minutes:',{right:CPU});
    await tap(b,/^Pass & Play$/);await P.selectTime(b,null);await look(b,c,'Pass and Play:',{right:['Time:']});
    await tap(b,/^Online$/);await look(b,c,'Online:',{right:['Time:']});await shot('online');
    await P.selectTime(b,'3 days / move');await look(b,c,'Online, days a move:',{right:['Time:'],scroll:true});});
  L.say(b.errs.length===0,c.at+' the sheet TC-LY27s zero app errors',b.errs.slice(0,3));await b.close();}

async function kept(c){const b=await open(c,'kept');
  await guard(c.at+' over a kept game TC-LY27k',async()=>{await P.states['pp-1'](b);await K.goHome(b);await K.newGame(b);
    await look(b,c,'over a kept game, Pass and Play:',{right:['Time:'],scroll:true});
    await tap(b,/^Computer$/,450);await P.botBack(b);await look(b,c,'over a kept game, Computer:',{right:CPU,scroll:true});if(c.realInsets)await b.shot('557-ly27-new-game-sideways-'+c.geo+'-over-a-game');
    const line=await K.resumeTxt(b);
    L.say(!!line,c.at+' over a kept game TC-LY27k DENOMINATOR the way back to it stands over both halves ("'+line+'")');
    await tap(b,/^Start game$/,300);await look(b,c,'over a kept game, Start game tapped once:',{right:CPU,scroll:true});});
  L.say(b.errs.length===0,c.at+' over a kept game TC-LY27s zero app errors',b.errs.slice(0,3));await b.close();}

const PGN='[Event "T"]\n[Site "Chess.com"]\n[Date "2026.09.02"]\n[White "Anna"]\n[Black "Ben"]\n[Result "1-0"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 1-0';
async function review(c){const b=await open(c,'review');
  await guard(c.at+' from Review TC-LY27k',async()=>{await R.importPgn(b,PGN,120000);await R.startReview(b);await R.goPly(b,3);await b.tapCt('rev-more',500);await b.tapText(/^(Play the computer from here|Play vs Computer)$/,{wait:900});
    await look(b,c,'from Review, Computer:',{right:CPU,scroll:true});await b.shot('557-ly27-new-game-sideways-'+c.geo+'-from-a-review');
    await tap(b,/^Pass & Play$/);await look(b,c,'from Review, Pass and Play:',{right:['Time:'],scroll:true});});
  L.say(b.errs.length===0,c.at+' from Review TC-LY27s zero app errors',b.errs.slice(0,3));await b.close();}

async function forms([geo,at,want]){const b=await L.launch({geo,name:'g502-form-'+geo,store:{ct_pool:'3'}});await b.open();
  await guard(at+' the sheet TC-LY27r',async()=>{await P.states['setup'](b);await b.settle(300);
    for(const [n,go] of [['Computer',null],['Online',async()=>{await tap(b,/^Online$/);}]]){if(go)await go();const m=await b.page.evaluate(READ);const st=m&&m.ctl.find(x=>START.test(x.n)),tl=m&&named(m,'Online'),sc=m&&named(m,'Scan with camera');
      const col=at==='1280x800'?!!tl&&!!sc&&Math.abs(sc.l-tl.l)<=2&&sc.t>=tl.b-0.5 /* RE-KEYED batch 18 LY39 (B20; his A on question 284, gate 593): under the opponents in the left half, as on a phone held sideways; WAS in the right half */:!!tl&&!!sc&&sc.b<=tl.t+0.5;
      L.say(!!m&&!!st&&Math.abs(m.sheet.w-want)<=1&&Math.abs(st.w-m.sheet.w)<=1.5&&st.t>=(tl?tl.b:0)&&col&&m.texts.every(x=>x.z===1),at+' '+n+': TC-LY27r the sheet is as it was: '+(m&&m.sheet.w)+' wide at full size, Start game across it ('+box(st)+'), the scan buttons '+(at==='1280x800'?'under':'over')+' the opponents ('+box(sc)+')',{sheet:m&&m.sheet,st});}});
  L.say(b.errs.length===0,at+' the sheet TC-LY27s zero app errors',b.errs.slice(0,3));await b.close();}

L.run(async()=>{
  if(process.env.CT_G502_CELLS||process.env.CT_G502_BLOCKS)L.note('CT_G502_CELLS or CT_G502_BLOCKS is set: a scoped run, not the whole gate');
  for(const k of CELLS){const c=SIDE[k];if(!c)throw new Error('no cell '+k);if(BLOCKS.includes('main'))await main(c);if(BLOCKS.includes('kept'))await kept(c);if(BLOCKS.includes('review')&&k==='his')await review(c);}
  if(BLOCKS.includes('forms'))for(const f of FORMS)await forms(f);
},'502-new-game-sheet-sideways-is-two-halves-at-full-size');
