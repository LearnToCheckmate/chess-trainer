'use strict';
// gates/regress/475-every-control-reaches-44-points.js - THE CONTROLS THE APP AUDIT NAMED TAKE A TAP OVER 44 POINTS. TC-LY31a..k.
//
// WHY [batch 18 #557 B8, LY31; jobs/every-control-reaches-44-points-2026-12-23, his answer B on question 267; the app audit's A1-10, A2-08, A2-11, A3-10, A5-10 and A7-13;
// US-R286]: his rule is that every control takes a tap over 44 points. These did not: on an iPad Home's Look and feel button (30 tall) and coach line (40); the Strength slider
// (16); in a Coach mode game each move of the moves row (16); in Review held sideways and on an iPad the move's name and the 'why' pill beside it (23 and 27); in a lesson the
// lines under 'How does White reply?' (33; 'Other ways this can go' since batch 18 LS37) and the Learned card's Keep going (35); on the four legal pages Back to app (26) and the links at the foot (23). With them the small
// buttons of Friends, Play nearby and Tournaments (25 to 40), which only a signed-in player sees.
//
// THE READING is gates/drive/drawn.js (window.__ctDrawn, on every page the harness opens): a word's size as it is drawn, scaled boxes counted, and a control's reach.
// WHAT "REACH" IS HERE: from the middle of the drawn control outwards, half a point at a time, as long as the topmost thing under the point is the control itself - the box a
// finger meets, its padding and the app's unseen tap area counted, whatever covers it not. It is not the drawn box: each line prints both. In the moves row of a Coach mode
// game a point counts when a click there OPENS THE NOTE SHEET, on whichever of the row's own elements it lands.
// SIZES: his phone (kunal761, R19), 320x568 (se), his phone held sideways with its real insets (812x375, 0,21,47,47), an iPad upright (820x1180) and, for Home's two rows,
// a computer (1280x800).
// THE ENGINE BRANCH, STATED: ct_pool '3', so Review reads its paste on the pooled path; every line here reads boxes and taps, never a grade.
// EVERY CONTROL IS FOUND BY ITS WORDS, or by a hook older than this job - never by a class or a hook the job adds (#432), so the tree before is read for what it draws.
//
//  TC-LY31a HOME: Look and feel and the coach line, at five sizes.
//  TC-LY31n HOME ON AN IPAD AND A COMPUTER: the coach line is DRAWN 44 tall too, and nothing else moved for it - the room from the tiles to the foot row is what it was,
//           the line reaching into the gaps round it. [batch 18 B8, the orchestrator's look at the finished screens beside his pictures, 24 Dec 2026]
//  TC-LY31b NEW GAME: Scan with camera and Upload a photo (43 drawn; they reached 44 already, by A11Y-15 - a line that holds it). Since batch 18 SC4 they are the owner's
//           account's alone, so this one line is read with the developer stand-in on.
//  TC-LY31c CHOOSE YOUR OPPONENT: the Strength slider is 44 tall to a finger, and a press 18 above and 18 below its line moves it.
//  TC-LY31d COACH MODE: the moves row is one target at least 44 tall: a tap anywhere on it opens Note on a move, a tap on a move opens it on THAT move, and
//           the board has not moved. (Sideways the evaluation graph stands in its place, and with the graph switched off the row is there: both are read.)
//  TC-LY31e REVIEW, sideways and on the iPad: the move's name and the pill beside it; the three best moves under them keep their own 44.
//  TC-LY34a..c THE STRIP OF MOVES in Review, on an iPad both ways round, sideways and on his phone: how far over and under a move a tap still puts THAT move on the board (44 or more),
//           and a press of the mouse at both edges of a 44 tall box on the moves beside the current one. LY34 was filed from this gate's own list, which knew only the move's box and
//           said 36 on an iPad and 42 sideways; the strip's two clear bands (#555, gate 325) hand a tap on to the move, and a finger has 47 and 53. The app did not change.
//  TC-LY31f A LESSON'S MORE SHEET: each line under 'Other ways this can go', and none covers another's.
//  TC-LY31g TACTICS AND STRATEGY: the two tabs, on both tabs (28 drawn; the line holds what they reach).
//  TC-LY31h THE LEARNED CARD: Keep going.
//  TC-LY31i THE FOUR LEGAL PAGES: Back to app and every link at the foot, none covering another's.
//  TC-LY31j FRIENDS, PLAY NEARBY, TOURNAMENTS, signed in on a stand-in: every button and every box to type in.
//  TC-LY31m EVERY OTHER CONTROL of the screens above that a finger can meet takes 44 too, but the few named in STAY, each with its reason (WB6, B5: this was a note, and the
//           New game sheet stood here drawn at 76 in a hundred with Start game at 33 while the gate was green).
//  TC-LY31k THE BOARD IS WHERE IT WAS AND AS BIG: its place and size in every state above that has one, against the tree before; and no text of a control named here is cut
//           or under 12 points.
// KNOW ITS LIMIT: Chromium's hit test and a mouse, not a finger; an iPhone's own handle for a slider is not driven (the handle here is the app's, 44 by 44 on every browser).
// CT_G475_BLOCKS=<home,setup,coach,review,strip,lesson,legal,people> and CT_G475_GEOS=<a,b> narrow the run (a scoped run is never the whole gate).
// SELECTOR-OPENED: more-sheet reading=presence the sheet More opens; missing, the coach lines read no note
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=96 red=8 scope=trial:705444f19c36 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/every-control-reaches-44-points-2026-12-23.json, break the-slider-is-16-tall-again: the audit's A2-08 put back: the Strength slider answers a finger over 16 points, and a press 18 above or below its line does nothing - red: TC-LY31c; the real code (bundle 50bca43b8c08) 96 of 96 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=96 red=8 scope=trial:25ce7c1f21b0 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/every-control-reaches-44-points-2026-12-23.json, break only-the-move-itself-opens-its-note: the audit's A2-11 put back: in a Coach mode game only the letters of a move open its note, 16 points tall, and the rest of the moves row does nothing - red: TC-LY31d; the real code (bundle 50bca43b8c08) 96 of 96 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=96 red=2 scope=trial:2c03047395b5 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/every-control-reaches-44-points-2026-12-23.json, break the-pill-cuts-its-tap-area-off: the 'why' pill beside the move clips what hangs out of it again, so the unseen tap area round it is cut off and it answers over 27 points - red: TC-LY31e; the real code (bundle 50bca43b8c08) 96 of 96 in the same run
const L=require('../lib');const H=require('../drive/home');const P=require('../drive/play');const D=require('../drive/lesson');const R=require('../drive/review');const {foldLesson}=require('../drive/bubble');
// ── TWO SCREENS AT A TIME [batch 18 QA51, #557] ── this gate read 419 s when it last ran: some forty browsers one after another, nearly all of it fixed settles with the machine
// idle. Each screen at each size goes on gates/drive/stage.js now, two wide, in the order they always ran in, through the same steps and settles, and the Opera Game of the
// Review blocks is analysed once and shared (drive/review.js shareAnalysis: no line here reads a grade). New game's two browsers are open one after the other, not side by side,
// so there are never more than two on the machine. The list at the foot is printed when every screen has ended. No L.say line and no wait is changed. CT_STAGE_SERIAL=1 drives
// one screen at a time, as it was.
const ST=require('../drive/stage')(L,{width:2});R.shareAnalysis();
const pick=(env,all)=>{const w=(process.env[env]||'').split(',').filter(Boolean);return w.length?all.filter(x=>w.includes(x)):all;};
const BLOCKS=pick('CT_G475_BLOCKS',['home','setup','coach','review','strip','lesson','legal','people']);
const SIZES={kunal761:{geo:'kunal761'},se:{geo:'se'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47'},w820h1180:{geo:'w820h1180'},w1180h820:{geo:'w1180h820'},w1280h800:{geo:'w1280h800'}};
const GEOS=pick('CT_G475_GEOS',Object.keys(SIZES));
const at=(...g)=>g.filter(x=>GEOS.includes(x));
const WANT=43.5;   // 44 less the half point the walk steps by

// the board of each state on the tree before (b18-int 9e571623, bundle 4d7d0f2db1ce), by size: left, top, width - read by this gate's own first run, 23 Dec 2026
const BOARD_WAS={
  // his phone and 320x568: read by the whole gate on the combined tree 33ed3208 (bundle 5bce47720adb), 23 Dec 2026
  kunal761:{'a Coach mode game':[0,226,375],'Review at 7.Qb3':[0,225.5,375],'the Italian Game':[0,225.9,375],Tactics:[0,226,375]},
  se:{'a Coach mode game':[0,125,320],'Review at 7.Qb3':[0,58,320],'the Italian Game':[0,144.1,320],Tactics:[0,138,320] /* RE-KEYED batch 18 LY33's red (B13, Thu 24 Dec 2026; gate 493 TC-LY33e and i): 132 until Tactics gave up the 6 points its fit kept over a tab bar that is no longer drawn; its board stands where Puzzles' does at this size, 138 (trial d5f5acdcce2e) */},
  w812h375:{'a Coach mode game':[50,0,375],'Review at 7.Qb3':[50,0,375],'the Italian Game':[50,0,375],Tactics:[50,0,375] /* RE-KEYED batch 18 TS11 (B14, 24 Dec 2026; gate 543 TC-TS11q): 47 until Tactics' board stood 3 inside the left strip as the other three do */},
  'w812h375 with the graph switched off':{'a Coach mode game':[50,0,375]},
  w820h1180:{'a Coach mode game':[0,226,820],'Review at 7.Qb3':[0,226,820] /* RE-KEYED batch 18 LY37 (B20; his A on question 282, gate 591): 78 until Review on an upright iPad took its own top row and its board the place every other board has */,'the Italian Game':[0,225.9,820],Tactics:[0,226,820]},
  w1180h820:{'Review at 7.Qb3':[3,0,820]}};   // this one read at b8-pz19 6d0141a0, bundle d970bc6b2d95

// ── reads, in the page ──
// each target: k its name in the lines; q a list of selectors; re the words (its text or its label) when a selector is not enough; nth which of several
const READ=(targets)=>{
  const vis=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none')return false;}return true;};
  const say=e=>((e.innerText||'').replace(/\s+/g,' ').trim());const r1=v=>Math.round(v*10)/10;
  const SE=document.scrollingElement||document.documentElement;
  const scrollers=e=>{const out=[];for(let x=e.parentElement;x&&x!==document.documentElement;x=x.parentElement){const c=getComputedStyle(x);if(/auto|scroll/.test(c.overflowY)&&x.scrollHeight>x.clientHeight+1)out.push(x);}out.push(SE);return out;};
  // bring it into the middle of what scrolls under a finger; a box no finger can scroll is left as it is
  const bring=e=>{for(const s of scrollers(e)){const q=e.getBoundingClientRect();const v=s===SE?{top:0,bottom:innerHeight}:s.getBoundingClientRect();const lo=Math.max(0,v.top),hi=Math.min(innerHeight,v.bottom);if(q.top<lo+30||q.bottom>hi-30)s.scrollTop+=(q.top+q.height/2)-(lo+hi)/2;}};
  const out=[];
  for(const t of targets){
    const re=t.re?new RegExp(t.re,'u'):null;const all=[...document.querySelectorAll(t.q)].filter(vis).filter(e=>!re||re.test(say(e))||re.test(e.getAttribute('aria-label')||''));
    const list=t.all?all:[all.sort((a,b)=>{const p=a.getBoundingClientRect(),q=b.getBoundingClientRect();return p.width*p.height-q.width*q.height;})[t.nth||0]].filter(Boolean);
    if(!list.length)out.push({k:t.k,found:false});
    for(const e of list){bring(e);const q=e.getBoundingClientRect(),m=__ctDrawn.reach(e);const cs=getComputedStyle(e);
      // its words: the smallest type it paints, and whether a box of its own cuts them
      let fs=99,cut=null;const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!/\S/.test(n.data)||!vis(n.parentElement))continue;fs=Math.min(fs,__ctDrawn.px(n.parentElement));
        const rg=document.createRange();rg.selectNodeContents(n);for(const k of rg.getClientRects())if(k.right>q.right+0.6||k.left<q.left-0.6||k.bottom>q.bottom+1.5||k.top<q.top-1.5)cut=n.data.trim().slice(0,24);}
      if(e.tagName!=='INPUT'&&cs.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+1)cut=cut||'ellipsis';
      out.push({k:t.all?(t.k+' '+(say(e)||e.getAttribute('aria-label')||e.getAttribute('placeholder')||e.type||'?').slice(0,30)):t.k,found:true,...m,fs:fs===99?null:r1(fs),cut});}
  }
  return out;};
