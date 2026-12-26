'use strict';
// gates/regress/378-one-header-pattern.js - ONE HEADER ON EVERY SCREEN: one way out at the left, a white title in the heading face, the menu
// at the right; the count rows under the buttons; the board tops unchanged. TC-LY24a..k.
//
// WHY [batch 18 #557 B2; jobs/one-header-pattern-on-every-screen-take-2-2026-12-20, his picture A2 'Headers, take 2' ('Yes, take 2', Sat 19 Dec)]:
// every screen's top row is one line - the colourful Home where it goes Home (a game, New game) or a back arrow where it goes back a screen
// (a lesson, a puzzle, the drill, Tactics, Review) - the title in white in Game review's face (Playfair, the Classic skin's heading font), the
// menu at the right. Games are titled Play; lessons lose their X; the dim 'Chess Trainer' and New game's '< Home' pill go. The puzzle's tier,
// the drill's name and the motif move into the count box of the row under the buttons.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing asserted depends on the engine.
// WHAT IT READS: the bundle under test (CT_APP), the Classic skin, at kunal761 (his phone), 390x844 and se (320x568). Every control is found by
// its NAME (aria-label) and its place, the title by its WORDS, never by a hook this build added (#432). A control counts only where it is the
// element under its own centre (elementFromPoint), so a top row mounted under a sheet (Play's header under New game's sheet) is not read.
// (a) the top row (every control whose box lies in the top 50px) holds EXACTLY two controls: the left one 44x44 at x 8, the menu
//     ('Menu and settings') 44x44 at the right edge less 8, level with it;
// (b) the left control is the colourful Home where the screen goes Home (named 'Home', drawing the house emoji) and the back chevron where it
//     goes back a screen (an svg, no letters);
// (c) ONE visible text in the row, the screen's title by its words (Play, New game, the lesson's name, Puzzles, Online puzzles, Mistakes drill, Tactics, Game
//     review), white, in the heading face (its font-family names Playfair on Classic), centred on the screen (within 2px), inside the 44 row;
// (d) the board's top is where it was before the change (pinned per screen and geometry, measured on the tree before the change, f5caba8a's
//     parent 740b1b6e trial 4e69b89d9d80), and its width;
// (e) on a phone 700 tall and over, the count row is under the buttons: Previous and Next (puzzle / card / motif) under the board and under the
//     button row (Hint), level with each other, with the count ('Puzzle 1 of 111', 'Card 1 of 3', 'Motif 1 of 13') and its second line (the
//     tier 'Novice', 'Mistakes drill', the motif 'Fork') between them;
// (f) a lesson's name too long for one line at 18 is drawn whole on two lines (never cut) - 'Albin Counter-Gambit: Lasker Trap' at se;
// (g) zero app errors.
// (l) A GAME UNDER WAY [#557 B36, 24 Dec 2026, from the final reading of the tests]: the game's row was read after 1.e4 until the computer's answer began to reach an opening's name, which takes the
//     title's place (since #548); then the reading moved to before the first move, and no test read the header of a game against the computer once it had begun. It is read at both moments now, after
//     1.c4, an opening by its own first move whatever the computer answers: Home and the menu where they were, ONE text between them - the opening the moves have reached by the app's own list
//     (gate 486 holds the list) - whole, 12 points or more, in the middle; and the board where it stood before the move. Sideways the title Play stays and the name is on the line under the row and the other player's bar.
// (k) THE COACH SCREEN AND ACHIEVEMENTS (batch 18 B2, LY24's second part; the overnight app audit of 23 Dec): two full-screen layers over another page,
//     read by the block at the foot of this file (TC-LY24k) - the one header on each, 8 inside the safe area sideways with the real insets, the plan's
//     buttons 44 tall, 'Drill the lines you know, move by move' whole, the badge grid as it was, the menu over the screen, the way back.
// ITS LIMIT AT se, AS IT WAS AND AS IT IS: until his Desk 248 B the drill under 700 tall kept Previous, the count and Next IN the top row (the count
// row would have cost it its type row at 320x568) and was read for (d) only; since Desk 248 B (batch 18 B2) the task folds to one line there, the drill
// has the one header and the count row under the buttons, and it is read whole at se - (a), (b), (c), (d) at 136 and (e). Puzzles and Tactics are read whole at se since LY24's short-phone part (his Desk 227 and 230 A answers; gate 408). Sideways is read by (h) (TC-LY24h, batch 18 B2's second pass): Puzzles, the drill, Tactics and the lesson footer at 812x375 and 667x375; the sideways Home beside the menu is not changed (question q3). Review's in-review header (Back, title, More) is not read: his picture keeps Game review unchanged.
// CONTROL-RECORD: 196c4820 2026-12-20 total=147 red=55 scope=trial:4e69b89d9d80 how=batch 18 B2 LY24, THE TREE BEFORE THE CHANGE (740b1b6e's chess.jsx, the #557 base): TC-LY24a/b/c red on every screen at kunal761, 390 and se where the old header differs (the dim 'Chess Trainer' and the outline house on a game, the '< Home' pill on New game, the X and no menu on a lesson, Back-Previous-count-Next-Menu on Puzzles, the drill and Tactics), TC-LY24e red (no count row under the buttons) and TC-LY24f red (the long name in the old 15px sans face); every TC-LY24d board pin and every zero-errors line green; the fixed tree (trial e9a605ede9e4) 147/0
// CONTROL-RECORD: 196c4820 2026-12-20 total=147 red=30 scope=trial:1d0dca0a8e44 how=batch 18 B2 LY24, THE TREE WITH PARTS A AND B BUT NOT PART C (27ed5d22's chess.jsx: games, New game and lessons changed, Puzzles, the drill and Tactics as before): TC-LY24a, c (both lines) and e (both lines) red for puzzle, drill and tactics at kunal761 and 390; every play, setup, lesson and review line, every se line and every board pin green
// CONTROL-RECORD: 04725972 2026-12-20 total=191 red=18 scope=trial:41737c7b0100 how=batch 18 B2 LY24 sideways part, THE TREE BEFORE IT (8c87206e's chess.jsx: the upright headers done, sideways as before): every red a TC-LY24h line at 812x375 and 667x375 - Puzzles (the tier chip in the top row, no line under it), the drill (the counter in the top row), Tactics (the switch in the bar, the motif on its own line) and the lesson footer's X; every upright line and every board pin green; this tree (trial 02790995c396) 191/0
// CONTROL-RECORD: b3d1c9c4 2026-12-21 total=217 red=9 scope=trial:02790995c396 how=batch 18 B2 LY24 q3 part, THE TREE BEFORE IT (e7908464's chess.jsx: the sideways headers done, q3 not): TC-LY24i red for the sideways game (no top row of its own: the house and the menu beside the bar, so the row holds no title, and a second house) and the lesson (the page-level house) at 812x375 and 667x375, TC-LY24j red at kunal761, 390 and se (no menu beside More); TC-LY24i home green (the old house sat under Home's wave button, not hit-testable); this tree (trial 4c69376a2ba9) 217/0
// CONTROL-RECORD: 3295f0f5 2026-12-21 total=12 red=1 scope=trial:f1921277468d how=#557 B2 LY25 re-key of TC-LY24h's puzzle tier line (picture E: the tier is the count box's second line under the buttons where the column holds the count box), THE TREE BEFORE LY25 (0f9ba4d7's chess.jsx), CT_G378_ONLY=side-puzzle: the re-keyed line red at 812x375 (the tier at 76.5, over the buttons), green at 667x375 (no count box: under the top row, as before); on the LY25 tree (trial 98d6af0ac70b) the gate before the re-key was 216/1 with only that line red, and the re-keyed line is green at both sizes
// CONTROL-RECORD: d1a45862 2026-12-23 total=10 red=6 scope=env:CT_G378_GEOS=se,CT_G378_ONLY=drill,trial:38a29408280e how=batch 18 B2 LY24 (his Desk 248 B), the drill read whole at 320x568 and TC-LY24d se drill re-pinned 188 -> 136: THE TREE BEFORE (the run head 5a9859a1's bundle: under 700 tall the drill's pair and count in the top row) - TC-LY24a (five controls in the top row), both TC-LY24c lines (no title), TC-LY24d (188 / 320, want 136 / 320) and both TC-LY24e lines red; the precondition, TC-LY24b and the zero-errors line green; the merged trial c276ff24be79 reads 235/0 on the whole gate
// CONTROL-RECORD: e5967c82 2026-12-23 total=101 red=41 scope=env:CT_G378_ONLY=ov-coach,trial:6bd02ce3c9cc how=batch 18 B2 LY24's second part, THE TREE BEFORE IT (40e4fd13's chess.jsx), block (k) on the coach screen: at all seven sizes the top row (a grey '‹ Home' pill 69.9x32 at y 56, 63 on his phone's Home Screen app, and no menu), its left control, its title (a row lower, y 102.5 at 375x761) and the menu line red, and the plan's buttons (Review 72.3, Solve 61.4, Learn 62.1 wide by 28 tall); upright also the drill line (277 of 233 at 375, of 178 at 320) and the no-cut line; every other line green; the real tree's trial ffdd1c4c4d17 reads 101/0
// CONTROL-RECORD: e5967c82 2026-12-23 total=87 red=28 scope=env:CT_G378_ONLY=ov-achievements,trial:6bd02ce3c9cc how=batch 18 B2 LY24's second part, THE TREE BEFORE IT, block (k) on Achievements: at all seven sizes the top row (a grey '‹ Back' pill 63.7x32 at y 24, 51 on his phone's Home Screen app, and no menu), its left control, its title (a row lower, y 70, 97 in the app) and the menu line red (4 x 7); the badge grid lines green there, which is where their pins come from; the real tree's trial ffdd1c4c4d17 reads 87/0
// CONTROL-RECORD: e5967c82 2026-12-23 total=57 red=8 scope=env:CT_G378_ONLY=ov,CT_G378_OVCELLS=w761h375-insets,w812h375-insets,trial:4b6831c20163 how=batch 18 B2 LY24's second part, THE SIDE INSETS IGNORED (TopRow's padding 8 whatever the insets, as Review's summary row still has it): with the real insets 0,21,47,47 the corners stand at 8 and 709 (761x375) and 8 and 760 (812x375), under the notch bands - the top-row line and the side-bands line red on both screens at both sizes, every other line green
const L=require('../lib');const LS=require('../drive/lesson'),P=require('../drive/play'),Z=require('../drive/puzzles'),H=require('../drive/home'),RV=require('../drive/review');
// ── TWO SCREENS AT A TIME [batch 18 QA51, #557] ── this gate read 543 s when it last ran: one browser a screen and size, one after another, nearly all of it fixed settles
// with the machine idle, and the Opera Game analysed again for each of its six Review screens. Each browser goes on gates/drive/stage.js now, two wide, in the order they
// always ran in, through the same steps and settles, and the game is analysed once and shared (drive/review.js shareAnalysis: nothing here is about the analysis). No L.say
// line and no wait is changed. CT_STAGE_SERIAL=1 drives one browser at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});RV.shareAnalysis();
const FENS=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1','4k3/8/8/8/8/8/3Q4/4K3 w - - 0 1'];const UCIS=['b2b7','c2c7','d2d7'];
const rows=(label,n)=>FENS.slice(0,n).map((f,i)=>({fen:f,uci:UCIS[i],label,played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the pawn',hint:'look up the file',wc:{g:label,drop:25}}));
// Online puzzles with a daily puzzle served from here (gate 72's), so the screen holds its board
const online=async(b)=>{await b.ctx.route(/lichess\.org\/api\/puzzle/,r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({game:{pgn:'e4 e5 Bc4 Nc6 Qh5 Nf6'},puzzle:{id:'g378a',initialPly:5,solution:['h5f7'],rating:900,themes:['mateIn1']}})}));
  await b.home();await b.tile('Puzzles');await b.settle(700);await Z.tapBtn(b,Z.ONLINE,1200);};
// a game against the computer after 1.c4 and its answer, and the name the app's own list has for the two moves
const LIST=()=>{const E=require('../engine-extract.js'),O=require('../opening-book/build.js').lessons();return (sans)=>{const r=E.loadSANs(sans),n=r.plies.length,nm=r.ok&&n===sans.length?E.nameOpening(r.plies.map(p=>p.san),r.positions.slice(0,Math.min(n,24)+1).map(E.bookLabel),O):null;return nm?nm.name:'';};};
let listName=null;
const under=async(b)=>{await P.states['cpu-m0'](b);await b.move('c2','c4',0);await P.waitPlies(b,2);await b.settle(500);};
const reached=async(b)=>{const m=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-moverow"]');return [...((e&&e.innerText)||'').matchAll(/\d+(?:\.|\u2026)\s*(\S+)/g)].map(x=>x[1]);});if(!listName)listName=LIST();let want='';try{want=listName(m);}catch(e){}return {m,want};};
const SCREENS=[
  {k:'play',left:'home',title:/^Play$/,go:b=>P.states['cpu-m0'](b)},
  {k:'play-on',left:'home',game:true,go:under},   /* (l) */
  {k:'setup',left:'home',title:/^New game$/,go:b=>P.states['setup'](b)},
  {k:'lesson',left:'back',title:/^Italian Game$/,go:b=>LS.states['demo-m1'](b)},
  {k:'puzzle',left:'back',title:/^Puzzles$/,go:b=>Z.states['train-first'](b),cnt:{prev:'Previous puzzle',next:'Next puzzle',txt:/^Puzzle 1 of \d+/,sub:/Novice/}},
  {k:'drill',left:'back',title:/^Practice mistakes$/,/* tall:true removed batch 18 B2 (LY24, his Desk 248 B): under 700 tall the drill has the one header and the count row under the buttons too, so it is read whole at se as Puzzles and Tactics are */store:{ct_mymistakes:rows('Blunder',3)},go:async b=>{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});},cnt:{prev:'Previous card',next:'Next card',txt:/^Card 1 of 3/,sub:/Your mistakes/}},
  {k:'tactics',left:'back',title:/^Tactics$/,go:b=>H.states['discover-tactics'](b),cnt:{prev:'Previous motif',next:'Next motif',txt:/^(Motif )?1 of \d+/ /* at 360 wide or less the count drops its word (#555 B2x, gate 346's cntW) - read at se since LY24's short-phone part */,sub:/^Fork$/}},
  {k:'review',left:'back',title:/^Game review$/,go:b=>RV.states['summary'](b)},
  {k:'online',left:'back',title:/^Online puzzles$/,go:b=>online(b)},   /* batch 18 PZ20: the screen this gate did not read; its row said 'Lichess, 0 solved' and no title */
];
// (d) the board's [top, width] on the tree before the change, measured (trial 4e69b89d9d80, this gate's own reading with CT_G378_PRINT=1)
const WANT={kunal761:{play:[226,375],'play-on':[226,375],setup:null,lesson:[226.4,375],puzzle:[226,375],drill:[226,375],tactics:[226,375],review:[76,375]},
  '390':{play:[226,390],'play-on':[226,390],setup:null,lesson:[226.4,390],puzzle:[226,390],drill:[226,390],tactics:[226,390],review:[76,390]},   /* 390's three: the one board height, 226, that gate 337 TC-R555pt and gate 344 hold on main at every tall phone */
  se:{play:[125,320] /* 129 on 740b1b6e; 125 since LY23 (batch 18 B4, 6780ad2b: the computer game's thin eval bar), which this change does not move */,'play-on':[125,320],setup:null,lesson:[144.1,320],puzzle:[138,320] /* 188 until LY24's short-phone part (batch 18 B2, his Desk 227 answer): the count row under the buttons takes its 50 out of the slot above the board, so the board moves up 50 at the same 320 wide (gate 408) */,drill:[136,320] /* 188 until LY24's short-phone part for the drill (batch 18 B2, his Desk 248 B): the count row under the buttons, the mistakes task one line with a more tap - the board moves up 52 at the same 320 wide (gates 123, 351 and 408 hold it); read 136 against the old 188 on trial 8f25f2a5a140 */,tactics:[138,320] /* RE-KEYED batch 18 LY33's red (B13, Thu 24 Dec 2026; gate 493 TC-LY33e and i): 132 until Tactics gave up the 6 points its fit still kept over a tab bar that is no longer drawn - its two rows now end 8 over the screen's foot as Puzzles' do, and its board stands where Puzzles' stands (the 138 two pins to the left); measured 138 on trial d5f5acdcce2e. 182 until LY24's short-phone part (his Desk 230 A): the count row under the buttons, the card box above the board gives its 50 */,review:[76,281]}};   /* setup: the board is the game's, under the sheet - not read */
