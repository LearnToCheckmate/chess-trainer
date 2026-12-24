'use strict';
// gates/regress/422-smallest-text-is-12-board-letters-one-rule.js - THE SMALLEST TEXT ON THE MAIN SCREENS IS 12; EVERY BOARD'S LETTERS AND NUMBERS
// FOLLOW ONE RULE, max(9, round(square x 0.26)). TC-LY27a..h.
//
// WHY [batch 18 #557 B6; jobs/smallest-text-is-12-points-board-letters-grow-with-the-board-2026-12-21, his Desk 234 A, about 1:14pm ET Mon 21 Dec
// 2026]: "12 points everywhere; a board's letters grow with the board (12 on his phone, never under 9 on the smallest boards)." Text under 12 outside
// the board letters goes to 12 without clipping or wrapping a row; the Tactics board (9 at every size) and the notation trainer's board (8) join the
// rule his other boards use. MEASURED on the tree before (3f07b897's chess.jsx, trial 7282f03066fb) with gates/drive/sweep.js CT_SWEEP_MEASURE=small
// and this gate: the Tactics board's letters 9 where the rule reads 12 (375x761) and 10 (320x568); labels at 9 to 11.5 - the lesson chooser's
// '✓ chosen' (9) and 'n/5' (10.5), the Openings trainer's learned tick (9), the grade glyphs over the summary's table (10.5), 'GAP' (10.5),
// 'SOON' (10.5), a bot's blurb (11.5), the setup reset warning (11.5), the home tagline at 320 (11), 'MOVES' sideways (11), the eval graph's
// placeholder (11), the lesson count's ▾ (11), the engine line's '?' (11, CSS content), the chat count (11), the coach sheet's ✕ (11), the done
// dots (11), a flag's fallback letters (10.5), 'more ▾' at .85em of a 14px line (11.9), and the numbered arrows' ranks on the board (square x 0.22).
// WHAT IT READS: the bundle under test (CT_APP), at 375x761 (kunal761, insets 51/31: his phone), 320x568 (se) and sideways 761x375 (w761h375), one
// FRESH launch per screen (gates/drive states, as gates/drive/sweep.js runs them). On each screen every painted element with its own text (svg
// <text> included), and every ::before / ::after that draws content, is read by the size it is DRAWN at (gates/drive/drawn.js: its computed font-size times
// every zoom and scale of the boxes round it) - never by a hook this change added (#432). Until the final read of 23 Dec 2026 (WB6, B5) it was the computed
// size alone: Home at 320x568, drawn at 85 in a hundred, and New game held sideways, drawn at 76, both printed "none" here.
// A BOARD LETTER is a single a-h or 1-8, absolutely placed, inside an 8-column grid at least 60 wide; its rule is read from THAT grid's own width.
// A numbered arrow's rank (svg text under [data-arrow-n]) is a board mark and follows the same rule off the widest 8-column grid.
//  TC-LY27a PRECONDITION the screen was reached and its text read (at least 5 text items; the board screens: at least 8 board letters)
//  TC-LY27b no text on the screen is under 12 outside the board letters (the list of any that are, with size and data-ct).
//  TC-LY27c every board letter and number on the screen is max(9, round(square x 0.26)) of its own board (to 0.05px).
//  TC-LY27d the rows this change raised neither clip nor wrap where they show: the home tagline one line and whole; the setup reset warning whole
//           in its 34 box; 'MOVES' and its row one line; the lesson count one line; the bot blurb whole. Each row is counted where it was
//           found; a row never found is reported, never credited. (The coach sheet's lesson-slot tiles, 'n/5' and '✓ chosen', are not a main
//           screen and no driver opens them; a first draft matched their shape on the Puzzles roadmap's badges and is withdrawn.)
//  TC-LY27e DENOMINATOR per geometry: board letters were read on at least 4 kinds of board screen (play, review, puzzle, lesson, tactics,
//           strategy, look) and the Tactics and Strategy boards are among them.
//  TC-LY27f (source, no route) the notation trainer's board and the scan-check board draw their letters through boardLab/useBoardLab: the
//           notation trainer is a row of the coach sheet only, which nothing opens since #314 (gate 375's header), and the scan check needs a photo.
//  TC-LY27g the board did not move: on each board screen the board's width is the square-rule's own input and is printed; at 375x761 the main
//           boards are 375 wide (Play, Review, Puzzles) - the size the tree before draws.
//  TC-LY27h zero app errors.
//  TC-LY27i at 820x1180 (w820h1180: the smallest named geometry whose Home draws 'Your personal chess coach' - the phone sizes draw the compact
//           intro without it) Home alone is read, with TC-LY27a, b, d and h, and the tagline must be FOUND there and whole on one line. On a real
//           window the tagline is 14; its 12 branch is drawn only by the gallery's forced wide Home card, which no driver here opens.
// review-why-open is read upright only (the driver's key-moment step is not on the sideways screen); the gate says so in a note, never a PASS.
// CONTROL-RECORD: 6d385bc8 2026-12-23 total=302 red=26 scope=trial:e057337da9a5 how=batch 18 B6 LY27, THE TREE BEFORE (c33dda82's chess.jsx 28864400805c), four runs of the whole gate, one size each (CT_G422_GEOS=kunal761 98 pass 8 red; se 85 pass 10 red; w761h375 85 pass 8 red; w820h1180 8 pass 0 red): TC-LY27c red on Tactics and Strategy at the three phone sizes (letters 9 where the rule reads 12, 10 and 12) and on the Review's numbered arrows at 375x761 and 320x568 (10.31 want 12; 8.8 want 10); TC-LY27b red on the picked bot's blurb and the setup reset warning (11.5) at the three sizes, on the Review reason's 'more' and the engine line's '?' (11.05, 11) upright, on the Tactics and Strategy name at 320x568 (11), and sideways on the lesson count's arrow (11) and the summary table's grade glyphs (10.5); TC-LY27e red at the three sizes (Tactics and Strategy not among the boards on the rule). 820x1180 stays GREEN on the tree before: Home's tagline is 14 on every real window, so TC-LY27i checks that the row is found and whole, and cannot see this change. The fix (trial b3a2cf1406e8, same gate file): 106/0, 95/0, 93/0 and 8/0
// CT_G422_GEOS=kunal761,se and CT_G422_STATES=<id,...> run a subset (a subset is never the whole gate).
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3', so Review and a game against the computer are drawn with the pooled Stockfish path behind them. The words the app shows where no engine starts are not drawn, so their size is not read here. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
const L=require('../lib');const fs=require('fs'),path=require('path');
const MODS={home:require('../drive/home'),lesson:require('../drive/lesson'),play:require('../drive/play'),puzzles:require('../drive/puzzles'),review:require('../drive/review'),menu:require('../drive/menu')};
const st=(m,s)=>(b)=>MODS[m].states[s](b);
// ── TWO SCREENS AT A TIME [batch 18 QA51, #557] ── this gate read 650 s when it last ran, the slowest of the suite's next twenty: one browser a screen and size, one after
// another, nearly all of it fixed settles with the machine idle, and the Opera Game analysed again for every Review screen. Each screen goes on gates/drive/stage.js now, two
// wide, in the order they always ran in, through the same steps and settles, and the game is analysed once and shared (drive/review.js shareAnalysis: nothing here is about the
// analysis). The lines that read a size's screens together (TC-LY27e, TC-LY27i) wait for all of that size's and name them in their old order. No L.say line and no wait is
// changed. CT_STAGE_SERIAL=1 drives one screen at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});MODS.review.shareAnalysis();
/* the main screens, each a fresh launch; `board` names a kind of board the screen draws (TC-LY27e) */
const SCREENS=[
  {id:'home',fn:st('home','home')},
  {id:'home-bottom',fn:st('home','home-bottom')},
  {id:'home-look',fn:st('home','home-look'),board:'look'},
  {id:'discover',fn:st('home','discover')},
  {id:'menu',fn:st('menu','menu-puzzles')},
  {id:'tactics',fn:st('home','discover-tactics'),board:'tactics'},
  {id:'strategy',fn:async(b)=>{await MODS.home.states['discover-tactics'](b);await b.tapText(/^Strategy$/,{wait:600});},board:'strategy'},
  {id:'openings-list',fn:st('lesson','openings-list')},
  {id:'lesson-demo-end',fn:st('lesson','demo-end'),board:'lesson'},
  {id:'lesson-practice',fn:st('lesson','practice-m0'),board:'lesson'},
  {id:'play-setup',fn:st('play','setup')},
  {id:'play-setup-bots',fn:st('play','setup-bots')},
  {id:'play-setup-bot-picked',fn:async(b)=>{await MODS.play.states['setup-bots'](b);await MODS.play.tapBtn(b,/^Pip\n/,400);}},   /* a bot picked and the opponent screen left open: the picked tile's blurb is on the screen */
  {id:'play-cpu-4ply',fn:st('play','cpu-4ply'),board:'play'},
  {id:'play-setup-over-a-game',fn:async(b)=>{await MODS.play.states['cpu-4ply'](b);await b.tapCt('play-menu',650);}},   /* the Game-setup sheet over a live game: its reset warning row is on the screen */
  {id:'play-pp-mate',fn:st('play','pp-mate'),board:'play'},
  {id:'puzzles-roadmap',fn:st('puzzles','roadmap')},
  {id:'puzzles-train',fn:st('puzzles','train'),board:'puzzle'},
  {id:'puzzles-solved',fn:st('puzzles','train-solved'),board:'puzzle'},
  {id:'review-list',fn:st('review','list-stored')},
  {id:'review-summary',fn:st('review','summary')},
  {id:'review-ply31',fn:st('review','moves-ply31'),board:'review'},
  {id:'review-why-open',fn:st('review','why-open'),board:'review',upright:true},   /* upright only: sideways the driver's 'Next key moment' button is not on the screen (its click times out at 30 s), measured on trial 6a60543dd002; Review sideways is read by review-ply31 and review-more-sheet */
  {id:'review-more-sheet',fn:st('review','more-sheet'),board:'review'},
];
const READ=()=>{
  const grids=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>=60);
  const widest=grids.slice().sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0]||null;
  const vis=e=>{for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<0.05)return false;}return true;};
  const ctOf=e=>{const c=e.closest('[data-ct]');return c?c.getAttribute('data-ct'):'';};
  const rule=sq=>Math.max(9,Math.round(sq*0.26));
  const r1=v=>Math.round(v*100)/100;
  const out={seen:0,pseudo:0,small:[],letters:[],boards:grids.map(g=>r1(g.getBoundingClientRect().width))};
  for(const el of document.querySelectorAll('body *')){
    const tag=el.tagName.toLowerCase();if(tag==='script'||tag==='style'||tag==='noscript')continue;
    const inSvg=!!el.closest('svg');let txt='';
    if(inSvg){if(tag!=='text'&&tag!=='tspan')continue;txt=(el.textContent||'').trim();}
    else txt=[...el.childNodes].filter(c=>c.nodeType===3).map(c=>c.textContent).join('').trim();
    const r=el.getBoundingClientRect();const placed=r.width>0&&r.height>0&&r.right>0&&r.left<innerWidth;
    if(!inSvg&&placed)for(const ps of ['::before','::after']){const cs=getComputedStyle(el,ps);const c=cs.content;if(!c||c==='none'||c==='normal'||c==='""'||cs.display==='none')continue;if(!vis(el))continue;
      out.seen++;out.pseudo++;const f=__ctDrawn.px(el,ps);if(f<11.95)out.small.push({txt:ps+' '+c.slice(0,24),f:r1(f),ct:ctOf(el)});}
    if(!txt||!placed||!vis(el))continue;
    out.seen++;const cs=getComputedStyle(el);const f=__ctDrawn.px(el);
    const g=grids.find(gr=>gr.contains(el));
    if(g&&/^[a-h1-8]$/.test(txt)&&cs.position==='absolute'){const sq=g.getBoundingClientRect().width/8;out.letters.push({txt,f:r1(f),sq:r1(sq),want:rule(sq),ct:ctOf(g)||ctOf(el)});continue;}
    if(inSvg&&el.closest('[data-arrow-n]')&&widest){const sq=widest.getBoundingClientRect().width/8;out.letters.push({txt:'arrow '+txt,f:r1(f),sq:r1(sq),want:rule(sq),ct:'arrow'});continue;}
    if(f<11.95)out.small.push({txt:txt.slice(0,30),f:r1(f),ct:ctOf(el)});
  }
  /* TC-LY27d: the rows this change raised, found by WHAT THEY SAY (never by a hook this change added) */
  const own=re=>[...document.querySelectorAll('body *')].filter(e=>vis(e)&&re.test([...e.childNodes].filter(c=>c.nodeType===3).map(c=>c.textContent).join('').trim()));
  const R=e=>{const q=e.getBoundingClientRect();return {t:r1(q.top),b:r1(q.bottom),l:r1(q.left),r:r1(q.right),w:r1(q.width),h:r1(q.height)};};
  const lh=e=>{const cs=getComputedStyle(e);const v=parseFloat(cs.lineHeight);return isNaN(v)?parseFloat(cs.fontSize)*1.25:v;};
  const rows=[];
  for(const e of own(/^Your personal chess coach$/i)){const q=R(e);rows.push({row:'home tagline',ok:q.h<=lh(e)*1.5+0.5&&e.scrollWidth<=e.clientWidth+1&&q.r<=innerWidth+0.5,q,sw:e.scrollWidth,cw:e.clientWidth});}
  for(const e of own(/^(Tap again to discard your game|Changing any of these)/)){rows.push({row:'setup reset warning',ok:e.scrollHeight<=e.clientHeight+1&&e.scrollWidth<=e.clientWidth+1,q:R(e),sh:e.scrollHeight,ch:e.clientHeight});}
  for(const e of own(/^MOVES$/)){const p=e.parentElement;const kids=[...p.children].filter(vis).map(R);const tops=new Set(kids.map(k=>Math.round(k.t)));rows.push({row:"'MOVES' and its row",ok:e.getBoundingClientRect().height<=lh(e)*1.5+0.5&&e.scrollWidth<=e.clientWidth+1&&kids.every(k=>Math.abs(k.t+k.h/2-(kids[0].t+kids[0].h/2))<=3),q:R(e),rowBox:R(p),n:kids.length,tops:[...tops]});}
  for(const e of own(/^Lesson \d+ of \d+$/)){const q=R(e);rows.push({row:'lesson count',ok:q.h<=lh(e)*1.5+0.5&&q.r<=innerWidth+0.5,q});}
  for(const e of [...document.querySelectorAll('button span')].filter(s=>vis(s)&&/Elo/.test((s.previousElementSibling||{}).textContent||'')&&s.textContent.trim().length>8)){rows.push({row:'bot blurb',ok:e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().right<=e.closest('button').getBoundingClientRect().right+0.5,q:R(e)});}
  const bd=widest?R(widest):null;
  return {out,rows,board:bd,vw:innerWidth,vh:innerHeight};
};
L.run(async()=>{
  const GEOS=(process.env.CT_G422_GEOS||'kunal761,se,w761h375,w820h1180').split(',').map(s=>s.trim()).filter(Boolean);
  const ONLY=(process.env.CT_G422_STATES||'').split(',').map(s=>s.trim()).filter(Boolean);
  if(process.env.CT_G422_GEOS||ONLY.length)L.note('!! CT_G422_GEOS / CT_G422_STATES set - a SUBSET, NOT the whole gate');
  const TAG={kunal761:'375x761',se:'320x568',w761h375:'761x375',w820h1180:'820x1180'};
  const HOME_ONLY={w820h1180:1};   /* the smallest named geometry whose Home draws the tagline (the full-size 660 column; at 720x900 and 1280x800 Home is the compact column without it, measured on trial b3a2cf1406e8): Home only, for TC-LY27d and TC-LY27i */
  await L.serve();const together=[];   // two first launches at once would each start the bundle's server
  for(const geo of GEOS){const kinds=new Set();const rowsSeen={};const mine=[];
    for(const S of SCREENS){if(ONLY.length&&!ONLY.includes(S.id))continue;if(HOME_ONLY[geo]&&S.id!=='home')continue;const tag=(TAG[geo]||geo)+' '+S.id;
      if(S.upright&&L.GEOS[geo]&&L.GEOS[geo].w>L.GEOS[geo].h){L.note(tag+' NOT RUN sideways: the driver reaches this state upright only');continue;}
      mine.push(ST.play(tag,async()=>{
      const b=await L.launch(L.geoOpts({geo,name:'g422-'+geo+'-'+S.id,store:{ct_pool:'3'}}));let ok=true;
      try{await b.open();await S.fn(b);await b.settle(900);}catch(e){ok=false;L.note(tag+' could not reach the screen: '+String(e&&e.message||e).split('\n')[0]);}
      let m=null;try{m=await b.page.evaluate(READ);}catch(e){L.note(tag+' read failed: '+String(e).slice(0,160));}
      const o=m&&m.out;
      L.say(ok&&!!o&&o.seen>=5&&(!S.board||o.letters.length>=8),'TC-LY27a '+tag+' PRECONDITION the screen was reached and read ('+(o&&o.seen)+' text items, '+(o&&o.pseudo)+' drawn by CSS content, '+(o&&o.letters.length)+' board letters; boards '+(o&&o.boards.join('/'))+')',o&&{seen:o.seen,letters:o.letters.length,boards:o.boards});
      if(!o){await b.close();return;}
      L.say(o.small.length===0,'TC-LY27b '+tag+' no text under 12 outside the board letters: '+(o.small.length?o.small.length+' - '+o.small.slice(0,8).map(x=>'"'+x.txt+'" '+x.f+'px'+(x.ct?' ['+x.ct+']':'')).join(', '):'none'),o.small.slice(0,20));
      if(o.letters.length){const bad=o.letters.filter(x=>Math.abs(x.f-x.want)>0.05);const sqs=[...new Set(o.letters.map(x=>x.sq+'->'+x.want))];
        L.say(bad.length===0,'TC-LY27c '+tag+' every board letter and number is max(9, round(square x 0.26)) of its board ('+o.letters.length+' read; square->rule '+sqs.join(', ')+'): '+(bad.length?bad.length+' off - '+bad.slice(0,6).map(x=>x.txt+' '+x.f+'px want '+x.want+(x.ct?' ['+x.ct+']':'')).join(', '):'none off'),bad.slice(0,12));
        if(S.board&&!bad.length)kinds.add(S.board);}
      else if(S.board)L.say(false,'TC-LY27c '+tag+' every board letter is on the rule: NO board letter was read on a board screen, so nothing could be checked');
      for(const r of m.rows){rowsSeen[r.row]=(rowsSeen[r.row]||0)+1;L.say(r.ok,'TC-LY27d '+tag+' the raised row "'+r.row+'" neither clips nor wraps ('+JSON.stringify(r.q)+(r.sh!=null?' scroll '+r.sh+' of '+r.ch:'')+(r.tops?' row tops '+r.tops.join('/'):'')+')',r);}
      if(S.board&&m.board)L.note(tag+' BOARD '+m.board.w+' wide at '+m.board.l+','+m.board.t);
      if(geo==='kunal761'&&['play','review','puzzle'].includes(S.board))L.say(!!m.board&&Math.abs(m.board.w-375)<=0.6,'TC-LY27g '+tag+' the board is the screen\'s width as on the tree before ('+(m.board&&m.board.w)+' of 375)',m.board);
      L.say(b.errs.length===0,'TC-LY27h '+tag+' zero app errors',b.errs.slice(0,3));
      await b.close();}));}
    /* this size's own lines, read when every screen of it has ended; the kinds of board in the order of SCREENS, as they stood when one screen followed the other. (A loop of one round: the lines in it are as they were, `continue` and all.) */
    together.push(Promise.all(mine).then(()=>{const inOrder=SCREENS.map(S=>S.board).filter((k,i,a)=>kinds.has(k)&&a.indexOf(k)===i);kinds.clear();inOrder.forEach(k=>kinds.add(k));for(const one of [geo]){
    if(HOME_ONLY[geo]){if(!ONLY.length||ONLY.includes('home'))L.say((rowsSeen['home tagline']||0)>=1,'TC-LY27i '+(TAG[geo]||geo)+' DENOMINATOR the home tagline was found on Home and checked ('+(rowsSeen['home tagline']||0)+' found)',rowsSeen);continue;}
    if(!ONLY.length){
      L.say(kinds.size>=4&&kinds.has('tactics')&&kinds.has('strategy'),'TC-LY27e '+(TAG[geo]||geo)+' DENOMINATOR board letters on the rule were read on '+kinds.size+' kinds of board ('+[...kinds].join(', ')+'), Tactics and Strategy among them',[...kinds]);
      L.note((TAG[geo]||geo)+' raised rows found: '+(Object.keys(rowsSeen).length?Object.entries(rowsSeen).map(([k,v])=>k+' x'+v).join(', '):'none'));}
    }}));
  }
  await Promise.all(together);await ST.all();
  /* TC-LY27f: the two boards no player can reach headless, by their source */
  const src=fs.readFileSync(path.join(L.ROOT,'chess.jsx'),'utf8');
  const fnSrc=(name)=>{const a=src.indexOf('function '+name+'(');if(a<0)return '';const z=src.indexOf('\nfunction ',a+10);return src.slice(a,z<0?a+20000:z);};
  const nt=fnSrc('NotationTrainer');
  const ntLabs=(nt.match(/<span style=\{\{position:'absolute',(?:top:1,left:2|bottom:0,right:2),fontSize:([^,]+),/g)||[]).map(x=>x.replace(/.*fontSize:([^,]+),$/,'$1'));
  L.say(/useBoardLab\(/.test(nt)&&ntLabs.length===2&&ntLabs.every(v=>/^[A-Za-z_]\w*$/.test(v)&&new RegExp('const\\s+'+v+'\\s*=\\s*useBoardLab\\(').test(nt)),'TC-LY27f (source) the notation trainer\'s board letters use useBoardLab ('+ntLabs.length+' label sizes: '+ntLabs.join(', ')+')',ntLabs);
  const rule=/const boardLab=\(sq\)=>Math\.max\(9,Math\.round\(\(\+sq\|\|0\)\*0\.26\)\);/.test(src);
  const scan=src.indexOf('data-ct="scan-check"');const scanLab=/sq=bpx\/8,lab=boardLab\(sq\);/.test(src);
  const strays=(src.match(/Math\.max\((?:8|9),Math\.round\([^)]*\*0\.26\)\)/g)||[]).length;
  L.say(rule&&scan>0&&scanLab&&strays===0,'TC-LY27f (source) the one rule is boardLab = max(9, round(square x 0.26)), the scan-check board draws through it, and no board keeps a rule of its own ('+strays+' other max(8|9, round(x0.26)))',{rule,scanLab,strays});
});