// what stays under 44, by name, each with its reason: anything else under 44 on a screen this gate opens is red (TC-LY31m; a note until the final read of 23 Dec 2026)
const STAY=[
  {re:/^(O-O(-O)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?)[+#]?$/,why:'a move in a row of moves: in a Coach mode game the whole row takes its tap, for the nearest move and 44 tall (TC-LY31d); in the strip of Review it is 44 tall and as wide as its letters (TC-LY34b)'},
  {re:/^\[eval-graph-dot\]/,why:'a marked point on the graph of a review, which is one target as wide as the board: a tap beside a point opens the move that stands there (RV59, gate 482)'}];
const LISTED=[];
const show=(m)=>m.found?(m.w+'x'+m.h+' drawn, '+m.rw+'x'+m.rh+' to a finger'):'not found';
// one line for each control: found, met at its middle, 44 tall and 44 wide to a finger, its words whole and 12 points or more
function reach(id,tag,list,o){const wide=!(o&&o.tall);
  for(const m of list){LISTED.push([id,tag,m.k,m.found?m.w+'x'+m.h:'-',m.found?m.rw+'x'+m.rh:'-']);
    L.say(!!m.found&&m.met&&m.rh>=WANT&&(!wide||m.rw>=WANT),'TC-LY31'+id+' '+tag+' '+m.k+' takes a tap over 44 points'+(wide?'':' of height')+' ('+show(m)+')',m);
    if(m.found)L.say(!m.cut&&(m.fs==null||m.fs>=12),'TC-LY31k '+tag+' '+m.k+': its words are whole and '+(m.fs==null?'it has none of its own':m.fs+' points'),{cut:m.cut,fs:m.fs});}}
async function boardIs(b,tag,st){const g=await b.board();const v=g&&[g.x,g.y,g.w].map(x=>Math.round(x*10)/10);const w=(BOARD_WAS[tag]||{})[st];LISTED.push(['k',tag,'board, '+st,v?v.join(' '):'-','-']);
  if(!w){L.note('TC-LY31k '+tag+' '+st+': the board is at '+(v&&v.join(' '))+' (left, top, width) - no number of the tree before to hold it to');return;}
  L.say(!!v&&v.every((x,i)=>Math.abs(x-w[i])<=0.6),'TC-LY31k '+tag+' '+st+': the board is where it was and as big (left, top, width '+(v&&v.join(' '))+', it was '+w.join(' ')+')',{is:v,was:w});}
// every control on the screen a finger can meet at its middle, and those that take a tap over less than 44 points either way
const CENSUS=()=>__ctDrawn.small(43.5);
async function census(b,tag,least){const c=await b.page.evaluate(CENSUS);for(const x of c.small)LISTED.push(['ALL',tag,(x.ct?'['+x.ct+'] ':'')+x.n,x.d,x.r]);const id=x=>(x.ct?'['+x.ct+'] ':'')+x.n;
  const stay=c.small.filter(x=>STAY.some(s=>s.re.test(id(x)))),bad=c.small.filter(x=>!stay.includes(x));
  L.say(c.n>=(least||2)&&bad.length===0,'TC-LY31m '+tag+': every control on the screen a finger can meet ('+c.n+') takes a tap over 44 points both ways'+(stay.length?', but the '+stay.length+' this gate names with a reason ('+[...new Set(stay.map(x=>x.n+' '+x.r))].slice(0,6).join('; ')+')':'')+(bad.length?' - NOT '+bad.slice(0,8).map(x=>id(x)+' '+x.r).join('; '):''),bad.slice(0,12));}
const guard=async(id,tag,f)=>{try{await f();return true;}catch(e){L.say(false,'TC-LY'+(/^3/.test(id)?id:'31'+id)+' '+tag+' DENOMINATOR the screen is up ('+String(e&&e.message||e).split('\n')[0].slice(0,160)+')');return false;}};
const open=async(g,name,o)=>{const b=await L.launch(L.geoOpts(Object.assign({name:'g475-'+name+'-'+g,dev:false,store:{ct_pool:'3'}},SIZES[g],o||{})));if(o&&o.init)await b.ctx.addInitScript(o.init);await b.open();return b;};
const errs=(b,tag,what)=>L.say(b.errs.length===0,'TC-LY31 '+tag+' '+what+': zero app errors',b.errs.slice(0,3));

// ── home ──
// TC-LY31n: from the words under the lower tiles to the foot row, in the column's own points, on the tree before the line was drawn 44 (b18-int 4f1de103): the tile's empty foot of 10, the line's 39, and 18 under it on an iPad held
// upright, 12 in the low column of an iPad held sideways and of a computer
// RE-KEYED [batch 18 B60, for WB6's 06a4edc6]: it was read from the lower edge of the tiles' tap boxes, 57 and 51. There the line lay 2.5 over those boxes, and since then the two tiles end 2.5 higher and it lies on nothing: that
// is room in their empty foot, and nothing that is drawn moved. So it is read from what is drawn, the tiles' own words, and the line may not lie over a tile's tap box again.
const ROOM={w820h1180:67,w1180h820:61,w1280h800:61};
async function home(g){const b=await open(g,'home');await guard('a',g,async()=>{await H.states['home'](b);await b.settle(500);
    /* RE-KEYED batch 18 B8: since WB6 the line gives its place where Home has no room for it - a new player's Home at 320x568 - and the foot row carries the coach's door, by the same tap; so there the door is read, and nowhere else may the line be gone */
    const door=await b.page.evaluate(()=>!!document.querySelector('[data-ct="home-coach-door"]')),line={k:'the coach line',q:'button',re:'^\\u{1F393} .* (open|PRO)$'};
    reach('a',g,await b.page.evaluate(READ,[(door&&g==='se')?{k:'the coach\'s door, where the line has no place',q:'[data-ct="home-coach-door"]',re:'Coach'}:line,{k:'Look and feel',q:'button',re:'^Look and feel$'}]));await census(b,g+' Home');
    if(ROOM[g]){const c=await b.page.evaluate(()=>{const B=[...document.querySelectorAll('[data-ct="home-col"] button')].filter(e=>{const q=e.getBoundingClientRect();return q.width>2&&q.height>2;}),l=B.find(e=>/^\u{1F393}/u.test((e.innerText||'').trim())),t=B.filter(e=>/^(Review|Play)$/m.test(e.innerText||'')),f=document.querySelector('[data-ct="home-footrow"]');if(!l||t.length<2||!f)return null;
        const z=__ctDrawn.scale(l),q=l.getBoundingClientRect(),low=(L)=>Math.max(...L.map(e=>e.getBoundingClientRect().bottom)),up=low(t.map(e=>e.lastElementChild)),box=low(t),r1=v=>Math.round(v*10)/10;return {h:r1(q.height),z:Math.round(z*1000)/1000,room:r1((f.getBoundingClientRect().top-up)/z),above:r1((q.top-up)/z),below:r1((f.getBoundingClientRect().top-q.bottom)/z),over:r1((box-q.top)/z),words:t.map(e=>(e.lastElementChild.textContent||'').trim())};});
      L.say(!!c&&c.words.every(Boolean)&&c.h>=43.9&&Math.abs(c.room-ROOM[g])<=0.7&&c.over<=0.1,'TC-LY31n '+g+' the coach line is drawn '+(c&&c.h)+' tall (44 or more; Home is drawn at '+(c&&c.z)+'), and the room from the words under the tiles to the foot row is '+(c&&c.room)+', the '+ROOM[g]+' it was ('+(c&&c.above)+' over the line, '+(c&&c.below)+' under it); over the tiles\' tap boxes it lies '+(c&&c.over)+' (0 or less)',c);}
    if(g==='w820h1180'||g==='w812h375')await b.shot('557-ly31-home-'+g);});errs(b,g,'Home');await b.close();}

// ── new game and choose your opponent ──
const slider=(b)=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('input[type=range]')].find(x=>x.getBoundingClientRect().width>1);if(!e)return null;const q=e.getBoundingClientRect();return {v:+e.value,min:+e.min,max:+e.max,l:q.left,r:q.right,cy:q.top+q.height/2};});
// batch 18 SC4 (jobs/gemini-serves-the-owners-account-only-2026-12-23; his answers 281 A and 292 A): the two scan buttons are drawn for the owner's account alone, so the player's
// New game (dev:false, as every launch here) no longer has them and line b reads them where they are - in a launch of its own with the harness's developer stand-in, which is his
// account. The player's New game keeps its count of every control. That a player has neither button is gate 569's.
async function setup(g){
  {const o=await open(g,'setup-owner',{dev:true});await guard('b',g,async()=>{await P.states['setup'](o);await o.settle(400);
    reach('b',g,await o.page.evaluate(READ,[{k:'Scan with camera',q:'button',re:'Scan with camera$'},{k:'Upload a photo',q:'button',re:'Upload a photo$'}]));});errs(o,g,'New game on the owner\'s account');await o.close();}
  const b=await open(g,'setup');
  await guard('b',g,async()=>{await P.states['setup'](b);await b.settle(400);await census(b,g+' New game');});
  await guard('c',g,async()=>{await P.tapBtn(b,/^Computer$/,500);await b.page.locator('[data-ct="bot-row"]').waitFor({state:'visible',timeout:8000});await b.settle(300);
    const m=await b.page.evaluate(READ,[{k:'the Strength slider',q:'input[type=range]'}]);reach('c',g,m);await census(b,g+' Choose your opponent');await b.shot('557-ly31-strength-'+g);
    const s=await slider(b);const got=[];
    if(s){for(const [dy,f] of [[-18,0.25],[18,0.75]]){await b.page.mouse.click(s.l+(s.r-s.l)*f,s.cy+dy);await b.settle(250);const n=await slider(b);got.push(n&&n.v);}}
    L.say(!!s&&got[0]!=null&&got[0]<s.min+(s.max-s.min)*0.4&&got[1]>s.min+(s.max-s.min)*0.6,'TC-LY31c '+g+' a press 18 above the line at a quarter of it, then one 18 below at three quarters, sets the strength ('+(s&&s.v)+' to '+got.join(', then ')+')',{s,got});});
  errs(b,g,'New game');await b.close();}

