'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: sideways only (761x375 his phone turned, 730x375 the superseded column) plus kunal761 for the upright reference: what it asserts is the sideways Play layout, which exists only in landscape.
// gates/regress/113-landscape-play-option-a.js - SIDEWAYS PLAY: THE BOARD FILLS THE HEIGHT, EVERYTHING ELSE ON THE RIGHT. TC-PL-071a..d, US-PL-27.
//
// WHY [#550, answer a23 of directOpening_2026_11_11_batch10; Kunal on the Desk, B10-Q23: "Option A: the board on the left, everything else
// on the right"; jobs/the-landscape-result-line-lives-in-a-scroller-that-can-take-it-off-screen-2026-09-29, mockup
// claude/agents/shots/550-70-mock-A761.png]. A sideways game stacked both player bars round the board (216px at 761x375) and a finished
// game put its result in a rail that could scroll it off screen. Now the bars are in the rail, the board takes the height, and a finished
// game's rail shows the result, the moves and four big buttons - Review, Rematch, New game, More - with nothing scrolled away.
//
// WHAT IT ASSERTS, a Pass & Play game started in portrait at kunal761 and turned to 761x375 and to 730x375:
//  (a) TC-PL-071a LIVE (1.e4 e5): the board is at least 340 tall and on screen, both player bars are in the rail (right of the board),
//      and the rail does not scroll (scrollHeight within 1px of clientHeight).
//  (b) TC-PL-071b FINISHED (Fool's mate): the board is the same size as live (it does not jump at the end), and the result card reads
//      Checkmate and Black wins.
//  (c) TC-PL-071c the four buttons Review, Rematch, New game and More are on screen, each 44px or taller, every centre hit-tests to its
//      own button, and the rail does not scroll; the bottom player bar is on screen too.
//  (d) TC-PL-071d no result card is drawn over the board (the rail carries it).
//  (e) TC-PL-071e [batch 17 LY1, MOV-06; his q41 A, Thu 10 Dec 2026: "the button row (Moves, Back, Forward, Hint, Flip, More) stays exactly
//      where it was during the game; the result card takes the place of the last moves line above it, and its big buttons (Review, Rematch,
//      New game, More) go under the row"]: at the finished game the row is still Moves Back Forward Hint Flip More (Hint dimmed), its top
//      and height equal the LIVE game's to 0.6px, the card sits above it and the four big buttons under it. Asserted for Pass & Play at
//      761x375 and 730x375 and, for the graph row (44 tall), against the computer at 761x375 (gates/drive/play.js cpu-4ply / cpu-resigned).
//      RE-KEYED [#557 batch 18 PL9, his pick G 'Sideways games' (take 4), jobs/sideways-games-follow-sideways-review-take-4-2026-12-20]: the
//      row is now the column's foot, under his bar, so 'under the row' has no room; the four big buttons sit under the card and over his
//      bar (gate 402 TC-PL9g). The row's top and height still equal the live game's, the card is still above it.
//      RE-KEYED [#557 batch 18 B6, PL9, his Desk 233 B (run-answers-2 v67, Mon 21 Dec 2026)]: the right-hand card and the four big buttons
//      went. (b) reads the result from the upright card over the board (result-card), the mate's last move made sideways so the card is
//      read inside its 3 seconds; (c) is the seven of the one row at the foot (Back, Moves, Review, Rematch, More, Flip, Forward), each 44
//      and hit-testable; (d) is turned round: the result card IS drawn over the board; (e) the row's top and height equal the live game's
//      and it reads the seven (Hint gone).
// DENOMINATOR per launch: the game reached the state (two plies live; checkmate) and the board is measured.
// CONTROL-RECORD: 372f372 2026-11-11 total=17 red=8 scope=trial:bbdae501c49d how=#550 answer a23: the tree before Option A (bars round a 216 board, the result card on the board, the six-button row) - TC-PL-071a-d red at 761x375 and 730x375; the denominators and the error lines green. On t58 17 of 17 green
// CONTROL-RECORD: e4a169a 2026-11-12 total=17 red=8 scope=trial:3ab724514641 how=#550 re-control of the gate as it stands today (the control audit read ASSERTIONS-MOVED): origin/main's own #549 bundle, which carries none of batch 10 - first red: 761x375 live: TC-PL-071a the board is 216 tall and on screen, both pla
// CONTROL-RECORD: 5f4cbe38 2026-12-03 total=17 red=2 scope=trial:5d8e3e2267c9 how=#554 B3, TC-PL-071c re-keyed to the four's aria-labels (culprit 4d692dcc): f4cfdbf8 with the sideways Rematch named 'Play again' - TC-PL-071c red at 761x375 and 730x375, every other line green; on f4cfdbf8 (47c224e35e5c) 17/0
// CONTROL-RECORD: 2443768f 2026-12-14 total=25 red=4 scope=trial:a667c20d68ba how=batch 17 LY1 (his q41 A): origin/main's #555 bundle, the tree before the row stays - TC-PL-071e red at 761x375 and 730x375 Pass & Play and both computer lines (no play-ctlrow at a sideways game over); the fixed trial e6440973823c src reads 25/0
// CONTROL-RECORD: 0b7517de 2026-12-16 total=25 red=3 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - (run by seat B4) TC-PL-071e (the row's order, Back Moves Hint More Flip Forward) red at 761x375 over, 730x375 over and 761x375 computer over; the row's position is unchanged on base. Trial 25/0
// CONTROL-RECORD: 1b1553d3 2026-12-21 total=25 red=9 scope=trial:804514a49038 how=#557 PL9 B6 re-key (his Desk 233 B), THE TREE BEFORE (d7673964's chess.jsx, the right-hand card and four big buttons): TC-PL-071b x2 (no card over the board), c x2 (the row six with Hint), d x2 (no card over the board), e x3 (the row not the seven) red; the fix (trial 8d4569a1c21c) 25/0
const L=require('../lib');const P=require('../drive/play');
const SIZES=[{w:761,h:375},{w:730,h:375}];
const read=(b)=>b.page.evaluate(()=>{const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\(8/.test(d.style.gridTemplateColumns)).map(d=>d.getBoundingClientRect()).sort((a,c)=>c.width-a.width)[0];
  const q=s=>{const e=document.querySelector(s);if(!e)return null;const r=e.getBoundingClientRect();return r.height>0?{x:r.left,y:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height}:null;};
  const rail=document.querySelector('.ctside');const _cr=document.querySelector('[data-ct="play-ctlrow"]');const btns=(_cr?[..._cr.querySelectorAll('button')]:[]).map(e=>{const k=e.getAttribute('data-ct');if(!e)return null;const r=e.getBoundingClientRect();const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {k,t:(e.innerText||'').trim(),a:(e.getAttribute('aria-label')||'').trim(),h:r.height,y:r.top,b:r.bottom,hit:!!hit&&(hit===e||e.contains(hit))};});
  const card=document.querySelector('[data-ct="result-card"]');const over=[...document.querySelectorAll('div')].some(d=>{const r=d.getBoundingClientRect();return bd&&/Checkmate!/.test(d.textContent||'')&&r.left>=bd.left&&r.right<=bd.right&&r.top>=bd.top&&r.bottom<=bd.bottom&&r.width<bd.width*0.9;});
  const ctlE=document.querySelector('[data-ct="play-ctlrow"]');const ctl=ctlE?(()=>{const r=ctlE.getBoundingClientRect();return {y:r.top,h:r.height,b:r.bottom,labels:[...ctlE.querySelectorAll('button')].map(x=>(x.getAttribute('aria-label')||'')+(x.disabled?'(dim)':''))};})():null;
  const lbE=document.querySelector('[data-ct="land-over-btns"]');const lb=lbE?lbE.getBoundingClientRect().top:null;const cdE=document.querySelector('[data-ct="land-result"]');const cdb=cdE?cdE.getBoundingClientRect().bottom:null;
  return {ctl,lb,cdb,vh:innerHeight,board:bd?{x:bd.left,y:bd.top,w:bd.width,b:bd.bottom,r:bd.right}:null,pt:q('[data-ct="pbar-top"]'),pb:q('[data-ct="pbar-bottom"]'),rail:rail?{sh:rail.scrollHeight,ch:rail.clientHeight}:null,btns,card:card?(card.innerText||'').replace(/\s+/g,' ').trim():null,overBoard:over};});
