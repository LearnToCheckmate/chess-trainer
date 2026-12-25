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
// AND THE TWO THIS BATCH LEFT ITSELF [batch 18 LY35, story US-R350]: the more chip of the lesson's old note box (LS13 put the note in the white bubble and switched the chip off) and the house beside
// the menu on every sideways page (LY24, his yes on q3). Both stood behind a literal false&&, are out of the code now, and are read by what they say, never by a hook:
//  TC-LY35a the lesson at the demo's end, at the first practice move and there with Hints on (where the chip stood at 375 and 320 wide): reached with its note open in the bubble, and nothing on the
//           screen reads 'more \u25be' (the folded note's own more is drawn only once the bubble is closed).
//  TC-LY35b sideways, Home, a lesson and a game: no house on Home or on the lesson, and on a game only the one at the left of its own top row.
// AND TWO OLDER ONES OF THE LESSON [LY35, second part], both reached by nothing: the sheet its note opened in until LS13 (no tap set it open any more) and the one-row foot, drawn for a lesson neither
// upright nor sideways (LS12 said so and kept it; walked with the app's own lines over 1.8 million window sizes and turns, it was never drawn, and one of the two live feet always was):
//  TC-LY35c the demo's end and the first practice move, the note tapped: the note stays in its bubble and nothing on the screen reads 'Close' (the sheet's button).
//  TC-LY35d there, one foot: one button named 'More for this lesson'.
// AND THE LAST TWO OF HOME [LY35, third part, B13; gate 49's TC-HM-009 had them as built and never rendered]: the YOUR COACH card and the CONTINUE card, made on every drawing of Home and put in none
// of its layouts since #550's one Today card (the coach's line and the card's own 'Continue: <lesson>' say what they said):
//  TC-LY35e Home with a lesson to go on with: reached (the Today card names the Italian Game, the coach's line is there), and in Home's own layer no line reads just 'Your coach' or 'Continue'.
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
    more:[...document.querySelectorAll('#root *')].filter(e=>!e.children.length&&/^(more \u25be|\u25be more)$/.test((e.textContent||'').replace(/\s+/g,' ').trim())&&e.getBoundingClientRect().width>0&&getComputedStyle(e).visibility!=='hidden').length,
    note:[...document.querySelectorAll('[role=dialog]')].filter(e=>/^(Note on|Lesson note)/.test(e.getAttribute('aria-label')||'')&&e.getBoundingClientRect().width>0).length,
    closes:[...document.querySelectorAll('button')].filter(e=>(e.textContent||'').trim()==='Close'&&e.getBoundingClientRect().width>1).length,
    dots:[...document.querySelectorAll('button')].filter(e=>e.getAttribute('aria-label')==='More for this lesson'&&e.getBoundingClientRect().width>1).length,
    houses:[...document.querySelectorAll('button')].filter(e=>{const r=e.getBoundingClientRect();if(!/\u{1F3E0}/u.test(e.textContent||'')||!(r.width>1&&r.height>1))return false;const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!h&&(h===e||e.contains(h));}).map(e=>(e.getAttribute('aria-label')||'?')+'@'+Math.round(e.getBoundingClientRect().left)+','+Math.round(e.getBoundingClientRect().top)),
    road:/Start training|Free play/.test(txt),pro:/Puzzles is a Pro feature|Unlock 890 puzzles/.test(txt)};};
// Home with a lesson opened and left: its Today card, its coach's line, and the lines of its own layer that read just what a card's heading read
const HOMECARDS=()=>{const tx=e=>(e.textContent||'').replace(/\s+/g,' ').trim();const on=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1;};
  const c=[...document.querySelectorAll('button')].find(e=>/Today [0-3] of 3/.test(tx(e))&&on(e));let y=c;while(y&&getComputedStyle(y).position!=='fixed')y=y.parentElement;const all=y?[...y.querySelectorAll('*')].filter(e=>!e.children.length&&on(e)).map(tx):[];
  return {today:c?tx(c).slice(0,60):null,line:(!!y&&/Your coach: today.s plan/.test(tx(y)))||[...document.querySelectorAll('[data-ct="home-coach-door"]')].some(e=>e.getBoundingClientRect().width>1&&/Your coach: today.s plan/.test(e.getAttribute('aria-label')||''))/* RE-KEYED batch 18 (LS27): on the shortest screens a button with his picture and the same name */,heads:all.filter(t=>/^(your coach|continue)$/i.test(t))};};