const read=(b)=>b.page.evaluate(()=>{
  const R=e=>{const q=e.getBoundingClientRect();return {l:Math.round(q.left*10)/10,r:Math.round(q.right*10)/10,t:Math.round(q.top*10)/10,b:Math.round(q.bottom*10)/10,w:Math.round(q.width*10)/10,h:Math.round(q.height*10)/10};};
  const shown=e=>{for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
  const top=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h));};
  /* the row's band: the menu's own box (the topmost 'Menu and settings' that is the element under its centre), 4px either side; a screen whose row
     sits under a safe-area pad (Review's summary layer at kunal761 starts at 53) is read where its row is */
  const menu=[...document.querySelectorAll('button')].filter(e=>e.getAttribute('aria-label')==='Menu and settings'&&shown(e)&&top(e)).map(e=>e.getBoundingClientRect()).sort((p,q)=>p.top-q.top)[0];
  const B0=menu?menu.top-4:-1,B1=menu?menu.bottom+4:52;
  const btns=[...document.querySelectorAll('button,[role=button]')].filter(e=>{const q=e.getBoundingClientRect();return q.top>=B0&&q.bottom<=B1&&q.width>1&&shown(e)&&top(e);})
    .map(e=>({n:e.getAttribute('aria-label')||'',txt:(e.innerText||'').trim(),svg:!!e.querySelector('svg'),...R(e)})).sort((p,q)=>p.l-q.l);
  // the row's visible text: elements with a non-blank text node of their own, in the top 50px, not inside a button, shown
  const texts=[];for(const e of document.querySelectorAll('div,span')){if(e.closest('button,[role=button]'))continue;const own=[...e.childNodes].filter(c=>c.nodeType===3&&c.textContent.trim()).map(c=>c.textContent.trim()).join(' ');if(!own)continue;
    const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1)||q.top<B0||q.bottom>B1||!shown(e))continue;
    if(q.width<=2||q.height<=2)continue;   /* a screen-reader-only text (1x1, clipped) is not painted */
    // covered? the element under the text's centre must belong to the same ROW as the text: the nearest ancestor (or itself) 40 to 60 tall and at least
    // 80% of the screen wide. A title under New game's sheet, or a number under Review's opaque summary layer, belongs to another row and is not read.
    const rowOf=x=>{for(let y=x;y&&y.nodeType===1;y=y.parentElement){const r=y.getBoundingClientRect();if(r.height>=40&&r.height<=60&&r.width>=0.8*innerWidth)return y;}return null;};
    const cx=q.left+q.width/2,cy=q.top+q.height/2;const h=document.elementFromPoint(cx,cy);
    if(!h||rowOf(h)!==rowOf(e))continue;
    const cs=getComputedStyle(e);const rg=document.createRange();rg.selectNodeContents(e);
    texts.push({txt:own,ff:cs.fontFamily,col:cs.color,fs:parseFloat(cs.fontSize),cut:e.scrollHeight>e.clientHeight+1&&cs.overflow!=='visible',cutx:e.scrollWidth>e.clientWidth+1&&cs.overflow!=='visible',ink:R(rg),...R(e)});}
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
  return {vw:innerWidth,band:[Math.round(B0),Math.round(B1)],btns,texts,board:g?R(g):null};});
