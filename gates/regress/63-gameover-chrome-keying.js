// regress/63-gameover-chrome-keying.js  -  #437.
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: 375x730 (kunal730), 320x568 (se) and 730x375 sideways: the game-over chrome keyed upright and sideways, at the columns #437 measured.
// THE DEFECT: the play control row was chosen from `isOver`, which is getStatus(boardGame), and boardGame is
// playHist[pvIdx] while Back/Forward preview an earlier ply. So stepping back inside a FINISHED game rebuilt the
// row as a LIVE row: an enabled Hint whose handler returns immediately on getStatus(game), with Review and
// Rematch gone until you stepped Forward again. #437 keys that chrome to `_gameOver`, read from the real game.
//
// WHY THIS GATE IS SHAPED THE WAY IT IS, and each of these is a trap this repository has already paid for:
//  * THE INSTRUMENT IS PROVED BEFORE IT IS BELIEVED. The dead-Hint assertion is an ABSENCE claim - "tapping this
//    changes nothing" - and CLAUDE.md's rule is that an absence is worthless until the instrument is shown able to
//    move. So A1/A2 tap Hint in a LIVE game FIRST and require the 64-square signature to move there. If the
//    instrument is dead, this gate fails on the good bundle rather than passing vacuously on a broken one.
//  * IT LOCATES THE ROW BY WHAT THE SCREEN SAYS, never by a data-ct this build adds. #432 shipped three assertions
//    keyed to an attribute its own commit created; against the one bundle in existence where the defect was live,
//    the selector came back null and the assertion that the defect was ABSENT went green. _CBtn already renders
//    title={label}, so the labels are the shipped surface and were there before #437.
//  * IT ASSERTS THE STATE WAS REACHED. #385's "no bubble in analysis mode" passed against a bundle with the guard
//    deleted, because it never checked it had arrived. So before every step-back assertion this gate proves the
//    game really ended (the result card names the ending) AND that the step back really happened (the board's own
//    64-square signature differs from the terminal one). Both are one line each.
//  * IT COVERS THE THREE TERMINAL KINDS SEPARATELY, because `_gameOver` has two terms - playEnd and
//    getStatus(game). Checkmate exercises ONLY the getStatus half (playEnd is null on a mate); resignation and the
//    repetition draw exercise ONLY the playEnd half. A gate that drove just one of them would leave half the
//    predicate untested, which is the #375 single-worker-fallback mistake.
'use strict';
const L=require('../lib');

// The 64-square signature: each square's own background and shadow, every NON-piece child overlay, and the piece
// text/glyph in it. This is the instrument the #436 auditor used to show the Hint was inert, re-derived here.
const sigOf=(b)=>b.page.evaluate(()=>{
  const els=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));
  let best=null;for(const e of els){const r=e.getBoundingClientRect();if(r.width<40)continue;if(!best||r.width>best.r.width)best={e,r};}
  if(!best)return null;
  return [...best.e.children].slice(0,64).map(k=>{
    const cs=getComputedStyle(k);
    const kids=[...k.children].map(c=>{const s=getComputedStyle(c);const r=c.getBoundingClientRect();
      return c.tagName+':'+s.backgroundColor+':'+s.backgroundImage.slice(0,40)+':'+s.opacity+':'+s.border+':'+Math.round(r.width)+'x'+Math.round(r.height);}).join(',');
    return cs.backgroundColor+'|'+cs.boxShadow+'|'+kids+'|'+(k.innerText||'').trim();
  }).join(';');
});

// The control row, read off the rendered labels _CBtn has always emitted as title=.
const rowOf=(b)=>b.page.evaluate(()=>{
  const want=['Moves','Back','Forward','Review','Rematch','Hint','Flip','More'];
  const all=[...document.querySelectorAll('button')].filter(x=>{const t=(x.title||'').trim();const r=x.getBoundingClientRect();
    return want.indexOf(t)>=0&&r.width>1&&r.height>1&&r.top<innerHeight&&r.bottom>0;})
    .map(x=>{const r=x.getBoundingClientRect();const cs=getComputedStyle(x);
      return {label:(x.title||'').trim(),x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,dis:!!x.disabled,op:cs.opacity};});
  if(!all.length)return {labels:[],items:[]};
  // the row is the densest y band: take the modal y, within 3px
  const ys=all.map(a=>a.y).sort((p,q)=>p-q);let bandY=ys[0],bandN=0;
  for(const y of ys){const n=all.filter(a=>Math.abs(a.y-y)<=3).length;if(n>bandN){bandN=n;bandY=y;}}
  const items=all.filter(a=>Math.abs(a.y-bandY)<=3).sort((p,q)=>p.x-q.x);
  return {labels:items.map(i=>i.label),items};
});

// The More bottom sheet's items, also read off their rendered labels.
const sheetOf=(b)=>b.page.evaluate(()=>{
  const sh=[...document.querySelectorAll('div')].filter(d=>{const st=getComputedStyle(d);return st.position==='fixed'&&(+st.zIndex)>=9990;});
  if(!sh.length)return null;
  const items=[...sh[0].querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1;})
    .map(x=>{const r=x.getBoundingClientRect();return {label:(x.innerText||x.title||'').replace(/\s+/g,' ').trim(),x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,dis:!!x.disabled};});
  return items;
});

const resultText=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="result-card"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});

