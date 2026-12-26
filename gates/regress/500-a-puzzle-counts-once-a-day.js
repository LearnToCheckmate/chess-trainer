'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no engine is used here. The puzzles are the built-in set and one online puzzle served from this file, all with stored answers;
// ct_pool keeps the review's workers off.
// gates/regress/500-a-puzzle-counts-once-a-day.js - A PUZZLE COUNTS ONCE A DAY; PLAYED AGAIN IT IS PRACTICE AND SAYS SO. TC-PZ17a..k, US-R310.
//
// WHY [#557 PZ17, batch 18 B13; jobs/a-solved-puzzle-counts-once-a-day-2026-12-23, his question 271, answer A, Wed 23 Dec 2026: once a day]: "Each puzzle counts once a day
// toward the in a row streak, Daily 3 and the badges. Playing it again the same day (Reset, or opening a solved puzzle) still plays to the end, adds nothing, XP included, and
// says 'Practice run: already counted today.' in the place the result is shown. The first finish of the day keeps his 10 Oct rule for a puzzle finished with the answer shown: no
// rank, but its XP and streak stay." The app audit's finding A4-04: one puzzle solved and replayed nine times read a streak of 10, two of the day's three steps, the On a Roll
// badge and ten solves' XP.
//
// WHAT IT READS: the bundle under test (CT_APP). Every solve is played on the board with his taps; what the app says is read in the bubble that shows the result, and what it
// counted is read from its own stores (the puzzle progress, ct_daily, ct_daily3, ct_achv) and from the screens that print them. Nothing is read through a name this job added.
// THE CLOCK: the page's clock is moved with an offset (its days, hours and midnight are the app's own reading of it), and the gate runs in New York's time zone, so the day's edge
// is his midnight and not that of UTC, five hours earlier.
// WHAT IT ASSERTS, each line prefixed with its geometry:
//  TC-PZ17a DENOMINATOR the first solve of the day counts: 'Solved!', a streak of 1, the XP of one solve, one step of the day and one puzzle in the solved map.
//  TC-PZ17b solved again nine times with Reset, every one plays to its end and says 'Practice run: already counted today.'; the streak stays 1, the XP and the day's step stay,
//           and there is no On a Roll badge. (On a computer window a solved puzzle has no Reset: there it is opened again with Next and Previous, and the line says which road.)
//  TC-PZ17c opened again instead of reset - with Previous in training, and in Free play - it is practice too.
//  TC-PZ17d a second, different puzzle counts: 'Solved!', a streak of 2 and the day's second step. In Free play a third counts as well, and is then practice in training.
//  TC-PZ17e a wrong try in a practice run leaves the streak as it is.
//  TC-PZ17f THE DAY'S EDGE: at 8.30 in the evening in New York, when UTC is already on the next day, it is still practice, and at two minutes to midnight; two minutes after
//           midnight, on the same open screen, it counts again: 'Solved!', the streak and the day streak up by one, and the new day's step 1; once more is practice.
//  TC-PZ17g finished first with the answer shown: no rank, its XP and its streak; solved without it the same day it enters the solved puzzles, says so, and adds no XP, streak or step;
//           after that Train next puzzle opens another one, and the same one again is practice. [Turned round 23 Dec: it was practice, and Train next puzzle opened it for ever.]
//           The day's list marks it shown at the first finish and solved after the second (the two marks the app writes are read here and used in TC-PZ17i).
//  TC-PZ17h an online puzzle counts once; opened again, twice, it is practice.
//  TC-PZ17l an online puzzle finished after Show move (the final read of batch 18, puzzles-tactics-6): nothing counts, and the line says so, with the eye and not with the party popper ("Solved! (Lichess rating
//           1500.)" stood there); opened again with the Daily button and solved without it the same day, it counts (until then it stayed a shown one unless another puzzle had been opened between).
//  TC-PZ17i A SECOND PHONE: signed in to an account whose first phone SOLVED one puzzle today while this one counted a lesson and another, the day is a lesson and two puzzles;
//           the first phone's puzzle is practice here, and what this phone backs up holds both, each marked solved - this phone's own too, which the first phone had only
//           finished with the answer shown (a solve stands over a finish with the answer shown). THE OTHER HALF [Thu 24 Dec, the red of this line: the app took the other
//           phone's solve for a finish with the answer shown, because it asked this phone's solved puzzles and not the day's list]: where the first phone only FINISHED
//           that puzzle WITH THE ANSWER SHOWN, a clean solve here is a solved puzzle and says so, adds no XP, streak or step, is backed up as solved, and once more is
//           practice. The account's stand-in holds the day's list and no solved puzzles: the list alone has to say which of the two it was. The puzzle is reached by
//           Previous, whichever one Train next puzzle opens (it stops opening a puzzle the account has solved once the pull brings the solved puzzles: AC17).
//  TC-PZ17j the practice line is whole in its bubble, 12 points or more, and the board does not move for it.
//  TC-PZ17k zero app errors.
// Geometries: kunal761 (his phone) runs all of it; se (320x568), w812h375r (his phone sideways with his real insets) and w1280h800 run a, one replay and j. CT_G500_GEOS narrows a
// run (a subset is never the whole gate), CT_G500_ONLY takes the blocks same, day, shown, online and account. CT_G500_SHOT (or CT_SHOTS)=<folder> saves the practice line.
// CONTROLS: gates/pairs/jobs/a-solved-puzzle-counts-once-a-day-2026-12-23.json.
// CONTROL-RECORD: 5f0afe30 2026-12-25 total=7 red=1 scope=env:CT_G500_ONLY=online,CT_G500_GEOS=kunal761,trial:6107b32ecf94 how=#557 the final read (batch 18, B45), in Chromium: breaks/500-an-online-puzzle-shown-stays-shown.diff - red: the second line of TC-PZ17l (the daily puzzle opened again by its button and solved by himself says 'You saw the answer' and counts for nothing); the real bundle 7 of 7 in the same scope
// CONTROL-RECORD: 0b642105 2026-12-25 total=11 red=7 scope=env:CT_G500_ONLY=same,CT_G500_GEOS=kunal761,trial:eed379b2e04b how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/a-solved-puzzle-counts-once-a-day-2026-12-23.json, break a-replay-counts-again: the tree before: every finish of the same puzzle adds to the streak, the day's steps and the XP, and says Solved! - red: TC-PZ17b, TC-PZ17j, TC-PZ17d, TC-PZ17c, TC-PZ17e; each of them passes on the code as it stands (45 of 45 in the checks' own run, k1)
process.env.TZ='America/New_York';   // before anything reads a date: this process and the browser it starts
const L=require('../lib');const Z=require('../drive/puzzles');
const GEOS=(process.env.CT_G500_GEOS||'kunal761,se,w812h375r,w1280h800').split(',').filter(Boolean);
const ONLY=(process.env.CT_G500_ONLY||'same,day,shown,online,account').split(',');const on=(k)=>ONLY.includes(k);
const SHOT=process.env.CT_G500_SHOT||process.env.CT_SHOTS||'';
const PZKEY='chesstrainer.progress.v1',PRACTICE=/Practice run: already counted today\./;
// the page's clock is the machine's plus an offset, kept over a reload; a new Date() is a real Date
const CLOCK=()=>{const D=window.Date;let off=0;try{off=+localStorage.getItem('gate500_clock')||0;}catch(e){}
  const N=function(...a){return a.length?new D(...a):new D(D.now()+off);};N.now=()=>D.now()+off;N.parse=D.parse;N.UTC=D.UTC;N.prototype=D.prototype;window.Date=N;
  // to(h,m,days): from now on it is this time of the day, so many days after today
  window.__to=(h,m,days)=>{const d=new D();d.setDate(d.getDate()+(days||0));d.setHours(h,m,0,0);off=d.getTime()-D.now();localStorage.setItem('gate500_clock',String(off));return new N().toString();};};
