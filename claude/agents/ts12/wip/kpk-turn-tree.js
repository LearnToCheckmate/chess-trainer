// node t3.js "<fen>" [sq] : the whole tree of a kpk turn from the app's own judge: every position he can reach, the accepted moves, the slips and their sentences
const E=require(process.cwd()+'/gates/engine-extract');const tb=E.kpkNow();
const T={fen:process.argv[2],kpk:1,sq:process.argv[3]==='sq'?1:0};
const seen=new Map();const q=[[]];let slips=0,acc=0,maxlen=0,dones=0;const kinds={};const bad=[];
while(q.length){const mv=q.shift();const g=E.turnAt(T,mv);const key=E.toFEN(g).split(' ').slice(0,2).join(' ');if(seen.has(key))continue;seen.set(key,mv);
  const leg=E.getLegal(g).filter(m=>!m.promo||m.promo==='q');let a=0;const line=[];
  for(const m of leg){const j=E.turnJudge(T,tb,mv,m);if(j.ok){a++;acc++;line.push(j.u+(j.done?'#':''));if(j.done){dones++;maxlen=Math.max(maxlen,mv.length/2+1);}else q.push([...mv,j.u,j.reply]);}
    else{slips++;const k=j.body.replace(/[KQ]?x?[a-h][1-8][+#]?/g,'_').replace(/^Black plays _/,'');kinds[k]=(kinds[k]||0)+1;line.push(j.u+'?');}}
  if(!a)bad.push(key);
  if(mv.length<=2)console.log(mv.join(' ')||'(start)','→',line.join(' '),' show:',E.turnShow(T,tb,mv));}
console.log('positions',seen.size,'accepted',acc,'slips',slips,'goal reached at',dones,'moves at most',maxlen,'dead ends',bad.length);console.log(kinds);
// one slip in full
const g0=E.turnAt(T,[]);for(const m of E.getLegal(g0)){const j=E.turnJudge(T,tb,[],m);if(!j.ok){console.log(j.head,j.body);}}
