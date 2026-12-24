// gates/drive/lesson.js - drives the Lesson screen (Discover -> a group list -> a lesson: intro card, demo,
// practice, wrong move, Complete!, the sheets) on the bundle under test. Every state function takes a
// launched+opened `b` from gates/lib.js and puts the app into that state from wherever it is (each one starts at
// Home and composes the previous states), so the regression suite can call any state on its own.
//
//   const D=require('./drive/lesson');  await D.states['practice-wrong'](b);  const m=await b.metrics();
//
// HOW THE SCREEN IS DRIVEN: Home -> Discover tile -> a group tile (Openings / Gambits / Endgames / Tactics) -> a
// list of lesson rows (buttons with a ♔/♚ badge) -> the row opens the lesson with the intro card up (it auto-
// dismisses after 4 s unless the card is touched, so 'intro' touches it). 'Got it — play ▶' starts the demo,
// which AUTOPLAYS a ply every ~2 s: every demo state pauses it at once (the ⏸ in the fixed bottom bar, aria-label
// "Play or pause") and then steps with "Back a move" / "Forward a move" (aria-labels), so the ply is exact.
// The demo ply is read back from the note box (data-ct lesson-note: "▶ Press Play to watch" = 0, "N. san" = 2N-1,
// "N… san" = 2N). Practice moves are piece-tap then target-tap; the app answers for the other side after 420 ms.
// The first opening row is the Italian Game (LIB 0: e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6), the first gambit row the
// King's Gambit, the endgame states open King & Queen Mate (a FEN lesson) by its name: the page's first row until batch 18 LS38 put the endgames in teaching order; the from/to squares of any lesson's line
// can be learned from the demo's last-move highlights (lineSquares) so Complete! is reachable generically.
// TRAP: the intro card's 'Related lessons' chips sit right above 'Got it' - a tap there opens the related lesson
// (Italian Game -> Fried Liver Attack); the hold-tap goes on the card's title.
//
// STATES:
//   discover              the Discover screen (four group tiles)
//   openings-list         Discover -> 🚀 Openings: the list at its top
//   openings-list-end     ... scrolled to its bottom
//   intro                 the first opening lesson (Italian Game) with its intro card held open
//   demo-m0               'Got it' tapped, the demo paused and rewound to ply 0
//   demo-m1               ... Forward a move once (1.e4)
//   demo-m4               ... three more (2...Nc6)
//   demo-end              ... Forward to the end of the line (the play button reads ↻)
//   demo-end-lines        '♟ Other lines (n)' / 'Other lines' tapped at the demo end: the ⋯ sheet
//   demo-more             the bottom bar's ⋯ tapped at the demo end (the same sheet)
//   demo-copy             📋 Copy moves tapped at the demo end
//   demo-analyze          🔍 Analyze tapped at the demo end (leaves the lesson for the analysis board)
//   practice-m0           '✋ Now I'll try it' from the demo end: practice before the first move
//   practice-correct      ... 1.e4 played (correct) and Black's reply
//   practice-wrong        practice from move 0, 1.d4 played (NOT the book move)
//   practice-wrong-hintoff  💡 off, then 1.d4 (the other wording of the miss)
//   practice-complete     the whole line played (learned from the demo): 'Complete!' (and, since #555, the finish card over the lower panel)
//   practice-complete-closed  ... the finish card closed with its X (the footer's icon row back)
//   practice-more         the bar's ⋯ sheet in practice (the practice row's own ⋯, 'More actions', went at #550 FMT-A-05)
//   practice-bottom-more  the bottom bar's ⋯ ("More for this lesson") sheet in practice
//   practice-tryagain     the Try-again button after a wrong move (practice back at move 0). Matched by its
//                         ACCESSIBLE NAME: the visible label is '↻ Try again', '↻ Again' or '↻' depending on
//                         the row's width, and only aria-label='Try again' is the same at every geometry [#544]
//   close                 ✕ from practice: back to the Openings list
//   gambits-list          Discover -> ⚔️ Gambits
//   gambit-demo-end       the first gambit row (King's Gambit) at the demo end
//   gambit-practice-m0    ... practice before the first move
//   gambit-practice-correct  ... 1.e4 and the reply
//   endgames-list         Discover -> 👑 Endgames
//   endgame-demo-end      King & Queen Mate at the demo end
//   endgame-practice-m0   ... practice before the first move
//   endgame-practice-complete ... the line played through (checkmate)
//   tactics               Discover -> 💡 Tactics
//   longnote              Endgames -> Back-Rank Mate, demo at ply 1 (the longest 1-ply note: 238 characters)
//   k11-demo-end / k11-practice   the gallery cards 3 and 4 (the reference numbers)
'use strict';

