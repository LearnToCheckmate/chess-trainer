'use strict';
// GEOMETRY: sideways only (761x375 his phone turned, 667x375, 568x320, 844x390, 730x350), each game started upright at kunal761 and turned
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
//  g  a finished game (Pass and Play: Fool's mate; against the computer: resigned): the button row and his bar exactly where they were in
//     the live game (0.6), the result card and the four buttons (Review, Rematch, New game, More) between the two bars, the strength
//     pill (against the computer) inside the card
//  h  Pass and Play: the tip under the move list is whole inside the list's box and above his bar where it is drawn (at and over 340
//     tall), and under 340 tall the list's box does not scroll (the tip is not drawn there)
//  i  upright (kunal761) nothing of this: no moves line row, no LIVE tap, and the button row under his bar as it was
//  j  the board the same size live and finished, and on screen; zero app errors
// NOT COVERED: an online game (not part of take 4), a game against the computer with the graph off (the move list takes the graph's room,
// as Pass and Play), real touch, iOS Safari, tablets and laptops (wide but not phone-high), his look on his phone.
// CONTROLS: gates/pairs/jobs/sideways-games-follow-sideways-review-take-4-2026-12-20.json.
// CONTROL-RECORD: 5ac0549c 2026-12-21 total=182 red=90 scope=trial:971cca6a581b how=#557 PL9 B4, THE TREE BEFORE (22506c6a's chess.jsx, the run head the job started from): TC-PL9a x20 (the row mid-column, the moves line over the row), b x20 (bars 48), c x15 (the 30-tall step arrows), d x10, e x11 (no LIVE tap), f x3 (the rail 343 and 347 of 320 against the computer and 334 in Pass and Play finished, at 568x320), g x6 (the four buttons under the row; at 568x320 his bar moved 4 and 14 at the end), h x5 (the tip behind his bar, 312..346 against 327) red; i and j green (upright is unchanged by design); the fix (trial 02513d93ef4e) 182/0
const L=require('../lib');const P=require('../drive/play');
const SIZES=(process.env.CT_G402_SIZES||'761x375,667x375,568x320,844x390,730x350').split(',').map(s=>{const [w,h]=s.split('x').map(Number);return {w,h,tag:s};});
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
  const panel=q('moves-panel');const tip=panel?[...panel.querySelectorAll('div')].filter(d=>vis(d)&&/^Tap .*Analyze.* to review this line/.test((d.innerText||'').trim())&&d.children.length<=2).pop():null;
  const ob=q('land-over-btns');const obNames=ob?[...ob.querySelectorAll('button')].filter(vis).map(b=>b.getAttribute('aria-label')):[];
  const card=q('land-result');
  return {vh:innerHeight,board:R(bd),rail:rail?{sh:rail.scrollHeight,ch:rail.clientHeight,b:r1(rail.getBoundingClientRect().bottom)}:null,
    top:R(q('side-top')),pt:R(q('pbar-top')),pb:R(q('pbar-bottom')),graph:R(q('play-graph')),panel:(panel&&vis(panel))?R(panel):null,panelSc:panel?{sh:panel.scrollHeight,ch:panel.clientHeight}:null,
    mv:mvBox,ctl:R(ctl),ctlHits,btns,steps,live,tip:tip?R(tip):null,card:R(card),cardTxt:card?(card.innerText||'').replace(/\s+/g,' ').trim():null,cardElo:!!(card&&card.querySelector('[data-ct="land-elo"]')&&/Elo/.test(card.innerText||'')),
    ob:R(ob),obNames,moveline:!!q('play-moveline'),toolbarDisplay:q('play-toolbar')?getComputedStyle(q('play-toolbar')).display:null};};
