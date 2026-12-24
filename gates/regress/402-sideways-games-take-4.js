'use strict';
// GEOMETRY: sideways only (812x375, 761x375 his phone turned, 667x375, 568x320, 844x390), each game started upright at kunal761 and turned
// (gate 62's rule: the route a real phone takes), plus kunal761 itself for (i): nothing upright may move.
// gates/regress/402-sideways-games-take-4.js - A SIDEWAYS GAME (AGAINST THE COMPUTER AND PASS AND PLAY) LAID OUT AS SIDEWAYS REVIEW TAKE 4.
// TC-PL9a..j.
//
// WHY [#557 batch 18 B4; jobs/sideways-games-follow-sideways-review-take-4-2026-12-20, his pick 'Yes, as drawn' on picture G 'Sideways
// games', Sat 19 Dec]: "A sideways game: Home, Play and Menu on their own top row; both player bars 44 tall so the opponent's name is never
// cut; then the graph and the moves with LIVE as a tap; the one button row at the foot under his bar; the small step arrows under MOVES
// (30 points tall) go." Before: the bars were 48, the button row sat mid-column under the moves line, and a second row of 30-tall step
// arrows (First, Previous, LIVE, Next, Last) sat under the graph; in Pass & Play the 'Tap Analyze to review...' tip under the move list
// was mostly under his bar (rail 375 at 761x375, tip 312..346 behind the bar at 327).
// WHAT IT READS: the bundle under test (CT_APP). Controls by their NAMES (aria-label); pbar-top, pbar-bottom, side-top, play-graph,
// play-moverow, play-ctlrow, moves-panel, land-result and land-over-btns are hooks from before this build. play-moveline and play-live are
// this build's, so (e) reads LIVE by its text and its place and (d) reads the step arrows by name - neither leans on a new hook alone (#432).
//  a  the rows in order, top to bottom: the top row (Home, Play, the menu), the opponent's bar, the graph (against the computer) or the
//     move list (Pass and Play), the moves line, his bar, the button row - and the button row is the column's last row, on screen
//  b  both player bars 44 tall (within 0.6)
//  c  every button in the right-hand column is 44 tall or more (the strength pill's - and + inside the finished game's card are the one
//     exception, named), and the element under each centre of the button row is that button
//  d  the step arrows under MOVES are gone: no First move, Previous move, Next move or Last move button is painted
//  e  LIVE is at the right end of the moves line, on its row; live it reads LIVE and is not a control to nothing (disabled); stepped back
//     (Back) it is enabled, a tap returns the game to the latest move (it reads LIVE with the dot again); its tap box is 44 tall (8 above
//     and 6 below its 30 box: the element at 7px above and 5px below it is LIVE)
//  f  the column does not scroll and nothing of it is drawn below the screen
//  g  a finished game (Pass and Play: Fool's mate, its last move made sideways; against the computer: resigned sideways) - his Desk 233 B
//     (run-answers-2 v67, Mon 21 Dec 2026, mock-up /_blob/5cafae0c7d819f41b1e62d81221891a4): the button row and his bar exactly where
//     they were in the live game (0.6); the row is the seven, in order, Back, Moves, Review, Rematch, More, Flip, Forward, each 44 wide and
//     44 tall (no Hint), wholly on screen and clear of the board and its bar - where seven 44s do not fit (the column 12 or more short:
//     667x375 against the computer since LY41, where the board is the whole 375) Flip goes as upright, and at 568x320 Moves goes too; the four big buttons (land-over-btns) and the right-hand result card (land-result) are gone
//  k  the result is the upright card (result-card) over the middle of the board (its centre within 2 of the board's), whole on the board,
//     saying Checkmate or Resigned; about 3 seconds on it has faded (not painted, or opacity 0)
//  l  the right column as during the game: the graph (against the computer) or the move list (Pass and Play) and the moves line at the
//     live game's place and size (0.6); no LIVE; nothing in the column states the result (Resigned, Checkmate, You lose, wins)
//  m  against the computer the strength line ('Strength now about N Elo') is in the coach line's place, between the opponent's bar and
//     the graph, at the last move; one Back tap and it is not shown (Desk 209 A, the last move only)
//  h  Pass and Play: the tip under the move list is whole inside the list's box and above his bar where it is drawn (at and over 340
//     tall), and under 340 tall the list's box does not scroll (the tip is not drawn there)
//  i  upright (kunal761) nothing of this: no moves line row, no LIVE tap, and the button row under his bar as it was
//  j  the board the same size live and finished, and on screen; zero app errors
// NOT COVERED: an online game (not part of take 4), a game against the computer with the graph off (the move list takes the graph's room,
// as Pass and Play), real touch, iOS Safari, tablets and laptops (wide but not phone-high), his look on his phone.
// CONTROLS: gates/pairs/jobs/sideways-games-follow-sideways-review-take-4-2026-12-20.json.
// RE-KEYED at #557 batch 18 B6 for his Desk 233 B: (g) was the card and the four buttons between the bars; (k), (l) and (m) are new.
// CONTROL-RECORD: 5ac0549c 2026-12-21 total=182 red=90 scope=trial:971cca6a581b how=#557 PL9 B4, THE TREE BEFORE (22506c6a's chess.jsx, the run head the job started from): TC-PL9a x20 (the row mid-column, the moves line over the row), b x20 (bars 48), c x15 (the 30-tall step arrows), d x10, e x11 (no LIVE tap), f x3 (the rail 343 and 347 of 320 against the computer and 334 in Pass and Play finished, at 568x320), g x6 (the four buttons under the row; at 568x320 his bar moved 4 and 14 at the end), h x5 (the tip behind his bar, 312..346 against 327) red; i and j green (upright is unchanged by design); the fix (trial 02513d93ef4e) 182/0
// CONTROL-RECORD: 0835e048 2026-12-21 total=242 red=60 scope=trial:804514a49038 how=#557 PL9 B6 re-key for his Desk 233 B, THE TREE BEFORE (d7673964's chess.jsx, the four big buttons and the right-hand card): TC-PL9g x20 (the row six with Hint, land-result and land-over-btns painted), k x10 (no card on the board), l x10 (graph and moves line gone at the end), a x10 (the card and buttons in the list's place), c x5 (the pill's 22-tall - and +), m x5 (no strength line in the coach line's place) red; the fix (trial a5d8b2fab457) 242/0
// CONTROL-RECORD: 1b1553d3 2026-12-21 total=252 red=2 scope=trial:ac9eb9192452 how=#557 PL9 B6, the seven-button row before its fit fix (86c36376's parent tree, the row 308 in a 302 column): TC-PL9g 'nothing of the row is cut' red against the computer at 667x375 (361.95..669.95 on 667) and 568x320 (263..571 on 568); the fix (trial 8d4569a1c21c) 252/0
const L=require('../lib');const P=require('../drive/play');
const SIZES=(process.env.CT_G402_SIZES||'812x375,761x375,667x375,568x320,844x390').split(',').map(s=>{const [w,h]=s.split('x').map(Number);return {w,h,tag:s};});
const STEPS=['First move','Previous move','Next move','Last move'];
const READ=()=>{const r1=v=>Math.round(v*100)/100;const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();if(q.width<1||q.height<1)return null;return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const vis=e=>{if(!e)return false;const q=e.getBoundingClientRect();if(q.width<1||q.height<1)return false;const cs=getComputedStyle(e);return cs.visibility!=='hidden'&&cs.display!=='none';};
  const q=k=>document.querySelector('[data-ct="'+k+'"]');
  const bd=[...document.querySelectorAll('div')].filter(d=>/repeat\(8/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const rail=document.querySelector('.ctside');
  const inRail=e=>!!rail&&rail.contains(e);
  const btns=[...document.querySelectorAll('button')].filter(e=>vis(e)&&inRail(e)).map(e=>({n:e.getAttribute('aria-label')||(e.innerText||'').trim(),box:R(e),elo:!!e.closest('[data-ct="land-elo"]')}));
  const ctl=q('play-ctlrow');
  const ctlHits=ctl?[...ctl.querySelectorAll('button')].filter(vis).map(b=>{const r=b.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!h&&(h===b||b.contains(h));}):[];
  const steps=[...document.querySelectorAll('button')].filter(e=>vis(e)&&/^(First move|Previous move|Next move|Last move)$/.test(e.getAttribute('aria-label')||'')).map(e=>e.getAttribute('aria-label'));
  const mv=q('play-moverow');const mvBox=(mv&&getComputedStyle(mv).position!=='absolute')?R(mv):null;
  // LIVE by its words, in the column, not by the new hook
  const live=[...document.querySelectorAll('button')].filter(e=>vis(e)&&inRail(e)&&/LIVE/.test(e.innerText||'')).map(e=>{const r=e.getBoundingClientRect();const at=y=>{const h=document.elementFromPoint(r.left+r.width/2,y);return !!h&&(h===e||e.contains(h));};return {box:R(e),txt:(e.innerText||'').trim(),dis:e.disabled,tapUp:at(r.top-7),tapDn:at(r.bottom+5)};})[0]||null;
  const panel=q('moves-panel');const tip=panel?[...panel.querySelectorAll('div')].filter(d=>vis(d)&&/^Tap More, then Review this game, /.test((d.innerText||'').replace(/\s+/g,' ').trim())/* batch 18 PL17: the tip names the row a game has; it said Analyze */&&d.children.length<=2).pop():null;
  const ob=q('land-over-btns');const obNames=ob?[...ob.querySelectorAll('button')].filter(vis).map(b=>b.getAttribute('aria-label')):[];
  const card=q('land-result');
  const rc=q('result-card');let rcOp=1;for(let e=rc;e&&e!==document.body;e=e.parentElement)rcOp*=Number(getComputedStyle(e).opacity);
  const ctx=rail?[...rail.querySelectorAll('[data-ct="play-context"]')].filter(vis)[0]:null;
  const ctlNames=ctl?[...ctl.querySelectorAll('button')].filter(vis).map(b=>({n:b.getAttribute('aria-label'),w:r1(b.getBoundingClientRect().width),h:r1(b.getBoundingClientRect().height),l:r1(b.getBoundingClientRect().left),r:r1(b.getBoundingClientRect().right)})):[];
  const railTxt=rail?(rail.innerText||'').replace(/\s+/g,' '):'';
  return {vh:innerHeight,board:R(bd),rail:rail?{sh:rail.scrollHeight,ch:rail.clientHeight,b:r1(rail.getBoundingClientRect().bottom)}:null,
    top:R(q('side-top')),pt:R(q('pbar-top')),pb:R(q('pbar-bottom')),graph:R(q('play-graph')),panel:(panel&&vis(panel))?R(panel):null,panelSc:panel?{sh:panel.scrollHeight,ch:panel.clientHeight}:null,
    mv:mvBox,ctl:R(ctl),ctlHits,btns,steps,live,tip:tip?R(tip):null,card:R(card),cardTxt:card?(card.innerText||'').replace(/\s+/g,' ').trim():null,cardElo:!!(card&&card.querySelector('[data-ct="land-elo"]')&&/Elo/.test(card.innerText||'')),
    vw:innerWidth,evR:(()=>{const ev=q('eval-bar-v');const e1=ev&&vis(ev)?ev.getBoundingClientRect().right:0;return r1(Math.max(bd?bd.getBoundingClientRect().right:0,e1));})(),rc:R(rc),rcOp:Math.round(rcOp*100)/100,rcTxt:rc?(rc.innerText||'').replace(/\s+/g,' ').trim():null,ctx:ctx?R(ctx):null,ctxTxt:ctx?(ctx.innerText||'').trim():null,ctlNames,railResult:(railTxt.match(/Resigned|Checkmate|You lose|You lost|You won|wins\b/g)||[]),
    ob:R(ob),obNames,moveline:!!q('play-moveline'),toolbarDisplay:q('play-toolbar')?getComputedStyle(q('play-toolbar')).display:null};};
const near=(a,b,t)=>Math.abs(a-b)<=(t||0.6);
async function start(b,kind){
  if(/^cpu/.test(kind))await P.states['cpu-4ply'](b);
  else{await b.tile('Play');await b.tapText(/^Pass & Play$/);await b.tapText(/^Start game$/,{wait:900});
    if(kind==='pp-over'){await b.move('f2','f3',450);await b.move('e7','e5',450);await b.move('g2','g4',450);}
    else{await b.move('e2','e4',450);await b.move('e7','e5',450);}}
}
// (g, k) the game ends SIDEWAYS, so the card is read as the screen he holds shows it: More, Resign, Tap again; or Fool's mate's last move
async function finish(b,kind){
  if(kind==='cpu-over'){await P.tapBtn(b,/^More$/,500);await P.tapBtn(b,/^Resign$/,500);await P.tapBtn(b,/^Tap again to resign$/,250);}
  else await b.move('d8','h4',250);
}
L.run(async()=>{
  for(const S of SIZES){const live={};
    for(const kind of ['cpu','pp','cpu-over','pp-over']){const who=/^cpu/.test(kind)?'computer':'Pass and Play';const over=/over/.test(kind);const T=S.tag+' '+who+(over?' finished':' live')+': ';
      const b=await L.launch({geo:'kunal761',name:'g402-'+kind+'-'+S.tag});await b.open();let ok=true;
      let c0=null,m=null;
      try{await start(b,kind);await b.page.setViewportSize({width:S.w,height:S.h});await b.settle(1600);
        if(over){await finish(b,kind);c0=await b.page.evaluate(READ);await b.settle(3800);}}catch(e){ok=false;L.note(T+String(e).slice(0,160));}
      if(ok)m=await b.page.evaluate(READ);
      L.say(!!m&&!!m.board&&!!m.rail&&!!m.ctl&&!!m.pt&&!!m.pb,S.tag+' '+who+(over?' finished':' live')+': TC-PL9 DENOMINATOR the game is '+(over?'over':'live')+' sideways and the column, both bars and the button row are measured',m&&{board:m.board,rail:m.rail});
      if(m&&m.board&&m.rail&&m.ctl&&m.pt&&m.pb){
        const mid=who==='computer'?(m.graph?[m.graph]:null):(m.panel?[m.panel]:null);
        const order=!!m.top&&m.top.b<=m.pt.t+0.5&&!!mid&&mid[0].t>=m.pt.b-0.5&&mid[mid.length-1].b<=(m.mv?m.mv.t:-1)+0.5&&!!m.mv&&m.mv.b<=m.pb.t+0.5&&m.pb.b<=m.ctl.t+0.5&&m.ctl.b<=m.vh+0.5&&m.ctl.b>=m.rail.b-2&&m.btns.every(x=>x.box.b<=m.ctl.b+0.5);
        L.say(order,T+'TC-PL9a the rows in order: top row '+(m.top&&m.top.b)+' <= '+m.pt.t+' bar, '+(who==='computer'?'graph':'move list')+' '+(mid&&mid.map(x=>x.t+'..'+x.b).join(','))+', moves line '+(m.mv&&(m.mv.t+'..'+m.mv.b))+', his bar '+m.pb.t+'..'+m.pb.b+', button row '+m.ctl.t+'..'+m.ctl.b+' last (screen '+m.vh+')',{top:m.top,pt:m.pt,mid,mv:m.mv,pb:m.pb,ctl:m.ctl});
        L.say(near(m.pt.h,44)&&near(m.pb.h,44),T+'TC-PL9b both player bars 44 tall ('+m.pt.h+' and '+m.pb.h+')');
        const small=m.btns.filter(x=>x.box.h<43.5&&!/live/i.test(x.n));
        L.say(small.length===0&&m.ctlHits.length>=5&&m.ctlHits.every(Boolean),T+'TC-PL9c every button in the column 44 tall or more ('+m.btns.length+' read; under 44: '+(small.map(x=>x.n+' '+x.box.h).join(', ')||'none')+'; LIVE, whose tap box (e) reads, the named exception) and each of the row\'s '+m.ctlHits.length+' centres hit-tests to its button');
        L.say(m.steps.length===0,T+'TC-PL9d the step arrows under MOVES are gone (painted: '+(m.steps.join(', ')||'none')+')');
        if(!over){const lv=m.live;
          L.say(!!lv&&!!m.mv&&lv.box.l>=m.mv.r-0.5&&near(lv.box.t+lv.box.h/2,m.mv.t+m.mv.h/2,1)&&/LIVE/.test(lv.txt)&&lv.dis===true&&lv.tapUp&&lv.tapDn,T+'TC-PL9e LIVE at the moves line\'s right end ('+(lv&&(lv.box.l+'..'+lv.box.r+' "'+lv.txt+'" disabled '+lv.dis))+', the line '+(m.mv&&(m.mv.l+'..'+m.mv.r))+'), its tap box (44: 8 above and 6 below, read at 7 and 5) reaching past the box ('+(lv&&(lv.tapUp+'/'+lv.tapDn))+')');
        }
        L.say(m.rail.sh-m.rail.ch<=1&&m.rail.b<=m.vh+0.5,T+'TC-PL9f the column does not scroll ('+m.rail.sh+'/'+m.rail.ch+') and ends on screen ('+m.rail.b+')');
        if(!over)live[who]={ctl:m.ctl,pb:m.pb,board:m.board,mid:mid&&mid[0],mv:m.mv};
        else{const L0=live[who];const names=m.ctlNames.map(x=>x.n).join('|');const not44=m.ctlNames.filter(x=>x.w<43.5||x.h<43.5);
          L.say(!!L0&&near(m.ctl.t,L0.ctl.t)&&near(m.ctl.h,L0.ctl.h)&&near(m.pb.t,L0.pb.t),T+'TC-PL9g the button row ('+m.ctl.t+' h '+m.ctl.h+') and his bar ('+m.pb.t+') where they were live ('+(L0&&(L0.ctl.t+' h '+L0.ctl.h+', '+L0.pb.t))+')');
          /* the seven where seven 44s fit the column with up to 12 of the gap beside the board (sideW+12 >= 308); else six, Flip gone as upright */
          const fits=m.ctlNames.length===7;const want7='Back|Moves|Review|Rematch|More|Flip|Forward',want6='Back|Moves|Review|Rematch|More|Forward',want5='Back|Review|Rematch|More|Forward';   /* LY41 (batch 18, B5): at 568x320 the board takes the whole 320 and the column is 210: five of 44, Moves gone too, and the list stands */const few=S.w<600;
          L.say((few?names===want5:(names===want7||names===want6))&&not44.length===0,T+'TC-PL9g the row is '+(fits?'the seven ':few?'five (Moves gone too where six do not fit) ':'six (Flip gone where seven do not fit) ')+names+', each 44 by 44 (under: '+(not44.map(x=>x.n+' '+x.w+'x'+x.h).join(', ')||'none')+')',m.ctlNames);
          const lo=Math.min(...m.ctlNames.map(x=>x.l)),hi=Math.max(...m.ctlNames.map(x=>x.r));
          L.say(m.ctlNames.length>0&&hi<=m.vw+0.5&&lo>=m.evR+4,T+'TC-PL9g nothing of the row is cut: its buttons run '+lo+'..'+hi+' inside the screen ('+m.vw+') and clear of the board and its bar (right edge '+m.evR+')',{lo,hi,vw:m.vw,evR:m.evR});
          L.say(!m.card&&!m.ob&&m.obNames.length===0,T+'TC-PL9g the right-hand result card ('+!!m.card+') and the four big buttons ('+!!m.ob+') are gone');
          const bc=m.board,rc=c0&&c0.rc;
          L.say(!!c0&&!!rc&&!!bc&&c0.rcOp>0.5&&near(rc.l+rc.w/2,bc.l+bc.w/2,2)&&near(rc.t+rc.h/2,bc.t+bc.h/2,2)&&rc.l>=bc.l-0.5&&rc.r<=bc.r+0.5&&rc.t>=bc.t-0.5&&rc.b<=bc.b+0.5&&/Checkmate|Resigned/.test(c0.rcTxt||''),T+'TC-PL9k the result card over the middle of the board: "'+(c0&&c0.rcTxt)+'" at '+(rc&&((rc.l+rc.w/2).toFixed(1)+','+(rc.t+rc.h/2).toFixed(1)))+' against the board\'s centre '+(bc&&((bc.l+bc.w/2).toFixed(1)+','+(bc.t+bc.h/2).toFixed(1)))+', opacity '+(c0&&c0.rcOp),{rc,bc});
          L.say(!m.rc||m.rcOp<0.05,T+'TC-PL9k about 3 seconds on the card has faded ('+(m.rc?('opacity '+m.rcOp):'not painted')+')');
          const mid0=L0&&L0.mid;
          L.say(!!L0&&!!mid&&!!mid0&&near(mid[0].t,mid0.t)&&near(mid[0].h,mid0.h)&&!!m.mv&&!!L0.mv&&near(m.mv.t,L0.mv.t)&&near(m.mv.h,L0.mv.h)&&!m.live&&m.railResult.length===0,T+'TC-PL9l the column as live: '+(who==='computer'?'graph':'move list')+' '+(mid&&(mid[0].t+' h '+mid[0].h))+' (live '+(mid0&&(mid0.t+' h '+mid0.h))+'), moves line '+(m.mv&&(m.mv.t+' h '+m.mv.h))+' (live '+(L0&&L0.mv&&(L0.mv.t+' h '+L0.mv.h))+'), LIVE '+!!m.live+', result words in the column: '+(m.railResult.join(',')||'none'));
          if(who==='computer'){
            L.say(!!m.ctx&&/ is now \d{3,4}, a little (?:easier|harder)/.test(m.ctxTxt||'')&&m.ctx.t>=m.pt.b-0.5&&!!m.graph&&m.ctx.b<=m.graph.t+0.5,T+'TC-PL9m the strength line "'+(m.ctxTxt)+'" in the coach line\'s place '+(m.ctx&&(m.ctx.t+'..'+m.ctx.b))+' between the opponent\'s bar ('+m.pt.b+') and the graph ('+(m.graph&&m.graph.t)+')');
            let m3=null;try{await P.tapBtn(b,/^Back$/,600);m3=await b.page.evaluate(READ);}catch(e){L.note(T+'Back: '+String(e).slice(0,120));}
            L.say(!!m3&&!/ is now \d{3,4}, a little/.test(m3.ctxTxt||''),T+'TC-PL9m one Back and the strength line is not shown (the last move only): "'+(m3&&m3.ctxTxt)+'"');}
          L.say(!!L0&&near(m.board.w,L0.board.w)&&near(m.board.t,L0.board.t)&&m.board.b<=m.vh+0.5,T+'TC-PL9j the board the live size ('+m.board.w+' against '+(L0&&L0.board.w)+') and on screen');}
        if(who==='Pass and Play'&&!over){
          if(S.h>=340)L.say(!!m.tip&&!!m.panel&&m.tip.b<=m.panel.b+0.5&&m.tip.t>=m.panel.t-0.5&&m.tip.b<=m.pb.t+0.5,T+'TC-PL9h the tip whole inside the move list\'s box ('+(m.tip&&(m.tip.t+'..'+m.tip.b))+' in '+(m.panel&&(m.panel.t+'..'+m.panel.b))+') and above his bar ('+m.pb.t+')');
          else L.say(!m.tip&&!!m.panelSc&&m.panelSc.sh<=m.panelSc.ch+1,T+'TC-PL9h under 340 tall the tip is not drawn and the move list\'s box does not scroll ('+(m.panelSc&&(m.panelSc.sh+'/'+m.panelSc.ch))+')');}
      }
      L.say(b.errs.length===0,T+'TC-PL9j zero app errors',b.errs.slice(0,3));
      await b.close();
    }
  }
  // (i) upright: nothing of take 4
  for(const kind of ['cpu','pp']){const b=await L.launch({geo:'kunal761',name:'g402-up-'+kind});await b.open();let ok=true;
    try{await start(b,kind);await b.settle(1200);}catch(e){ok=false;L.note('kunal761 '+kind+': '+String(e).slice(0,160));}
    const m=ok?await b.page.evaluate(READ):null;const who=kind==='cpu'?'computer':'Pass and Play';
    L.say(!!m&&!!m.ctl&&!!m.pb&&!m.moveline&&!m.live&&m.toolbarDisplay==='flex'&&m.ctl.t>=m.pb.b-0.5&&!m.rail,'kunal761 '+who+': TC-PL9i upright nothing of take 4 (moves line row '+(m&&m.moveline)+', LIVE '+(m&&!!m.live)+', toolbar '+(m&&m.toolbarDisplay)+', button row '+(m&&m.ctl&&m.ctl.t)+' under his bar '+(m&&m.pb&&m.pb.b)+')');
    L.say(b.errs.length===0,'kunal761 '+who+': TC-PL9j zero app errors',b.errs.slice(0,3));
    await b.close();}
  // (e) stepped back: LIVE is a tap back to the latest move
  {const b=await L.launch({geo:'kunal761',name:'g402-back'});await b.open();let ok=true;
    try{await P.states['cpu-4ply'](b);await b.page.setViewportSize({width:761,height:375});await b.settle(1400);await P.tapBtn(b,/^Back$/,500);}catch(e){ok=false;L.note('761x375 back: '+String(e).slice(0,160));}
    const m1=ok?await b.page.evaluate(READ):null;let m2=null;
    if(m1&&m1.live&&!m1.live.dis){const bx=m1.live.box;await b.page.mouse.click(bx.l+bx.w/2,bx.t+bx.h/2);await b.settle(700);m2=await b.page.evaluate(READ);}
    L.say(!!m1&&!!m1.live&&m1.live.dis===false&&!!m2&&!!m2.live&&m2.live.dis===true&&/\u25cf\s*LIVE/.test(m2.live.txt)&&m2.steps.length===0,'761x375 computer stepped back: TC-PL9e LIVE is enabled after Back ("'+(m1&&m1.live&&m1.live.txt)+'" disabled '+(m1&&m1.live&&m1.live.dis)+') and a tap returns to the latest move ("'+(m2&&m2.live&&m2.live.txt)+'" disabled '+(m2&&m2.live&&m2.live.dis)+')');
    L.say(b.errs.length===0,'761x375 computer stepped back: TC-PL9j zero app errors',b.errs.slice(0,3));
    await b.close();}
});
