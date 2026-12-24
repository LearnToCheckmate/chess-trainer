'use strict';
// BR11: section 5 of the write-up (Great), printed from the same rows great.js reads, so the section's figures are the command's own output.
// usage: node great-md.js [app16-grades.json]
const fs=require('fs'),path=require('path');const F=__dirname,DATA=process.env.BR11_DATA||__dirname;
const G=JSON.parse(fs.readFileSync(process.argv[2]||path.join(F,'out','app16-grades.json'),'utf8'));
const LET={'!':'Brilliant',B:'Best',G:'Great',b:'Blunder',e:'Excellent',f:'Forced',g:'Good',i:'Inaccuracy',k:'Book',m:'Mistake',x:'Miss'};
const nm=r=>(Math.floor(r.i/2)+1)+(r.i%2?'...':'.')+r.san;const IDS=require('./ids.js')(DATA);const opp=r=>IDS.isHis(r.w)?r.b:r.w;const r1=x=>Math.round(x*10)/10;
const R=G.rows,ng=new Set(R.map(r=>r.gid)).size,part=G.skipped>0;
const cg=R.filter(r=>r.cc==='G'),og=R.filter(r=>r.label==='Great'),both=cg.filter(r=>r.label==='Great'),miss=cg.filter(r=>r.label!=='Great'),extra=og.filter(r=>r.cc!=='G');
const tally=(a,f)=>{const t={};for(const r of a){const k=f(r);t[k]=(t[k]||0)+1;}return Object.keys(t).sort((x,y)=>t[y]-t[x]).map(k=>t[k]+' '+k).join(', ');};
const zone=w=>w==null?'-':w<30?'lost':w<=70?'level':'winning';
const base=(r)=>r.label!=='Brilliant'&&r.label!=='Forced'&&r.wasBest&&r.gap!=null;
const cnt=(f)=>{const o=R.filter(f);return o.filter(r=>r.cc==='G').length+', '+o.filter(r=>r.cc!=='G').length;};
const mB=miss.filter(r=>r.label==='Brilliant'),mNot=miss.filter(r=>r.label!=='Brilliant'&&!r.wasBest),mRe=miss.filter(r=>r.label!=='Brilliant'&&r.wasBest&&r.recap&&r.gap>=10&&r.wpBest>=30),mGap=miss.filter(r=>r.label!=='Brilliant'&&r.wasBest&&r.gap!=null&&r.gap<10),mFloor=miss.filter(r=>r.label!=='Brilliant'&&r.wasBest&&r.gap>=10&&!r.recap&&r.wpBest<30);
const mOther=miss.length-mB.length-mNot.length-mRe.length-mGap.length-mFloor.length;
const P=[];const p=s=>P.push(s);
p('**The app\'s rule today** (chess.jsx `sfGradePly`). A move is Great when it is the engine\'s first choice, the engine\'s second-best move is 10 or more points of winning chances worse, it is not a plain recapture (taking back on the square where the opponent has just captured), and the mover has 30% or more with it. Brilliant and the only legal move are decided first, and a move that allows a forced mate is never Great.');
p('');
p('**Against chess.com, at Quick on the app\'s own numbers (APP-42'+(part?'; '+ng+' of the 42 games searched so far, so these counts are part of the whole':'')+').** chess.com has '+cg.length+' Greats'+(part?' in these games':'')+'; the app calls '+og.length+' moves Great. **Matched '+both.length+', missed '+miss.length+', extras '+extra.length+'.**');
p('');
p('- The '+miss.length+' missed: in '+mGap.length+' the move is the engine\'s first choice but the second-best move is within 10 points'+(mGap.length?' (gaps '+r1(Math.min(...mGap.map(r=>r.gap)))+' to '+r1(Math.max(...mGap.map(r=>r.gap)))+')':'')+'; '+mRe.length+' plain recaptures that pass every other test; '+mNot.length+' not the engine\'s first choice on our numbers; '+mB.length+' that we call Brilliant'+(mB.length?' ('+mB.map(r=>nm(r)+' v '+opp(r)).join(', ')+')':'')+(mFloor.length?'; '+mFloor.length+' that leave the mover under 30%':'')+(mOther>0?'; '+mOther+' other':'')+'.');
p('- The '+extra.length+' extras: chess.com grades '+(extra.every(r=>r.cc==='B')?'every one of them Best':'them '+tally(extra,r=>LET[r.cc]))+'.');
p('- '+cg.filter(r=>r.wasBest).length+' of chess.com\'s '+cg.length+' Greats are the engine\'s first choice on our numbers.');
p('');
p('| Great rule (APP-42, Quick) | matched of '+cg.length+', extras |');p('|---|---|');
const rows=[['today',r=>r.label==='Great'],['second-best 5+ worse',r=>base(r)&&r.gap>=5&&!r.recap&&r.wpBest>=30],['second-best 8+ worse',r=>base(r)&&r.gap>=8&&!r.recap&&r.wpBest>=30],['second-best 15+ worse',r=>base(r)&&r.gap>=15&&!r.recap&&r.wpBest>=30],['second-best 20+ worse',r=>base(r)&&r.gap>=20&&!r.recap&&r.wpBest>=30],
 ['today, with plain recaptures let back in',r=>base(r)&&r.gap>=10&&r.wpBest>=30],['today, recaptures let back in when the second-best is 25+ worse',r=>r.label==='Great'||(base(r)&&r.recap&&r.gap>=25&&r.wpBest>=30)],
 ['today, only when the result changes (lost, level, winning)',r=>base(r)&&r.gap>=10&&!r.recap&&r.wpBest>=30&&zone(r.wpSecond)!==zone(r.wpBest)],['today, less moves that give mate',r=>r.label==='Great'&&!r.mate],['today, less moves made with 3 or fewer legal moves',r=>r.label==='Great'&&!(r.nLegal<=3)],['today, less king moves',r=>r.label==='Great'&&!r.king],['today, less mates, moves made with 3 or fewer legal moves, and king captures',r=>r.label==='Great'&&!r.mate&&!(r.nLegal<=3)&&!(r.king&&r.isCap)]];
