// every different line a wrong tap or a wrong move can get, step by step, with how many squares or moves get it
const T='/home/user/chess-trainer/.claude/worktrees/agent-aabeaa42084469a6d';const E=require(T+'/gates/engine-extract.js'),R=require('./rules.js')(E),D=require('./data.js');
const san=(g,m)=>E.toSAN(g,m,E.applyMove(g.board,m));
D.forEach((L,i)=>L.steps.forEach((s,j)=>{const g=s.fen?R.game(s.fen):null;const by=new Map();const put=(t,x)=>{if(!by.has(t))by.set(t,[]);by.get(t).push(x);};
  if(['sq','line','men','reach','can'].includes(s.k)){const r=R.right(s,g);for(const q of R.all())if(!r.includes(q))put(R.tapWrong(s,g,q,0),q);}
  if(s.k==='go')for(const q of R.all())if(!R.moves(g,s.at).some(m=>R.sq(m.tr,m.tc)===q))put(R.why(g,s.at,q),q);
  if(s.k==='do'){for(const m of E.getLegal(g))if(!R.does(s,g,m))put('[move] '+R.moveWrong(s,g,m),san(g,m));}
  console.log('\n'+(i+1)+'.'+(j+1)+' '+s.head);for(const [t,x] of [...by].sort((a,b)=>b[1].length-a[1].length).slice(0,9))console.log('   '+x.length+'x '+t+'   ('+x.slice(0,3).join(' ')+')');}));
