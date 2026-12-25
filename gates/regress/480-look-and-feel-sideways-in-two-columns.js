'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; no line here reads an engine number.
// gates/regress/480-look-and-feel-sideways-in-two-columns.js - ON A PHONE HELD SIDEWAYS LOOK AND FEEL SHOWS THE BOARD AND EVERY CHOICE TOGETHER: THE BOARD
// AT THE LEFT, THE COLOURS, THE PIECES AND THE TWO ROWS AT ITS RIGHT, NOTHING IN THE SIDE STRIPS. TC-LY32a..i.
//
// WHY [#557 batch 18 B5; jobs/look-and-feel-sideways-in-two-columns-2026-12-23, his B on question 267, Wed 23 Dec 2026; the app audit's A1-04]. Sideways the
// sheet was the upright one: 440 wide on a screen of 812, its board 360 tall on top, 342 of its 808 points in view. No colour showed when it opened, and
// with the last colours in view 145 of the board's 360 points did, so a pick was made without seeing it. What closes it: at 812x375 and 667x375 the whole
// board and every choice are on screen; at 568x320 the board stays whole while the choices scroll beside it.
//
// HOW IT READS. The sheet, its board, its colours and its pieces are found by the names they had before (data-ct look, look-board, look-colours,
// look-pieces). A colour's own two shades are read off its swatch and looked for on the board's squares; a piece set by its swatch's own picture on the
// white knight's square. A choice is on the screen when its whole box is inside the window and outside the strips, and it is the element under its own
// centre. The strips are what env() says on the page.
//  TC-LY32a PRECONDITION the sheet is up from Home's button, with 64 squares, twelve colours, four piece sets, the four carved sets, the two rows and its X [LY41, batch 18: Merida left, so four styles; HM29, batch 18 B57: the four carved sets stand in a row of their own]
//  TC-LY32b the whole board and every choice are on the screen at once and nothing in the sheet scrolls (812x375 with the real insets, 812x375, 667x375)
//  TC-LY32c the board is at the left, as high as the sheet: every choice is right of it, and it takes at least 85 in a hundred of the window's height
//           between the strips
//  TC-LY32d each choice is 44 or more both ways and over no other, and none of the sheet is in a side strip or under the home bar
//  TC-LY32e each of the twelve colours, tapped, is on the whole board at once, and its name is over the colours
//  TC-LY32f each of the four piece sets, tapped, is on the board at once, and its name is over the pieces
//  TC-LY32g no text is under 12 points but the board's own letters and none is cut
//  TC-LY32h 568x320: the board is whole at the first look and does not move while the choices scroll beside it, and each of them can be brought up and tapped
//  TC-LY32i upright (375x761 with his insets, 320x568) the sheet is as it was: the board on top, the colours under it, the pieces under them
// NOT COVERED: Cell depth and Style's own page beyond their buttons; a computer window, whose sheet is as it was.
// CELLS: CT_G480_CELLS=his,bare,mid,small,up,up320 picks cells (all by default).
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=39 red=14 scope=trial:a4104ddce95e how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/look-and-feel-sideways-in-two-columns-2026-12-23.json, break one-column-again: the upright sheet sideways again, its board on top: no colour is in view when it opens and the board scrolls away from the choices - red: TC-LY32b, TC-LY32c, TC-LY32e, TC-LY32f, TC-LY32h; the real code (bundle de363e049a9b) 39 of 39 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=39 red=4 scope=trial:cc9705f2da61 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/look-and-feel-sideways-in-two-columns-2026-12-23.json, break into-the-side-strips: the sheet runs to 12 from the window's edges whatever the strips are, so on his phone the board starts in the left one and the choices end in the right one - red: TC-LY32b, TC-LY32d, TC-LY32e, TC-LY32f; the real code (bundle de363e049a9b) 39 of 39 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=39 red=8 scope=trial:591af0bc0c45 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/look-and-feel-sideways-in-two-columns-2026-12-23.json, break names-back-on-the-chips: the chips carry their names again, so the choices are taller than the sheet and the last of them has to be scrolled to - red: TC-LY32b, TC-LY32g, TC-LY32d; the real code (bundle de363e049a9b) 39 of 39 in the same run
const L=require('../lib');const CELLS=(process.env.CT_G480_CELLS||'his,bare,mid,small,up,up320').split(',').map(s=>s.trim()).filter(Boolean);
// THIS GATE'S CHECKS GO THROUGH `say`, ITS OWN NAME FOR L.say [batch 18, QA49]: gates/control-audit.js counts `L.say(` lines, and with none in the file no control record of this gate could be read.
// CONTROL-ASSERT-CALL: say
const say=L.say;const short=(e)=>String(e&&e.message||e).split('\n')[0].slice(0,200);
const READ=(b)=>b.page.evaluate(()=>{const r1=v=>Math.round(v*10)/10,R=e=>{const r=e.getBoundingClientRect();return {l:r1(r.left),t:r1(r.top),r:r1(r.right),b:r1(r.bottom),w:r1(r.width),h:r1(r.height)};};
  const pr=document.createElement('div');pr.style.cssText='position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';document.body.appendChild(pr);const c=getComputedStyle(pr),ins={t:parseFloat(c.paddingTop)||0,r:parseFloat(c.paddingRight)||0,b:parseFloat(c.paddingBottom)||0,l:parseFloat(c.paddingLeft)||0};pr.remove();
  const q=s=>document.querySelector('[data-ct="'+s+'"]'),lk=q('look'),bd=q('look-board'),co=q('look-colours'),pc=q('look-pieces'),cs=q('look-sets');if(!lk||!bd||!co||!pc||!cs)return null;const sheet=lk.firstElementChild;
  const own=e=>{const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>=innerWidth||y>=innerHeight)return false;const h=document.elementFromPoint(x,y);return !!h&&(h===e||e.contains(h));};
  const kind=e=>co.contains(e)?'colour':pc.contains(e)?'pieces':cs.contains(e)?'sets':'row';const name=e=>(e.getAttribute('aria-label')||e.getAttribute('title')||e.innerText||'').replace(/\s+/g,' ').trim();
  const bs=[...sheet.querySelectorAll('button')].map(e=>({n:name(e),k:kind(e),own:own(e),on:e.getAttribute('aria-pressed')==='true',...R(e)}));
  const kids=[...bd.children],shade=e=>getComputedStyle(e).backgroundColor,sq=kids.map(shade);const kn=kids[57]&&kids[57].querySelector('img');
  const sw=[...co.querySelectorAll('button')].map(e=>{const d=[...e.querySelectorAll('span')].filter(x=>!x.children.length&&/^rgb/.test(shade(x))&&!/, 0\)$/.test(shade(x)));return [shade(d[0]),shade(d[1])];});
  const ps=[...pc.querySelectorAll('button')].map(e=>{const i=e.querySelector('img');return i?i.getAttribute('src'):'glyph';});
  const scr=[lk,...lk.querySelectorAll('*')].filter(e=>/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight+1).map(e=>[e===sheet?'the sheet':e.getAttribute('data-ct')||e.tagName,e.scrollHeight-e.clientHeight]);
  const heads=[...sheet.querySelectorAll('div')].filter(e=>/^(Board colors|Pieces) \u00b7 /i.test((e.innerText||'').trim())&&![...e.children].some(x=>x.tagName==='DIV')).map(e=>(e.innerText||'').replace(/\s+/g,' ').trim());
  const tx=[],cut=[];const w=document.createTreeWalker(sheet,NodeFilter.SHOW_TEXT);for(let n;(n=w.nextNode());){const s=n.nodeValue.trim();if(!s||bd.contains(n))continue;const p=n.parentElement,cs=getComputedStyle(p),z=parseFloat(cs.fontSize);const g=document.createRange();g.selectNodeContents(n);const t=g.getBoundingClientRect();if(z<11.95&&!/^[\u2654-\u265f]$/.test(s))tx.push(s.slice(0,20)+' '+z);
    for(let a=p;a&&a!==sheet;a=a.parentElement){const o=getComputedStyle(a);if(/hidden|clip/.test(o.overflowX)){const k=a.getBoundingClientRect();if(t.right>k.right+0.6||t.left<k.left-0.6)cut.push(s.slice(0,24));break;}}}
  return {vw:innerWidth,vh:innerHeight,ins,sheet:R(sheet),board:R(bd),n:kids.length,bs,sq,light:[...new Set(sq.filter((x,i)=>(Math.floor(i/8)+i%8)%2===0))],dark:[...new Set(sq.filter((x,i)=>(Math.floor(i/8)+i%8)%2===1))],sw,ps,kn:kn?kn.getAttribute('src'):(kids[57]&&(kids[57].innerText||'').replace(/[a-h1-8\s]/g,'')?'glyph':null),scr,heads,tx,cut,boardOwn:[0,7,56,63,27].every(i=>{const e=kids[i],r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!h&&e.contains(h);})};});
