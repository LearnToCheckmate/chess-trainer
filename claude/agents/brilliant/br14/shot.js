'use strict';
// BR14 shot.js - the pictures of BR14 at his phone's size (375x761), from gate 452's recorded games: the 'Grading changed' sheet over the games list, and
// 18...Bd5 with its grade sheet open. Run once on the tree before and once on the build. Nothing is searched for a grade.
// usage: CT_APP=<bundle> CT_SHOTS=<folder> node shot.js <tag>
const fs=require('fs'),path=require('path');const W=path.resolve(__dirname,'../../../..');const L=require(path.join(W,'gates/lib')),R=require(path.join(W,'gates/drive/review'));
const FX=JSON.parse(fs.readFileSync(path.join(W,'gates/fixtures/452-a-trade-offered-is-not-brilliant.json'),'utf8'));const TAG=process.argv[2]||'after',O=process.env.CT_SHOTS;fs.mkdirSync(O,{recursive:true});
const cache={},stats={};for(const g of FX.games){cache[g.key]={evW:g.evW,ev2W:g.ev2W,bU:g.bU,aU:new Array(g.plies).fill(null),pvU:new Array(g.plies+1).fill(null),thU:{},det:1,at:1766400000000};stats['cc:'+g.date+':'+g.white+':'+g.black]={...g.tally,src:'review',engine:'sf',dp:0,gv:16};}
const ME=(FX.games[0].uc==='w'?FX.games[0].white:FX.games[0].black).toLowerCase();   // his account as gate 452's games have it
const store={ct_ccuser:ME,ct_acctask_swept:'1',ct_accts:['cc:'+ME],ct_acctgames:{['cc:'+ME]:FX.games.map(g=>({src:'cc',acct:ME,pgn:g.pgn,white:g.white,black:g.black,wr:g.wr,tc:'blitz',date:g.date}))},ct_pool:'3',ct_evalcache:cache,ct_gamestats:stats,ct_mybrilliancies:FX.cards,ct_bril_reset_v1:'1'};
(async()=>{const b=await L.launch({geo:'kunal761',name:'br14-shot',dpr:2,store});await b.open();await b.tile('Review');for(let k=0;k<24;k++){if(await b.page.evaluate(()=>/Grading changed/.test(document.body.innerText||'')))break;await b.page.waitForTimeout(250);}await b.settle(500);
  const shot=(n)=>b.page.screenshot({path:path.join(O,'557-br14-'+n+'-'+TAG+'-375x761.png')});await shot('grading-changed');
  await b.page.evaluate(()=>{const t=[...document.querySelectorAll('button')].find(x=>(x.innerText||'').trim()==='Not now');if(t)t.click();});await b.settle(500);
  await b.page.locator('[data-ct="game-row"]',{hasText:'Opponent1'}).first().click();await b.page.waitForFunction(()=>!!(window.__ctReview&&window.__ctReview.analysis),null,{timeout:60000});await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:30000});await b.settle(500);await R.startReview(b);
  await R.goPly(b,36);await b.settle(400);await R.gradeSheet(b,true);await b.settle(900);await shot('bd5');
  console.log('words: '+await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="rev-grade-sheet"]');return s?s.innerText.replace(/\s+/g,' ').trim():'no sheet';}));console.log('errs '+b.errs.length);await b.close();console.log('SHOT-DONE '+TAG);process.exit(0);})().catch(e=>{console.log('SHOT-FAILED '+(e&&e.stack||e));process.exit(1);});