const readCnt=(b,c)=>b.page.evaluate((c)=>{
  const R=e=>{const q=e.getBoundingClientRect();return {l:Math.round(q.left*10)/10,r:Math.round(q.right*10)/10,t:Math.round(q.top*10)/10,b:Math.round(q.bottom*10)/10,w:Math.round(q.width*10)/10,h:Math.round(q.height*10)/10};};
  const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&getComputedStyle(e).visibility!=='hidden';};
  const by=n=>[...document.querySelectorAll('button,[role=button]')].filter(e=>vis(e)&&(e.getAttribute('aria-label')||'')===n).map(R)[0]||null;
  const hint=[...document.querySelectorAll('button')].filter(e=>vis(e)&&/^Hint$/.test(e.getAttribute('aria-label')||'')).map(R)[0]||null;
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
  const gb=g?g.getBoundingClientRect().bottom:0;
  /* the smallest painted element under the board whose whole text matches and that holds a text node of its own (React splits 'Puzzle {N} of {M}' into several) */
  const tx=(re)=>{const r=new RegExp(re[0],re[1]);return [...document.querySelectorAll('div,span')].filter(e=>vis(e)&&e.getBoundingClientRect().top>=gb&&[...e.childNodes].some(x=>x.nodeType===3)&&r.test((e.textContent||'').trim())).map(e=>({...R(e),txt:e.textContent.trim().slice(0,40)})).sort((p,q)=>p.w-q.w)[0]||null;};
  return {prev:by(c.prev),next:by(c.next),hint,txt:tx(c.txt),sub:tx(c.sub),board:g?R(g):null};},{prev:c.prev,next:c.next,txt:[c.txt.source,c.txt.flags],sub:[c.sub.source,c.sub.flags]});   /* a RegExp does not cross into the page: its source and flags do */
