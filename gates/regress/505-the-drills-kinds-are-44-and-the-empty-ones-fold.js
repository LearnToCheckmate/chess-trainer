'use strict';
// gates/regress/505-the-drills-kinds-are-44-and-the-empty-ones-fold.js - THE MISTAKES DRILL'S ROW OF KINDS IS 44 TALL, AND THE EMPTY KINDS ARE ONE FADED CHIP. TC-DR9a..i.
//
// WHY [batch 18 #557 B8, DR9; jobs/the-drills-kinds-are-44-tall-and-the-empty-ones-fold-2026-12-23, his answer A on question 272, 23 Dec 2026: "44 tall, empties folded";
// the app audit's A4-06; US-R315]: on his phone (the Home Screen app) the kinds over the drill's board were 31 tall, and the eight he had no card of were chips of their own,
// switched off, in a row 878 long on a screen of 375. The room comes from the task box above, which loses its spare padding (80 to 66 with three lines), so the board keeps its
// place and its full size - that comes first on every screen.
// SIZES: his phone as the Home Screen app (375x812, real insets 51/31: L.HOME_SCREEN_APP, the setup the finding is about), the same phone in the browser (kunal761), 390x844,
// 375x667, 360x640, 320x568 (se) and an iPad upright (820x1180).
// THE ENGINE BRANCH, STATED: ct_pool '3'; nothing here asks the engine for a verdict.
// WHAT IT READS: a kind is a button by its name ('Material: 2 cards', the same on the tree before), the faded chip by its words, the board by its grid of eight columns.
//  TC-DR9a DENOMINATOR the drill is open on three cards of two kinds: All, Material and Fork are there with their counts.
//  TC-DR9b each kind is drawn 44 or more, both ways, and under its own middle. AT 320x568 IT IS 32, as it was: the top row, the task's one line (44, the size of its more tap) and
//          the board at 136 leave no more, and the board comes first (the record's own rule for such a size). AT 360x640 the column is full (measured on c3d44714: the top row 2 to
//          46, the task box 50 to 116, the kinds 116 to 158, the board at 168, the buttons to 632) and the kinds were 42: the first whole run's red. The task box gives the row its
//          two points there (4 above and under its lines where it keeps 5, drTight), so the kinds are 44, the box 64 (TC-DR9f) and the board where it was (TC-DR9e).
//  TC-DR9c the kinds with no card are one chip at the end of the row, "7 more: none yet": not a button, 12 points or more, paler than the kinds; none of them has a button.
//  TC-DR9d the row does not run past the screen with two kinds filled, at 375 wide and up; under that it scrolls inside the screen and its end can be brought on whole.
//  TC-DR9e the board's box - left, top, width - is the one of the tree before.
//  TC-DR9f the task's words are whole inside its box, which is 66 tall on his phone.
//  TC-DR9g a tap on Fork deals the fork card alone; the row and the board stay where they were, and a tap on the faded chip does nothing.
//  TC-DR9h one kind filled: "8 more: none yet"; all nine filled: no faded chip, and every kind has its button.
//  TC-DR9j two kinds with a card due, and one whose card waits for its day: still ONE faded chip, "7 more: none due", and the row still ends on the screen; on his phone, as the Home Screen app and in the browser.
//          (Since PZ20 there were two chips then, and the row ran to about 550 of 375: the final read, 24 Dec 2026.)
//  TC-DR9i zero app errors.
// CT_G505_GEOS=<a,b> narrows the run (a scoped run is never the whole gate).
// KNOW ITS LIMIT: headless DejaVu, wider than his fonts, and hand-made cards; which kind a real card is, is gate 347's; one type at a time is gate 351's.
// CONTROL-RECORD: 0b642105 2026-12-25 total=11 red=4 scope=env:CT_G505_GEOS=kunal761,trial:95e2704dce0d how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-drills-kinds-are-44-tall-and-the-empty-ones-fold-2026-12-23.json, break the-empty-kinds-are-chips-again: the audit's A4-06 put back: each kind with no card is a chip of its own again and the row runs far past the screen - red: TC-DR9c, TC-DR9d, TC-DR9g, TC-DR9j; each of them passes on the code as it stands (65 of 65 in the checks' own run, k1)
const L=require('../lib');
const SIZES={app:L.HOME_SCREEN_APP,kunal761:{geo:'kunal761'},'390':{geo:'390'},w375h667:{geo:'w375h667'},w360:{geo:'w360'},se:{geo:'se'},w820h1180:{geo:'w820h1180'}};
const GEOS=(process.env.CT_G505_GEOS||Object.keys(SIZES).join(',')).split(',').filter(x=>SIZES[x]);
// left, top, width before this job: the first four are the pins of gates 123 and 351 (measured since LY24)
// w360: the board as measured on c3d44714 (DR9 merged, the kinds 42 tall there), before the task box gave the row its two points
const BOARD_WAS={app:[0,226,375],kunal761:[0,226,375],w375h667:[0,180,375],se:[0,136,320],w360:[0,168,360]};
// RE-KEYED [batch 18, the reds after the merge]: the fifth card's queen stood on e2, on the king's own file with nothing between: Black in check with White to move, a position the
// drill rightly does not deal (mistakePlayable). So "Defense" had no card, the row read "1 more: none yet", and TC-DR9h failed on a card of this gate's own making. It stands on a3 now,
// and TC-DR9h counts the cards the drill deals before it reads the row.
const Q=['a2a7','b2b7','c2c7','d2d7','a3a7','f2f7','g2g7','h2h7','b3b7'];
const fen=(u)=>{const f='abcdefgh'.indexOf(u[0]),r=+u[1];const row=(f?String(f):'')+'Q'+(f<7?String(7-f):'');return '4k3/8/8/8/8/'+(r===3?row:'8')+'/'+(r===2?row:'8')+'/4K3 w - - 0 1';};
const cards=(kinds)=>kinds.map((t,i)=>({fen:fen(Q[i]),uci:Q[i],label:'Blunder',played:'Kd1',ts:1791000000000+(9-i)*1000,last:null,why:'w',hint:'h',wc:{g:'Blunder',drop:25},type:t,typeV:2}));
const NINE=['mate','fork','pin','material','defense','check','discovered','promotion','quiet'];
const NAME=/^(All|Mate|Fork|Pin|Material|Defense|Check|Discovered|Promotion|Calm move): (\d+) cards?$/;
const READ=()=>{const R=q=>({l:q.left,t:q.top,r:q.right,b:q.bottom,w:q.width,h:q.height});const vis=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none')return false;}return true;};
  const kinds=[...document.querySelectorAll('button')].filter(e=>/^[\w ]+: \d+ cards?$/.test(e.getAttribute('aria-label')||'')&&vis(e)).map(e=>{const q=e.getBoundingClientRect(),h=document.elementFromPoint(Math.min(innerWidth-1,Math.max(0,q.left+q.width/2)),q.top+q.height/2);
    return {n:e.getAttribute('aria-label'),on:e.getAttribute('aria-pressed')==='true',off:e.disabled,own:!!h&&(h===e||e.contains(h)),...R(q)};});
  const none=[...document.querySelectorAll('span,div,button')].filter(e=>e.children.length===0&&/^\d+ more: none /.test((e.textContent||'').trim())&&vis(e)).map(e=>{const c=getComputedStyle(e);const m=/rgba?\(([^)]+)\)/.exec(c.color);const a=m?m[1].split(',').map(Number):[];let op=1;for(let x=e;x&&x.nodeType===1;x=x.parentElement)op*=+getComputedStyle(x).opacity;
    return {txt:e.textContent.trim(),ctl:!!e.closest('button,[role=button],a'),fs:parseFloat(c.fontSize),ink:(a.length>3?a[3]:1)*op,...R(e.getBoundingClientRect())};});
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const pos=g?[...g.children].slice(0,64).map(k=>k.querySelector('img')?'x':'.').join(''):null;
  // the task: the painted element that names the played move; its box is the first ancestor with a border
  const task=[...document.querySelectorAll('div')].filter(e=>vis(e)&&[...e.childNodes].some(x=>x.nodeType===3&&/^(White|Black) to move/.test(x.textContent) /* RE-KEYED batch 18 HM28: the bullseye before the goal is gone, the words stay */)&&/you played Kd1/.test(e.textContent))[0];let card=task;while(card&&!(parseFloat(getComputedStyle(card).borderTopWidth)>0))card=card.parentElement;
  let lines=0,lt=1e9,lb=-1e9;if(task){const rg=document.createRange();rg.selectNodeContents(task);const tops=[];for(const k of rg.getClientRects()){if(k.width<1)continue;lt=Math.min(lt,k.top);lb=Math.max(lb,k.bottom);if(!tops.some(t=>Math.abs(t-k.top)<6))tops.push(k.top);}lines=tops.length;}
  // what scrolls the row, if anything does
  let sc=null;const first=[...document.querySelectorAll('button')].find(e=>/^All: \d+ cards?$/.test(e.getAttribute('aria-label')||''));for(let x=first&&first.parentElement;x;x=x.parentElement)if(/auto|scroll/.test(getComputedStyle(x).overflowX)){sc={sw:x.scrollWidth,cw:x.clientWidth,...R(x.getBoundingClientRect())};break;}
  const cnt=[...document.querySelectorAll('span,button,div')].map(e=>/^(?:Card )?(\d+) of (\d+)(?: \u25be)?$/.exec((e.innerText||'').trim())).find(Boolean);
  return {kinds,none,board:g?R(g.getBoundingClientRect()):null,pos,task:task?{cut:task.scrollWidth>task.clientWidth+0.5||task.scrollHeight>task.clientHeight+0.5,lines,lt,lb}:null,card:card?R(card.getBoundingClientRect()):null,sc,of:cnt?+cnt[2]:null,vw:innerWidth,vh:innerHeight};};
