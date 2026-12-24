// mkrev.js <name> <depth> <moves before, SAN, space> <moves of the short game, SAN, space> [white] [black] : a short set-up game with its review as the app would have it (evW, ev2W, bU, aU, pvU,
// two lines at the depth, the app's own engine in node), as an entry for rev.jsx; prints each move's grade and its sentence
// How the short games of GAL_REV were made (24 Dec 2026; nobody's games):
//   queen  node mkrev.js queen 16 "3r2k1/1P3pp1/7p/8/8/6P1/5PKP/1R6 b - - 0 33" "Rc8 bxc8=Q+ Kh7 Rb7"          a made-up rook ending
//   lost   node mkrev.js lost 16 "e4 e5 Nf3 Nc6 Bc4 Nf6 d3 Be7 Nc3 O-O Ng5" "h6 Qh5 Nxh5 Nf3"                   made up from an opening
//   trade  node mkrev.js trade 16 "e4 e5 Nf3 Nc6 Bc4 Bc5 d3 Nf6" "Be3 d6 Bxc5 dxc5"                             an opening
//   off    node mkrev.js off 16 "<the Opera Game to 14...Qe6>" "Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#", and offd22 the same at 22 (Deepest)
//   swap, dbl, holds, missb, fork were made before: an opening line, two famous old games, the Opera Game, and a made-up one
process.env.CT_EXTRACT_ALLOW_STALE='1';const W=require('path').join(__dirname,'..','..','..','..')+'/';const E=require(W+'gates/engine-extract');const fs=require('fs');
const [name,dep,pre,game,wh,bl]=process.argv.slice(2);const D=+dep||16;
let R0,from,pos,pl;
if(/\//.test(pre)){const n0=+(pre.split(' ')[5]||1),b0=pre.split(' ')[1]==='b';const g=game.trim().split(/\s+/).map((x,i)=>{const k=(n0-1)*2+(b0?1:0)+i;return (k%2===0?(k/2+1)+'. ':(i===0?Math.floor(k/2)+1+'... ':''))+x;}).join(' ');const p='[SetUp "1"]\n[FEN "'+pre+'"]\n\n'+g+' *',st=E.pgnStart(p);R0=E.loadSANs(E.parsePGN(p),st.game);from=(n0-1)*2+(b0?1:0);pos=R0.positions;pl=R0.plies;}
else{R0=E.loadSANs(E.parsePGN((pre+' '+game).trim().split(/\s+/).map((s,i)=>(i%2?'':(i/2+1)+'. ')+s).join(' ')+' *'));from=pre.trim()?pre.trim().split(/\s+/).length:0;pos=R0.positions.slice(from);pl=R0.plies.slice(from);}
if(pl.length<game.trim().split(/\s+/).length){console.log('cannot be played: read',pl.map(p=>p.san).join(' '));process.exit(1);}
(async()=>{const SF=require(W+'functions/sfnode.js');const e=await SF.openEngine();let L=[];e.onLine(l=>L.push(l));const go=(fen)=>new Promise(r=>{L=[];e.send('ucinewgame');e.send('setoption name MultiPV value 2');e.send('position fen '+fen);e.send('go depth '+D);const t=setInterval(()=>{if(L.some(x=>/^bestmove/.test(x))){clearInterval(t);const rows={};for(const x of L){const q=/^info .*\bdepth (\d+) .*multipv (\d+) .*score (cp|mate) (-?\d+).* pv (.*)$/.exec(x);if(q&&!/bound/.test(x))rows[q[2]]={k:q[3],v:+q[4],pv:q[5].trim().split(/\s+/)};}r(rows);}},15);});
  e.send('uci');e.send('isready');await new Promise(r=>setTimeout(r,300));const en={evW:[],ev2W:[],bU:[],aU:[],pvU:[],thU:{},det:1};const t0=Date.now();
  for(let i=0;i<pos.length;i++){const s=E.getStatus(pos[i]);const sg=pos[i].turn==='w'?1:-1,val=(x)=>x?(x.k==='cp'?sg*x.v:sg*(x.v>0?1:-1)*(100000-100*Math.abs(x.v))):null;if(s==='checkmate'){en.evW.push(-sg*99950);en.ev2W.push(null);en.pvU.push(null);continue;}
    const r=await go(E.toFEN(pos[i]));en.evW.push(val(r[1]));en.ev2W.push(val(r[2]));en.pvU.push(r[1]?r[1].pv.slice(0,8):null);if(i<pl.length){en.bU.push(r[1]?r[1].pv[0]:null);en.aU.push(r[2]?r[2].pv[0]:null);}}
  const f=E.toFEN(pos[0]).split(' ');f[3]='-';f[4]='0';f[5]=String(Math.floor(from/2)+1);const fen=f.join(' ');let t='';pl.forEach((p,i)=>{const k=from+i;t+=(k%2===0?(k/2+1)+'. ':(i===0?Math.floor(k/2)+1+'... ':''))+p.san+' ';});
  const pgn='[White "'+(wh||'Example player')+'"]\n[Black "'+(bl||'Rook Lift')+'"]\n[Result "*"]\n[SetUp "1"]\n[FEN "'+fen+'"]\n\n'+t+'*';const st=E.pgnStart(pgn),R=E.loadSANs(E.parsePGN(pgn),st.game);
  let h=5381;for(const ch of R.plies.map(p=>p.san).join(' ')+'|sf18c|'+st.fen)h=((h<<5)+h+ch.charCodeAt(0))>>>0;const key='g'+h.toString(36)+'-'+R.plies.length;
  console.log('read back',R.plies.map(p=>p.san).join(' '),key,'in',Date.now()-t0,'ms');const js=(v)=>JSON.stringify(v).replace(/"([a-zA-Z_][a-zA-Z0-9_]*)":/g,'$1:');fs.writeFileSync(__dirname+'/rev-'+name+'.txt','  '+name+':'+js({pgn,key,en}));
  const e2=en,N=R.plies.length,A=[];for(let i=0;i<N;i++){A.push(E.sfGradePly(R.positions[i],R.plies[i].move,e2.evW[i],e2.evW[i+1],e2.ev2W[i],e2.bU[i],e2.aU[i],null,undefined,true,E.gradeHist(R,e2.evW,e2.bU,i,null)));}
  for(let i=0;i<N;i++){if(!en.pvU[i]||!en.pvU[i+1])continue;try{const S=E.factSheet(R.positions[i],R.plies[i].move,{pre:{pv:en.pvU[i],cpW:en.evW[i]},post:{pv:en.pvU[i+1],cpW:en.evW[i+1]},rep:en.pvU[i+1][0]||null,thr:null});if(S)A[i].fx=S;}catch(x){}}
  const rv={analysis:A,plies:R.plies,positions:R.positions,summary:{book:0}};for(let i=0;i<N;i++){const Lb=E.effLabel(A[i].cls,i,0),k=from+i;let tx;try{tx=E.reviewText(A[i],{pos:R.positions[i],ply:R.plies[i],prev:E.revPrev(rv,i),next:A[i+1],nextPly:R.plies[i+1],nextPos:R.positions[i+1],moveNo:Math.floor(k/2)+1,label:Lb,userColor:null,maxw:150});}catch(x){tx={line:'THREW '+x.message};}
    console.log((i+1)+' '+(Math.floor(k/2)+1)+(k%2?'...':'.')+R.plies[i].san,'['+Lb+']',en.evW[i],'->',en.evW[i+1],tx&&tx.line);}
  e.quit&&e.quit();process.exit(0);})().catch(x=>{console.log('THREW',x);process.exit(1);});
