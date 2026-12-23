'use strict';
// RV52 hamppe.js - THE AUDIT'S GAME (finding A8-04), REVIEWED BY THE APP'S OWN SEARCH AT A LEVEL. Hamppe v Meitner, Vienna 1872, drawn by endless checks:
// 14...b6+ is the only move that holds and a Quick review calls it an Inaccuracy. The search is the server review's (functions/review-run.js on
// functions/sfnode.js, gate 356 holds it equal to the app's), so the numbers are the ones a review stores.
// usage: node hamppe.js <level 0 Quick, 1 Deep, 2 Deeper, 3 Deepest>     -> prints the game from move 12, writes out/hamppe-<level>.json
const fs=require('fs'),path=require('path');const W=process.env.RV_TREE||path.resolve(__dirname,'../../..');   // RV_TREE: another tree's functions/
const RUN=require(path.join(W,'functions/review-run.js')),C=require(path.join(W,'functions/review-core.gen.js'));const {openEngine}=require(path.join(W,'functions/sfnode.js'));
const PGN='[White "Hamppe"]\n[Black "Meitner"]\n[Result "1/2-1/2"]\n\n1. e4 e5 2. Nc3 Bc5 3. Na4 Bxf2+ 4. Kxf2 Qh4+ 5. Ke3 Qf4+ 6. Kd3 d5 7. Kc3 Qxe4 8. Kb3 Na6 9. a3 Qxa4+ 10. Kxa4 Nc5+ 11. Kb4 a5+ 12. Kxc5 Ne7 13. Bb5+ Kd8 14. Bc6 b6+ 15. Kb5 Nxc6 16. Kxc6 Bb7+ 17. Kb5 Ba6+ 18. Kc6 Bb7+ 1/2-1/2';
const LV=+process.argv[2]||0;const pn=(v)=>v==null?'-':Math.abs(v)>=90000?(v>0?'+M':'-M')+Math.round((100000-Math.abs(v))/100):(v>=0?'+':'')+(v/100).toFixed(2);
(async()=>{const eng=await openEngine();const t0=Date.now();const out=await RUN.runReview(eng,PGN,LV);eng.quit();const ms=Date.now()-t0;const res=C.loadSANs(C.parsePGN(PGN));const e=out.entry;
  console.log('# RV52 hamppe.js | level '+C.REV_DEPTHS[LV].name+' (depth '+(16+C.REV_DEPTHS[LV].dx)+') | '+res.plies.length+' moves in '+Math.round(ms/1000)+' s, one engine');
  for(let i=22;i<=res.plies.length;i++){const p=res.positions[i],L=C.getLegal(p),pl=res.plies[i];const best=e.bU[i]?C.toSAN(p,C.uciToMove(p,e.bU[i]),C.applyMove(p.board,C.uciToMove(p,e.bU[i]))):'-';
    console.log('  '+(pl?(Math.floor(i/2)+1)+(i%2?'...':'.')+pl.san:'the end')+' | before it '+pn(e.evW[i])+' (second line '+pn(e.ev2W[i])+', best '+best+', '+L.length+' legal) | '+(pl?out.grades[i]:'')+' | '+(Array.isArray(e.pvU[i])?e.pvU[i].slice(0,8).join(' '):''));}
if(e.ag)console.log('  the second look: positions '+(Object.keys(e.ag.p).map(k=>k+' '+pn(e.evW[k])+' to '+pn(e.ag.p[k][0])).join(', ')||'none')+' | graded on the deeper pair: '+(e.ag.i.map(i=>(Math.floor(i/2)+1)+(i%2?'...':'.')+res.plies[i].san).join(', ')||'none'));fs.mkdirSync(path.join(__dirname,'out'),{recursive:true});fs.writeFileSync(path.join(__dirname,'out','hamppe-'+LV+'.json'),JSON.stringify({level:LV,ms,key:out.key,grades:out.grades,entry:e}));console.log('HAMPPE-DONE '+LV);process.exit(0);})().catch(e=>{console.log('HAMPPE-FAILED '+(e&&e.stack||e));process.exit(1);});