const NOTE='[data-ct="lesson-note"]';
// tap the smallest visible BUTTON whose innerText or aria-label matches (the bottom bar's chevrons have no text)
async function tapBtn(b,re,wait){
  const h=await b.page.evaluateHandle((src)=>{const re=new RegExp(src[0],src[1]);let best=null,ba=1e12;for(const el of document.querySelectorAll('button')){const t=(el.innerText||'').replace(/\s+/g,' ').trim();const a2=el.getAttribute('aria-label')||'';if(!re.test(t)&&!re.test(a2))continue;const r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;const a=r.width*r.height;if(a<ba){ba=a;best=el;}}if(best)best.scrollIntoView({block:'center',inline:'center'});return best;},[re.source,re.flags]);
  const el=h.asElement();if(!el)throw new Error('tapBtn: no button matches '+re);
  await b.page.waitForTimeout(120);const box=await el.boundingBox();
  await b.page.mouse.click(box.x+box.width/2,box.y+box.height/2);await b.page.waitForTimeout(wait==null?400:wait);return box;
}
async function hasBtn(b,re){return b.page.evaluate((src)=>{const re=new RegExp(src[0],src[1]);return [...document.querySelectorAll('button')].some(el=>{const r=el.getBoundingClientRect();return r.width>1&&(re.test((el.innerText||'').replace(/\s+/g,' ').trim())||re.test(el.getAttribute('aria-label')||''));});},[re.source,re.flags]);}
/* RE-KEYED [batch 18 LS13, jobs/the-upright-lesson-note-opens-in-the-review-bubble-2026-12-20]: upright the note is the white bubble - its move in the header, the note under it; this reads it back in the box's own shape
   ('2… Nc6: Defend e5 and develop.'), and falls back to the room's text (sideways, the folded line, any screen with no bubble). */
async function noteText(b){const t=await b.page.evaluate(()=>{const bb=document.querySelector('[data-ct="lesson-bubble"]');if(!bb)return null;const mv=((bb.querySelector('[data-ct="lesson-bubble-move"]')||{}).innerText||'').trim();const tx=((bb.querySelector('[data-ct="lesson-bubble-txt"]')||{}).innerText||'').replace(/\s*\n\s*/g,' ').trim();return mv?(mv+(tx?': '+tx:'')):tx;});return t!=null?t:b.text(NOTE);}
/* #557 LS17 and LS24: a mate lesson on the exact table works it out when its practice opens (a second or two here), and says "The king is getting ready" until the board is the player's. A gate that opens one
   of those (the five mates of gate 84's list) waits here before it reads the opening note or taps a piece. Any other lesson passes straight through. */
async function ready(b){for(let i=0;i<600;i++){if(!/is getting ready/.test((await noteText(b))||''))return true;await b.page.waitForTimeout(100);}return false;}
async function demoPly(b){const t=(await noteText(b))||'';if(/Tap the round play button/.test(t))return 0;   /* HM21: the first line read 'Press Play to watch' */const m=t.match(/^(\d+)(\.|…)\s/);if(!m)return -1;return m[2]==='.'?2*(+m[1])-1:2*(+m[1]);}
// #553 nav symbols (card 70): the button draws an svg now (line-play, line-pause, the curled arrow 'reset'), not a text glyph, so its state is
// read from the icon it draws and reported in the glyphs every caller already compares against (▶ paused, ⏸ playing, ↻ at the end).
async function playBtnLabel(b){return b.page.evaluate(()=>{const e=document.querySelector('button[aria-label="Play or pause"]');if(!e)return null;const t=(e.innerText||'').trim();if(t)return t;
  const ic=e.querySelector('[data-icon]');const k=ic&&ic.getAttribute('data-icon');return ({'line-play':'▶','line-pause':'⏸','reset':'↻'})[k]||('?'+k);});}
// every button on screen: text/aria-label and rect
async function btnRects(b){return b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight;}).map(x=>{const r=x.getBoundingClientRect();return {t:((x.innerText||'').replace(/\s+/g,' ').trim()||x.getAttribute('aria-label')||'').slice(0,30),x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)};}));}
// rect of the smallest element whose text matches (any element)
async function textRect(b,re){return b.page.evaluate((src)=>{const re=new RegExp(src[0],src[1]);let best=null,ba=1e12;for(const el of document.querySelectorAll('button,[role=button],a,div,span,label')){const t=(el.innerText||'').trim();if(!re.test(t))continue;const r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;const a=r.width*r.height;if(a<ba){ba=a;best={x:Math.round(r.left*10)/10,y:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,bottom:Math.round(r.bottom*10)/10,text:t.slice(0,60),tag:el.tagName,sw:el.scrollWidth,cw:el.clientWidth};}}return best;},[re.source,re.flags]);}
// every scrolling box on screen: scrollHeight vs clientHeight
async function scrollers(b){return b.page.evaluate(()=>{const r=[];for(const el of document.querySelectorAll('div')){const st=getComputedStyle(el);if((st.overflowY==='auto'||st.overflowY==='scroll')&&el.scrollHeight>el.clientHeight+1){const rc=el.getBoundingClientRect();r.push({top:Math.round(rc.top),h:Math.round(rc.height),sh:el.scrollHeight,ch:el.clientHeight,pos:st.position,scrollTop:Math.round(el.scrollTop)});}}return r;});}
async function inLesson(b){return b.page.evaluate(()=>!!document.querySelector('[data-ct="lesson-note"]'));}
async function closeSheet(b){await b.page.mouse.click(8,8);await b.page.waitForTimeout(450);}   // a person's pace: the lesson's X stands within 24 points of this tap, and since HM14 the app drops a second tap that near within 350 ms once the sheet is gone (at 300 the X was missed two times in five)

