'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: 375x679 (kunal), his phone (kunal761) and 320x568 (se): the eval bar against card 1's score at the short, the tall and the narrow phone.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path; the assertions compare two numbers the screen prints and do not depend on which engine produced them.
// gates/regress/336-review-eval-bar-takes-card-one.js - THE REVIEW'S EVAL BAR SHOWS CARD 1'S SCORE AT THE POSITION ON SCREEN. TC-R555eb-a..c.
//
// WHY [#555 B3; jobs/the-eval-bar-and-the-best-line-card-disagree-at-the-same-position-2026-12-04]: the bar's number came from the live depth-12
// probe (sfHit) and the line cards from makeBestLines (MultiPV 3, 1500 ms): two reads of one position. Measured on 20 positions of his games (plies
// 9, 17, 25, 33, 41 of the first four games of gates/fixtures/kunal/kunal-40.pgn, kunal761): the two differed by up to 0.5 (mean 0.18; 9 of 20 over
// 0.1; game 1 ply 25 -0.1 against +0.2). chess.jsx now gives the bar (number AND fill) card 1's score wherever card 1 exists for the position.
// WHAT IT READS: the four games are stored under one account and opened from the games list with their recorded engine output seeded (as gates 239
// and 244 do), Start review, then each of the five plies; at each, once card 1's score has printed, the eval bar's number (eval-bar-num) and
// card 1's score (the first rev-line-score), both as the screen prints them - from the side at the bottom, which is the same side for both.
//  TC-R555eb-a DENOMINATOR (own line) every position was reached, card 1 printed a score and the bar printed a number (N of 20);
//  TC-R555eb-b the bar's number is card 1's number: the same text, hence the same sign and scale, at every one of the positions;
//  TC-R555eb-c zero app errors.
// KNOW ITS LIMIT: card 1 and the bar are the same value by construction now, so (b) can only fail if the bar leaves card 1's source; that is the
// whole claim. A mate score is compared as printed. An independent scale check is the old-bar spread above, recorded in the control.
// CONTROL-RECORD: 65eadde9 2026-12-09 total=7 red=2 scope=trial:16ae3b6f25de how=(run at 42036ad1) #555 B3 THE TREE BEFORE (7ba91f6f's chess.jsx, the bar on the live probe): CT_APP=<that trial> node gates/regress/336-review-eval-bar-takes-card-one.js - TC-R555eb-b red at kunal761 and at 320x568, 17 of 20 positions differing, largest difference 0.9 (game 0 ply 17 card +0.1 bar 0.0; ply 25 +1.7 / +1.4; game 1 ply 25 +0.2 / -0.0); (a) and (c) stay green
// CONTROL-RECORD: 65eadde9 2026-12-09 total=7 red=2 scope=trial:f1f2c45354ff how=(run at 42036ad1) #555 B3 pairs break the-bar-back-on-its-old-source (gates/pairs/jobs/the-eval-bar-and-the-best-line-card-disagree-at-the-same-position-2026-12-04--555.json): TC-R555eb-b red at both geometries
// CONTROL-RECORD: 65eadde9 2026-12-09 total=7 red=2 scope=trial:337f6a37f8bf how=(run at 42036ad1) #555 B3 pairs break the-bar-prints-card-ones-sign-flipped (same job): TC-R555eb-b red at both geometries
const L=require('../lib');const RV=require('../drive/review');
const fs=require('fs'),path=require('path');
const FX=path.join(__dirname,'..','fixtures','kunal');
const PGN=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8');
const REC=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-evals.json'),'utf8'));
const GAMES=PGN.split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
const tag=(g,k)=>{const m=g.match(new RegExp('\\['+k+' "([^"]*)"\\]'));return m?m[1]:null;};
const NG=4,PLIES=[9,17,25,33,41];
const NUM=(t)=>{if(t==null)return null;const m=String(t).match(/^([+-]?)(\d+(?:\.\d+)?)$/);if(m)return (m[1]==='-'?-1:1)*parseFloat(m[2]);const k=String(t).match(/^(-?)M(\d+)$/);if(k)return (k[1]?-1:1)*(100+ +k[2]);return null;};
const read=(b)=>b.page.evaluate(()=>{const c=document.querySelector('[data-ct="rev-line-card"] [data-ct="rev-line-score"]');const bar=document.querySelector('[data-ct="eval-bar-num"]');return {c1:c?(c.innerText||'').trim():null,bar:bar?(bar.innerText||'').trim():null};});
L.run(async()=>{
  const now=Date.now();
  const list=GAMES.slice(0,NG).map((g,i)=>({src:'cc',acct:'kunal2023',pgn:g,white:tag(g,'White'),black:tag(g,'Black'),wr:'win',tc:'blitz',date:now-(i+1)*3600000}));
  const links=GAMES.slice(0,NG).map(g=>tag(g,'Link'));
  for(const geo of ['kunal761','se']){const T=geo+': ';
    const b=await L.launch({geo,name:'g998-'+geo,store:{ct_pool:'3',ct_acctask_swept:'1',ct_accts:['cc:kunal2023'],ct_acctgames:{'cc:kunal2023':list}}});await b.open();
    await b.tile('Review');await b.settle(800);
    const rows=[];
    for(let gi=0;gi<NG;gi++){
      const fx=REC.games[links[gi]];if(!fx){rows.push({gi,err:'no recorded output'});continue;}
      try{await RV.toList(b);
        await b.page.evaluate(([k,e])=>{localStorage.setItem('ct_evalcache',JSON.stringify({[k]:Object.assign({},e,{at:Date.now()})}));},[fx.key,fx.entry]);
        const gr=b.page.locator('[data-ct="game-row"]');await gr.nth(gi).scrollIntoViewIfNeeded();await gr.nth(gi).click();
        await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});await b.settle(900);
        await RV.startReview(b);
        for(const p of PLIES){
          await RV.goPly(b,p);
          let r={c1:null,bar:null};const t0=Date.now();
          while(Date.now()-t0<25000){r=await read(b);if(NUM(r.c1)!=null&&NUM(r.bar)!=null)break;await b.page.waitForTimeout(250);}
          await b.settle(1500);const r2=await read(b);   // the probe's later, deeper lines arrive after card 1 does: read again after they have had time to
          rows.push({gi,p,first:r,c1:r2.c1,bar:r2.bar});
        }
      }catch(e){rows.push({gi,err:String(e.message||e).slice(0,120)});}
    }
    const ok=rows.filter(r=>!r.err&&NUM(r.c1)!=null&&NUM(r.bar)!=null);
    L.say(rows.length===NG*PLIES.length&&ok.length===NG*PLIES.length,'TC-R555eb-a DENOMINATOR '+T+'card 1 printed a score and the bar a number at '+ok.length+' of '+(NG*PLIES.length)+' positions',rows.filter(r=>r.err||NUM(r.c1)==null||NUM(r.bar)==null).slice(0,4));
    const bad=ok.filter(r=>r.c1!==r.bar);
    const spread=ok.map(r=>Math.abs(NUM(r.c1)-NUM(r.bar))).reduce((a,x)=>Math.max(a,x),0);
    L.say(ok.length>0&&bad.length===0,'TC-R555eb-b '+T+'the bar prints card 1\'s score at all '+ok.length+' positions (differing: '+bad.length+', largest difference '+spread.toFixed(1)+')',bad.slice(0,5));
    L.say(b.errs.length===0,'TC-R555eb-c '+T+'zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'336-review-eval-bar-takes-card-one');
