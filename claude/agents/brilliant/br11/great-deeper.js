'use strict';
// BR11: GREAT AT THE DEEPER LEVELS, WHERE THE CACHES REACH. For every chess.com Great in the 42 saved reviews (104), the Great test itself
// (the engine's first choice, the second line 10+ points of winning chances worse, not a plain recapture, the mover at 30%+) asked on the
// BENCH numbers (one position at a time, Hash 16) at depths 16/18/20/22 - for the positions those caches hold, which are the positions before
// and after Brilliant candidates only. Brilliant, Forced and the mate rule are not re-asked here. No engine. usage: node great-deeper.js
const fs=require('fs'),path=require('path');const F=__dirname,DATA=process.env.BR11_DATA||__dirname;
const W=process.env.BR11_W||(fs.existsSync(path.resolve(__dirname,'../../../../chess.jsx'))?path.resolve(__dirname,'../../../..'):'/home/user/chess-trainer/.claude/worktrees/agent-ac373157ede06c4a5');
delete process.env.CT_SRC;const _w=process.stderr.write.bind(process.stderr);process.stderr.write=()=>true;const E=require(W+'/gates/engine-extract');process.stderr.write=_w;
const CC=JSON.parse(fs.readFileSync(path.join(DATA,'reviews.json'),'utf8')).games;const CD=process.env.BR11_CACHE||path.join(F,'cache');
const C={'16':JSON.parse(fs.readFileSync(W+'/claude/agents/brilliant/555-step7-engine.json','utf8')).fens};for(const D of ['18','20','22'])C[D]=JSON.parse(fs.readFileSync(CD+'/eng'+D+'.json','utf8')).fens;
const DS=['16','18','20','22'];const uciOf=m=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo?String(m.promo).toLowerCase():'');
const IDS=require('./ids.js')(DATA);const rows=[];for(const gid of Object.keys(CC).sort()){const pgn=fs.readFileSync(path.join(DATA,'pgns',gid+'.pgn'),'utf8');const res=E.loadSANs(E.parsePGN(pgn));const tag=k=>(new RegExp('\\['+k+' "([^"]*)"').exec(pgn)||[])[1]||'';
  for(let i=0;i<res.plies.length;i++){if(CC[gid].grades[i]!=='G')continue;const pos=res.positions[i],pl=res.plies[i].move,pv=i>0?res.plies[i-1].move:null,pp=i>0?res.positions[i-1]:null;
    const recap=!!(pv&&pp&&(pos.board[pl.tr][pl.tc]||pl.epCap)&&(pp.board[pv.tr][pv.tc]||pv.epCap)&&pl.tr===pv.tr&&pl.tc===pv.tc);
    rows.push({gid,i,san:res.plies[i].san,opp:IDS.isHis(tag('White'))?tag('Black'):tag('White'),fen:E.toFEN(pos),uci:uciOf(pl),recap,sg:pos.turn==='w'?1:-1});}}
const great=(r,c)=>{if(!c||c.w2==null)return false;const bm=r.sg*c.w1,s2=r.sg*c.w2;return !!(c.b===r.uci&&E.winPct(bm)-E.winPct(s2)>=10&&!r.recap&&E.winPct(bm)>=30);};
const nm=r=>(Math.floor(r.i/2)+1)+(r.i%2?'...':'.')+r.san;
const have=rows.filter(r=>DS.every(D=>C[D][r.fen]));
console.log('# BR11 great-deeper.js | BENCH numbers | caches 16 '+Object.keys(C['16']).length+' positions, 18/20/22 '+DS.slice(1).map(D=>Object.keys(C[D]).length).join('/'));
console.log('chess.com Greats in the 42 saved reviews: '+rows.length+' | with numbers at all four depths: '+have.length+' | with no deeper numbers: '+(rows.length-have.length)+' (at Quick alone: '+rows.filter(r=>C['16'][r.fen]).length+' have numbers)');
console.log('of the '+have.length+': pass the Great test at Quick / Deep / Deeper / Deepest: '+DS.map(D=>have.filter(r=>great(r,C[D][r.fen])).length).join(' / '));
const flip=have.filter(r=>new Set(DS.map(D=>great(r,C[D][r.fen]))).size>1);
console.log('the verdict changes with depth on '+flip.length+(flip.length?': '+flip.map(r=>nm(r)+' v '+r.opp+' '+DS.map(D=>great(r,C[D][r.fen])?'Y':'n').join('')).join('; '):''));
for(const r of have)console.log('  '+nm(r)+' v '+r.opp+' ('+r.gid+':'+r.i+') '+DS.map(D=>{const c=C[D][r.fen];const bm=r.sg*c.w1,s2=c.w2==null?null:r.sg*c.w2;return (great(r,c)?'Y':'n')+' '+(c.b===r.uci?'first choice':'not first')+(s2==null?'':', gap '+Math.round((E.winPct(bm)-E.winPct(s2))*10)/10);}).join(' | ')+(r.recap?' | a plain recapture':''));
