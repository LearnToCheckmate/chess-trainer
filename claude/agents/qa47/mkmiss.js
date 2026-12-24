// mkmiss.js : the missed brilliant of gate 540 (23.bxc6 past 23.Reb1) as a short set-up game for the MOV card: two moves before it, two after
process.env.CT_EXTRACT_ALLOW_STALE='1';process.env.CT_EXTRACT_SRC=process.env.CT_EXTRACT_SRC||'';
const W='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/';const E=require(W+'gates/engine-extract');const fs=require('fs');
const G=JSON.parse(fs.readFileSync(W+'gates/brilliant-fixed-tests.json','utf8')).regrade;const res=E.loadSANs(E.parsePGN(G.pgn)),sans=res.plies.map(p=>p.san),AT=45;
const PRE=['e1b1','h8h7','b5c6','a7c6','a6b7','g7b7','d4e6','d8c8'],POST=['e8c6','d4e6','g7e7','e6d4','e7e5','e2b2','h8h7','a6d3'];
const from=43,to=47;const g0=res.positions[from];let fen=E.toFEN(g0);console.error('start',fen,'moves',sans.slice(from,to).join(' '));
const f=fen.split(' ');f[5]=String(Math.floor(from/2)+1);f[4]='0';f[3]='-';fen=f.join(' ');
const mv=sans.slice(from,to);let n=Math.floor(from/2)+1,t=n+'... '+mv[0];for(let i=1;i<mv.length;i++){const k=from+i;t+=(k%2===0)?(' '+(k/2+1)+'. '+mv[i]):(' '+mv[i]);}
const pgn='[White "Example player"]\n[Black "Rook Lift"]\n[Result "*"]\n[SetUp "1"]\n[FEN "'+fen+'"]\n\n'+t+' *';
const c=G.cache,sl=(a,x)=>a.slice(from,to+x);const pvU=Array.from({length:to-from+1},()=>null);pvU[AT-1-from]=PRE;pvU[AT-from]=POST;
const en={evW:sl(c.evW,1),ev2W:sl(c.ev2W,1),bU:sl(c.bU,0),aU:sl(c.aU,0),pvU,thU:{},det:1};
// the key as the app makes it
const fnv=(plies,fen0)=>{const r=E.evalCacheKeyOf?E.evalCacheKeyOf(plies,fen0):null;return r;};
const st=E.pgnStart?E.pgnStart(pgn):null;const r2=E.loadSANs(E.parsePGN(pgn),st&&st.game);console.error('read back',r2.plies.map(p=>p.san).join(' '),'key',fnv(r2.plies,st&&st.fen),Object.keys(E).filter(k=>/key|Key|pgnStart/.test(k)).join(' '));
const js=(v)=>JSON.stringify(v).replace(/"([a-zA-Z_][a-zA-Z0-9_]*)":/g,'$1:');console.log('  missb:'+js({pgn,key:fnv(r2.plies,st&&st.fen),en}));
