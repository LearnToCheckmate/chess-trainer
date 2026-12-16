'use strict';
// gates/regress/291-review-six-icons-and-the-light-dark-graph.js - GAME REVIEW: SIX ICONS AT THE FOOT, AND THE GRAPH BETWEEN THE MOVES AND THE
// ICONS, LIGHT FOR WHITE AND DARK FOR BLACK. TC-R532a..f.
//
// WHY [#554 item 115; jobs/game-review-six-icons-and-the-key-moves-graph-between-the-moves-and-the-buttons-light-for-white-dark-for-black-2026-11-18,
// his pick on questions/Q26 (11:19pm EST Tue 17 Nov 2026), his note on Q28 (11:41pm: "the top in the bottom of the ground is like grey and black,
// which is not a lot of contrast, especially since it's a narrow"), the redrawn graph accepted in chat at about 2:30pm Wed 18 Nov, and his FB-08
// note ("add a way to get to the first and the last move played also so those are two extra buttons")]. Picture: claude/agents/desk/Q26-v2.png.
// Card 70's standard buttons win where they differ from the picture (the orchestrator's q8 ruling): First and Last are the solid stepping
// triangle with a bar (StepEnd), and nothing on the row is blue.
// WHAT IT ASSERTS, at kunal761 and se, Classic and Playful, at the start, at move 10 and at move 5 (a move with a two-line explanation):
//  a  DENOMINATOR the review's moves view was reached at that ply (the counter reads N/33);
//  b  the bottom row is SIX buttons, in this order by name: First move, Previous move, Next key moment, Analyze this position, Next move,
//     Last move - every one at least 44 wide, and 44 tall where the row is the full form (the small phone's thin row is 32 tall by card 74,
//     his pick, and is asserted at its own 32);
//  c  the graph is drawn, between the moves line and the row (its top at or under the moves line's bottom, its bottom at or above the row's
//     top), at least 40 tall at the start at kunal761 (16 at 320x568, whose whole gap is 65px) and at least 16 tall (slim) under an explanation;
//  d  its two fills are White's light side (the path from the bottom up to the line) and Black's dark side (behind it), at least 3 to 1
//     apart - the old grey over black was 1.3 to 1 - and the dashed middle line is drawn after both, so it sits over them;
//  e  at a move, the current-move mark is yellow with a dark edge: yellow at least 3 to 1 on the dark fill, the edge at least 3 to 1 on the
//     light fill, so it shows on both;
//  f  First goes to the start (0/33) and Last to the last move (33/33).
// KNOW ITS LIMIT: when an explanation fills all three of the why box's lines there is no room under it and the graph still gives way (the
// board never moves and nothing is drawn over text); this gate does not assert a graph there. At 320x568 that is every move with an
// explanation (the moves line to the row is 65px, measured on #554): there c, d and e are asserted at the start only and each move is a NOTE.
// CONTROL-RECORD: e01b0abc 2026-12-01 total=65 red=46 scope=trial:10bd1785202d how=#554 item 115: THE TREE BEFORE THE CHANGE (2638e3af, the four-button row, grey over black, the graph hidden under 40px of room), CT_SRC its chess.jsx - TC-R532b (four buttons), TC-R532c (no graph under an explanation at kunal761, and none at all at 320x568, whose start leaves 25px of room against the old 40), TC-R532d (no light or dark fill hooks), TC-R532e and TC-R532f (no First or Last) red at both phones and both skins; the denominators and zero errors green. The fix 65/0 (trial 8ecf5c409eba) (the gate as run is e01b0abc; the control tree 2638e3af)
// CONTROL-RECORD: f09d0bc4 2026-12-01 total=71 red=6 scope=trial:0b6b311346ed how=#554 B4h, q19 C's re-pin made controllable: the lead tree with the line cards off (a5382b53's chess.jsx, CT_SRC it) - the new TC-R532c line (three line cards between the moves line and the graph) red at kunal761 in both skins at ply 0, 5 and 10 (no card); every other line green, as the re-pinned 16px floor is on both trees (64 and 26 there, 17 with the cards). b5h's 553ae893 with this gate 67/0 (trial d6eb32cc9306)
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=67 red=10 scope=trial:d1a53885b585 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/game-review-six-icons-and-the-key-moves-graph-between-the-moves-and-the-buttons-light-for-white-dark-for-black-2026-11-18.json, run at base 3bd69f73; the real tree bundle e232c3600f23 passed every checked line): break the-old-grey-and-black-fills, White's side drawn grey over Black's dark again (1.3 to 1), his 11:41pm note. Held at kunal761 only since #555 (B1, task 2): at 320x568 the graph is not drawn (#554 q19 C, the three line cards' 44px row leaves 19px under the graph's 24px floor; gate 291 notes 'no graph at 320x568' and asks no TC-R532d there), so no colour of its fill can show and this break read BLIND there on 51099e9c. The real code must still pass at 320x568 - red: TC-R532d, TC-R532e
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=67 red=28 scope=trial:163a51dcdc65 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/game-review-six-icons-and-the-key-moves-graph-between-the-moves-and-the-buttons-light-for-white-dark-for-black-2026-11-18.json, run at base 3bd69f73; the real tree bundle e232c3600f23 passed every checked line): break first-and-last-missing, the row is back to four icons, no First or Last (his FB-08 note) - red: TC-R532b, TC-R532f
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=67 red=22 scope=trial:e2a45a4cf64c how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/game-review-six-icons-and-the-key-moves-graph-between-the-moves-and-the-buttons-light-for-white-dark-for-black-2026-11-18.json, run at base 3bd69f73; the real tree bundle e232c3600f23 passed every checked line): break the-graph-only-at-the-start, the graph gives way under 40px again, so it is gone under every explanation - red: TC-R532c, TC-R532d, TC-R532e
// CONTROL-RECORD: 42a104aa 2026-12-10 total=67 red=6 scope=trial:425964f38c18 how=#555 B2, the one board height re-key (jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09): THE TREE BEFORE (a33b4ddf's chess.jsx) - TC-R532c red at kunal761 in both skins at ply 0, 5 and 10 (the graph in the band under the cards, 25 tall, not under the top row); on trial 430548cddc07 (the re-keyed tree) green
// CONTROL-RECORD: 0b7517de 2026-12-16 total=67 red=12 scope=trial:4b17823ca136 how=LY20 (batch 17, B2), THE TREE BEFORE: 1d6f8458's chess.jsx (base.js, the run head the job started from; his q6 = Desk 202 A pick A not built) - TC-R532b both lines (the seven with Flip board, and each 44 wide) red at kunal761 in both skins at ply 0, 10 and 5 (base: six at 52.5); se green (six at 320 by design). Trial 67/0
// SELECTOR-OPENED: eval-graph-black reading=presence B6 batch 17: TC-R532d compares the black side's colour read through this hook against the white side's
// SELECTOR-OPENED: eval-graph-white reading=presence B6 batch 17: TC-R532d compares the white side's colour read through this hook against the black side's
// SELECTOR-OPENED: eval-graph-cur reading=presence B6 batch 17: TC-R532e measures the current move mark's colour read through this hook
// SELECTOR-OPENED: rev-graph-top reading=presence B6 batch 17: at kunal761 TC-R532c needs the graph found under this hook (or the band's) placed between the top row and the strip; on absence r.g is null and the line is red
// SELECTOR-OPENED: rev-line-card reading=presence B6 batch 17: TC-R532c q19 C needs three visible cards read through this hook
const L=require('../lib');const R=require('../drive/review');const fs=require('fs'),path=require('path');
const src=fs.readFileSync(process.env.CT_SRC||path.join(L.ROOT,'chess.jsx'),'utf8');
const skinIdx=(key)=>{const a=src.indexOf('const SKINS=[');const keys=[...src.slice(a,src.indexOf('\n];',a)).matchAll(/\{ key:'([a-z]+)'/g)].map(m=>m[1]);return keys.indexOf(key);};
const SKIN={classic:{store:{ct_skin:String(skinIdx('classic'))},pro:false},playful:{store:{ct_skin:String(skinIdx('playful'))},pro:true}};
const WANT=['First move','Previous move','Next key moment','Analyze this position','Next move','Last move'];
// batch 17 LY20 (his q6 = Desk 202 A, pick A): at 360 wide and up the row is SEVEN - Flip board between Analyze and the forward arrows; at 320 the six
const WANT7=['First move','Previous move','Next key moment','Analyze this position','Flip board','Next move','Last move'];
const lum=(c)=>{const v=(String(c).match(/[\d.]+/g)||[]).slice(0,3).map(Number).map(x=>x/255).map(x=>x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4));return 0.2126*v[0]+0.7152*v[1]+0.0722*v[2];};
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return Math.round(((Math.max(x,y)+0.05)/(Math.min(x,y)+0.05))*100)/100;};
const hexRgb=(h)=>{h=String(h||'').trim();if(/^#[0-9a-f]{6}$/i.test(h))return 'rgb('+[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join(', ')+')';return h;};
const read=(b)=>b.page.evaluate(()=>{
  const row=document.querySelector('[data-ct="rev-row1"]');const btns=row?[...row.querySelectorAll('button')].map(x=>{const r=x.getBoundingClientRect();return {n:x.getAttribute('aria-label')||'',w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10};}):[];
  const tb=document.querySelector('[data-ct="rev-toolbar"]');const st=document.querySelector('[data-mstrip]');
  const box=document.querySelector('[data-ct="rev-graph-top"] [data-ct="eval-graph"]')||document.querySelector('[data-ct="rev-graph-band"] [data-ct="eval-graph"]');   /* #555 B2 one board height: on a tall phone the graph is under the top row */
  const _hd=document.querySelector('[data-ct="rev-head"]'),_sr=document.querySelector('[data-ct="strip-row"]'),_pb=document.querySelector('[data-ct="pbar-bottom"]');const svg=box&&box.querySelector('svg');
  const g=svg&&svg.getBoundingClientRect();const kids=svg?[...svg.children]:[];
  const bk=svg&&svg.querySelector('[data-ct="eval-graph-black"]'),wh=svg&&svg.querySelector('[data-ct="eval-graph-white"]');
  const dash=kids.find(k=>k.tagName==='line'&&k.getAttribute('stroke-dasharray'));const cur=svg&&svg.querySelector('[data-ct="eval-graph-cur"]');
  const edge=cur&&cur.previousElementSibling;
  const _rc=document.querySelector('[data-ct="rev-compact"][data-ply]');const cnt=_rc?(_rc.getAttribute('data-ply')+'/'+_rc.getAttribute('data-plies')):([...document.querySelectorAll('span,div')].map(e=>(e.childElementCount===0?(e.textContent||'').trim():'')).find(t=>/^\d+\/\d+$/.test(t))||null);   /* #554 q19 C: the counter is in the grade sheet on an upright phone; the band carries the ply */
  return {headB:_hd?Math.round(_hd.getBoundingClientRect().bottom*10)/10:null,stripTop:_sr?Math.round(_sr.getBoundingClientRect().top*10)/10:null,pbB:_pb?Math.round(_pb.getBoundingClientRect().bottom*10)/10:null,btns,tbTop:tb?Math.round(tb.getBoundingClientRect().top*10)/10:null,stripBot:st?Math.round(st.getBoundingClientRect().bottom*10)/10:null,
    g:g?{t:Math.round(g.top*10)/10,b:Math.round(g.bottom*10)/10,h:Math.round(g.height*10)/10}:null,
    black:bk?bk.getAttribute('fill'):null,white:wh?wh.getAttribute('fill'):null,
    dashAfter:!!(dash&&bk&&wh&&kids.indexOf(dash)>kids.indexOf(bk)&&kids.indexOf(dash)>kids.indexOf(wh)),
    cur:cur?cur.getAttribute('stroke'):null,edge:edge&&edge.tagName==='line'?edge.getAttribute('stroke'):null,cnt,thin:!!(row&&row.closest('[data-ct="rev-toolbar"]')&&btns.length&&btns[0].h<40)};});
L.run(async()=>{
  for(const geo of ['kunal761','se'])for(const sk of ['classic','playful']){const K=SKIN[sk];
    const b=await L.launch(L.geoOpts({geo,name:'291',store:K.store,pro:K.pro}));const T=geo+' '+sk+' ';
    try{await b.open();
      for(const ply of [0,10,5]){let r=null,err=null;
        try{await R.ensureReview(b,"opera");await R.startReview(b);await R.goPly(b,ply);await b.settle(1200);r=await read(b);}catch(e){err=String(e&&e.message||e).slice(0,140);}
        const t=T+'ply '+ply+': ';
        L.say(!!r&&r.cnt===ply+'/33',t+'TC-R532a DENOMINATOR the moves view at this ply ('+(r&&r.cnt)+')'+(err?' '+err:''));
        if(!r)continue;
        const names=r.btns.map(x=>x.n);const W=geo==='se'?WANT:WANT7;const ord=names.length===W.length&&W.every((w,i)=>names[i].indexOf(w)===0);
        const hMin=r.thin?32:44;const small=r.btns.filter(x=>x.w<44||x.h<hMin-0.5);
        L.say(ord,t+'TC-R532b the bottom row is '+(geo==='se'?'six buttons in Q26 order':'seven, Q26 with Flip board before the forward arrows (LY20)')+' ('+names.join(' | ')+')',names);
        L.say(ord&&small.length===0,t+'TC-R532b ... each at least 44 wide and '+hMin+' tall'+(r.thin?' (the thin row, card 74)':'')+' ('+r.btns.map(x=>x.w+'x'+x.h).join(', ')+')',r.btns);
        /* RE-PINNED [#554 q19 C - his Desk pick on card 116 (docs/run-answers orchestrator-B15-DESK-ANSWERS-Q12-TO-Q19-2026-12-01 part 7), later than
           Q26 - and the lead's call of 1 Dec that C's three cards take the graph's start-of-review room and the graph slims to what is left]: the
           band under the strip now holds the three line cards (85px at 375x761) and the grade row and explanation are in a sheet, so at 375x761
           the graph has 25px at every ply (a 17px drawing; it was at least 40 at the start, under 40 under an explanation) and at 320x568 none -
           the cards' 44px row leaves 19px, under the graph's 24px floor (GRAPH_SLIM_MIN). Was: room 40 at the start at kunal761, 16 elsewhere. */
        const room=16;
        if(geo==='se'&&!r.g){L.note(t+'no graph at 320x568: '+(r.tbTop-r.stripBot)+'px between the moves line and the row, and the three line cards take 44 of it (q19 C; KNOW ITS LIMIT)');continue;}
        /* RE-KEYED [#555 B2, jobs/the-board-starts-at-one-height-on-every-screen-with-a-board-2026-12-09, his pick docs/run-answers
           build__1796689671409-q18-answer and his note of 3:07pm: "we've got the graph at the bottom, which is barely visible, so we could
           probably put that on top"]: at kunal761 the graph is drawn UNDER THE TOP ROW and above the move strip, in the room that puts the board
           at 226 (63.5 there, a 55 drawing) - at least 40 tall; the line cards are under the bottom player bar, two whole above the row (the
           third scrolls in the band). Elsewhere (under the tall fit) the band reading below is kept. */
        if(geo==='kunal761'){L.say(!!r.g&&r.g.h>=40&&r.headB!=null&&r.g.t>=r.headB-0.5&&r.stripTop!=null&&r.g.b<=r.stripTop+0.5,t+'TC-R532c the graph is drawn under the top row ('+r.headB+') and above the move strip ('+r.stripTop+'), at least 40 tall ('+(r.g?r.g.t+'-'+r.g.b+', '+r.g.h:'none')+')',r.g);
          const lc=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="rev-line-card"]')].filter(e=>{const q=e.getBoundingClientRect();return q.width>0&&q.height>0;}).map(e=>{const q=e.getBoundingClientRect();return {t:Math.round(q.top*10)/10,b:Math.round(q.bottom*10)/10};}));
          L.say(lc.length===3&&r.pbB!=null&&r.tbTop!=null&&lc.every(c=>c.t>=r.pbB-0.5)&&lc.slice(0,2).every(c=>c.b<=r.tbTop+0.5),t+'TC-R532c q19 C: the three line cards are under the bottom player bar ('+r.pbB+'), the first two whole above the row ('+r.tbTop+'): '+JSON.stringify(lc),{lc,pbB:r.pbB,tbTop:r.tbTop});}
        else L.say(!!r.g&&r.g.h>=room&&r.stripBot!=null&&r.g.t>=r.stripBot-0.5&&r.tbTop!=null&&r.g.b<=r.tbTop+0.5,t+'TC-R532c the graph is drawn between the moves line ('+r.stripBot+') and the row ('+r.tbTop+'), at least '+room+' tall ('+(r.g?r.g.t+'-'+r.g.b+', '+r.g.h:'none')+')',r.g);
        /* #554 B4h (the lead's call, 1 Dec): what q19 C IS at his phone - the band under the moves line holds the three line cards, and the graph
           is under them. The floor of 16 above cannot tell C from the cards-off tree (64 and 26 there, 17 here), so this line is the one that can. */
        /* (the old q19 C line - three cards between the moves line and the graph - is replaced by the kunal761 block above) */
        const fr=(r.black&&r.white)?ratio(hexRgb(r.white),hexRgb(r.black)):0;
        L.say(fr>=3&&lum(hexRgb(r.white))>lum(hexRgb(r.black))&&r.dashAfter,t+'TC-R532d White\'s side light, Black\'s side dark, '+fr+':1 apart (at least 3), the dashed middle line over both ('+r.white+' / '+r.black+', dash after: '+r.dashAfter+')',{white:r.white,black:r.black});
        if(ply>0){const y=r.cur?ratio(hexRgb(r.cur),hexRgb(r.black||'#000000')):0,e=r.edge?ratio(hexRgb(r.edge),hexRgb(r.white||'#ffffff')):0;
          L.say(y>=3&&e>=3,t+'TC-R532e the current move\'s mark: yellow '+y+':1 on the dark side, its dark edge '+e+':1 on the light side ('+r.cur+', edge '+r.edge+')',{cur:r.cur,edge:r.edge});}
      }
      let f=null,l=null;
      try{await b.page.locator('[data-ct="rev-row1"] button[aria-label="Last move"]').click({timeout:3000});await b.settle(600);l=(await read(b)).cnt;
        await b.page.locator('[data-ct="rev-row1"] button[aria-label="First move"]').click({timeout:3000});await b.settle(600);f=(await read(b)).cnt;}catch(e){L.note(T+'first/last: '+String(e).slice(0,140));}
      L.say(l==='33/33'&&f==='0/33',T+'TC-R532f Last goes to the last move ('+l+') and First to the start ('+f+')');
      L.say(b.errs.length===0,T+'TC-R532 zero app errors',b.errs.slice(0,3));
    }catch(e){L.say(false,T+'TC-R532 the run reached the review ('+String(e).slice(0,140)+')');}
    await b.browser.close();}
});
