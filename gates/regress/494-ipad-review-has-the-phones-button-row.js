'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool 3 (the pooled Stockfish path) and shares one analysis of the reference game
// (drive/review shareAnalysis); the subject is the buttons under the board, not which engine graded the moves.
// gates/regress/494-ipad-review-has-the-phones-button-row.js - ON AN IPAD REVIEW HAS THE PHONE'S BUTTON ROW. US-R305 / TC-RV63a..h.
//
// WHY [#557 RV63, batch 18 B13; jobs/ipad-review-has-the-phones-button-row-2026-12-23, one of the 47 audit fixes he picked on question 267, Wed 23 Dec 2026]:
// "Upright on an iPad the row under the board is the phone's: First, Previous, the star, Analyze, Flip, Next, Last, each at least 44 points, with Auto-play in
// the More sheet as on the phone. Today Previous and Next are two 26 point arrows at the bottom corners." The app audit's finding A3-13: on the upright iPad
// Previous and Next were 26 x 39 at the two ends of the moves strip while First, Auto-play, Last and the star were 201 x 44; a tap 8 points left of Next landed
// on the strip and jumped six moves. What closes it: at 820 by 1180 and 1180 by 820 the seven are there in that order at 44 or more, and the board's size and
// place are unchanged.
//
// WHAT IT READS: the bundle under test (CT_APP) over the reference game (the Opera Game, 33 moves of either side) at its tenth. A button is known by its name
// (aria-label), the row by the seven names standing on one line, never by a hook; the board is the widest grid of eight columns.
// WHAT IT ASSERTS, each line prefixed with its geometry:
//  TC-RV63a DENOMINATOR Review's moves screen is up at move 10 of 33 with its board.
//  TC-RV63b (iPads) First move, Previous move, Next key moment, Analyze this position, Flip board, Next move, Last move stand on one line in that order, each
//           44 or more wide and tall, apart from its neighbour, under its own centre and whole on the screen; no other button is on that line.
//  TC-RV63c (iPads) there is one of each on the screen: no second Previous or Next at the ends of the moves strip, and no round Analyze on a player bar.
//  TC-RV63d (iPads) each does what it says: Last and First go to the ends, Previous and Next one move, the star to the next key moment, Flip turns the board,
//           and Analyze opens the analysis board, whose Exit comes back to the same move.
//  TC-RV63e (iPads) Auto-play is not in the row; the More sheet has it, 44 or more, and it plays the moves on.
//  TC-RV63f (iPads) the board stands where it stood before this change and at the size it had (BOARD, measured on the tree before, bundle d4ead72499e2; upright since LY37 where every
//           board stands, 226, as his A on question 282 has it: gate 591).
//  TC-RV63g (the rest) nothing else changed: on his phone upright the row is the same seven; on his phone sideways it is First, Previous, Next, Last with the
//           round Analyze and the star in the More sheet, and so it is on a small iPad held sideways (1080x810), whose column of 250 cannot hold seven at 44.
//  TC-RV63h zero app errors.
// Geometries: w820h1180 and w1180h820 (his finding's iPad in the browser), the same two as the installed app (r: real insets 24 and 20), w1080h810 (the 10.2 inch
// iPad sideways), kunal761 and w812h375r (his phone, upright and sideways with its real insets). CT_G494_GEOS narrows a run (a subset is never the whole gate).
// CT_G494_SHOT=<folder> also saves a picture of each size.
// CONTROLS: gates/pairs/jobs/ipad-review-has-the-phones-button-row-2026-12-23.json.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=38 red=6 scope=trial:8f68e881fd98 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/ipad-review-has-the-phones-button-row-2026-12-23.json, break the-upright-ipad-keeps-the-row-of-four: an upright iPad gets the sideways row - First, Previous, Next, Last - with no star, no Analyze and no Flip under the board - red: TC-RV63b, TC-RV63c, TC-RV63d; the real code (bundle 85a258df5e5f) 38 of 38 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=38 red=6 scope=trial:74247b961124 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/ipad-review-has-the-phones-button-row-2026-12-23.json, break the-sideways-ipad-keeps-four: the tree before, held sideways: four buttons, the star and Flip only in the More sheet and Analyze a round button on the player bar - red: TC-RV63b, TC-RV63c, TC-RV63d; the real code (bundle 85a258df5e5f) 38 of 38 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=38 red=2 scope=trial:89546ef61fcf how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/ipad-review-has-the-phones-button-row-2026-12-23.json, break auto-play-is-nowhere-on-an-ipad: Auto-play leaves an upright iPad's row and the More sheet does not take it, so it cannot be reached at all - red: TC-RV63e; the real code (bundle 85a258df5e5f) 38 of 38 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=38 red=1 scope=trial:8a4a09db33ea how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/ipad-review-has-the-phones-button-row-2026-12-23.json, break a-narrow-column-gets-seven-too: seven buttons are put in a column of 250, each about 35 wide, under the 44 a finger needs - red: TC-RV63g; the real code (bundle 85a258df5e5f) 38 of 38 in the same run
const L=require('../lib');const R=require('../drive/review');
const GEOS=(process.env.CT_G494_GEOS||'w820h1180,w1180h820,w820h1180r,w1180h820r,w1080h810,kunal761,w812h375r').split(',').filter(Boolean);
const SHOT=process.env.CT_G494_SHOT||process.env.CT_SHOTS||'';   // where its pictures go: this gate's own folder (then drawn at twice the size), else the run's
const SEVEN=/^w(820h1180|1180h820)r?$/,FOUR=/^(w1080h810|w812h375r)$/;
const INS={w820h1180r:'24,20',w1180h820r:'24,20',w812h375r:'0,21,47,47'};
const KEY=/^Next key moment \(\d+\)$/;const ROW=[/^First move$/,/^Previous move$/,KEY,/^Analyze this position$/,/^Flip board$/,/^Next move$/,/^Last move$/];const ROW4=[/^First move$/,/^Previous move$/,/^Next move$/,/^Last move$/];
// the board before this change, left, top and width, measured on bundle d4ead72499e2 (b18-int d40deac3) on 23 Dec 2026, the same game at the same move
// RE-KEYED batch 18 LY37 (B20; his A on question 282, 'yes, one rule for every screen with a board on an upright iPad'; gate 591): upright it was 78 and, from the icon, 816 wide at 96
const BOARD={w820h1180:[0,226,820],w1180h820:[3,0,820],w820h1180r:[0,226,820],w1180h820r:[3,24,776]};
const read=()=>{const f=(x)=>Math.round(x*100)/100;const nm=(e)=>(e.getAttribute('aria-label')||e.getAttribute('title')||e.innerText||'').replace(/\s+/g,' ').trim();
  const vis=(e)=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!=='hidden'&&s.opacity!=='0'&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>1&&getComputedStyle(d).visibility!=='hidden').sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];const b=g&&g.getBoundingClientRect();
  const btn=[...document.querySelectorAll('button')].filter(vis).map(e=>{const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {n:nm(e),l:f(r.left),t:f(r.top),r:f(r.right),b:f(r.bottom),w:f(r.width),h:f(r.height),owns:!!h&&(h===e||e.contains(h)),strip:!!e.closest('[data-ct="strip-row"]')};});
  const rc=document.querySelector('[data-ct="rev-compact"]');
  return {vw:innerWidth,vh:innerHeight,board:b?{l:f(b.left),t:f(b.top),w:f(b.width)}:null,btn,ply:rc?+rc.getAttribute('data-ply'):null,plies:rc?+rc.getAttribute('data-plies'):null,summary:!!document.querySelector('[data-ct="rev-summary"]')};};