const r1=v=>Math.round(v*10)/10;
async function drill(size,store,name){const G=SIZES[size];const b=await L.launch(L.geoOpts(Object.assign({},G,{dev:false,name:'g505-'+name+'-'+size,store:Object.assign({},G.store||{},{ct_pool:'3',ct_mymistakes:store})})));await b.open();
  await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1300);return b;}
const say=(k)=>k.n.replace(/ cards?$/,'')+(k.off?' off':'');
L.run(async()=>{
  for(const size of GEOS){let b;try{b=await drill(size,cards(['material','fork','material']),'two');}catch(e){L.say(false,'TC-DR9a '+size+' DENOMINATOR the drill is open ('+String(e&&e.message||e).split('\n')[0].slice(0,140)+')');continue;}
    const m=await b.page.evaluate(READ);const T=size+' ';const held=m.kinds.filter(k=>!/: 0 cards$/.test(k.n));await b.shot('557-dr9-kinds-'+size);
    L.say(held.length===3&&held.map(k=>k.n).join('|')==='All: 3 cards|Fork: 1 card|Material: 2 cards'&&!!m.board,'TC-DR9a '+T+'DENOMINATOR the drill is open on three cards of two kinds: '+m.kinds.map(say).join(', '),m.kinds.length);
    const low=size==='se'?32:44;
    L.say(held.length===3&&held.every(k=>k.h>=low-0.5&&k.w>=43.5&&k.own),'TC-DR9b '+T+'each kind is drawn '+(size==='se'?'32 tall, as it was here (the board comes first)':'44 or more tall')+', 44 or more wide, and under its own middle ('+held.map(k=>r1(k.w)+'x'+r1(k.h)).join(', ')+')',held);
    const f=m.none[0],last=held[held.length-1];
    L.say(m.none.length===1&&f.txt==='7 more: none yet'&&!f.ctl&&f.fs>=12&&f.ink<=0.6&&!!last&&f.l>=last.r-0.5&&Math.abs((f.t+f.b)/2-(last.t+last.b)/2)<=1&&m.kinds.length===held.length,'TC-DR9c '+T+'the seven kinds with no card are one faded chip at the end, not a button: "'+(f&&f.txt)+'" ('+(f&&f.fs)+' points; '+(m.kinds.length-held.length)+' of them still have a button)',{none:m.none,empty:m.kinds.length-held.length});
    const end=m.none.length?f:m.kinds[m.kinds.length-1];let far=null;
    if(m.vw>=375)L.say(!!end&&end.r<=m.vw+0.5&&held.every(k=>k.l>=-0.5)&&!!m.sc&&m.sc.sw<=m.sc.cw+1,'TC-DR9d '+T+'with two kinds filled the row does not run past the screen: it ends at '+(end&&r1(end.r))+' of '+m.vw,{end,sc:m.sc});
    else{far=await b.page.evaluate(()=>{const a=[...document.querySelectorAll('button')].find(e=>/^All: \d+ cards?$/.test(e.getAttribute('aria-label')||''));let x=a&&a.parentElement;while(x&&!/auto|scroll/.test(getComputedStyle(x).overflowX))x=x.parentElement;if(!x)return null;x.scrollLeft=x.scrollWidth;const e=x.lastElementChild.getBoundingClientRect();const o={l:e.left,r:e.right,txt:(x.lastElementChild.textContent||'').trim()};x.scrollLeft=0;return o;});
      L.say(!!far&&/more: none yet$/.test(far.txt)&&far.l>=-0.5&&far.r<=m.vw+0.5&&!!m.sc&&m.sc.l>=-0.5&&m.sc.r<=m.vw+0.5&&m.sc.sw<=m.vw*1.35,'TC-DR9d '+T+'the row stays inside the screen and its end can be brought on whole ('+(m.sc&&m.sc.sw)+' long in '+(m.sc&&m.sc.cw)+')',{far,sc:m.sc});}
    const v=m.board&&[m.board.l,m.board.t,m.board.w].map(r1),w=BOARD_WAS[size];
    if(w)L.say(!!v&&v.every((x,i)=>Math.abs(x-w[i])<=0.5),'TC-DR9e '+T+'the board\'s box is the one of the tree before (left, top, width '+(v&&v.join(' '))+', it was '+w.join(' ')+')',{is:v,was:w});else L.note('TC-DR9e '+T+'the board is at '+(v&&v.join(' '))+' (left, top, width) - no number of the tree before to hold it to');
    L.say(!!m.task&&!!m.card&&(size==='se'||!m.task.cut)&&m.task.lt>=m.card.t+3&&m.task.lb<=m.card.b-3&&(!(size==='app'||size==='kunal761')||Math.abs(m.card.h-66)<=1)&&(size!=='w360'||Math.abs(m.card.h-64)<=1) /* 360x640: the box has given the row of kinds two points */,'TC-DR9f '+T+'the task is '+(size==='se'?'its one line, with its more tap':'whole')+' inside its box ('+(m.task&&m.task.lines)+' line(s) in '+(m.card&&r1(m.card.h))+')',{task:m.task,card:m.card});
    // one kind at a time, and the faded chip
    let g=null,z=null;try{await b.page.getByRole('button',{name:/^Fork: 1 card$/}).click({timeout:4000});await b.settle(1100);g=await b.page.evaluate(READ);if(g.none.length){await b.page.mouse.click(Math.min(m.vw-4,(g.none[0].l+g.none[0].r)/2),(g.none[0].t+g.none[0].b)/2);await b.settle(500);z=await b.page.evaluate(READ);}}catch(e){L.note(T+'the tap on Fork: '+String(e).slice(0,120));}
    const same=(a,c)=>!!a&&!!c&&['l','t','w'].every(k=>Math.abs(a[k]-c[k])<=0.5);const on=(x)=>(x&&x.kinds.find(k=>k.on)||{}).n;
    L.say(!!g&&g.of===1&&on(g)==='Fork: 1 card'&&g.pos!==m.pos&&same(g.board,m.board)&&g.kinds.length===m.kinds.length&&Math.abs(g.kinds[0].t-m.kinds[0].t)<=0.5&&!!z&&on(z)==='Fork: 1 card'&&z.pos===g.pos&&z.of===1,'TC-DR9g '+T+'a tap on Fork deals the fork card alone (of '+(g&&g.of)+'), the row and the board stay, and a tap on the faded chip changes nothing',{on:on(g),of:g&&g.of,board:g&&g.board,after:z&&{on:on(z),of:z.of}});
    L.say(b.errs.length===0,'TC-DR9i '+T+'zero app errors',b.errs.slice(0,3));await b.close();}
  for(const size of GEOS.filter(x=>x==='app'||x==='kunal761')){const d=new Date(),day=Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),C=cards(['material','fork','pin']);C[2].again={at:Date.now()-864e5,day:day-1,due:day+3};let b;try{b=await drill(size,C,'waits');}catch(e){L.say(false,'TC-DR9j '+size+' DENOMINATOR the drill is open');continue;}
    const m=await b.page.evaluate(READ),f=m.none[0];await b.shot('557-dr9-one-waits-'+size);
    L.say(m.kinds.map(k=>k.n).join('|')==='All: 2 cards|Fork: 1 card|Material: 1 card'&&m.none.length===1&&f.txt==='7 more: none due'&&!f.ctl&&f.fs>=12&&f.r<=m.vw+0.5&&!!m.sc&&m.sc.sw<=m.sc.cw+1,'TC-DR9j '+size+' two kinds due and a pin that waits for its day: one faded chip, "'+m.none.map(x=>x.txt).join('" "')+'", and the row ends at '+(f&&r1(f.r))+' of '+m.vw,{none:m.none,sc:m.sc});
    L.say(b.errs.length===0,'TC-DR9i '+size+' one waits: zero app errors',b.errs.slice(0,3));await b.close();}
  if(GEOS.includes('app'))for(const [n,ks,want] of [['one',['quiet','quiet'],'8 more: none yet'],['nine',NINE,null]]){let b;try{b=await drill('app',cards(ks),n);}catch(e){L.say(false,'TC-DR9h DENOMINATOR the drill is open with '+n+' kind(s) filled');continue;}
    const m=await b.page.evaluate(READ);const names=m.kinds.map(k=>k.n.split(':')[0]);const all=(m.kinds.find(k=>/^All: /.test(k.n))||{}).n;
    L.say(all==='All: '+ks.length+' cards'&&m.of===ks.length,'TC-DR9h DENOMINATOR '+n+' filled: the drill deals every one of the '+ks.length+' cards stored ("'+all+'", card 1 of '+m.of+')',{all,of:m.of});
    if(want)L.say(names.join()==='All,Calm move'&&m.none.length===1&&m.none[0].txt===want,'TC-DR9h with one kind filled the row is All, Calm move and "'+(m.none[0]&&m.none[0].txt)+'"',{names,none:m.none});
    else L.say(names.length===10&&NINE.every(k=>names.some(x=>x.toLowerCase()===({quiet:'calm move'/* HM21's word */}[k]||k)))&&m.none.length===0&&m.kinds.every(k=>k.h>=43.5)&&m.sc.sw>m.sc.cw&&m.sc.l>=-0.5&&m.sc.r<=m.vw+0.5,'TC-DR9h with all nine filled every kind has its button, 44 tall, in a row that scrolls inside the screen, and there is no faded chip ('+names.join(', ')+')',{names,none:m.none});
    L.say(b.errs.length===0,'TC-DR9i '+n+' filled: zero app errors',b.errs.slice(0,3));await b.close();}
},'505-the-drills-kinds-are-44-and-the-empty-ones-fold');