// ---- navigation ----
async function discover(b){await b.home();await b.tile('Discover');await b.settle(400);}
const GROUP_RE={Openings:/^Openings$/,Gambits:/^Gambits( & Traps)?$/ /* LS21 (batch 18) */,Endgames:/^Endgames$/,Tactics:/^Tactics( & strategy)?$/};
// #555 B2, AUD-L08 (his answer 'collapse'): a lesson list's sections start CLOSED (a 44-tall header button with a count, data-ct lib-sec,
// aria-expanded false). Every state here opens rows by name or index, so after the group opens every closed section is opened, in page
// order, which gives back the list exactly as it read before #555 (same rows, same order). The collapsed list itself is gate 995's.
async function openSections(b){for(let i=0;i<20;i++){const n=await b.page.evaluate(()=>{const x=[...document.querySelectorAll('[data-ct="lib-sec"][aria-expanded="false"]')].find(e=>!e.disabled);if(!x)return 0;x.click();return 1;});if(!n)break;await b.page.waitForTimeout(60);}}
async function group(b,name){await discover(b);await b.tapText(GROUP_RE[name],{wait:500});await openSections(b);await b.page.evaluate(()=>window.scrollTo(0,0));await b.settle(150);}
// the lesson rows of the open list: buttons with the ♔/♚ side badge
async function rows(b){return b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>/[♔♚]/.test((x.innerText||'').slice(0,3))&&x.getBoundingClientRect().width>200).map(x=>{const r=x.getBoundingClientRect();const name=x.querySelector('span[style*="block"]');const idea=name&&name.nextElementSibling;return {name:(name?name.innerText:x.innerText).split('\n')[0].trim(),y:Math.round(r.top),h:Math.round(r.height),w:Math.round(r.width),nameSW:name?name.scrollWidth:0,nameCW:name?name.clientWidth:0,ideaSW:idea?idea.scrollWidth:0,ideaCW:idea?idea.clientWidth:0};}));}
// open a lesson row by name (RegExp) or index in the open list; leaves the intro card up and HELD (touched)
// EVERY OPENING HERE IS A FIRST VISIT [#557 B5, LS18; jobs/lessons-keep-your-place-2026-12-23]: the app keeps where each lesson was left (ct_lessonplace)
// and shows the intro card on a first visit only, while every state of this driver starts from that card and the demo's start, also when a gate drives
// several states of one lesson in one launch. So the kept places are emptied before the row is tapped (emptied, not removed: with no value the app counts a lesson with progress as visited). {keep:true} leaves them, for a gate that is about
// coming back to a lesson (gate 11 TC-LS-053); gate 479 reads the app's own behaviour, by its own taps.
async function openRow(b,which,o){
  if(!(o&&o.keep))await b.page.evaluate(()=>{try{localStorage.setItem('ct_lessonplace','{}');}catch(e){}});
  const h=await b.page.evaluateHandle((src)=>{const bs=[...document.querySelectorAll('button')].filter(x=>/[♔♚]/.test((x.innerText||'').slice(0,3))&&x.getBoundingClientRect().width>200);let el=null;if(typeof src==='number')el=bs[src];else{const re=new RegExp(src[0],src[1]);el=bs.find(x=>re.test(((x.querySelector('span[style*="block"]')||x).innerText||'').split('\n')[0].trim()));}if(el)el.scrollIntoView({block:'center'});return el||null;},which instanceof RegExp?[which.source,which.flags]:which);
  const el=h.asElement();if(!el)throw new Error('openRow: no lesson row '+which);
  await b.page.waitForTimeout(150);const box=await el.boundingBox();await b.page.mouse.click(box.x+box.width/2,box.y+box.height/2);
  await b.page.waitForTimeout(350);
  // ── HOLD THE INTRO CARD. THIS TAP USED TO DISMISS IT, AND EVERY GATE THAT COMPOSES FROM `intro` MEASURED A
  // SCREEN THAT WAS NOT ON THE SCREEN [#544 item (30); jobs/the-lesson-drivers-intro-state-dismisses-the-card-
  // it-means-to-hold-2026-10-08, P1, found at #497 while measuring the band-16 CTA P0].
  // WHAT WAS HERE: a walk UP from the 'Got it' button to the first fixed-or-absolute ancestor, clicking THAT
  // rect at top+14. The loop ADVANCED p before testing it, so it exited on the OVERLAY (the introCard div,
  // position:fixed inset:0) and never on the card panel inside it. The overlay's rect is the whole viewport, so
  // the tap landed at (vw/2, 14) - in the overlay's own padding, ON THE BACKDROP - and the overlay's onClick is
  // setIntroCard(false). THE TAP WRITTEN TO HOLD THE CARD DISMISSED IT.
  // MEASURED IN BOTH DIRECTIONS IN THIS CONTAINER, same probe, same bundle, one launch per arm, 375x730 and
  // 320x568: with the old walk the card is UP before the tap and GONE immediately after it, at both geometries
  // (panel-less overlay rect top 0, tap y 14). With the walk below it is still up immediately AND still up
  // 4600ms later, past the 4000ms auto-dismiss, at both. That is also #497's five-geometry reading reproduced.
  // THE CLAMP IS NOT FUSSINESS AND IT IS CARRIED FROM GATE 74's OWN MEASUREMENT, which is the one gate that had
  // to grow a correct hold of its own while this driver stayed broken: Petroff's panel top is -33.27 at
  // 320x568, so an unclamped click at panelTop+10 lands OFF the screen, the hold never registers and the card
  // is gone before anything can be measured. This driver opens an arbitrary row by name, so it meets that case.
  // (NOT 'Got it' minus 30px: that is the Related-lessons chip row, and a chip opens ANOTHER lesson - found 2026-09-13)
  const card=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));if(!g)return null;
    let q=g;while(q&&q.parentElement&&getComputedStyle(q.parentElement).position!=='fixed')q=q.parentElement;
    const r=q.getBoundingClientRect();const y=Math.min(Math.max(r.top+10,6),innerHeight-6);
    return {x:r.left+r.width/2,y,panelTop:Math.round(r.top*100)/100,clamped:(r.top+10)!==y};});
  // AND THE HOLD IS VERIFIED RATHER THAN ASSUMED, which is the second half of the job's theFIX. A driver that
  // returns a state it did not reach is this project's `fixture-lies` mode: the old code returned normally with
  // the card dismissed, so a consumer could not tell. Now a failed hold THROWS, which every consumer already
  // handles - gate 71:186 wraps this call in try/catch and reds its own B1a ARRIVAL assertion on it - so a
  // regression in the hold is a loud red and never a silent change of state.
  if(card){
    await b.page.mouse.click(card.x,card.y);await b.page.waitForTimeout(120);
    const still=await b.page.evaluate(()=>!![...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim())));
    if(!still)throw new Error('openRow: the hold-tap DISMISSED the intro card instead of holding it (panelTop '+card.panelTop+', tap '+Math.round(card.x)+','+Math.round(card.y)+', clamped '+card.clamped+'). This is the #544 item (30) defect returning: the tap must land on the card PANEL, the child of the fixed overlay, and not on the overlay itself.');
    return {held:true,panelTop:card.panelTop,holdClamped:card.clamped};
  }
  // NO CARD AT ALL is a different thing from a dismissed one and is reported as itself rather than as a hold:
  // nothing was tapped, so nothing can have been dismissed, and a lesson that shows no intro card is a state a
  // caller may legitimately be in.
  return {held:false,noCard:true};
}
async function openLesson(b,grp,which,o){await group(b,grp);await openRow(b,which,o);}
// A LINE OF THE LESSON FROM ITS MORE SHEET [batch 18 #557 B5, LS37; jobs/side-lines-show-their-introduction-2026-12-23]: one of its other lines, or one that shows what goes wrong. The first
// time a side line is opened on a phone its first card comes up and its demo waits behind it (the app keeps which lines have shown theirs, ct_lineintro), so a tap meant for the lesson
// would only close the card. This closes it with its own button, as a player does, unless the caller asks for the card ({card:true}). Answers whether a card came.
async function pickLine(b,re,o){
  await tapBtn(b,/^More for this lesson$/,600);
  const e=b.page.locator('[data-ct="lesson-sheet-lines"] button,[data-ct="lesson-fail"]',{hasText:re}).first();
  await e.scrollIntoViewIfNeeded().catch(()=>{});await e.click({timeout:6000});await b.settle(500);
  const card=await b.page.evaluate(()=>!!document.querySelector('[data-ct="lesson-intro"]'));
  if(card&&!(o&&o.card)){await tapBtn(b,/^Watch the moves$/ /* HM21: it read 'Got it, play' */,(o&&o.after)==null?200:o.after);}
  return card;
}
// 'Got it', pause the autoplay at once, rewind to ply 0
async function startDemoPaused(b){
  if(await hasBtn(b,/^Watch the moves/))await tapBtn(b,/^Watch the moves/,60);
  await tapBtn(b,/^Play or pause$/,150);
  for(let i=0;i<40;i++){const p=await demoPly(b);if(p<=0)break;await tapBtn(b,/^Back a move$/,90);}
  await b.settle(200);
}
async function fwd(b,n){for(let i=0;i<n;i++)await tapBtn(b,/^Forward a move$/,140);await b.settle(200);}
async function toEnd(b){for(let i=0;i<60;i++){if((await playBtnLabel(b))==='↻')break;await tapBtn(b,/^Forward a move$/,120);}await b.settle(250);}
// from/to squares of every ply, learned from the demo's last-move highlight (the two squares whose background is
// neither of the two dominant colours; the one holding a piece is the target). Leaves the demo at its end.
async function lineSquares(b){
  // #554 (jobs/the-sweep-reaches-the-9-screens-it-missed-2026-11-17): this read the move from the two squares whose BACKGROUND differed from
  // the board's two colours - the last-move highlight - and the board now draws that highlight as an overlay inside the square, so every
  // ply read {odd:[]} and endgame-practice-complete threw 'playPair: no from/to'. It now reads WHICH SQUARES' PIECES CHANGED between the
  // frame before the step and the frame after: the one emptied is the from, the one filled or replaced is the to (castling moves two
  // pieces; the king's pair is kept). Same {odd:[{sq,piece}],flip} shape for playPair.
  const snap=()=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].find(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));if(!g)return null;const kids=[...g.children].slice(0,64);
    const sig=(k)=>{const im=k.querySelector('img');if(im)return 'i:'+(im.getAttribute('src')||'').slice(-40);const sv=k.querySelector('svg');if(sv)return 's:'+sv.innerHTML.length+':'+(sv.getAttribute('aria-label')||sv.getAttribute('data-p')||'');const t=(k.innerText||'').match(/[♔♕♖♗♘♙♚♛♜♝♞♟]/);return t?'t:'+t[0]:'';};
    const king=(k)=>{const im=k.querySelector('img');const s=im?(im.getAttribute('src')||'')+(im.getAttribute('alt')||''):(k.innerText||'');return /K\b|king|[wb]K|♔|♚/i.test(s);};
    const bl=kids[56]?(kids[56].innerText||''):'';const br=kids[63]?(kids[63].innerText||''):'';const flip=/h/.test(bl)&&!/a/.test(bl)?true:(/a/.test(br)&&!/h/.test(br)?true:false);
    return {sig:kids.map(sig),king:kids.map(king),flip};});
  const nm=(i,flip)=>{const c=i%8,row=Math.floor(i/8);const f=flip?7-c:c,r=flip?row:7-row;return String.fromCharCode(97+f)+(r+1);};
  await startDemoPaused(b);const out=[];let prev=await snap();
  for(let i=0;i<60;i++){if((await playBtnLabel(b))==='↻')break;await tapBtn(b,/^Forward a move$/,140);
    // the piece slides, and mid-slide its square is not filled yet: read until two readings 450ms apart agree and differ from the frame before (at most about 3.6s)
    let cur=await snap();for(let w=0;w<8;w++){await b.page.waitForTimeout(450);const nx=await snap();if(nx&&cur&&nx.sig.join('|')===cur.sig.join('|')&&cur.sig.join('|')!==(prev?prev.sig.join('|'):''))break;cur=nx;}if(!cur||!prev){out.push({odd:[],flip:false});prev=cur;continue;}
    const ch=[];for(let k=0;k<64;k++)if(cur.sig[k]!==prev.sig[k])ch.push(k);
    let from=ch.filter(k=>!cur.sig[k]),to=ch.filter(k=>cur.sig[k]);
    if(from.length>1||to.length>1){const kf=from.filter(k=>prev.king[k]),kt=to.filter(k=>cur.king[k]);if(kf.length&&kt.length){from=kf;to=kt;}}
    out.push({odd:[...from.slice(0,1).map(k=>({sq:nm(k,cur.flip),piece:false})),...to.slice(0,1).map(k=>({sq:nm(k,cur.flip),piece:true}))],flip:cur.flip});prev=cur;}
  await b.settle(200);return out;
}
// play one practice ply from a learned highlight pair
async function playPair(b,pair){const to=pair.odd.find(x=>x.piece),from=pair.odd.find(x=>!x.piece);if(!to||!from)throw new Error('playPair: no from/to in '+JSON.stringify(pair));await b.move(from.sq,to.sq,700);}
// in practice, play the lesson's own line to the end (my plies only; the app answers the others)
async function playLine(b,pairs,side){
  for(let i=0;i<pairs.length;i++){const mine=(side==='w')?(i%2===0):(i%2===1);if(!mine)continue;await playPair(b,pairs[i]);await b.settle(500);if(/Complete!/.test((await noteText(b))||''))break;}
  await b.settle(600);
}
async function lessonSide(b){return b.page.evaluate(()=>{const e=document.querySelector('[data-ct="lesson-note"]');const t=e?e.innerText:'';const m=t.match(/Your move \((White|Black)\)/);return m?(m[1]==='White'?'w':'b'):null;});}