const box=x=>x?x.l+'..'+x.r+' x '+x.t+'..'+x.b:'none';
const inView=(m,x)=>x.l>=m.ins.l-0.5&&x.r<=m.vw-m.ins.r+0.5&&x.t>=m.ins.t-0.5&&x.b<=m.vh-m.ins.b+0.5;
const over=(a)=>{for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const p=a[i],q=a[j];if(p.l<q.r-0.5&&q.l<p.r-0.5&&p.t<q.b-0.5&&q.t<p.b-0.5)return p.n+' and '+q.n;}return null;};
const tap=async(b,i,k)=>{const at=await b.page.evaluate(([i,k])=>{const e=[...document.querySelectorAll('[data-ct="'+k+'"] button')][i];if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,n:e.getAttribute('aria-label')||e.getAttribute('title')||''};},[i,k]);if(!at)throw new Error('no choice '+i+' in '+k);await b.page.mouse.click(at.x,at.y);await b.settle(130);return at.n;};
// on the smallest phone the button is under Home's fold, and a tap aimed there lands on nothing: Home is scrolled to it first, as he would (gates/drive/home.js scrolls too)
async function up(opt){const b=await L.launch({...opt,store:{ct_pool:'3'}});await b.open();await b.settle(500);await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="home-look"]');if(e)e.scrollIntoView({block:'center'});});await b.settle(200);await b.tapCt('home-look',600);return b;}
const whole=(m)=>!!m&&m.n===64&&m.bs.filter(x=>x.k==='colour').length===12&&m.bs.filter(x=>x.k==='pieces').length===4&&m.bs.filter(x=>x.k==='sets').length===4&&m.bs.some(x=>/^Raised squares/.test(x.n))&&m.bs.some(x=>/^Style/.test(x.n))&&m.bs.some(x=>/^Close$/.test(x.n));
const pre=(T,m,err)=>{const ok=!err&&whole(m);say(ok,T+'TC-LY32a PRECONDITION the sheet is up: '+(m?m.n+' squares, '+m.bs.filter(x=>x.k==='colour').length+' colours, '+m.bs.filter(x=>x.k==='pieces').length+' piece sets, '+m.bs.filter(x=>x.k==='sets').length+' carved sets, '+m.bs.filter(x=>x.k==='row').map(x=>x.n.slice(0,12)).join(', '):'NOT READ')+(m?'; the strips '+m.ins.l+' and '+m.ins.r+', the home bar '+m.ins.b:''),{err});return ok;};
const words=(T,m)=>say(!m.tx.length&&!m.cut.length,T+'TC-LY32g no text under 12 points ('+(m.tx.join(', ')||'none')+') and none cut ('+(m.cut.join(', ')||'none')+')',{tx:m.tx,cut:m.cut});
// each colour and each piece set, tapped: on the board at once, the board whole, the name over them
async function picks(b,T,first){const bad=[],badP=[],heads=[];let err=null;const all=(m)=>m.boardOwn&&inView(m,m.board)&&Math.abs(m.board.w-first.board.w)<0.6&&Math.abs(m.board.l-first.board.l)<0.6&&Math.abs(m.board.t-first.board.t)<0.6;
  try{for(let i=11;i>=0;i--){const n=await tap(b,i,'look-colours');const m=await READ(b);const ok=m.light.length===1&&m.dark.length===1&&m.light[0]===m.sw[i][0]&&m.dark[0]===m.sw[i][1]&&all(m)&&new RegExp('\u00b7 '+n+'$','i').test(m.heads[0]||'');heads.push(n);if(!ok)bad.push(n+' ('+(all(m)?'':'the board is not whole on the screen; ')+m.light.join('/')+' '+m.dark.join('/')+', "'+(m.heads[0]||'')+'")');}
    for(let i=3;i>=0;i--){const n=await tap(b,i,'look-pieces');await b.settle(150);const m=await READ(b);const ok=!!m.kn&&m.kn===m.ps[i]&&all(m)&&new RegExp('\u00b7 '+n+'$','i').test(m.heads[1]||'');if(!ok)badP.push(n+' ('+(all(m)?'':'the board is not whole on the screen; ')+'"'+(m.heads[1]||'')+'")');}}catch(e){err=short(e);}
  say(!err&&!bad.length&&new Set(heads).size===12,T+'TC-LY32e each of the '+heads.length+' colours, tapped, is on the whole board at once with its name over the colours'+(bad.length?' - NOT '+bad.slice(0,4).join('; '):''),{err,bad:bad.slice(0,4)});
  say(!err&&!badP.length,T+'TC-LY32f each of the four piece sets, tapped, is on the board at once with its name over the pieces'+(badP.length?' - NOT '+badP.slice(0,3).join('; '):''),{err,badP});}
