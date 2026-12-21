// gates/regress/410-four-dead-pieces-gone-pro-screen-off.js - THE FOUR SWITCHED-OFF PIECES ARE GONE AND THE PUZZLES PRO SCREEN IS STILL OFF (batch 18 LY28,
// Kunal's Desk 235 A: "delete 2 to 5; keep the Puzzles paywall hidden until he decides Pro").
//
// jobs/delete-four-switched-off-pieces-puzzles-pro-screen-stays-off-2026-12-21. Each of the four sat behind false&& and never showed: the captured-pieces
// strip in Play, the separate clock row against the computer, the key-moments list in the Review summary, the lesson-plans fold's second placement. Nothing
// he sees changes, so every line first proves the screen it lived on WAS REACHED and then reads that the piece is not on it:
//  TC-LY28a Play against the computer with a clock (the bars carry the clock): reached, two clocks on screen, no clock row: the only king tag is the player bar's.
//  TC-LY28b Pass and Play after a run of captures (the player bars show them): reached, captures played, only the two bars' king tags, no strip of them.
//  TC-LY28c Review summary of a game with mistakes (Opera Game): reached, its grade table and Start review up, no key-moments row
//           ('<move> · blunder · better: ...' button) in it.
//  TC-LY28d the lesson (demo end and first practice move): reached (board up); sideways exactly the column's one plan fold, upright none, never a second placement.
//  TC-LY28e the Puzzles roadmap is reached and 'Puzzles is a Pro feature' is NOT on screen: that screen stays switched off.
// Every line names the size; zero app errors per size. CT_G410_GEOS narrows the sizes (a scoped run is never the whole gate).
// CONTROL-RECORD: 3a1bb17f 2026-12-21 total=37 red=14 scope=trial:0041d5425876 how=THE FOUR PIECES RESTORED (the tree before, 135b2e43's chess.jsx, with false&& turned to true&& on the captured-pieces strip, the clock row, the key-moments rows and the second lesson-plans placement): TC-LY28a x2 (clock row's king tags), b x2 (strip), c x2 (the '15... Nxd7 - blunder - better: Qxd7' row), d x4 (a second plan box upright, two at 812x375 and 568x320 sideways) at their sizes; every precondition and the Puzzles lines green; the final tree (trial 4fab3c31d32a) 37/0. A second control, the Pro screen switched on (trial c3eb0b55de91, kunal761): 2 pass 12 fail
const L=require('../lib');const P=require('../drive/play');const R=require('../drive/review');const D=require('../drive/lesson');const Z=require('../drive/puzzles');
const GEOS=(process.env.CT_G410_GEOS||'kunal761,se,w812h375,w568h320').split(',');
const SIDE=g=>/^w\d+h\d+$/.test(g)&&parseInt(g.replace(/^w(\d+)h(\d+)$/,'$1'),10)>parseInt(g.replace(/^w(\d+)h(\d+)$/,'$2'),10);
const READ=()=>{const tags=[];for(const e of document.querySelectorAll('#root *')){if(e.children.length)continue;const t=(e.innerText||'').trim();if(/^[\u2654\u265A]( You)?$/.test(t)){const r=e.getBoundingClientRect();if(r.width>0&&r.height>0)tags.push(t);}}
  const txt=document.body.innerText;const sb=[...document.querySelectorAll('[data-ct="rev-summary"] button')];
  const t=[...document.querySelectorAll('#root *')].filter(e=>!e.children.length&&/What we.re trying to do/.test(e.innerText||'')&&e.getBoundingClientRect().width>0).length;
  return {tags,clocks:(txt.match(/\b\d{1,2}:\d\d\b/g)||[]).length,board:!![...document.querySelectorAll('div')].find(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')),txt:txt.slice(0,3000),
    moves:((document.querySelector('[data-ct="play-moverow"]')||{}).innerText||'').length,
    up:!!document.querySelector('[data-ct="rev-summary"]'),start:sb.some(x=>/^Start review/.test((x.innerText||'').trim())),grades:document.querySelectorAll('[data-ct="sum-thead"]').length,
    moments:sb.filter(x=>/\u00b7\s*(blunder|mistake)\b/i.test(x.innerText||'')).map(x=>(x.innerText||'').replace(/\s+/g,' ').trim().slice(0,40)),
    plans:{t,f:document.querySelectorAll('[data-ct="lesson-plans-fold"]').length},
    road:/Start training|Free play/.test(txt),pro:/Puzzles is a Pro feature|Unlock 890 tactical puzzles/.test(txt)};};
L.run(async()=>{
  for(const geo of GEOS){const P0=geo+' ';let b;const ERRS=[];
    const step=async(label,M,st,fn)=>{let r=null,err=null;try{b=await L.launch({geo,name:'g410-'+geo});await b.open();await M.states[st](b);await b.settle(900);r=await b.page.evaluate(fn);ERRS.push(...b.errs);}catch(e){err=String(e).slice(0,160);}return {r,err};};
    if(!SIDE(geo)){
      {const a=await step('a',P,'cpu-clock-m0',READ);
        L.say(!!a.r&&a.r.board&&a.r.clocks>=2,P0+'TC-LY28a PRECONDITION Play against the computer with a clock is up: the board and '+(a.r&&a.r.clocks)+' clocks'+(a.err?' ('+a.err+')':''),a.r);
        L.say(!!a.r&&a.r.tags.length<=1,P0+'TC-LY28a no clock row beside the bars: at most the one king tag of the player bar ('+(a.r&&a.r.tags.join('|')||'none')+')',a.r);await b.close();}
      {const c=await step('b',P,'pp-captures',READ);
        L.say(!!c.r&&c.r.moves>0&&/x[a-h][1-8]/.test(c.r.txt),P0+'TC-LY28b PRECONDITION Pass and Play after captures is up (a capture is in the move list)'+(c.err?' ('+c.err+')':''),c.r&&{moves:c.r.moves});
        L.say(!!c.r&&c.r.tags.length<=2,P0+'TC-LY28b no captured-pieces strip: at most the two king tags of the player bars ('+(c.r&&c.r.tags.join('|')||'none')+')',c.r&&c.r.tags);await b.close();}
      {const s=await step('c',R,'summary',READ);
        L.say(!!s.r&&s.r.up&&s.r.start&&/Blunder/.test(s.r.txt)&&/Mistake/.test(s.r.txt),P0+'TC-LY28c PRECONDITION the Review summary is up with its Blunder and Mistake columns and Start review'+(s.err?' ('+s.err+')':''),s.r);
        L.say(!!s.r&&s.r.moments.length===0,P0+'TC-LY28c no key-moments rows in the summary ('+(s.r&&s.r.moments.join('|')||'none')+')',s.r);await b.close();}
    }
    for(const st of ['demo-end','practice-m0']){
      const d=await step('d',D,st,READ);
      L.say(!!d.r&&d.r.board,P0+'TC-LY28d PRECONDITION the lesson ('+st+') is up with its board'+(d.err?' ('+d.err+')':''),d.r);
      const want=SIDE(geo)?1:0;L.say(!!d.r&&d.r.plans.t===want&&d.r.plans.f===want,P0+'TC-LY28d '+st+': '+(d.r&&d.r.plans.t)+' plan text(s) and '+(d.r&&d.r.plans.f)+' fold button(s), expected '+want+' ('+(want?'the column\'s own fold only':'none upright')+'), never a second placement',d.r&&d.r.plans);await b.close();}
    if(!SIDE(geo)){
      const z=await step('e',Z,'roadmap',READ);
      L.say(!!z.r&&z.r.road,P0+'TC-LY28e PRECONDITION the Puzzles roadmap is up'+(z.err?' ('+z.err+')':''),z.r);
      L.say(!!z.r&&!z.r.pro,P0+'TC-LY28e the Puzzles Pro screen is still switched off',z.r);
      await b.close();}
    L.say(ERRS.length===0,P0+'TC-LY28 zero app errors',ERRS.slice(0,3));
  }
},'G410');
