'use strict';
// gates/regress/400-sideways-drill-and-puzzles-one-bottom.js - A PHONE HELD SIDEWAYS: THE DRILL AND PUZZLES END THE SAME WAY - THEIR BUTTONS,
// THEN PREVIOUS, THE COUNT AND NEXT - CLEAR OF THE HOME BAR. TC-LY25a..j.
//
// WHY [batch 18 #557 B2; jobs/sideways-drill-and-puzzles-end-the-same-way-clear-of-the-home-bar-2026-12-20, his 'Yes, as drawn' on picture E
// 'Sideways drill and Puzzles, one bottom', Sat 19 Dec evening]: sideways the drill kept Previous and Next card in its button row with its
// count on a line under it, and Puzzles had icons only either side of the count with the tier on a line under the header; both rows ran to
// the foot of the screen, under the home bar (21 points on every notched iPhone held sideways). Picture E: the buttons (252 to 296 at 761x375),
// then a row with Previous, the count and Next (302 to 346), all clear of the home bar; each header one line; the drill's count and Puzzles'
// tier in the count box.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing asserted depends on the engine.
// THE INSETS: L.launch realInsets '0,21,47,47' (Chromium reports env(safe-area-inset-*) as a notched iPhone held sideways does) at 761x375 (the
// lead's sideways size for his phone), 812x375 (his 15 Pro Max at Larger Text turned), 844x390 and 932x430; 667x375 and 568x320 with no
// insets (an SE turned: no home bar, so the rows keep the foot). Upright kunal761 is read for (j) only: nothing there may move.
// Controls are found by their NAMES (aria-label), never by a hook this build added (#432); the count by its WORDS.
// WHAT IT ASSERTS per geometry and screen (Puzzles' first puzzle in tier training; the mistakes drill with three cards):
//  a  PRECONDITION the screen is reached sideways, the board is measured, and Hint, Previous and Next (puzzle / card) are on screen.
//  b  the button row: Puzzles' is Previous move, Hint, Show move, Reset, Flip, Next move; the drill's is Hint, Show move, Reset, Flip -
//     Previous and Next card are NOT in it; every button 44 tall and at least 44 wide.
//  c  the row under it: Previous at the left edge of the button row, the count box, Next at its right edge, each 44 tall, level, 6 under
//     the button row (+-1).
//  d  clear of the home bar: the row under the buttons ends 8 above the bottom inset where there is one (346 at 761x375 and 812x375, 361 at
//     844x390, 401 at 932x430), and at the foot where there is none (as before); the buttons are 252..296 and the row 302..346 at 761x375.
//  e  every button of both rows is the element under its centre and under points 2px inside each edge, and lies inside the screen less the
//     side insets (the six-button row ran Next move 22 past the column into the right inset at 761x375 before).
//  f  the count box reads 'Puzzle 1 of N' / 'Card 1 of 3' with the down mark, over its second line - Puzzles' tier ('Novice 0/10'), the
//     drill's type ('All types') - neither cut; a tap on it opens Go to a puzzle / the card chooser.
//  g  the header is one line: the tier is not drawn above the board's buttons (Puzzles), the count is not drawn above them (the drill).
//  h  the board's top and width are as before the change (pinned per geometry, measured on the tree before, 0f9ba4d7 trial f1921277468d).
//  i  zero app errors.
//  j  upright kunal761: Puzzles' and the drill's two rows and the board are where they were (pinned, same tree before).
// KNOW ITS LIMIT, SAID PLAINLY: Puzzles in a column under 294 wide (667x375 and 568x320 with no insets) keeps the four-button row of
// Previous puzzle, the two step arrows and Next puzzle with no count (LY20's), so there (f) is not read and the tier stays on the line under
// the header; at 568x320 that column already ran 23px past the screen before this change (its rows 249..343, 'More below') and is not read
// at all - reported, not fixed here. One state per screen (unsolved, first card); Brilliant moves drill not read; Larger Text not read.
// CT_G400_GEOS / CT_G400_SCREENS narrow a run (a subset is never the whole gate).
// CONTROLS: gates/pairs/jobs/sideways-drill-and-puzzles-end-the-same-way-clear-of-the-home-bar-2026-12-20.json (run-pairs CHECKED at 3295f0f5, real trial 72470cbb5b51 116/0).
// CONTROL-RECORD: c41f3c38 2026-12-21 total=116 red=50 scope=trial:f1921277468d how=#557 B2 LY25, THE TREE BEFORE (0f9ba4d7's chess.jsx): at the four inset sizes TC-LY25d red for both screens (rows to the foot, under the 21 inset), TC-LY25e red for Puzzles (Next move and Next puzzle past the column into the right inset at 761x375; under the inset elsewhere), TC-LY25f red (no down mark, no tier under the count; the drill's count box absent) and TC-LY25g red (the tier over the buttons); the drill's TC-LY25b and c red at every sideways size (Previous and Next card in the button row); 667x375 Puzzles and upright kunal761 green (unchanged); the LY25 tree (trial 98d6af0ac70b) 116/0
// CONTROL-RECORD: c41f3c38 2026-12-21 total=116 red=16 scope=trial:82808bc94612 how=pairs break rows-under-the-home-bar (PZ_SIDE_FOOT 0px): TC-LY25d red for both screens at 761x375, 812x375, 844x390 and 932x430 with insets, plus TC-LY25e (the buttons in the inset band); run-pairs CHECKED at 3295f0f5
// CONTROL-RECORD: c41f3c38 2026-12-21 total=116 red=12 scope=trial:e9621595b7e7 how=pairs break drill-prev-next-in-the-button-row (the drill row six columns with Previous and Next card again): TC-LY25b red for the drill at every sideways size (and c/e where the eight buttons crowd the 761, 667 and 568 columns)
// CONTROL-RECORD: c41f3c38 2026-12-21 total=116 red=6 scope=trial:08d2c1fccc44 how=pairs break puzzle-tier-not-in-the-count-box (sideways Puzzles' count row LY24's six columns): TC-LY25f red for Puzzles at the four inset sizes (no down mark, no tier), and c and e at 761x375 (the six columns past the column there)
// CONTROL-RECORD: 7c1da4a4 2026-12-22 total=117 red=1 scope=trial:8ebfbf139afe how=batch 18 B3 LY21, THE TREE BEFORE (3ec8dbf9's chess.jsx) on the re-pinned TC-LY25j: the upright drill's Previous at 4..48 and Next at 327..371 (44 arrows) against the three boxes' 4..100 and 275..371 - red at kunal761 drill; the LY21 tree (trial 05e32227a583) read the same one red against the old pins (116/1)
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=117 red=1 scope=trial:704d49e8e2ac how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--400.json, break the-narrow-column-says-no-tier: the tier is taken off the header of every sideways phone, also where no count box under the buttons carries it - red: TC-LY25g; the real code (bundle 0924954a46fd) 117 of 117 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=117 red=24 scope=trial:233aef69f0db how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--400.json, break no-sideways-phone-has-the-count-row: every sideways phone gets the narrow column's four buttons with no count box, his among them - which the gate passed whole while 'narrow' was read off the missing box - red: TC-LY25b, TC-LY25c, TC-LY25e, TC-LY25f, TC-LY25g; the real code (bundle 0924954a46fd) 117 of 117 in the same run
const L=require('../lib');const Z=require('../drive/puzzles');
const FENS=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1','4k3/8/8/8/8/8/3Q4/4K3 w - - 0 1'];const UCIS=['b2b7','c2c7','d2d7'];
const rows=(label,n)=>FENS.slice(0,n).map((f,i)=>({fen:f,uci:UCIS[i],label,played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the pawn',hint:'look up the file',wc:{g:label,drop:25}}));
const drillGo=async b=>{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});};
const INS='0,21,47,47';
const GEOS=[{g:'w761h375',ins:INS},{g:'w812h375',ins:INS},{g:'w844h390',ins:INS},{g:'w932h430',ins:INS},{g:'w667h375'},{g:'w568h320'},{g:'kunal761',up:true}];
// (h) the board [top, width] and (j) upright rows, read on the tree before (0f9ba4d7, trial f1921277468d)
const BOARD={w761h375:[0,375],w812h375:[0,375],w844h390:[0,390],w932h430:[0,430],w667h375:[0,375],w568h320:[0,320],kunal761:[226,375]};
const UP={puzzle:{hint:[609,653],prev:[4,659,100,703],next:[275,659,371,703]},drill:{hint:[609,653],prev:[4,661,100,705],next:[275,661,371,705]}};   /* RE-PINNED batch 18 LY21 (his Desk 229 A): upright the drill's ends are Puzzles' three boxes with their words, 95.9 wide at 375 (were 44 arrows); measured on trial 05e32227a583 */
const ONLYG=(process.env.CT_G400_GEOS||'').split(',').filter(Boolean),ONLYS=(process.env.CT_G400_SCREENS||'').split(',').filter(Boolean);
L.run(async()=>{
 for(const G of GEOS)for(const k of ['puzzle','drill']){if(ONLYG.length&&!ONLYG.includes(G.g))continue;if(ONLYS.length&&!ONLYS.includes(k))continue;
  if(G.g==='w568h320'&&k==='puzzle')continue;   /* KNOW ITS LIMIT: overflowed before this change */
  const tag=G.g+(G.ins?'+'+G.ins:'')+' '+k;
  const b=await L.launch({geo:G.g,realInsets:G.ins,name:'g400-'+G.g+'-'+k,store:Object.assign({ct_pool:'3'},k==='drill'?{ct_mymistakes:rows('Blunder',3)}:{})});await b.open();let ok=true;
  try{if(k==='drill')await drillGo(b);else await Z.states['train-first'](b);await b.settle(1200);}catch(e){ok=false;L.note(tag+' could not reach the screen: '+String(e&&e.message||e).split('\n')[0]);}
  const m=await b.page.evaluate((k)=>{const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return {l:+q.left.toFixed(1),t:+q.top.toFixed(1),r:+q.right.toFixed(1),b:+q.bottom.toFixed(1),w:+q.width.toFixed(1),h:+q.height.toFixed(1)};};
    const shown=e=>{for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none')return false;}const q=e.getBoundingClientRect();return q.width>1&&q.height>1;};
    const ins=(side)=>{const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0;width:env(safe-area-inset-'+side+',0px);height:1px;visibility:hidden;pointer-events:none';document.body.appendChild(d);const v=d.getBoundingClientRect().width;d.remove();return v;};
    const by=n=>[...document.querySelectorAll('button,[role=button]')].filter(e=>shown(e)&&(e.getAttribute('aria-label')||'')===n).sort((p,q)=>q.getBoundingClientRect().top-p.getBoundingClientRect().top)[0]||null;
    const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
    const hint=by('Hint');const prev=by(k==='drill'?'Previous card':'Previous puzzle'),next=by(k==='drill'?'Next card':'Next puzzle');
    /* the button row: every shown button whose box is level with Hint's (centre within 4px) */
    const hq=hint&&hint.getBoundingClientRect();const hc=hq?(hq.top+hq.bottom)/2:-99;
    const brow=hq?[...document.querySelectorAll('button,[role=button]')].filter(e=>shown(e)&&Math.abs((e.getBoundingClientRect().top+e.getBoundingClientRect().bottom)/2-hc)<=4).sort((p,q)=>p.getBoundingClientRect().left-q.getBoundingClientRect().left):[];
    const pq=prev&&prev.getBoundingClientRect();const pc=pq?(pq.top+pq.bottom)/2:-99;
    const nrow=pq?[...document.querySelectorAll('button,[role=button]')].filter(e=>shown(e)&&Math.abs((e.getBoundingClientRect().top+e.getBoundingClientRect().bottom)/2-pc)<=4).sort((p,q)=>p.getBoundingClientRect().left-q.getBoundingClientRect().left):[];
    const hits=e=>{const q=e.getBoundingClientRect();const pts=[[q.left+q.width/2,q.top+q.height/2],[q.left+2,q.top+q.height/2],[q.right-2,q.top+q.height/2],[q.left+q.width/2,q.top+2],[q.left+q.width/2,q.bottom-2]];
      return pts.every(([x,y])=>{if(x<0||y<0||x>=innerWidth||y>=innerHeight)return false;const h=document.elementFromPoint(x,y);return !!h&&(h===e||e.contains(h));});};
    const cntRe=k==='drill'?/^Card \d+ of \d+/:/^Puzzle \d+ of \d+/;
    const cntTxt=[...document.querySelectorAll('span,div')].filter(e=>shown(e)&&[...e.childNodes].some(x=>x.nodeType===3&&x.textContent.trim())&&cntRe.test((e.textContent||'').trim())&&e.children.length<=1).sort((p,q)=>p.getBoundingClientRect().width-q.getBoundingClientRect().width)[0]||null;
    const box=cntTxt?cntTxt.closest('button,[role=button]'):null;const sub=box?[...box.children].find(c=>c!==cntTxt&&shown(c)):null;
    /* (g) texts above the button row that carry the tier or the count */
    const above=[];if(hq)for(const e of document.querySelectorAll('div,span,button')){const own=[...e.childNodes].filter(c=>c.nodeType===3).map(c=>c.textContent).join('').trim();if(!own||!shown(e))continue;const q=e.getBoundingClientRect();if(q.bottom>hq.top)continue;
      if((k==='puzzle'&&/Novice|Free play/.test(own))||(k==='drill'&&/\b\d+ of \d+\b/.test(own)))above.push({s:own.slice(0,40),...R(e)});}
    return {vw:innerWidth,vh:innerHeight,insB:ins('bottom'),insL:ins('left'),insR:ins('right'),board:R(g),hint:R(hint),prev:R(prev),next:R(next),
      brow:brow.map(e=>({n:e.getAttribute('aria-label')||'',...R(e),hit:hits(e)})),nrow:nrow.map(e=>({n:e.getAttribute('aria-label')||'',...R(e),hit:hits(e)})),
      box:R(box),boxN:box?(box.getAttribute('aria-label')||box.textContent.trim()):null,boxW:box?{sw:box.scrollWidth,cw:box.clientWidth}:null,
      txt:cntTxt?{...R(cntTxt),s:cntTxt.textContent.trim()}:null,sub:sub?{...R(sub),s:sub.textContent.trim(),sw:sub.scrollWidth,cw:sub.clientWidth}:null,above};},k);
  L.say(ok&&!!m.board&&!!m.hint&&!!m.prev&&!!m.next,'TC-LY25a '+tag+' PRECONDITION the screen is reached with its board, Hint, Previous and Next ('+JSON.stringify({hint:m.hint,prev:m.prev,next:m.next})+')');
  if(!(ok&&m.board&&m.hint&&m.prev&&m.next)){await b.close();continue;}
  const w=BOARD[G.g];L.say(Math.abs(m.board.t-w[0])<=0.6&&Math.abs(m.board.w-w[1])<=0.6,'TC-LY25h '+tag+' the board top and width are as before the change ('+m.board.t+' / '+m.board.w+', want '+w.join(' / ')+')',m.board);
  if(G.up){const u=UP[k];
    L.say(Math.abs(m.hint.t-u.hint[0])<=1&&Math.abs(m.hint.b-u.hint[1])<=1&&[['l',0],['t',1],['r',2],['b',3]].every(([p,i])=>Math.abs(m.prev[p]-u.prev[i])<=1&&Math.abs(m.next[p]-u.next[i])<=1),
      'TC-LY25j '+tag+' upright nothing moved: Hint '+m.hint.t+'..'+m.hint.b+', Previous '+[m.prev.l,m.prev.t,m.prev.r,m.prev.b]+', Next '+[m.next.l,m.next.t,m.next.r,m.next.b]+' (want '+JSON.stringify(u)+')',m);
    L.say(b.errs.length===0,'TC-LY25i '+tag+' zero app errors',b.errs.slice(0,3));await b.close();continue;}
  const narrow=k==='puzzle'&&G.g==='w667h375';   /* a column under 294: LY20's four-button row with no count (KNOW ITS LIMIT). NAMED, not read off the missing count [batch 18 QA49]: a count box lost at another size must not relax the lines below */
  const want=k==='drill'?['Hint','Show move','Reset','Flip']:(narrow?['Hint','Show move','Reset','Flip']:['Previous move','Hint','Show move','Reset','Flip','Next move']);
  L.say(JSON.stringify(m.brow.map(x=>x.n))===JSON.stringify(want)&&m.brow.every(x=>Math.abs(x.h-44)<=1&&x.w>=43.5),'TC-LY25b '+tag+' the button row is '+want.join(', ')+' ('+m.brow.map(x=>x.n+' '+x.w+'x'+x.h).join(' | ')+')',m.brow);
  const P=m.prev,N=m.next,BR={l:Math.min(...m.brow.map(x=>x.l)),r:Math.max(...m.brow.map(x=>x.r)),t:Math.min(...m.brow.map(x=>x.t)),b:Math.max(...m.brow.map(x=>x.b))};
  const B=m.box;
  L.say([P,N].concat(B?[B]:[]).every(x=>Math.abs(x.h-44)<=1)&&Math.abs(P.t-N.t)<=1&&(!B||Math.abs(B.t-P.t)<=1)&&Math.abs(P.t-(BR.b+6))<=1&&Math.abs(P.l-BR.l)<=1&&Math.abs(N.r-BR.r)<=1&&(narrow||(!!B&&B.l>=P.r&&B.r<=N.l)),
    'TC-LY25c '+tag+' the row under the buttons: Previous '+P.l+'..'+P.r+', '+(B?('the count '+B.l+'..'+B.r+', '):'')+'Next '+N.l+'..'+N.r+', top '+P.t+(B?'/'+B.t:'')+'/'+N.t+', 6 under the buttons ('+BR.b+'), level with their ends ('+BR.l+'..'+BR.r+')',{P,B,N,BR});
  const foot=m.insB>0?m.vh-m.insB-8:m.vh;const rowB=Math.max(P.b,N.b,B?B.b:0);
  const pin=G.g==='w761h375'?(Math.abs(BR.t-252)<=1&&Math.abs(BR.b-296)<=1&&Math.abs(P.t-302)<=1&&Math.abs(rowB-346)<=1):true;
  L.say(Math.abs(rowB-foot)<=1&&rowB<=m.vh-m.insB+0.5&&pin,'TC-LY25d '+tag+' clear of the home bar: the rows are '+BR.t+'..'+BR.b+' and '+P.t+'..'+rowB+', the bottom inset '+m.insB+' (the screen '+m.vh+'), want the row to end at '+foot+(G.g==='w761h375'?' and 252..296 / 302..346':''),{BR,rowB,foot,insB:m.insB});
  const all=m.brow.concat(m.nrow);const bad=all.filter(x=>!x.hit||x.l<m.insL-0.5||x.r>m.vw-m.insR+0.5||x.b>m.vh-m.insB+0.5);
  L.say(all.length>=(narrow?8:(k==='drill'?7:9))&&bad.length===0,'TC-LY25e '+tag+' every button of both rows ('+all.length+') is under its own centre and edges and inside the screen less the insets ('+m.insL+'/'+m.insR+'/'+m.insB+')'+(bad.length?': '+bad.map(x=>x.n+' '+x.l+'..'+x.r+','+x.t+'..'+x.b+' hit '+x.hit).join(' | '):''),bad);
  if(!narrow){const sre=k==='drill'?/^All types$/:/Novice \d+\/10$/;const tre=k==='drill'?/^Card 1 of 3 \u25be$/:/^Puzzle 1 of \d+ \u25be$/;
    L.say(!!m.txt&&tre.test(m.txt.s)&&!!B&&m.txt.l>=B.l-0.5&&m.txt.r<=B.r+0.5&&m.boxW.sw<=m.boxW.cw+0.5&&!!m.sub&&sre.test(m.sub.s)&&m.sub.sw<=m.sub.cw+0.5&&m.sub.t>=m.txt.b-1&&m.sub.b<=B.b+0.5,
      'TC-LY25f '+tag+' the count box reads "'+(m.txt&&m.txt.s)+'" ('+(m.txt&&(m.txt.l+'..'+m.txt.r))+' in '+(B&&(B.l+'..'+B.r))+') over "'+(m.sub&&m.sub.s)+'", neither cut',{txt:m.txt,sub:m.sub,boxW:m.boxW});
    let opened=false;try{await b.page.mouse.click(B.l+B.w/2,B.t+B.h/2);await b.page.waitForTimeout(600);opened=await b.page.evaluate((k)=>k==='drill'?/Go to card/.test(document.body.innerText):(!!document.querySelector('[data-ct="pz-go"]')&&/Go to a puzzle/.test(document.body.innerText)),k);}catch(e){}
    L.say(opened,'TC-LY25f '+tag+' a tap on the count opens '+(k==='drill'?'the card chooser (Go to card)':'Go to a puzzle'));}
  L.say(narrow?(!m.box&&m.above.some(x=>/Novice \d+\/10/.test(x.s))):m.above.length===0,'TC-LY25g '+tag+(narrow?' no count box stands under the buttons in this column, so its tier is said above them':(' the header is one line: '+(k==='drill'?'no count':'no tier')+' drawn above the buttons'))+' ('+m.above.map(x=>'"'+x.s+'"@'+x.t).join(', ')+')',{above:m.above,box:m.box});   /* the narrow half printed PASS whatever was drawn, until QA49 */
  L.say(b.errs.length===0,'TC-LY25i '+tag+' zero app errors',b.errs.slice(0,3));
  await b.close();}
},'400-sideways-drill-and-puzzles-one-bottom');