const near=(a,b,t)=>Math.abs(a-b)<=(t||0.6);
async function start(b,kind){
  if(kind==='cpu')await P.states['cpu-4ply'](b);
  else if(kind==='cpu-over')await P.states['cpu-resigned'](b);
  else{await b.tile('Play');await b.tapText(/^Pass & Play$/);await b.tapText(/^Start game$/,{wait:900});
    if(kind==='pp-over'){await b.move('f2','f3',450);await b.move('e7','e5',450);await b.move('g2','g4',450);await b.move('d8','h4',900);}
    else{await b.move('e2','e4',450);await b.move('e7','e5',450);}}
}
L.run(async()=>{
  for(const S of SIZES){const live={};
    for(const kind of ['cpu','pp','cpu-over','pp-over']){const who=/^cpu/.test(kind)?'computer':'Pass and Play';const over=/over/.test(kind);const T=S.tag+' '+who+(over?' finished':' live')+': ';
      const b=await L.launch({geo:'kunal761',name:'g402-'+kind+'-'+S.tag});await b.open();let ok=true;
      try{await start(b,kind);await b.page.setViewportSize({width:S.w,height:S.h});await b.settle(1600);}catch(e){ok=false;L.note(T+String(e).slice(0,160));}
      const m=ok?await b.page.evaluate(READ):null;
      L.say(!!m&&!!m.board&&!!m.rail&&!!m.ctl&&!!m.pt&&!!m.pb,S.tag+' '+who+(over?' finished':' live')+': TC-PL9 DENOMINATOR the game is '+(over?'over':'live')+' sideways and the column, both bars and the button row are measured',m&&{board:m.board,rail:m.rail});
      if(m&&m.board&&m.rail&&m.ctl&&m.pt&&m.pb){
        const mid=over?(m.card&&m.ob?[m.card,m.ob]:null):(who==='computer'?(m.graph?[m.graph]:null):(m.panel?[m.panel]:null));
        const order=!!m.top&&m.top.b<=m.pt.t+0.5&&!!mid&&mid[0].t>=m.pt.b-0.5&&mid[mid.length-1].b<=(over?m.pb.t:(m.mv?m.mv.t:-1))+0.5&&(over||(!!m.mv&&m.mv.b<=m.pb.t+0.5))&&m.pb.b<=m.ctl.t+0.5&&m.ctl.b<=m.vh+0.5&&m.ctl.b>=m.rail.b-2&&m.btns.every(x=>x.box.b<=m.ctl.b+0.5);
        L.say(order,T+'TC-PL9a the rows in order: top row '+(m.top&&m.top.b)+' <= '+m.pt.t+' bar, '+(over?'card+buttons':(who==='computer'?'graph':'move list'))+' '+(mid&&mid.map(x=>x.t+'..'+x.b).join(','))+', moves line '+(m.mv&&(m.mv.t+'..'+m.mv.b))+', his bar '+m.pb.t+'..'+m.pb.b+', button row '+m.ctl.t+'..'+m.ctl.b+' last (screen '+m.vh+')',{top:m.top,pt:m.pt,mid,mv:m.mv,pb:m.pb,ctl:m.ctl});
        L.say(near(m.pt.h,44)&&near(m.pb.h,44),T+'TC-PL9b both player bars 44 tall ('+m.pt.h+' and '+m.pb.h+')');
        const small=m.btns.filter(x=>x.box.h<43.5&&!(x.elo&&over&&/^[\u2212+-]$/.test(x.n))&&!/live/i.test(x.n));
        L.say(small.length===0&&m.ctlHits.length>=5&&m.ctlHits.every(Boolean),T+'TC-PL9c every button in the column 44 tall or more ('+m.btns.length+' read; under 44: '+(small.map(x=>x.n+' '+x.box.h).join(', ')||'none')+'; the pill\'s - and + named exceptions) and each of the row\'s '+m.ctlHits.length+' centres hit-tests to its button');
        L.say(m.steps.length===0,T+'TC-PL9d the step arrows under MOVES are gone (painted: '+(m.steps.join(', ')||'none')+')');
        if(!over){const lv=m.live;
          L.say(!!lv&&!!m.mv&&lv.box.l>=m.mv.r-0.5&&near(lv.box.t+lv.box.h/2,m.mv.t+m.mv.h/2,1)&&/LIVE/.test(lv.txt)&&lv.dis===true&&lv.tapUp&&lv.tapDn,T+'TC-PL9e LIVE at the moves line\'s right end ('+(lv&&(lv.box.l+'..'+lv.box.r+' "'+lv.txt+'" disabled '+lv.dis))+', the line '+(m.mv&&(m.mv.l+'..'+m.mv.r))+'), its tap box (44: 8 above and 6 below, read at 7 and 5) reaching past the box ('+(lv&&(lv.tapUp+'/'+lv.tapDn))+')');
        }
        L.say(m.rail.sh-m.rail.ch<=1&&m.rail.b<=m.vh+0.5,T+'TC-PL9f the column does not scroll ('+m.rail.sh+'/'+m.rail.ch+') and ends on screen ('+m.rail.b+')');
        if(!over)live[who]={ctl:m.ctl,pb:m.pb,board:m.board};
        else{const L0=live[who];const names=m.obNames.join('|');
          L.say(!!L0&&near(m.ctl.t,L0.ctl.t)&&near(m.ctl.h,L0.ctl.h)&&near(m.pb.t,L0.pb.t)&&!!m.card&&!!m.ob&&m.card.t>=m.pt.b-0.5&&m.ob.b<=m.pb.t+0.5&&names==='Review|Rematch|New game|More'&&(who!=='computer'||m.cardElo)&&/Checkmate|Resigned/.test(m.cardTxt||''),T+'TC-PL9g the button row ('+m.ctl.t+' h '+m.ctl.h+') and his bar ('+m.pb.t+') where they were live ('+(L0&&(L0.ctl.t+' h '+L0.ctl.h+', '+L0.pb.t))+'); the card "'+m.cardTxt+'" and '+names+' between the bars'+(who==='computer'?', the strength pill in the card ('+m.cardElo+')':''));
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