async function side(at,opt,scrolls){const T=at+' ';let b=null,m=null,err=null;try{b=await up(opt);m=await READ(b);}catch(e){err=short(e);}if(!pre(T,m,err)){if(b)await b.close();return;}await b.shot('557-ly32-look-and-feel-'+at.replace(/[+,]/g,'-'));
  const free=m.vh-m.ins.t-m.ins.b,ch=m.bs.filter(x=>!/^Close$/.test(x.n)),hid=m.bs.filter(x=>!(x.own&&inView(m,x)));
  if(!scrolls)say(!hid.length&&m.boardOwn&&inView(m,m.board)&&!m.scr.length,T+'TC-LY32b the whole board ('+box(m.board)+') and all '+m.bs.length+' buttons are on the screen at once'+(hid.length?' - NOT '+hid.slice(0,6).map(x=>x.n.slice(0,16)+' '+box(x)).join('; '):'')+', and nothing scrolls ('+(m.scr.map(x=>x.join(' hides ')).join(', ')||'nothing hidden')+')',{hid:hid.slice(0,6),scr:m.scr});
  say(ch.every(x=>x.l>=m.board.r-0.5)&&Math.abs(m.board.w-m.board.h)<0.6&&m.board.h>=0.85*free,T+'TC-LY32c the board is at the left, '+m.board.w+' by '+m.board.h+' of the '+free+' between the strips, and every choice is right of it (the nearest starts at '+Math.min(...ch.map(x=>x.l))+', the board ends at '+m.board.r+')',{board:m.board});
  {const small=m.bs.filter(x=>x.w<43.5||x.h<43.5),o=over(m.bs),out=!inView(m,m.sheet);say(!small.length&&!o&&!out,T+'TC-LY32d every button is 44 or more both ways (the smallest '+Math.min(...m.bs.map(x=>x.w))+' wide, '+Math.min(...m.bs.map(x=>x.h))+' tall)'+(small.length?' - NOT '+small.slice(0,4).map(x=>x.n+' '+x.w+'x'+x.h).join(', '):'')+', none over another ('+(o||'none')+'), and the sheet ('+box(m.sheet)+') is out of the strips and off the home bar ('+!out+')',{small:small.slice(0,4),o,sheet:m.sheet,ins:m.ins});}
  words(T,m);
  if(scrolls){let e2=null,mv=[],un=[],end=null;try{const N=m.bs.length;for(let i=0;i<N;i++){const r=await b.page.evaluate((i)=>{const s=document.querySelector('[data-ct="look"]').firstElementChild,e=[...s.querySelectorAll('button')][i];const r0=e.getBoundingClientRect(),k=s.getBoundingClientRect();if(r0.top<k.top+4||r0.bottom>k.bottom-4)s.scrollTop+=(r0.top+r0.bottom)/2-(k.top+k.bottom)/2;const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2),g=document.querySelector('[data-ct="look-board"]').getBoundingClientRect();return {n:e.getAttribute('aria-label')||e.innerText,ok:!!h&&(h===e||e.contains(h))&&r.top>=k.top-0.5&&r.bottom<=k.bottom+0.5,bt:g.top,bl:g.left,bb:g.bottom,y:s.scrollTop};},i);if(!r.ok)un.push(r.n);if(Math.abs(r.bt-m.board.t)>0.6||Math.abs(r.bl-m.board.l)>0.6)mv.push(r.n+' '+r.bt);}
      end=await READ(b);}catch(e){e2=short(e);}
    say(!e2&&m.boardOwn&&inView(m,m.board)&&m.scr.length===1&&m.scr[0][0]==='the sheet'&&!un.length&&!mv.length,T+'TC-LY32h the board is whole at the first look ('+box(m.board)+'); the choices scroll beside it ('+(m.scr.map(x=>x.join(' hides ')).join(', ')||'NOTHING SCROLLS')+'), each of the '+m.bs.length+' can be brought up and is under its own centre'+(un.length?' - NOT '+un.slice(0,4).join(', '):'')+', and the board does not move ('+(mv.slice(0,3).join(', ')||'at none of them')+')',{e2,un,mv,scr:m.scr});}
  else await picks(b,T,m);
  say(b.errs.length===0,T+'TC-LY32 zero app errors',b.errs.slice(0,3));await b.close();}