L.run(async()=>{
 for(const geo of (process.env.CT_G63_F_ONLY==='1'?[]:['kunal730','se'])){
  const G=geo+': ';

  // ================= A. THE INSTRUMENT, PROVED ON A LIVE GAME BEFORE IT IS TRUSTED =================
  {
    const b=await L.launch({geo:L.geoKey(geo),name:'gk-live-'+geo});await b.open();
    /* #550 HEX-R-10: there is no Hint against a person any more (Pass & Play's is disabled), so the instrument is validated where a Hint
       works - a live game against the computer, four plies in - and the Hint is now the engine's move, so it is read up to 4s after the tap. */
    await require('../drive/play').states['cpu-4ply'](b);await b.settle(400);
    const row0=await rowOf(b);
    L.say(row0.labels.indexOf('Hint')>=0&&row0.labels.indexOf('Flip')>=0,
      G+'A1 live game: the row is the LIVE row (Hint and Flip present) - the control state this gate compares against',row0.labels.join(' · '));
    const before=await sigOf(b);
    L.say(!!before&&before.split(';').length===64,G+'A1b the 64-square signature reads 64 squares',before?before.split(';').length:null);
    const hint=row0.items.filter(i=>i.label==='Hint')[0];
    if(hint&&before){
      await b.page.mouse.click(hint.x+hint.w/2,hint.y+hint.h/2);let after=before;for(let k=0;k<16&&after===before;k++){await b.settle(250);after=await sigOf(b);}
      L.say(after!==before,G+'A2 INSTRUMENT VALIDATION: tapping Hint in a LIVE game MOVES the 64-square signature. Every "the Hint does nothing" assertion below is vacuous unless this one passes',{moved:after!==before});
    } else L.say(false,G+'A2 could not reach a live Hint button to validate the instrument',{hint:!!hint,sig:!!before});
    await b.close();
  }

  // ================= B/C/D. THE THREE TERMINAL KINDS =================
  // Each ends the game a different way, steps BACK, and asks the same four questions of the row.
  const kinds=[
    {id:'B',name:'checkmate',  term:/Checkmate/i, drive:async(b)=>{   // playEnd stays null: this exercises getStatus(game) alone
        await b.move('f2','f3',500);await b.move('e7','e5',500);await b.move('g2','g4',500);await b.move('d8','h4',500);await b.settle(1100);}},
    {id:'C',name:'resignation',term:/Resign/i,   drive:async(b)=>{   // playEnd={reason:'resign'}: exercises the playEnd half alone
        await b.move('e2','e4',500);await b.move('e7','e5',500);await b.settle(300);
        await b.tapText(/^More$/).catch(()=>{});await b.settle(600);
        await b.tapText(/^Resign$/).catch(()=>{});await b.settle(400);            // #375: the first tap only ARMS it
        await b.tapText(/^Tap again to resign$/).catch(()=>{});await b.settle(1100);}},
    {id:'D',name:'repetition draw',term:/Draw/i, drive:async(b)=>{   // playEnd={reason:'draw'}: the #414 auto-draw
        for(let i=0;i<5;i++){
          for(const [f,t] of [['g1','f3'],['g8','f6'],['f3','g1'],['f6','g8']]){await b.move(f,t,380);}
          const r=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="result-card"]');return e?(e.innerText||''):null;});
          if(r)break;                                        // the auto-draw has fired; do not keep tapping a dead board
        }
        await b.settle(1200);}},
  ];

  for(const k of kinds){
    const b=await L.launch({geo:L.geoKey(geo),name:'gk-'+k.name.replace(/ /g,'-')+'-'+geo});await b.open();
    await b.tile('Play');await b.tapText(/^Pass & Play$/);await b.tapText(/^Start game$/,{wait:900});
    // Read the LIVE sheet first, at ply 0 where the game is plainly playable. This is the positive control that
    // assertion 10's set difference is taken against; without it the absence check is a search for a word.
    await b.tapText(/^More$/).catch(function(){});await b.settle(700);
    const liveSheet=(await sheetOf(b))||[];
    await b.page.mouse.click(5,5);await b.settle(450);
    await k.drive(b);

    const res=await resultText(b);
    const endRow=await rowOf(b);
    const endSig=await sigOf(b);
    await b.shot('gk437-'+geo+'-'+k.name.replace(/ /g,'-')+'-end');

    // ARRIVAL CHECK 1: the game really ended, and ended the way this case intends.
    const arrived=!!res&&k.term.test(res);
    L.say(arrived,G+k.id+'1 ARRIVAL: the game ended by '+k.name+' and the result card says so',{result:res});
    L.say(endRow.labels.indexOf('Review')>=0&&endRow.labels.indexOf('Rematch')>=0,
      G+k.id+'2 at the terminal ply the row offers Review and Rematch',endRow.labels.join(' · '));

    if(arrived){
      await b.tapText(/^Back$/).catch(()=>{});await b.settle(350);
      await b.tapText(/^Back$/).catch(()=>{});await b.settle(600);
      const backSig=await sigOf(b);
      const backRow=await rowOf(b);
      await b.shot('gk437-'+geo+'-'+k.name.replace(/ /g,'-')+'-backx2');

      // ARRIVAL CHECK 2: we really stepped back. Without this, every assertion below is about the terminal ply.
      L.say(!!backSig&&backSig!==endSig,G+k.id+'3 ARRIVAL: stepping Back actually changed the position on the board',{moved:backSig!==endSig});

      // TC-PL-052 [#548, item (126); jobs/stepping-back-after-a-game-over-either-keeps-a-stale-result-or-drops-it-2026-09-29,
      // Kunal's choice questions/B8B-BACK-AFTER-GAME-OVER (final-only)]: the result is stated only at the last move. Two plies back
      // the status slot above the board must not carry the result's words, however the game ended. On main it does after a
      // resignation ('Resigned · Black wins' over a position from before the resignation) and does not after a mate.
      if(backSig&&backSig!==endSig){
        const slot=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-opening"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});
        L.say(slot!==null&&!k.term.test(slot)&&!/wins\b|drawn|Draw ½/i.test(slot),G+k.id+'3b TC-PL-052 two plies back inside a game that ended by '+k.name+', the status slot does NOT state the result ("'+slot+'") - it is shown only at the last move',{slot});
      }
      if(backSig&&backSig!==endSig){
        // THE DEFECT ITSELF.
        L.say(backRow.labels.indexOf('Review')>=0&&backRow.labels.indexOf('Rematch')>=0,
          G+k.id+'4 THE DEFECT: after stepping back inside a FINISHED game, Review and Rematch are STILL in the row. Before #437 they left x=191 and x=254 and did not return until you stepped Forward',backRow.labels.join(' · '));
        L.say(backRow.labels.indexOf('Hint')<0,
          G+k.id+'5 the live-only Hint has NOT reappeared on a finished game',backRow.labels.join(' · '));

        // The row must not have been rebuilt at all: same labels in the same order, same x positions.
        const same=endRow.labels.join(',')===backRow.labels.join(',');
        L.say(same,G+k.id+'6 the row is UNCHANGED across the step back - same controls, same order',{end:endRow.labels.join(' · '),back:backRow.labels.join(' · ')});
        if(same){
          const maxdx=Math.max(...endRow.items.map((it,i)=>Math.abs(it.x-(backRow.items[i]?backRow.items[i].x:1e6))));
          L.say(maxdx<=1,G+k.id+'6b and no control moved horizontally across the step back (max dx '+maxdx+'px)',{maxdx});
        }

        // AND THE INERT-CONTROL CHECK, which A2 has already proved able to move.
        const inert=[];
        for(const it of backRow.items){
          if(it.dis)continue;                                  // a correctly-disabled control is the app's own right idiom
          if(['Moves','Back','Forward','More','Rematch','Review','Flip'].indexOf(it.label)>=0)continue;  // these navigate or open, not board-visible
          const pre=await sigOf(b);
          await b.page.mouse.click(it.x+it.w/2,it.y+it.h/2);await b.settle(900);
          const post=await sigOf(b);
          if(post===pre)inert.push(it.label);
        }
        L.say(inert.length===0,G+k.id+'7 no board control in the row is enabled-but-inert (instrument proved live at A2)',{inert});

        // #437's FIFTH SITE, found by counting the class rather than eyeballing the grep: the More sheet showed
        // its Resign item on `!(isOver||playEnd)` too, so stepping back in a mated game put Resign back on a
        // finished game - and resign() returns immediately on getStatus(game), so it is inert exactly as the Hint
        // was. At the terminal ply isOver is already true and Resign is already hidden, so this changes no state
        // that was correct; it only stops the stepped-back state from resurrecting it.
        await b.tapText(/^More$/).catch(function(){});await b.settle(700);
        const overSheet=(await sheetOf(b))||[];
        await b.shot('gk437-'+geo+'-'+k.name.replace(/ /g,'-')+'-backx2-moresheet');
        const liveL=liveSheet.map(function(i){return i.label;}), overL=overSheet.map(function(i){return i.label;});
        L.say(overSheet.length>0,G+k.id+'9 ARRIVAL: the More sheet opened on the stepped-back finished game',{n:overSheet.length});
        // 9b POSITIVE CONTROL, and it exists because antagonist A proved the absence check below was VACUOUS without
        // one. A took the shipped #436, renamed the item Resign -> Forfeit and left the defect gating untouched, so
        // the sheet still resurrected it - and the old assertion PASSED, because it searched for a fixed string that
        // no longer existed. That is #432's trap in the opposite direction: the check and the thing checked were the
        // same string. Now the LIVE sheet is read first, through the SAME selector, and the defect is a DIFFERENCE.
        /* RE-KEYED [#557 batch 18 B11, PL14]: the live sheet is read at ply 0, where the row that ends the game says Leave game until the first move (gate 488); RES63 is either name of it. */
        const RES63=/resign|^(?:\S+\s+)?Leave game$/i;
        L.say(liveL.some(function(t){return RES63.test(t);}),G+k.id+'9b POSITIVE CONTROL: the LIVE game sheet offers a resign control, read with the same selector the absence check uses - so a rename or removal reddens HERE and names the cause',liveL.join(' | '));
        if(overSheet.length&&liveL.length){
          var gone=liveL.filter(function(t){return overL.indexOf(t)<0;});
          // #547 item (189) added Pass & Play's 'Agree a draw' to the LIVE sheet, which a finished game rightly drops too - the full
          // suite measured 'dropped: resign + Agree a draw' and went red. The set is now: resign exactly once, plus at most the other
          // live-only control. A finished sheet that kept resign still reds, which is the defect this line exists for.
          L.say(gone.filter(function(t){return RES63.test(t);}).length===1&&gone.every(function(t){return RES63.test(t)||/^(?:\S+\s+)?Agree to a draw$/i.test(t);}),
            G+k.id+'10 THE DEFECT, as a SET DIFFERENCE so a rename cannot make it pass: the finished sheet drops the resign control and nothing else but the other live-only control, Agree a draw (#547 (189)). On the shipped #436 it drops NOTHING, because stepping back resurrected it, and resign() returns immediately on getStatus(game) - a second enabled-but-inert control',{live:liveL.join(' | '),over:overL.join(' | '),dropped:gone});
          // 11 FLIP IS ABSENT AT GAME OVER, AND THAT IS KUNAL'S DECISION RATHER THAN THIS BUILD'S OPINION.
          // #437 first ADDED Flip to this sheet, because antagonist B measured that fixing the row above removed
          // the last route to it - and that was WRONG, caught by the suite going red on 46-play.js. The question
          // was already answered: decisions/q-play-flip-gameover [on the OLD Agent Metrics artifact 7UnnqXyJ5knRwB4t1qHaiN, not the tracker or the Desk - #547 item (177) found it there, v1, choice and build as quoted] (Kunal, #390) says "Flip a finished game in
          // Review instead", with no holding note. So the route is the Review screen BY DECISION, and what #437
          // removed was an ACCIDENTAL route that existed only through the defect this gate covers - stepping back
          // rebuilt the live row and Flip returned with it. This assertion pins the decided behaviour at the ply
          // the other assertions reach, so the accidental route cannot come back unnoticed. 46-play.js:282 asserts
          // the same property at the terminal ply; this is the stepped-back half, which that gate never visits.
          var flipInRow=backRow.labels.indexOf('Flip')>=0, flipInSheet=overL.some(function(t){return /flip/i.test(t);});
          L.say(!flipInRow&&!flipInSheet,G+k.id+'11 per decisions/q-play-flip-gameover (Kunal, #390: "Flip a finished game in Review instead"), Flip is offered NEITHER in the row NOR in the sheet on a finished game stepped back - the accidental route the old keying opened has not come back',{flipInRow:flipInRow,flipInSheet:flipInSheet,sheet:overL.join(' | ')});
        }
      }
    }
    L.say(b.errs.length===0,G+k.id+'8 zero app errors through '+k.name+' and the step back',b.errs.slice(0,3));
    await b.close();
  }
 }

 // ================= E. STEPPING BACK MOVES NOTHING ON SCREEN, AT FOUR GEOMETRIES [#547, item (62)] =================
 // jobs/ten-isover-readings-left-keyed-to-the-previewed-ply-2026-09-29. Five play-chrome sites still read `isOver`, which
 // is the PREVIEWED ply, so stepping Back inside a finished game re-mounted live chrome (the header Home button, the wide
 // Elo pill, the eval pill) and in the landscape column that churn moves the board. #547 re-keys them to `_gameOver`.
 // The job's case: reach a checkmate, record the board and the chrome at the terminal ply, step Back twice, and assert
 // the board's rect is unchanged to 0.6px AND the chrome's mounted state and rects are unchanged. The board assertion is
 // the one that matters. Both arrivals are asserted first (#385): the game ended by mate, and the step really moved the
 // position. Landscape is reached by mating in portrait and rotating, the route a real phone takes (gate 62's rule).
 // WHAT THIS BLOCK CANNOT SEE, MEASURED BY #547's OWN ANTAGONIST A AND STATED SO NOBODY READS IT AS A CONTROL [R18]. Against a
 // pre-fix bundle from 29b60c2 (md5 7764c96e00bd) E1-E5 are GREEN at kunal730, se and land730: this route is Pass & Play, and two
 // of the five re-keyed sites (the wide Elo pill, the eval pill) render only vs Computer, the header Home button cannot render in
 // a live game at all, and _livePlay is inert. So E pins the board and the bars across a step back - true and worth having - and
 // controls none of the five sites by name. A vs-Computer mate needs a set position (the Opera Game's 17.Rd8# from 'Play from
 // here'), and in the harness that route raises the Pro sheet first; building it is the named remainder of item (62).
 // [#549, item (38)] BUILT, as block F below: the vs-Computer mate is reached by the SCAN route (no Pro sheet, no cold analysis),
 // with a 1 min clock, and F names the eval pill, the wide Elo pill, `ticking` and `_myTurn` one assertion each.
 const chromeOf=(b)=>b.page.evaluate(()=>{
   const vis=(x)=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight;};
   const rr=(x)=>{const r=x.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)].join(',');};
   const home=[...document.querySelectorAll('button[title="Home"],[data-ct="play-home"]')].filter(vis).map(rr);
   const bars=[...document.querySelectorAll('[data-ct="pbar-top"],[data-ct="pbar-bottom"]')].filter(vis).map(x=>x.getAttribute('data-ct')+'@'+rr(x));
   return {home,bars};
 });
 if(process.env.CT_G63_F_ONLY!=='1')for(const [glab,gv] of [['kunal730','kunal730'],['se','se'],['land730',{w:730,h:375,safe:'',label:'730x375'}],['land730i',{w:730,h:375,safe:'51,31',label:'730x375 insets 51,31'}]]){
   const land=typeof gv==='object';
   const b=await L.launch({geo:L.geoKey(land?{w:375,h:730,safe:gv.safe,label:'375x730 then rotated to '+gv.label}:gv),name:'gk-E-'+glab});await b.open();
   await b.tile('Play');await b.tapText(/^Pass & Play$/);await b.tapText(/^Start game$/,{wait:900});
   await b.move('f2','f3',500);await b.move('e7','e5',500);await b.move('g2','g4',500);
   /* RE-KEYED [#557 B6, PL9, his Desk 233 B]: sideways the result is only the card over the board, which fades after about 3 seconds, so the
      phone is turned BEFORE the mate and E1 reads the card inside its 3 seconds (mate, turn, read took 2.6 s and raced the fade) */
   if(land){await b.page.setViewportSize({width:gv.w,height:gv.h});await b.settle(1500);}   // the insets ride on the launch (ct_safe), as on a real phone
   await b.move('d8','h4',500);await b.settle(1100);
   /* #547, the full suite: E1 read only [data-ct=result-card], and in LANDSCAPE the result is not a card - the rail's head
      [data-ct=play-opening] reads 'Checkmate! · Black wins' (measured on a1b7914 and c7f6a1228e43). E1 went red at land730/land730i on
      every bundle since block E was written at 5386af5, which was never a defect in the app. It now reads the card, or in landscape
      the rail head - and still requires the word Checkmate, so a game that did not end reds it. */
   const res=(await resultText(b))||(land?await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="land-result"]')||document.querySelector('[data-ct="play-opening"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;}):null);   /* #550 a23: the sideways finished game states its result in land-result, with Back and Forward at its right end as icons named by aria-label */
   const arrived=!!res&&/Checkmate/i.test(res);
   L.say(arrived,glab+': E1 ARRIVAL the game ended by checkmate and the result card says so',{result:res});
   const endBoard=await b.board(), endChrome=await chromeOf(b), endSig=await sigOf(b);
   await (land?b.page.locator('button[aria-label="Back"]:visible').first().click({timeout:4000}):b.tapText(/^Back$/)).catch(()=>{});await b.settle(350);
   await (land?b.page.locator('button[aria-label="Back"]:visible').first().click({timeout:4000}):b.tapText(/^Back$/)).catch(()=>{});await b.settle(700);
   const backBoard=await b.board(), backChrome=await chromeOf(b), backSig=await sigOf(b);
   await b.shot('gk547-E-'+glab+'-backx2');
   const stepped=!!backSig&&!!endSig&&backSig!==endSig;
   L.say(stepped,glab+': E2 ARRIVAL stepping Back twice really changed the position on the board',{moved:stepped});
   if(arrived&&stepped){
     const d=(k)=>endBoard&&backBoard?Math.abs(endBoard[k]-backBoard[k]):null;
     L.say(!!endBoard&&!!backBoard&&d('y')<0.6&&d('w')<0.6&&d('x')<0.6,
       glab+': E3 THE BOARD DID NOT MOVE across the step back in a finished game - rect unchanged to 0.6px (chrome keyed to the previewed ply re-mounts and moves it)',{end:endBoard,back:backBoard});
     L.say(JSON.stringify(endChrome)===JSON.stringify(backChrome),
       glab+': E4 and the play chrome is unchanged - the same Home controls and player bars, at the same rects, mounted at the terminal ply and two plies back',{end:endChrome,back:backChrome});
   }
   L.say(b.errs.length===0,glab+': E5 zero app errors through the mate and the step back',b.errs.slice(0,3));
   await b.close();
 }
 // ================= F. THE SAME STEP BACK VS THE COMPUTER, WITH A CLOCK [#549, item (38)] =================
 // jobs/ten-isover-readings-left-keyed-to-the-previewed-ply-2026-09-29, the remainder #548 set aside: block E plays Pass & Play,
 // so the re-keyed sites that render only vs the Computer (the eval pill in the top bar, the wide Elo pill) and the two that need a
 // time control (`ticking` on the clock pill, `_myTurn`'s ring on the player bar - coverageOfTheFourMovedSites) were asserted by
 // nothing. THE ROUTE: the human cannot force a mate on the engine from move 0, so the game starts from a SET POSITION one move from
 // mate (White: Qxf7#), loaded by the SCAN route with the scanner doubled, the seam gates/regress/28 and 55 already use - not by
 // Review's "Play from here", which costs a cold analysis per launch. MEASURED on this route before it was written (c9933e8a8949,
 // 375x730): no Pro sheet, the '1 min' chip taps on the setup sheet after the scan, and the live game shows the eval pill 'M1', the
 // White clock ticking (rgba(110, 180, 90, 0.22)) and the 3px turn ring - so F1 is the PRESENCE each absence below is taken against.
 // Each site is asserted BY NAME, at the terminal ply and two plies back, so a re-mount on the step back is a named red.
 // CONTROL-RECORD: cea4753 2026-11-12 total=143 red=4 scope=trial:c3792a12131c how=#550 a23 re-key: the land-result row's headline blanked (it reads 'Black wins' with no Checkmate) - E1 and F2 red at land730 and land730i; on the un-mutated trial 10a6845dd946 159/0
