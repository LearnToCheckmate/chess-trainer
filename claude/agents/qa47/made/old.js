// old.js : the old review of WHY-5: a famous drawn game (1872) up to 14...b6+, with the first numbers its Quick review holds (gates/fixtures/445-a-forced-reply-and-a-big-slip.json), as the app would have stored it before the second look existed
process.env.CT_EXTRACT_ALLOW_STALE='1';const W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/';const E=require(W+'gates/engine-extract');const fs=require('fs');
const FX=JSON.parse(fs.readFileSync(W+'gates/fixtures/445-a-forced-reply-and-a-big-slip.json','utf8'));const a=FX.audit,all=E.loadSANs(E.parsePGN(a.pgn));
const hash=(sans,fen)=>{let h=5381;for(const ch of sans.join(' ')+'|sf18c|'+(fen||''))h=((h<<5)+h+ch.charCodeAt(0))>>>0;return 'g'+h.toString(36)+'-'+sans.length;};
console.log('whole game key',a.key,hash(all.plies.map(p=>p.san),''),hash(all.plies.map(p=>p.san)),E.evalCacheKeyOf?E.evalCacheKeyOf(all.plies,''):'');
const N=28,l=a.levels[0],R=E.loadSANs(all.plies.slice(0,N).map(p=>p.san));const m={evW:l.evW.slice(0,N+1),ev2W:l.ev2W.slice(0,N+1),bU:l.bU.slice(0,N),aU:l.aU.slice(0,N),pvU:(l.pvU||[]).slice(0,N+1),thU:{}};
const X=E.revPairs(R,m,null);console.log(R.plies.map((p,i)=>(i%2?'...':(i/2+1)+'.')+p.san+' '+E.effLabel(E.revGradePly(R,X,i,false,null).cls,i,0)).join(' | '));console.log('owes',JSON.stringify(E.revOwes(R,X,(i)=>E.revGradePly(R,X,i,false,null))));
const key=E.evalCacheKeyOf?E.evalCacheKeyOf(R.plies,''):hash(R.plies.map(p=>p.san),'');const moves=R.plies.map((p,i)=>(i%2?'':(i/2+1)+'. ')+p.san).join(' ');
const pgn='[White "Rook_Lift"]\n[Black "example_player"]\n[Result "*"]\n\n'+moves+' *';const js=(v)=>JSON.stringify(v).replace(/"([a-zA-Z_][a-zA-Z0-9_]*)":/g,'$1:');
fs.writeFileSync(__dirname+'/gal-old.txt','const GAL_OLD='+js({pgn,key,en:{evW:m.evW,ev2W:m.ev2W,bU:m.bU,aU:m.aU,thU:{},det:1}})+';');console.log(key,m.evW.length,m.bU.length,moves);