const near=(a,b,t)=>Math.abs(a-b)<=t;
// the line of buttons that holds 'First move' (the lowest one of that name): every button on it, left to right
const line=(m)=>{const F=m.btn.filter(x=>/^First move$/.test(x.n)).sort((a,b)=>b.t-a.t)[0];return F?m.btn.filter(x=>near(x.t+x.h/2,F.t+F.h/2,6)).sort((a,b)=>a.l-b.l):[];};
L.run(async()=>{
  R.shareAnalysis(true);
  for(const geo of GEOS){const P=geo+' ';const r=/r$/.test(geo);const ins=(INS[geo]||'0,0').split(',').map(Number);
    const b=await L.launch(Object.assign(L.geoOpts({geo:r?geo.slice(0,-1):geo,name:'494-'+geo,store:{ct_pool:'3'}}),process.env.CT_G494_SHOT?{dpr:2}:{},r?{realInsets:INS[geo]}:{}));await b.open();
    const look=()=>b.page.evaluate(read);let m=null;try{await R.states['moves-ply10'](b);await b.settle(900);m=await look();}catch(e){L.note(P+'review: '+String(e.message||e).slice(0,140));}
    L.say(!!m&&!!m.board&&m.ply===10&&m.plies===33&&!m.summary,P+'TC-RV63a DENOMINATOR Review is up at move '+(m&&m.ply)+' of '+(m&&m.plies)+' with its board'+(m&&m.board?' ('+m.board.w+' wide at '+m.board.l+', '+m.board.t+')':''),{btn:m&&m.btn.map(x=>x.n)});
    if(!m||!m.board){L.say(b.errs.length===0,P+'TC-RV63h zero app errors ('+b.errs.length+')',b.errs.slice(0,3));await b.close();continue;}
    if(SHOT)await b.page.screenshot({path:SHOT+'/494-'+geo+'.png'}).catch(()=>{});
    const row=line(m),names=row.map(x=>x.n);const tap=async(re,ms)=>{const x=(await look()).btn.filter(q=>re.test(q.n)&&!q.strip).sort((a,c)=>c.t-a.t)[0];if(!x)return false;await b.page.mouse.click(x.l+x.w/2,x.t+x.h/2);await b.settle(ms||550);return true;};
    const sheet=async()=>{await b.tapCt('rev-more',650).catch(()=>{});return look();};
    const shape=(want)=>{const bad=[];if(names.length!==want.length)bad.push(names.length+' buttons on the line');want.forEach((re,i)=>{if(!names[i]||!re.test(names[i]))bad.push('place '+(i+1)+' is '+(names[i]||'empty'));});
      row.forEach((x,i)=>{if(!(x.w>=44-0.05&&x.h>=44-0.05))bad.push(x.n+' '+x.w+' x '+x.h);if(!x.owns)bad.push(x.n+' is covered');if(!(x.l>=-0.5&&x.r<=m.vw+0.5&&x.b<=m.vh-ins[1]+0.5))bad.push(x.n+' runs off the screen');if(i&&x.l<row[i-1].r-0.05)bad.push(x.n+' over '+row[i-1].n);});return bad;};
    if(SEVEN.test(geo)){
      const bad=shape(ROW);L.say(bad.length===0,P+'TC-RV63b the seven buttons of the phone stand in one row, 44 or more each: '+row.map(x=>x.n+' '+x.w+' x '+x.h).join(', ')+(bad.length?' - '+bad.slice(0,5).join('; '):''),{bad});
      const twice=ROW.map(re=>[re.source.replace(/[\\^$]/g,''),m.btn.filter(x=>re.test(x.n))]).filter(([,a])=>a.length!==1);const round=m.btn.filter(x=>/^Analyze/.test(x.n));
      L.say(twice.length===0&&round.length===1,P+'TC-RV63c there is one of each on the screen'+(twice.length?': '+twice.map(([n,a])=>a.length+' of '+n+(a.length?' ('+a.map(x=>x.w+' x '+x.h+' at '+x.l).join(', ')+')':'')).join('; '):'')+(round.length!==1?'; '+round.length+' named Analyze':''),{twice});
      // d: what each does. The walk starts at move 10
      const say=[],wrong=[];const step=async(re,want,what)=>{const ok=await tap(re);const z=await look();const good=ok&&(typeof want==='function'?want(z):z.ply===want);say.push(what+' '+z.ply);if(!good)wrong.push(what+(ok?' went to '+z.ply:' is not there'));return z;};
      await step(/^Last move$/,33,'Last');await step(/^Previous move$/,32,'Previous');await step(/^First move$/,0,'First');await step(/^Next move$/,1,'Next');const k=await step(KEY,(z)=>z.ply>1,'the star');
      const f0=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];return (g.innerText||'').replace(/\s+/g,'').slice(0,3);});
      await tap(/^Flip board$/,700);const f1=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];return (g.innerText||'').replace(/\s+/g,'').slice(0,3);});
      if(f0===f1)wrong.push('Flip left the board as it was ('+f0+')');say.push('Flip '+f0+' to '+f1);await tap(/^Flip board$/,700);
      const an=await tap(/^Analyze this position$/,900);const z1=await look();const inAna=z1.btn.some(x=>/^(Take back the last move|.*Undo)$/.test(x.n))&&z1.btn.some(x=>/^(Back to the game|.*Exit analysis)$/.test(x.n));if(!an||!inAna)wrong.push('Analyze did not open the analysis board');
      if(inAna)await tap(/^(Back to the game|.*Exit analysis)$/,800);const z2=await look();if(z2.ply!==k.ply||!line(z2).some(x=>/^Flip board$/.test(x.n)))wrong.push('Exit did not come back to move '+k.ply);say.push('Analyze and back '+z2.ply);
      L.say(wrong.length===0,P+'TC-RV63d each button does what it says: '+say.join(', ')+(wrong.length?' - '+wrong.join('; '):''),{wrong});
      await tap(/^First move$/);const s=await sheet();const ap=s.btn.find(x=>/^Auto-play$/.test(x.n));let went=null;if(ap){await b.page.mouse.click(ap.l+ap.w/2,ap.t+ap.h/2);await b.settle(3200);went=(await look()).ply;}
      L.say(!names.some(n=>/^(Auto-play|Pause)$/.test(n))&&!!ap&&ap.h>=44-0.05&&ap.w>=44-0.05&&ap.owns&&went>0,P+'TC-RV63e Auto-play is in the More sheet, not the row: '+(ap?ap.w+' x '+ap.h+', and from the start it plays on to move '+went:'no Auto-play in the sheet'),{sheet:s.btn.map(x=>x.n).slice(0,30)});
      const w=BOARD[geo];L.say(near(m.board.l,w[0],0.5)&&near(m.board.t,w[1],0.5)&&near(m.board.w,w[2],0.5),P+'TC-RV63f the board is where it was and as big: '+[m.board.l,m.board.t,m.board.w].join(', ')+' (before: '+w.join(', ')+')',{board:m.board});
    }else if(geo==='kunal761'){const bad=shape(ROW);L.say(bad.length===0,P+'TC-RV63g his phone upright has the same seven: '+names.join(', ')+(bad.length?' - '+bad.slice(0,4).join('; '):''),{bad});}
    else{const bad=shape(ROW4);const an=m.btn.filter(x=>/^Analyze this position$/.test(x.n));const s=await sheet();const st=s.btn.filter(x=>KEY.test(x.n)),ap=s.btn.filter(x=>/^Auto-play$/.test(x.n));
      L.say(bad.length===0&&an.length===1&&st.length===1&&ap.length===1,P+'TC-RV63g the narrow column keeps its four, the round Analyze, and the star and Auto-play in the sheet: '+row.map(x=>x.n+' '+x.w).join(', ')+'; Analyze '+an.length+', the star '+st.length+', Auto-play '+ap.length+(bad.length?' - '+bad.slice(0,4).join('; '):''),{bad});}
    L.say(b.errs.length===0,P+'TC-RV63h zero app errors ('+b.errs.length+')',b.errs.slice(0,3));await b.close();}
},'494-ipad-review-has-the-phones-button-row');
