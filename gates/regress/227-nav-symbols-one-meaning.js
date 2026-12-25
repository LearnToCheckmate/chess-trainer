'use strict';
// gates/regress/227-nav-symbols-one-meaning.js - ONE SET OF NAVIGATION SYMBOLS, EACH MEANING ONE THING ON EVERY SCREEN. US-R235 / TC-R376..380, TC-R411.
//
// WHY [#553, jobs/one-set-of-navigation-symbols-means-one-thing-everywhere-in-the-app-2026-11-23; card 70, his picks of Mon 23 Nov 2026, and
// docs/run-answers orchestrator-B14-BUTTONS-NOW-2026-11-24, his words at about 7:35am EST Tue 24 Nov]: "the same triangle means 'next
// puzzle' on one screen and 'next move' on another", which he said must not happen. The standard:
//   switching items (puzzles, drill cards, lessons, motifs, ideas) = a HOLLOW triangle with a bar at its outer end
//   stepping moves (a game, Review, a card's line, a lesson)        = a SOLID triangle (first / last move: the solid triangle with a bar)
//   playing a line                                                  = a solid triangle inside a circle, the ONLY blue symbol
//   reset and retry                                                 = the curled arrow, not blue
// WHAT IT READS: the bundle under test (CT_APP), at kunal761 and 320x568 (se), and the desktop 1280x800 where the Play moves panel shows,
// every state AFTER INTERACTION. In each state it reads EVERY visible button on screen (not a list of expected rows), so a symbol that turns
// up on a button nobody listed is still seen. Each button's MEANING comes from what it is called (aria-label, else title, else its words),
// never from a data-ct or data-icon this build added (CLAUDE.md, #432); each button's SYMBOL comes from what it PAINTS (the svg shapes'
// computed fill and stroke, and any triangle glyph in its text).
// WHAT IT ASSERTS per state (TC-R376..380):
//   376 PRECONDITION the state is reached and each meaning the state is listed with has at least one button on screen (never a pass on none)
//   377 every MOVE button paints a solid white triangle (no hollow one, no chevron line, no blue, no triangle glyph)
//   378 every ITEM button paints a hollow triangle and a bar (no solid triangle, no blue)
//   379 every PLAY button paints a circle with a blue filled triangle (or the blue pause; at a line's end the curled arrow, replay, not blue),
//       and every RESET button the curled arrow, not blue
//   380 THE REVERSE, over every visible button: a hollow triangle only on an ITEM button, a solid triangle only on a MOVE or PLAY button, blue
//       only on a PLAY button, and no text triangle glyph (▶ ◀ ⏮ ⏭ ⏸ ▸ ◂) on any button except the NAMED start buttons below
// THE WORDED START BUTTONS ARE NO LONGER EXCLUDED [#553; run-answers orchestrator-B14-Q14-2026-11-24, his pick A on card 87]: Start game,
// Continue, Got it, play, Play this position (and its vs Computer form), Start training / Train next puzzle, the review's why chip and the
// gallery's Play lost their decorative play sign and kept their words, so the play sign means only playing a line. TC-R380 now refuses a
// text triangle on EVERY button, and TC-R411 reaches each of those buttons by its WORDS and asserts it carries no play sign, text or drawn.
// Still excluded: the Review's best-move chip row (card 76 is back on the Desk: build nothing there).
// CT_G227_ONLY=<comma list of state keys> runs only those states (a subset is never the whole gate).
// CONTROL-RECORD: e81ee051 2026-11-24 total=129 red=54 scope=trial:3cbe014dc60e how=THE SUBJECT REMOVED: the branch's start (e81ee051, built as base) - batch 13's white chevron for moves and blue triangle for items, the Review's text transport and the lesson's text play: TC-R377 17 red, TC-R378 12, TC-R379 6, TC-R380 19; the fix (trial 06dcd1d30f27) 129 pass 0 fail
// CONTROL-RECORD: 57bbcc78 2026-12-03 total=164 red=1 scope=trial:77c91faf608a how=#554 B2 q19 C, the why chip's onClick made a no-op (f4cfdbf8's chess.jsx, trial #990), so the grade sheet never opens - TC-R411 review-why red at 375x761 with drive/review.js why-open throwing 'no Brilliant/Great move with a why button in 14 key moments'; with the why-open re-key (57bbcc78) 164/0 on 47c224e35e5c
// CONTROL-RECORD: 9c455fe9 2026-12-10 total=13 red=4 scope=env:CT_G227_ONLY=play-moves-on,trial:a1e26b034a20 how=#555 B2 job 78 (his A on question 138), THE TREE BEFORE (0db9e4e3's chess.jsx: Moves tinted with the accent when on, Flip as two curved arrows): TC-R380c (Moves paints rgb(143, 196, 236)) and TC-R380d (Flip CURVED) red at 375x761 and 320x568; over all five Play states 44/7 before the accent probe moved into the button's place (TC-R380d red seven times). The head 51/0 over the five Play states (trial b2a84c1bb728)
// CONTROL-RECORD: f4f3afbc 2026-12-11 total=11 red=1 scope=env:CT_G227_ONLY=review-desk,review-desk-sheet,trial:c3800faa8225 how=#555 B2x, the ... sheet's Auto-play drawn with the move symbol (StepArrow, a solid white triangle) in place of PlayCircle - TC-R379 red on review-desk-sheet at 1280x800 (Auto-play paints the solid triangle), the only red; the #555 bundle c8766586b794 11/0 there and 197/0 for the whole gate
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: SOME launches in this file pass ct_pool and the others take the app's own default, so where an engine runs it is the POOLED Stockfish path (or this machine's default) and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Whether each assertion depends on that branch was not judged per launch (gates/audit/engine-branch-stated.sh asks for this line on any gate naming ct_pool).
const L=require('../lib');
const P=require('../drive/play'),Z=require('../drive/puzzles'),D=require('../drive/lesson'),R=require('../drive/review');
// ONE ANALYSIS OF THE REFERENCE GAME [#555 B2, jobs/the-slowest-gates-are-made-faster-with-every-check-kept-2026-11-18]: review-why,
// review-moves, review-sheet and review-desk each import and analyse the Opera Game in their own launch; this gate reads the buttons' symbols,
// not the analysis, so it takes drive/review's shared analysis (the app's own cache path, the one a player takes on reopening a game).
// Every state and every assertion is unchanged.
R.shareAnalysis();
// ── TWO STATES AT A TIME [batch 18 QA51, #557] ── this gate read 401 s when it last ran: some fifty browsers, one a state and size, one after another, nearly all of it fixed settles
// with the machine idle. Each goes on gates/drive/stage.js now, two wide, in the order they always ran in, through the same steps and settles. No line reads two states together. No
// L.say line and no wait is changed. CT_STAGE_SERIAL=1 drives one state at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});
const FENS=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1','4k3/8/8/8/8/8/3Q4/4K3 w - - 0 1'];const UCIS=['b2b7','c2c7','d2d7'];
const DSTORE={ct_mymistakes:FENS.map((f,i)=>({fen:f,uci:UCIS[i],label:'Blunder',played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the pawn',hint:'look up the file',wc:{g:'Blunder',drop:25}})),ct_pool:'3'};
const drill=async(b)=>{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(900);};
const strategy=async(b)=>{await D.states.tactics(b);await b.tapText(/^Strategy$/,{wait:700});};
const answered=async(b)=>{await D.states.tactics(b);await b.tapText(/^(Show answer)$/,{wait:900});};
const playing=async(b)=>{await D.states['demo-m4'](b);await b.page.locator('button[aria-label="Play or pause"]').click();await b.settle(400);};
// #557 RV56: the Review's moves screen as a tap on White's Brilliant count opens it (the count found by its row's words and its own number, never by a hook)
const gradeWalk=async(b)=>{await R.ensureReview(b,'opera');await b.settle(400);const q=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="rev-summary"] button')].find(x=>/^\d+$/.test((x.innerText||'').trim())&&/^Brilliant/.test((x.parentElement.innerText||'').trim()));if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};});if(!q)throw new Error('no Brilliant count on the summary');await b.page.mouse.click(q.x,q.y);await b.settle(700);};
const sheet=async(b)=>{await R.states['moves-ply10'](b);const has=await b.page.evaluate(()=>!!document.querySelector('[data-ct="rev-more"]'));if(has){await b.tapCt('rev-more',500);await b.settle(500);}};
const MEAN={
  move:/^(Back|Forward|Previous move|Next move|Back a move|Forward a move|Step back|Step forward|First move|Last move|Previous move of the line|Next move of the line)$/,
  item:/^(Previous|Next) (puzzle|card|idea|motif)$|^(Previous|Next) lesson\b|^Next lesson:|^Next (Brilliant|Great|Best|Excellent|Good|Book|Inaccuracy|Miss|Mistake|Blunder)$/,   // #557 RV56: the arrow beside 'Brilliant 1 of 3', the next move of one grade
  play:/^(Auto-play|Pause|Play or pause|Play the line|Play this line)$/,
  reset:/^(Reset|Try again|Replay from start|Back to the card's position|Back to the position after your move)$/,
};
// #553 card 90: helpers for the NAMED routes below - scroll the first button whose words match into view; the lesson's More sheet in practice;
// its 'Watch it explained' box opened (a div with a disclosure caret, tapped by its words: the DEEPEST div whose words start so, since
// the closed box's outer div holds only that header and reads the same words, and a click on it toggles nothing)
const toWords=async(b,re)=>{await b.page.evaluate((src)=>{const r=new RegExp(src.s,src.f);const e=[...document.querySelectorAll('button,a')].find(x=>r.test((x.innerText||'').replace(/\s+/g,' ').trim()));if(e)e.scrollIntoView({block:'center'});},{s:re.source,f:re.flags});await b.settle(400);};
const demoSheet=async(b)=>{await D.states['demo-m0'](b);await b.page.locator('button[aria-label="More for this lesson"]').click();await b.settle(600);};
const lessonSheet=async(b)=>{await D.states['practice-correct'](b);await b.page.locator('button[aria-label="More for this lesson"]').click();await b.settle(600);};
const openVideo=async(b)=>{await b.page.evaluate(()=>{const e=[...document.querySelectorAll('div')].filter(x=>/^📺 Watch it explained/.test((x.innerText||'').trim())).pop();if(e){e.scrollIntoView({block:'center'});e.click();}});await b.settle(600);};
// TC-R411: the worded buttons of his pick A, each reached by its words (never a data-ct this build added), at 375x761
const NAMED=[
  ['play-setup',b=>P.states['setup'](b),/^Start game$/],
  ['puzzle-roadmap',b=>Z.states['roadmap'](b),/^(Start training|Solve the next puzzle)$/],
  ['puzzle-rankup',b=>Z.states['rankup'](b),/^(Start Apprentice puzzles|Stay in Novice)$/],   /* RE-KEYED batch 18 PZ12: Continue became these two */
  ['lesson-intro',b=>D.states['intro'](b),/^Watch the moves$/ /* HM21: it read Got it, play */],
  ['lesson-more',async b=>{await D.states['practice-correct'](b);await b.page.locator('button[aria-label="More for this lesson"]').click();await b.settle(600);await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/^Play this position/.test((x.innerText||'').trim()));if(e)e.scrollIntoView({block:'center'});});},/^Play this position vs Computer$/],   // the sheet scrolls; the button is found by its words
  ['review-why',b=>R.states['why-open'](b),/^Play it out$/],   /* RE-KEYED RV64 (batch 18): the why pill of the grade sheet is the button Play it out of the white bubble */
  /* #553 card 90 (his pick A, run-answers orchestrator-B14-DESK-ANSWERS-Q17-Q18-Q19-Q20-Q23-2026-11-24 (a)): the last worded buttons lose the
     sign too. Each is reached by its words and scrolled into view by them (the sheets scroll), never by a data-ct this build added. */
  ['play-resume',async b=>{await P.states['pp-m0'](b);await b.move('f2','f3');await b.move('e7','e5');await b.move('g2','g4');await b.tapCt('play-home').catch(()=>{});await b.settle(400);await b.tile('Play');await b.settle(800);await toWords(b,/^Resume your game in progress/);},/^Resume your game in progress/],
  ['lesson-demo-again',async b=>{await lessonSheet(b);await toWords(b,/^Watch the demo again$/);},/^Watch the demo again$/],
  ['lesson-video',async b=>{await demoSheet(b);await openVideo(b);await toWords(b,/^Watch in app$/);},/^Watch in app$/],   // the video box is in the DEMO phase's More sheet (measured: 0 in practice's, 6 in demo's)
  ['gallery',async b=>{await b.home();await b.settle(500);await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="home-preview"]');if(e)e.scrollIntoView({block:'center'});});await b.settle(300);await b.tapCt('home-preview',900);},/^First: Record upright \(\d+ card/],
  /* RE-KEYED [#556 landing, batch 17 QA44]: the gallery's one worded Play button became two, Record upright and Record sideways (his words of
     15 Dec, run-answers-2 v20), and QA44 first drew them with a text play sign, which his pick A of 23 Nov keeps for playing a line only - suite A
     (556-all.log) found it here. Both are reached by their words, each in its own row; READ keeps a button's first 40 characters (text.slice(0,40)), so each pattern is a prefix that fits in 40. */
  ['gallery-sw',async b=>{await b.home();await b.settle(500);await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="home-preview"]');if(e)e.scrollIntoView({block:'center'});});await b.settle(300);await b.tapCt('home-preview',900);},/^Then turn the phone sideways: Record/],
];
// key -> [enter, meanings the state must show, geometries (default kunal761 and se), extra store]
const STATES=[
  ['play-live',b=>P.states['cpu-4ply'](b),['move']],
  ['play-over',b=>P.states['cpu-resigned'](b),['move']],
  ['passplay',b=>P.states['pp-1'](b),['move']],
  ['play-desk',b=>P.states['cpu-4ply'](b),['move'],['desk']],
  /* #555 B2 job 78 (jobs/play-button-row-uses-card-70s-icon-set-2026-12-04, his A on question 138): Play with its Moves toggle ON - the state
     his 7:51am screenshot showed (the Moves button tinted, the Flip arrows curled like Reset). TC-R380c and TC-R380d read it. */
  ['play-moves-on',async b=>{await P.states['cpu-4ply'](b);const on=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-moves"]');return e&&e.getAttribute('aria-pressed');});if(on!=='true'){await b.tapCt('play-moves',500);}},['move']],
  ['puzzle',b=>Z.states['train-step1'](b),['move','item','reset']],   /* #554 item 117 (his Q27): the puzzle row's ends step the puzzle's moves (Previous move, Next move), the count row's triangles switch puzzles */
  ['puzzle-solved',b=>Z.states['train-solved'](b),['move','item','reset']],
  ['drill',drill,['item','reset'],null,DSTORE],
  ['tactics-answered',answered,['item']],
  ['strategy',strategy,['item']],
  ['lesson-demo',b=>D.states['demo-m4'](b),['move','play']],
  ['lesson-playing',playing,['move','play']],
  ['lesson-end',b=>D.states['demo-end'](b),['move']],
  ['lesson-complete',b=>D.states['practice-complete-closed'](b)/* #555 AUD-L12: the finish card closed */,['move','item']],   /* RE-KEYED #557 B5, LS22: once practice is over the row has Back a move and Forward a move too */
  ['review-moves',b=>R.states['moves-ply10'](b),['move']],
  ['review-grade-walk',gradeWalk,['move','item']],   /* #557 RV56: 'Brilliant 1 of 3' beside the move, its arrow the switch-item symbol, the row's own arrows the move symbol */
  ['review-sheet',sheet,['move','play'],['kunal761']],
  /* #555 B2x: SINCE 41bf1d52 (his q30 A) a sideways Game review's row is First, Previous move, Next move, Last, and Auto-play lives in the ... sheet's
     First/Play/Last row, as upright - the 1280x800 desk is that sideways row, so 'play' is read where it now is, in the sheet (review-desk-sheet),
     and the row itself keeps its move arrows (review-desk). On main's 6fb0fcd83928 the row still carried Auto-play. */
  ['review-desk',b=>R.states['moves-ply10'](b),['move'],['desk']],
  ['review-desk-sheet',sheet,['move','play'],['desk']],
];
const GEO={kunal761:'kunal761',se:'se',desk:{w:1280,h:800,safe:''}};
const ONLY=(process.env.CT_G227_ONLY||'').split(',').filter(Boolean);
const READ=(MS)=>{const vw=innerWidth,vh=innerHeight;const M={};for(const k in MS)M[k]=new RegExp(MS[k]);
  const nm=e=>{const a=(e.getAttribute('aria-label')||'').trim();if(a)return a;const t=(e.getAttribute('title')||'').trim();if(t)return t;return (e.innerText||'').replace(/\s+/g,' ').trim();};
  const vis=e=>{const r=e.getBoundingClientRect();if(!(r.width>1&&r.height>1))return false;if(r.bottom<=0||r.top>=vh||r.right<=0||r.left>=vw)return false;const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none'||+s.opacity===0)return false;return true;};
  const BLUE=/^rgb\(91, 155, 213\)$/;const none=f=>!f||f==='none'||/rgba\(0, 0, 0, 0\)/.test(f);
  const out=[];
  for(const e of document.querySelectorAll('button')){if(!vis(e))continue;
    const n=nm(e),text=(e.innerText||'').replace(/\s+/g,' ').trim();const sh=[];
    for(const g of e.querySelectorAll('svg polygon,svg polyline,svg path,svg circle,svg rect,svg line')){const cs=getComputedStyle(g);sh.push({tag:g.tagName.toLowerCase(),fill:cs.fill,stroke:cs.stroke,pts:(g.points&&g.points.numberOfItems)||0});}
    const poly=sh.filter(x=>x.tag==='polygon'&&x.pts===3);   // a TRIANGLE: three points (the Review's star is a filled ten-point polygon and is not one)
    const sym={
      hollow:poly.some(x=>none(x.fill)&&!none(x.stroke)),
      solid:poly.some(x=>!none(x.fill)),
      bar:sh.some(x=>x.tag==='rect'&&!none(x.fill)),
      circle:sh.some(x=>x.tag==='circle'),
      blue:sh.some(x=>BLUE.test(x.fill)||BLUE.test(x.stroke)),
      bluePoly:poly.some(x=>BLUE.test(x.fill)),
      chevron:sh.some(x=>x.tag==='polyline'),
      glyph:/[▶◀⏮⏭⏸▸◂⏪⏩]/.test(text),
      curl:sh.some(x=>x.tag==='path')&&!sh.some(x=>x.tag==='polygon')||/[↺↻]/.test(text),
      arc:[...e.querySelectorAll('svg path')].some(p=>/[aA]\s*-?[\d.]/.test(p.getAttribute('d')||'')),   // #555 job 78: a curved stroke, the curled arrow's shape
      accent:(()=>{const c=getComputedStyle(e).color;const ac=(()=>{const t=document.createElement('span');t.style.color='var(--ac2)';(e.parentElement||document.body).appendChild(t);   /* in the button's own place: the skin's --ac2 is set on the app's root, not on body */const v=getComputedStyle(t).color;t.remove();return v;})();
        return c===ac||sh.some(x=>x.fill===ac||x.stroke===ac);})(),
      pressed:e.getAttribute('aria-pressed')==='true',
      here:e.getAttribute('data-ct')==='side-move',   /* a move in the list of moves beside the board (a wide screen): the one that is on the board is marked and Black's are written in the second blue, the list's own look, as in Review */
    };
    let mean=Object.keys(M).filter(k=>M[k].test(n));
    // 'Back' alone is also a screen's corner back (Tactics, Review); it is the MOVE 'Back' only beside its partner 'Forward' in one row
    // (and the reverse) - read from the row it sits in, never from the symbol it paints, which is the thing under test.
    if(n==='Back'||n==='Forward'){const want=n==='Back'?'Forward':'Back';const sib=e.parentElement&&[...e.parentElement.querySelectorAll('button')].some(x=>x!==e&&nm(x)===want);if(!sib)mean=[];}
    out.push({n,text:text.slice(0,40),mean,sym,shapes:sh.map(x=>x.tag+':'+x.fill+'/'+x.stroke).join(' ')});}
  return out;};
const MS={};for(const k in MEAN)MS[k]=MEAN[k].source;
L.run(async()=>{
  await L.serve();   // two first launches at once would each start the bundle's server
  for(const [key,enter,must,geos,xstore] of STATES){
    if(ONLY.length&&!ONLY.includes(key))continue;
    for(const g of (geos||['kunal761','se']))ST.play(key+' '+g,async()=>{
      const geo=GEO[g];const GE=typeof geo==='string'?L.GEOS[geo]:geo;const tag=GE.w+'x'+GE.h+' '+key;   /* #553 B2 (r19 audit A4a/A4b): the tag from the entry's size, never from its name */
      const b=await L.launch({geo:L.geoKey(geo),name:'g227-'+key+'-'+g,store:{...(xstore||{})}});await b.open();let ok=true,err='';
      try{await enter(b);await b.settle(700);}catch(e){ok=false;err=e.message;}
      const bs=await b.page.evaluate(READ,MS);
      const by=k=>bs.filter(x=>x.mean.includes(k));
      const miss=must.filter(k=>by(k).length===0);
      L.say(ok&&miss.length===0,'TC-R376 '+tag+' PRECONDITION the state is reached and shows '+must.join(', ')+' ('+(miss.length?'NONE for '+miss.join(', '):must.map(k=>k+' '+by(k).map(x=>x.n).join('|')).join('; '))+(err?'; '+err:'')+')',{err,names:bs.map(x=>x.n)});
      const moves=by('move'),items=by('item'),plays=by('play'),resets=by('reset');
      const badM=moves.filter(x=>!(x.sym.solid&&!x.sym.hollow&&!x.sym.chevron&&!x.sym.blue&&!x.sym.glyph));
      if(must.includes('move')||moves.length)L.say(moves.length>0&&badM.length===0,'TC-R377 '+tag+' every move button paints the solid white triangle ('+(badM.length?badM.map(x=>x.n+' paints '+(x.shapes||JSON.stringify(x.text))).join('; '):moves.length+' of '+moves.length)+')',badM);
      const badI=items.filter(x=>!(x.sym.hollow&&x.sym.bar&&!x.sym.solid&&!x.sym.blue&&!x.sym.glyph));
      if(must.includes('item')||items.length)L.say(items.length>0&&badI.length===0,'TC-R378 '+tag+' every switch-item button paints the hollow triangle with a bar ('+(badI.length?badI.map(x=>x.n+' paints '+(x.shapes||JSON.stringify(x.text))).join('; '):items.length+' of '+items.length)+')',badI);
      const badP=plays.filter(x=>!((x.sym.circle&&x.sym.blue&&!x.sym.glyph&&(x.sym.bluePoly||x.sym.bar))||(x.sym.curl&&!x.sym.circle&&!x.sym.blue&&!x.sym.glyph)));   // at a line's end Play shows the curled arrow (replay), not blue
      const badR=resets.filter(x=>!(x.sym.curl&&!x.sym.blue));
      if(must.includes('play')||plays.length||must.includes('reset')||resets.length)L.say((plays.length+resets.length)>0&&badP.length===0&&badR.length===0,'TC-R379 '+tag+' Play paints the blue circled triangle and Reset the curled arrow, not blue ('+((badP.length||badR.length)?[...badP.map(x=>x.n+' (play) paints '+(x.shapes||JSON.stringify(x.text))),...badR.map(x=>x.n+' (reset) paints '+(x.shapes||JSON.stringify(x.text)))].join('; '):plays.length+' play, '+resets.length+' reset')+')',{badP,badR});
      const wrong=[];
      for(const x of bs){
        const is=k=>x.mean.includes(k);
        if(x.sym.hollow&&!is('item'))wrong.push(x.n+': hollow triangle (the switch-item symbol)');
        if(x.sym.solid&&!x.sym.circle&&!is('move')&&!is('play'))wrong.push(x.n+': solid triangle (the move symbol)');
        if(x.sym.blue&&!is('play'))wrong.push(x.n+': blue (Play only)');
        if(x.sym.glyph)wrong.push(x.n+': text triangle '+JSON.stringify(x.text));   // #553: no named exclusions any more (his pick A)
      }
      /* #555 B2 job 78 (his A on question 138, card 70's set on Play's row): TC-R380c on Play no button but Play paints the accent (the blue
         his screenshot showed on Moves), and the Moves toggle is read ON in play-moves-on (the denominator); TC-R380d no Flip paints a curve,
         so the curled arrow is Reset's alone */
      if(/^play/.test(key)){const acc=bs.filter(x=>x.sym.accent&&!x.mean.includes('play')&&!x.sym.here);const mv=bs.find(x=>x.n==='Moves');
        L.say(ok&&!!mv&&acc.length===0&&(key!=='play-moves-on'||mv.sym.pressed),'TC-R380c '+tag+' no button on Play but Play paints the accent'+(key==='play-moves-on'?', with the Moves toggle ON ('+(mv&&mv.sym.pressed)+')':'')+' ('+(acc.length?acc.map(x=>x.n).join(', '):'0 of '+bs.length)+')',acc.map(x=>({n:x.n,shapes:x.shapes})));}
      {const fl=bs.filter(x=>/^Flip/.test(x.n));if(fl.length||/^play/.test(key)&&key!=='play-over'){const bad=fl.filter(x=>x.sym.arc);
        L.say(fl.length>0&&bad.length===0,'TC-R380d '+tag+' the Flip button paints straight arrows, no curve (the curled arrow is Reset\'s): '+(fl.length?fl.map(x=>x.n+(x.sym.arc?' CURVED':' straight')).join(', '):'NO Flip button'),bad.map(x=>x.shapes));}}
      L.say(ok&&bs.length>0&&wrong.length===0,'TC-R380 '+tag+' no button uses a navigation symbol for another meaning ('+(wrong.length?wrong.join('; '):'all '+bs.length+' buttons read')+')',wrong);
      L.say(b.errs.length===0,'TC-R376 '+tag+' zero app errors',b.errs.slice(0,3));
      await b.close();});}
  for(const [key,enter,re] of NAMED){
    if(ONLY.length&&!ONLY.includes(key))continue;
    ST.play('worded '+key,async()=>{
    const tag='375x761 '+key;const b=await L.launch({geo:'kunal761',name:'g227n-'+key});await b.open();let ok=true,err='';
    try{await enter(b);await b.settle(700);}catch(e){ok=false;err=e.message;}
    const bs=await b.page.evaluate(READ,MS);const hit=bs.filter(x=>re.test(x.text));
    const bad=hit.filter(x=>x.sym.glyph||x.sym.solid||x.sym.hollow||x.sym.circle||x.sym.bluePoly);
    L.say(ok&&hit.length>0&&bad.length===0,'TC-R411 '+tag+' the worded button '+re+' is on screen by its words and carries no play sign, text or drawn ('+(hit.length?hit.map(x=>JSON.stringify(x.text)+(x.shapes?' paints '+x.shapes:'')).join('; '):'NOT FOUND among '+bs.map(x=>JSON.stringify(x.text)).join(', ').slice(0,300))+(err?'; '+err:'')+')',{err,bad});
    L.say(b.errs.length===0,'TC-R411 '+tag+' zero app errors',b.errs.slice(0,3));
    await b.close();});}
  /* #553 card 90: the three coach links under 'Watch it explained' are LINKS, not buttons, so READ does not see them: each is found by its
     words and must carry no text triangle and draw no shape. A denominator first, in its own line. */
  if(!ONLY.length||ONLY.includes('lesson-video'))ST.play('coach links',async()=>{
    const b=await L.launch({geo:'kunal761',name:'g227n-coach-links'});await b.open();let ok=true,err='';
    try{await demoSheet(b);await openVideo(b);await toWords(b,/^(▶ )?Chess Vibes$/);}catch(e){ok=false;err=e.message;}
    const ls=await b.page.evaluate(()=>[...document.querySelectorAll('a')].map(a=>({t:(a.innerText||'').replace(/\s+/g,' ').trim(),svg:a.querySelectorAll('svg').length})).filter(x=>/(Remote Chess Academy|GothamChess|Chess Vibes)$/.test(x.t)));
    L.say(ok&&ls.length===3,'TC-R411 375x761 lesson-video DENOMINATOR the three coach links are on the page by their words ('+ls.length+': '+ls.map(x=>JSON.stringify(x.t)).join(', ')+(err?'; '+err:'')+')',{err});
    const badL=ls.filter(x=>/[▶◀⏮⏭⏸▸◂►]/.test(x.t)||x.svg>0);
    L.say(ls.length===3&&badL.length===0,'TC-R411 375x761 lesson-video every coach link carries no play sign, text or drawn ('+(badL.length?badL.map(x=>JSON.stringify(x.t)).join(', '):ls.length+' of '+ls.length)+')',badL);
    await b.close();});
  /* #553 card 90, MOVED TO THE REAL ROUTE [#553 B3, q28 pick A; amber flags/amber-553-coach-line-opens-the-plan]: this block read the Run
     button out of the BUNDLE, because nothing a player could tap opened the Mastery plan sheet (the Home coach card that held its only route
     was not rendered after #314). The slim coach line on Home now opens it, so the Run buttons are read on the SCREEN: Home on a fresh store,
     the coach line tapped by a player's tap, the plan sheet's buttons whose text ends 'Run'. A denominator first (the sheet shows a Run
     button at all), then the sign. Gate 248 owns the route itself. */
  if(!ONLY.length||ONLY.includes('coach-run'))ST.play('coach-run',async()=>{
    const b=await L.launch({geo:'kunal761',name:'g227-coach-run',store:{ct_coachtargets:['Italian Game'],ct_lessonplace:{'Italian Game':{}}}});   // a Run row belongs to a lesson on his slate; a fresh slate is empty (gate 248 seeds the same); HM22: opened before, so it reads Practice
    let runs=[],err='';
    try{await b.open();await b.settle(1000);await require('../drive/home').fresh(b);await require('../drive/home').tapBtn(b,/^\u{1F393} .* open$/u,1500);await require('../drive/home').tapBtn(b,/MASTERY PLAN/i,900);   /* the plan is a folded row on the sheet */
      runs=await b.page.evaluate(()=>[...document.querySelectorAll('button')].map(x=>(x.innerText||'').replace(/\s+/g,' ').trim()).filter(t=>/(^|\s)Practice$/.test(t)) /* RE-KEYED batch 18 HM21, row 33: the plan's button reads Practice (it read Run) */.map(t=>JSON.stringify(t)));}
    catch(e){err=String(e.message||e).split('\n')[0].slice(0,140);}
    L.say(b.errs.length===0,'TC-R411 375x761 coach-run zero app errors on the route to the plan sheet',b.errs.slice(0,3));await b.close();
    L.say(runs.length>=1,'TC-R411 375x761 coach-run DENOMINATOR the Mastery plan sheet, opened from the Home coach line, shows its Practice button(s) ('+runs.length+(err?'; '+err:'')+')',{n:runs.length,err});
    const signed=/\\u25B6(\\uFE0F)?\s*Practice\b|\u25b6\ufe0f?\s*Practice\b/i;
    // THE PATTERN'S OWN BOTH-WAYS CORPUS (the negated-regex-guards rule for a pattern bound to a name, as gates 16, 29, 33 and 65 do): it must
    // match every form the sign can take before Run, and reject Run without it and the sign before other words.
    const SGN_YES=['"\\u25B6 Practice"','"\\u25b6 Practice"','"\\u25B6\\uFE0F Practice"','"\u25b6 Practice"','"\u25b6\ufe0f Practice"'],SGN_NO=['"Practice"','"Practicing"','"\\u25B6 Watch"','"\\u25B6 Practices"'];
    const sgnBad=[...SGN_YES.filter(x=>!signed.test(x)).map(x=>'missed '+x),...SGN_NO.filter(x=>signed.test(x)).map(x=>'matched '+x)];
    L.say(sgnBad.length===0,'TC-R411 bundle coach-run the play-sign pattern matches all '+SGN_YES.length+' forms of the sign before Practice (escaped, literal, each with and without U+FE0F) and none of '+SGN_NO.length+' look-alikes',sgnBad);
    if(runs.length>=1)L.say(runs.every(t=>!signed.test(t)),'TC-R411 375x761 coach-run every Practice button on the plan sheet carries no play sign ('+runs.join(', ')+')',{runs});   // over nothing it does not run: the DENOMINATOR line above is red then
  });
  await ST.all();
});
