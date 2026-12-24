'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761, 375x761, R19) and the narrowest named screen (se, 320x568): the two ends of the phone range US-INV-01 names, where the review board and the screens around it runs out of room first.
// gates/regress/296-review-no-stray-piece-and-no-other-screens-moves.js - REVIEW: NO PIECE IS LEFT ON THE BOARD BY THE BEST LINE'S PLAYBACK, AND
// THE WAITING SCREEN SHOWS NO OTHER SCREEN'S MOVES. TC-R537a..f.
//
// WHY [#554 items 76 and 78]:
//  76, jobs/review-a-second-white-king-drawn-that-is-not-in-the-game-2026-12-01 - his two screenshots of 27 Nov, ply 78 of his game with
//      green_fox: a second white king on d2. The cause: the best line's playback (Best, why, a missed brilliant) slides each move with the board's
//      one glide piece and clears it 470ms later only if its token still holds; a ply change bumped the token and left the glide piece painted on
//      the new ply's board. Reproduced on the Opera Game: 6...Nf6, Best, Next 1.2s later -> a second white queen on b3 over 7.Qb3 (29 pieces
//      painted, 28 in the position). His game is not in the repo; the route and the leftover are the same.
//  78, jobs/review-waiting-screen-moves-box-shows-another-screens-moves-2026-12-01 - his recordings of 27 Nov: the waiting screen's MOVES box
//      showed the Mate in 2 puzzle's line. Reproduced: solve the training puzzle (Re8+ Rf8 Rxf8#), open Review, paste a game, Analyze - the
//      waiting screen carries "MOVES 1. Re8+ Rf8 2. Rxf8#" under "Analyzing move 1 of 7". The cause: outside a review the moves panel drew the
//      board's game, which is whatever the last screen left.
// WHAT IT ASSERTS, at kunal761 and se:
//  a  DENOMINATOR the Opera Game's review at 6...Nf6 (12/33) shows its Best chip, and after Best and then Next the review is at 13/33;
//  b  with Next tapped 1.2s and 1.6s into the playback (while it slides), 2s later the board paints exactly the position's pieces - as many as
//     window.__ctReview.positions[13] holds, one white king and one black king - and no glide piece is left over the board;
//  c  zero app errors in the review;
//  d  DENOMINATOR the training puzzle was solved (the board's game holds Re8+ and Rxf8#) and the Review list is open;
//  e  on the list, and on the waiting screen read five times over three seconds (DENOMINATOR: the progress strip is up), no moves panel and no
//     text carrying the puzzle's moves;
//  f  zero app errors through the puzzle and the wait.
//  g  [#555 B3] DENOMINATOR at 12.O-O-O (23/33) the why pill plays the line from the king's own move, Next is tapped while the white king
//     slides, and the review is at 24/33;
//  h  2s later the board paints the WHITE king once (his screenshot's piece) and exactly the position's pieces, no glide piece left.
// CONTROL-RECORD: 44ce4d70 2026-12-01 total=25 red=8 scope=trial:62a57a9bd5a1 how=#554 items 76 and 78, THE TREE BEFORE THE FIX (8048dc15's chess.jsx, src 7940d0001cbc): TC-R537b's piece count red at kunal761 and se, both waits (29 painted, 28 in the position - the best line's queen left on b3, over 1) and TC-R537e red on the list and the waiting screen at both (the moves panel with 'Re8+'); the king line stays green there (the leftover on this route is a queen - KNOW ITS LIMIT: his king case is the same mechanism on another game); the fix 25/0 (trial 6aee8243ce95)
// CONTROL-RECORD: c69d28f3 2026-12-08 total=31 red=8 scope=trial:83029505b64d how=#555 B3, the q76 break (gates/pairs/breaks/554-q76-glide-piece-left-on-a-ply-change.diff: the [ply] effect no longer clears the glide piece) on 5c3bc730's chess.jsx: TC-R537b's piece count red at kunal761 and se (both waits but se 1600, which read 28 painted with the glide piece over - the over count is what reddened it) and, NEW, TC-R537h red at both: 2 white-king images over the board at 24/33 after 12.O-O-O's why line (kings [1,2]) - HIS SECOND WHITE KING, by the same leftover; the fix 31/0 (trial 6872693725cf)
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=31 red=8 scope=trial:c5623b6a3c89 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/review-a-second-white-king-drawn-that-is-not-in-the-game-2026-12-01--555.json, run at base 3bd69f73; the real tree bundle 50974272d376 passed every checked line): break glide-piece-left-on-a-ply-change, the tree before #554's fix: a ply change clears neither the glide piece nor its hidden source square, so the sliding king stays painted on 24/33 - two white kings (measured 2 at both geometries) - red: TC-R537b, TC-R537h
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=31 red=8 scope=trial:2640998dfeb1 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/review-a-second-white-king-drawn-that-is-not-in-the-game-2026-12-01--555.json, run at base 3bd69f73; the real tree bundle 50974272d376 passed every checked line): break ply-change-keeps-the-glide-only, half the fix undone: the ply change clears the hidden source square but not the glide piece, so the king image is left translated over the board - red: TC-R537b, TC-R537h
// CONTROL-RECORD: 6bc9f079 2026-12-08 total=31 red=6 scope=trial:536880f255d5 how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/review-a-second-white-king-drawn-that-is-not-in-the-game-2026-12-01--555.json, run at base 3bd69f73; the real tree bundle 50974272d376 passed every checked line): break ply-change-keeps-the-line-playing, the ply change no longer bumps the best line's token, so the line keeps stepping over the new ply's board and its glide pieces keep landing on it - red: TC-R537b, TC-R537h
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED [#555 B3; jobs/twenty-four-regress-gates-force-ct-pool-on-every-launch-and-no-harness-route-reaches-the-single-worker-fallback-2026-10-21]: SOME launches in this file pass ct_pool and the others take the app's own default, so where an engine runs it is the POOLED Stockfish path (or this machine's default) and the single-worker and built-in fallbacks (the harness route is the launch option engineFail 'pool', 'all' or 'review', driven by gates 34, 86, 110 and 146) are NOT exercised here. Whether each assertion depends on that branch was not judged per launch (gates/audit/engine-branch-stated.sh asks for this line on any gate naming ct_pool).
const L=require('../lib');const R=require('../drive/review');const Z=require('../drive/puzzles');
const read0=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;
  const gr=g.getBoundingClientRect();
  const imgs=[...g.parentElement.querySelectorAll('img')].filter(i=>{const r=i.getBoundingClientRect();const cx=r.left+r.width/2,cy=r.top+r.height/2;const s=getComputedStyle(i);return r.width>8&&cx>gr.left&&cx<gr.right&&cy>gr.top&&cy<gr.bottom&&s.opacity!=='0'&&s.visibility!=='hidden';});
  const over=imgs.filter(i=>!!i.closest('[style*="translate"]')).length;
  // the kings, by the image the board paints on each king's own square in the position (white K, black k): each must be painted exactly once
  const srcAt=(r,c)=>{const sq=g.children[r*8+c];const im=sq&&sq.querySelector('img');return im?im.getAttribute('src'):null;};
  const rv=window.__ctReview;const _rc=document.querySelector('[data-ct="rev-compact"][data-ply]');const cnt=_rc?(_rc.getAttribute('data-ply')+'/'+_rc.getAttribute('data-plies')):([...document.querySelectorAll('span,div')].map(e=>(e.childElementCount===0?(e.textContent||'').trim():'')).find(t=>/^\d+\/\d+$/.test(t))||null);   /* #554 q19 C: the counter is in the grade sheet on an upright phone; the band carries the ply */
  const ply=cnt?+cnt.split('/')[0]:null;const pos=rv&&rv.positions&&ply!=null?rv.positions[ply]:null;
  let want=null,wk=null,kings=null,whiteKings=null,wkSrc=null;if(pos&&pos.board){want=0;wk=0;const ks=[];pos.board.forEach((row,r)=>row.forEach((p,c)=>{if(p){want++;if(p.t==='K'||p.t==='k'){wk++;ks.push([r,c]);}}}));
    const fl=!!(rv&&rv.flip);kings=ks.map(([r,c])=>{const s=srcAt(fl?7-r:r,fl?7-c:c);return s?imgs.filter(i=>i.getAttribute('src')===s).length:0;});
    /* #555 B3: the WHITE king by colour - his screenshot's second piece was a white king - painted over the board, glide piece included */
    pos.board.forEach((row,r)=>row.forEach((p,c)=>{if(p&&p.t==='k'&&p.c==='w'){const s=srcAt(fl?7-r:r,fl?7-c:c);wkSrc=s;whiteKings=s?imgs.filter(i=>i.getAttribute('src')===s).length:0;}}));}
  return {painted:imgs.length,over,kings,want,wantKings:wk,whiteKings,wkSrc:wkSrc?wkSrc.length:null,wkPic:wkSrc,cnt};});