L.run(async()=>{
  await L.serve();   // two first launches at once would each start the bundle's server
  const GEOS=(process.env.CT_G378_GEOS||'kunal761,390,se').split(',');const ONLY=(process.env.CT_G378_ONLY||'').split(',').filter(Boolean);
  for(const geo of GEOS)for(const sc of SCREENS){if(ONLY.length&&!ONLY.includes(sc.k))continue;ST.play(geo+' '+sc.k,async()=>{
    const tag=geo+' '+sc.k;const b=await L.launch({geo,name:'g378-'+sc.k+'-'+geo,store:Object.assign({ct_pool:'3'},sc.store||{})});await b.open();let ok=true;
    try{await sc.go(b);await b.settle(1200);}catch(e){ok=false;L.note(tag+' could not reach the screen: '+(e&&e.message||e).toString().split('\n')[0]);}
    const m=await read(b);const vh=await b.page.evaluate(()=>innerHeight);const tallOnly=sc.tall&&vh<700;
    if(process.env.CT_G378_PRINT)L.note(tag+' READING '+JSON.stringify(m));
    L.say(ok&&!!m,'TC-LY24 '+tag+' PRECONDITION the screen is reached ('+m.btns.length+' controls and '+m.texts.length+' texts in the top row)',{btns:m.btns.map(x=>x.n||x.txt),texts:m.texts.map(x=>x.txt)});
    if(!tallOnly){
      const [lf,mn]=[m.btns[0],m.btns[m.btns.length-1]];
      L.say(m.btns.length===2&&!!lf&&!!mn&&Math.abs(lf.l-8)<=1&&Math.abs(lf.w-44)<=1&&Math.abs(lf.h-44)<=1&&mn.n==='Menu and settings'&&Math.abs(mn.r-(m.vw-8))<=1&&Math.abs(mn.w-44)<=1&&Math.abs(lf.t-mn.t)<=1,
        'TC-LY24a '+tag+' the top row holds exactly two controls, the left one 44x44 at x 8 and the menu 44x44 at the right edge, level ('+m.btns.map(x=>(x.n||x.txt)+'@'+x.l+' '+x.w+'x'+x.h).join(' | ')+')',m.btns);
      const isHome=!!lf&&lf.n==='Home'&&/\u{1F3E0}/u.test(lf.txt),isBack=!!lf&&lf.svg&&!/[A-Za-z0-9]/.test(lf.txt)&&!/\u{1F3E0}/u.test(lf.txt);
      L.say(sc.left==='home'?isHome:isBack,'TC-LY24b '+tag+' the left control is the '+(sc.left==='home'?'colourful Home (named Home, the house)':'back chevron (an svg, no words)')+' (read: "'+(lf&&lf.n)+'" "'+(lf&&lf.txt)+'" svg '+(lf&&lf.svg)+')',lf);
      const T=m.texts;const t=T.length===1?T[0]:null;
      if(sc.game){const on=await reached(b);
        L.say(on.m.length===2&&on.m[0]==='c4'&&!!on.want,'TC-LY24l '+tag+' PRECONDITION the computer has answered 1.c4 ('+on.m.join(' ')+') and the list has a name for it, "'+on.want+'"',on);
        L.say(!!t&&t.txt===on.want,'TC-LY24l '+tag+' ONE text in the top row, the opening the game has reached, in the title\'s place ('+T.map(x=>'"'+x.txt+'"').join(', ')+')',T);
        L.say(!!t&&!!lf&&!!mn&&t.fs>=12&&!t.cut&&!t.cutx&&Math.abs((t.ink.l+t.ink.r)/2-m.vw/2)<=2&&t.ink.l>=lf.r-0.5&&t.ink.r<=mn.l+0.5&&t.ink.t>=m.band[0]&&t.ink.b<=m.band[1],
          'TC-LY24l '+tag+' and it is whole, '+(t&&t.fs)+' points, in the middle of the screen ('+(t&&Math.round((t.ink.l+t.ink.r)*5)/10)+' of '+(m.vw/2)+') between Home and the menu ('+(t&&t.ink.l)+' to '+(t&&t.ink.r)+' of '+(lf&&lf.r)+' to '+(mn&&mn.l)+')',t);}
      else{
      L.say(!!t&&sc.title.test(t.txt),'TC-LY24c '+tag+' ONE text in the top row and it is the title by its words ('+T.map(x=>'"'+x.txt+'"').join(', ')+')',T);
      L.say(!!t&&t.col==='rgb(255, 255, 255)'&&/Playfair/.test(t.ff)&&Math.abs((t.l+t.r)/2-m.vw/2)<=2&&t.t>=m.band[0]&&t.b<=m.band[1]&&!t.cut,
        'TC-LY24c '+tag+' the title is white ('+(t&&t.col)+'), in the heading face ('+(t&&t.ff)+'), centred ('+(t&&((t.l+t.r)/2))+' of '+(m.vw/2)+'), inside the row ('+(t&&(t.t+'..'+t.b))+'), not cut',t);}
    }
    const w=(WANT[geo]||{})[sc.k];
    if(w)L.say(!!m.board&&Math.abs(m.board.t-w[0])<=0.6&&Math.abs(m.board.w-w[1])<=0.6,'TC-LY24d '+tag+' the board top and width are as before the change ('+(m.board&&(m.board.t+' / '+m.board.w))+', want '+w.join(' / ')+')',m.board);
    else L.note(tag+' (d) no board pin here (no board on this screen, or not pinned at this geometry): board '+JSON.stringify(m.board));
    if(sc.cnt&&!tallOnly){const c=await readCnt(b,sc.cnt);
      const ok2=!!c.prev&&!!c.next&&!!c.board&&!!c.hint&&c.prev.t>=c.board.b-0.5&&c.prev.t>=c.hint.b-0.5&&Math.abs(c.prev.t-c.next.t)<=1&&c.prev.w>=43.5&&Math.abs(c.prev.h-44)<=1&&c.next.b<=vh+0.5;
      L.say(ok2,'TC-LY24e '+tag+' Previous and Next are under the board ('+(c.board&&c.board.b)+') and under the button row (Hint '+(c.hint&&c.hint.b)+'), level, 44 tall and at least 44 wide (prev '+(c.prev&&(c.prev.t+' '+c.prev.w+'x'+c.prev.h))+', next '+(c.next&&c.next.t)+')',c);
      const mid=x=>!!x&&!!c.prev&&!!c.next&&x.l>=c.prev.r-0.5&&x.r<=c.next.l+0.5&&x.t>=c.prev.t-1&&x.b<=c.prev.b+1;
      L.say(mid(c.txt)&&mid(c.sub),'TC-LY24e '+tag+' the count "'+(c.txt&&c.txt.txt)+'" and its second line "'+(c.sub&&c.sub.txt)+'" are between them, in their row',{txt:c.txt,sub:c.sub});}
    L.say(b.errs.length===0,'TC-LY24g '+tag+' zero app errors',b.errs.slice(0,3));
    await b.close();});}
  // (f) the longest lesson name, whole on two lines at se
  if(!ONLY.length||ONLY.includes('longname'))ST.play('longname',async()=>{const geo=GEOS.includes('se')?'se':GEOS[0];const b=await L.launch({geo,name:'g378-longname-'+geo,store:{ct_pool:'3'}});await b.open();let ok=true;
    try{await LS.openLesson(b,'Gambits',/^Albin Counter-Gambit: Lasker Trap/);await b.settle(600);const g=b.page.locator('button',{hasText:/^Watch the moves/});if(await g.count()){await g.first().click({timeout:3000});}await b.settle(1200);}catch(e){ok=false;L.note('longname: '+(e&&e.message||e).toString().split('\n')[0]);}
    const r=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('div')].find(x=>[...x.childNodes].some(c=>c.nodeType===3&&/^Albin Counter-Gambit: Lasker Trap$/.test(c.textContent.trim()))&&x.getBoundingClientRect().top<50);if(!e)return null;const q=e.getBoundingClientRect();const cs=getComputedStyle(e);
      const lh=parseFloat(cs.lineHeight);return {h:q.height,t:q.top,b:q.bottom,sh:e.scrollHeight,ch:e.clientHeight,lines:Math.round(e.scrollHeight/lh),ff:cs.fontFamily,col:cs.color};});
    L.say(ok&&!!r&&r.sh<=r.ch+1&&r.lines<=2&&r.b<=50&&/Playfair/.test(r.ff)&&r.col==='rgb(255, 255, 255)','TC-LY24f '+geo+' the longest lesson name is whole in the top row ('+(r&&(r.lines+' lines, scroll '+r.sh+' in '+r.ch+', '+r.t+'..'+r.b))+'), white, in the heading face',r);
    L.say(b.errs.length===0,'TC-LY24g '+geo+' longname zero app errors',b.errs.slice(0,3));await b.close();}
  );
  // (h) SIDEWAYS [batch 18 B2, LY24's sideways part, the lead's ruling of 20 Dec: q3 asks about the Home on Home and on a lesson, so those stay]:
  // at 812x375 (his phone turned) and 667x375 (a narrow rail) Puzzles, the drill and Tactics have the one header in their column - Back, the title,
  // the menu - with the tier on the line under it (Puzzles), the counter under the buttons (the drill) and the switch off the top row with the motif
  // in the count chip (Tactics); the lesson's footer goes back with the chevron, not an X; the boards as before.
  const SIDE=[
    {k:'puzzle',title:/^Puzzles$/,go:b=>Z.states['train-first'](b)},
    {k:'drill',title:/^Practice mistakes$/,store:{ct_mymistakes:rows('Blunder',3)}},
    {k:'tactics',title:/^Tactics$/,go:b=>H.states['discover-tactics'](b)},
    {k:'online',title:/^Online puzzles$/,go:b=>online(b)},   /* batch 18 PZ20 */
    {k:'lesson',go:b=>LS.states['demo-m1'](b)},
    {k:'play',title:/^Play$/,go:b=>P.states['cpu-m0'](b)},   /* (i) q3 answered: Home at the LEFT of the game's own top row */
    {k:'play-on',title:/^Play$/,game:true,go:under},   /* (l) */
    {k:'home',go:b=>H.states['home'](b)}];
  const drillGo=async b=>{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});};
  const SWANT={w812h375:{puzzle:[0,375],drill:[0,375],tactics:[0,375],lesson:[0,375],play:[0,375],'play-on':[0,375]},w667h375:{puzzle:[0,375],drill:[0,375],tactics:[0,375],lesson:[0,375],play:[0,375] /* WB6 (batch 18, B5): was 327 */,'play-on':[0,375]}};
  for(const geo of (process.env.CT_G378_SIDE||'w812h375,w667h375').split(',').filter(Boolean))for(const sc of SIDE){if(ONLY.length&&!ONLY.includes('side-'+sc.k))continue;ST.play('side '+geo+' '+sc.k,async()=>{
    const tag=geo+' '+sc.k;const b=await L.launch({geo,name:'g378s-'+sc.k+'-'+geo,store:Object.assign({ct_pool:'3'},sc.store||{})});await b.open();let ok=true;
    try{await (sc.k==='drill'?drillGo(b):sc.go(b));await b.settle(1200);}catch(e){ok=false;L.note(tag+' could not reach the screen: '+String(e&&e.message||e).split('\n')[0]);}
    const m=await b.page.evaluate(()=>{const R=e=>{const q=e.getBoundingClientRect();return {l:Math.round(q.left*10)/10,r:Math.round(q.right*10)/10,t:Math.round(q.top*10)/10,b:Math.round(q.bottom*10)/10,w:Math.round(q.width*10)/10,h:Math.round(q.height*10)/10};};
      const shown=e=>{for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
      const top=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h));};
      const menu=[...document.querySelectorAll('button')].filter(e=>e.getAttribute('aria-label')==='Menu and settings'&&shown(e)&&top(e)).sort((p,q)=>p.getBoundingClientRect().top-q.getBoundingClientRect().top)[0];
      /* the row: the nearest ancestor of the menu 40 to 60 tall; everything is read inside it */
      let row=null;for(let y=menu;y;y=y.parentElement){const r=y.getBoundingClientRect();if(r.height>=40&&r.height<=60&&y!==menu){row=y;break;}}
      const btns=row?[...row.querySelectorAll('button,[role=button]')].filter(e=>shown(e)&&top(e)).map(e=>({n:e.getAttribute('aria-label')||'',txt:(e.innerText||'').trim(),svg:!!e.querySelector('svg'),...R(e)})).sort((p,q)=>p.l-q.l):[];
      const texts=row?[...row.querySelectorAll('div,span')].filter(e=>!e.closest('button,[role=button]')&&[...e.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())&&shown(e)&&e.getBoundingClientRect().width>2).map(e=>{const cs=getComputedStyle(e);return {txt:[...e.childNodes].filter(c=>c.nodeType===3).map(c=>c.textContent.trim()).join(' ').trim(),ff:cs.fontFamily,col:cs.color,...R(e)};}):[];
      const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
      const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&shown(e);};
      const find=(re)=>[...document.querySelectorAll('div,span,button')].filter(e=>vis(e)&&re.test((e.innerText||'').trim())).map(e=>({...R(e),txt:(e.innerText||'').trim().slice(0,60)})).sort((p,q)=>p.w*p.h-q.w*q.h)[0]||null;
      const hint=[...document.querySelectorAll('button')].filter(e=>vis(e)&&/^Hint$/.test(e.getAttribute('aria-label')||e.innerText||'')).map(R).sort((p,q)=>q.t-p.t)[0]||null;
      const close=[...document.querySelectorAll('button')].filter(e=>vis(e)&&e.getAttribute('aria-label')==='Close lesson').map(e=>({svg:!!e.querySelector('svg'),txt:(e.innerText||'').trim(),...R(e)}))[0]||null;
      const sw=[...document.querySelectorAll('button')].filter(e=>vis(e)&&/^(Tactics|Strategy)$/.test((e.innerText||'').trim())).map(R);
      const houses=[...document.querySelectorAll('button')].filter(e=>vis(e)&&top(e)&&/\u{1F3E0}/u.test(e.innerText||'')).map(e=>({n:e.getAttribute('aria-label')||'',...R(e)}));
      const op=[...document.querySelectorAll('[data-ct="play-opening"]')].filter(e=>vis(e)&&(e.innerText||'').replace(/\u00a0/g,' ').trim()).map(e=>{const cs=getComputedStyle(e),rg=document.createRange();rg.selectNodeContents(e);return {txt:(e.innerText||'').trim(),fs:parseFloat(cs.fontSize),cut:cs.overflow!=='visible'&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1),ink:R(rg)};});
      return {row:row?R(row):null,btns,texts,op,board:g?R(g):null,
        tier:find(/^\S*\s*Novice \d+\/10$/)/* HM28: the sign of the rank is his carved picture, with its own room beside the word */,cnt:find(/1 of 3/),chip:find(/^Motif 1 of 13 \u25be\s+Fork$/) /* RE-KEYED [#557 B6, TS3 - his picture F]: the motif's name left LY24's count chip ('Fork · Easy · 1/13') for the motif row under the icon row, under 'Motif 1 of 13' (gate 401 TC-TS3e) */,sw,hint,close,houses};});
    L.say(ok&&(sc.k==='home'||!!m.board),'TC-LY24h '+tag+' PRECONDITION the screen is reached sideways'+(sc.k==='home'?'':' with its board'),{btns:m.btns.map(x=>x.n),row:m.row});
    if(sc.k==='home'||sc.k==='lesson')L.say(m.houses.length===0,'TC-LY24i '+tag+' no colourful Home on the page (q3: the page-level house beside the menu is gone on Home and on a lesson) ('+m.houses.map(x=>x.n+'@'+x.l+','+x.t).join(' | ')+')',m.houses);
    if(sc.k==='play'||sc.k==='play-on'){const [lf,mn]=[m.btns[0],m.btns[m.btns.length-1]];const t=m.texts.length===1?m.texts[0]:null;const mid=lf&&mn?(lf.l+mn.r)/2:null;
      L.say(m.btns.length===2&&!!lf&&lf.n==='Home'&&/\u{1F3E0}/u.test(lf.txt)&&Math.abs(lf.w-44)<=1&&!!mn&&mn.n==='Menu and settings'&&Math.abs(lf.t-mn.t)<=1&&lf.l<mn.l,'TC-LY24i '+tag+' the game\'s top row is the colourful Home at the LEFT and the menu at the right ('+m.btns.map(x=>(x.n||x.txt)+'@'+x.l).join(' | ')+')',m.btns);
      L.say(!!t&&/^Play$/.test(t.txt)&&t.col==='rgb(255, 255, 255)'&&/Playfair/.test(t.ff)&&mid!=null&&Math.abs((t.l+t.r)/2-mid)<=2,'TC-LY24i '+tag+' ONE text in it, the title "'+(t&&t.txt)+'", white, in the heading face, centred ('+m.texts.map(x=>'"'+x.txt+'"').join(', ')+')',m.texts);
      L.say(m.houses.length===1,'TC-LY24i '+tag+' and it is the only colourful Home on the page (none beside the menu) ('+m.houses.length+')',m.houses);
      if(sc.game){const on=await reached(b),o=m.op.length===1?m.op[0]:null;
        L.say(on.m.length===2&&on.m[0]==='c4'&&!!on.want,'TC-LY24l '+tag+' PRECONDITION the computer has answered 1.c4 ('+on.m.join(' ')+') and the list has a name for it, "'+on.want+'"',on);
        L.say(!!o&&o.txt===on.want&&o.fs>=12&&!o.cut&&!!m.row&&o.ink.t>=m.row.b-0.5&&o.ink.b<=m.row.b+80&&o.ink.l>=m.row.l-0.5&&o.ink.r<=m.row.r+0.5&&Math.abs((o.ink.l+o.ink.r)/2-mid)<=3,
          'TC-LY24l '+tag+' the opening the game has reached stands once, on the line under the row and the other player\'s bar ("'+m.op.map(x=>x.txt).join('", "')+'"), whole, '+(o&&o.fs)+' points, in the middle of the column ('+(o&&Math.round((o.ink.l+o.ink.r)*5)/10)+' of '+mid+'; '+(o&&o.ink.t)+' to '+(o&&o.ink.b)+' under a row that ends at '+(m.row&&m.row.b)+')',m.op);}}
    if(sc.k!=='lesson'&&sc.k!=='play'&&sc.k!=='play-on'&&sc.k!=='home'){const [lf,mn]=[m.btns[0],m.btns[m.btns.length-1]];
      L.say(m.btns.length===2&&!!lf&&lf.svg&&!/[A-Za-z0-9]/.test(lf.txt)&&Math.abs(lf.w-44)<=1&&Math.abs(lf.h-44)<=1&&!!mn&&mn.n==='Menu and settings'&&Math.abs(lf.t-mn.t)<=1,'TC-LY24h '+tag+' the top row holds exactly the back chevron and the menu, 44x44 and level ('+m.btns.map(x=>(x.n||x.txt)+'@'+x.l+' '+x.w+'x'+x.h).join(' | ')+')',m.btns);
      const t=m.texts.length===1?m.texts[0]:null;const mid=lf&&mn?(lf.l+mn.r)/2:null;
      L.say(!!t&&sc.title.test(t.txt)&&t.col==='rgb(255, 255, 255)'&&/Playfair/.test(t.ff)&&mid!=null&&Math.abs((t.l+t.r)/2-mid)<=2,'TC-LY24h '+tag+' ONE text in the top row, the title "'+(t&&t.txt)+'", white, in the heading face, centred in the row ('+m.texts.map(x=>'"'+x.txt+'"').join(', ')+')',m.texts);}
    /* #557 B2 LY25 (picture E): where the column holds the count box under the buttons (812x375) the tier is that box's second line, under the
       button row; where it does not (667x375, a column under 294: LY20's row with no count) it stays on the line under the top row */
    if(sc.k==='puzzle'){const inBox=geo!=='w667h375';L.say(!!m.tier&&!!m.row&&(inBox?(!!m.hint&&m.tier.t>=m.hint.b-0.5):(m.tier.t>=m.row.b-0.5&&m.tier.t<=m.row.b+60)),'TC-LY24h '+tag+' the tier "'+(m.tier&&m.tier.txt)+'" is '+(inBox?'in the count box under the buttons ('+(m.tier&&m.tier.t)+', Hint ends '+(m.hint&&m.hint.b)+')':'on the line under the top row ('+(m.tier&&m.tier.t)+', the row ends '+(m.row&&m.row.b)+')'),m.tier);}
    if(sc.k==='drill')L.say(!!m.cnt&&!!m.hint&&m.cnt.t>=m.hint.b-0.5,'TC-LY24h '+tag+' the counter "'+(m.cnt&&m.cnt.txt)+'" is under the button row ('+(m.cnt&&m.cnt.t)+', Hint ends '+(m.hint&&m.hint.b)+')',{cnt:m.cnt,hint:m.hint});
    if(sc.k==='tactics')L.say(m.sw.length===2&&!!m.row&&m.sw.every(x=>x.t>=m.row.b-0.5)&&!!m.chip,'TC-LY24h '+tag+' the Tactics / Strategy switch is under the top row ('+m.sw.map(x=>x.t).join(', ')+') and the motif is under the count in the motif row ("'+(m.chip&&m.chip.txt)+'")',{sw:m.sw,chip:m.chip});
    if(sc.k==='lesson')L.say(!!m.close&&m.close.svg&&!/\u2715/.test(m.close.txt),'TC-LY24h '+tag+' the lesson\'s way back is the chevron, not an X ("'+(m.close&&m.close.txt)+'", svg '+(m.close&&m.close.svg)+')',m.close);
    const w=(SWANT[geo]||{})[sc.k];if(w)L.say(!!m.board&&Math.abs(m.board.t-w[0])<=0.6&&Math.abs(m.board.w-w[1])<=0.6,'TC-LY24h '+tag+' the board top and width are as before the change ('+(m.board&&(m.board.t+' / '+m.board.w))+', want '+w.join(' / ')+')',m.board);
    L.say(b.errs.length===0,'TC-LY24h '+tag+' zero app errors',b.errs.slice(0,3));
    await b.close();});}
  // (j) q3 answered (his B): stepping through a game review the header holds Back, More and the menu - More just left of the menu - at kunal761, 390
  // and se (where Back and More sit in the top player's bar).
  for(const geo of (process.env.CT_G378_REVGEOS||'kunal761,390,se').split(',').filter(Boolean))if(!ONLY.length||ONLY.includes('revmoves'))ST.play(geo+' review-moves',async()=>{
    const tag=geo+' review-moves';const b=await L.launch({geo,name:'g378r-'+geo,store:{ct_pool:'3'}});await b.open();let ok=true;
    try{await RV.states['moves-ply5'](b);await b.settle(1000);}catch(e){ok=false;L.note(tag+': '+String(e&&e.message||e).split('\n')[0]);}
    const r=await b.page.evaluate(()=>{const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&getComputedStyle(e).visibility!=='hidden';};
      const top=e=>{const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h));};
      const by=n=>[...document.querySelectorAll('button')].filter(e=>vis(e)&&top(e)&&(e.getAttribute('aria-label')||'')===n).map(e=>{const q=e.getBoundingClientRect();return {l:Math.round(q.left),r:Math.round(q.right),t:Math.round(q.top),b:Math.round(q.bottom),w:Math.round(q.width),h:Math.round(q.height)};}).sort((p,q)=>p.t-q.t)[0]||null;
      const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
      return {back:by('Back'),more:by('More'),menu:by('Menu and settings'),boardT:g?Math.round(g.getBoundingClientRect().top*10)/10:null,vw:innerWidth};});
    const {back,more,menu}=r;
    L.say(ok&&!!back&&!!more&&!!menu&&Math.abs(back.t-more.t)<=1&&Math.abs(more.t-menu.t)<=1&&back.r<=more.l&&more.r<=menu.l&&menu.l-more.r<=8&&menu.r<=r.vw-7,'TC-LY24j '+tag+' the header is Back, then More just left of the menu, on one line ('+[back&&('Back@'+back.l),more&&('More@'+more.l),menu&&('Menu@'+menu.l)].join(' | ')+')',r);
    L.say(b.errs.length===0,'TC-LY24j '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  );
  // (k) THE COACH SCREEN AND ACHIEVEMENTS TAKE THE ONE HEADER [batch 18 B2, LY24's second part; the lead's items A and B of 23 Dec 2026, from the
  // orchestrator's audit of a trial of 356f686c (run-answers-2 v95 item 4 and v96 item 5): two misses against his one-header pick]. Both are
  // full-screen layers over another page (the coach's plan over Home, Achievements over the Review list) and each drew a top row of its own: a grey
  // pill ('‹ Home' / '‹ Back') 32 tall, no menu, the title a row lower. Each takes the one header - Home where it goes Home (the coach), the back
  // chevron where it goes back a screen (Achievements), the title in the row, the menu at the right - and on the coach screen the plan's buttons
  // (Review, Solve, Learn ...) are 44 tall and 'Drill the lines you know, move by move' wraps instead of being cut; the badge grid is as it was.
  // WHAT IT READS: the screen's layer is found by its WORDS ("Today's plan" / 'N of M unlocked') and is the fixed layer a finger meets at the
  // screen's centre; its header row is the band of the layer's TOPMOST control, found by place - never by a hook this change adds (#432) - so the
  // tree before is read for what it draws (one pill, no menu, no title in the row) and reddens for that. SIZES: kunal761, se, his phone as the Home
  // Screen app (real insets 51/31, which kunal761's ct_safe does not hand to env()), and SIDEWAYS 761x375 and 812x375 BARE AND WITH THE REAL INSETS
  // 0,21,47,47 (L.launch realInsets): with the insets the row's two corners must sit 8 inside the safe area, not under the notch band.
  // CT_G378_ONLY=ov runs this block alone; ov-coach / ov-achievements one screen of it, ov-signed the three signed-in ones (CT_G378_SKIP=ov-signed leaves those out: the base pairs job, whose breaks do not touch them); CT_G378_OVCELLS=<tags> scopes its sizes (the job's pairs run
  // grades kunal761, se and w812h375-insets; the whole gate runs all seven). A scoped run is never the whole gate.
  const OV=[
    {k:'coach',left:'home',title:/^Your coach$/,anchor:"^Today's plan$",titleLoose:'^Your coach$',store:{ct_coachtargets:['Italian Game'],ct_lessonplace:{'Italian Game':{}}} /* one lesson on the Mastery plan, so its row draws Run and the swap; HM22: opened before, so its button reads Practice, the longer of its two words */,
     go:async b=>{try{await H.states['home-coachline'](b);}catch(e){const d=b.page.locator('[data-ct="home-coach-door"]').first();if(!await d.isVisible().catch(()=>false))throw e;await d.click();await b.settle(1200);} /* LS27: at 320x568 Home has no room for the coach's line, and his picture in the foot row is the door to the same plan (as gate 248 opens it) */},
     back:b=>b.page.evaluate(()=>{const top=e=>{const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h));};
       const y=[...document.querySelectorAll('button')].find(e=>/^\u{1F393}/u.test((e.innerText||'').trim())&&e.getBoundingClientRect().width>1)||[...document.querySelectorAll('[data-ct="home-coach-door"]')].find(e=>e.getBoundingClientRect().width>1);/* RE-KEYED batch 18 (LS27): at 320x568 the coach's door is his picture in the foot row */if(y)y.scrollIntoView({block:'center'});
       return !!y&&top(y)&&![...document.querySelectorAll('div,span')].some(e=>e.children.length===0&&/^Today's plan$/.test((e.textContent||'').trim())&&e.getBoundingClientRect().width>1);}),backWords:'Home is on top (a finger meets its coach line)'},
    {k:'achievements',left:'back',title:/^Achievements$/,anchor:'^\\d+ of \\d+ unlocked$',titleLoose:'Achievements$',
     /* the Review list's progress row reads 'Your progress' and, at 320 wide, 'Progress' */
     go:async b=>{await RV.states['list-stored'](b);await b.settle(500);
       await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(x=>/^(your )?progress/i.test((x.innerText||'').trim()));if(x){x.scrollIntoView({block:'center'});x.click();}});await b.settle(500);
       await b.page.evaluate(()=>{const x=[...document.querySelectorAll('span')].find(x=>x.children.length===0&&(x.textContent||'').trim()==='Achievements');if(x){x.scrollIntoView({block:'center'});x.click();}});},
     back:b=>b.page.evaluate(()=>{const top=e=>{const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h));};
       const y=[...document.querySelectorAll('[data-ct="week"] button')].find(x=>/Achievements/.test(x.innerText||''));/* RE-KEYED batch 18 HM25: the badges open from the page Your week, and Back leads there */if(y)y.scrollIntoView({block:'center'});return !!y&&top(y)&&![...document.querySelectorAll('div,span')].some(e=>e.children.length===0&&/^\d+ of \d+ unlocked$/.test((e.textContent||'').trim())&&e.getBoundingClientRect().width>1);}),backWords:'the page Your week is on top (a finger meets its row of badges)'}];
  /* THE THREE SCREENS ONLY A SIGNED-IN PLAYER REACHES [batch 18 B2, LY24's third part; this seat's own finding at 7e437603]: Friends, Play nearby and
     Tournaments, each a full-screen layer over the New game sheet that drew its own row (a grey '‹ Back' pill beside an emoji title; Tournaments its
     title at the left and a 34x34 X) and no menu. Signed in by the library's stand-in (pro:true - a sign-in is all these ask for). One launch per
     size drives all three, each opened by its New game tile and left by its own back arrow. */
  const TILE=(re)=>async b=>{await b.page.evaluate((src)=>{const re=new RegExp(src,'u');const x=[...document.querySelectorAll('button')].find(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1);if(x){x.scrollIntoView({block:'center'});x.click();}},re);};
  const ONSETUP=(anchor)=>b=>b.page.evaluate((anchor)=>{const top=e=>{const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h));};
    const y=[...document.querySelectorAll('button')].find(x=>/^\u{1F465} Friends$/u.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1);if(y)y.scrollIntoView({block:'center'});
    return !!y&&top(y)&&![...document.querySelectorAll('div,span')].some(e=>e.children.length===0&&new RegExp(anchor).test((e.textContent||'').trim())&&e.getBoundingClientRect().width>1);},anchor);
  const SIGNED=[
    {k:'friends',left:'back',title:/^Friends$/,anchor:'^Your friends$',titleLoose:'Friends$',go:TILE('^\\u{1F465} Friends$'),back:ONSETUP('^Your friends$'),backWords:'New game is on top (a finger meets its Friends tile)'},
    {k:'nearby',left:'back',title:/^Play nearby$/,anchor:'^Find other players in your area',titleLoose:'Play nearby$',go:TILE('^\\u{1F4CD} Play nearby$'),back:ONSETUP('^Find other players in your area'),backWords:'New game is on top (a finger meets its Friends tile)'},
    {k:'tournaments',left:'back',title:/^Tournaments$/,anchor:'^No tournament is waiting for players' /* PL19 (batch 18): the page's new words */,titleLoose:'Tournaments$',go:TILE('^\\u{1F3C6} Tournaments$'),back:ONSETUP('^No tournament is waiting for players'),backWords:'New game is on top (a finger meets its Friends tile)'}];
  const OVCELLS=[{tag:'kunal761',geo:'kunal761',it:0,il:0,ir:0},{tag:'se',geo:'se',it:0,il:0,ir:0},{tag:'app',app:true,it:51,il:0,ir:0},
    {tag:'w761h375-bare',geo:'w761h375',it:0,il:0,ir:0},{tag:'w761h375-insets',geo:'w761h375',ins:'0,21,47,47',it:0,il:47,ir:47},
    {tag:'w812h375-bare',geo:'w812h375',it:0,il:0,ir:0},{tag:'w812h375-insets',geo:'w812h375',ins:'0,21,47,47',it:0,il:47,ir:47}];
  const readOv=(b,o)=>b.page.evaluate((o)=>{
    const r1=x=>Math.round(x*10)/10;const R=e=>{const q=e.getBoundingClientRect();return {l:r1(q.left),r:r1(q.right),t:r1(q.top),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
    const shown=e=>{for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
    const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&shown(e);};
    const own=e=>[...e.childNodes].filter(c=>c.nodeType===3&&c.textContent.trim()).map(c=>c.textContent.trim()).join(' ');
    const leafs=[...document.querySelectorAll('div,span')].filter(e=>e.children.length===0&&vis(e));
    const an=leafs.find(e=>new RegExp(o.anchor).test((e.textContent||'').trim()));if(!an)return {up:false};
    let lay=an;while(lay&&getComputedStyle(lay).position!=='fixed')lay=lay.parentElement;if(!lay)return {up:false};
    const c=document.elementFromPoint(innerWidth/2,innerHeight/2);const onTop=!!c&&lay.contains(c);
    const all=[...lay.querySelectorAll('button,[role=button]')].filter(vis).map(e=>({n:e.getAttribute('aria-label')||'',txt:(e.innerText||'').replace(/\s+/g,' ').trim(),svg:!!e.querySelector('svg'),...R(e)}));
    /* THE HEADER ROW: the band of the layer's topmost control, by place */
    const first=all.slice().sort((p,q)=>p.t-q.t||p.l-q.l)[0]||null;const inRow=x=>{const cy=(x.t+x.b)/2;return !!first&&cy>=first.t-0.5&&cy<=first.b+0.5;};
    const btns=all.filter(inRow).sort((p,q)=>p.l-q.l);
    const texts=[];for(const e of lay.querySelectorAll('div,span')){if(e.closest('button,[role=button]'))continue;const t=own(e);if(!t||!shown(e))continue;const q=R(e);if(q.w<=2||q.h<=2||!inRow(q))continue;
      const cs=getComputedStyle(e);texts.push({txt:t,ff:cs.fontFamily,col:cs.color,fs:parseFloat(cs.fontSize),cut:e.scrollWidth>e.clientWidth+0.5||e.scrollHeight>e.clientHeight+1,...q});}
    const tw=leafs.filter(e=>lay.contains(e)&&new RegExp(o.titleLoose).test((e.textContent||'').trim())).map(e=>({txt:(e.textContent||'').trim(),...R(e)}))[0]||null;
    /* every control and every text of the screen, for the side bands and for cut text */
    const things=[...lay.querySelectorAll('button,[role=button],div,span')].filter(e=>vis(e)&&(e.matches('button,[role=button]')||!!own(e)));
    let minL=1e9,maxR=-1e9;for(const e of things){const q=e.getBoundingClientRect();if(q.left<minL)minL=q.left;if(q.right>maxR)maxR=q.right;}
    const cut=things.filter(e=>!!own(e)).filter(e=>{const cs=getComputedStyle(e);return ((cs.overflowX!=='visible'||cs.textOverflow==='ellipsis')&&e.scrollWidth>e.clientWidth+0.5)||(cs.overflowY!=='visible'&&e.scrollHeight>e.clientHeight+1);})
      .map(e=>({txt:own(e).slice(0,50),sw:e.scrollWidth,cw:e.clientWidth,sh:e.scrollHeight,ch:e.clientHeight}));
    let under=1e9,uw='';for(const e of [...lay.querySelectorAll('button,[role=button],div,span,svg,img')]){if(!vis(e)||!(e.matches('button,[role=button],svg,img')||own(e)))continue;const q=R(e);if(inRow(q)||e.closest('button,[role=button]')&&inRow(R(e.closest('button,[role=button]'))))continue;if(q.t<under){under=q.t;uw=own(e).slice(0,40)||e.tagName.toLowerCase();}}
    const out={up:true,onTop,vw:innerWidth,vh:innerHeight,btns,texts,tw,first,under,uw,minL:r1(minL),maxR:r1(maxR),cut,over:lay.scrollWidth>lay.clientWidth+1};
    if(o.k==='coach'){const card=an.parentElement;out.plan=card?[...card.querySelectorAll('button')].filter(vis).map(e=>({txt:(e.innerText||'').trim(),...R(e)})):[];
      const d=leafs.find(e=>lay.contains(e)&&/^Practice the openings you know, move by move$/.test((e.textContent||'').trim()));
      out.drill=d?{...R(d),sw:d.scrollWidth,cw:d.clientWidth,ws:getComputedStyle(d).whiteSpace,lines:Math.round(d.getBoundingClientRect().height/(parseFloat(getComputedStyle(d).lineHeight)||parseFloat(getComputedStyle(d).fontSize)*1.2))}:null;}
    else{const g=[...lay.querySelectorAll('div')].find(d=>getComputedStyle(d).display==='grid'&&d.children.length>=4);
      out.grid=g?{n:g.children.length,cols:getComputedStyle(g).gridTemplateColumns.split(' ').length,w:R(g).w,l:R(g).l,card:(q=>[q.w,q.h])(R(g.children[0]))}:null;}
    return out;},{k:o.k,anchor:o.anchor,titleLoose:o.titleLoose});
  /* the badge grid as it was on the tree before (40e4fd13's chess.jsx, trial 6bd02ce3c9cc, measured 23 Dec): [cards, grid width, first card width, first card height] */
  /* RE-KEYED batch 18 (HM28): each badge has his own carved picture now, 80 points where the sign was 36, so every card is 44 taller; the grid and its widths are as they were */
  const GRID_WANT={kunal761:[10,339,164.5,165.1],se:[10,284,137,165.1],app:[10,339,164.5,165.1],'w761h375-bare':[10,460,225,150.5],'w761h375-insets':[10,460,225,150.5],'w812h375-bare':[10,460,225,150.5],'w812h375-insets':[10,460,225,150.5]};
  const OVONLY=(process.env.CT_G378_OVCELLS||'').split(',').filter(Boolean);
  const ovOpen=async(cell,name,store,extra)=>{const b=cell.app?await L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name:name+'-app',store:Object.assign({},L.HOME_SCREEN_APP.store,{ct_pool:'3'},store||{})},extra||{})))
      :await L.launch(Object.assign({geo:cell.geo,name:name+'-'+cell.tag,store:Object.assign({ct_pool:'3'},store||{})},cell.ins?{realInsets:cell.ins}:{},extra||{}));await b.open();return b;};
  const ovCheck=async(b,cell,sc)=>{
    const tag='TC-LY24k '+cell.tag+' '+sc.k;
    let ok=true;try{await sc.go(b);await b.settle(1100);}catch(e){ok=false;L.note(tag+' could not reach the screen: '+String(e&&e.message||e).split('\n')[0]);}
    const m=await readOv(b,sc);
    L.say(ok&&m.up&&m.onTop,tag+' PRECONDITION the screen is up: its words are on screen in a fixed layer that a finger meets at the screen\'s centre (up '+m.up+', on top '+m.onTop+')',{up:m.up,onTop:m.onTop});
    if(!m.up){L.say(false,tag+' the header row could not be read: the screen is not up',m);return;}
    const [lf,mn]=[m.btns[0],m.btns[m.btns.length-1]];const wantL=cell.il+8,wantR=m.vw-cell.ir-8,wantT=cell.it+2;
    L.say(m.btns.length===2&&!!lf&&!!mn&&Math.abs(lf.l-wantL)<=1&&Math.abs(lf.w-44)<=1&&Math.abs(lf.h-44)<=1&&mn.n==='Menu and settings'&&Math.abs(mn.r-wantR)<=1&&Math.abs(mn.w-44)<=1&&Math.abs(mn.h-44)<=1&&Math.abs(lf.t-mn.t)<=1&&Math.abs(lf.t-wantT)<=1,
      tag+' the top row holds exactly two controls: the left one 44x44 at x '+wantL+', the menu 44x44 ending at '+wantR+', level, the row at '+wantT+' ('+m.btns.map(x=>(x.n||x.txt)+'@'+x.l+','+x.t+' '+x.w+'x'+x.h).join(' | ')+')',m.btns);
    const isHome=!!lf&&lf.n==='Home'&&/\u{1F3E0}/u.test(lf.txt),isBack=!!lf&&lf.svg&&!/[A-Za-z0-9]/.test(lf.txt)&&!/\u{1F3E0}/u.test(lf.txt);
    L.say(sc.left==='home'?isHome:isBack,tag+' the left control is the '+(sc.left==='home'?'colourful Home (named Home, the house)':'back chevron (an svg, no words)')+' (read: "'+(lf&&lf.n)+'" "'+(lf&&lf.txt)+'" svg '+(lf&&lf.svg)+')',lf);
    const t=m.texts.length===1?m.texts[0]:null;
    L.say(!!t&&sc.title.test(t.txt)&&t.col==='rgb(255, 255, 255)'&&/Playfair/.test(t.ff)&&Math.abs((t.l+t.r)/2-m.vw/2)<=2&&!t.cut,
      tag+' ONE text in the top row and it is the title "'+(t&&t.txt)+'", white, in the heading face, centred on the screen ('+(t&&((t.l+t.r)/2))+' of '+(m.vw/2)+'), not cut (in the row: '+(m.texts.map(x=>'"'+x.txt+'"').join(', ')||'none')+'; the title\'s words are at '+(m.tw?(m.tw.l+','+m.tw.t+' "'+m.tw.txt+'"'):'nowhere')+')',{texts:m.texts,tw:m.tw});
    L.say(!!lf&&m.under>=Math.max(lf.b,mn.b)-0.5,tag+' the screen starts under the row: the row ends at '+(lf&&Math.max(lf.b,mn.b))+', the first thing under it ("'+m.uw+'") is at '+m.under,{under:m.under,uw:m.uw});
    if(cell.il||cell.ir)L.say(m.minL>=cell.il-0.5&&m.maxR<=m.vw-cell.ir+0.5,tag+' nothing of the screen is inside the side bands: its controls and text run '+m.minL+'..'+m.maxR+' (the safe area is '+cell.il+'..'+(m.vw-cell.ir)+')',{minL:m.minL,maxR:m.maxR});
    else L.note(tag+' (side bands) no side insets at this size: the screen\'s controls and text run '+m.minL+'..'+m.maxR+' of '+m.vw);
    L.say(!m.over,tag+' the screen has nothing to scroll sideways',{over:m.over});
    if(sc.k==='coach'){
      L.say(!!m.plan&&m.plan.length>=1,tag+' DENOMINATOR the plan\'s buttons are found in the Today\'s plan card ('+(m.plan||[]).map(x=>x.txt).join(', ')+')',m.plan);
      L.say(!!m.plan&&m.plan.length>=1&&m.plan.every(x=>x.h>=43.5&&x.w>=43.5),tag+' each plan button is at least 44 tall and 44 wide ('+(m.plan||[]).map(x=>x.txt+' '+x.w+'x'+x.h).join(', ')+')',m.plan);
      L.say(!!m.drill,tag+' DENOMINATOR the line "Practice the openings you know, move by move" is on the screen',m.drill);
      L.say(!!m.drill&&!(m.drill.sw>m.drill.cw+0.5),tag+' that line is whole, not cut by its box: it needs '+(m.drill&&m.drill.sw)+' and has '+(m.drill&&m.drill.cw)+' ('+(m.drill&&m.drill.lines)+' line(s), white-space '+(m.drill&&m.drill.ws)+')',m.drill);
    }else if(sc.k==='achievements'){const gw=(GRID_WANT[cell.tag]||null);
      L.say(!!m.grid&&m.grid.n>=4,tag+' DENOMINATOR the badge grid is found ('+(m.grid&&m.grid.n)+' cards)',m.grid);
      L.say(!!m.grid&&!!gw&&m.grid.n===gw[0]&&m.grid.cols===2&&Math.abs(m.grid.w-gw[1])<=0.6&&Math.abs(m.grid.card[0]-gw[2])<=0.6&&Math.abs(m.grid.card[1]-gw[3])<=0.6,
        tag+' the badge grid is as it was: '+(m.grid&&m.grid.n)+' cards in '+(m.grid&&m.grid.cols)+' columns, '+(m.grid&&m.grid.w)+' wide, the first card '+(m.grid&&m.grid.card.join('x'))+' (want '+(gw?gw[0]+' cards, '+gw[1]+' wide, '+gw[2]+'x'+gw[3]:'no pin at this size')+')',m.grid);}
    L.say(m.cut.length===0,tag+' no text on the screen is cut by its own box ('+(m.cut.map(x=>'"'+x.txt+'" needs '+x.sw+' of '+x.cw).join('; ')||'none')+')',m.cut);
    /* the menu opens over the screen and the screen is still there when it closes */
    let sheet=null,still=null;
    if(mn&&mn.n==='Menu and settings'){await b.page.mouse.click(mn.l+mn.w/2,mn.t+mn.h/2);await b.settle(700);
      sheet=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="menu-sheet"]');if(!e)return false;const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;const h=document.elementFromPoint(q.left+q.width/2,q.top+Math.min(q.height/2,60));return !!h&&e.contains(h);});
      await b.page.keyboard.press('Escape');await b.settle(500);const m2=await readOv(b,sc);still=!!m2.up&&!!m2.onTop;}
    L.say(sheet===true&&still===true,tag+' the menu button opens the menu over the screen (sheet on top '+sheet+') and the screen is still up when it closes ('+still+')',{sheet,still});
    if(sc.k==='coach')await planCheck(b,tag);
    /* the left control takes the player back to the page under it */
    let gone=null;if(lf){await b.page.mouse.click(lf.l+lf.w/2,lf.t+lf.h/2);await b.settle(900);gone=await sc.back(b);}
    L.say(gone===true,tag+' the left control goes back: the screen is gone and '+sc.backWords+' ('+gone+')',{gone});
    L.say(b.errs.length===0,tag+' zero app errors',b.errs.slice(0,3));};
  /* THE OPENED MASTERY PLAN [LY24's third part]: Run was 51x28, the swap 32x32, 'Suggest lessons' 26 tall and the questions' chips 32. Every button of
     the plan is at least 44 tall and 44 wide, with the lesson's row no taller than 60 (it was 51: the padding gives the height back) and no word cut -
     the row as it opens, then the questions the Suggest line opens. The lessons' own grid (Browse) is not opened. */
  const planRead=(b)=>b.page.evaluate(()=>{const R=e=>{const q=e.getBoundingClientRect();return {w:Math.round(q.width*10)/10,h:Math.round(q.height*10)/10};};
    const mp=[...document.querySelectorAll('button')].find(x=>/MASTERY PLAN/i.test(x.innerText||'')&&x.getBoundingClientRect().width>1);if(!mp)return null;const card=mp.parentElement;
    const nm=e=>(e.getAttribute('aria-label')||e.title||e.innerText||'').replace(/\s+/g,' ').trim().slice(0,32);
    const btns=[...card.querySelectorAll('button')].filter(e=>e!==mp&&e.getBoundingClientRect().width>1).map(e=>({n:nm(e),...R(e)}));
    const run=[...card.querySelectorAll('button')].find(e=>/^Practice$/.test((e.innerText||'').trim()));
    const cut=[...card.querySelectorAll('span,div')].filter(e=>[...e.childNodes].some(c=>c.nodeType===3&&c.textContent.trim())&&getComputedStyle(e).overflowX!=='visible'&&e.scrollWidth>e.clientWidth+0.5).map(e=>(e.textContent||'').trim().slice(0,40));
    return {btns,row:run?R(run.parentElement):null,cut};});
  const planCheck=async(b,tag)=>{
    const tap=(re)=>b.page.evaluate((src)=>{const re=new RegExp(src,'i');const x=[...document.querySelectorAll('button')].find(x=>re.test(x.innerText||'')&&x.getBoundingClientRect().width>1);if(!x)return false;x.scrollIntoView({block:'center'});x.click();return true;},re);
    const small=(m)=>m.btns.filter(x=>x.h<43.5||x.w<43.5).map(x=>x.n+' '+x.w+'x'+x.h);
    const t1=await tap('MASTERY PLAN');await b.settle(500);const p=await planRead(b);
    L.say(t1&&!!p&&p.btns.some(x=>/^Practice$/.test(x.n))&&p.btns.some(x=>/^Swap/.test(x.n))&&p.btns.some(x=>/Suggest lessons/.test(x.n)),tag+' DENOMINATOR the Mastery plan opens with a lesson on it: Run, the swap and Suggest lessons are drawn ('+(p?p.btns.map(x=>x.n).join(' | '):'none')+')',p);
    L.say(!!p&&p.btns.length>=4&&small(p).length===0,tag+' every button of the opened plan is at least 44 tall and 44 wide ('+(p?p.btns.map(x=>x.n.slice(0,16)+' '+x.w+'x'+x.h).join(' | '):'none')+')',p&&small(p));
    L.say(!!p&&!!p.row&&p.row.h<=(/ se /.test(tag)?72:60)&&p.cut.length===0,tag+' the lesson\'s row is no taller for it ('+(p&&p.row&&p.row.h)+', it was 51, and at 320 wide 71.6 since LY27 made the text larger: the name and "0 of 4 lines learned" take two lines each) and no word of the plan is cut ('+(p&&p.cut.join('; ')||'none')+')',p&&{row:p.row,cut:p.cut});
    const t2=await tap('Suggest lessons');await b.settle(500);const q=await planRead(b);
    L.say(t2&&!!q&&q.btns.some(x=>/Choose lessons for me/.test(x.n))&&q.btns.some(x=>/King\u2019s pawn first \(1\.e4\)/.test(x.n)),tag+' DENOMINATOR Suggest lessons opens the questions with their chips ('+(q?q.btns.length:0)+' buttons)',q&&q.btns.map(x=>x.n));
    L.say(!!q&&q.btns.length>=14&&small(q).length===0,tag+' and every button of the questions is at least 44 tall and 44 wide ('+(q?(small(q).join(' | ')||q.btns.length+' buttons, the smallest '+Math.min(...q.btns.map(x=>x.h))+' tall'):'none')+')',q&&small(q));
    /* the taps above scrolled the screen: back to its top, where the header row is */
    await b.page.evaluate(()=>{let l=[...document.querySelectorAll('div')].find(e=>e.children.length===0&&/^Today's plan$/.test((e.textContent||'').trim()));while(l&&getComputedStyle(l).position!=='fixed')l=l.parentElement;if(l)l.scrollTop=0;});await b.settle(200);};
  for(const cell of OVCELLS){if(OVONLY.length&&!OVONLY.includes(cell.tag))continue;
    for(const sc of OV){if(ONLY.length&&!ONLY.includes('ov')&&!ONLY.includes('ov-'+sc.k))continue;
      ST.play('ov '+cell.tag+' '+sc.k,async()=>{const b=await ovOpen(cell,'g378k-'+sc.k,sc.store);await ovCheck(b,cell,sc);await b.close();});}
    const mine=(process.env.CT_G378_SKIP==='ov-signed')?[]:SIGNED.filter(sc=>!ONLY.length||ONLY.includes('ov')||ONLY.includes('ov-signed')||ONLY.includes('ov-'+sc.k));
    if(mine.length)ST.play('ov '+cell.tag+' signed-in',async()=>{const b=await ovOpen(cell,'g378k-signed',null,{pro:true});let ok=true;try{await P.states['setup'](b);await b.settle(500);}catch(e){ok=false;L.note('TC-LY24k '+cell.tag+' New game not reached: '+String(e&&e.message||e).split('\n')[0]);}
      const n=await b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>/^(\u{1F465} Friends|\u{1F4CD} Play nearby|\u{1F3C6} Tournaments)$/u.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1).length);
      L.say(ok&&n===3,'TC-LY24k '+cell.tag+' signed-in DENOMINATOR signed in on the stand-in, New game shows the three tiles these screens open from ('+n+' of 3)',{n});
      for(const sc of mine)await ovCheck(b,cell,sc);
      await b.close();});}
  await ST.all();
},'378-one-header-pattern');
