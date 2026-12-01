'use strict';
// THE ENGINE BRANCH, STATED: every launch passes engineFail 'all' (every Stockfish worker throws) and ct_pool '1', so the review is
// computed by the BUILT-IN engine (review.engine.path 'builtin', asserted) - the branch this gate exists for.
// gates/regress/305-builtin-review-labels-past-the-cap.js - ON A BUILT-IN-ENGINE REVIEW, A SCORE PAST THE 9.9 CAP IS LABELLED BY THE SIDE
// THAT IS WINNING, WITH NO NUMBER, AND NO UNPROVEN MATE COUNT IS PRINTED. TC-R548a..d (US-R37).
//
// WHY [#554 B3 item 31; jobs/review-mate-label-not-plus9-9]: the ruling build__1794388896663-a17 (11 Nov, restated as
// orchestrator-B15-ITEM-31-IS-RULED-2026-12-01): "on a review computed with the built-in engine only, whenever its score is past the 9.9
// cap the label names the side that is winning, with no number, and it never prints a mate count the built-in engine cannot prove; at or
// below the cap it prints the number as today." Before it, the label printed '+9.9' for any built-in score past the cap and a bare 'M'
// for a stored +-99 the built-in engine had not proved.
// WHAT IT READS: the bundle under test (CT_APP) at kunal761 and 320x568. Two games are reviewed with every Stockfish worker failing:
// Edward Lasker v Thomas 1912 (a king hunt that ends in mate) and a queen-and-two-knights blunder game. At every ply the review's stored
// score (window.__ctReview.analysis[ply-1].evalAfter, pawns, White's view) is read with the label the screen paints for it (eval-bar-num).
//  TC-R548a DENOMINATOR the review is the built-in engine's, and its plies include at least one score past the cap that is not a mate on
//           the board or a proven mate in one, and at least one non-zero score at or under it.
//  TC-R548b every score past the cap is labelled '<side> is winning' with the side its sign names, or, where it is proven on the board,
//           the result of a mate delivered (1-0 / 0-1) or M1 (a mate in one, which the app proves by trying every legal move).
//  TC-R548c every score at or under the cap prints as today: the signed number to one decimal.
//  TC-R548d no label prints a mate count above one, and none prints the capped +-9.9 for a score past the cap.
// KNOW ITS LIMIT: the built-in engine's own scores are what they are on this machine; the gate pins the LABEL RULE over whatever they are,
// with its denominator, not the scores. A Stockfish review is not this gate's (gate 20's TC-R09d).
// KNOW ITS LIMIT TOO: on this machine the built-in engine stores +-99 only on the mate-delivered ply, so the bare-M branch (a stored
// +-99 with no mate on the board and none in one) is changed in the code but not reached by these inputs.
// CONTROL-RECORD: cf5a2a84 2026-12-01 total=15 red=4 scope=trial:4961bc54493d how=#554 B3 item 31: the tree before the fix (e6cd8a6c's chess.jsx, the built-in review's label clamped to +-9.9) - TC-R548b and TC-R548d red at kunal761 and 320x568 (the blunder game's plies 9-16 print +9.9 for 11.4 to 15.15); the fix 15/0 on trial 270fcb0c7232
const L=require('../lib');
const LASKER='[Event "London"] [White "Edward Lasker"] [Black "George Thomas"] [Result "1-0"] 1. d4 e6 2. Nf3 f5 3. Nc3 Nf6 4. Bg5 Be7 5. Bxf6 Bxf6 6. e4 fxe4 7. Nxe4 b6 8. Ne5 O-O 9. Bd3 Bb7 10. Qh5 Qe7 11. Qxh7+ Kxh7 12. Nxf6+ Kh6 13. Neg4+ Kg5 14. h4+ Kf4 15. g3+ Kf3 16. Be2+ Kg2 17. Rh2+ Kg1 18. Kd2# 1-0';
const BIG='[Event "Queen and two knights"] [White "W"] [Black "B"] [Result "*"] 1. e4 e5 2. Nf3 Qh4 3. Nxh4 Nf6 4. Qf3 Ng4 5. Qxg4 Nc6 6. Nf3 Nb4 7. a3 Nd5 8. exd5 a6 *';
const GEOS=(process.env.CT_G305_GEOS||'kunal761,se').split(',');
const label=(b)=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="eval-bar-num"]')].find(x=>x.getBoundingClientRect().height>0);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;});
L.run(async()=>{
  for(const geo of GEOS){
    const rows=[];let paths=[];
    for(const [tag,pgn] of [['Lasker',LASKER],['blunder',BIG]]){
      const b=await L.launch({geo,name:'g305-'+tag,engineFail:'all',store:{ct_pool:'1',ct_evalgraph:'0'}});await b.open();
      if(tag==='Lasker'&&geo===GEOS[0])L.note('bundle on the page: '+(await b.stamp()));
      let ok=true;
      try{await b.tile('Review');await b.page.locator('textarea').first().fill(pgn);await b.tapText(/^⚡ Analyze [Gg]ame$/,{wait:300});
        await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:180000});await b.settle(600);
        await b.tapText(/^Start review/,{wait:900});await b.settle(700);}catch(e){ok=false;L.note(geo+' '+tag+': '+String(e.message||e).slice(0,140));}
      const ef=await b.engineFail();
      const meta=await b.page.evaluate(()=>{const r=window.__ctReview;return r?{path:r.engine&&r.engine.path,evals:r.analysis.map(a=>a.evalAfter),n:r.analysis.length}:null;});
      paths.push(meta&&meta.path);
      L.say(ok&&!!meta&&ef.failed>0,geo+': TC-R548a PRECONDITION '+tag+' reviewed with every Stockfish worker failing ('+JSON.stringify(ef)+', '+(meta?meta.n:0)+' plies)',{ok});
      if(ok&&meta){
        for(let p=1;p<=meta.n;p++){
          await b.page.locator('[aria-label="Next move"], [title="Next move"]').first().click({timeout:5000}).catch(()=>{});await b.page.waitForTimeout(160);
          rows.push({tag,p,ev:meta.evals[p-1],lbl:await label(b)});
        }
      }
      await b.close();
    }
    L.say(paths.length===2&&paths.every(x=>x==='builtin'),geo+': TC-R548a DENOMINATOR both reviews are the built-in engine\'s (review.engine.path '+paths.join(', ')+')',paths);
    const sideOk=(r)=>{const s=r.ev>0?'White':'Black';return r.lbl===s+' is winning';};
    const proven=(r)=>/^(1-0|0-1)$/.test(r.lbl||'')||(r.lbl===((r.ev>0?'':'-')+'M1'));
    const past=rows.filter(r=>Math.abs(r.ev)>9.9),under=rows.filter(r=>Math.abs(r.ev)<=9.9&&r.ev!==0);
    const pastPlain=past.filter(r=>!proven(r));
    L.say(pastPlain.length>0&&under.length>0,geo+': TC-R548a DENOMINATOR '+past.length+' plies past the cap ('+pastPlain.length+' of them not a proven mate) and '+under.length+' non-zero plies at or under it',{past:past.map(r=>r.tag+' '+r.p+' '+r.ev)});
    const badPast=past.filter(r=>!(sideOk(r)||proven(r)));
    L.say(past.length>0&&badPast.length===0,geo+': TC-R548b every score past the cap is labelled by the winning side ("White is winning" / "Black is winning"), or a proven mate (M1, 1-0, 0-1): '+badPast.length+' of '+past.length+' were not',badPast.slice(0,6));
    const fmt=(v)=>(v>0?'+':'')+v.toFixed(1);
    const badUnder=under.filter(r=>r.lbl!==fmt(r.ev));
    L.say(under.length>0&&badUnder.length===0,geo+': TC-R548c every score at or under the cap prints its signed number as before: '+badUnder.length+' of '+under.length+' did not',badUnder.slice(0,6));
    const badCount=rows.filter(r=>/M([2-9]|\d\d)/.test(r.lbl||'')||(Math.abs(r.ev)>9.9&&/^[+-]?9\.9$/.test(r.lbl||'')));
    L.say(rows.length>0&&badCount.length===0,geo+': TC-R548d no label prints a mate count above one or the capped 9.9 past the cap ('+rows.length+' plies read; '+badCount.length+' did)',badCount.slice(0,6));
  }
},'305-builtin-review-labels-past-the-cap');