// ── a coach mode game ──
// what a click at each point does, asked in the page with the click a finger's tap ends in: the move the note sheet opens on, or null. A point outside the moves panel is not
// clicked (the board or a button is under it): it opens no note
const NOTES=async(pts)=>{const wait=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const out=[];
  for(const [x,y] of pts){const h=document.elementFromPoint(x,y);if(!h||!h.closest('[data-ct="moves-panel"]')){out.push(null);continue;}
    h.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y,view:window}));await wait();
    const s=document.querySelector('[data-ct="coach-note-sheet"]');const on=s&&s.querySelector('[data-on="1"]');out.push(s?+((on||{getAttribute(){return 0;}}).getAttribute('data-ply')):null);
    if(s){const c=s.querySelector('[data-ct="coach-note-cancel"]');if(c)c.click();await wait();}}
  return out;};
// how far from the middle of a move, one way, a tap still opens the note on it: 4 points at a time, then half points between the last that did and the first that did not
const FAR=async(b,x,y,dir,ply)=>{const c=await b.page.evaluate(NOTES,Array.from({length:14},(_,i)=>[x,y+dir*i*4]));let n=0;while(n<c.length&&c[n]===ply)n++;if(!n)return -1;const a=(n-1)*4;
  const f=await b.page.evaluate(NOTES,Array.from({length:7},(_,i)=>[x,y+dir*(a+(i+1)*0.5)]));let k=0;while(k<f.length&&f[k]===ply)k++;return a+k*0.5;};
