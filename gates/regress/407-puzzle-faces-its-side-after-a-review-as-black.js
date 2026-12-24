'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool 1, so the app runs its POOLED Stockfish path with one worker; the
// single-worker and built-in fallbacks are not exercised. The subject is which way round the puzzle board is when a review lands, not the analysis,
// and one worker keeps the review running long enough to open Puzzle 1 before it finishes (gate 388 drives the same way).
// gates/regress/407-puzzle-faces-its-side-after-a-review-as-black.js - A PUZZLE FACES ITS OWN SIDE TO MOVE, WHATEVER REVIEW LEFT BEHIND. TC-PZ11a..e.
//
// WHY [#557 PZ11, batch 18 B4; jobs/puzzle-1-opened-upside-down-after-a-review-of-a-game-he-played-as-black-2026-12-20]. His #556 recording (PZS,
// 5:31): Puzzle 1 showed the board flipped right after a review of a game he played as Black. REPRODUCED on 60d32161 (trial 6ff0dee2729b) at 375x761:
// the review started from his list, he went Home -> Puzzles -> Start training, Puzzle 1 (White to move) opened the right way up, and the moment the
// review finished in the background (the "Your review is ready" card) the puzzle board turned over - Black at the bottom. The cause: importGame's
// finish did setFlip(userColor==='b') on whatever board was on screen; it now does that only when the review lands on screen, and otherwise keeps
// the review's way round until he opens Review (chess.jsx revFlipPendRef). Not the cause, measured: Home -> Puzzles after a FINISHED review
// (loadPuzzle sets the puzzle's own side), and Review summary's "Sharpen with puzzles" chip (it lands on the roadmap, no board).
//
// HOW: the stored games (gates/drive/review SEED); the Morphy vs kunalchess row, the game he played as BLACK (li:kunalchess is Black), is tapped
// on the Review list so the review starts from his list (meta.userColor 'b'). While it runs: Home -> Puzzles -> Start training, then g0 by the count box (Puzzle 1 until PZ24:
// White to move, Re8+ Rf8 Rxf8#), then wait for the ready card.
// WHAT IT ASSERTS, each line prefixed with its geometry (375x761 his phone with insets 51/31; 812x375 his phone sideways with insets 0,21,47,47):
//  TC-PZ11a DENOMINATOR the review was running and Puzzle 1 was open the right way up before the card (so the route is the one he took).
//  TC-PZ11b once the review has landed (the card is up), the board's bottom-left corner still reads rank 1 and file a: White, the side to move,
//           at the bottom (the board's own painted coordinates).
//  TC-PZ11c the same, read from the pieces rather than the labels: the white king is painted in the bottom half and the black king in the top half
//           (Puzzle 1's kings, g1 and g8 when White is at the bottom).
//  TC-PZ11d the puzzle still plays from White's side: e1 then e8 tapped where they are when White is at the bottom (not where the app says they
//           are) plays Re8+ and the puzzle answers with its tick.
//  TC-PZ11e the review keeps HIS side: Open the review, Start review - the move screen has Black at the bottom (bottom-left reads rank 8, file h).
//  and zero app errors at each geometry.
// CONTROLS: gates/pairs/jobs/puzzle-1-opened-upside-down-after-a-review-of-a-game-he-played-as-black-2026-12-20.json.
// CONTROL-RECORD: a175d1fc 2026-12-21 total=14 red=6 scope=trial:6ff0dee2729b how=THE TREE BEFORE (60d32161's chess.jsx, the fix not there): TC-PZ11b, c and d red at 375x761 and at 812x375 (the board turned to Black under the ready card); a, e and zero errors green
const L=require('../lib');const RV=require('../drive/review');const Z=require('../drive/puzzles');const fs=require('fs');const path=require('path');
const GEOS=(process.env.CT_G407_GEOS||'kunal761,w812h375').split(',');
const INS={w812h375:'0,21,47,47'};
const LBL={kunal761:'375x761',w812h375:'812x375'};
// the white and black king images of the bundle under test (the first set in the bundle, PIECE_IMG, the default), read from the bundle itself; the key is quoted in chess.jsx and bare once minified
const APP=process.env.CT_APP?path.resolve(process.env.CT_APP):path.join(__dirname,'..','..','app.js');
const SRC=fs.readFileSync(APP,'utf8');const kimg=(k)=>{const m=SRC.match(new RegExp('["\']?'+k+'["\']?\\s*:\\s*"(data:image/svg\\+xml;base64,[A-Za-z0-9+/=]+)"'));return m?m[1]:null;};
const WK=kimg('wk'),BK=kimg('bk');
const READ=([wk,bk])=>{const els=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));let e=null,best=0;
  for(const d of els){const r=d.getBoundingClientRect();if(r.width>=120&&r.width>best){best=r.width;e=d;}}
  if(!e)return null;const r=e.getBoundingClientRect();const kids=[...e.children].slice(0,64);
  const lab=(k)=>(k?(k.innerText||''):'').replace(/\s+/g,'');
  const kingRow=(src)=>{if(!src)return -1;const i=kids.findIndex(k=>[...k.querySelectorAll('img')].some(im=>im.getAttribute('src')===src));return i<0?-1:Math.floor(i/8);};
  return {x:r.left,y:r.top,w:r.width,h:r.height,bl:lab(kids[56]),tl:lab(kids[0]),wkRow:kingRow(wk),bkRow:kingRow(bk),card:!!document.querySelector('[data-ct="rev-ready"]')};};
