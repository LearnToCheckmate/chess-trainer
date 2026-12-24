'use strict';
// BR11: THE BRILLIANT VERDICTS AT QUICK ON THE APP'S OWN NUMBERS OVER THE 42 SAVED-REVIEW GAMES, UNDER TODAY'S RULE A - the shipped grader
// (grade-app.js: chess.jsx sfGradePly, unpatched) over this seat's app-cadence search (search-app.js). Every chess.com Brilliant lost is named
// with what it gives up; every extra is named with chess.com's own grade and what it gives up; and every move seat B4 also searched on the
// app's cadence (scratchpad f-b4c/cap.json, its 51 moves) is set against B4's numbers.
// usage: node early.js [app16-grades.json]
const fs=require('fs'),path=require('path');const F=__dirname,DATA=process.env.BR11_DATA||__dirname;
const G=JSON.parse(fs.readFileSync(process.argv[2]||path.join(F,'out','app16-grades.json'),'utf8'));
const CAP=JSON.parse(fs.readFileSync(process.env.BR11_CAP||require('path').join(F,'cache','b4-cap.json'),'utf8'));
const IDS=require('./ids.js')(DATA);const capAt=(D,gid,p)=>{for(const k of Object.keys(CAP[D]||{})){const [g,g0,hi]=k.split('|');if(IDS.idOf(g)===gid&&+g0===Math.floor(p/4)*4&&p<=+hi&&CAP[D][k][p])return CAP[D][k][p];}return null;};
const LET={'!':'Brilliant',B:'Best',G:'Great',b:'Blunder',e:'Excellent',f:'Forced',g:'Good',i:'Inaccuracy',k:'Book',m:'Mistake',x:'Miss'};
const nm=r=>(Math.floor(r.i/2)+1)+(r.i%2?'...':'.')+r.san;const opp=r=>/^kunal2023$/i.test(r.w)?r.b:r.w;const r2=x=>Math.round(x*100)/100;
const ev=(cp)=>Math.abs(cp)>=90000?(cp>0?'mate':'-mate'):((cp>=0?'+':'')+r2(cp/100));
const R=G.rows;const games=new Set(R.map(r=>r.gid));
// B4's verdict for the same move on its own cadence numbers, read from its table file (Quick column of 'APP cadence')
const B4T={};try{for(const l of fs.readFileSync(process.env.BR11_B4TXT||require('path').join(F,'cache','b4-cadence-table.txt'),'utf8').split('\n')){const m=/^(?:DIFF)?\s+(\d+):(\d+) (\S+) \| (.) \| ([Yn-]) ([Yn-]) ([Yn-]) \| ([Yn-]) /.exec(l);if(m)B4T[IDS.idOf(m[1])+':'+m[2]]={q:m[5],h:m[8]};}}catch(e){}
const b4=(r)=>{const a=capAt('16',r.gid,r.i),b=capAt('16',r.gid,r.i+1);if(!a)return null;const t=B4T[r.gid+':'+r.i];
  const dB=a.w1-r.before,dA=b?b.w1-r.after:null,same=a.w1===r.before&&(!b||b.w1===r.after)&&a.b===r.best&&a.w2===r.w2;
  const firstSame=!same&&r.refixed&&a.w1===(r.firstBefore!=null?r.firstBefore:r.before)&&(!b||b.w1===(r.firstAfter!=null?r.firstAfter:r.after));
  return {same,firstSame,txt:(same?'B4 has the same numbers':firstSame?'B4 has the same first-pass numbers; here the position was then searched again from a cleared table, as the app does where a mate begins (B4\'s tool does not): before '+a.w1+' -> '+r.before+', after '+(b?b.w1:'-')+' -> '+r.after:'B4 DIFFERS: before '+a.w1+' vs '+r.before+', after '+(b?b.w1:'-')+' vs '+r.after+', best '+a.b+' vs '+r.best+', second '+a.w2+' vs '+r.w2)+(t?'; B4 verdict '+t.q+(t.q===(r.label==='Brilliant'?'Y':'n')?' (agrees)':' (VERDICT DIFFERS)'):'')};};