const MOVES=()=>{const ps=[...document.querySelectorAll('[role=button][aria-label^="Note on "]')].filter(e=>e.getBoundingClientRect().width>1);if(!ps.length)return null;
  let box=ps[0].parentElement;while(box&&!/auto|scroll/.test(getComputedStyle(box).overflowY)&&!/auto|scroll/.test(getComputedStyle(box).overflowX))box=box.parentElement;const pn=ps[0].closest('[data-ct="moves-panel"]');
  const R0=q=>({l:q.left,t:q.top,r:q.right,b:q.bottom,w:q.width,h:q.height});
  return {mv:ps.map(e=>({n:e.getAttribute('aria-label'),...R0(e.getBoundingClientRect())})),box:box?{...R0(box.getBoundingClientRect()),sh:box.scrollHeight,ch:box.clientHeight,ox:getComputedStyle(box).overflowX,oy:getComputedStyle(box).overflowY}:null,panel:pn?R0(pn.getBoundingClientRect()):null};};
async function coach(size,off){const g=size+(off?' with the graph switched off':'');const b=await open(size,'coach',off?{store:{ct_pool:'3',ct_evalgraph:'0'}}:null);
  await guard('d',g,async()=>{await P.states['setup'](b);await b.page.locator('[data-ct="setup-coach"]').last().click();await b.settle(250);await P.pickBot(b,'Pip');await P.tapStart(b,900);await P.ensureMovesShown(b);
    await b.move('e2','e4',0);await P.waitPlies(b,2);await b.settle(600);await boardIs(b,g,'a Coach mode game');await census(b,g+' a Coach mode game');
    const sheet=await P.movesSheet(b);if(sheet)await P.tapBtn(b,/^Moves$/,500);
    const m=await b.page.evaluate(MOVES);
    if(size==='w812h375'&&!off){L.say(!m,'TC-LY31d '+g+' held sideways a game against the computer has no moves row, so there is no small target there (More has Note on a move)',m);return;}
    L.say(!!m&&m.mv.length===2&&m.mv[0].n==='Note on e4','TC-LY31d '+g+' DENOMINATOR the moves row holds the two moves played ('+(m&&m.mv.map(x=>x.n).join(', '))+')',m);if(!m)return;
    // the row's own height to a finger, up and down through the first move, and how far each way the note opens on that same move
    const a=m.mv[0],ax=(a.l+a.r)/2,ay=(a.t+a.b)/2;const up=await FAR(b,ax,ay,-1,1),dn=await FAR(b,ax,ay,1,1);const tall=up<0||dn<0?0:up+dn;
    LISTED.push(['d',g,'Note on e4',Math.round(a.w*10)/10+'x'+Math.round(a.h*10)/10,'- x '+tall]);
    L.say(tall>=WANT,'TC-LY31d '+g+' over the first move the moves row takes a tap at least 44 tall: "Note on e4" opens from '+up+' above its middle to '+dn+' below it ('+tall+' points; the move is drawn '+a.w.toFixed(1)+'x'+a.h.toFixed(1)+', the list '+(m.box&&m.box.h.toFixed(1))+' tall in a panel of '+(m.panel&&m.panel.h.toFixed(1))+')',{up,dn,box:m.box,panel:m.panel});
    // a tap on each move opens its own note
    const each=await b.page.evaluate(NOTES,m.mv.map(x=>[(x.l+x.r)/2,(x.t+x.b)/2]));
    L.say(each.every((v,i)=>v===i+1),'TC-LY31d '+g+' a tap on a move opens the note on that move ('+each.join(', ')+')',each);
    // anywhere along the row, 44 wide steps from its left to its right end
    const bx=m.box||m.panel;const row=[];for(let x=bx.l+6;x<bx.r-4;x+=22)row.push([x,ay]);const any=await b.page.evaluate(NOTES,row);
    L.say(row.length>=8&&any.every(v=>v===1||v===2),'TC-LY31d '+g+' anywhere along the row a tap opens Note on a move ('+any.filter(v=>v===1||v===2).length+' of '+row.length+' points, on move '+[...new Set(any)].join(' or ')+')',any);
    // and a real press of the mouse at the top of that reach
    if(up>0){await b.page.mouse.click(ax,ay-up+1);await b.settle(400);const o=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="coach-note-sheet"]');const on=s&&s.querySelector('[data-on="1"]');return on?on.getAttribute('data-ply'):null;});L.say(o==='1','TC-LY31d '+g+' a press of the mouse there opens it too (on move '+o+')',{o});
      if(o){await b.shot('557-ly31-note-'+size+(off?'-off':''));await b.page.locator('[data-ct="coach-note-cancel"]').click();await b.settle(300);}}
    await b.shot('557-ly31-coach-'+size+(off?'-off':''));
    if(sheet&&await P.movesShown(b))await P.tapBtn(b,/^Moves$/,400);
    await boardIs(b,g,'a Coach mode game');});
  errs(b,g,'a Coach mode game');await b.close();}