// TC-PL-071e's predicate: live and finished rows at one top and one height, the live labels with Hint dimmed, card above, buttons under
const ROW_E=['Back','Moves','Review','Rematch','More','Flip','Forward']; // RE-KEYED #557 B6 PL9 (his Desk 233 B): a finished sideways game's row is the seven, as upright plus Flip. Was Back Moves Hint(dim) More Flip Forward // RE-KEYED batch 17 LY20 (his q6 = Desk 202 A, pick A): back arrows left, the screen's own buttons, Flip, forward arrows right
function rowStays(live,m,who){const o=m&&m.ctl;if(!live||!o)return false;
  const labs=o.labels.filter(x=>x!=='Best moves'&&x!=='Best moves(dim)').map(x=>x.replace(/^(Back|Forward)\(dim\)$/,'$1'));
  return Math.abs(o.y-live.y)<0.6&&Math.abs(o.h-live.h)<0.6&&labs.join(',')===ROW_E.join(',')&&m.cdb==null&&m.lb==null&&!!m.pb&&m.pb.b<=o.y+0.5;}   // RE-KEYED #557 B6 PL9 (his Desk 233 B): no right-hand card (land-result) and no four big buttons (land-over-btns); his bar over the row   // RE-KEYED batch 18 PL9 (his pick G, take 4): the row is at the foot under his bar, so the four big buttons sit under the card and over his bar (was: under the row)