const S={};
S['discover']=async(b)=>{await discover(b);};
S['openings-list']=async(b)=>{await group(b,'Openings');};
S['openings-list-end']=async(b)=>{await group(b,'Openings');await b.page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));await b.settle(300);};
S['intro']=async(b)=>{await openLesson(b,'Openings',0);};
S['demo-m0']=async(b)=>{await S['intro'](b);await startDemoPaused(b);};
S['demo-m1']=async(b)=>{await S['demo-m0'](b);await fwd(b,1);};
S['demo-m4']=async(b)=>{await S['demo-m1'](b);await fwd(b,3);};
S['demo-end']=async(b)=>{await S['demo-m0'](b);await toEnd(b);};
S['demo-end-lines']=async(b)=>{await S['demo-end'](b);if(await hasBtn(b,/^(?:♟ )?Other lines/))await tapBtn(b,/^(?:♟ )?Other lines/,500);else await tapBtn(b,/^More for this lesson$/,500);};   // #554 (jobs/the-sweep-reaches-the-9-screens-it-missed-2026-11-17): on the small phone the row has no room for it, and the ⋯ sheet IS the other lines (it lists the variations by name)  // #424: the glyph is OPTIONAL here. On a narrow board (boardPx<340) the label is now "Other lines"
// with no pawn and no count - Kunal's Desk answer R2-NARROW-LEVERS - so a selector requiring the glyph
// silently fails to find the button at every narrow geometry, which is the "a bad selector is a reading"
// rule: it would report the sheet as missing rather than the label as changed.
S['demo-more']=async(b)=>{await S['demo-end'](b);await tapBtn(b,/^More for this lesson$/,500);};
/* #430: was tapBtn(b,/Copy moves$/) - a LABEL match, and #430 renamed that label to "Copy", so this state
   threw instead of driving. Tapped by its data-ct now, which survives both the rename and the copyMsg flash
   (the chip renames itself the moment it fires, so a label match loses the element in exactly the state this
   driver creates). Same class as the selector break antagonist A vetoed in gate 48. */
