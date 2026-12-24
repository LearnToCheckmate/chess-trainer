'use strict';
// BR11: GREAT - the app's rule against chess.com's 104 Greats in the 42 saved reviews.
// Quick: every move graded by the shipped grader on the app's own cadence numbers (grade-app.js over search-app.js's search).
// Deeper: only where a cache holds the position - the measuring harness's depth 18/20/22 numbers (one position at a time, Hash 16), which
// exist for the positions before and after each Brilliant candidate; the Great test is asked there on the harness's numbers at all four depths.
// usage: node great.js [app16-grades.json] [names]
const fs=require('fs'),path=require('path');const F=__dirname,DATA=process.env.BR11_DATA||__dirname;
const W=process.env.BR11_W||(require('fs').existsSync(require('path').resolve(__dirname,'../../../../chess.jsx'))?require('path').resolve(__dirname,'../../../..'):'/home/user/chess-trainer/.claude/worktrees/agent-ac373157ede06c4a5');
const G=JSON.parse(fs.readFileSync(process.argv[2]&&process.argv[2]!=='names'?process.argv[2]:path.join(F,'out','app16-grades.json'),'utf8'));const NAMES=process.argv.indexOf('names')>=0;
const LET={'!':'Brilliant',B:'Best',G:'Great',b:'Blunder',e:'Excellent',f:'Forced',g:'Good',i:'Inaccuracy',k:'Book',m:'Mistake',x:'Miss'};
const nm=r=>(Math.floor(r.i/2)+1)+(r.i%2?'...':'.')+r.san;const IDS=require('./ids.js')(DATA);const opp=r=>IDS.isHis(r.w)?r.b:r.w;const r1=x=>x==null?'-':Math.round(x*10)/10;
const R=G.rows;const ngames=new Set(R.map(r=>r.gid)).size;
console.log('# BR11 great.js | Quick, the APP\'S OWN NUMBERS (Hash 64, table cleared every 4 positions) | shipped grader chess.jsx '+G.chessJsxMd5+' | '+ngames+' of the 42 saved-review games ('+R.length+' moves)'+(G.skipped?' - '+G.skipped+' GAMES NOT YET SEARCHED, counts are partial':''));
const cg=R.filter(r=>r.cc==='G'),og=R.filter(r=>r.label==='Great');const both=cg.filter(r=>r.label==='Great'),miss=cg.filter(r=>r.label!=='Great'),extra=og.filter(r=>r.cc!=='G');
console.log('HEADLINE: chess.com Greats '+cg.length+' | the app calls Great '+og.length+' | matched '+both.length+' | missed '+miss.length+' | extras (ours Great, chess.com otherwise) '+extra.length);
const tally=(a,f)=>{const t={};for(const r of a){const k=f(r);t[k]=(t[k]||0)+1;}return Object.keys(t).sort((x,y)=>t[y]-t[x]).map(k=>k+' '+t[k]).join(', ');};
// why a chess.com Great is not ours
const why=(r)=>r.label==='Brilliant'?'we call it Brilliant':r.label==='Forced'?'the only legal move (Forced)':!r.wasBest?'not the engine\'s first choice here (ours: '+r.label+')':r.gap==null?'no second line':r.wpBest<30?'the mover is under 30% even with it':r.recap?'a plain recapture':r.gap<10?'the second-best move is within 10 points':'other ('+r.label+')';
console.log('\n## THE '+miss.length+' MISSED (chess.com Great, ours otherwise): '+tally(miss,why));
console.log('   their second-line gap where the move was the engine\'s first choice: '+miss.filter(r=>r.wasBest&&r.gap!=null).map(r=>r1(r.gap)).sort((a,b)=>a-b).join(' '));
console.log('\n## THE '+extra.length+' EXTRAS (ours Great): chess.com grades them '+tally(extra,r=>LET[r.cc]));
const kinds=(a)=>'a king move '+a.filter(r=>r.king).length+', a reply to check '+a.filter(r=>r.inChk).length+', made with 3 or fewer legal moves '+a.filter(r=>r.nLegal<=3).length+', gives mate '+a.filter(r=>r.mate).length+', a capture '+a.filter(r=>r.isCap).length+' (winning material outright on its square '+a.filter(r=>r.isCap&&r.capGain>0).length+'), a promotion '+a.filter(r=>r.promo).length;
console.log('   of the '+extra.length+' extras: '+kinds(extra));
console.log('   of the '+both.length+' matched: '+kinds(both));
console.log('   of the '+miss.length+' missed: '+kinds(miss));
// what kind of "only good move" each is: where the best and the second-best leave the mover (win chances): lost < 30, level 30-70, winning > 70
const zone=w=>w==null?'-':w<30?'lost':w<=70?'level':'winning';const kind=r=>zone(r.wpSecond)+' -> '+zone(r.wpBest);
console.log('\n## WHAT THE MOVE CHANGED (second-best -> best, by the mover\'s winning chances: lost under 30, level 30 to 70, winning over 70)');
console.log('   matched: '+tally(both,kind));console.log('   extras:  '+tally(extra,kind));console.log('   missed (where the engine agreed it was best): '+tally(miss.filter(r=>r.wasBest&&r.gap!=null),kind));
// candidate Great rules, all on the same numbers
const base=(r)=>r.label!=='Brilliant'&&r.label!=='Forced'&&r.wasBest&&r.gap!=null&&r.sel!==undefined;
const mateAllowed=(r)=>false;   // the shipped rule also refuses a move that allows mate against its mover; the shipped label is used for that below
const rules=[
 ['today: first choice, second line 10+ points worse, not a plain recapture, mover 30%+ with it',r=>r.label==='Great'],
 ['gap 5+',r=>base(r)&&r.gap>=5&&!r.recap&&r.wpBest>=30],
 ['gap 8+',r=>base(r)&&r.gap>=8&&!r.recap&&r.wpBest>=30],
 ['gap 12+',r=>base(r)&&r.gap>=12&&!r.recap&&r.wpBest>=30],
 ['gap 15+',r=>base(r)&&r.gap>=15&&!r.recap&&r.wpBest>=30],
 ['gap 20+',r=>base(r)&&r.gap>=20&&!r.recap&&r.wpBest>=30],
 ['gap 30+',r=>base(r)&&r.gap>=30&&!r.recap&&r.wpBest>=30],
 ['gap 10+, and not taking the piece that just moved there (any recapture)',r=>base(r)&&r.gap>=10&&!r.retake&&r.wpBest>=30],
 ['gap 10+, no capture at all',r=>base(r)&&r.gap>=10&&!r.isCap&&r.wpBest>=30],
 ['gap 10+, with the recapture allowed back in',r=>base(r)&&r.gap>=10&&r.wpBest>=30],
 ['gap 10+, no floor on the mover\'s chances',r=>base(r)&&r.gap>=10&&!r.recap],
 ['gap 10+, mover 50%+ with it',r=>base(r)&&r.gap>=10&&!r.recap&&r.wpBest>=50],
 ['the outcome changes: second-best and best in different zones (lost / level / winning)',r=>base(r)&&!r.recap&&zone(r.wpSecond)!==zone(r.wpBest)],
 ['gap 10+ and the outcome changes',r=>base(r)&&r.gap>=10&&!r.recap&&zone(r.wpSecond)!==zone(r.wpBest)],
 ['today, less a move that gives mate',r=>r.label==='Great'&&!r.mate],
 ['today, less a move made with 3 or fewer legal moves',r=>r.label==='Great'&&!(r.nLegal<=3)],
 ['today, less a reply to check',r=>r.label==='Great'&&!r.inChk],
 ['today, less a king move',r=>r.label==='Great'&&!r.king],
 ['today, less a capture that wins material outright on its square',r=>r.label==='Great'&&!(r.isCap&&r.capGain>0)],
 ['today, less mate, 3 or fewer legal moves, and king captures',r=>r.label==='Great'&&!r.mate&&!(r.nLegal<=3)&&!(r.king&&r.isCap)],
 ['today, with a plain recapture let back in when the second-best is 25+ worse',r=>r.label==='Great'||(base(r)&&r.recap&&r.gap>=25&&r.wpBest>=30)],
 ['gap 8+, less mate, 3 or fewer legal moves, and king captures',r=>base(r)&&r.gap>=8&&!r.recap&&r.wpBest>=30&&!r.mate&&!(r.nLegal<=3)&&!(r.king&&r.isCap)],
 ['any move within 3 points of the best whose alternative is 10+ worse (not only the first choice)',r=>r.label!=='Brilliant'&&r.label!=='Forced'&&r.gap!=null&&(r.wasBest?r.gap>=10:(r.wd<3&&(r.wpBest-r.wd)-r.wpSecond>=10))&&!r.recap&&r.wpBest>=30],
];
console.log('\n## CANDIDATE GREAT RULES on these numbers: matched of '+cg.length+' | extras');
for(const [n,f] of rules){const o=R.filter(f);console.log('   '+o.filter(r=>r.cc==='G').length+' | '+o.filter(r=>r.cc!=='G').length+' | '+n);}
if(NAMES){console.log('\n## MISSED, one line each');for(const r of miss)console.log('   '+nm(r)+' vs '+opp(r)+' ('+r.gid+':'+r.i+') | ours '+r.label+' | '+why(r)+' | best '+r1(r.wpBest)+'%, second '+r1(r.wpSecond)+'%, gap '+r1(r.gap)+(r.wasBest?'':' | gave up '+r1(r.wd)+', engine prefers '+r.best));
  console.log('\n## EXTRAS, one line each');for(const r of extra)console.log('   '+nm(r)+' vs '+opp(r)+' ('+r.gid+':'+r.i+') | chess.com '+LET[r.cc]+' | best '+r1(r.wpBest)+'%, second '+r1(r.wpSecond)+'%, gap '+r1(r.gap)+(r.isCap?' | capture':'')+(r.retake?' | retake':'')+(r.chk?' | check':'')+' | legal moves '+r.nLegal);}