// ── review: 7.Qb3 of the Opera game, the audit's own move ──
async function review(g){const b=await open(g,'review');const side=g==='w812h375';
  await guard('e',g,async()=>{await R.ensureReview(b,'opera');await R.startReview(b);await R.goPly(b,13);await b.settle(1200);await boardIs(b,g,'Review at 7.Qb3');
    const x=b.page.locator('[data-ct="rev-side-bubble-close"]');if(await x.count()&&await x.first().isVisible()){await x.first().click();await b.settle(500);}
    const line=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="rev-move-line"]')].find(x=>x.getBoundingClientRect().height>1);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});
    if(line==null){L.note('TC-LY31e '+g+': the move line is in the grade sheet at this size (his q19 C), which is opened for the pill');await R.gradeSheet(b,true);await b.settle(300);}
    const l2=line!=null?line:await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="rev-move-line"]')].find(x=>x.getBoundingClientRect().height>1);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});
    L.say(!!l2&&/Qb3/.test(l2),'TC-LY31e '+g+' DENOMINATOR the move line is up on 7.Qb3 ("'+l2+'")',{l2});
    const T=[];if(side)T.push({k:"the move's name",q:'[role=button]',re:'^Why queen to b3$' /* LS47: a screen reader is given the move in words */});
    T.push({k:'the pill beside it',q:'[data-ct="rev-playout"],[data-ct="rev-best"],[data-ct="rev-missbril"]'});
    const m=await b.page.evaluate(READ,T);reach('e',g,m);await census(b,g+' Review at 7.Qb3');
    if(side){const cards=await b.page.evaluate(READ,[{k:'best move',q:'[data-ct="rev-line-card"]',all:true}]);L.say(cards.length>=1&&cards.every(c=>c.found&&c.met&&c.rh>=WANT),'TC-LY31e '+g+' the best moves under it keep their own 44 ('+cards.map(c=>c.rh).join(', ')+')',cards);
      // the name opens the bubble again at the edge of its reach
      const n=m[0];if(n&&n.found){await b.page.mouse.click(n.x,n.t+1);await b.settle(500);const up=await b.page.locator('[data-ct="rev-side-bubble"]').count();L.say(up>0&&n.rh>=WANT,'TC-LY31e '+g+' a tap at the top edge of that reach opens the sentence again',{up,n});if(up)await x.first().click().catch(()=>{});await b.settle(300);}}
    await b.shot('557-ly31-review-'+g);await boardIs(b,g,'Review at 7.Qb3');});
  errs(b,g,'Review');await b.close();}