// LY35's own states: practice with Hints on, and Home as the app opens
const OWN={states:{'home-lesson':async b=>{await b.page.evaluate(()=>{localStorage.setItem('ct_lastlesson','0');localStorage.setItem('ct_lastlessonname','Italian Game');});await b.open();await b.home();},'practice-hints':async b=>{await D.states['practice-m0'](b);await b.settle(500);await D.tapBtn(b,/^Hints$/,500);},'home':async b=>{await b.home();}}};
// a tap in the middle of the note's bubble, which used to open the sheet
const tapNote=async b=>{const q=await b.page.evaluate(()=>{const d=[...document.querySelectorAll('[role=dialog]')].find(e=>/^(Note on|Lesson note)/.test(e.getAttribute('aria-label')||''));if(!d)return null;const r=d.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};});if(!q)return false;await b.page.mouse.click(q.x,q.y);await b.settle(500);return true;};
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
      const want=SIDE(geo)?1:0;L.say(!!d.r&&d.r.plans.t===want&&d.r.plans.f===want,P0+'TC-LY28d '+st+': '+(d.r&&d.r.plans.t)+' plan text(s) and '+(d.r&&d.r.plans.f)+' fold button(s), expected '+want+' ('+(want?'the column\'s own fold only':'none upright')+'), never a second placement',d.r&&d.r.plans);
      L.say(!!d.r&&d.r.note===1&&d.r.more===0,P0+'TC-LY35a '+st+': the note is open in its bubble ('+(d.r&&d.r.note)+') and nothing on the screen reads "more \u25be" ('+(d.r&&d.r.more)+')',d.r&&{note:d.r.note,more:d.r.more});
      L.say(!!d.r&&d.r.dots===1,P0+'TC-LY35d '+st+': one foot, with one "More for this lesson" ('+(d.r&&d.r.dots)+')',d.r&&d.r.dots);
      {let t=null,k=false;if(d.r)try{k=await tapNote(b);t=await b.page.evaluate(READ);}catch(e){L.note(P0+st+' the tap on the note: '+String(e).slice(0,140));}
        L.say(k&&!!t&&t.note===1&&t.closes===0,P0+'TC-LY35c '+st+': the note is tapped and stays in its bubble ('+(t&&t.note)+'), no sheet with a Close over the screen ('+(t&&t.closes)+')',t&&{note:t.note,closes:t.closes});}
      if(SIDE(geo))L.say(!!d.r&&d.r.houses.length===0,P0+'TC-LY35b '+st+': no house on a sideways lesson ('+((d.r&&d.r.houses.join(' '))||'none')+')',d.r&&d.r.houses);await b.close();}
    {const h=await step('h',OWN,'practice-hints',READ);
      L.say(!!h.r&&h.r.board&&h.r.note===1&&h.r.more===0,P0+'TC-LY35a practice with Hints on: the note is open in its bubble ('+(h.r&&h.r.note)+') and nothing on the screen reads "more \u25be" ('+(h.r&&h.r.more)+')'+(h.err?' ('+h.err+')':''),h.r&&{note:h.r.note,more:h.r.more});await b.close();}
    {const k=await step('k',OWN,'home-lesson',HOMECARDS);
      L.say(!!k.r&&/(Continue: )?Italian Game/.test(k.r.today||'') /* batch 18, 24 Dec 2026: at 568x320 the card has half the screen and says the name alone */&&k.r.line,P0+'TC-LY35e PRECONDITION Home is up with a lesson to go on with: "'+(k.r&&k.r.today)+'", the coach\'s line '+(k.r&&k.r.line?'there':'NOT there')+(k.err?' ('+k.err+')':''),k.r);
      L.say(!!k.r&&!!k.r.today&&k.r.heads.length===0,P0+'TC-LY35e no YOUR COACH card and no CONTINUE card on Home ('+((k.r&&k.r.heads.join(', '))||'none')+')',k.r&&k.r.heads);await b.close();}
    if(SIDE(geo)){
      {const h=await step('o',OWN,'home',READ);L.say(!!h.r&&/Discover/.test(h.r.txt)&&/Puzzles/.test(h.r.txt)&&h.r.houses.length===0,P0+'TC-LY35b Home is up and has no house beside its menu ('+((h.r&&h.r.houses.join(' '))||'none')+')'+(h.err?' ('+h.err+')':''),h.r&&h.r.houses);await b.close();}
      {const g=await step('g',P,'cpu-1e4',READ);L.say(!!g.r&&g.r.board&&g.r.houses.length===1&&/^Home@/.test(g.r.houses[0]),P0+'TC-LY35b a game is up and its one house is Home, in its own top row ('+((g.r&&g.r.houses.join(' '))||'none')+')'+(g.err?' ('+g.err+')':''),g.r&&g.r.houses);await b.close();}}
    if(!SIDE(geo)){
      const z=await step('e',Z,'roadmap',READ);
      L.say(!!z.r&&z.r.road,P0+'TC-LY28e PRECONDITION the Puzzles roadmap is up'+(z.err?' ('+z.err+')':''),z.r);
      L.say(!!z.r&&!z.r.pro,P0+'TC-LY28e the Puzzles Pro screen is still switched off',z.r);
      await b.close();}
    L.say(ERRS.length===0,P0+'TC-LY28 zero app errors',ERRS.slice(0,3));
  }
},'G410');