S['demo-copy']=async(b)=>{await S['demo-end'](b);await tapCopy(b);await b.page.waitForTimeout(400);};
/* #554 B3 (the lead's call, with demo-analyze below; culprit 03235ab9 - item 116, his Q28): on an upright phone the MOVES row's Copy chip is
   not drawn any more, so this state threw there. Copy moves is tapped where the app now puts it: the MOVES chip (moves-copy) when it is drawn
   (a sideways lesson), else the row in the lesson's ⋯ sheet (lesson-sheet-copy), opened by its More button; else it throws by name. Still by
   data-ct, for #430's reason above (the label flashes to the acknowledgement the moment it fires). The audit and the sweep drive this state. */
async function tapCopy(b){
  const vis=(ct)=>b.page.evaluate((ct)=>[...document.querySelectorAll('[data-ct="'+ct+'"]')].some(e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1;}),ct);
  if(await vis('moves-copy')){await b.page.click('[data-ct="moves-copy"]');return;}
  if(await hasBtn(b,/^More for this lesson$/)){await tapBtn(b,/^More for this lesson$/,500);
    if(await vis('lesson-sheet-copy')){const row=b.page.locator('[data-ct="lesson-sheet-copy"]').first();await row.scrollIntoViewIfNeeded();await row.click();return;}}
  throw new Error('demo-copy: no Copy moves - not the MOVES chip (moves-copy), not in the lesson\'s ⋯ sheet (lesson-sheet-copy)');
}
S['demo-analyze']=async(b)=>{await S['demo-end'](b);await tapAnalyze(b);};   // #554 (jobs/the-sweep-reaches-the-9-screens-it-missed-2026-11-17): the button is an icon named 'Analyze this line' in aria-label
/* #554 B3, suite red (gate 254 lesson.demo-analyze at se, both skins; culprit 03235ab9 - item 116, his Q28): on an upright phone the moves
   row's Analyze chip is not drawn any more. Analyze this line is where the app now puts it at that size: the lesson foot row
   (lesson-row-analyze, 375 wide and up), else the MOVES row's chip (moves-analyze, a sideways lesson), else a row in the lesson's ⋯ sheet
   (lesson-sheet-analyze, under 360 wide), opened by its More button. The chip is asked before the sheet so a sideways lesson never opens a
   sheet it does not need. Each is tapped by its label, so a renamed control still fails here; none found throws by name. */