// ── LY34: the strip of moves in Review ──
// How far over and under the middle of a move does a tap still put THAT move on the board? The tap is a click sent to whatever is on top at the point, in the page, 4 points at a
// time and then half points. A game of his own from recorded numbers (drive/review ownStore), so no engine is waited for.
// RE-KEYED [#557 LY40, batch 18 B20; jobs/review-on-ipad-sideways-and-computer-2026-12-23, his A on question 285, 'the moves are written once'; gate 594]: on an iPad held sideways
// (w1180h820) the one line strip is not drawn and the full list of moves (rev-list-rows) stands in its place, so there the same three lines read the list: its rows are the moves he
// taps, 44 tall under a finger. The list is brought to the row it reads first, as a finger scrolls it (a row with a sentence under its move is taller than two of the others).
const TAPS=async([i,away,dys])=>{const wait=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const sc=[...document.querySelectorAll('[data-mstrip],[data-ct="rev-list-rows"]')].find(e=>e.getBoundingClientRect().width>1);const row=sc&&(sc.closest('[data-ct="strip-row"]')||sc);if(!row)return null;
  const mv=()=>[...sc.querySelectorAll('[role="button"]')],now=()=>mv().findIndex(e=>e.getAttribute('data-cur')==='1');const out=[];
  /* a tap on the move he is on opens its reason in the white bubble (batch 18 RV64), which stands over the strip on an upright iPad: it is pressed only to come back from another move */
  for(const dy of dys){if(now()!==away){mv()[away].click();await wait();}if(row===sc){const g=sc.getBoundingClientRect(),r=mv()[i].getBoundingClientRect();sc.scrollTop+=(r.top-g.top)-(g.height-r.height)/2;}const q=mv()[i].getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2+dy;const h=document.elementFromPoint(x,y);
    if(!h||!row.contains(h)){out.push(null);continue;}   // the board, a bar or a button is under the point: it is not pressed
    h.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y,view:window}));await wait();out.push(now());}
  return out;};
