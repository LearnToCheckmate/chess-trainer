// gates/week.js - "Your week" (batch 18 HM25, jobs/your-week-on-one-page-2026-12-24) over a file of games: the page's own words for each whole week in it, with the counts they stand on, printed for the second
// reader. Called by gates/trouble-spots.js:
//
//   TZ=America/New_York node gates/trouble-spots.js <games.pgn> --week [2026-10-26] [--weeks <n>] [--me <name>[,<name>]] [--reviews <file>]
//
//   --week    the Monday to print; left out, the week of the file's last game. --weeks <n>: that week and the n-1 before it
//   TZ        the clock of the phone: a week goes from Monday to Sunday there, and a game that ended after midnight is the next day's
//   --reviews the numbers are taken from stored reviews (the shape of gates/fixtures/kunal/kunal-40-evals.json); only where one has no lines the app's engine is asked for the position after the best answer (DR21), about
//             four of them a game. Without it the engine reads every game of those weeks as the app does (wholeRead, fastRead, letRead), 3 to 6 seconds a game, each game once
// A GAME BELONGS TO THE MOMENT IT ENDED, as in the app (Chess.com's end_time, Lichess's lastMoveAt): EndDate and EndTime where the file has them (GMT, or PST and PDT as the site's download writes them), else its
// start. What he practiced is not in a file of games, so that card is left out. Report only: it asserts nothing and writes nothing, and what it prints of somebody's games stays out of the repository.
'use strict';
const E=require('./engine-extract');
const tag=(p,k)=>{const m=new RegExp('^\\s*\\[\\s*'+k+'\\s+"([^"]*)"','mi').exec(p);return m?m[1]:'';};
function ended(p,at){const d=tag(p,'EndDate'),m=/^(\d\d:\d\d:\d\d)\s*(\S*)/.exec(tag(p,'EndTime'));if(!d||!m)return at;const x=Date.parse(d.replace(/\./g,'-')+'T'+m[1]+'Z');return isNaN(x)?at:x+(/^PST/.test(m[2])?8:/^PDT/.test(m[2])?7:0)*3600000;}
module.exports=async function weeks(T,all,reviews,engine,o){
  const rows=all.map(r=>Object.create(r,{at:{value:ended(T.whole[r.k].pgn,r.at),enumerable:true}})),pgn=(r)=>T.whole[r.k].pgn,may=(r)=>E.clkMay(pgn(r));
  const m=/^(\d+)-(\d+)-(\d+)$/.exec(o.monday||''),last=E.weekMon(m?new Date(+m[1],m[2]-1,+m[3],12).getTime():Math.max(...rows.map(r=>r.at))),n=Math.max(1,o.n||1),from=E.weekMon(last,-n),end=E.weekMon(last,1);
  const D=reviews?JSON.parse(require('fs').readFileSync(reviews,'utf8')).games:{},by=new Map(Object.values(D).map(x=>['k'+String(x.gi).padStart(3,'0'),x.entry])),R={w:{},t:{},l:{},may},t0=Date.now();let en=null,after=0;const eng=async()=>{if(!en){en=engine();await en.start();}return en;};
  const due=rows.filter(r=>r.at>=from&&r.at<end),lost=[];let i=0;
  for(const r of due){const g=T.whole[r.k],e=by.get(r.k);if(reviews&&!e){lost.push(r.k);continue;}const G=E.loadSANs(g.sans);if(!reviews)(await eng()).fresh();
    const ask=e?async(f,j,deep)=>{if(j===null){after++;return (await eng()).ask(f,deep);}return {cp:e.evW[j],best:e.bU[j]||null,line:(e.pvU&&e.pvU[j])||null};}:(f,j,deep)=>en.ask(f,deep);
    const w=await E.wholeRead(G,r.side,r.res,g.timed,ask),c=r.res==='loss'&&G.ok?E.clkTimes(g.pgn,G.plies.length):null,t=c?await E.fastRead(G,r.side,c,ask):0,l=G.ok?await E.letRead(G,r.side,ask):0;if(!w||t===null||l===null){lost.push(r.k);continue;}
    R.w[r.k]=w;if(r.res==='loss')R.t[r.k]=t;R.l[r.k]=l;if(!reviews&&++i%10===0)console.error(i+' of '+due.length+' games read, '+((Date.now()-t0)/1000).toFixed(0)+' s');}
  if(en)en.stop();
  const kept=rows.slice().sort((a,b)=>b.at-a.at);
  console.log('\nYOUR WEEK, by the clock of '+Intl.DateTimeFormat().resolvedOptions().timeZone+'; '+(due.length-lost.length)+' games of '+(n+1)+' weeks read '+(reviews?'from stored reviews'+(after?' ('+after+' positions asked of the engine, because the reviews have no lines)':''):'by the engine')+(lost.length?'; NOT READ, and so missing below: '+lost.join(', '):'')+', '+((Date.now()-t0)/1000).toFixed(0)+' s');
  console.log(['THE COUNTS UNDER EACH WEEK, good ones of all:','  wins   the games where he stood three pawns ahead; good: he won (DR15)','  ends   the games that came to a level ending; good: he won or drew (DR19)','  fast   the games he lost, with clock times; good: the move that cost most was not made too fast (DR20)',
    '  let    all his games; good: no move of his let the other side win something at once (DR21)','  a name the games of that trouble spot; good: he won, a draw is half (DR12)','  cost   how many of the others he lost, a draw as half a one',
    'BETTER: at least '+E.WEEK_MIN+' games behind it in both weeks, '+E.WEEK_UP+' in 100 more of them good, and '+E.WEEK_GAIN+' good games more than the share of the week before would give; of those the one that went up most. STILL THERE: the highest cost besides'].join('\n'));
  for(let k=0;k<n;k++){const now=E.weekMon(last,1-k)+9*3600000,W=E.weekOf(now,true);
    // his trouble spots as they stood on that Monday: found in the games he had by then, by their results alone (the app adds what the engine read of them, which can name one more)
    R.spots=E.spotFind(kept.filter(r=>r.at<W.end).slice(0,o.keep),{},o.openings).spots.map(s=>({id:s.id,name:s.name,keys:new Set(s.rows.map(r=>r.k))}));
    const seen=rows.filter(r=>r.at<W.was||r.at>=W.end||R.w[r.k]),P=E.weekPage({now,had:true,any:true,rows:seen,cut:0,days:null,back:[],R});
    console.log('\n'+P.date);console.log('  '+P.games+(P.ended?': '+P.ended:'')+'. '+P.before);if(P.better)console.log('  BETTER: '+P.better.name+' | '+P.better.say);if(P.still)console.log('  '+(P.still.was?'STILL THERE: ':'WHAT COST MOST: ')+P.still.name+' | '+P.still.say);if(P.say)console.log('  '+P.say);
    const line=(rs)=>{const c=E.weekCount(rs,R);return Object.keys(c).filter(q=>c[q].n).map(q=>(c[q].name||q)+' '+c[q].good+' good of '+c[q].n+(c[q].cost?', cost '+c[q].cost:'')).join('; ')||'nothing';};
    console.log('  counts, this week:       '+line(E.weekIn(seen,W.mon,W.end))+'\n  counts, the week before: '+line(E.weekIn(seen,W.was,W.mon)));}};
module.exports.ended=ended;   // one-opponent.js (RV88) reads the same moment
