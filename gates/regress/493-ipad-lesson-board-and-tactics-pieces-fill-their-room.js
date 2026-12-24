'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no engine number is read here. Every launch takes the app's own default; a lesson's line and the
// Tactics cards are stored with the app.
// gates/regress/493-ipad-lesson-board-and-tactics-pieces-fill-their-room.js - ON AN IPAD THE LESSON BOARD FILLS THE WIDTH, AND THE PIECES OF TACTICS AND
// STRATEGY FILL THEIR SQUARES. US-R304 / TC-LY33a..h.
//
// WHY [#557 LY33, batch 18 B13; jobs/ipad-lesson-board-and-tactics-pieces-fill-their-room-2026-12-23, one of the 47 audit fixes he picked on question 267,
// Wed 23 Dec 2026]: "(1) The lesson board on tablets is sized as Tactics' is, from the room really left under its two rows: 820 wide, not 763. (2) Tactics
// and Strategy size each piece from its square, without the 37 point cap, so the pieces grow with the board as in Puzzles." The app audit's findings A5-08
// (the lesson's rows ended at 1091 of 1180, 89 points empty under them) and A6-10 (a piece of 37 in a square of 102.5, 36 percent). His standing rule: the
// board is as big as the screen allows, and it never moves.
//
// WHAT IT READS: the bundle under test (CT_APP). The board is the widest grid of eight columns on the screen, a piece the picture inside one of its 64
// squares, the lesson's rows are found by the names of their buttons (Close lesson at the top, More for this lesson, Previous lesson / Next lesson), never by
// a hook this job added.
// WHAT IT ASSERTS, each line prefixed with its geometry:
//  TC-LY33a DENOMINATOR the lesson was read at its demo's first move and end, in practice before the first move and at Complete!, each with its board.
//  TC-LY33b (tablets) the board is the screen's width at each, whole on the screen, and the page does not scroll.
//  TC-LY33c (tablets) both rows are under the board and on the screen: every button in them is 44 or more tall, owns its own centre, and ends above the
//           home indicator's strip; the note over the board is under the top row and over no square.
//  TC-LY33d the board's place and size are the same in every one of those states.
//  TC-LY33e (tablets) it is as wide as Tactics' board on the same screen and starts at the same height (within 1), at every tablet size. [Thu 24 Dec 2026, this line's red on an
//           upright iPad opened from its Home Screen icon, 226.13 against 224: it was THE APP, and Tactics, not the lesson. Tactics' fit still kept the 6 points that stood over
//           the tab bar - 14 under its two rows where Puzzles and a lesson keep the column's 8 - so wherever the height decides its board stood 6 higher than theirs. The
//           height was asked at 820x1180 only; it is asked at 700x1000 too now, where the two stood 5.63 apart (189.63 against 184) and the line passed.]
//  TC-LY33i (upright phones) Tactics' board stands where Puzzles' stands on the same screen (within 1): 226 on his phone, and 138 at 320x568, where the height decides (it was
//           132 against Puzzles' 138). DENOMINATOR: both boards were read. On an iPad from its icon Puzzles' own board is not at Tactics' height yet (807 wide at 243: its top
//           block keeps 207 under the inset) - that is the job for one rule on an upright iPad (LY37), so this pair is read on phones.
//  TC-LY33f (tablets and the computer window) on Tactics and on Strategy every piece is 90 percent of its square or more and inside it.
//  TC-LY33g (phones) nothing changed: the pieces are 37 on both tabs and the lesson's board is the screen's width.
//  TC-LY33h zero app errors.
// Geometries: w820h1180 (his finding's iPad, in the browser), w820h1180r (the same iPad from its Home Screen icon: real insets 24 and 20), w700h1000 (a smaller
// tablet, so a size written down for one iPad is caught), w1180h820 and w1360h900 (the pieces, on the job's other two screens), and the phones kunal761, se
// (320x568) and w812h375r (his phone sideways with its real insets; the pieces). CT_G493_GEOS narrows a run (a subset is never the whole gate).
// CT_G493_SHOT=<folder> also saves pictures of the lesson in practice and of Tactics.
// CONTROLS: gates/pairs/jobs/ipad-lesson-board-and-tactics-pieces-fill-their-room-2026-12-23.json.
const L=require('../lib');const D=require('../drive/lesson');const Z=require('../drive/puzzles');
const LESSON=['w820h1180','w820h1180r','w700h1000','kunal761','se'],PIECES=['w820h1180','w1180h820','w1360h900','kunal761','se','w812h375r'],PHONE=['kunal761','se','w812h375r'];
const GEOS=(process.env.CT_G493_GEOS||[...new Set(LESSON.concat(PIECES))].join(',')).split(',').filter(Boolean);
const INS={w820h1180r:'24,20',w812h375r:'0,21,47,47'};
const SHOT=process.env.CT_G493_SHOT||process.env.CT_SHOTS||'';   // where its pictures go: this gate's own folder (then drawn at twice the size), else the run's
const read=()=>{const f=(x)=>Math.round(x*100)/100;const vis=(e)=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!=='hidden'&&s.opacity!=='0';};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&vis(d)).sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;
  const b=g.getBoundingClientRect(),R=document.getElementById('root');
  // the squares are the grid's cells that are an eighth of it; a piece is the picture in one
  const cells=[...g.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return Math.abs(r.width-b.width/8)<1&&Math.abs(r.height-b.width/8)<1&&e.parentElement&&Math.abs(e.parentElement.getBoundingClientRect().width-b.width)<3;}).slice(0,64);
  const pcs=[];for(const c of cells){const q=c.getBoundingClientRect();for(const p of c.querySelectorAll('img,svg')){if(!vis(p))continue;const r=p.getBoundingClientRect();if(r.width<q.width*0.25)continue;pcs.push({w:f(r.width),h:f(r.height),part:f(Math.max(r.width,r.height)/q.width),in:r.left>=q.left-0.5&&r.right<=q.right+0.5&&r.top>=q.top-0.5&&r.bottom<=q.bottom+0.5});break;}}
  const nm=(e)=>(e.getAttribute('aria-label')||e.getAttribute('title')||e.innerText||'').replace(/\s+/g,' ').trim();
  const btn=[...document.querySelectorAll('button')].filter(vis).map(e=>{const r=e.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {n:nm(e).slice(0,40),l:f(r.left),t:f(r.top),r:f(r.right),b:f(r.bottom),h:f(r.height),owns:!!h&&(h===e||e.contains(h))};});
  // the words that stand over the board: the lesson's note (its bubble or its box), found by the text node that carries the move or 'Your move'
  const top=btn.find(x=>/^Close lesson$/.test(x.n));const under=btn.filter(x=>x.t>=b.bottom-0.5&&x.l<b.right&&x.r>b.left);
  const over=[...document.querySelectorAll('[role="dialog"],[data-ct="lesson-note"],[data-ct="lesson-bubble"]')].filter(e=>vis(e)).map(e=>{const r=e.getBoundingClientRect();return {k:e.getAttribute('data-ct')||'dialog',t:f(r.top),b:f(r.bottom)};}).filter(o=>o.t<b.top);
  const pad=getComputedStyle(document.documentElement);
  return {vw:innerWidth,vh:innerHeight,board:{l:f(b.left),t:f(b.top),w:f(b.width),b:f(b.bottom)},root:R?[R.scrollHeight,R.clientHeight]:null,cells:cells.length,pcs,under,top,over,safeB:parseFloat(pad.getPropertyValue('--safe-b'))||0};};