const read=(b)=>b.page.evaluate((k)=>{const J=x=>{try{return JSON.parse(localStorage.getItem(x)||'null');}catch(e){return null;}};const p=J(k)||{},d=J('ct_daily')||{},t=J('ct_daily3')||{},a=J('ct_achv')||[];const m=Object.keys(t).find(x=>t[x]&&typeof t[x]==='object');
  return {streak:p.streak||0,xp:p.xp||0,solved:Object.keys(p.solved||{}).length,online:p.online||0,steps:t.puz||0,lesson:t.lesson||0,date:t.date||'',days:d.streak||0,count:d.count||0,roll:a.includes('streak10'),list:m?t[m]:{}};},PZKEY);
// the day's list (the one map in the day's record, found as such and never by its name): how the app marks a puzzle it SOLVED and one only finished WITH THE ANSWER SHOWN.
// TC-PZ17g reads both marks back from the app's own store; TC-PZ17i writes them into the first phone's record.
const SOLVED=1,SHOWN=2;const marks=(s)=>Object.keys((s&&s.list)||{}).sort().map(k=>s.list[k]).join(',');
const same=(x,y)=>['streak','xp','solved','online','steps','lesson','date','days','count','roll'].every(k=>x[k]===y[k]);
const tell=(s)=>'streak '+s.streak+', '+s.xp+' XP, '+s.solved+' solved, '+s.steps+' of the day\'s 2 puzzles, '+s.days+' day'+(s.days===1?'':'s');
// the first built-in puzzles in training order: 1 Rb8 mate (c2); 2 Qg7 mate (c3); 3 Qd8 mate (c0). RE-KEYED batch 18 PZ24 (jobs/novice-opens-with-the-simplest-boards-2026-12-23): they were g0, g1 and g2
const LINE={1:[['b6','b8']],2:[['g2','g7']],3:[['d1','d8']]};
async function play(b,n){const m=LINE[n];for(let i=0;i<m.length;i++){await b.move(m[i][0],m[i][1],0);if(i<m.length-1){await Z.waitMsg(b,/^✓/,3000);await b.settle(700);}}
  const w=await Z.waitMsg(b,/^(🎉|👁 (You saw the answer|Practice))/,3500);await b.settle(500);return {said:w?w.text:'',s:await read(b)};}