L.run(async()=>{
  for(const S of SIZES){const tag=S.w+'x'+S.h;let live=null,liveCtl=null;
    for(const kind of ['live','over']){
      const b=await L.launch({geo:'kunal761',name:'landA-'+kind+'-'+S.w});await b.open();
      let ok=true;try{await b.tile('Play');await b.tapText(/^Pass & Play$/);await b.tapText(/^Start game$/,{wait:900});
        if(kind==='over'){await b.move('f2','f3',450);await b.move('e7','e5',450);await b.move('g2','g4',450);}else{await b.move('e2','e4',450);await b.move('e7','e5',450);}
        await b.page.setViewportSize({width:S.w,height:S.h});await b.settle(1600);if(kind==='over')await b.move('d8','h4',400);/* #557 B6: the mate made sideways, so (b) and (d) read the card inside its 3 seconds */}catch(e){ok=false;L.note(tag+' '+kind+': '+String(e).slice(0,120));}
      const m=ok?await read(b):null;
      L.say(ok&&!!m&&!!m.board,tag+' '+kind+': TC-PL-071 DENOMINATOR the game is '+(kind==='over'?'checkmated':'two plies in')+' sideways and the board is measured',m&&m.board);
      if(m&&m.board){
        const railOk=!!m.rail&&m.rail.sh-m.rail.ch<=1;
        if(kind==='live'){live=m.board;liveCtl=m.ctl;
          L.say(m.board.w>=340&&m.board.y>=0&&m.board.b<=m.vh+0.5&&!!m.pt&&!!m.pb&&m.pt.x>=m.board.r&&m.pb.x>=m.board.r&&railOk,tag+' live: TC-PL-071a the board is '+Math.round(m.board.w)+' tall and on screen, both player bars are in the rail, and the rail does not scroll ('+(m.rail&&(m.rail.sh+'/'+m.rail.ch))+')',{board:m.board,pt:m.pt,pb:m.pb,rail:m.rail});
        }else{
          L.say(!!live&&Math.abs(m.board.w-live.w)<0.6&&Math.abs(m.board.y-live.y)<0.6&&/Checkmate/.test(m.card||'')&&/Black wins/.test(m.card||''),tag+' over: TC-PL-071b the board is the live size ('+Math.round(m.board.w)+' against '+(live&&Math.round(live.w))+') and the result card reads "'+m.card+'"',{board:m.board,live,card:m.card});
          /* RE-KEYED [#554 B3, suite red; culprit 4d692dcc - item 59, his q1 pick A]: the four are icon-only RowBtns named in aria-label, so their
             painted text is '' or a glyph and the name check read 'Review|Rematch|New game|More' as '|||'. Each name is read from its aria-label
             first and its words second (gate 237's btnY, B4's gate 47); every other condition is unchanged. */
          const nm=x=>x&&(x.a||x.t.replace(/[^A-Za-z ]/g,'').trim());
          const bs=m.btns;L.say(bs.every(x=>x&&x.h>=43.5&&x.y>=0&&x.b<=m.vh+0.5&&x.hit)&&bs.map(nm).join('|')===ROW_E.join('|')&&railOk&&!!m.pb&&m.pb.b<=m.vh+0.5,tag+' over: TC-PL-071c the row\'s seven (Back, Moves, Review, Rematch, More, Flip, Forward) are on screen, 44px or taller and hit-testable, with the bottom bar on screen and the rail unscrolled ('+bs.map(x=>x?(nm(x)+' '+Math.round(x.h)):'missing').join(', ')+')',{btns:bs,rail:m.rail,pb:m.pb});
          L.say(!!m.overBoard,tag+' over: TC-PL-071d the result card is drawn over the board (his Desk 233 B; it was in the rail)',{overBoard:m.overBoard});
          L.say(rowStays(liveCtl,m,'Pass & Play'),tag+' over: TC-PL-071e the row stays where it was during the game (top '+(m.ctl&&m.ctl.y.toFixed(1))+' h '+(m.ctl&&m.ctl.h.toFixed(1))+' against live '+(liveCtl&&liveCtl.y.toFixed(1))+' h '+(liveCtl&&liveCtl.h.toFixed(1))+'), reads '+(m.ctl&&m.ctl.labels.join(' '))+' (the seven), with no right-hand card and no big buttons',{live:liveCtl,over:m.ctl,card:m.cdb,btns:m.lb});
        }
      }
      L.say(b.errs.length===0,tag+' '+kind+': TC-PL-071 zero app errors',b.errs.slice(0,3));
      await b.close();
    }
  }
  // TC-PL-071e against the computer: the live row is the graph row (44 tall), so the finished game keeps THAT height and top
  {const tag='761x375 computer';let liveCtl=null;
    for(const kind of ['cpu-4ply','cpu-resigned']){const b=await L.launch({geo:'kunal761',name:'landA-'+kind});await b.open();
      let ok=true;try{await P.states[kind](b);await b.page.setViewportSize({width:761,height:375});await b.settle(1600);}catch(e){ok=false;L.note(tag+' '+kind+': '+String(e).slice(0,120));}
      const m=ok?await read(b):null;
      L.say(ok&&!!m&&!!m.ctl,tag+' '+kind+': TC-PL-071e DENOMINATOR the game is '+(kind==='cpu-4ply'?'four plies in':'resigned')+' sideways and the row is measured',m&&m.ctl);
      if(kind==='cpu-4ply')liveCtl=m&&m.ctl;
      else{L.say(!!m&&!!liveCtl&&liveCtl.h<47&&rowStays(liveCtl,m,'computer'),tag+' over: TC-PL-071e the graph row (live h '+(liveCtl&&liveCtl.h.toFixed(1))+') stays where it was (top '+(m&&m.ctl&&m.ctl.y.toFixed(1))+' against '+(liveCtl&&liveCtl.y.toFixed(1))+') and reads '+(m&&m.ctl&&m.ctl.labels.join(' '))+' (the seven)',{live:liveCtl,over:m&&m.ctl,card:m&&m.cdb,btns:m&&m.lb});
        L.say(!!m&&!!m.rail&&m.rail.sh-m.rail.ch<=1,tag+' over: TC-PL-071e the rail does not scroll',m&&m.rail);}
      L.say(b.errs.length===0,tag+' '+kind+': TC-PL-071e zero app errors',b.errs.slice(0,3));await b.close();}}
},'113-landscape-play-option-a');
// SELECTOR-OPENED: land-result reading=presence round 4: TC-PL-071b needs the card to read Checkmate and Black wins; the over-board check is by words
