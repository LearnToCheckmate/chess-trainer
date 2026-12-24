'use strict';
// gates/regress/318-explanations-say-what-the-engine-shows.js - THE TRUTH GATE, ITS FIRST PART: THE MISTAKE LADDER SAYS WHAT THE ENGINE
// SHOWS. US-R128 / TC-R570a..h.
//
// WHY [#555 seat B2: jobs/explanations-rebuilt-on-engine-facts-with-one-checker-and-a-truth-gate-2026-12-04, steps 1 to 5 for the Review
// line's reason (the ladder) and Coach's take; it carries the close condition of folded job 2, review-sentences-come-from-the-engine-threats-
// and-mates-and-a-checker-refuses-a-smaller-sentence-2026-12-04]. Kunal, 4 Dec 2026: "It's important we don't give nonsense advice.
// Otherwise people will lose faith in the reviews and that is why we make our money." After 32...Qc8 (v Hervzky) the review said 'You could
// play 33.Qf6, threatening 34.Bc6' while the engine's threat is mate in three. The ladder's rungs read the board and nothing made them agree
// with the engine. chess.jsx now builds one engine fact sheet per move (factSheet), W1/W3 say mates of any length from it, W5 names the
// engine's null-move threat (and no threat without one), ladderEngineCheck refuses a rung smaller than the sheet, and the fallback is the
// engine's own line (fxPlain).
// WHAT IT READS: chess.jsx through gates/engine-extract.js (CT_SRC=<a chess.jsx> for a control) and his 40 recorded games with the engine
// facts recorded at depth 18 (gates/fixtures/kunal/kunal-40-facts.json, gates/record-kunal-40-facts.js). THE JUDGE IS gates/explain-truth.js,
// which reads the recorded facts with its OWN code (its own material count, its own threat and mate reading), never the app's sheet or
// checker. No browser: the change touches no layout. The review row carries the sheet as a.fx; in the app it is built from the review's own
// engine output once the review pass keeps its lines (the job's next part); until then a row with no sheet says no threat at all.
// MEASURED (8 Dec 2026, on the tree before this change, 61b1c57e's chess.jsx a734220e1f9e, against the same facts) and after: see
// gates/fixtures/kunal/explain-baseline.json (the table by cause, before and after, written by gates/measure-explanations.js).
//  TC-R570a 0 slips that pass over a forced mate the engine shows (the move allows one, or the mover had one and let it go).
//  TC-R570b 0 'threatening' sentences whose threat is not the engine's null-move threat, or is a mate not said as mate, or is too small.
//  TC-R570c 0 'mate in N' sentences whose N is not the engine's.
//  TC-R570d 0 ladder sentences saying material is won where the move and the engine's line after it lose the mover less than a pawn.
//  TC-R570e the engine rungs are not vacuous: every engine mate is said (W1/W3 mate sentences counted), threats named, W7 lines shown.
//  TC-R570f the checker refuses a smaller sentence: on every shown engine rung, a copy with the mate taken out, the mate length changed,
//           or another legal threat named is refused by ladderEngineCheck (no rubber stamp).
//  TC-R570g the two named plies: 17.Nd4 (183973696270) names the mate threat 18...Qxh1+ ... Bf4 mate, and 18.Kd2 says it allows mate in three.
//  TC-R570h every row with facts got a sheet: the walk built a.fx for every ply (the sheet is not silently missing).
//  TC-R570j (part 4) the line cards (explainLine, 4 rows) over the engine line of every position of his games: a 'hits the X on sq' idea only
//           where a later move of that line takes on sq or moves the piece off it (407 of 1279 were not, before; '30.Re1 hits the pawn on e6').
//  TC-R570k (part 6) the line cards' 'chases the X off sq' only where the line then moves that piece off sq (before anything takes it there),
//           and 'pins the X to the Y' only where the pinning side later takes the pinned piece or the one behind it (50 of 397 chases and
//           156 of 201 pins were not, before, measured on 9bbba6c6's chess.jsx).
//  TC-R570l (part 7) the mistakes drill: every card the review makes of his slips (graded Mistake or Blunder, as the capture selects) keeps
//           the engine's two lines (drillFx) and its stored why (mistakeWhy) and the verdict it shows (drillVerdict) say a mate either way as
//           mate in N, material won (wins / forks / pins / short of defenders) only where the best line nets a pawn, and a piece hung or
//           dropped only where the line after the move takes one (61 of 269 cards did not, before: 37 wins, 18 allowed mates, 8 hangs, 2
//           missed mates); his 18.Kd2 card says 'Kd2 allows mate in three'.
//  TC-R570i (part 3) the move's own gist says 'It wins the X' only where the move with the engine's reply line nets a pawn or more; a capture
//           the line answers is said 'It takes the X' (22 of his 1839 good-move lines said 'wins' for a trade before).
//  TC-RV58k (batch 18, B4, US-R287) every good move's own sentence: a mate it forces within five moves or passed up in one or two is said, and is the engine's; a double check, a passed pawn
//           and how far it has to go, an open file and a guard are what the board shows; the opening words are the grade's; no clause twice (gate 476 pins the sentences themselves).
//  TC-RV81n (batch 18, B4, US-R370) every clause of a slip's sentence about the better move, the best reply, a threat and the standing (gate 555 holds the job's own lines).
// CT_G318_GAMES=n walks the first n games only and SAYS so (a probe); gates.sh never sets it.
// CONTROL-RECORD: 1b004000 2026-12-08 total=19 red=17 scope=env:CT_SRC=origin-main-61b1c57e-chess.jsx-md5-a734220e1f9e how=#555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16): the tree before the rebuild (origin/main 61b1c57e's chess.jsx: no fact sheet, no engine check, no drillFx) - every TC-R570 line red but TC-R570c and one TC-R570l line; the real tree 19/0
// CONTROL-RECORD: e96a3dde 2026-12-09 total=24 red=3 scope=trial:babc29398186 how=#555 B2 q3, CT_SRC=the chess.jsx before q3 (29df200d's): TC-R555q3r red three times - 19 lines and cards say a count over five, 5 of 10 rungs past five and 0 of 4 drill cards say 'a forced mate' (21/3); with q3 24/0
const L=require('../lib');
const E=require('../engine-extract.js');
const T=require('../explain-truth.js');
// ── IN TWO THREADS [batch 18 QA51, #557] ── this gate read 354 s when it last ran, all of it one processor walking his 40 games and judging every sentence, with three idle. Two threads do
// it now, half his moves and half the engine lines each (gates/explain-truth.js share: every answer is the call this file made itself, kept on its row), and every question below is
// asked once, here, of all the rows in their own order. The second thread loads the same chess.jsx (CT_SRC with it). No L.say line is changed. CT_STAGE_SERIAL=1 does it in one, as it was.
const {Worker}=require('worker_threads');
const inThread=(opts)=>new Promise((yes,no)=>{const w=new Worker('const {parentPort,workerData:d}=require("worker_threads");const E=require(d.E),T=require(d.T);parentPort.postMessage(T.share(E,d.opts));',{eval:true,execArgv:[],workerData:{E:require.resolve('../engine-extract.js'),T:require.resolve('../explain-truth.js'),opts}});
  w.on('message',yes);w.on('error',no);w.on('exit',(c)=>no(new Error('the second thread ended with '+c+' and no answer')));});   // after its answer this no is heard by nobody; execArgv: the suite preloads gates/lib.js, which would say its line of inputs once more from the second thread