// CONTROL-RECORD: 0e3e55d 2026-11-06 total=159 red=18 scope=full how=#549 item (38) block F control: ticking, _myTurn, the play eval pill and the wide Elo pill keyed back to isOver&&!playEnd, trial md5 d155b8ff65b6 - F5 F6 F7 F9 red at kunal730 se land730 land730i and F8 at land730 land730i
// CONTROL-RECORD: 930fa2a2 2026-12-14 total=61 red=4 scope=trial:4fa1c722c1e6 how=batch 17 B4 QA15, CT_G63_F_ONLY=1: the tree before the fix (a83938be's chess.jsx, _fin shows eloMsg on a stepped-back ply) - F11 red at kunal730, se, land730 and land730i ('▲ Strength now ~850 Elo' two plies back); the fix trial fcc67fc0c9d7 61/0 (and before the rebase onto a83938be: 6f98563e3985 57/4 against 6b1f1c5560e7 61/0)
// CONTROL-RECORD: 1b1553d3 2026-12-21 total=171 red=2 scope=trial:804514a49038 how=#557 PL9 B6 re-key (his Desk 233 B), THE TREE BEFORE (d7673964's chess.jsx, the pill in the right-hand card): F8 red at land730 and land730i (the pill mounted at both plies); the fix (trial 8d4569a1c21c) 171/0
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=61 red=8 scope=trial:659e04656a1c how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--63.json, break the-clock-ticks-again-on-a-stepped-back-move: the player bar keys its ticking clock to the position on the board, so stepping back in a finished game starts it again - red: "F kunal730: F6 no CLOCK ticks two plies back in a finished game - `ticking` reads the real"; the real code (bundle 15a7e820890d) 61 of 61 in the same run
// CONTROL-RECORD: 0b642105 2026-12-26 total=61 red=8 scope=env:CT_G63_F_ONLY=1,trial:c5563ca9539a how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-full-test-can-end-green-on-this-batch-2026-12-23--63.json, break the-clock-ticks-again-on-a-stepped-back-move: the player bar keys its ticking clock to the position on the board, so stepping back in a finished game starts it again - red: "F kunal730: F6 no CLOCK ticks two plies back in a finished game - `ticking`...", "F kunal730: F9 and the whole vs-Computer play chrome is unchanged across the...", "F se: F6 no CLOCK ticks two plies back in a finished game - `ticking` reads..."; each of them passes on the code as it stands (171 of 171 in the checks' own run, k5)
 const zlib=require('zlib');
 const png8=()=>{const w=8,h=8,raw=Buffer.alloc(h*(1+w*3));for(let y=0;y<h;y++){raw[y*(1+w*3)]=0;for(let x=0;x<w*3;x++)raw[y*(1+w*3)+1+x]=((x+y)%2)?200:40;}
   const T=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=(c&1)?(0xedb88320^(c>>>1)):(c>>>1);T[n]=c>>>0;}
   const crc=(buf)=>{let c=0xffffffff;for(let i=0;i<buf.length;i++)c=T[(c^buf[i])&0xff]^(c>>>8);return (c^0xffffffff)>>>0;};
   const chunk=(type,data)=>{const len=Buffer.alloc(4);len.writeUInt32BE(data.length,0);const td=Buffer.concat([Buffer.from(type,'ascii'),data]);const cr=Buffer.alloc(4);cr.writeUInt32BE(crc(td),0);return Buffer.concat([len,td,cr]);};
   const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(w,0);ihdr.writeUInt32BE(h,4);ihdr[8]=8;ihdr[9]=2;
   return Buffer.concat([Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a]),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);};
 const P=require('../drive/play');
 const PRE_MATE='r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4';   // 4.Qxf7# is mate
 // Read by what the bar paints, never by a hook this build adds (#432): the eval pill is the bar's monospace SPAN on a pill ground
 // (the rating beside it is a monospace span on transparent), the clock is the bar's monospace DIV, the turn ring is the bar's 3px
 // inset shadow (the idle bar's is 1px), and the Elo pill is the Weaker/Stronger pair the app has always titled.
 const cpuChromeOf=(b)=>b.page.evaluate(()=>{
   const vis=(x)=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight;};
   const rr=(x)=>{const r=x.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)].join(',');};
   const mono=(x)=>getComputedStyle(x).fontFamily.indexOf('monospace')>=0;
   const clear=(c)=>c==='rgba(0, 0, 0, 0)'||c==='transparent';
   const bars=[...document.querySelectorAll('[data-ct="pbar-top"],[data-ct="pbar-bottom"]')].filter(vis).map(x=>({ct:x.getAttribute('data-ct'),r:rr(x),
     ring:/0px 0px 0px 3px inset/.test(getComputedStyle(x).boxShadow),
     evalPill:[...x.querySelectorAll('span')].filter(e=>vis(e)&&mono(e)&&!clear(getComputedStyle(e).backgroundColor)).map(e=>(e.innerText||'').trim()),
     clocks:[...x.querySelectorAll('div')].filter(e=>vis(e)&&mono(e)&&/^\d+:\d\d/.test((e.innerText||'').trim())).map(e=>({t:(e.innerText||'').trim(),ticking:getComputedStyle(e).backgroundColor==='rgba(110, 180, 90, 0.22)',r:rr(e)}))}));
   const elo=[...document.querySelectorAll('button[title="Weaker"],button[title="Stronger"]')].filter(vis).map(rr);
   const home=[...document.querySelectorAll('button[title="Home"],[data-ct="play-home"]')].filter(vis).map(rr);
   return {bars,elo,home};
 });
 const shape=(c)=>JSON.stringify({bars:c.bars.map(x=>({ct:x.ct,r:x.r,ring:x.ring,evalPill:x.evalPill,clocks:x.clocks.map(k=>({ticking:k.ticking,r:k.r}))})),elo:c.elo,home:c.home});
 for(const [glab,gv] of [['kunal730','kunal730'],['se','se'],['land730',{w:730,h:375,safe:'',label:'730x375'}],['land730i',{w:730,h:375,safe:'51,31',label:'730x375 insets 51,31'}]]){
   const land=typeof gv==='object';
   const G='F '+glab+': ';
   const b=await L.launch({geo:L.geoKey(land?{w:375,h:730,safe:gv.safe,label:'375x730 then rotated to '+gv.label}:gv),name:'gk-F-'+glab});await b.open();
   let live=null;
   try{
     /* batch 13 (jobs/scan-check-the-board-first-then-who-moves-and-which-side-then-play-or-analyze-2026-11-18): the scan route runs through Check the
        board and its two questions (gates/drive/scan.js), and Play takes the New Game sheet's pending clock - so the 1 min control is chosen on
        the sheet BEFORE the scan (it was chosen after the scan landed there), and White, PRE_MATE's side to move, moves next and is the player. */
     await P.states['setup'](b);await b.settle(200);
     await require('../drive/play').selectTime(b,'1 min');   // #550 q44: the time control is one dropdown
     {const SC=require('../drive/scan');await SC.signIn(b);await b.settle(250);await SC.stub(b,{fen:PRE_MATE});await SC.feed(b);await b.settle(300);   // RE-KEYED batch 18 SC5: the phone reads the picture itself (gates/drive/scan.js)
      await SC.next(b);await SC.answer(b,'turn','White');await SC.answer(b,'side','White');const st=await SC.start(b,'Play');if(st!=='ok')throw new Error('the scan route did not start a game: '+st);await b.settle(1600);}
     live=await cpuChromeOf(b);
     /* RE-KEYED [#557 B6, PL9, his Desk 233 B]: sideways the result is only the card over the board (it fades after about 3 seconds, as
        upright) and the column says nothing of it, so in landscape the phone is turned BEFORE the mate and F2 reads the card inside its
        3 seconds. Was: mate upright, turn, read the right-hand card (land-result), which no longer exists. */
     if(land){await b.page.setViewportSize({width:gv.w,height:gv.h});await b.settle(1500);}
     await b.move('h5','f7',600);await b.settle(1500);
   }catch(e){L.say(false,G+'F0 harness threw driving the scan route to the vs-Computer mate (NOT an app result)',String(e&&e.message||e).slice(0,160));}
   // F1 PRESENCE BEFORE ABSENCE (#385): in the LIVE game each instrument below reads the thing it must later find absent.
   const lt=live&&live.bars.filter(x=>x.ct==='pbar-top')[0], lb=live&&live.bars.filter(x=>x.ct==='pbar-bottom')[0];
   L.say(!!lt&&lt.evalPill.length===1,G+'F1a PRESENCE the live vs-Computer game shows the eval pill in the top bar (the instrument F5 reads)',lt&&lt.evalPill);
   L.say(!!lb&&lb.clocks.length===1&&lb.clocks[0].ticking,G+'F1b PRESENCE the live game with 1 min shows the player\'s clock TICKING (the instrument F6 reads)',lb&&lb.clocks);
   L.say(!!lb&&lb.ring,G+'F1c PRESENCE the live game rings the player\'s bar for his turn (the instrument F7 reads)',lb&&lb.ring);
   const res=(await resultText(b))||(land?await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="land-result"]')||document.querySelector('[data-ct="play-opening"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;}):null);   /* #550 a23: the sideways finished game states its result in land-result, with Back and Forward at its right end as icons named by aria-label */
   const arrived=!!res&&/Checkmate/i.test(res)&&/win/i.test(res);
   L.say(arrived,G+'F2 ARRIVAL the game vs the Computer ended by HIS checkmate and the screen says so',{result:res});
   const endBoard=await b.board(), endC=await cpuChromeOf(b), endSig=await sigOf(b);
   const slotOf=()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="play-opening"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});
   const endSlot=await slotOf();
   await (land?b.page.locator('button[aria-label="Back"]:visible').first().click({timeout:4000}):b.tapText(/^Back$/)).catch(()=>{});await b.settle(350);
   await (land?b.page.locator('button[aria-label="Back"]:visible').first().click({timeout:4000}):b.tapText(/^Back$/)).catch(()=>{});await b.settle(700);
   const backBoard=await b.board(), backC=await cpuChromeOf(b), backSig=await sigOf(b), backSlot=await slotOf();
   await b.shot('gk549-F-'+glab+'-backx2');
   const stepped=!!backSig&&!!endSig&&backSig!==endSig;
   L.say(stepped,G+'F3 ARRIVAL stepping Back twice really changed the position on the board',{moved:stepped});
   if(arrived&&stepped){
     const d=(k)=>endBoard&&backBoard?Math.abs(endBoard[k]-backBoard[k]):null;
     L.say(!!endBoard&&!!backBoard&&d('y')<0.6&&d('w')<0.6&&d('x')<0.6,G+'F4 THE BOARD DID NOT MOVE across the step back in a finished game vs the Computer - rect unchanged to 0.6px',{end:endBoard,back:backBoard});
     const evals=(c)=>c.bars.reduce((n,x)=>n+x.evalPill.length,0), tick=(c)=>c.bars.some(x=>x.clocks.some(k=>k.ticking)), ring=(c)=>c.bars.some(x=>x.ring);
     L.say(evals(endC)===0&&evals(backC)===0,G+'F5 the EVAL PILL stays down two plies back in a finished game (it re-mounted on the previewed ply before #547)',{end:endC.bars.map(x=>x.evalPill),back:backC.bars.map(x=>x.evalPill)});
     L.say(endC.bars.every(x=>x.clocks.length===1)&&!tick(endC)&&!tick(backC),G+'F6 no CLOCK ticks two plies back in a finished game - `ticking` reads the real game (#437)',{end:endC.bars.map(x=>x.clocks),back:backC.bars.map(x=>x.clocks)});
     L.say(!ring(endC)&&!ring(backC),G+'F7 no player bar carries the TURN RING two plies back in a finished game - `_myTurn` reads the real game (#437)',{end:endC.bars.map(x=>x.ring),back:backC.bars.map(x=>x.ring)});
     /* RE-KEYED [#557 B6, PL9, his Desk 233 B]: sideways the pill went with the right-hand result card; the strength is the line in the coach
        line's place (F11a), so the pill is absent at both plies sideways as upright. Was (land): mounted at the terminal ply and two plies back. */
     L.say(endC.elo.length===0&&backC.elo.length===0,
       G+'F8 the wide ELO PILL is absent at both plies'+(land?' (sideways too since his Desk 233 B)':' in portrait')+' (#547 item (62))',{end:endC.elo,back:backC.elo});
     L.say(shape(endC)===shape(backC),G+'F9 and the whole vs-Computer play chrome is unchanged across the step back - bars, pills, clocks, Home, at the same rects',{end:shape(endC),back:shape(backC)});
   }
   /* F11 [batch 17 B4, QA15; jobs/sweep-for-regexes-checked-in-one-direction-only-2026-10-02, its gate 63 remainder, unblocked by Kunal's
      questions/B8B-BACK-AFTER-GAME-OVER (final-only): the result is stated only at the last move]. Blocks B..D are Pass & Play, so the
      vs-Computer branch of the status slot (_fin: the strength note, '\u25b2 Strength now ~N Elo' / '\u25bc ...' / 'Draw: strength stays ~N
      Elo') was never reached. MEASURED on trial 6f98563e3985 before the fix: two plies back the slot read '\u25b2 Strength now ~850 Elo' at
      all four geometries - the \u25b2 says he won, over a position from before the mate. STRENGTH63 matches all three strength wordings and
      no opening name; RESULT63 adds the result card's words. F11a is the PRESENCE the absence is taken against: at the terminal ply the slot
      DOES carry the strength note (portrait, the card up) or the result (sideways, the rail head). */
   if(arrived&&stepped){
     const STRENGTH63=/ is now \d{3,4}, a little (?:easier|harder)$| stays at \d{3,4}$/, RESULT63=/Checkmate|Stalemate|Time!|\bwins?\b|drawn|\bDraw\b|Resign/i;
     // BOTH WAYS (the negated-regex register's rule for a pattern bound to a name): every wording the app can print here must match, and
     // the opening names the slot falls back to must not - chess.jsx setEloMsg's three forms and gameResult's five heads, against openings.
     const MUST63=['\u25b2 Pip is now 850, a little harder','\u25bc Pip is now 790, a little easier','Draw: Pip stays at 800','Checkmate! \u00b7 Qxf7 is mate. You win! \ud83c\udf89','Resigned \u00b7 Black wins','Draw \u00b7 repetition','Time! \u00b7 White wins','Stalemate \u00b7 drawn'],
       NOT63=['','Italian Game','Two Knights Defense','King\'s Pawn Game','Sicilian Defense: Najdorf Variation','Queen\'s Gambit Declined'];
     const miss63=MUST63.filter(t=>!(STRENGTH63.test(t)||RESULT63.test(t))), over63=NOT63.filter(t=>STRENGTH63.test(t)||RESULT63.test(t));
     L.say(miss63.length===0&&over63.length===0,G+'F11c the two patterns F11 negates match every strength and result wording ('+MUST63.length+') and no opening name ('+NOT63.length+')',{miss63,over63});
     L.say(!!endSlot&&STRENGTH63.test(endSlot),G+'F11a PRESENCE at the terminal ply the status slot states the strength note ("'+endSlot+'") - the reading F11 is taken against (sideways too since his Desk 233 B: the result is only the card on the board)',{endSlot});
     L.say(backSlot!==null&&!STRENGTH63.test(backSlot)&&!RESULT63.test(backSlot),G+'F11 TC-PL-052 vs the Computer: two plies back the status slot states neither the result nor the strength note ("'+backSlot+'") - final-only, B8B',{backSlot});
   }
   L.say(b.errs.length===0,G+'F10 zero app errors through the vs-Computer mate and the step back',b.errs.slice(0,3));
   await b.close();
 }
},'GAMEOVER-CHROME-KEYING');
// SELECTOR-OPENED: land-result reading=fallback round 4: the result card's text first, this hook and play-opening behind it