const whiteUp=(s)=>!!s&&/1/.test(s.bl)&&/a/.test(s.bl)&&!/8|h/.test(s.bl);
const blackUp=(s)=>!!s&&/8/.test(s.bl)&&/h/.test(s.bl)&&!/1|a/.test(s.bl);
L.run(async()=>{
  L.say(!!WK&&!!BK&&WK!==BK,'TC-PZ11c DENOMINATOR the bundle\'s white and black king images were read from '+path.basename(APP));
  for(const G of GEOS){const P=(LBL[G]||G)+' ';
    const b=await L.launch(Object.assign(L.geoOpts({geo:G,name:'407-'+G,store:{ct_pool:'1'}}),INS[G]?{realInsets:INS[G]}:{}));
    await b.open();await RV.seed(b,RV.SEED);await b.open();
    let started=false,pz0=null,s=null,hits=null,tick='',rev=null;
    try{await b.tile('Review');await b.settle(700);
      const rows=b.page.locator('[data-ct="game-row"]');const n=await rows.count();let idx=-1;
      for(let i=0;i<n;i++){if(/Morphy/.test(await rows.nth(i).innerText()))idx=i;}
      if(idx<0)throw new Error('no Morphy vs kunalchess row');
      await rows.nth(idx).click();
      const t0=Date.now();while(Date.now()-t0<20000){if(await b.page.locator('[data-ct="ana-wait"]').count()){started=true;break;}await b.page.waitForTimeout(150);}
      await b.home();await b.tile('Puzzles');await b.settle(400);await b.tapText(/^(Start training|Solve the next puzzle)$/);await b.settle(900);await Z.toPz(b,'g0'); /* RE-KEYED batch 18 PZ24 (jobs/novice-opens-with-the-simplest-boards-2026-12-23) */
      pz0=await b.page.evaluate(READ,[WK,BK]);
      const tw=Date.now();while(Date.now()-tw<180000){if(await b.page.locator('[data-ct="rev-ready"]').count())break;await b.page.waitForTimeout(300);}
      await b.settle(800);s=await b.page.evaluate(READ,[WK,BK]);
      // d: e1 then e8 where they are with White at the bottom - not through the app's own idea of the flip
      if(s){const sq=s.w/8;const at=(f,r)=>({x:s.x+(f+0.5)*sq,y:s.y+(7-r+0.5)*sq});const e1=at(4,0),e8=at(4,7);
        hits=await b.page.evaluate(([a,c])=>{const card=document.querySelector('[data-ct="rev-ready"]');return [a,c].map(p=>{const h=document.elementFromPoint(p.x,p.y);return !!h&&!(card&&card.contains(h));});},[e1,e8]);
        await b.page.mouse.click(e1.x,e1.y);await b.page.waitForTimeout(250);await b.page.mouse.click(e8.x,e8.y);
        const tm=Date.now();while(Date.now()-tm<3000){tick=await b.page.evaluate(()=>{const t=document.body.innerText||'';const m=t.match(/✓[^\n]{0,60}/);return m?m[0]:'';});if(tick)break;await b.page.waitForTimeout(150);}}
      // e: the review itself keeps his side
      if(s&&s.card){await b.tapCt('rev-ready-open',600);await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:6000});await b.settle(500);
        await RV.startReview(b);await b.settle(600);rev=await b.page.evaluate(READ,[WK,BK]);}
      if(process.env.CT_G407_SHOT)await b.shot(process.env.CT_G407_SHOT+'-'+G);
    }catch(e){L.note(P+'drive: '+String(e).slice(0,200));}
    L.say(started&&whiteUp(pz0)&&!(pz0&&pz0.card),P+'TC-PZ11a DENOMINATOR a review of his game as Black was running and a puzzle (g0) was open, White at the bottom, no card yet ('+JSON.stringify({started,bl:pz0&&pz0.bl,card:pz0&&pz0.card})+')');
    L.say(!!s&&s.card&&whiteUp(s),P+'TC-PZ11b with the review landed (card up) the puzzle still has White, the side to move, at the bottom: bottom-left square reads "'+(s?s.bl:'-')+'", top-left "'+(s?s.tl:'-')+'"',s);
    L.say(!!s&&s.wkRow>=4&&s.bkRow>=0&&s.bkRow<4,P+'TC-PZ11c the white king is painted in the bottom half (row '+(s?s.wkRow:'-')+' of 0..7) and the black king in the top half (row '+(s?s.bkRow:'-')+')');
    L.say(!!hits&&hits.every(Boolean)&&/^✓/.test(tick),P+'TC-PZ11d e1 then e8 tapped where they are with White at the bottom plays Re8+ ("'+tick+'"; both taps clear of the card: '+JSON.stringify(hits)+')');
    L.say(blackUp(rev),P+'TC-PZ11e Open the review, Start review: his game keeps Black at the bottom (bottom-left "'+(rev?rev.bl:'-')+'")');
    L.say(b.errs.length===0,P+'TC-PZ11 zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'407-puzzle-faces-its-side-after-a-review-as-black');