async function upright(at,opt,names){const T=at+' ';let b=null,m=null,err=null;try{b=await up(opt);m=await READ(b);}catch(e){err=short(e);}if(!pre(T,m,err)){if(b)await b.close();return;}
  const co=m.bs.filter(x=>x.k==='colour'),pc=m.bs.filter(x=>x.k==='pieces'),rw=m.bs.filter(x=>/^(Cell|Style)/.test(x.n));const want=Math.min(m.vw-52,290);
  const order=m.board.b<=Math.min(...co.map(x=>x.t))+0.5&&Math.max(...co.map(x=>x.b))<=Math.min(...pc.map(x=>x.t))+0.5&&Math.max(...pc.map(x=>x.b))<=Math.min(...rw.map(x=>x.t))+0.5;const nm=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="look-colours"] button')].filter(e=>(e.innerText||'').trim()).length);
  say(order&&Math.abs(m.board.w-want)<=0.6&&nm===(names?12:0),T+'TC-LY32i upright the sheet is as it was: the board '+m.board.w+' wide on top (want '+want+'), the colours under it, '+nm+' of them with their names (want '+(names?12:0)+'), the pieces and the two rows under them ('+order+')',{board:m.board,nm});words(T,m);
  say(b.errs.length===0,T+'TC-LY32 zero app errors',b.errs.slice(0,3));await b.close();}
L.run(async()=>{for(const c of CELLS){
    if(c==='his')await side('812x375+0,21,47,47',{geo:'w812h375',realInsets:'0,21,47,47',name:'g480-his'},false);
    else if(c==='bare')await side('812x375',{geo:'w812h375',name:'g480-bare'},false);
    else if(c==='mid')await side('667x375',{geo:'w667h375',name:'g480-mid'},false);
    else if(c==='small')await side('568x320',{geo:'w568h320',name:'g480-small'},true);
    else if(c==='up')await upright('375x761+51,31',{geo:'kunal761',name:'g480-up'},true);
    else if(c==='up320')await upright('320x568',{geo:'se',name:'g480-up320'},false);
    else throw new Error('CT_G480_CELLS: no cell called '+c);}
},'480-look-and-feel-sideways-in-two-columns');