const STRIP=(at)=>{const sc=[...document.querySelectorAll('[data-mstrip],[data-ct="rev-list-rows"]')].find(e=>e.getBoundingClientRect().width>1);if(!sc)return null;const r1=v=>Math.round(v*10)/10;const list=!sc.hasAttribute('data-mstrip');
  if(list){const c=at==null?sc.querySelector('[data-cur="1"]'):sc.querySelectorAll('[role="button"]')[at];if(c){const q=sc.getBoundingClientRect(),r=c.getBoundingClientRect();sc.scrollTop+=(r.top-q.top)-(q.height-r.height)/2;}}const B=sc.getBoundingClientRect();
  const R0=e=>{const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  return {list,all:sc.querySelectorAll('[role="button"]').length,both:list&&[...document.querySelectorAll('[data-mstrip]')].some(e=>e.getBoundingClientRect().width>1),box:R0(sc),mv:[...sc.querySelectorAll('[role="button"]')].map((e,i)=>({i,n:(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,14),cur:e.getAttribute('data-cur')==='1',...R0(e)})).filter(m=>list?m.t>=B.top-0.5&&m.b<=B.bottom+0.5:m.l>=B.left+12&&m.r<=B.right-12)};};
async function strip(g){const LST=g==='w1180h820',IT=LST?'list':'strip';const b=await L.launch(L.geoOpts(Object.assign({name:'g475-strip-'+g,dev:false,store:R.ownStore({},['wonW'])},SIZES[g])));await b.open();b._ctOwn=['wonW'];
  await guard('34a',g,async()=>{await R.openOwn(b,'wonW',{as:'opera'});await R.startReview(b);await R.goPly(b,13);await b.settle(700);await boardIs(b,g,'Review at 7.Qb3');
    const m=await b.page.evaluate(STRIP);const cur=m&&m.mv.find(x=>x.cur);
    L.say(!!m&&m.list===LST&&!m.both&&(LST?m.all===33:m.mv.length>=3)&&!!cur&&/b3/.test(cur.n),'TC-LY34a '+g+' DENOMINATOR the moves screen is on 7.Qb3 with '+(LST?(m&&m.all)+' moves in the list and no strip beside it, whole on it now':(m&&m.mv.length)+' whole moves in the strip')+' ('+(m&&m.mv.map(x=>x.n).join(' '))+'), drawn '+(m&&m.box.w)+'x'+(m&&m.box.h),m);if(!m||!cur)return;
    await b.shot('557-ly34-strip-'+g);const t=LST?(await b.page.evaluate(STRIP,cur.i+1)).mv.find(x=>x.i===cur.i+1):m.mv.find(x=>x.i===cur.i+1)||m.mv.find(x=>!x.cur);if(!t){L.say(false,'TC-LY34b '+g+' no move beside the current one is whole on the '+IT);return;}
    const far=async(dir)=>{const c=await b.page.evaluate(TAPS,[t.i,cur.i,Array.from({length:9},(_,k)=>dir*k*4)]);let n=0;while(n<c.length&&c[n]===t.i)n++;if(!n)return -1;const a=(n-1)*4;const f=await b.page.evaluate(TAPS,[t.i,cur.i,Array.from({length:7},(_,k)=>dir*(a+(k+1)*0.5))]);let k=0;while(k<f.length&&f[k]===t.i)k++;return a+k*0.5;};
    const up=await far(-1),dn=await far(1),tall=up<0||dn<0?0:up+dn;LISTED.push(['l',g,'the '+IT+', '+t.n,t.w+'x'+t.h,'- x '+tall]);
    L.say(tall>=WANT,'TC-LY34b '+g+' a move in the '+IT+' takes a tap at least 44 tall: '+t.n+' goes on the board from '+up+' above its middle to '+dn+' below it ('+tall+' points; the move is drawn '+t.h+' tall in a '+IT+' of '+m.box.h+')',{up,dn,t,box:m.box});
    // real presses: the top and the bottom edge of a 44 tall box, on the moves before and after
    const got=[];for(const [k,dy] of [[-1,-21.5],[-1,21.5],[1,-21.5],[1,21.5]]){await b.page.evaluate(([i])=>{const sc=[...document.querySelectorAll('[data-mstrip],[data-ct="rev-list-rows"]')].find(e=>e.getBoundingClientRect().width>1);const e=sc.querySelectorAll('[role="button"]')[i];if(e.getAttribute('data-cur')!=='1')e.click();},[cur.i]);await b.settle(600);
      const s=await b.page.evaluate(STRIP,cur.i+k);const c=s.mv.find(x=>x.i===cur.i+k);if(!c){got.push('no move '+k);continue;}const half=LST&&(c.t%1)!==0?Math.sign(dy)*21:dy;/* a row of the list 44 tall from 577.5 to 621.5: 21.5 under its middle is the line between two rows itself */await b.page.mouse.click((c.l+c.r)/2,(c.t+c.b)/2+half);await b.settle(450);const a=await b.page.evaluate(STRIP);const q=a&&a.mv.find(x=>x.cur);got.push(q&&q.i===c.i?'ok':(c.n+' at '+dy+' put '+(q?q.n:'another move')+' on the board'));}
    L.say(got.length===4&&got.every(x=>x==='ok'),'TC-LY34c '+g+' a press of the mouse 21.5 above and 21.5 below the middle of the move before and of the move after puts that move on the board ('+got.join(', ')+')',got);
    await boardIs(b,g,'Review at 7.Qb3');});
  errs(b,g,'the strip of moves');await b.close();}

// ── lessons ──
async function lesson(g){const b=await open(g,'lesson');
  await guard('f',g,async()=>{await D.openLesson(b,'Openings',0);await D.startDemoPaused(b);await boardIs(b,g,'the Italian Game');await D.tapBtn(b,/^More for this lesson$/,500);
    const ch=await b.page.evaluate(()=>{const t=[...document.querySelectorAll('div')].filter(e=>e.children.length===0&&/Other ways this can go/.test(e.textContent||'')&&e.getBoundingClientRect().height>1);const h=t.find(e=>{for(let x=e;x;x=x.parentElement)if(getComputedStyle(x).position==='fixed')return true;return false;})||t[0];if(!h)return [];
      return [...h.parentElement.querySelectorAll('button')].map((e,i)=>{e.setAttribute('data-g475',String(i));return (e.innerText||'').trim();});});
    L.say(ch.length>=3,'TC-LY31f '+g+' DENOMINATOR the More sheet offers its lines ('+ch.join(', ')+')',ch);
    const m=[];for(let i=0;i<ch.length;i++)m.push(...await b.page.evaluate(READ,[{k:'the line '+ch[i],q:'[data-g475="'+i+'"]'}]));reach('f',g,m);await census(b,g+' the More sheet of a lesson');
    await b.shot('557-ly31-more-'+g);});
  await guard('g',g,async()=>{await b.open();await D.states['tactics'](b);await b.settle(500);await boardIs(b,g,'Tactics');
    const T=[{k:'the Tactics tab',q:'button',re:'^Tactics$'},{k:'the Strategy tab',q:'button',re:'^Strategy$'}];reach('g',g+' on Tactics',await b.page.evaluate(READ,T));await census(b,g+' Tactics');
    /* RE-KEYED batch 18 TS9 (jobs/a-strategy-lesson-opens-whole-in-the-white-bubble-2026-12-23, his pick A on question 273): on a phone the lesson opens by itself over the card, tabs and all, as on
       his picture; the tabs are measured with it folded by its x. The bubble's x and the more tap that opens it again are gate 504's (44 by 44). */
    await D.tapBtn(b,/^Strategy$/,600);await foldLesson(b);reach('g',g+' on Strategy',await b.page.evaluate(READ,T));await census(b,g+' Strategy');});
  await guard('h',g,async()=>{await b.page.evaluate(()=>localStorage.setItem('ct_celebrate_ms','0'));/* LS26: the Learned card goes by itself after 3 seconds; it is held here to be read, as gate 105 holds the bank box */await b.open();await D.openLesson(b,'Endgames',/^Back-Rank Mate$/);await D.startDemoPaused(b);await D.toEnd(b);await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,500);await b.move('a1','a8',1200);
    await b.page.waitForFunction(()=>[...document.querySelectorAll('button')].some(e=>/^Keep going$/.test((e.innerText||'').trim())&&e.getBoundingClientRect().width>1),null,{timeout:6000});await b.settle(500);
    reach('h',g,await b.page.evaluate(READ,[{k:'Keep going',q:'button',re:'^Keep going$'}]));await census(b,g+' the Learned card',1/* its one button: the lesson under it is switched off since HM17 */);await b.shot('557-ly31-learned-'+g);});
  errs(b,g,'lessons');await b.close();}

// ── the legal pages ──
async function legal(g){const b=await open(g,'legal');
  for(const pg of ['privacy','terms','refund','delete-account'])await guard('i',g+' '+pg,async()=>{await b.page.goto(b.url+pg+'.html',{waitUntil:'domcontentloaded'});await b.settle(200);
    const top=await b.page.evaluate(READ,[{k:'Back to app',q:'a',re:'Back to app$'}]);const n=await b.page.evaluate(()=>document.querySelectorAll('nav a').length);
    const m=[];for(let i=1;i<=n;i++)m.push(...await b.page.evaluate(READ,[{k:'the foot link',q:'nav a:nth-of-type('+i+')',all:true}]));
    L.say(n===6/* Licenses is the sixth, since WB3 */,'TC-LY31i '+g+' '+pg+' DENOMINATOR the page has its six links at the foot ('+n+')',{n});
    reach('i',g+' '+pg,top.concat(m));const sw=await b.page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);L.say(sw<=0,'TC-LY31i '+g+' '+pg+' the page does not scroll sideways',{sw});
    if(pg==='privacy')await b.shot('557-ly31-privacy-foot-'+g);});
  await b.close();}