const reset=(b)=>Z.tapBtn(b,/^(↺ Reset|Reset)$/,500);
// the same puzzle once more: by Reset where the screen keeps it once the puzzle is solved (every phone, upright and sideways). A computer window takes Hint, Show and Reset away after a
// solve (its row is then Show the explanation, Prev and Next), so there the puzzle is opened again, Next and then Previous - the job's other road ('Reset, or opening a solved puzzle').
// [Thu 24 Dec: the gate asked for Reset at 1280x800, found none, and TC-PZ17b and j were never read there.]
const again=async(b)=>{const has=await b.page.evaluate(()=>[...document.querySelectorAll('button')].some(e=>{const r=e.getBoundingClientRect(),t=(e.innerText||'').trim();return r.width>1&&r.height>1&&(/^(↺ Reset|Reset)$/.test(t)||(!/[A-Za-z0-9]/.test(t)&&/^Reset$/.test(e.getAttribute('aria-label')||'')));}));
  if(has){await reset(b);return 'Reset';}await Z.tapAria(b,'Next puzzle',900);await Z.tapAria(b,'Previous puzzle',900);return 'Next and Previous, the screen has no Reset once a puzzle is solved';};
// the first puzzle of training, by Previous: a road that does not depend on which puzzle Train next puzzle opens
const toFirst=async(b)=>{const at=async()=>(/\b(\d+) ?(?:of|\/) ?\d{3}\b/.exec(await shows(b))||[])[1]||'';for(let i=0;i<5&&(await at())!=='1';i++)await Z.tapAria(b,'Previous puzzle',700);return (await at())==='1';};
const shows=(b)=>b.page.evaluate(()=>(document.body.innerText||'').replace(/\s+/g,' '));
L.run(async()=>{
  for(const geo of GEOS){const r=/r$/.test(geo),P=geo+' ',full=geo==='kunal761';
    const open=async(name,store,more)=>{const b=await L.launch(Object.assign(L.geoOpts({geo:r?geo.slice(0,-1):geo,name:'500-'+name+'-'+geo,store:Object.assign({ct_pool:'3'},store||{})}),SHOT?{dpr:2}:{},r?{realInsets:'0,21,47,47'}:{}));await b.ctx.addInitScript(CLOCK);if(more)await more(b);await b.open();await b.page.evaluate(()=>window.__to(12,0,0));return b;};
    const errs=(b,w)=>{const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));L.say(bad.length===0,P+'TC-PZ17k '+w+': zero app errors ('+bad.length+')',bad.slice(0,2));};
    const first=(P2,f)=>L.say(!!f&&/^🎉 Solved!/.test(f.said)&&!PRACTICE.test(f.said)&&f.s.streak===1&&f.s.xp===60&&f.s.solved===1&&f.s.steps===1&&f.s.days===1,P2+'TC-PZ17a DENOMINATOR the first solve of the day counts: "'+(f?f.said.slice(0,60):'')+'"; '+(f?tell(f.s):'not solved'),f&&f.s);
    // ── the same puzzle, all day ──
    if(on('same')||on('day')){const b=await open('same');let f=null;try{await Z.startTraining(b);f=await play(b,1);}catch(e){L.note(P+'the first solve: '+String(e.message||e).slice(0,160));}
      first(P,f);
      if(f&&on('same')){const runs=[],N=full?9:1;let m0=null,m1=null,sd=null,how='';
        for(let i=0;i<N;i++){try{how=await again(b);if(!i)m0=await b.metrics();const x=await play(b,1);runs.push(x);if(!i){sd=await Z.said(b);m1=await b.metrics();if(SHOT)await b.page.screenshot({path:SHOT+'/500-'+geo+'-practice.png'}).catch(()=>{});}}catch(e){L.note(P+'run '+(i+2)+': '+String(e.message||e).slice(0,160));runs.push(null);break;}}
        const odd=runs.map((x,i)=>x&&PRACTICE.test(x.said)&&same(x.s,f.s)?null:'run '+(i+2)+' said "'+(x?x.said.slice(0,50):'nothing')+'", '+(x?tell(x.s):'')).filter(Boolean),z=runs[runs.length-1];
        L.say(runs.length===N&&odd.length===0&&!!z&&!z.s.roll,P+'TC-PZ17b solved again '+N+' time'+(N===1?'':'s')+' the same day (by '+(how||'no road')+') it is practice and adds nothing: "'+(z?z.said.slice(0,60):'')+'"; '+(z?tell(z.s)+', the On a Roll badge '+(z.s.roll?'EARNED':'not earned'):''),odd.slice(0,3));
        const B=m1&&m1.board,A=m0&&m0.board;
        L.say(!!sd&&PRACTICE.test(sd.t)&&sd.fs>=12&&sd.outX===0&&(sd.painted===sd.chars||sd.reach===sd.chars)&&!!A&&!!B&&A.w===B.w&&A.top===B.top&&A.left===B.left,P+'TC-PZ17j the practice line is whole in its bubble ('+(sd?sd.painted+' of '+sd.chars+' letters drawn, '+sd.reach+' within reach, '+sd.fs+' points, '+sd.h+' tall':'no bubble')+') and the board stays '+(B?B.w+' at '+B.top:'?'),{A,B});
        if(full){let c=null,d=null,fp=null,g=null,h=null,w=null,wr=null;const s0=f.s;
          try{await Z.tapAria(b,'Next puzzle',900);d=await play(b,2);
            await Z.tapAria(b,'Previous puzzle',900);c=await play(b,1);
            await reset(b);await b.move('b6','b7',0);await Z.waitMsg(b,/^✗/,3000);w=await read(b);wr=await play(b,1);
            await b.home();await b.tile('Puzzles');await b.settle(500);await Z.tapBtn(b,Z.FREE,900);fp=await shows(b);
            for(let i=0;i<4&&!/\b1 ?(of|\/) ?890\b/.test(fp);i++){await Z.tapAria(b,'Previous puzzle',500);fp=await shows(b);}
            g=await play(b,1);for(let i=0;i<3&&!/\b3 ?(of|\/) ?890\b/.test(await shows(b));i++)await Z.tapAria(b,'Next puzzle',700);h={a:await play(b,3)};   // Next goes to the next one not solved yet
            await b.home();await b.tile('Puzzles');await b.settle(500);await Z.tapBtn(b,/^(Start training|Solve the next puzzle)$/,900);await Z.tapAria(b,'Previous puzzle',700);h.b=await play(b,3);}catch(e){L.note(P+'other ways in: '+String(e.message||e).slice(0,200));}
          L.say(!!d&&/^🎉 Solved!/.test(d.said)&&d.s.streak===2&&d.s.steps===2&&d.s.solved===2&&d.s.xp===s0.xp+60,P+'TC-PZ17d a different puzzle counts: "'+(d?d.said.slice(0,40):'')+'"; '+(d?tell(d.s):'not solved'),d&&d.s);
          L.say(!!c&&!!d&&PRACTICE.test(c.said)&&same(c.s,d.s),P+'TC-PZ17c opened again with Previous it is practice: "'+(c?c.said.slice(0,60):'')+'"; '+(c?tell(c.s):'not solved'),c&&c.s);
          L.say(!!w&&!!d&&w.streak===d.s.streak&&!!wr&&PRACTICE.test(wr.said)&&same(wr.s,d.s),P+'TC-PZ17e a wrong try in a practice run leaves the streak at '+(d?d.s.streak:'?')+' (it reads '+(w?w.streak:'?')+'), and the run ends as practice',{w,wr:wr&&wr.s});
          L.say(!!g&&!!d&&PRACTICE.test(g.said)&&same(g.s,d.s),P+'TC-PZ17c in Free play the puzzle solved in training is practice: "'+(g?g.said.slice(0,60):'')+'"; '+(g?tell(g.s):'not solved'),g&&g.s);
          L.say(!!h&&!!h.a&&!!d&&/^🎉 Solved!/.test(h.a.said)&&h.a.s.streak===3&&h.a.s.solved===3&&!!h.b&&PRACTICE.test(h.b.said)&&same(h.b.s,h.a.s),P+'TC-PZ17d a third, solved in Free play, counts there and is practice in training: "'+(h&&h.a?h.a.said.slice(0,30):'')+'", then "'+(h&&h.b?h.b.said.slice(0,50):'')+'"; '+(h&&h.b?tell(h.b.s):'not solved'),h);
          await b.home();const t=await shows(b);L.say(/Today 2 of 3/.test(t),P+'TC-PZ17d Home counts two puzzles for all of it: "'+((/Today \d of 3/.exec(t)||['nothing'])[0])+'"');}}
      errs(b,'the same puzzle');await b.close();}
    // ── the day's edge ──
    if(full&&on('day')){const b=await open('edge');const x={};let f=null;try{await Z.startTraining(b);f=await play(b,1);
        for(const [k,h,m,d] of [['evening',20,30,0],['late',23,58,0],['next',0,2,1],['again',0,4,1]]){await b.page.evaluate(([h,m,d])=>window.__to(h,m,d),[h,m,d]);await reset(b);x[k]=await play(b,1);}}catch(e){L.note(P+'the day\'s edge: '+String(e.message||e).slice(0,160));}
      const u=x.evening,l=x.late,n=x.next,a=x.again;
      L.say(!!f&&!!u&&!!l&&PRACTICE.test(u.said)&&PRACTICE.test(l.said)&&same(u.s,f.s)&&same(l.s,f.s),P+'TC-PZ17f at 8.30 in the evening and at two minutes to midnight in New York it is still practice: '+(l?tell(l.s):'not solved'),{u:u&&u.s,l:l&&l.s});
      L.say(!!n&&!!f&&/^🎉 Solved!/.test(n.said)&&n.s.streak===2&&n.s.steps===1&&n.s.days===2&&n.s.date>f.s.date&&n.s.solved===1&&n.s.xp>f.s.xp,P+'TC-PZ17f two minutes after midnight it counts again: "'+(n?n.said.slice(0,30):'')+'"; '+(n?tell(n.s)+', on '+n.s.date:'not solved'),n&&n.s);
      L.say(!!a&&!!n&&PRACTICE.test(a.said)&&same(a.s,n.s),P+'TC-PZ17f and once more that day is practice: "'+(a?a.said.slice(0,60):'')+'"',a&&a.s);
      errs(b,'the day\'s edge');await b.close();}
    // ── finished first with the answer shown ──
    if(full&&on('shown')){const b=await open('shown');let f=null,g=null,h=null,up='';try{await Z.startTraining(b);await Z.tapBtn(b,/^(👁 Show|Show move)$/,600);f=await play(b,1);await Z.tapAria(b,'Next puzzle',900);await Z.tapAria(b,'Previous puzzle',900);g=await play(b,1);
        await b.home();await b.tile('Puzzles');await b.settle(500);await Z.tapBtn(b,/^(Start training|Solve the next puzzle)$/,900);up=(/\b(\d+) ?(?:of|\/) ?\d{3}\b/.exec(await shows(b))||[])[1]||'';await Z.tapAria(b,'Previous puzzle',900);h=await play(b,1);}catch(e){L.note(P+'the answer shown: '+String(e.message||e).slice(0,160));}
      L.say(!!f&&/^👁 You saw the answer, so this one does not count toward your rank\. It does keep your streak\./.test(f.said) /* RE-KEYED batch 18 PZ19: two sentences since the bubble's head is drawn by itself; it was a colon */&&f.s.solved===0&&f.s.streak===1&&f.s.xp===60&&f.s.steps===1&&marks(f.s)===String(SHOWN),P+'TC-PZ17g finished first with the answer shown it earns no rank and keeps its XP and streak: "'+(f?f.said.slice(0,70):'')+'"; '+(f?tell(f.s)+', the day\'s list marks it '+marks(f.s):'not solved'),f&&f.s);
      L.say(!!g&&!!f&&/^🎉 Solved! Now it counts toward your rank\. Its points and streak were already counted today\. /.test(g.said)&&g.s.solved===1&&same(Object.assign({},g.s,{solved:0}),f.s)&&marks(g.s)===String(SOLVED),P+'TC-PZ17g solved without it the same day it is a solved puzzle, and adds no XP, streak or step: "'+(g?g.said.slice(0,92):'')+'"; '+(g?tell(g.s)+', the day\'s list marks it '+marks(g.s):'not solved'),g&&g.s);
      L.say(up==='2'&&!!h&&!!g&&PRACTICE.test(h.said)&&same(h.s,g.s),P+'TC-PZ17g then Solve the next puzzle opens puzzle '+(up||'?')+', and the first once more is practice: "'+(h?h.said.slice(0,50):'')+'"; '+(h?tell(h.s):'not solved'),h&&h.s);
      errs(b,'the answer shown');await b.close();}
    // ── an online puzzle (gate 18's: 1.e4 e5 2.Nf3 Nc6 3.Bb5, Black's a6 is its whole answer) ──
    if(full&&on('online')){const DAILY={game:{pgn:'1. e4 e5 2. Nf3 Nc6 3. Bb5'},puzzle:{id:'ctgate500',initialPly:5,solution:['a7a6','b5a4'],rating:1500,themes:['mix']}};
      const b=await open('online',null,async(b)=>{await b.ctx.route(/lichess\.org\/api\/puzzle\/daily/,r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(DAILY)}));
        await b.ctx.addInitScript((d)=>{const f=window.fetch;window.fetch=(u,o)=>/lichess\.org\/api\/puzzle\/daily/.test(String(u&&u.url||u))?Promise.resolve({ok:true,status:200,json:()=>Promise.resolve(JSON.parse(JSON.stringify(d)))}):f(u,o);},DAILY);});
      const one=async()=>{await b.move('a7','a6',0);const w=await Z.waitMsg(b,/^🎉/,3500);await b.settle(500);return {said:w?w.text:'',s:await read(b)};};let f=null,g=null,h=null;
      try{await b.home();await b.tile('Puzzles');await b.settle(600);await Z.tapBtn(b,Z.ONLINE,2200);f=await one();await Z.tapBtn(b,/Lichess Daily Puzzle\b/,2200);g=await one();   /* after the first solve the button's name ends with a count */   // solved, that screen has no Reset: the puzzle is opened again
        await b.home();await b.tile('Puzzles');await b.settle(600);await Z.tapBtn(b,Z.ONLINE,900);await Z.tapBtn(b,/Lichess Daily Puzzle\b/,2200);h=await one();}catch(e){L.note(P+'online: '+String(e.message||e).slice(0,160));}
      L.say(!!f&&/^🎉 Solved!/.test(f.said)&&f.s.online===1&&f.s.streak===1&&f.s.xp===150&&f.s.steps===1,P+'TC-PZ17h an online puzzle counts: "'+(f?f.said.slice(0,50):'')+'"; '+(f?tell(f.s)+', '+f.s.online+' online':'not solved'),f&&f.s);
      L.say(!!f&&!!g&&!!h&&[g,h].every(x=>PRACTICE.test(x.said)&&same(x.s,f.s)),P+'TC-PZ17h opened again, there and after a walk back to Puzzles, it is practice: "'+(g?g.said.slice(0,60):'')+'", "'+(h?h.said.slice(0,60):'')+'"; '+(h?tell(h.s):'not solved'),{g:g&&g.s,h:h&&h.s});
      errs(b,'an online puzzle');await b.close();}
    if(full&&on('online')){const DAILY={game:{pgn:'1. e4 e5 2. Nf3 Nc6 3. Bb5'},puzzle:{id:'ctgate500',initialPly:5,solution:['a7a6','b5a4'],rating:1500,themes:['mix']}};
      const b=await open('online-shown',null,async(b)=>{await b.ctx.addInitScript((d)=>{const f=window.fetch;window.fetch=(u,o)=>/lichess\.org\/api\/puzzle\/daily/.test(String(u&&u.url||u))?Promise.resolve({ok:true,status:200,json:()=>Promise.resolve(JSON.parse(JSON.stringify(d)))}):f(u,o);},DAILY);});
      const one=async()=>{await b.move('a7','a6',0);const w=await Z.waitMsg(b,/^(🎉|👁 (?!Play ))/,3500);await b.settle(500);return {said:w?w.text:'',s:await read(b)};};let f=null,g=null;
      try{await b.home();await b.tile('Puzzles');await b.settle(600);await Z.tapBtn(b,Z.ONLINE,2200);await Z.tapBtn(b,/Show move$/,600);f=await one();if(SHOT)await b.shot('500-online-shown-'+geo);await Z.sayClose(b);/* these words are longer and lie over the Daily button: closed first, so a second word is a new one */await Z.tapBtn(b,/Lichess Daily Puzzle\b/,2200);g=await one();}catch(e){L.note(P+'online, the answer shown: '+String(e.message||e).slice(0,160));}
      L.say(!!f&&/^👁 You saw the answer, so this one does not count\. (?!Solved)/.test(f.said)&&/\(Lichess rating 1500\.\)/.test(f.said)&&f.s.online===0&&f.s.streak===0&&f.s.xp===0&&f.s.steps===0,P+'TC-PZ17l an online puzzle finished after Show move says that it does not count: "'+(f?f.said.slice(0,110):'')+'"; '+(f?tell(f.s)+', '+f.s.online+' online':'not solved'),f&&f.s);
      L.say(!!g&&/^🎉 Solved!/.test(g.said)&&g.s.online===1&&g.s.streak===1,P+'TC-PZ17l and solved without it the same day it counts: "'+(g?g.said.slice(0,50):'')+'"',g&&g.s);
      errs(b,'an online puzzle, the answer shown');await b.close();}
    // ── a second phone (the account stands in the page, as in gate 145): this one counted a lesson and puzzle 2; what the first phone did with puzzle 1 comes with the account ──
    if(full&&on('account')){
      // one such phone. mark: how the first phone's list marks puzzle 1; too: how it marks this phone's own puzzle 2, where it has it at all. The first phone's record is the one this
      // app writes (its field and its ids are taken from this phone's own), and the account holds that list and NO solved puzzles: the list alone has to say how each was finished.
      const second=async(name,mark,too)=>{const b=await open(name);const o={b,r1:null,f:null,sv:null,again:null,sv2:null};
        const saved=()=>b.page.evaluate(()=>{for(let i=(window.__saved||[]).length-1;i>=0;i--){const p=window.__saved[i].ctProgress;if(p&&p.ct_daily3)return JSON.parse(p.ct_daily3);}return null;});
        try{await Z.startTraining(b);await Z.tapAria(b,'Next puzzle',900);await play(b,2);
          await b.page.evaluate(()=>{const t=JSON.parse(localStorage.getItem('ct_daily3'));t.lesson=1;localStorage.setItem('ct_daily3',JSON.stringify(t));});await b.open();
          const his=await b.page.evaluate(([mark,too])=>{const t=JSON.parse(localStorage.getItem('ct_daily3'));const k=Object.keys(t).find(x=>t[x]&&typeof t[x]==='object');const r={date:t.date,lesson:0,puz:1};if(k){const one=Object.keys(t[k])[0];r[k]={[one.replace(/3$/,'2')]:mark};if(too)r[k][one]=too;}return r;},[mark,too]);
          await b.page.evaluate(([his])=>{const C=window.CTCloud;window.__saved=[];const doc={ctProgress:{ct_daily3:JSON.stringify(his),ct_syncmeta:JSON.stringify({t:{ct_daily3:Date.now()-60000},s:{}})}};C._load=()=>Promise.resolve(JSON.parse(JSON.stringify(doc)));C._save=(d)=>{window.__saved.push(JSON.parse(JSON.stringify(d)));return Promise.resolve();};C.signOut=()=>{C._emit(null);return Promise.resolve();};C._emit({uid:'gate-500',name:'Gate',email:'gate@example.test',photo:null});},[his]);
          for(let i=0;i<24;i++){await b.settle(500);o.r1=await read(b);if(o.r1.steps===2)break;}
          await b.home();o.r1.home=(/Today \d of 3/.exec(await shows(b))||[''])[0];await b.settle(4500);o.sv=await saved();
          const s0=await read(b);await b.tile('Puzzles');await b.settle(500);await Z.tapBtn(b,/^(Start training|Solve the next puzzle)$/,900);o.first=await toFirst(b);o.f=await play(b,1);o.f.before=s0;
          if(mark===SHOWN){await reset(b);o.again=await play(b,1);await b.settle(4500);o.sv2=await saved();}}catch(e){L.note(P+name+': '+String(e.message||e).slice(0,200));}
        return o;};
      const lst=(v)=>{const k=v?Object.keys(v).find(x=>v[x]&&typeof v[x]==='object'):null;return k?v[k]:{};};
      {const {b,r1,f,sv,first}=await second('account',SOLVED,SHOWN);const l=lst(sv),n=Object.keys(l).length;
        L.say(!!r1&&r1.lesson===1&&r1.steps===2&&r1.home==='Today 3 of 3',P+'TC-PZ17i two phones\' day is one: this phone\'s lesson and puzzle and the other\'s puzzle are "'+(r1?r1.home:'')+'"',r1);
        L.say(!!f&&first===true&&PRACTICE.test(f.said)&&same(f.s,f.before),P+'TC-PZ17i the puzzle the other phone counted is practice here: "'+(f?f.said.slice(0,60):'')+'"; '+(f?tell(f.s):'not solved'),f);
        L.say(!!sv&&sv.puz===2&&n===2&&Object.keys(l).every(k=>l[k]===SOLVED),P+'TC-PZ17i and what this phone backs up holds both puzzles, each marked solved (its own stands over the other phone\'s finish with the answer shown): '+JSON.stringify(sv),sv);
        errs(b,'the second phone');await b.close();}
      {const {b,r1,f,again,sv2,first}=await second('account-shown',SHOWN,0);const l=lst(sv2);
        L.say(!!r1&&r1.lesson===1&&r1.steps===2&&r1.home==='Today 3 of 3'&&marks(r1)===SHOWN+','+SOLVED,P+'TC-PZ17i DENOMINATOR the other phone only finished its puzzle with the answer shown: the day is "'+(r1?r1.home:'')+'" and the list marks the two '+(r1?marks(r1):'?'),r1);
        L.say(!!f&&first===true&&/^🎉 Solved! Now it counts toward your rank\. Its points and streak were already counted today\. /.test(f.said)&&f.s.solved===f.before.solved+1&&same(Object.assign({},f.s,{solved:f.before.solved}),f.before)&&marks(f.s)===SOLVED+','+SOLVED,
          P+'TC-PZ17i solved here without the answer it is a solved puzzle, and adds no XP, streak or step: "'+(f?f.said.slice(0,92):'')+'"; '+(f?tell(f.s)+', was '+f.before.solved+' solved, the list marks the two '+marks(f.s):'not solved'),f);
        L.say(!!again&&!!f&&PRACTICE.test(again.said)&&same(again.s,f.s)&&Object.keys(l).length===2&&Object.keys(l).every(k=>l[k]===SOLVED),P+'TC-PZ17i once more it is practice, and it is backed up as solved: "'+(again?again.said.slice(0,50):'')+'"; '+JSON.stringify(sv2),{again:again&&again.s,sv2});
        errs(b,'the second phone, the answer shown');await b.close();}}
  }
},'500-a-puzzle-counts-once-a-day');