async function tapAnalyze(b){
  const vis=(ct)=>b.page.evaluate((ct)=>[...document.querySelectorAll('[data-ct="'+ct+'"]')].some(e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1;}),ct);
  const RE=/^(?:🔍 )?Analyze(?: this line)?$/;
  if(await vis('lesson-row-analyze')||await vis('moves-analyze'))return tapBtn(b,RE,900);
  if(await hasBtn(b,/^More for this lesson$/)){await tapBtn(b,/^More for this lesson$/,500);
    if(await vis('lesson-sheet-analyze')){const row=b.page.locator('[data-ct="lesson-sheet-analyze"]').first();const t=((await row.innerText())||'').replace(/\s+/g,' ').trim();
      if(!RE.test(t)&&!RE.test((await row.getAttribute('aria-label'))||''))throw new Error('demo-analyze: the ⋯ sheet\'s row reads "'+t+'", not '+RE);
      await row.scrollIntoViewIfNeeded();await row.click();await b.page.waitForTimeout(900);return;}}
  throw new Error('demo-analyze: no Analyze this line - not on the foot row (lesson-row-analyze), not the MOVES chip (moves-analyze), not in the lesson\'s ⋯ sheet (lesson-sheet-analyze)');
}
S['practice-m0']=async(b)=>{await S['demo-end'](b);await tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,500);};
S['practice-correct']=async(b)=>{await S['practice-m0'](b);await b.move('e2','e4',1200);};
S['practice-wrong']=async(b)=>{await S['practice-m0'](b);await b.move('d2','d4',900);};
S['practice-wrong-hintoff']=async(b)=>{await S['practice-m0'](b);/* hints start off since #547: a tap turned them ON, and the bubble named the move (batch 18 HM21) */if(await b.page.evaluate(()=>[...document.querySelectorAll('button')].some(e=>(e.getAttribute('aria-label')||e.innerText||'').trim()==='Hints'&&e.getAttribute('aria-pressed')==='true')))await tapBtn(b,/^Hints$/,300);await b.move('d2','d4',900);};
// #544, item (24); jobs/522-the-lesson-drivers-try-again-selector-is-stale-so-practice-tryagain-throws-on-every-
// bundle-2026-10-14, P2, from #522's own antagonist B at the shipped-surface door.
// THE SELECTOR WAS /^↻ Try again$/ - THE VISIBLE LABEL - AND THE APP HAS THREE OF THEM. chess.jsx:9100 renders
// {rowTiny?'↻':rowNarrow?'↻ Again':'↻ Try again'} with a CONSTANT aria-label="Try again", so the visible text
// depends on how much width the lesson's action row has. MEASURED AT #544 on main's own bundle 049b41dfb6f1,
// five geometries, one launch each, reading every button whose text or aria-label mentions it:
//   320x540          '↻'            72.4px   aria-label 'Try again'   old selector: NO MATCH
//   320x568 (se)     '↻ Again'      98.9px   aria-label 'Try again'   old selector: NO MATCH
//   375x568          '↻ Again'      98.9px   aria-label 'Try again'   old selector: NO MATCH
//   375x679 (kunal)  '↻ Try again'  219px    aria-label 'Try again'   old selector: matches
//   390x844          '↻ Try again'  234px    aria-label 'Try again'   old selector: matches
// ONE CORRECTION TO THE JOB'S OWN READING, offered as a measurement rather than a contradiction [R18]: its
// title says the state "throws on every bundle". It throws at the three SHORT-AND-NARROW geometries and WORKS
// at kunal and 390, because the label tracks the action row's width and the row's width tracks the viewport's
// HEIGHT here - the board is fit to height, so 375x568 and 375x679 render different labels at the same width.
// So the failure is geometry-conditioned, not bundle-conditioned, and it is still a real defect: the two
// geometries this project cares most about at the short end are two of the three that throw.
// THE FIX IS THE ACCESSIBLE NAME, which tapBtn has always been able to match (it tests innerText OR
// aria-label, see its own comment) and which is the one string that is identical at all five geometries.
S['practice-tryagain']=async(b)=>{await S['practice-wrong'](b);await tapBtn(b,/^Try again$/,600);};
S['practice-complete']=async(b)=>{await S['practice-m0'](b);for(const [f,t] of [['e2','e4'],['g1','f3'],['f1','c4'],['c2','c3'],['d2','d3']]){await b.move(f,t,1100);if(/Complete!/.test((await noteText(b))||''))break;}await b.settle(600);
  // #547 item (90): hints now start OFF, so this run is FLAWLESS and the app raises its 2.8s 'Line learned · flawless' toast at the
  // top of the screen. Measured at #547: a gate's click at y=20 (closing a sheet) hit the toast instead, the sheet stayed open, and
  // the next tap landed on its backdrop (TC-LS-036 opened nothing). Every consumer of this state wants the screen at rest, so wait
  // the toast out here (it clears itself; 5s cap) - the state the hints-on run used to arrive in.
  await b.page.waitForFunction(()=>!/Line learned, no mistakes/.test(document.body.innerText||''),null,{timeout:5000}).catch(()=>{});await b.settle(200);};
