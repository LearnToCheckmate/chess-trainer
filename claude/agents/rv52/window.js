'use strict';
// RV52 window.js - 14...b6+ OF THE AUDIT'S GAME AT A DEEPER LEVEL, from the two groups of positions that decide it. A review clears the engine's table at every fourth position
// (REV_TBLK), so positions 24 to 27 and 28 to 31 searched as two groups from a cleared table give the numbers a whole review of the game stores there; the other positions are left
// out (null). fixture.js puts them in gate 445's fixture. The whole game at Quick is hamppe.js 0.
// usage: RV_OUT=<folder> node window.js <level 1 Deep, 2 Deeper, 3 Deepest> [more levels]    -> <RV_OUT>/window-<level>.json (kept a group at a time), and one line a level
const fs=require('fs'),path=require('path');const T=path.resolve(__dirname,'../../..'),C=require(path.join(T,'functions/review-core.gen.js')),RUN=require(path.join(T,'functions/review-run.js')),{openEngine}=require(path.join(T,'functions/sfnode.js'));
const PGN='[White "Hamppe"]\n[Black "Meitner"]\n[Result "1/2-1/2"]\n\n1. e4 e5 2. Nc3 Bc5 3. Na4 Bxf2+ 4. Kxf2 Qh4+ 5. Ke3 Qf4+ 6. Kd3 d5 7. Kc3 Qxe4 8. Kb3 Na6 9. a3 Qxa4+ 10. Kxa4 Nc5+ 11. Kb4 a5+ 12. Kxc5 Ne7 13. Bb5+ Kd8 14. Bc6 b6+ 15. Kb5 Nxc6 16. Kxc6 Bb7+ 17. Kb5 Ba6+ 18. Kc6 Bb7+ 1/2-1/2';
const A=24,Z=31,O=process.env.RV_OUT||path.join(__dirname,'out');const pn=(v)=>v==null?'-':Math.abs(v)>=90000?(v>0?'+M':'-M')+Math.round((100000-Math.abs(v))/100):(v>=0?'+':'')+(v/100).toFixed(2);
(async()=>{const res=C.loadSANs(C.parsePGN(PGN)),N=res.plies.length,eng=await openEngine();await RUN.setup(eng);const search=RUN.searcher(eng);fs.mkdirSync(O,{recursive:true});
  for(const lv of process.argv.slice(2).map(Number)){const F=path.join(O,'window-'+lv+'.json');let W=null;try{W=JSON.parse(fs.readFileSync(F,'utf8'));}catch(e){}
    if(!W){const nul=(n)=>new Array(n).fill(null);W={level:lv,from:A,to:Z,ms:{},entry:{evW:nul(N+1),ev2W:nul(N+1),bU:nul(N),aU:nul(N),pvU:nul(N+1)}};}const e=W.entry;
    for(let g=A;g<=Z;g+=C.REV_TBLK){if(W.ms[g]!=null)continue;const t=Date.now();   // a finished group is kept, so a run that is stopped goes on from there
      for(let p=g;p<g+C.REV_TBLK;p++){const r=await search(C.toFEN(res.positions[p]),p===g,C.REV_DEPTHS[lv].dx),v=C.revStoreOf(res.positions[p],r);e.evW[p]=v.cpW;e.ev2W[p]=v.cp2W;e.bU[p]=v.bm;e.aU[p]=v.alt;e.pvU[p]=v.pv;}
      W.ms[g]=Date.now()-t;fs.writeFileSync(F,JSON.stringify(W));}
    const X=C.revPairs(res,e,null),g=C.revGradePly(res,X,27,false,null);
    console.log(C.REV_DEPTHS[lv].name+' (depth '+(16+C.REV_DEPTHS[lv].dx)+', '+Math.round(Object.values(W.ms).reduce((a,b)=>a+b,0)/1000)+' s): before 14...b6+ '+pn(e.evW[27])+' with '+e.bU[27]+' best, after it '+pn(e.evW[28])+', after 15.Kb5 '+pn(e.evW[29])+' | 14...b6+ is '+g.cls.label+', best '+X.P[27].b);}
  eng.quit();console.log('WINDOW-DONE');process.exit(0);})().catch(e=>{console.log('WINDOW-FAILED '+(e&&e.stack||e));process.exit(1);});
