const E=require(process.cwd()+'/gates/engine-extract');const tb=E.kpkNow();
const sq=(s)=>'abcdefgh'[s&7]+(8-(s>>3));
const fenOf=(w,b,p,t)=>{const B=Array.from({length:8},()=>Array(8).fill(''));B[w>>3][w&7]='K';B[b>>3][b&7]='k';B[p>>3][p&7]='P';return B.map(r=>{let o='',e=0;for(const c of r){if(c){if(e){o+=e;e=0;}o+=c;}else e++;}return o+(e||'');}).join('/')+' '+t+' - - 0 1';};
const T={fen:'',kpk:1};
const wins=(fen)=>{const g=E.fromFEN(fen);const out=[];for(const m of E.getLegal(g)){if(m.promo&&m.promo!=='q')continue;const ng=E.makeMove(g,m);const v=m.promo?0:E.kpkPlies(tb,ng);out.push({u:E.turnUci(m),san:ng.history[ng.history.length-1].san,v});}return out;};
// the opposition: pawn d/e file on rank 2..4, white king within two of it, one winning move which is a king move into opposition; a pawn push draws
const res=[];
for(let p=8;p<56;p++){const pc=p&7,pr=p>>3;if(pc<3||pc>4||pr<4)continue;for(let w=0;w<64;w++)for(let b=0;b<64;b++){const fen=fenOf(w,b,p,'w');if(w===b||w===p||b===p)continue;const g=E.fromFEN(fen);
  if(Math.max(Math.abs((w>>3)-(b>>3)),Math.abs((w&7)-(b&7)))<=1)continue;if(E.kpkPlies(tb,g)===255)continue;if(E.isInCheck(g.board,'b'))continue;
  if(Math.max(Math.abs((w>>3)-pr),Math.abs((w&7)-pc))>2)continue;if((b>>3)>=(w>>3))continue;
  const ws=wins(fen),ok=ws.filter(x=>x.v<255);if(ok.length!==1)continue;const m=ok[0];if(m.san[0]!=='K')continue;
  const g2=E.makeMove(g,E.uciToMove(g,m.u));const k=E.kpkLook(g2);if(!k.opp)continue;
  if((E.kpkMen(g2.board)[0]&7)!==(b&7))continue;   // facing each other on a file
  res.push({fen,key:m.san,plies:E.kpkPlies(tb,g),pushes:ws.filter(x=>x.san[0]!=='K').map(x=>x.san+(x.v<255?'+':'=')).join(' ')});}}
console.log(res.length);for(const r of res.filter(r=>/[a-h][1-8]/.test(r.pushes)).slice(0,60))console.log(r.fen,r.key,r.plies,r.pushes);