// ── the three screens only a signed-in player sees ──
const TOUR=require('../drive/tour');   // PL19: the made-up tournaments
const PEOPLE=()=>{try{const now=Date.now();const C=window.CTCloud;C.friendId=()=>'u-gate-pro';
  C.handleMine=async()=>'gateplayer';C.handleClaim=async h=>h;C.handleResolve=async()=>null;C.handlesOf=async()=>({u2:'astrid_99'});
  C.friendsWatch=(cb)=>{setTimeout(()=>{try{cb({incoming:[{id:'r1',from:'u5',fromName:'Rosa'}],friends:[{id:'f1',uid:'u2',name:'Astrid'}]});}catch(e){}},0);return ()=>{};};
  C.nearbyJoin=async()=>{};C.nearbyLeave=async()=>{};C.nearbyList=(geo,cb)=>{setTimeout(()=>{try{cb([{uid:'u9',name:'Viktor',geo,at:Date.now()}]);}catch(e){}},0);return ()=>{};};
  }catch(e){}};
async function people(g){const b=await open(g,'people',{pro:true,init:{content:'('+PEOPLE+')();('+TOUR.put+')({uid:"u-gate-pro",name:"Gate"});'},store:{ct_pool:'3',ct_ccuser:'NorthPole77',ct_liuser:'southpole_1'}});
  const tile=async(re)=>{await b.page.evaluate(src=>{const re=new RegExp(src,'u');const x=[...document.querySelectorAll('button')].find(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1);if(!x)throw new Error('no tile '+src);x.scrollIntoView({block:'center'});x.click();},re);await b.settle(700);};
  // every button and box of the open layer, found from a word of its own; its header's two (44 already, gate 378) with them
  const all=async(word,tag,min)=>{const n=await b.page.evaluate(w=>{document.querySelectorAll('[data-g475]').forEach(e=>e.removeAttribute('data-g475'));const re=new RegExp(w);const a=[...document.querySelectorAll('div,span,button')].filter(e=>e.children.length===0&&re.test((e.textContent||'').trim())&&e.getBoundingClientRect().width>1);
      let lay=null;for(const e of a){let x=e;while(x&&getComputedStyle(x).position!=='fixed')x=x.parentElement;if(x){lay=x;break;}}if(!lay)return 0;const l=[...lay.querySelectorAll('button,input,select,a')].filter(e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1;});l.forEach((e,i)=>e.setAttribute('data-g475',String(i)));return l.length;},word);
    L.say(n>=min,'TC-LY31j '+g+' '+tag+' DENOMINATOR the screen is up with its controls ('+n+')',{n});const m=[];for(let i=0;i<n;i++)m.push(...await b.page.evaluate(READ,[{k:'',q:'[data-g475="'+i+'"]',all:true}]));reach('j',g+' '+tag,m);await b.shot('557-ly31-'+tag.replace(/[^a-z]+/gi,'-').toLowerCase()+'-'+g);};
  await guard('j',g+' Friends',async()=>{await P.states['setup'](b);await b.settle(400);await tile('^\\u{1F465} Friends$');await all('^Your friends$','Friends',10);
    await P.tapBtn(b,/^Change$/,500);await all('^Your friends$','Friends, a new username',13);});
  await guard('j',g+' Play nearby',async()=>{await b.open();await P.states['setup'](b);await b.settle(400);await tile('^\\u{1F4CD} Play nearby$');await all('^Find other players in your area','Play nearby',5);
    await b.page.locator('input[placeholder="ZIP or postcode"]').fill('10001');await P.tapBtn(b,/^Use$/,700);await all('^Players near you$','Play nearby on',4);});
  await guard('j',g+' Tournaments',async()=>{await b.open();await P.states['setup'](b);await b.settle(400);await tile('^\\u{1F3C6} Tournaments$');await all('^Friday blitz$','Tournaments',7);const to=async(name,word,tag,min)=>{await TOUR.open(b,name);await all(word,tag,min);await b.tapCt('tour-back',500);};
    await to('Friday blitz','^PLAYERS','A tournament you host',4/* the host has no three dots of the tournament, as PL19 draws it */);await to('Sunday rapid','^PLAYERS','A tournament to join',6);await to('Office league','^YOUR GAME NOW$','Your game of the round',5);await to('Thursday three','^You win!$|wins!$','A tournament that is over',4);
    await b.tapCt('tour-create',500);await all('^CLOCK FOR EVERY GAME$','Create a tournament',13);});
  errs(b,g,'Friends, Play nearby and Tournaments');await b.close();}

L.run(async()=>{
  await L.serve();   // two first launches at once would each start the bundle's server
  if(BLOCKS.includes('home'))for(const g of at('kunal761','se','w812h375','w820h1180','w1180h820','w1280h800'))ST.play('home '+g,()=>home(g));
  if(BLOCKS.includes('setup'))for(const g of at('kunal761','se','w812h375','w820h1180'))ST.play('setup '+g,()=>setup(g));
  if(BLOCKS.includes('coach'))for(const g of at('kunal761','se','w812h375','w820h1180')){ST.play('coach '+g,()=>coach(g));if(g==='w812h375')ST.play('coach '+g+' no graph',()=>coach(g,true));}
  if(BLOCKS.includes('review'))for(const g of at('kunal761','se','w812h375','w820h1180'))ST.play('review '+g,()=>review(g));
  if(BLOCKS.includes('strip'))for(const g of at('w820h1180','w1180h820','w812h375','kunal761'))ST.play('strip '+g,()=>strip(g));
  if(BLOCKS.includes('lesson'))for(const g of at('kunal761','se','w812h375','w820h1180'))ST.play('lesson '+g,()=>lesson(g));
  if(BLOCKS.includes('legal'))for(const g of at('kunal761','se','w812h375','w820h1180'))ST.play('legal '+g,()=>legal(g));
  if(BLOCKS.includes('people'))for(const g of at('kunal761','se','w812h375','w820h1180'))ST.play('people '+g,()=>people(g));
  await ST.all();
  for(const r of LISTED)console.log('     LIST '+r.join(' | '));
},'475-every-control-reaches-44-points');