// #555 B2, AUD-L12 (his answer 'card'): at Complete! a finish card covers the lesson's lower panel and its footer row; its X gives them back.
// 'practice-complete' is the screen as the player gets it (the card up); this state is the same screen after the X, for the gates that
// read the footer's icon row at Complete! (157, 172, 227, 26). Throws if no card was there to close, so a gate cannot read a state it missed.
S['practice-complete-closed']=async(b)=>{await S['practice-complete'](b);const had=await b.page.evaluate(()=>{const x=document.querySelector('[data-ct="lesson-finish-close"]');if(!x)return false;x.click();return true;});
  if(!had)throw new Error('practice-complete-closed: no finish card to close at Complete!');await b.settle(400);};
S['practice-more']=async(b)=>{await S['practice-correct'](b);await tapBtn(b,/^More for this lesson$/,500);};   // #550 FMT-A-05 (Kunal's pick 12 Nov): one ⋯ per screen - the practice row's More actions moved into the bar's ⋯ sheet
S['practice-bottom-more']=async(b)=>{await S['practice-correct'](b);await tapBtn(b,/^More for this lesson$/,500);};
S['close']=async(b)=>{await S['practice-correct'](b);await tapBtn(b,/^Close lesson$/,600);};
S['gambits-list']=async(b)=>{await group(b,'Gambits');};
S['gambit-demo-end']=async(b)=>{await openLesson(b,'Gambits',0);await startDemoPaused(b);await toEnd(b);};
S['gambit-practice-m0']=async(b)=>{await S['gambit-demo-end'](b);await tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,500);};
S['gambit-practice-correct']=async(b)=>{await S['gambit-practice-m0'](b);await b.move('e2','e4',1200);};
S['endgames-list']=async(b)=>{await group(b,'Endgames');};
const KQM=/^King & Queen Mate$/;   // LS38 (batch 18): by its name, for the first row is Fool's Mate now, a Black lesson of four moves from the start
S['endgame-demo-end']=async(b)=>{await openLesson(b,'Endgames',KQM);await startDemoPaused(b);await toEnd(b);};
S['endgame-practice-m0']=async(b)=>{await S['endgame-demo-end'](b);await tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,500);};
S['endgame-practice-complete']=async(b)=>{await openLesson(b,'Endgames',KQM);const pairs=await lineSquares(b);await tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,500);const side=(await lessonSide(b))||'w';await playLine(b,pairs,side);};
S['tactics']=async(b)=>{await group(b,'Tactics');};
S['longnote']=async(b)=>{await openLesson(b,'Endgames',/^Back-Rank Mate$/);await startDemoPaused(b);await fwd(b,1);};
// kg-demo-end / kg-practice-m0 [#550; jobs/five-gates-enter-their-state-by-tapping-a-dev-gallery-card-2026-10-01]: the King's Gambit lesson
// (the one gallery cards 3 and 4, k11, opened by LIB index) reached the way a player reaches it - Discover -> Gambits -> King's Gambit,
// Got it, the demo stepped to its last move; then 'Now I'll try it' for practice before the first move. k11-demo-end and k11-practice were
// b.card(3,2500) and b.card(4,2500); they are now these states, so nothing in this file taps a gallery card.
S['kg-demo-end']=async(b)=>{await openLesson(b,'Gambits',/King's Gambit(?!:)/);await startDemoPaused(b);await toEnd(b);};
S['kg-practice-m0']=async(b)=>{await S['kg-demo-end'](b);await tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,500);};
S['k11-demo-end']=async(b)=>{await S['kg-demo-end'](b);};
S['k11-practice']=async(b)=>{await S['kg-practice-m0'](b);};

module.exports={tapAnalyze,openSections,states:S,tapBtn,hasBtn,btnRects,textRect,scrollers,rows,noteText,ready,demoPly,playBtnLabel,inLesson,closeSheet,openLesson,openRow,group,pickLine,startDemoPaused,fwd,toEnd,lineSquares,playLine,lessonSide,NOTE,
  notes:'Discover -> group tile -> lesson row (intro card held by touching it) -> Got it -> pause at once -> Back/Forward a move by aria-label; ply read from the note box; practice moves are piece-tap then target-tap, the app replies after 420 ms; the line squares of any lesson come from the demo highlights (lineSquares).'};
