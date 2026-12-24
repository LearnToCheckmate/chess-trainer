// mklong.js <seed> <opening> <half-moves where Black may go wrong> : a made-up long game (103 half-moves, White wins), played by the app's own engine against itself with weaker picks, so the gallery's long review is of nobody's game.
//   GAL_LONG is: node mklong.js 52 "d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6" 45,61
process.env.CT_EXTRACT_ALLOW_STALE='1';const W=require('path').join(__dirname,'..','..','..','..')+'/';const E=require(W+'gates/engine-extract');
let sd=+(process.argv[2]||1);const rnd=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648;};
(async()=>{const SF=require(W+'functions/sfnode.js');const e=await SF.openEngine();let L=[];e.onLine(l=>L.push(l));
 const go=(fen,mpv,d)=>new Promise(r=>{L=[];e.send('setoption name MultiPV value '+mpv);e.send('position fen '+fen);e.send('go depth '+d);const t=setInterval(()=>{if(L.some(x=>/^bestmove/.test(x))){clearInterval(t);const R={};for(const x of L){const q=/^info .*\bdepth (\d+) .*multipv (\d+) .*score (cp|mate) (-?\d+).* pv (\S+)/.exec(x);if(q&&!/bound/.test(x))R[q[2]]={v:q[3]==='cp'?+q[4]:(+q[4]>0?1:-1)*(100000-100*Math.abs(+q[4])),m:q[5]};}r(Object.keys(R).sort((a,b)=>a-b).map(k=>R[k]));}},4);});
 e.send('uci');e.send('isready');await new Promise(r=>setTimeout(r,300));
 const open=(process.argv[3]||'e4 e5 Bc4 Nf6 d3 c6 Nf3 d6').split(' ');let R=E.loadSANs(open),g=R.positions[open.length];const sans=open.slice(),seen={},N=103,ev=[];
 let due=0;const slipAt=[];const slips=(process.argv[4]||'29,43').split(',').map(Number);   // half-moves (0 first) where Black goes wrong
 for(let i=open.length;i<N;i++){const f=E.toFEN(g),st=E.getStatus(g);if(st!=='playing'&&st!=='check'){console.log('ended early',i,st);break;}const k4=f.split(' ').slice(0,4).join(' ');seen[k4]=(seen[k4]||0)+1;
  if(slips.includes(i))due=1;const me=g.turn,A=await go(f,14,9),b=A[0].v,late=i>50;let c=A.filter(x=>b-x.v<=(late&&me==='w'?90:45));
  if(due&&me==='b'&&!/x/.test(sans[i-1]||'')&&st==='playing'){const bad=A.filter(x=>b-x.v>=120&&b-x.v<=280&&!/x/.test(E.toSAN(g,E.uciToMove(g,x.m),E.applyMove(g.board,E.uciToMove(g,x.m)))));if(bad.length){c=[bad[Math.floor(rnd()*bad.length)]];due=0;slipAt.push(i);}}
  else if(me==='w'&&b>1200){const slow=A.filter(x=>x.v>=500&&x.v<90000);if(slow.length)c=slow.slice(-4);}
  const ok=[];for(const x of c){const m=E.uciToMove(g,x.m);if(!m)continue;const h=E.makeMove(g,m),hs=E.getStatus(h);if(i<N-1&&hs!=='playing'&&hs!=='check')continue;const kk=E.toFEN(h).split(' ').slice(0,4).join(' ');if((seen[kk]||0)>=1)continue;ok.push([x,m,h]);}
  if(!ok.length){const x=A[0],m=E.uciToMove(g,x.m);ok.push([x,m,E.makeMove(g,m)]);}
  const w=[.62,.2,.1,.05,.03],r=rnd();let s=0,j=0;for(;j<ok.length-1;j++){s+=w[j]||.02;if(r<s)break;}const [x,m,h]=ok[j];sans.push(E.toSAN(g,m,E.applyMove(g.board,m)));ev.push((i+1)+':'+(me==='w'?x.v:-x.v));g=h;}
 const st=E.getStatus(g);console.log('slips at',slipAt.map(i=>(i/2+.5)+'...'+sans[i]).join(' '));console.log('plies',sans.length,'status',st,E.toFEN(g));console.log(sans.map((s,i)=>(i%2?'':(i/2+1)+'. ')+s).join(' ')+' 1-0');console.log(ev.join(' '));e.quit&&e.quit();process.exit(0);})().catch(x=>{console.log('THREW',x);process.exit(1);});