// the white king's picture is a data URI: kept on the object for the route below, left out of every logged line
const read=async(b)=>{const r=await read0(b);if(r)Object.defineProperty(r,'wkPic',{value:r.wkPic,enumerable:false});return r;};
const PUZ=/Re8\+|Rxf8#/;
L.run(async()=>{
  for(const geo of ['kunal761','se']){
    {const b=await L.launch({geo,name:'296-stray-'+geo});const T=geo+' ';
      try{await b.open();await R.ensureReview(b,'opera');await R.startReview(b);
        for(const wait of [1200,1600]){let r0=null,r1=null,chip=false,err=null;
          try{await R.goPly(b,12);await b.settle(800);await R.gradeSheet(b,true);/* #554 q19 C: Best is in the grade sheet now */r0=await read(b);chip=(await b.page.locator('[data-ct="rev-best"]').count())>0;
            if(chip){await b.page.click('[data-ct="rev-best"]');await b.page.waitForTimeout(wait);await b.page.click('[data-ct="rev-row1"] button[aria-label="Next move"]');await b.settle(2000);r1=await read(b);}}catch(e){err=String(e&&e.message||e).slice(0,140);}
          const t=T+'Best then Next '+wait+'ms in: ';
          L.say(!!r0&&r0.cnt==='12/33'&&chip&&!!r1&&r1.cnt==='13/33',t+'TC-R537a DENOMINATOR the review was at 12/33 with its Best chip ('+chip+') and Next took it to '+(r1&&r1.cnt)+(err?' '+err:''),{r0,r1});
          if(!r1)continue;
          L.say(r1.want!=null&&r1.painted===r1.want&&r1.over===0,t+'TC-R537b the board paints exactly the position\'s pieces ('+r1.painted+' painted, '+r1.want+' in the position at '+r1.cnt+') and no glide piece is left over it ('+r1.over+')',r1);
          L.say(Array.isArray(r1.kings)&&r1.kings.length===2&&r1.kings.every(n=>n===1),t+'TC-R537b ... each king painted exactly once ('+JSON.stringify(r1.kings)+', the image on each king\'s own square counted over the board)',r1);
        }
        // #555 B3 [jobs/review-a-second-white-king-drawn-that-is-not-in-the-game-2026-12-01, the 4 Dec read's gap: "no gate counts white kings red
        // on the control"]. HIS LEFTOVER WAS A KING, and the route above leaves a queen, so its king line is green on the tree before. Here the glide
        // piece IS the white king: 12.O-O-O (23/33) was the best move, so its why pill plays the line from it and the first glide is the king
        // e1->c1. Next is tapped WHILE that king slides - polled every 20ms for a translated board image carrying the white king's picture, not
        // timed - and 2s later the board must paint the white king once. Measured on the fix at kunal761 (trial 6872693725cf): one.
        {let r1=null,why=false,glide=null,err=null;
          try{await R.goPly(b,23);await b.settle(800);await R.gradeSheet(b,true);why=(await b.page.locator('[data-ct="rev-playout"]').count())>0;
            if(why){const r0=await read(b);/* before the tap the board shows 23/33, the king on c1: its picture is the white king's */
              await b.page.click('[data-ct="rev-playout"]');
              glide=r0&&r0.wkPic?await b.page.waitForFunction((pic)=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return false;
                const gl=[...g.parentElement.querySelectorAll('img')].find(i=>!!i.closest('[style*="translate"]')&&i.getAttribute('src')===pic);return gl?{king:true}:false;},r0.wkPic,{timeout:6000,polling:20}).then(h=>h.jsonValue()).catch(()=>null):null;
              await b.page.click('[data-ct="rev-row1"] button[aria-label="Next move"]');await b.settle(2000);r1=await read(b);}}catch(e){err=String(e&&e.message||e).slice(0,140);}
          const t=T+'why at 12.O-O-O, Next while the king slides: ';
          L.say(why&&!!glide&&!!r1&&r1.cnt==='24/33',t+'TC-R537g DENOMINATOR the why pill was at 23/33, the white king was the piece sliding when Next was tapped ('+!!glide+') and Next took it to '+(r1&&r1.cnt)+(err?' '+err:''),{why,glide,r1});
          if(r1){L.say(r1.whiteKings===1&&r1.wkSrc>0,t+'TC-R537h the board paints the white king exactly once ('+r1.whiteKings+' white-king images over the board at '+r1.cnt+')',r1);
            L.say(r1.want!=null&&r1.painted===r1.want&&r1.over===0,t+'TC-R537h ... and exactly the position\'s pieces ('+r1.painted+' painted, '+r1.want+' in the position) with no glide piece left ('+r1.over+')',r1);}
        }
        L.say(b.errs.length===0,T+'TC-R537c zero app errors in the review',b.errs.slice(0,3));
      }catch(e){L.say(false,T+'TC-R537a the run reached the review ('+String(e).slice(0,140)+')');}
      await b.browser.close();}
    {const b=await L.launch({geo,name:'296-wait-'+geo,store:{ct_pool:'1'}});const T=geo+' ';
      try{await b.open();await Z.states['train-solved'](b);
        const solved=await b.page.evaluate(()=>/Re8\+[\s\S]*Rxf8#|🎉/.test(document.body.innerText||''));
        await b.home();await b.tile('Review');await b.settle(800);
        const onList=(await b.page.locator('textarea').count())>0;
        const listRead=await b.page.evaluate(()=>({panel:!!document.querySelector('[data-ct="moves-panel"]'),txt:document.body.innerText||''}));
        L.say(solved&&onList,T+'TC-R537d DENOMINATOR the training puzzle was solved (Re8+ ... Rxf8#) and the Review list is open (textarea '+onList+')',{solved,onList});
        L.say(!listRead.panel&&!PUZ.test(listRead.txt),T+'TC-R537e on the Review list no moves panel and none of the puzzle\'s moves (panel '+listRead.panel+')',{panel:listRead.panel,hit:(listRead.txt.match(PUZ)||[])[0]||null});
        await b.page.locator('textarea').fill(R.PGN_CORNER.replace('2026.09.02','2026.09.04'));await b.settle(150);
        await b.tapText(/^⚡ Analyze [Gg]ame$/);
        let seen=0,bad=[];for(let i=0;i<5;i++){await b.page.waitForTimeout(600);
          const w=await b.page.evaluate(()=>({strip:!!document.querySelector('[data-ct="ana-strip"]'),panel:!!document.querySelector('[data-ct="moves-panel"]'),txt:document.body.innerText||''}));
          if(w.strip){seen++;if(w.panel||/Re8\+|Rxf8#/.test(w.txt))bad.push({i,panel:w.panel,hit:(w.txt.match(/Re8\+|Rxf8#/)||[])[0]||null});}}
        L.say(seen>=3,T+'TC-R537e DENOMINATOR the waiting screen was up for at least three of the five reads ('+seen+')',{seen});
        L.say(seen>=3&&bad.length===0,T+'TC-R537e the waiting screen shows no moves panel and none of the puzzle\'s moves ('+(bad.length?JSON.stringify(bad[0]):'none in '+seen+' reads')+')',bad);
        L.say(b.errs.length===0,T+'TC-R537f zero app errors through the puzzle and the wait',b.errs.slice(0,3));
      }catch(e){L.say(false,T+'TC-R537d the run reached the waiting screen ('+String(e).slice(0,140)+')');}
      await b.browser.close();}
  }
});