for(const [n,f] of rows)p('| '+n+' | '+cnt(f)+' |');
p('');
const zm=both.filter(r=>zone(r.wpSecond)===zone(r.wpBest)).length;
p('**What chess.com\'s wording implies that our rule lacks or adds.**');
p('');
p('- "Critical to the outcome": our rule does not ask that the result changes, only that the second-best move is 10 points worse. chess.com does not ask it either: '+zm+' of the '+both.length+' matched Greats stay in the same third (lost, level or winning) with either move, and asking for a change loses matches (table).');
{const c=(f)=>{const o=R.filter(f);return [o.filter(r=>r.cc==='G').length,o.filter(r=>r.cc!=='G').length];};const t=c(r=>r.label==='Great'),a=c(r=>base(r)&&r.gap>=8&&!r.recap&&r.wpBest>=30),b=c(r=>base(r)&&r.gap>=15&&!r.recap&&r.wpBest>=30);const d=(x,y)=>(x-y>=0?'+':'')+(x-y);
 p('- "The only good move": ours reads it as the engine\'s first choice with a 10-point gap. Moving the line does not help: at 8 points it is '+d(a[0],t[0])+' matched and '+d(a[1],t[1])+' extras, at 15 it is '+d(b[0],t[0])+' matched and '+d(b[1],t[1])+' extras.');}
{const c=(f)=>{const o=R.filter(f);return [o.filter(r=>r.cc==='G').length,o.filter(r=>r.cc!=='G').length];};const t=c(r=>r.label==='Great'),a=c(r=>base(r)&&r.gap>=10&&r.wpBest>=30);
 p('- Our rule adds one thing the wording does not say: no plain recaptures. chess.com does give Great to recaptures ('+mRe.length+' of the missed), but letting them all back in gains '+(a[0]-t[0])+' matched for '+(a[1]-t[1])+' more extras.');}
{const c=(f)=>{const o=R.filter(f);return [o.filter(r=>r.cc==='G').length,o.filter(r=>r.cc!=='G').length];};const t=c(r=>r.label==='Great'),a=c(r=>r.label==='Great'&&!r.mate&&!(r.nLegal<=3)&&!(r.king&&r.isCap));
 p('- Our rule lacks any sense of an obvious move. '+extra.filter(r=>r.king).length+' of the '+extra.length+' extras are king moves, '+extra.filter(r=>r.nLegal<=3).length+' were made with three or fewer legal moves and '+extra.filter(r=>r.mate).length+' give mate; chess.com grades all of them Best. Leaving out mates, moves made with three or fewer legal moves and king captures takes the extras from '+t[1]+' to '+a[1]+' and the matched from '+t[0]+' to '+a[0]+'. That is fitted on these games, so it is noted here and not proposed.');}
console.log(P.join('\n'));
