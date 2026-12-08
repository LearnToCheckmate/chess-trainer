'use strict';
// gates/regress/114-landscape-puzzle-tab-rail.js - SIDEWAYS PUZZLES: NO TAB BAR (A RAIL ON THE RIGHT UNTIL #555), THE BOARD FILLS THE HEIGHT, NOTHING SCROLLS. TC-PZ-LAND3a..c, US-INV-05.
//
// WHY [#550, answer a8 of directOpening_2026_11_11_batch10; Kunal in chat, 11 Nov 2026, Option A of docs/mockup-q8-sideways-2026-11-11:
// "When you make it sideways one that floating row at the bottom should not be there because that takes up the space of the board. It
// should only be on the right side ... on sideways, there's enough space to fit everything without scrolling";
// jobs/landscape-puzzle-prev-next-unnamed-and-under-the-tab-bar-2026-11-03]. The bottom tab row took the board's height (280) and pushed
// Prev and Next under the fold behind a "More below" chip.
//
// WHAT IT ASSERTS on the first puzzle at 761x375 (his phone turned), 730x375, 844x390 and 667x375:
//  (a) TC-PZ-LAND3a the tab bar is a rail on the RIGHT edge (its left past the middle, full height) with its five tabs, and nothing
//      sits under the board (no bottom bar).
//  (b) TC-PZ-LAND3b the board is at least 352 tall (the height less its margins) and wholly on screen, left of the tab rail.
//  (c) TC-PZ-LAND3c Roadmap, Hint, Show, Reset, Prev and Next are all on screen, 44px or taller, left of the tab rail, each centre
//      hit-tests to its own button, and the panel does not scroll.
//  #555 B2 (jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04, his note of 2 Dec: no tab row on a screen with a board):
//      (a) and (b) are re-keyed - the rail is gone from the puzzle board, so (a) asserts NO tab bar and (b) the board on the left, on screen;
//      (c) keeps its rows, now inside the screen's right edge. Gate 995 holds the hiding on every board screen.
// DENOMINATOR per size: the puzzle screen is reached and the board is measured.
// CONTROL-RECORD: dfdbe8a 2026-11-11 total=21 red=12 scope=trial:2f17c3b52792 how=#550 answer a8: the tree before the tab rail (the bottom tab row, a 280 board, Prev and Next below the fold) - TC-PZ-LAND3a, b and c red at all four sizes; the denominators and the error lines green. On t58 21 of 21 green
// CONTROL-RECORD: 386d5b5 2026-11-11 total=21 red=12 scope=trial:2f17c3b52792 how=the same pre-rail tree re-run on the gate whose tab-word regexes now accept the words with their emoji (antagonist A round 3, A3-10): TC-PZ-LAND3a, b and c red at all four sizes, as before; the denominators and error lines green
// CONTROL-RECORD: 4d56abed 2026-12-01 total=21 red=1 scope=trial:f39ad64b333d how=#554 B4b: the lead head before the fix (item 59's five-icon row and item 117's grid count row in a 200 column at 667x375) - TC-PZ-LAND3c red at 667x375 (Next move 597-641 and Next puzzle 562-606 under the tab rail from 597); 761, 730 and 844 green. The fix (the steps join the puzzle triangles on the second row under 244 wide) 21/0 (trial a0fb83d523a4)
// CONTROL-RECORD: 7a6a3c9e 2026-12-08 total=21 red=1 scope=trial:0821367f7551 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): the tree before the gate's last change (4d56abed's chess.jsx): sideways at 667x375 the puzzle rows run under the tab rail - red: TC-PZ-LAND3c; run against the trial bundle with CT_SRC that tree's chess.jsx
// CONTROL-RECORD: d5a90a22 2026-12-08 total=21 red=4 scope=trial:3f90c335d9dd how=#555 B2 (jobs/the-tab-bar-is-hidden-on-every-screen-with-a-board-2026-12-04): THE TREE BEFORE (4b19a401's chess.jsx, the tab rail on the puzzle board) - TC-PZ-LAND3a red at all four sizes (the rail at 689..752, 658..721, 772..835, 597..660); the fix (trial ae5c10b7f4db) 21/0
const L=require('../lib');
const SIZES=[[761,375],[730,375],[844,390],[667,375]];
L.run(async()=>{
  for(const [W,H] of SIZES){const tag=W+'x'+H;
    const b=await L.launch({geo:L.geoKey({w:W,h:H,safe:''}),name:'pzrail-'+W});await b.open();
    let ok=true;try{await b.tile('Puzzles');await b.settle(900);try{await b.tapText(/^(▶ )?(Continue|Start|Solve|Next puzzle)/i,{wait:900});}catch(e){}await b.settle(900);}catch(e){ok=false;L.note(tag+': '+String(e).slice(0,120));}
    const m=ok?await b.page.evaluate(()=>{const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\(8/.test(d.style.gridTemplateColumns)).map(d=>d.getBoundingClientRect()).sort((a,c)=>c.width-a.width)[0];
      const tb=document.querySelector('[data-ct="tabbar"]');const t=tb?tb.getBoundingClientRect():null;
      const want=[['Roadmap',/Roadmap|Journey/],['Hint',/^(💡 )?Hint$/],['Show',/^(👁 )?Show( move)?$/],['Reset',/^(↺ )?Reset$/],['Prev',/^Previous puzzle$/],['Next',/^Next puzzle$/],['Previous move',/^Previous move$/],['Next move',/^Next move$/]];   /* #554 B4b: the two step arrows (item 117) are buttons of the rail too, held to the same rule - at 667x375 item 59's five-icon row put Next move at 597-641, under the tab rail */   // A3-11: matched by what each SAYS (aria-label or text), so the tree before a8 is found too - its red is the fold, not a missing hook
      const btn=(re)=>[...document.querySelectorAll('button')].find(x=>{const r=x.getBoundingClientRect();return r.width>0&&r.height>0&&(re.test(x.getAttribute('aria-label')||'')||re.test((x.innerText||'').trim()));});
      const bs=want.map(([k,re])=>{const e=btn(re);if(!e)return {k,miss:true};const r=e.getBoundingClientRect();const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {k,h:r.height,y:r.top,b:r.bottom,r:r.right,hit:!!hit&&(hit===e||e.contains(hit))};});
      const rail=document.querySelector('.ctside');
      return {vw:innerWidth,vh:innerHeight,board:bd?{x:bd.left,y:bd.top,w:bd.width,b:bd.bottom,r:bd.right}:null,tab:t?{x:t.left,y:t.top,w:t.width,h:t.height,n:tb.querySelectorAll('button').length}:null,bs,rail:rail?{sh:rail.scrollHeight,ch:rail.clientHeight}:null};}):null;
    L.say(ok&&!!m&&!!m.board,tag+': TC-PZ-LAND3 DENOMINATOR the puzzle screen is up and the board measured',m&&m.board);
    if(m&&m.board){
      L.say(!m.tab&&m.board.b<=m.vh+0.5,tag+': TC-PZ-LAND3a no tab bar is drawn on the puzzle board, neither a rail on the right nor a row under the board (#555: '+(m.tab?'one at '+Math.round(m.tab.x)+'..'+Math.round(m.tab.x+m.tab.w)+', '+Math.round(m.tab.h)+' tall':'none')+')',m.tab);
      L.say(m.board.w>=352&&m.board.y>=0&&m.board.b<=m.vh+0.5&&m.board.x>=-0.5&&m.board.r<=m.vw*0.6,tag+': TC-PZ-LAND3b the board is '+Math.round(m.board.w)+' tall, on screen, on the left',{board:m.board,tab:m.tab});
      L.say(m.bs.every(x=>!x.miss&&x.h>=43.5&&x.y>=0&&x.b<=m.vh+0.5&&x.hit&&x.r<=m.vw+0.5&&(!m.tab||x.r<=m.tab.x+0.5))&&!!m.rail&&m.rail.sh-m.rail.ch<=1,tag+': TC-PZ-LAND3c Roadmap, Hint, Show move, Reset, Prev and Next (and the two step arrows) are on screen, 44px or taller, hit-testable and on screen to the right edge, and the panel does not scroll ('+m.bs.map(x=>x.miss?x.k+' MISSING':x.k+' '+Math.round(x.h)).join(', ')+'; '+(m.rail&&(m.rail.sh+'/'+m.rail.ch))+')',{bs:m.bs,rail:m.rail});
    }
    L.say(b.errs.length===0,tag+': TC-PZ-LAND3 zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'114-landscape-puzzle-tab-rail');
