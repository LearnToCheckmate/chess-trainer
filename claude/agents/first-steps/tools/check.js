// every step of the data against the app's rules: what is right, how many, the fewest moves, the only ways, the words that are wrong, and the lengths
const T='/home/user/chess-trainer/.claude/worktrees/agent-aabeaa42084469a6d';const E=require(T+'/gates/engine-extract.js'),R=require('./rules.js')(E),D=require('./data.js');
const san=(g,m)=>E.toSAN(g,m,E.applyMove(g.board,m));let bad=0;const no=(x)=>{bad++;console.log('   !! '+x);};
D.forEach((L,i)=>{console.log('\n'+(i+1)+' '+L.n+'  ['+L.steps.length+' steps]');L.steps.forEach((s,j)=>{const g=s.fen?R.game(s.fen):null;let t='';
  if(['sq','line','men','reach','can'].includes(s.k)){const r=R.right(s,g);t=r.length+' right: '+r.join(' ');if(!r.length)no('nothing right');}
  if(s.k==='go'){const n=R.fewest(g,s.at,s.to);t='fewest '+n;if(!n)no('cannot get there');if(R.right({k:'reach',at:s.at},g).includes(s.to)&&n!==1)no('?');}
  if(s.k==='do'){const l=E.getLegal(g),ok=l.filter(m=>R.does(s,g,m));t='legal '+l.length+', right '+ok.length+': '+ok.map(m=>san(g,m)).join(' ');if(!ok.length)no('nothing right');if(['out'].includes(s.test)&&E.getStatus(g)!=='check')no('not in check');}
  if(s.k==='tell')t=s.boards.map(b=>{const h=E.fromFEN(b+' b - - 0 1');return E.getStatus(h)+' '+(R.giving(h).join('+')||'none');}).join(' | ');
  if(s.k==='play'){t='pieces '+R.men(g,'w').join(' ')+' against '+R.men(g,'b').join(' ')+', '+E.getStatus(g);}
  const tx=s.txt?[s.txt]:s.ask.map(a=>a[1]);const n=Math.max(...tx.map(x=>x.length));if(n>116)no('long text '+n);
  console.log(' '+(i+1)+'.'+(j+1)+' '+s.k+(s.test?' '+s.test:'')+' ['+n+'] '+s.head+' | '+t);});if(L.end.length>116)no('long end');});
console.log('\n'+bad+' to look at');
