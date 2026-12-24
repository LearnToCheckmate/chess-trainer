'use strict';
// node mkbook.js <spec.json> : MAKES AND CHECKS THE TABLE OF ONE STRATEGY TURN (batch 18 TS12), with the repository's own Stockfish, one process, one thread, a fixed depth.
// spec: {n: the idea, fen (White to play), goal: 'rook7' | 'knight:<square>' | 'noqueens' | 'js:<an expression>', depth (18), max: his moves at most (3), band (0.75), gap (1.0),
// force: {'<moves so far>': [moves kept]}, words: {'<a reply>': ' what it does, in words'} (at one place alone: '<moves so far>|<a reply>', '' for no words there; TS14), first: {'<moves so far>': [the kept moves in the order Show me takes them, where they are level]}}
// slips: a lower depth (13) for the moves that are refused, where the position has more than six: the best six are read at the full depth and decide what is kept and how clear it is. Without it a search with every
// move at depth 18 takes 5 to 20 seconds in a middlegame.
// reply: {'<moves so far, his with it>': '<the other side's answer>'}: names the answer at one place, where it is level with the engine's first choice (0.35); where it is worse the table is not written (B10's wish, TS14).
// keep: a score from which a move is kept whatever the best is worth (4 in an ending that is won or drawn: a slower win is no slip).
// toward: '<square>' - in a pawn ending where every answer loses, the black king comes as near to that square as he can (tryturn.js stepTo); the record says where that was not the engine's first choice.
// 'js:' - the goal is read off the board with has('w','r','c7') (that piece stands there), count('w','p') (how many), ahead() (White's lead in points: 1 3 3 5 9), mate(), castled() (the white king has castled),
// queened() (a white queen that nothing takes), behind('b') or behind('w') (a white rook stands behind that side's passed pawn, nothing between them), rooks7() (white rooks on the seventh rank) and g, the position: 'js:castled()', "js:has('w','r','c7')&&count('b','p')<5". The gate says the same goal in its goals().
// At each position with the learner to move every legal move is scored (MultiPV = all of them). The moves kept are the top ones within `band` of the best; the next move must be at
// least `gap` worse, or the position is called AMBIGUOUS and no table is written (then the start is changed, or `force` names the moves kept there and the record says so).
// A kept move ends the turn when the goal stands on the board after it; else the engine's reply is played and the next position is made the same way. Every other legal move is a
// slip: the board's own reason where the app has one (wrongWhy), else the engine's reply to it (x: the reply most of them share; o: the others). Searches are kept in <spec>.cache.json.
// prefer: [the moves that are the idea's own answer, e.g. 'd5d4']: the other side's reply is that move wherever the engine holds it level with its best (within `level`, 0.35), after a kept
// move and after a slip alike; the record prints both scores, so 'defends as well as it can' can be read there. Without it, and where it is worse, the engine's first choice is played.
// It prints the table as the app's row wants it and the record of every move of every position.
const fs=require('fs');const SF=require('./sf');const E=require(SF.ROOT+'/gates/engine-extract');
const spec=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));const D=spec.depth||18,BAND=spec.band==null?0.75:spec.band,GAP=spec.gap==null?1.0:spec.gap,MAX=spec.max||3,PREF=spec.prefer||[],LEVEL=spec.level==null?0.35:spec.level;
const cf=process.argv[2].replace(/\.json$/,'')+'.cache.json';let cache={};try{cache=JSON.parse(fs.readFileSync(cf,'utf8'));}catch(e){}
const rc=(s)=>[8-(+s[1]),'abcdefgh'.indexOf(s[0])];
const {goalOf,stepTo}=require('./tryturn');const goal=goalOf(spec.goal);
const san=(g,u)=>{const m=E.uciToMove(g,u);return m?E.makeMove(g,m).history.slice(-1)[0].san:u;};
const T={fen:spec.fen};const out=[];const say=(s)=>{out.push(s);console.log(s);};let amb=0;
(async()=>{const sf=SF.open();
  const search=async(fen,n,d)=>{d=d||D;const key=fen+'|'+d+'|'+n;if(!cache[key]){cache[key]=await sf.go(fen,{depth:d,multipv:n});fs.writeFileSync(cf,JSON.stringify(cache));}return cache[key];};
  /* the other side's answer in the position g1: the engine's first choice (its score is the one the move just played was given), or the idea's own answer where a search of that answer
     alone, at the same depth, holds it level with the first choice */
  const answer=async(g1,first,fv,at,dep)=>{const D=dep||spec.depth||18;   /* a refused move's answer is read at the depth the move was */
    const nm=spec.reply&&spec.reply[at];if(nm&&nm===first)return {u:first,how:''};if(nm&&nm!==first&&fv!=null&&E.uciToMove(g1,nm)){const key=E.toFEN(g1)+'|'+D+'|only '+nm;if(!cache[key]){cache[key]=await sf.go(E.toFEN(g1),{depth:D,multipv:1,searchmoves:[nm]});fs.writeFileSync(cf,JSON.stringify(cache));}
      const p=cache[key][0];const lv=!!p&&p.mate==null&&fv-p.v<=LEVEL;if(!lv)amb++;return {u:lv?nm:first,how:' [the answer named in the spec, '+san(g1,nm)+' '+(p?(-p.v).toFixed(2):'?')+(lv?', is level with':', IS WORSE than')+' the first choice, '+san(g1,first)+' '+(-fv).toFixed(2)+' for him]'};}
    if(spec.toward){const key=E.toFEN(g1)+'|'+D+'|toward '+spec.toward;if(!cache[key]){cache[key]=await stepTo(sf,g1,spec.toward,first,fv==null?(-100):fv,D);fs.writeFileSync(cf,JSON.stringify(cache));}const u=cache[key];return {u,how:u===first?'':' [his king comes nearer, no worse than the first choice '+san(g1,first)+']'};}
    const have=PREF.filter(u=>E.uciToMove(g1,u));if(!have.length||have.includes(first)||fv==null)return {u:first,how:''};const key=E.toFEN(g1)+'|'+D+'|only '+have.join(',');
    if(!cache[key]){cache[key]=await sf.go(E.toFEN(g1),{depth:D,multipv:1,searchmoves:have});fs.writeFileSync(cf,JSON.stringify(cache));}const p=cache[key][0];
    if(p&&p.mate==null&&fv-p.v<=LEVEL)return {u:p.m,how:' [level with the first choice: '+san(g1,p.m)+' '+(-p.v).toFixed(2)+', '+san(g1,first)+' '+(-fv).toFixed(2)+' for him]'};return {u:first,how:p?' ['+san(g1,p.m)+' is worse: '+(p.mate!=null?'mate':(-p.v).toFixed(2))+' for him against '+(-fv).toFixed(2)+']':''};};
  const node=async(mv,depth)=>{const g=E.turnAt(T,mv);const legal=E.getLegal(g).filter(m=>!m.promo||m.promo==='q');const fen=E.toFEN(g);const key=mv.join(' ');
    /* slips: the depth at which the moves that are refused, and their answers, are read; the best six are read at the full depth and decide what is kept and how clear it is */
    const SD=spec.slips&&legal.length>6?spec.slips:0;let r=await search(fen,SD?6:Math.min(legal.length,60));if(SD){const all=await search(fen,Math.min(legal.length,60),SD);r=[...r,...all.filter(x=>!r.some(y=>y.m===x.m)).map(x=>({...x,v:Math.min(x.v,r[r.length-1].v)}))];}r=r.filter(x=>!/^.{4}[rbn]$/.test(x.m));   /* the app makes a queen of a pawn on its last step */const best=r[0].v;let kept=r.filter(x=>x.v>=best-BAND||(spec.keep!=null&&x.v>=spec.keep));const forced=spec.force&&spec.force[key];if(forced)kept=r.filter(x=>forced.includes(x.m));const ord=spec.first&&spec.first[key];if(ord)kept.sort((p,q)=>(ord.indexOf(p.m)<0?99:ord.indexOf(p.m))-(ord.indexOf(q.m)<0?99:ord.indexOf(q.m)));
    const rest=r.filter(x=>!kept.includes(x));const low=Math.min(...kept.map(x=>x.v)),next=rest.length?rest[0].v:-999;const clear=low-next>=GAP;if(!clear)amb++;
    say('POSITION after ['+(mv.map((u,i)=>san(E.turnAt(T,mv.slice(0,i)),u)).join(' ')||'the start')+']  '+fen+'  depth '+D+(SD?' (the best six; the others at depth '+SD+')':'')+', '+legal.length+' moves'+(forced?'  (the moves kept are NAMED in the spec)':''));
    say('  kept: '+kept.map(x=>san(g,x.m)+' '+x.v.toFixed(2)).join(', ')+'   next: '+(rest[0]?san(g,rest[0].m)+' '+rest[0].v.toFixed(2):'none')+'   margin '+(low-next).toFixed(2)+(clear?'':'   AMBIGUOUS: under '+GAP));
    const n={m:{}};
    for(const x of kept){const m=E.uciToMove(g,x.m);const g1=E.makeMove(g,m);if(goal(g1)){n.m[x.m]=1;say('  '+san(g,x.m)+' '+x.v.toFixed(2)+': THE GOAL');continue;}
      const an=x.pv[1]?await answer(g1,x.pv[1],x.mate!=null?null:-x.v,[...mv,x.m].join(' ')):{u:null,how:''},ru=an.u;const rm=ru&&E.uciToMove(g1,ru);if(!rm){say('  '+san(g,x.m)+': NO REPLY in the engine line');amb++;continue;}const g2=E.makeMove(g1,rm);
      if(goal(g2)){n.m[x.m]=ru;say('  '+san(g,x.m)+' '+x.v.toFixed(2)+', reply '+san(g1,ru)+an.how+': THE GOAL');continue;}
      if(depth+1>=MAX){say('  '+san(g,x.m)+' '+x.v.toFixed(2)+', reply '+san(g1,ru)+an.how+': NO GOAL within '+MAX+' moves');amb++;continue;}
      say('  '+san(g,x.m)+' '+x.v.toFixed(2)+', reply '+san(g1,ru)+an.how+': on');const sub=await node([...mv,x.m,ru],depth+1);n.m[x.m]=Object.assign({r:ru},sub);}
    /* the slips */
    const reps={};const lines=[];for(const x of rest){const m=E.uciToMove(g,x.m);const w=E.wrongWhy(g,m);const g1=E.makeMove(g,m);const an=(x.pv[1]&&!w)?await answer(g1,x.pv[1],x.mate!=null?null:-x.v,[...mv,x.m].join(' '),SD||D):{u:x.pv[1],how:''},ru=an.u;const ok=!!ru&&!!E.uciToMove(g1,ru);
      if(w){lines.push(san(g,x.m)+' '+(x.mate!=null?'#'+x.mate:x.v.toFixed(2))+' board: '+w.text);continue;}if(!ok){lines.push(san(g,x.m)+' '+x.v.toFixed(2)+' NO REPLY');amb++;continue;}
      (reps[ru]=reps[ru]||[]).push(x.m);lines.push(san(g,x.m)+' '+(x.mate!=null?'#'+x.mate:x.v.toFixed(2))+' reply '+san(g1,ru)+an.how);}
    const top=Object.keys(reps).sort((a,b)=>reps[b].length-reps[a].length)[0];if(top){n.x=top;const w={};for(const ru of Object.keys(reps)){const wd=spec.words&&(spec.words[key+'|'+ru]!=null?spec.words[key+'|'+ru]:spec.words[ru]);if(wd)w[ru]=wd;}if(Object.keys(w).length)n.w=w;const o={};for(const ru of Object.keys(reps))if(ru!==top)for(const u of reps[ru])o[u]=ru;if(Object.keys(o).length)n.o=o;}
    /* the default reply must be a legal move after every slip that uses it */
    say('  slips: '+lines.join('; '));
    return n;};
  const book=await node([],0);sf.close();
  const js=(n)=>'{'+[n.r?"r:'"+n.r+"'":null,'m:{'+Object.keys(n.m).map(u=>u+':'+(n.m[u]===1?1:typeof n.m[u]==='string'?"'"+n.m[u]+"'":js(n.m[u]))).join(',')+'}',n.x?"x:'"+n.x+"'":null,n.o?'o:{'+Object.keys(n.o).map(u=>u+":'"+n.o[u]+"'").join(',')+'}':null,n.w?'w:{'+Object.keys(n.w).map(u=>u+":'"+n.w[u].replace(/['\u2019]/g,'\\u2019')+"'").join(',')+'}':null].filter(Boolean).join(',')+'}';
  say(amb?('NOT WRITTEN: '+amb+' place(s) to settle'):('TABLE  book:'+js(book)));
  fs.writeFileSync(process.argv[2].replace(/\.json$/,'')+'.record.txt',out.join('\n')+'\n');})();
