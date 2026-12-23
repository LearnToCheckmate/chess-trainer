'use strict';
// RV52 hamppe.js - THE AUDIT'S GAME (finding A8-04), REVIEWED BY THE APP'S OWN SEARCH AT A LEVEL. Hamppe v Meitner, Vienna 1872, drawn by endless checks:
// 14...b6+ is the only move that holds and a Quick review called it an Inaccuracy. The search is the server review's (functions/review-run.js on
// functions/sfnode.js, gate 356 holds it equal to the app's), so the numbers are the ones a review stores. Run in parts (parts.js): run again until HAMPPE-DONE.
// usage: node hamppe.js <level 0 Quick, 1 Deep, 2 Deeper, 3 Deepest>     env RV_MAXSEC (stop starting searches after this many seconds), RV_OUT (folder, out/)
//        -> prints the game from move 12, writes hamppe-<level>.json
const fs=require('fs'),path=require('path');const T=path.resolve(__dirname,'../../..'),C=require(path.join(T,'functions/review-core.gen.js')),{parts}=require('./parts.js');
const PGN='[White "Hamppe"]\n[Black "Meitner"]\n[Result "1/2-1/2"]\n\n1. e4 e5 2. Nc3 Bc5 3. Na4 Bxf2+ 4. Kxf2 Qh4+ 5. Ke3 Qf4+ 6. Kd3 d5 7. Kc3 Qxe4 8. Kb3 Na6 9. a3 Qxa4+ 10. Kxa4 Nc5+ 11. Kb4 a5+ 12. Kxc5 Ne7 13. Bb5+ Kd8 14. Bc6 b6+ 15. Kb5 Nxc6 16. Kxc6 Bb7+ 17. Kb5 Ba6+ 18. Kc6 Bb7+ 1/2-1/2';
const LV=+process.argv[2]||0,O=process.env.RV_OUT||path.join(__dirname,'out');const pn=(v)=>v==null?'-':Math.abs(v)>=90000?(v>0?'+M':'-M')+Math.round((100000-Math.abs(v))/100):(v>=0?'+':'')+(v/100).toFixed(2);const sum=(a)=>a.reduce((s,x)=>s+x,0);
(async()=>{const r=await parts(T,PGN,LV,path.join(O,'hamppe-'+LV+'.part.jsonl'),+(process.env.RV_MAXSEC||0)||1e9);if(r.stopped){console.log('HAMPPE-PART '+LV+': '+r.groups+' groups and '+r.later+' later searches kept, run again');process.exit(3);}
  const res=C.loadSANs(C.parsePGN(PGN)),e=r.out.entry;console.log('# RV52 hamppe.js | '+C.REV_DEPTHS[LV].name+' (depth '+(16+C.REV_DEPTHS[LV].dx)+') | '+res.plies.length+' moves, '+Math.round(sum(r.first)/1000)+' s of searching and '+Math.round(sum(Object.values(r.later))/1000)+' s after it, one engine');
  for(let i=22;i<=res.plies.length;i++){const p=res.positions[i],pl=res.plies[i],m=e.bU[i]&&C.uciToMove(p,e.bU[i]);
    console.log('  '+(pl?(Math.floor(i/2)+1)+(i%2?'...':'.')+pl.san:'the end')+' | before it '+pn(e.evW[i])+' (second line '+pn(e.ev2W[i])+', best '+(m?C.toSAN(p,m,C.applyMove(p.board,m)):'-')+', '+C.getLegal(p).length+' legal) | '+(pl?r.out.grades[i]:'')+' | '+(Array.isArray(e.pvU[i])?e.pvU[i].slice(0,8).join(' '):''));}
  if(e.ag)console.log('  the second look: '+(Object.keys(e.ag.p).map(k=>'position '+k+' '+pn(e.evW[k])+' to '+pn(e.ag.p[k][0])).join(', ')||'nothing asked')+' | graded on the deeper pair: '+(e.ag.i.map(i=>(Math.floor(i/2)+1)+(i%2?'...':'.')+res.plies[i].san).join(', ')||'none'));
  fs.writeFileSync(path.join(O,'hamppe-'+LV+'.json'),JSON.stringify({level:LV,key:r.out.key,grades:r.out.grades,entry:e}));console.log('HAMPPE-DONE '+LV);process.exit(0);})().catch(e=>{console.log('HAMPPE-FAILED '+(e&&e.stack||e));process.exit(1);});