const got=(o,k)=>{const t=o.threw&&o.threw[k];if(t){const e=new Error(t.m);if(t.s)e.stack=t.s;throw e;}return o[k];};   // a call that threw, in either thread, throws here: at the question that asks for it
const walkAll=async(n,lines)=>{const one=process.env.CT_STAGE_SERIAL==='1',k=one?n:T.halfOf(n),of=(i)=>lines&&(one?[0,1]:[i,2]);
  const other=one?null:inThread({part:[k,n],lines:of(1)});const a=T.share(E,{part:[0,k],lines:of(0)}),b=await other;   // this thread's half first, so that this file has read every fixture itself
  if(!b)return {...a,lines:()=>got(a,'lines')};const sum=(x,y)=>Object.fromEntries(Object.keys(x).map(q=>[q,Array.isArray(x[q])?x[q].concat(y[q]):x[q]+y[q]]));
  return {rows:a.rows.concat(b.rows),games:a.games+b.games,plies:a.plies+b.plies,noFacts:a.noFacts+b.noFacts,lines:()=>sum(got(a,'lines'),got(b,'lines'))};};
const addMet=(met,r)=>{got(r,'claims');for(const k of Object.keys(r.met))met[k]=(met[k]||0)+r.met[k];};
console.log('318-explanations-say-what-the-engine-shows: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);
const NG=process.env.CT_G318_GAMES?parseInt(process.env.CT_G318_GAMES,10):0;
L.run(async()=>{
  if(NG)L.note('CT_G318_GAMES='+NG+': the first '+NG+' games only - a probe, never the suite');
  const t0=Date.now();const w=await walkAll(NG||40,!NG);
  const slips=w.rows.filter(r=>r.slip);
  L.say(w.games===(NG||40)&&w.noFacts===0&&slips.length>0,'TC-R570 PRECONDITION his games walked with engine facts on every ply: '+w.games+' games, '+w.plies+' plies, '+slips.length+' slips, '+w.noFacts+' plies with no facts ('+Math.round((Date.now()-t0)/1000)+' s)');
  const J=w.rows.map(r=>({r,c:got(r,'judged')}));const by=(re)=>J.filter(x=>x.c.some(k=>re.test(k)));
  const show=(xs)=>xs.slice(0,6).map(x=>({g:x.r.id,ply:x.r.mv,why:x.c,line:x.r.line.slice(0,150),more:x.r.more.slice(0,120)}));
  const mm=by(/^missed-mate/);L.say(mm.length===0,'TC-R570a no slip passes over a forced mate the engine shows ('+mm.length+' do)',show(mm));
  const th=by(/^threat-/);const thAll=slips.filter(r=>/threaten/.test(r.line+' '+r.more+' '+r.coach));
  L.say(th.length===0,'TC-R570b every "threatening" sentence names the engine\'s null-move threat, a mate as mate ('+th.length+' of '+thAll.length+' do not)',show(th));
  const ml=by(/^mate-length$/);L.say(ml.length===0,'TC-R570c every "mate in N" is the engine\'s N ('+ml.length+' are not)',show(ml));
  const wn=by(/^wins-not-won$/);L.say(wn.length===0,'TC-R570d every ladder sentence that says material is won is won along the engine\'s line ('+wn.length+' are not)',show(wn));
  // RV81 (batch 18, B4): what a slip's sentence says of the better move, the best reply, a threat and the standing, each clause judged by slipClaims; gate 555 reads the same slips in his voice
  {const sc=by(/^slip-/),met={};slips.forEach(r=>addMet(met,r));const need=['reply','standing','better','missed','missed-wins','threat-prize','line-wins'];
   if(!NG)L.say(need.every(k=>met[k]>0),'TC-RV81n DENOMINATOR the slips of his 40 games make every one of these claims: '+Object.keys(met).sort().map(k=>k+' '+met[k]).join(', '),need.filter(k=>!met[k]));
   L.say(slips.length>0&&sc.length===0,'TC-RV81n every clause of a slip\'s sentence, read as nobody\'s game, is what the board, the recorded lines and the recorded scores show ('+sc.length+' of '+slips.length+' slips have one that is not)',show(sc));}
  // e. not vacuous
  const mates=slips.filter(r=>r.eng&&((r.eng.raw.post&&r.eng.raw.post.mate>0)||(r.eng.raw.pre&&r.eng.raw.pre.mate>0&&!(r.eng.raw.post&&r.eng.raw.post.mate<0))));
  const said=mates.filter(r=>/\bmates?\b/.test(r.line+' '+r.more));const rung={};slips.forEach(r=>{rung[r.rung]=(rung[r.rung]||0)+1;});   // 'mates' too: 'Black mates at once: ...Rd1.' ends with the move (batch 18, B12)
  L.say(mates.length>0&&said.length===mates.length,'TC-R570e every slip whose engine facts hold a forced mate says mate ('+said.length+' of '+mates.length+')');
  L.say(thAll.length>0&&(rung.W5||0)>0&&(rung.W7||0)>0&&(rung.W1||0)>0&&(rung.W3||0)>0,'TC-R570e the engine rungs are met over his games (W1 '+(rung.W1||0)+', W3 '+(rung.W3||0)+', W5 '+(rung.W5||0)+', W7 '+(rung.W7||0)+'; '+thAll.length+' threat sentences)',rung);
  // f. the checker refuses a smaller sentence
  let tried=0,missed=[];
  if(typeof E.ladderEngineCheck==='function'){
    for(const r of slips){const a=r.eng?{fx:got(r,'sheet')}:null;if(!a||!a.fx)continue;const F=a.fx;const ctx={pos:r.pos,nextPos:r.post};
      const muts=[];
      if(F.after.mate&&F.after.mate.side===F.Ot)muts.push({w:'W8',t:'Nothing is lost at once.'},{w:'W1',t:'It allows mate in '+(F.after.mate.n+1)+': x.',engine:true});
      if(F.best.mate&&F.best.mate.side===F.M&&!(F.after.mate&&F.after.mate.side===F.M)&&!(F.after.mate&&F.after.mate.side===F.Ot))muts.push({w:'W2',t:'A rook on a1 can be won by a cheaper piece.'});
      if(E.fxThreatReal(F.threat)&&!(F.after.mate&&F.after.mate.side===F.Ot)){const rm=E.uciToMove(r.post,F.threat.rep),g3=E.makeMove(r.post,rm),g4={...g3,turn:F.Ot,ep:null};
        const other=E.getLegal(g4).map(m=>E.toSAN(g4,m,E.applyMove(g4.board,m)).replace(/[+#]$/,'')).find(s=>s!==String(F.threat.line.sans[0]).replace(/[+#]$/,''));
        if(other)muts.push({w:'W5',t:'They play x, threatening '+other+'.'});if(F.threat.mate)muts.push({w:'W5',t:'They play x, threatening '+String(F.threat.line.sans[0]).replace(/[+#]$/,'')+'.'});}
      if(!(F.lost>=1)&&!(F.after.mate))muts.push({w:'W7',t:'They win material: 1.x.'});
      for(const m of muts){tried++;let k=null;try{k=E.ladderEngineCheck({fx:F},ctx,m,F);}catch(e){k={ok:true,why:['threw']};}if(k.ok)missed.push({g:r.id,ply:r.mv,t:m.t});}}}
  L.say(tried>0&&missed.length===0,'TC-R570f the engine check refuses every smaller copy of a shown sentence ('+missed.length+' of '+tried+' accepted)',missed.slice(0,6));
  // g. the named plies
  const named=[['183973696270','17.Nd4',/threatening mate: 18\.\.\.Qxh1 with check, 19\.Kd2 Rxd4 with check, 20\.exd4 Bf4 mate\./],
               ['183973696270','18.Kd2',/It allows mate in three: \.\.\.Rxd4 with check, 19\.exd4 Bf4 with check, 20\.Kd1 Qxh1 mate\./]];
  for(const [g,mv,re] of named){const r=w.rows.find(x=>x.id===g&&x.mv===mv);
    if(!r){L.say(!!NG,'TC-R570g '+g+' '+mv+' is in the corpus walked'+(NG?' (not walked: CT_G318_GAMES)':''));continue;}
    L.say(re.test(r.line+' '+r.more),'TC-R570g '+g+' '+mv+' says what the engine shows: "'+(r.line+' || '+r.more).slice(0,220)+'"');}
  const missing=typeof E.factSheet==='function'?w.rows.filter(r=>r.eng&&!got(r,'sheet')).length:w.rows.length;
  L.say(missing===0,'TC-R570h every ply with engine facts gets a fact sheet ('+missing+' of '+w.rows.length+' do not)');
  // i. #555 B2 part 3: the move's own gist says 'wins' only when the engine's line lets it keep what it took
  const gw=by(/^gist-wins-not-won$/);const gwAll=w.rows.filter(r=>/\bIt (?:wins|takes) (?:the|a|your|their|White’s|Black’s) (?:pawn|knight|bishop|rook|queen)\b/.test(r.line));
  L.say(gwAll.length>0&&gw.length===0,'TC-R570i every "It wins the X" a move\'s own line says is won along the engine\'s line, a trade is said "takes" ('+gw.length+' of '+gwAll.length+' capture lines say wins for a trade)',show(gw));
  // RV58 (batch 18, B4): what a good move's own sentence says - a mate it forces or passed up, a double check, a passed pawn and its steps, an open file, a guard, the grade's opening word,
  // nothing said twice - judged by goodClaims, its own reading of the board beside the same engine facts
  {const met={},bad=[];let n=0;for(const r of w.rows){if(r.slip)continue;n++;addMet(met,r);for(const x of got(r,'claims'))bad.push({g:r.id,ply:r.mv,cause:x.k,read:x.q,line:r.line.slice(0,150)});}
   const need=['mate-next','mate-said','quicker-mate','quicker-said','passed-made','passed-steps','open-file','backs up','opening-word','great-second' /* RV74 */];
   if(!NG)L.say(need.every(k=>met[k]>0),'TC-RV58k DENOMINATOR his 40 games hold every one of these claims: '+Object.keys(met).sort().map(k=>k+' '+met[k]).join(', '),need.filter(k=>!met[k]));
   L.say(n>0&&bad.length===0,'TC-RV58k no good move\'s sentence says one of them falsely, and no mate within five moves, quicker mate in one or two or double check is left out ('+bad.length+' flagged over '+n+' good moves)',bad.slice(0,6));}
  // l. #555 B2 part 7: the mistakes drill - every card the review would make of his slips, its stored why and the verdict it shows
  {const D=T.drillRows(E,w);const DJ=D.map(r=>({r,c:got(r,'card'),j:got(r,'cardJudged')}));const bad=DJ.filter(x=>x.j.length);
    const sh=(xs)=>xs.slice(0,6).map(x=>({g:x.r.id,ply:x.r.mv,why:x.j,card:x.c.why,verdict:x.c.verdict}));
    const withFx=DJ.filter(x=>x.c.D).length;
    L.say(D.length>0&&withFx===D.length,'TC-R570l PRECONDITION every drill card of his slips carries the engine lines (drillFx): '+withFx+' of '+D.length);
    L.say(D.length>0&&bad.length===0,'TC-R570l every drill card says what the engine shows - a mate either way as mate, material won only where the best line wins it, a piece hung only where the line after the move takes it ('+bad.length+' of '+D.length+' cards do not)',sh(bad));
    const mates=DJ.filter(x=>x.r.eng.raw.post&&x.r.eng.raw.post.mate>0);const said=mates.filter(x=>/\ballows (?:mate in \w+|a forced mate)\b|\bmate you\b/.test(x.c.why+' '+x.c.verdict));   /* #555 B2 q3: past mate in five the card says 'allows a forced mate' (see TC-R555q3r) */
    L.say(mates.length>0&&said.length===mates.length,'TC-R570l not vacuous: every card whose move allows a forced mate says so ('+said.length+' of '+mates.length+')');
    const k=DJ.find(x=>x.r.id==='183973696270'&&x.r.mv==='18.Kd2');
    if(k)L.say(/Kd2 allows mate in three\./.test(k.c.why)&&/Kd2 allows mate in three\./.test(k.c.verdict),'TC-R570l his 18.Kd2 card (183973696270) says the mate: why "'+k.c.why+'", verdict "'+k.c.verdict+'"');
    else L.say(!!NG,'TC-R570l 183973696270 18.Kd2 is a drill card in the corpus walked'+(NG?' (not walked: CT_G318_GAMES)':''));
    /* TC-R555q3r [#555 B2, his pick A on q3, docs/run-answers build__1796689671409-q3-answer, Desk question 151, 7:54am EST Wed 9 Dec 2026]: in
       Game review's move line (the ladder's line and its more) and on the mistakes drill card a forced mate is said with its count up to mate in
       five and as 'a forced mate' past five. Over his 40 games: (1) no sentence says 'mate in N' with N over five; (2) every ladder rung that
       says a mate the move allows or a mate the mover let go, of more than five, says 'a forced mate'; (3) every drill card whose move allows a
       mate of more than five says 'allows a forced mate'. Each set's size is its own line first, so an empty set is red, not a pass. */
    const MW={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};const overN=(t)=>{const out=[];const re=/\bmate in (\w+)/g;let m;while((m=re.exec(String(t))))if((MW[m[1]]||parseInt(m[1],10)||0)>5)out.push(m[0]);return out;};
    const longSaid=[...slips.map(r=>({g:r.id,ply:r.mv,t:r.line+' || '+r.more})),...DJ.map(x=>({g:x.r.id,ply:x.r.mv,t:x.c.why+' || '+x.c.verdict}))].filter(x=>overN(x.t).length);
    L.say(longSaid.length===0,'TC-R555q3r no review line or drill card says a mate count over five ('+longSaid.length+' do)',longSaid.slice(0,6));
    const longL=slips.filter(r=>(r.rung==='W1'||r.rung==='W3')&&r.eng).map(r=>({r,F:got(r,'sheet')})).filter(x=>x.F&&((x.r.rung==='W1'&&x.F.after.mate&&x.F.after.mate.side===x.F.Ot&&x.F.after.mate.n>5)||(x.r.rung==='W3'&&x.F.best.mate&&x.F.best.mate.side===x.F.M&&x.F.best.mate.n>5)));
    const longLok=longL.filter(x=>/\ba forced mate\b/.test(x.r.line+' '+x.r.more));
    L.say(longL.length>0,'TC-R555q3r DENOMINATOR his games hold ladder rungs (W1 or W3) over a mate of more than five: '+longL.length);
    L.say(longL.length>0&&longLok.length===longL.length,'TC-R555q3r every such rung says "a forced mate", without the count ('+longLok.length+' of '+longL.length+')',longL.filter(x=>!longLok.includes(x)).slice(0,6).map(x=>({g:x.r.id,ply:x.r.mv,line:x.r.line})));
    const longD=DJ.filter(x=>x.r.eng.raw.post&&x.c.D&&x.c.D.am>5);const longDok=longD.filter(x=>/\ballows a forced mate\./.test(x.c.why)&&/\ballows a forced mate\./.test(x.c.verdict));
    L.say(longD.length>0,'TC-R555q3r DENOMINATOR his games hold drill cards whose move allows a mate of more than five: '+longD.length);
    L.say(longD.length>0&&longDok.length===longD.length,'TC-R555q3r every such card says "allows a forced mate" in its why and its verdict ('+longDok.length+' of '+longD.length+')',longD.filter(x=>!longDok.includes(x)).slice(0,6).map(x=>({g:x.r.id,ply:x.r.mv,why:x.c.why,verdict:x.c.verdict})));}
  // j. #555 B2 part 4: the line cards' ideas - a 'hits the X' row only where the engine line follows the hit up
  if(!NG)T.lineJudge=()=>w.lines();   // both threads' halves, judged above; the lines below ask for them as they always did
  if(!NG){const LJ=T.lineJudge(E);L.say(LJ.lines>2000&&LJ.hits>0&&LJ.bad.length===0,'TC-R570j every line-card idea "hits the X on sq" over the engine lines of his positions is followed up by that line ('+LJ.bad.length+' of '+LJ.hits+' hits in '+LJ.lines+' lines are not)',LJ.bad.slice(0,5));
    // k. #555 B2 part 6: the line cards' 'chases' and 'pins' ideas, the same engine-line rule
    L.say(LJ.chases>0&&LJ.badChase.length===0,'TC-R570k every line-card idea "chases the X off sq" is borne out by that line: the piece leaves sq before anything takes it there ('+LJ.badChase.length+' of '+LJ.chases+' chases are not)',LJ.badChase.slice(0,5));
    L.say(LJ.pins>0&&LJ.badPin.length===0,'TC-R570k every line-card idea "pins the X to the Y" is borne out by that line: the pinning side later takes the pinned piece or the one behind it ('+LJ.badPin.length+' of '+LJ.pins+' pins are not)',LJ.badPin.slice(0,5));}
});