// deeper levels, where the harness caches reach
try{const _w=process.stderr.write.bind(process.stderr);process.stderr.write=()=>true;const E=require(W+'/gates/engine-extract');process.stderr.write=_w;
  const CD=process.env.BR11_CACHE||path.join(F,'cache');const C={'16':JSON.parse(fs.readFileSync(W+'/claude/agents/brilliant/555-step7-engine.json','utf8')).fens};for(const D of ['18','20','22'])C[D]=JSON.parse(fs.readFileSync(CD+'/eng'+D+'.json','utf8')).fens;
  const uci=(san,fen)=>null;
  const great=(r,c)=>{if(!c||c.w2==null)return null;const sg=r.i%2?-1:1;const bm=sg*c.w1,s2=sg*c.w2;const wb=c.b===r.playedUci;return !!(wb&&E.winPct(bm)-E.winPct(s2)>=10&&!r.recap&&E.winPct(bm)>=30);};
  // the played move as uci, from the fen and the san
  for(const r of R){if(r.playedUci)continue;const g=E.fromFEN(r.fen);for(const m of E.getLegal(g)){if(E.cleanSAN(E.toSAN(g,m,E.applyMove(g.board,m)))===E.cleanSAN(r.san)){r.playedUci=E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo?String(m.promo).toLowerCase():'');break;}}}
  const key=r=>r.fen;const sets=[['chess.com Greats',cg],['our Greats at Quick',og]];
  console.log('\n## DEEPER LEVELS, WHERE THE CACHES REACH (HARNESS numbers: one position at a time, Hash 16). The Great test itself (first choice, second line 10+ worse, not a plain recapture, 30%+) asked at each depth of the positions a cache holds; Brilliant, Forced and the mate rule are not re-asked here.');
  for(const [n,S] of sets){const have=S.filter(r=>C['18'][key(r)]&&C['20'][key(r)]&&C['22'][key(r)]&&C['16'][key(r)]);console.log('   '+n+': '+S.length+', of which '+have.length+' have numbers at all four depths ('+(S.length-have.length)+' have none deeper)');
    if(!have.length)continue;const cells=['16','18','20','22'].map(D=>have.filter(r=>great(r,C[D][key(r)])).length);console.log('      pass the Great test at Quick/Deep/Deeper/Deepest: '+cells.join(' / ')+' of '+have.length);
    const flip=have.filter(r=>new Set(['16','18','20','22'].map(D=>great(r,C[D][key(r)]))).size>1);console.log('      verdict changes with depth on '+flip.length+(flip.length?': '+flip.map(r=>nm(r)+' ('+opp(r)+') '+['16','18','20','22'].map(D=>great(r,C[D][key(r)])?'Y':'n').join('')).join('; '):''));}
}catch(e){console.log('\n## DEEPER LEVELS: not computed ('+e.message+')');}
