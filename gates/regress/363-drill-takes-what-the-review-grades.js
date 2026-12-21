'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: the shorter-phone column (kunal, 375x679) and his phone (kunal761): its assertions read the app's drill capture from graded reviews, which the screen size does not change; it was written there and kept.
// INPUT SPACE: VISITS games 1-4 of the kunal-40 corpus (CT_G990_NG widens it), each from its RECORDED engine output, at kunal761, from an empty
//   deck. NEVER VISITS: a live engine pass, the grades switch off (ct_grades2 '0', the old ladder, which is meant to select differently), a
//   game whose account he marked not his, a card already in the deck before its game is reviewed (gates 134, 244 and 260 cover those).
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: the one launch passes ct_pool '3', and the reviews are read from recorded engine output
//   (the cache path, gate 244's route), so no engine search decides anything here.
// gates/regress/363-drill-takes-what-the-review-grades.js (placeholder number; the lead numbers it) - THE MISTAKES DRILL TAKES EXACTLY THE MOVES
// THE REVIEW GRADES BLUNDER OR MISTAKE BY WIN CHANCE, AND NOTHING THE OLD CENTIPAWN LADDER WOULD ADD. TC-R555dc1..dc4.
// WHY [#555 B2, jobs/drill-cards-blunders-and-mistakes-only-2026-11-12, his pick "Blunders and mistakes" (run-answers a37, 12 Nov)]: 0bc794c
// switched the drill's capture to the review's own win-chance grades (chess.jsx, the capture loop: `const _S=GRADES2?L:...`) and shipped
// with "none of its own" as its gate, while the job's whatWouldCloseIt asks for "a case". Gate 244 checks each captured card is labelled
// Mistake or Blunder, which the old ladder's cards are too, so putting the ladder back was green there.
// WHAT IT READS: the bundle under test (CT_APP). Each game is opened from the games list with its recorded output seeded, and after the
// summary the gate reads the review the app built (window.__ctReview, the harness seam: analysis[i].cls.label is the grade the review shows,
// analysis[i].sel the old ladder's) and the deck (localStorage ct_mymistakes), whose new cards are this game's.
//  TC-R555dc1 DENOMINATOR every game was reviewed from its recorded output, and the review graded at least one of his moves Blunder or Mistake.
//  TC-R555dc2 DENOMINATOR over the games, at least one of his moves the old ladder calls Mistake or Blunder is graded something else by win
//             chance (so dc3 can tell the two selections apart on these inputs; on games 1-4 there are several).
//  TC-R555dc3 per game: the deck gained exactly as many cards as his moves graded Blunder or Mistake with a best move, and the labels agree
//             one for one (Blunders with Blunders); each new card carries wc.g equal to its label.
//  TC-R555dc4 zero app errors.
// CONTROL-RECORD: a301cd4e 2026-12-10 total=5 red=1 scope=trial:8264dab89559 how=(run at 0b9adecb) (run at b7185578, the gate as committed at 0b9adecb) #555 B2 job 87: a copy of the 375def33 bundle (fa7e3f8c4b06) whose capture selects on the old centipawn ladder (the pre-a37 pool) - TC-R555dc3 red, 21 cards (14 Mistake, 7 Blunder) against the 16 graded (games 1, 2, 3, 4: 6/8, 2/1, 8/3, 5/4); on fa7e3f8c4b06 5/0. Pairs job drill-cards-blunders-and-mistakes-only-2026-11-12 ALL CHECKED at 0b9adecb (both breaks caught)
const L=require('../lib');const RV=require('../drive/review');
const fs=require('fs'),path=require('path');
const FX=path.join(__dirname,'..','fixtures','kunal');
const PGN=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8');
const REC=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-evals.json'),'utf8'));
const GAMES=PGN.split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
const tag=(g,k)=>{const m=g.match(new RegExp('\\['+k+' "([^"]*)"\\]'));return m?m[1]:null;};
const NG=+(process.env.CT_G990_NG||4);
const MB=x=>x==='Mistake'||x==='Blunder';
const deck=(b)=>b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_mymistakes')||'[]')||[];}catch(e){return [];}});
L.run(async()=>{
  const now=Date.now();
  const list=GAMES.slice(0,NG).map((g,i)=>({src:'cc',acct:'kunal2023',pgn:g,white:tag(g,'White'),black:tag(g,'Black'),wr:'win',tc:'blitz',date:now-(i+1)*3600000}));
  const links=GAMES.slice(0,NG).map(g=>tag(g,'Link'));
  const b=await L.launch({geo:'kunal761',name:'g990',store:{ct_pool:'3',ct_acctask_swept:'1',ct_accts:['cc:kunal2023'],ct_acctgames:{'cc:kunal2023':list}}});await b.open();
  await b.tile('Review');await b.settle(800);
  let ladderOnly=0,reviewed=0,gradedMB=0;const per=[];
  for(let gi=0;gi<NG;gi++){
    const fx=REC.games[links[gi]];if(!fx){per.push({gi,err:'no recorded output'});continue;}
    const before=(await deck(b)).length;
    try{await RV.toList(b);
      await b.page.evaluate(([k,e])=>{localStorage.setItem('ct_evalcache',JSON.stringify({[k]:Object.assign({},e,{at:Date.now()})}));},[fx.key,fx.entry]);
      const rows=b.page.locator('[data-ct="game-row"]');if((await rows.count())<=gi){per.push({gi,err:'row missing'});continue;}
      await rows.nth(gi).scrollIntoViewIfNeeded();await rows.nth(gi).click();
      await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});await b.settle(1200);
    }catch(e){per.push({gi,err:String(e.message||e).slice(0,120)});continue;}
    const r=await b.page.evaluate(()=>{const rv=window.__ctReview;if(!rv||!rv.analysis)return null;const uc=rv.summary&&rv.summary.userColor;
      const mine=[];rv.analysis.forEach((o,i)=>{const p=rv.positions[i];if(!p||p.turn!==uc)return;mine.push({L:o.cls&&o.cls.label,sel:o.sel||null,best:!!o.bestMove});});
      return {path:rv.engine&&rv.engine.path,plies:rv.plies.length,uc,mine};});
    const after=await deck(b);
    if(!r){per.push({gi,err:'no review read'});continue;}
    if(r.path==='cache'&&r.plies===fx.plies)reviewed++;
    const exp=r.mine.filter(m=>MB(m.L)&&m.best);gradedMB+=exp.length;
    ladderOnly+=r.mine.filter(m=>MB(m.sel)&&!MB(m.L)).length;
    per.push({gi,path:r.path,uc:r.uc,before,after:after.length,exp:exp.map(m=>m.L),ladder:r.mine.filter(m=>MB(m.sel)).map(m=>m.sel+(MB(m.L)?'':'('+m.L+')'))});
  }
  L.say(reviewed===NG&&gradedMB>0,'TC-R555dc1 DENOMINATOR all '+NG+' games were reviewed from their recorded output ('+reviewed+') and the reviews graded '+gradedMB+' of his moves Blunder or Mistake',per.map(p=>p.err?p:{gi:p.gi,path:p.path,uc:p.uc,exp:p.exp.length}));
  L.say(ladderOnly>0,'TC-R555dc2 DENOMINATOR '+ladderOnly+' of his moves the old centipawn ladder calls Mistake or Blunder are graded otherwise by win chance, so the two selections differ on these games',per.map(p=>p.ladder));
  // per-game counts and labels: the deck is read whole after each game, so the new cards of game gi are the difference
  const fin=await deck(b);
  const cnt=(a)=>a.reduce((o,x)=>(o[x]=(o[x]||0)+1,o),{});
  let okAll=true;const bad=[];
  for(const p of per){if(p.err){okAll=false;bad.push(p);continue;}
    const n=p.after-p.before;const ok=n===p.exp.length;if(!ok){okAll=false;bad.push({gi:p.gi,added:n,expected:p.exp.length,exp:p.exp});}}
  const lbl=cnt(fin.map(c=>c.label)),expL=cnt([].concat(...per.filter(p=>!p.err).map(p=>p.exp)));
  const labelsOk=JSON.stringify(Object.entries(lbl).sort())===JSON.stringify(Object.entries(expL).sort());
  const wcOk=fin.length>0&&fin.every(c=>c.wc&&c.wc.g===c.label&&MB(c.label));
  L.say(okAll&&labelsOk&&wcOk,'TC-R555dc3 the deck took exactly the moves the review graded Blunder or Mistake: '+fin.length+' cards ('+JSON.stringify(lbl)+') against '+JSON.stringify(expL)+' graded; every card wc.g equals its label: '+wcOk,{bad,lbl,expL,wcBad:fin.filter(c=>!(c.wc&&c.wc.g===c.label)).slice(0,3).map(c=>({label:c.label,wc:c.wc,played:c.played}))});
  L.say(b.errs.length===0,'TC-R555dc4 zero app errors',b.errs.slice(0,3));await b.close();
},'363-drill-takes-what-the-review-grades');