const ccB=R.filter(r=>r.cc==='!'),ours=R.filter(r=>r.label==='Brilliant');const kept=ccB.filter(r=>r.label==='Brilliant'),lost=ccB.filter(r=>r.label!=='Brilliant'),extra=ours.filter(r=>r.cc!=='!');
console.log('# BR11 early.js | Brilliant at Quick under today\'s rule A, on the APP\'S OWN NUMBERS (Hash 64, table cleared every 4 positions, mate-boundary re-search) | chess.jsx '+G.chessJsxMd5+' | '+games.size+' of the 42 saved-review games searched whole ('+R.length+' moves), '+G.skipped+' not yet');
console.log('HEADLINE: chess.com Brilliants kept '+kept.length+' of '+ccB.length+' | extras (ours Brilliant, chess.com otherwise) '+extra.length);
const show=(r)=>'  '+nm(r)+' vs '+opp(r)+' ('+r.gid+':'+r.i+') | chess.com '+LET[r.cc]+' | ours '+r.label+' | gives up '+r2(r.wd)+'% ('+(r.wasBest?'the engine\'s first choice':'engine prefers '+r.best)+'), mover '+ev((r.i%2?-1:1)*r.before)+' > '+ev((r.i%2?-1:1)*r.after)+(r.gate?' | sacrifice test '+(r.gate.isSac?'yes':'no')+', cap '+r.gate.loss+'/'+r.gate.cap:'')+(()=>{const x=b4(r);return x?' | '+x.txt:' | not among B4\'s 51';})();
console.log('\n## chess.com Brilliants LOST on the app\'s numbers: '+lost.length);for(const r of lost)console.log(show(r));
console.log('\n## EXTRAS: '+extra.length);for(const r of extra)console.log(show(r));
console.log('\n## chess.com Brilliants kept: '+kept.length);for(const r of kept)console.log(show(r));
// every B4 move in these games: do the two cadence searches agree?
let n=0,same=0,vd=0,fs2=0;const difs=[];for(const k of fs.readFileSync(process.env.BR11_B4LIST||require('path').join(F,'cache','b4-cands.txt'),'utf8').split(/\s+/).filter(Boolean)){const [no,i]=k.split(':'),gid=IDS.idOf(no);const r=R.find(x=>x.gid===gid&&x.i===+i);if(!r)continue;const x=b4(r);if(!x)continue;n++;if(x.same)same++;else{if(x.firstSame)fs2++;difs.push(nm(r)+' vs '+opp(r)+': '+x.txt);}if(/VERDICT DIFFERS/.test(x.txt))vd++;}
console.log('\n## THE TWO CADENCE SEARCHES: '+n+' of B4\'s moves fall in the games searched here; identical numbers (before, after, best move, second line) on '+same+'; identical first pass and then re-searched here as the app does on '+fs2+'; otherwise different on '+(n-same-fs2)+'; verdict differs on '+vd);for(const d of difs)console.log('  '+d);
// THE SAME TWO COUNTS UNDER OTHER LINES AT QUICK, on the same numbers: the candidate records (h.js with BR11_SRC=app16) read as rules.
// D is the 8.21 line; P is the rule picked on Desk 250 (at Quick it is rule A with the 220-centipawn cap waived at +5); D with that waiver too.
try{const L=require('./lib11');const S=L.loadSet('APP');const k=x=>x.gid+':'+x.i;
  const viaGrader=new Set(ours.map(r=>r.gid+':'+r.i)),viaRule=new Set(L.fires(S,L.RULES.A,'16').filter(L.saved).map(k));
  const onlyG=[...viaGrader].filter(x=>!viaRule.has(x)),onlyR=[...viaRule].filter(x=>!viaGrader.has(x));
  console.log('\n## THE SAME COUNTS UNDER OTHER LINES AT QUICK (same numbers; candidate records out/recs-app16.json '+S.R.caches['16'].md5+')');
  console.log('cross-check: rule A read from the candidate records fires on '+viaRule.size+' moves, the shipped grader over every move labels '+viaGrader.size+' Brilliant; in one and not the other: '+(onlyG.length+onlyR.length)+(onlyG.length?' (grader only: '+onlyG.join(', ')+')':'')+(onlyR.length?' (records only: '+onlyR.join(', ')+')':''));
  const one=(name,rule)=>{const c=L.cell(S,rule,'16');const all33=S.R.K['16'].filter(x=>L.cc(x)==='!');const lostD=all33.filter(x=>!rule(x,S.Q16[k(x)]));
    console.log('\n'+name+': chess.com Brilliants kept '+c.hit.length+' of '+all33.length+' | extras '+c.ex.length);
    for(const x of lostD)console.log('  LOST '+L.nm(x)+' v '+L.opp(x)+(x.miss?' (no numbers)':' | gives up '+L.r2(x.lossWin)+'%, '+x.loss+' cp against a cap of '+x.cap+', mover '+L.sg(x.evB)+' > '+L.sg(x.evA)+', sacrifice test '+(x.isSac3?'yes':'no')));
    for(const x of c.ex)console.log('  EXTRA '+L.nm(x)+' v '+L.opp(x)+' ('+k(x)+') | chess.com '+L.LET[L.cc(x)]+' | gives up '+L.r2(x.lossWin)+'%'+(x.wasBest?' (first choice)':'')+', mover '+L.sg(x.evB)+' > '+L.sg(x.evA));};
  one('RULE A (3.68 line), from the records',L.RULES.A);one('RULE D (the 8.21 line)',L.RULES.D);one('P, THE RULE PICKED ON DESK 250 (at Quick: rule A, cap waived when the mover is still +5)',L.PICKED());one('D WITH THE SAME WAIVER',L.mk({line:L.LINE_D,cap:L.capK15}));
}catch(e){console.log('\n## OTHER LINES AT QUICK: not computed ('+e.message+')');}