const same=(a,b)=>!!a&&!!b&&['l','t','w'].every(k=>Math.abs(a[k]-b[k])<=0.5);
const span=(p)=>p.length?Math.min(...p.map(x=>x.part))+' to '+Math.max(...p.map(x=>x.part)):'none';
L.run(async()=>{
  for(const geo of GEOS){const P=geo+' ';const phone=PHONE.includes(geo);const real=/r$/.test(geo);const ib=geo==='w820h1180r'?20:0;
    const b=await L.launch(Object.assign(L.geoOpts({geo:real?geo.slice(0,-1):geo,name:'493-'+geo,store:{}}),process.env.CT_G493_SHOT?{dpr:2}:{},INS[geo]?{realInsets:INS[geo]}:{}));await b.open();
    const shot=async(n)=>{if(SHOT)await b.page.screenshot({path:SHOT+'/493-'+geo+'-'+n+'.png'}).catch(()=>{});};
    let tac=null,str=null;
    try{await D.states.tactics(b);await b.settle(700);tac=await b.page.evaluate(read);await shot('tactics');await b.tapText(/^Strategy$/,{wait:700});str=await b.page.evaluate(read);}catch(e){L.note(P+'Tactics: '+String(e.message||e).slice(0,140));}
    if(PIECES.includes(geo)){const T=[['Tactics',tac],['Strategy',str]];
      for(const [n,m] of T){const p=m?m.pcs:[];
        if(!phone)L.say(!!m&&m.cells===64&&p.length>=3&&p.every(x=>x.part>=0.9&&x.in),P+'TC-LY33f on '+n+' every piece fills its square: '+p.length+' pieces, '+span(p)+' of a square of '+(m?Math.round(m.board.w/8*10)/10:'-')+(p.every(x=>x.in)?'':', NOT all inside it'),{board:m&&m.board,pcs:p.slice(0,4)});
        else L.say(!!m&&m.cells===64&&p.length>=3&&p.every(x=>Math.abs(x.w-37)<=0.5&&x.in),P+'TC-LY33g on '+n+' the pieces are the 37 they were: '+p.length+' pieces, '+(p.length?Math.min(...p.map(x=>x.w))+' to '+Math.max(...p.map(x=>x.w)):'none')+' in a square of '+(m?Math.round(m.board.w/8*10)/10:'-'),{board:m&&m.board,pcs:p.slice(0,4)});}}
    if(phone&&!real){let pz=null;try{await Z.states.train(b);await b.settle(700);pz=await b.page.evaluate(read);}catch(e){L.note(P+'Puzzles: '+String(e.message||e).slice(0,140));}
      const tb=tac&&tac.board,pb=pz&&pz.board;
      L.say(!!tb&&!!pb&&tac.cells===64&&pz.cells===64,P+'TC-LY33i DENOMINATOR Tactics\' board and Puzzles\' were both read: '+(tb?tb.w+' at '+tb.t:'none')+' and '+(pb?pb.w+' at '+pb.t:'none'),{tactics:tb,puzzles:pb});
      L.say(!!tb&&!!pb&&Math.abs(tb.t-pb.t)<=1&&Math.abs(tb.w-pb.w)<=1&&Math.abs(tb.l-pb.l)<=1,P+'TC-LY33i Tactics\' board stands where Puzzles\' stands on the same screen: '+(tb?tb.w+' at '+tb.t:'-')+' against '+(pb?pb.w+' at '+pb.t:'-'),{tactics:tb,puzzles:pb});}
    if(LESSON.includes(geo)){const S={};
      try{await D.states['demo-m1'](b);await b.settle(700);S['demo first move']=await b.page.evaluate(read);
        await D.toEnd(b);await b.settle(700);S['demo end']=await b.page.evaluate(read);
        await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,500);await b.settle(700);S['practice']=await b.page.evaluate(read);await shot('lesson');
        for(const [x,y] of [['e2','e4'],['g1','f3'],['f1','c4'],['c2','c3'],['d2','d3']]){await b.move(x,y,1100);if(/Complete!/.test((await D.noteText(b))||''))break;}await b.settle(900);S['Complete!']=await b.page.evaluate(read);
      }catch(e){L.note(P+'lesson: '+String(e.message||e).slice(0,140));}
      const k=Object.keys(S),all=k.map(n=>[n,S[n]]),got=all.filter(([,m])=>m&&m.board);
      L.say(got.length===4,P+'TC-LY33a DENOMINATOR the lesson was read in four states: '+got.map(([n,m])=>n+' '+m.board.w+' wide at '+m.board.t).join(', '),{read:k});
      if(!phone){
        const bad=got.filter(([,m])=>!(Math.abs(m.board.w-m.vw)<=0.5&&Math.abs(m.board.l)<=0.5&&m.board.b<=m.vh+0.5&&m.root&&m.root[0]<=m.root[1]+1)).map(([n,m])=>n+' '+m.board.w+' of '+m.vw+', the page '+(m.root||[]).join(' in '));
        L.say(got.length===4&&bad.length===0,P+'TC-LY33b the lesson board is the screen\'s width in every state and the page does not scroll'+(bad.length?': '+bad.join('; '):' ('+got.map(([,m])=>m.board.w).join(', ')+')'),bad);
        const low=[];let nb=0;for(const [n,m] of got){if(n==='Complete!')continue;   /* its finish card stands over the rows until it is closed (AUD-L12) */
          const row=(re)=>m.under.find(x=>re.test(x.n));const names=[/^More for this lesson$/,/^(Previous lesson\b|Previous lesson|Previous$)/,/^(Next lesson\b|Next lesson|Next$)/];
          for(const re of names)if(!row(re))low.push(n+': no button '+re.source+' under the board');
          for(const x of m.under){nb++;if(!(x.h>=44-0.5&&x.owns&&x.b<=m.vh-ib+0.5&&x.l>=-0.5&&x.r<=m.vw+0.5))low.push(n+': '+x.n+' '+x.h+' tall, ends at '+x.b+' of '+(m.vh-ib)+(x.owns?'':', COVERED'));}
          for(const o of m.over)if(o.b>m.board.t+0.5||(m.top&&o.t<m.top.b-0.5))low.push(n+': the note ('+o.k+') runs '+o.t+' to '+o.b+', the board starts at '+m.board.t);
          if(!m.over.length)low.push(n+': no note over the board');}
        L.say(got.length===4&&nb>=15&&low.length===0,P+'TC-LY33c both rows under the board are whole on the screen, and the note stands over no square ('+nb+' buttons'+(got[0]?', the last ends at '+Math.max(...got[0][1].under.map(x=>x.b))+' of '+(got[0][1].vh-ib):'')+')'+(low.length?': '+low.slice(0,4).join('; '):''),low);
        const lb=got[0]&&got[0][1].board,tb=tac&&tac.board;
        L.say(!!lb&&!!tb&&Math.abs(lb.w-tb.w)<=1&&Math.abs(lb.t-tb.t)<=1,P+'TC-LY33e the lesson board is as wide as Tactics\' on the same screen and starts at its height: '+(lb?lb.w+' at '+lb.t:'-')+' against '+(tb?tb.w+' at '+tb.t:'-'),{lesson:lb,tactics:tb});
      }else{const bad=got.filter(([,m])=>Math.abs(m.board.w-m.vw)>0.5);
        L.say(got.length===4&&bad.length===0,P+'TC-LY33g the lesson board is the screen\'s width as it was: '+got.map(([,m])=>m.board.w+' of '+m.vw).join(', '),bad.map(([n])=>n));}
      L.say(got.length===4&&got.every(([,m])=>same(m.board,got[0][1].board)),P+'TC-LY33d the lesson board does not move or change size from the demo to Complete!: '+got.map(([,m])=>m.board.w+' at '+m.board.t).join(', '),{states:k});}
    L.say(b.errs.length===0,P+'TC-LY33h zero app errors ('+b.errs.length+')',b.errs.slice(0,3));await b.close();}
},'493-ipad-lesson-board-and-tactics-pieces-fill-their-room');
