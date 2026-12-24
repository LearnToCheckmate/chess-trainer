'use strict';
// gates/drive/strategy-turn.js - WHAT EVERY GATE OF A STRATEGY TURN NEEDS: the node lines, the engine's lines and the screen lines of 'an idea ends with your turn', shared by gate 585 (batch 18 TS12, the first
// five ideas), gate 586 (TS13, seven more) and the gate of the last six (TS14). Taken out of gate 585 on 24 Dec 2026 (batch 18 #557, B14), its lines as B21 and B14 wrote them; what each line asks is in 585's header.
//
// HOW AN IDEA GETS ITS TURN
//  1. THE START is a row of STRAT_TURN in chess.jsx, keyed by the idea's number: {fen, head, say, goal, hint, won, and kpk:1 or book:{...}}. White is to play. The bubble says 'Your turn: '+head, then say; goal is one
//     line of at most about 28 letters (it must stand whole at 320 wide); hint and won are a sentence or two.
//  2. WHO JUDGES A MOVE. A king and a pawn against a king: kpk:1, the app's exact table (sq:1 where a slip is best told by the pawn's square). Anything else: book, a table made by
//     claude/agents/ts12/tools/mkbook.js from a spec {n, fen, goal, depth:18, max, words:{a reply: what it does}, prefer, first, force}: every legal move of every position he can reach is scored by the repository's
//     Stockfish, the moves within 0.75 of the best are kept, the next one must be a pawn worse (else it prints AMBIGUOUS and no table: change the start), each other move gets the reply that punishes it.
//  3. A GOOD START: two moves at some point keep the goal (the job asks for two good lines), the next best plan is a pawn or more worse, and the other side's answer to each kept move is its own best. Try starts at
//     depth 13 to 15 first; keep the .record.txt that mkbook writes beside the spec in claude/agents/ts12/tables/ - it is the job's record.
//  4. THE GOAL is what the board shows at the end; mkbook's goal() and the gate's goals() say the same thing in code.
//  5. THE GATE: give this file {gate, code, words, ideas, keep, goals, says, claims}. claims: at least four a turn, [which words, a pattern of them, a predicate over (start, turn, idea)] - every sentence that says something
//     of the board. says: for each kind of words in the table's w, [a key, its pattern, its name in the log, a function of the position after the reply that gives '' or what is wrong].
//  6. A break or two for the proof file, the story row, and the header of the gate.
const L=require('../lib');const D=require('./lesson');const E=require('../engine-extract');const fs=require('fs');const path=require('path');const crypto=require('crypto');const {spawn}=require('child_process');
const {READ,same,byName,pt,shots,launch,sqOf,bubble}=require('./bubble');
const ROOT=path.join(__dirname,'..','..');const APP=process.env.CT_APP||path.join(ROOT,'app.js');

module.exports=(O)=>{
const TC='TC-'+O.code,ALL=O.ideas,WORDS=O.words;
const csv=(k)=>(process.env[k]||'').split(',').filter(Boolean);const ONLYB=csv('CT_G'+O.gate+'_BLOCKS'),ONLYG=csv('CT_G'+O.gate+'_GEOS'),ONLYI=csv('CT_G'+O.gate+'_IDEAS').map(Number);
const IDEAS=ALL.filter(n=>!ONLYI.length||ONLYI.includes(n));const shot=shots(process.env['CT_G'+O.gate+'_SHOTS']||'');
const INS='0,21,47,47';const ALLG=[{k:'kunal761',geo:'kunal761'},{k:'w375h667',geo:'w375h667'},{k:'se',geo:'se'},{k:'w320h520',geo:'w320h520'},{k:'side-ins',geo:'w812h375',ins:INS,side:true},{k:'tablet',geo:'w820h1180',card:true},
  /* the two shorter upright iPads (his A on question 324): their card has no room for the row of the two tabs, so the pair stands in the top row in place of the title */
  {k:'ipad810',geo:'w810h1080',card:true,pair:true},{k:'ipad768',geo:'w768h1024',card:true,pair:true}];
const esc=(s)=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const norm=(s)=>String(s||'').replace(/\s+/g,' ').trim();const flat=(s)=>String(s||'').replace(/\s+/g,'');
const TT=E.STRAT_TURN||{},STR=E.STRAT||[];const turn=(n)=>TT[n]||null;let _tb=null;const tb=(T)=>T&&T.kpk?(_tb||(_tb=E.kpkNow())):null;
const sq=(r,c)=>'abcdefgh'[c]+(8-r);const rc=(s)=>[8-(+s[1]),'abcdefgh'.indexOf(s[0])];
const sanOf=(g,u)=>{const m=g&&E.uciToMove(g,u);return m?E.makeMove(g,m).history.slice(-1)[0].san:null;};
const legalQ=(g)=>E.getLegal(g).filter(m=>!m.promo||m.promo==='q');   /* on the screen a pawn on its last step is a queen */
/* every move of the position after the moves mv, judged - kept for the run, a map a turn (B10's measurement, 24 Dec 2026: one move of a middlegame costs the judge about 30 ms, wrongWhy trying every reply for a mate, and the
   lines ask for the same positions again and again). Nobody changes what it returns: a caller that sorts, sorts a copy */
const _ja=new WeakMap();const judgeAll=(T,mv)=>{let m=_ja.get(T);if(!m)_ja.set(T,m=new Map());const k=mv.join(' ');if(!m.has(k))m.set(k,judgeNow(T,mv));return m.get(k);};
const judgeNow=(T,mv)=>{const g=E.turnAt(T,mv);const acc=[],no=[];if(g)for(const m of legalQ(g)){const j=E.turnJudge(T,tb(T),mv,m);if(j.ok)acc.push(j);else no.push({u:E.turnUci(m),san:sanOf(g,E.turnUci(m)),head:j.head,body:j.body,to:j.to});}return {g,acc,no};};
/* one line of a turn through the shipped judge. other: leave the line Show me plays at the first position where another move keeps the goal */
const playLine=(T,other,max)=>{let mv=[],left=false;const sans=[];for(let i=0;i<(max||40);i++){const {g,acc}=judgeAll(T,mv);if(!g||!acc.length)return {mv,sans,done:false,why:'no move keeps the goal after '+(sans.join(' ')||'the start')};
    const show=E.turnShow(T,tb(T),mv);let j=acc.find(x=>x.u===show);if(!j)return {mv,sans,done:false,why:'the move Show me plays ('+show+') is refused'};
    if(other&&!left&&acc.length>1){j=acc.filter(x=>x.u!==show).sort((p,q)=>(p.u<q.u?-1:1))[0];left={at:i,u:j.u,shown:show};}
    sans.push(sanOf(g,j.u));mv=[...mv,j.u];
    if(j.reply){const g2=E.turnAt(T,mv);if(!g2||!E.uciToMove(g2,j.reply))return {mv,sans,done:false,why:'the reply '+j.reply+' is no legal move after '+sans.join(' ')};sans.push(sanOf(g2,j.reply));mv=[...mv,j.reply];}
    if(j.done)return {mv,sans,done:true,n:i+1,left};}
  return {mv,sans,done:false,why:'no goal in '+(max||40)+' moves',left};};
/* the reply a slip's sentence names: '<Side> plays <move>...' or the board's own reason '(<move>)' / '<move> takes back' / 'the rook on a8 takes back' (that piece's move, read off the board after the slip) */
const named=(no,T,mv)=>{const b=no.head+' '+no.body;let m=/(?:Black|White) plays (\S+?)(?:[:,.]| and |$)/.exec(b);if(m)return m[1];m=/\(([^()\s]+)\)/.exec(b);if(m)return m[1];m=/: (\S+) takes back/.exec(b);if(m&&!/^[a-h][1-8]$/.test(m[1]))return m[1];const w=/the \w+ on ([a-h][1-8]) takes back/.exec(b);if(w&&T){const g=E.turnAt(T,[...mv,no.u]);const z=g&&E.getLegal(g).find(y=>sq(y.fr,y.fc)===w[1]&&y.tr===no.to[0]&&y.tc===no.to[1]);return z?sanOf(g,E.turnUci(z)):null;}return m?m[1]:null;};
const replySans=(T,mv,u)=>{const g=E.turnAt(T,[...mv,u]);return g?E.getLegal(g).map(m=>sanOf(g,E.turnUci(m))):[];};
/* the nearest position of a turn with a move to refuse, and the slip played there: at the start where there is one, else down the line Show me plays, else down the other line */
const slipOf=(T)=>{for(const other of [false,true]){const ln=playLine(T,other);for(let k=0;k<=ln.mv.length;k+=2){const mv=ln.mv.slice(0,k);const {no}=judgeAll(T,mv);const pick=no.filter(x=>named(x,T,mv)).sort((p,q)=>(p.u<q.u?-1:1))[0];if(pick)return {mv,...pick,reply:named(pick,T,mv)};}}return null;};
/* the whole of a turn: every position reached by moves that keep the goal (read once a turn, kept) */
const _wh=new Map();const whole=(T)=>{if(!_wh.has(T))_wh.set(T,walkAll(T));return _wh.get(T);};
const walkAll=(T)=>{const seen=new Set(),q=[[]],bad=[];let acc=0,no=0,ends=0,dead=0,far=0,unsaid=0,soft=0,ans=0;const goals=[];
  while(q.length){const mv=q.shift();const {g,acc:A,no:N}=judgeAll(T,mv);if(!g){bad.push('no position after '+mv.join(' '));continue;}const key=E.toFEN(g).split(' ').slice(0,2).join(' ');if(seen.has(key))continue;seen.add(key);
    if(!A.length){dead++;bad.push('nothing keeps the goal at '+key);continue;}acc+=A.length;no+=N.length;
    for(const x of N){const r=named(x,T,mv);const stale=/is stalemate/.test(x.head);if(stale?E.getStatus(E.turnAt(T,[...mv,x.u]))!=='stalemate':(!r||!replySans(T,mv,x.u).includes(r))){unsaid++;if(bad.length<6)bad.push(x.san+' at '+key+': "'+x.head+' '+x.body+'"');}}
    {let m2=mv.slice(),ok=false;for(let i=0;i<40&&!ok;i++){const u=E.turnShow(T,tb(T),m2);const j=u&&judgeAll(T,m2).acc.find(x=>x.u===u);if(!j)break;m2=[...m2,j.u];if(j.reply)m2=[...m2,j.reply];ok=j.done;}if(!ok){far++;if(bad.length<6)bad.push('Show me does not reach the goal from '+key);}}
    for(const j of A){if(j.reply){ans++;if(T.kpk){const ng=E.turnAt(T,[...mv,j.u]);const v=E.getLegal(ng).map(x=>({u:E.turnUci(x),v:E.kpkPlies(tb(T),E.makeMove(ng,x))}));const got=(v.find(x=>x.u===j.reply)||{}).v;if(!(got<255&&got===Math.max(...v.map(x=>x.v)))){soft++;if(bad.length<6)bad.push('the answer '+j.reply+' at '+key+' after '+j.u+' lasts '+got+' of '+Math.max(...v.map(x=>x.v)));}}}   /* on the exact table: the king's answer is one of those that hold out longest */
      if(j.done){ends++;goals.push([...mv,j.u,...(j.reply?[j.reply]:[])]);}else q.push([...mv,j.u,j.reply]);}}
  return {n:seen.size,acc,no,ends,dead,far,unsaid,soft,ans,bad,goals};};
/* the board's own facts, computed here */
const men=(g)=>{const o={w:[],b:[]};g.board.forEach((row,r)=>row.forEach((p,c)=>{if(p)o[p.c].push({t:p.t,r,c});}));return o;};
const find=(g,c,t)=>men(g)[c].filter(p=>p.t===t);
const cheb=(a,b)=>Math.max(Math.abs(a.r-b.r),Math.abs(a.c-b.c));
const inSquare=(g)=>{const p=find(g,'w','p')[0],k=find(g,'b','k')[0];if(!p||!k)return null;const n=p.r===6?5:p.r;return Math.max(k.r,Math.abs(k.c-p.c))<=n;};   /* White to move: the king's distance to the queening square is no more than the pawn's moves to it */
const facing=(g)=>{const a=find(g,'w','k')[0],b=find(g,'b','k')[0];return (a.c===b.c&&Math.abs(a.r-b.r)===2)||(a.r===b.r&&Math.abs(a.c-b.c)===2);};
const VALS={p:1,n:3,b:3,r:5,q:9,k:0};const material=(g)=>{const m=men(g);return m.w.reduce((s,p)=>s+VALS[p.t],0)-m.b.reduce((s,p)=>s+VALS[p.t],0);};
const asBlack=(g)=>({...g,turn:'b',ep:null});   /* the same board with the other side to move: what it threatens */
const H={};
const mainEnd=(T)=>{const ln=playLine(T,false);return ln.done?E.turnAt(T,ln.mv):null;};
const pushes=(T)=>{let mv=[];for(let i=0;i<8;i++){const {g,acc}=judgeAll(T,mv);const j=acc.find(x=>{const [r,c]=rc(x.u);return g.board[r][c].t==='p';});if(!j)return false;if(j.done)return true;mv=[...mv,j.u,j.reply];}return false;};
const ends=(T)=>whole(T).goals.map(mv=>E.turnAt(T,mv));   /* every position in which the turn reaches its goal */
const bearsN=(a,b)=>{const x=Math.abs(a.r-b.r),y=Math.abs(a.c-b.c);return (x===1&&y===2)||(x===2&&y===1);};
/* a line piece bears on a square: the row, the file or the diagonal between them is empty */
const bearsL=(g,a,b,diag)=>{const dr=Math.sign(b.r-a.r),dc=Math.sign(b.c-a.c);const line=a.r===b.r||a.c===b.c;if(diag?Math.abs(a.r-b.r)!==Math.abs(a.c-b.c):!line)return false;if(a.r===b.r&&a.c===b.c)return false;for(let r=a.r+dr,c=a.c+dc;r!==b.r||c!==b.c;r+=dr,c+=dc)if(g.board[r][c])return false;return true;};
const at=(s)=>{const [r,c]=rc(s);return {r,c};};const is=(g,s,c,t)=>{const [r,k]=rc(s);const p=g.board[r][k];return !!p&&p.c===c&&p.t===t;};
/* no black pawn can ever attack the square (its two neighbour files hold none that could still walk to the rank above it) */
const never=(g,s)=>{const q=at(s);return !find(g,'b','p').some(p=>{if(Math.abs(p.c-q.c)!==1||p.r>q.r-1)return false;for(let r=p.r+1;r<=q.r-1;r++)if(g.board[r][p.c]&&g.board[r][p.c].c==='w'&&g.board[r][p.c].t==='p')return false;return true;});};
Object.assign(H,{E,rc,sq,men,find,cheb,inSquare,facing,material,asBlack,judgeAll,playLine,slipOf,whole,mainEnd,pushes,ends,bearsN,bearsL,at,is,never,turn});
/* a table turn's goal on the board, one predicate an idea; 'Get your knight to d4' reads its square from its own words */
const GOAL=O.goals?O.goals(H):{};
const goalOf=(n,T)=>{if(GOAL[n])return GOAL[n];const m=/knight to ([a-h][1-8])/.exec(T.goal||'');if(m){const [r,c]=rc(m[1]);return (g)=>{const p=g.board[r][c];return !!p&&p.c==='w'&&p.t==='n';};}return null;};
const CLAIMS=O.claims(H);   /* a sentence's claim about the turn's position: [which words, the claim's own words, the predicate over (the start, the turn, its number)] */
/* what a refusal's sentence says of the board: [its key, its words, its name in the log, the question asked of the position after the reply (g2) and before it (g1): '' when it is so, else what is wrong] */
const SAYS=[['stale',/is stalemate/,'stalemate',(g2,g1)=>E.getStatus(g1)==='stalemate'?'':'not stalemate'],
  ['queen',/takes the queen/,'take the queen',(g2)=>g2&&!find(g2,'w','q').length?'':'the queen stands'],
  ['pawn',/takes the pawn/,'take the pawn',(g2)=>g2&&!find(g2,'w','p').length?'':'the pawn stands'],
  ['square',/inside the pawn\u2019s square/,'inside the square',(g2)=>g2&&inSquare(g2)===true?'':'the king is outside the square'],
  ['opp',/takes the opposition/,'take the opposition',(g2)=>g2&&facing(g2)?'':'the kings do not face each other with one square between'],
  ...(O.says?O.says(H):[]),
  ['plain',/with best play it is a draw/,'a draw with best play (the engine block reads one)',()=>'']];
/* the idea on which leaving and coming back is read: the one asked for, else the last of a run that leaves it out */
const KEEP=IDEAS.includes(O.keep)?O.keep:IDEAS[IDEAS.length-1];
const rows=()=>{const P='the judge: ';const src=fs.readFileSync(APP,'utf8');
  console.log('     bundle: '+APP+'  md5 '+crypto.createHash('md5').update(src).digest('hex').slice(0,12)+'   rules: chess.jsx md5 '+E.SOURCE_MD5);
  {const bad=[];for(const n of ALL){const T=turn(n);if(!T){bad.push(n+' has no turn');continue;}let g=null;try{g=E.fromFEN(T.fen);}catch(e){}
      const ok=!!g&&find(g,'w','k').length===1&&find(g,'b','k').length===1&&!E.isInCheck(g.board,g.turn==='w'?'b':'w')&&E.getLegal(g).length>0;if(!ok)bad.push(n+': no legal start ('+T.fen+')');
      for(const k of ['head','say','goal','hint','won'])if(typeof T[k]!=='string'||T[k].length<8)bad.push(n+': no '+k);if(!T.kpk&&!(T.book&&T.book.m))bad.push(n+': neither the exact table nor a table of its own');
      if(!src.includes(T.fen))bad.push(n+': its start is not in the bundle');if(!STR[n-1])bad.push(n+': no such idea');}
    L.say(bad.length===0&&STR.length===18,P+TC+'a DENOMINATOR the '+WORDS+' '+ALL.join(', ')+' have a turn with a legal start, the bubble\'s words, a goal line, a hint and the words at the goal, and the bundle carries each'+(bad.length?'; NOT '+bad.join('; '):'')+' ('+ALL.map(n=>n+' '+(turn(n)?(turn(n).kpk?'on the exact table':'on its own table')+', "'+turn(n).goal+'"':'-')).join('; ')+')',bad);}
  for(const n of IDEAS){const T=turn(n),Q=P+'idea '+n+' ('+(STR[n-1]?STR[n-1].title:'?')+'): ';if(!T){L.say(false,Q+TC+'b no turn to play',null);continue;}
    const a=playLine(T,false),b=playLine(T,true);
    L.say(a.done&&b.done&&!!b.left&&a.mv.join(' ')!==b.mv.join(' '),Q+TC+'b played to its goal twice: along the line Show me plays, '+(a.done?a.sans.join(' ')+' ('+a.n+' moves)':'NOT REACHED - '+a.why)+'; and along another good one, '+(b.done?b.sans.join(' ')+(b.left?' (leaving it at move '+(b.left.at+1)+')':' - THE SAME LINE: no position has a second move that keeps the goal'):'NOT REACHED - '+b.why),{a:a.mv,b:b.mv});
    const s=slipOf(T);const legal=s?replySans(T,s.mv,s.u):[];
    L.say(!!s&&legal.includes(s.reply)&&s.head.length>4&&s.body.length>4,Q+TC+'c a slip'+(s?(s.mv.length?' after '+s.mv.map((u,i)=>sanOf(E.turnAt(T,s.mv.slice(0,i)),u)).join(' '):' at the start')+', '+s.san+': "'+s.head+' '+s.body+'" - the reply it names, '+s.reply+', is '+(legal.includes(s.reply)?'a legal move there':'NO LEGAL MOVE there'):': NONE FOUND - no position on its two lines has a move to refuse with a reply to name'),s);
    const w=whole(T);
    L.say(w.n>0&&w.ends>0&&w.dead===0&&w.far===0&&w.unsaid===0&&w.soft===0&&w.bad.length===0,Q+TC+'d the whole turn: '+w.n+' positions he can reach, '+w.acc+' moves that keep the goal, '+w.no+' refused, the goal reached at '+w.ends+' ends; '+w.dead+' positions with no move that keeps it, '+w.far+' from which Show me does not reach the goal, '+w.unsaid+' refusals whose named reply is no legal move'+(T.kpk?'; of '+w.ans+' answers of the king '+w.soft+' that do not hold out as long as he can':'')+(w.bad.length?'; '+w.bad.slice(0,3).join('; '):''),w.bad);
    /* e: what the sentences of every refusal say of the board */
    {const bad=[];const said={};const seen=new Set(),q=[[]];const gf=T.kpk?null:goalOf(n,T);let ends=0;
      while(q.length){const mv=q.shift();const {g,acc,no}=judgeAll(T,mv);if(!g)continue;const key=E.toFEN(g).split(' ').slice(0,2).join(' ');if(seen.has(key))continue;seen.add(key);
        for(const x of no){const t=x.head+' '+x.body;const g1=E.turnAt(T,[...mv,x.u]);const r=named(x,T,mv);const m=r&&E.getLegal(g1).find(y=>sanOf(g1,E.turnUci(y))===r);const g2=m?E.makeMove(g1,m):null;const w=[];
          const S=SAYS.find(z=>z[1].test(t));const k=S?S[0]:'board';said[k]=(said[k]||0)+1;if(S){let why='not read';try{why=S[3](g2,g1,x);}catch(e){why='not read: '+String(e&&e.message||e).slice(0,60);}if(why)w.push(why);}
          if(w.length&&bad.length<5)bad.push(x.san+': "'+t+'" - '+w.join(', '));}
        for(const j of acc){const m2=[...mv,j.u,...(j.reply?[j.reply]:[])];if(j.done){ends++;const e=E.turnAt(T,m2);if(T.kpk?!(find(e,'w','q').length===1&&!E.getLegal(e).some(y=>e.board[y.tr][y.tc])&&E.getStatus(e)!=='stalemate'):!(gf&&gf(e))){if(bad.length<5)bad.push('the goal is not on the board after '+m2.join(' '));}}else q.push(m2);}}
      L.say(bad.length===0&&ends>0&&(T.kpk||!!gf),Q+TC+'e what its refusals say of the board is true of it ('+Object.keys(said).map(k=>said[k]+' '+(SAYS.find(z=>z[0]===k)||[0,0,'by the board\'s own reason or the reply alone'])[2]).join(', ')+'), and the goal "'+T.goal+'" is on the board at each of its '+ends+' ends'+(bad.length?'; NOT '+bad.join('; '):''),bad);}
    /* f: the claims of its sentences */
    {const C=CLAIMS[n]||[];const g=E.fromFEN(T.fen);const bad=[];for(const [k,re,fn] of C){let ok=false;try{ok=re.test(T[k])&&fn(g,T,n)===true;}catch(e){ok=false;}if(!ok)bad.push(k+' "'+String(re).slice(1,48)+'"'+(re.test(T[k]||'')?' DOES NOT HOLD':' IS NOT IN ITS WORDS'));}
      L.say(C.length>=4&&bad.length===0,Q+TC+'f '+C.length+' claims of its sentences hold on its position'+(bad.length?'; NOT '+bad.join('; '):'')+(C.length<4?' - FEWER THAN FOUR CLAIMS ARE WRITTEN FOR IT':''),bad);}
  }};

/* the repository's own Stockfish, one thread, a fixed depth: the best n moves of a position, mover's view (as gate 496's best3) */
const bestN=(fen,n,depth)=>new Promise((done)=>{const p=spawn('node',[path.join(ROOT,'stockfish-18-lite-single.js')],{cwd:ROOT});let buf='',ls=[],to=null;
  const end=()=>{clearTimeout(to);try{p.kill();}catch(e){}done(ls.filter(Boolean).map(l=>{const s=/score (cp|mate) (-?\d+)/.exec(l),v=/ pv (\S+)/.exec(l);return {m:v[1],mate:s[1]==='mate'?+s[2]:null,v:s[1]==='mate'?(+s[2]>0?100:-100):(+s[2])/100};}));};to=setTimeout(end,120000);
  p.on('error',end);p.stdout.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\n'))>=0){const l=buf.slice(0,i).trim();buf=buf.slice(i+1);if(l==='uciok'){p.stdin.write('setoption name Threads value 1\nsetoption name MultiPV value '+n+'\nposition fen '+fen+'\ngo depth '+depth+'\n');}else if(/^info .* pv /.test(l)){const m=/multipv (\d+)/.exec(l);ls[(m?+m[1]:1)-1]=l;}else if(/^bestmove/.test(l))end();}});p.stdin.write('uci\n');});
/* the nearest position of a turn that has both a move that keeps the goal and a move to refuse */
const forkOf=(T)=>{for(const other of [false,true]){const ln=playLine(T,other);for(let k=0;k<=ln.mv.length;k+=2){const mv=ln.mv.slice(0,k);const J=judgeAll(T,mv);if(J.acc.length&&J.no.length)return {mv,...J};}}return null;};
const engine=async()=>{const P='the engine: ';const show=(x)=>x.m+' '+(x.mate!=null?'mate in '+x.mate:x.v.toFixed(2));
  for(const n of IDEAS){const T=turn(n),Q=P+'idea '+n+' ('+(STR[n-1]?STR[n-1].title:'?')+'): ';const F=T&&forkOf(T),s=T&&slipOf(T);if(!T||!F||!s){L.say(false,Q+TC+'g no position of its turn has both a move that keeps the goal and a move to refuse',null);continue;}
    const depth=T.kpk?26:18,fen=E.toFEN(F.g),A=F.acc.map(x=>x.u);const r=await bestN(fen,A.length+1,depth);const top=r.slice(0,A.length),next=r[A.length];
    const setOk=top.length===A.length&&top.every(x=>A.includes(x.m)),low=top.length?Math.min(...top.map(x=>x.v)):-999;
    const clear=!!next&&(T.kpk?(low>=2&&next.v<=0.5):(low-next.v>=1));
    /* the slip, then the reply its sentence names: the engine's reading for the learner, who is to move again */
    const g1=E.turnAt(T,[...s.mv,s.u]);const rm=g1&&E.getLegal(g1).find(y=>sanOf(g1,E.turnUci(y))===s.reply);const g2=rm?E.makeMove(g1,rm):null;const mated=!!g2&&E.getStatus(g2)==='checkmate';const after=(g2&&!mated)?(await bestN(E.toFEN(g2),1,depth))[0]:null;
    const kept=(await bestN(E.toFEN(E.turnAt(T,s.mv)),1,depth))[0];   /* the best there is where the slip was played */
    const gone=mated||!!after&&!!kept&&(T.kpk?(Math.abs(after.v)<=0.5&&kept.v>=2):(kept.v-after.v>=1));
    /* 'the other side defends as well as it can', on a turn's own table (the exact table's answers are read in d): the score after each kept move's answer is not better for him than the engine held before it; a game won by 4 or more before it is won whatever the answer, and there the size of the score says nothing */
    const soft=[],said=[];if(!T.kpk)for(const a of F.acc)if(a.reply){const before=(r.find(x=>x.m===a.u)||{}).v,g3=E.turnAt(T,[...F.mv,a.u,a.reply]);const w=g3?(await bestN(E.toFEN(g3),1,depth))[0]:null;if(!w||before==null){soft.push(a.u+' '+a.reply+' not read');continue;}said.push(a.u+' '+a.reply+' '+before.toFixed(2)+' then '+w.v.toFixed(2));if(w.v-before>0.6&&before<4)soft.push(a.u+' '+a.reply+' gives him '+(w.v-before).toFixed(2));}
    L.say(setOk&&clear&&gone&&soft.length===0,Q+TC+'g at '+fen+' (depth '+depth+') the '+A.length+' move'+(A.length>1?'s':'')+' that keep'+(A.length>1?'':'s')+' the goal ('+A.join(', ')+') '+(setOk?'are':'ARE NOT')+' the engine\'s best - '+r.map(show).join(', ')+' - '+(clear?'clear of':'NOT CLEAR OF')+' the next; after the slip '+s.san+' and '+s.reply+(mated?' he is checkmated':' the engine reads '+(after?show(after):'nothing'))+' where it read '+(kept?show(kept):'nothing')+' before: the goal is '+(gone?'gone':'NOT GONE')+(T.kpk?'':'; Black\'s answer to each move that keeps the goal gives nothing away ('+(said.join(', ')||'none is answered there')+')'+(soft.length?' BUT '+soft.join('; '):'')),{r,after,kept,soft});}};

/* ── the screen ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────── */
/* the 64 squares as drawn: a picture a piece, '' an empty square (gate 496's reading) */
const PICS=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>100).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];if(!g)return null;
  return [...g.children].slice(0,64).map(c=>{const i=c.querySelector('img');return {k:i?Math.round(i.getBoundingClientRect().width/c.getBoundingClientRect().width*1000)/1000:null /* the piece's size, in squares */,p:i?i.getAttribute('src'):((c.textContent||'').replace(/[a-h1-8\s]/g,'')||''),bg:getComputedStyle(c).backgroundColor,ring:/inset/.test(getComputedStyle(c).boxShadow||''),dot:[...c.children].some(x=>x.getAttribute('aria-hidden')==='true'&&getComputedStyle(x).borderRadius==='50%')};});};
const fenA=(f)=>{const o=[];for(const c of f.split(' ')[0]){if(c==='/')continue;if(/\d/.test(c)){for(let k=0;k<+c;k++)o.push('');}else o.push(c);}return o;};
/* one picture stands for one piece, both ways, and every empty square is empty */
const fits=(pics,fen)=>{if(!pics||pics.length!==64)return 'no board of 64 squares';const a=fenA(fen),k={},v={};for(let i=0;i<64;i++){const x=pics[i].p;if(!!a[i]!==!!x)return (a[i]?'nothing drawn':'a piece drawn')+' on '+sq(Math.floor(i/8),i%8);if(a[i]){if(k[x]&&k[x]!==a[i])return 'one picture for two pieces';if(v[a[i]]&&v[a[i]]!==x)return 'two pictures for one piece';k[x]=a[i];v[a[i]]=x;}}return '';};
const samePics=(p,q)=>!!p&&!!q&&p.length===64&&q.length===64&&p.every((x,i)=>x.p===q[i].p);
/* a line of the page found by its words (not in a bubble): how many lines it is drawn on, whether each is whole inside every box that clips it, its type size, and whether it is on top there */
const LINE=(t)=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim();const own=e=>norm([...e.childNodes].filter(x=>x.nodeType===3||(x.nodeType===1&&x.hasAttribute('data-words'))/* batch 18 LS43: dots under a chess word */).map(x=>x.textContent).join(''));
  const shown=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none'||+c.opacity<0.05)return false;}return true;};
  const e=[...document.querySelectorAll('div,span')].find(x=>!x.closest('[role=dialog]')&&own(x)===norm(t)&&shown(x));if(!e)return null;const fs=parseFloat(getComputedStyle(e).fontSize);
  let ct=-1e9,cb=1e9;for(let x=e;x&&x!==document.documentElement;x=x.parentElement){const c=getComputedStyle(x);if(c.overflowY!=='visible'){const q=x.getBoundingClientRect();ct=Math.max(ct,q.top+(parseFloat(c.borderTopWidth)||0));cb=Math.min(cb,q.bottom-(parseFloat(c.borderBottomWidth)||0));}}
  /* its lines: the element's bare text, and the words in the one inline box that holds dotted chess words (LS43). The boxes of that box alone were never read: gate 586's red line of 24 Dec 2026, 'the task is CUT'
     on idea 2, whose task says 'open e-file', stood whole in the card - no line of it had been found */
  const rs=[];for(const c of e.childNodes){const box=c.nodeType===1&&c.hasAttribute('data-words');if(!box&&(c.nodeType!==3||!/\S/.test(c.data)))continue;const w=document.createTreeWalker(c,NodeFilter.SHOW_TEXT);let n=box?w.nextNode():c;
    while(n){if(/\S/.test(n.data)){const g=document.createRange();g.selectNodeContents(n);for(const q of g.getClientRects())if(q.width>0.5&&q.height>0.5)rs.push(q);}n=box?w.nextNode():null;}}
  const tops=[];for(const q of rs.slice().sort((x,y)=>x.top-y.top))if(!tops.length||q.top>tops[tops.length-1]+q.height*0.5)tops.push(q.top);const whole=rs.length>0&&rs.every(q=>{const it=q.top+(q.height-fs)/2,ib=q.bottom-(q.height-fs)/2;return it>=ct-0.6&&ib<=cb+0.6&&q.top>=0&&q.bottom<=innerHeight&&q.left>=0&&q.right<=innerWidth;});
  const f=rs[0],h=f?document.elementFromPoint(f.left+Math.min(20,f.width/2),f.top+f.height/2):null;return {lines:tops.length,whole,fs,hit:!!h&&(h===e||e.contains(h)),t:f?Math.round(f.top*10)/10:null,b:f?Math.round(f.bottom*10)/10:null};};
/* a tap found by its name: the room it takes round its own centre, its pill's words and type, whether the pill is whole inside the bubble (or the card) it stands in and over none of its words; how many
   lines its own words take, the room round them inside the pill, and how near the nearest word of the bubble comes to the pill */
const PILL=(name)=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim();const r1=v=>Math.round(v*10)/10;
  const shown=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none'||+c.opacity<0.05)return false;}return true;};
  const bt=[...document.querySelectorAll('button')].find(x=>shown(x)&&(x.getAttribute('aria-label')||'')===name);if(!bt)return null;const pill=bt.querySelector('span')||bt;const q=pill.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2;
  const hit=(x,y)=>{const h=document.elementFromPoint(x,y);return !!h&&(h===bt||bt.contains(h));};const walk=(dx,dy)=>{let k=0;while(k<120&&hit(cx+dx*(k+1)*0.5,cy+dy*(k+1)*0.5))k++;return k*0.5;};const met=hit(cx,cy);
  const box=bt.closest('[role=dialog]')||(()=>{for(let x=bt.parentElement;x&&x!==document.body;x=x.parentElement){const c=getComputedStyle(x);if(parseFloat(c.borderTopWidth)>0&&parseFloat(c.borderTopLeftRadius)>0)return x;}return null;})();const o=box?box.getBoundingClientRect():null;
  let over=0,near=999;if(box){const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!/\S/.test(n.data)||bt.contains(n)||(n.parentElement&&n.parentElement.closest('button')))continue;const g=document.createRange();g.selectNodeContents(n);for(const z of g.getClientRects())if(z.width>0.5&&z.height>0.5){near=Math.min(near,Math.max(q.left-z.right,z.left-q.right,q.top-z.bottom,z.top-q.bottom,0));if(z.left<q.right-0.5&&z.right>q.left+0.5&&z.top<q.bottom-0.5&&z.bottom>q.top+0.5)over++;}}}
  const wr=document.createRange();wr.selectNodeContents(pill);const wq=wr.getBoundingClientRect(),wn=new Set([...wr.getClientRects()].filter(z=>z.width>0.5).map(z=>Math.round(z.top))).size;
  return {says:norm(pill.textContent),fs:parseFloat(getComputedStyle(pill).fontSize),met,rw:met?r1(walk(-1,0)+walk(1,0)+0.5):0,rh:met?r1(walk(0,-1)+walk(0,1)+0.5):0,x:r1(cx),y:r1(cy),inBox:!!o&&q.left>=o.left-0.5&&q.right<=o.right+0.5&&q.top>=o.top-0.5&&q.bottom<=o.bottom+0.5&&q.top>=0&&q.bottom<=innerHeight,dialog:!!bt.closest('[role=dialog]'),over,near:r1(near),lines:wn,w:r1(q.width),h:r1(q.height),room:[r1(Math.min(wq.left-q.left,q.right-wq.right)),r1(Math.min(wq.top-q.top,q.bottom-wq.bottom))]};};
/* the button is a button: its words on one line with room round them, and the lesson's words clear of it [24 Dec 2026, the lead: it was 34 by 30 and its two lines touched its edges] */
const proper=(p)=>!!p&&p.lines===1&&p.room[0]>=6&&p.room[1]>=5&&p.near>=2&&p.h>=30,face=(p)=>p?('its face '+p.w+' by '+p.h+', the words on '+p.lines+(p.lines===1?' line':' LINES')+' with '+p.room.join(' and ')+' round them, '+p.near+' from the nearest word of the lesson'):'no button';
/* on an upright iPad: how much of the card is hidden, its type and its fade; the two tabs - where they stand, which one is lit, what a finger reaches of them - whether the title is in the top row, and the board */
const PAIR=()=>{const r1=v=>Math.round(v*10)/10;const norm=s=>(s||'').replace(/\s+/g,' ').trim();const B=['Tactics','Strategy'].map(t=>[...document.querySelectorAll('button')].find(x=>norm(x.textContent)===t&&x.getBoundingClientRect().width>1)||null);if(!B[0]||!B[1])return null;
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>1).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0],bd=g.getBoundingClientRect(),back=[...document.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')==='Back').getBoundingClientRect();
  /* the card: the widest box with an edge of its own between the top row and the board */
  const card=[...document.querySelectorAll('div')].filter(e=>{const q=e.getBoundingClientRect(),c=getComputedStyle(e);return q.width>bd.width*0.6&&q.top>=back.bottom-1&&q.bottom<=bd.top+1&&parseFloat(c.borderTopWidth)>0&&parseFloat(c.borderTopLeftRadius)>0&&!e.closest('[role=dialog]');}).sort((p,q)=>q.getBoundingClientRect().height-p.getBoundingClientRect().height)[0]||null;
  const tabs=B.map(b=>{const q=b.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2;const hit=(x,y)=>{const h=(x>=0&&y>=0&&x<innerWidth&&y<innerHeight)?document.elementFromPoint(x,y):null;return !!h&&(h===b||b.contains(h));};let v=0,w=0;if(hit(cx,cy)){while(v<60&&hit(cx,cy-v-0.5))v+=0.5;let d=0;while(d<60&&hit(cx,cy+d+0.5))d+=0.5;v+=d;while(w<200&&hit(cx-w-0.5,cy))w+=0.5;let r=0;while(r<200&&hit(cx+r+0.5,cy))r+=0.5;w+=r;}
    return {box:[r1(q.left),r1(q.top),r1(q.width),r1(q.height)].join(' '),lit:b.getAttribute('aria-pressed')==='true',tap:[w,v],top:cy>back.top&&cy<back.bottom};});
  const title=[...document.querySelectorAll('div')].find(e=>/^(Tactics|Strategy)$/.test(norm(e.textContent))&&e.children.length===0&&e.getBoundingClientRect().top<back.bottom&&e.getBoundingClientRect().width>1);
  const mask=card?getComputedStyle(card).webkitMaskImage:'';return {tabs,title:title?norm(title.textContent):null,hidden:card?card.scrollHeight-card.clientHeight:null,fs:card?parseFloat(getComputedStyle(card).fontSize):null,fade:!!mask&&mask!=='none',board:[r1(bd.left),r1(bd.top),r1(bd.width),r1(bd.height)].join(' ')};};
/* the smallest type among the words of every open bubble and of the card that holds the goal line */
const MINFS=(t)=>{const shown=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none'||+c.opacity<0.05)return false;}return true;};
  const boxes=[...document.querySelectorAll('[role=dialog]')].filter(shown);const e=[...document.querySelectorAll('div,span')].find(x=>!x.closest('[role=dialog]')&&[...x.childNodes].some(n=>n.nodeType===3&&n.data.replace(/\s+/g,' ').trim()===t)&&shown(x));
  for(let x=e&&e.parentElement;x&&x!==document.body;x=x.parentElement){const c=getComputedStyle(x);if(parseFloat(c.borderTopWidth)>0&&parseFloat(c.borderTopLeftRadius)>0){boxes.push(x);break;}}
  let min=99,what='';for(const b of boxes){const w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!/\S/.test(n.data)||!n.parentElement||!shown(n.parentElement))continue;const f=parseFloat(getComputedStyle(n.parentElement).fontSize);if(f<min){min=f;what=n.data.trim().slice(0,24);}}}return {min,what,boxes:boxes.length};};
const NAMES=[/^Back$/,/^Menu and settings$/,/^Flip$/,/^Previous idea$/,/^Next idea$/,/^Idea \d+ of \d+/];const sig=(m)=>m?NAMES.map(re=>byName(m,re)[0]||null):[];const eq=(p,q)=>!!p&&!!q&&p.length===q.length&&p.every((x,i)=>same(x,q[i]));
const GOLD='rgb(216, 178, 74)',GREEN='rgb(82, 183, 136)';

const screen=async(G)=>{const P=G.k+': ';const b=await launch(G,'g'+O.gate+'-'+G.k);let err=null,t0=null;const R={};const need=[/^Back$/,/^Menu and settings$/,/^Hint$/,/^Show me$/,/^Flip$/,/^Previous idea$/,/^Next idea$/,/^Idea \d+ of \d+/];const GB=Object.assign({},G,{need,own:G.side?[/^Tactics$/,/^Strategy$/,/^Show the whole lesson$/]:null /* sideways the card is two boxes, the one with the switch and the one with the words: the bubble stands over the first one whole (his picture H2) and over as much of the second as its words take */});
  const wait=(ms)=>b.page.waitForTimeout(ms);const rd=(a)=>b.page.evaluate(READ,a||{});const pics=()=>b.page.evaluate(PICS);
  const store=()=>b.page.evaluate(()=>{const j=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};return {place:j('ct_tacplace'),d3:j('ct_daily3'),tac:j('ct_tacsolved')};});
  /* a control by its name (its aria-label, else its words), the one that is on top where it stands */
  const spot=(re)=>b.page.evaluate((s)=>{const re=new RegExp(s,'u');for(const x of document.querySelectorAll('button,[role=button]')){const q=x.getBoundingClientRect();if(!(q.width>1&&q.height>1)||getComputedStyle(x).visibility==='hidden')continue;if(!re.test((x.getAttribute('aria-label')||(x.textContent||'')).replace(/\s+/g,' ').trim()))continue;const cx=q.left+q.width/2,cy=q.top+q.height/2;if(cx<0||cy<0||cx>=innerWidth||cy>=innerHeight)continue;const h=document.elementFromPoint(cx,cy);if(h&&(h===x||x.contains(h)))return [cx,cy,x.getAttribute('aria-label')||''];}return null;},re);
  const tap=async(re,ms)=>{const p=await spot(re);if(!p)throw new Error('no control says '+re);await b.page.mouse.click(p[0],p[1]);await wait(ms==null?450:ms);return p;};
  const count=()=>b.page.evaluate(()=>{for(const e of document.querySelectorAll('button,[aria-label]')){const m=/^Idea (\d+) of 18, /.exec(e.getAttribute('aria-label')||'');if(m)return +m[1];}return null;});
  /* a row of the idea list by its number, scrolled to the middle of its list first, as a finger does on a short screen */
  const row=async(n)=>{await b.page.evaluate((n)=>{const e=[...document.querySelectorAll('[role=dialog] button')].find(x=>(x.getAttribute('aria-label')||(x.textContent||'')).trim().startsWith(n+'. '));if(e)e.scrollIntoView({block:'center'});},n);await wait(150);return spot('^'+n+'\\. ');};
  /* the list of ideas opens with his own idea in the middle, so from about the eighth on its title and its x are scrolled out above: a finger scrolls up to them, or taps beside the list */
  const closeList=async()=>{await b.page.evaluate(()=>{const d=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getAttribute('aria-label')==='Choose an idea');if(d)d.scrollTop=0;});await wait(150);await tap('^Close$',400);};
  const goIdea=async(n)=>{if((await count())===n)return;await tap('^Idea \\d+ of 18, ',500);await row(n);await tap('^'+n+'\\. ',600);};
  const lesson=(n)=>rd({says:'^(\u{1F440} .*)?'+esc(STR[n-1].text.slice(0,24)),task:'^\u{1F440} '+esc(STR[n-1].look)+'$',dialog:true});
  /* a reading while he plays, that knows the card under the bubble by its first line: the goal, or the goal with its tick */
  const rt=(T,a)=>rd(Object.assign({task:'^(\u{1F3AF}|\u2713) '+esc(T.goal)+'$'},a||{}));
  /* his move on the screen: the piece, then the square; ms until the board shows the position after the moves `after` (with the reply, where one comes) */
  const play=async(T,u,after)=>{await b.tapSq(u.slice(0,2));const c=await b.sqCenter(u.slice(2,4));const want=E.toFEN(E.turnAt(T,after));const t=Date.now();await b.page.mouse.click(c.x,c.y);
    for(;;){const ms=Date.now()-t;if(fits(await pics(),want)==='')return Date.now()-t;if(ms>3000)return null;await wait(40);}};
  /* from the moves mv to the goal along the line Show me plays: the slowest reply, and whether every position came */
  const toGoal=async(T,mv0)=>{let mv=mv0.slice(),slow=0,n=0,lost=null;for(let i=0;i<40;i++){const u=E.turnShow(T,tb(T),mv);const j=u&&judgeAll(T,mv).acc.find(x=>x.u===u);if(!j){lost='no move to play after '+mv.join(' ');break;}const after=[...mv,j.u,...(j.reply?[j.reply]:[])];const ms=await play(T,j.u,after);if(ms==null){lost='the board never showed '+after.join(' ');break;}if(j.reply)slow=Math.max(slow,ms);n++;mv=after;await wait(460);if(j.done)break;}return {mv,slow,n,lost};};
  const openTurn=async(n,byX)=>{const m=await lesson(n);if(byX&&m.bub&&m.bub.close){const c=m.bub.close;await b.page.mouse.click(c.l+c.w/2,c.t+c.h/2);}else await tap('^Your turn$',0);await wait(500);return m;};
  /* THE TURN'S BUBBLES STAND OVER THE CARD, as on his picture of question 278, so what the card says is read once the bubble is closed by its own x [24 Dec 2026, gates 586 and 587 red on 5b7a8789: the goal's
     line and the more tap were looked for under the bubble]: the bubble's words first, then its x, then the goal's line on top of the card and 'Show the whole lesson' one tap away */
  const shut=async(m)=>{const c=m&&m.bub&&m.bub.close;if(!c)return false;await b.page.mouse.click(c.l+c.w/2,c.t+c.h/2);await wait(420);return true;};const more=()=>spot('^Show the whole lesson$');
  const ids=IDEAS.slice();
  try{await b.open();await D.states['tactics'](b);await b.settle(900);t0=await rd({});if(G.card)R.pair=[['Tactics',await b.page.evaluate(PAIR)]];await tap('^Strategy$',500);await b.settle(400);
    /* THE TABLET, EVERY IDEA [24 Dec 2026, the lead, after gate 586's TC-TS13t on idea 2]: it read the first idea of each gate alone, three of the eighteen */
    if(G.card)for(const n of ids){const T=turn(n),r=R[n]={};if(!T)continue;await goIdea(n);await b.settle(300);r.dialog=(await lesson(n)).bub;r.les=await b.page.evaluate(LINE,norm(STR[n-1].text));r.pill=await b.page.evaluate(PILL,'Your turn');r.m0=await rd({});R.pair.push(['idea '+n+', the lesson',await b.page.evaluate(PAIR)]);await tap('^Your turn$',500);R.pair.push(['idea '+n+', his turn',await b.page.evaluate(PAIR)]);r.m1=await rd({});r.goal=await b.page.evaluate(LINE,'\u{1F3AF} '+T.goal);r.task=await b.page.evaluate(LINE,T.say);r.fit=fits(await pics(),T.fen);
      const u=E.turnShow(T,tb(T),[]),j=judgeAll(T,[]).acc.find(x=>x.u===u);r.ms=await play(T,u,[u,...(j.reply?[j.reply]:[])]);await wait(460);if(j.done){await wait(200);await shut(await rt(T,{says:'Goal reached',dialog:true}));}/* a turn of one move: its goal is said in a bubble over the card */r.back=await b.page.evaluate(PILL,'The idea');await tap('^The idea$',500);r.m2=await rd({});r.eyes=await b.page.evaluate(LINE,'\u{1F440} '+STR[n-1].look);}
    else for(let i=0;i<ids.length;i++){const n=ids[i],T=turn(n),r=R[n]={};if(!T)continue;await goIdea(n);await b.settle(300);r.at=await count();
      /* reading */
      r.m0=await lesson(n);await b.page.evaluate(()=>{const d=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getAttribute('aria-label')==='The lesson');const sc=d&&[d,...d.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY));if(sc)sc.scrollTop=sc.scrollHeight;});await wait(120);   /* on a short phone the lesson scrolls in its bubble and the tap ends its words: read it at their end */
      r.pill=await b.page.evaluate(PILL,'Your turn');r.p0=await pics();await shot(b,G.k+'-'+n+'-1-reading');
      /* the turn starts: by the x on one idea, by Your turn on the next */
      r.byX=i%2===0;await openTurn(n,r.byX);r.m1=await rt(T,{says:'^Your turn: ',dialog:true});r.p1=await pics();r.fs1=await b.page.evaluate(MINFS,'\u{1F3AF} '+T.goal);r.tail1=await sqOf(b,G.side?'a6':'d8');await shot(b,G.k+'-'+n+'-2-your-turn');
      await shut(r.m1);r.goal=await b.page.evaluate(LINE,'\u{1F3AF} '+T.goal);r.more=await more();r.m1x=(await rt(T,{says:'^Your turn: ',dialog:true})).bub;await shot(b,G.k+'-'+n+'-2-the-card-under-it');
      if(i===1){   /* Hint, twice; then Show me */
        await tap('^Hint$',450);r.h1=await rt(T,{says:'^\u{1F4A1}',dialog:true});await tap('^Hint$',450);r.h2=await rt(T,{says:'^\u{1F4A1}',dialog:true});
        await tap('^Show me$',450);r.s1=await rt(T,{says:'^The move is ',dialog:true});r.sp=await pics();r.su=E.turnShow(T,tb(T),[]);r.sat=await sqOf(b,r.su.slice(2,4));await shot(b,G.k+'-'+n+'-3-show-me');
        const g=await toGoal(T,[]);r.shownEnd=await rt(T,{says:'Goal reached',dialog:true});r.shownGo=g;r.shownStore=await store();await tap('^Idea \\d+ of 18, ',500);r.shownRow=await row(n);await closeList();
        await shut(r.shownEnd);await tap('^Show the whole lesson$',500);await openTurn(n,true);r.m1b=await rt(T,{says:'^Your turn: ',dialog:true});}
      /* the slip found in node */
      const s=slipOf(T);r.s=s;if(s){let mv=[];for(let k=0;k<s.mv.length;k+=2){const ms=await play(T,s.mv[k],s.mv.slice(0,k+2));if(ms==null)throw new Error('idea '+n+': the board never showed '+s.mv.slice(0,k+2).join(' '));mv=s.mv.slice(0,k+2);await wait(460);}
        r.pb=await pics();await b.tapSq(s.u.slice(0,2));r.sel=await pics();await b.tapSq(s.u.slice(2,4));await wait(400);r.ms=await rt(T,{says:esc(s.head.slice(0,10)),dialog:true});r.pa=await pics();r.sat2=await sqOf(b,s.u.slice(2,4));await shot(b,G.k+'-'+n+'-4-a-slip');}
      /* leaving and coming back, on the longest turn */
      let mv=s?s.mv.slice():[];
      if(n===KEEP){const K={les:{}};for(let k=0;k<2;k++){const u=E.turnShow(T,tb(T),mv),j=judgeAll(T,mv).acc.find(x=>x.u===u);if(!j||j.done)break;const after=[...mv,j.u,...(j.reply?[j.reply]:[])];if((await play(T,j.u,after))==null)throw new Error('idea '+n+': the board never showed '+after.join(' '));mv=after;await wait(460);}
        if(!mv.length&&n!==O.keep)L.note(P+'idea '+n+': '+TC+'o was not read in this run: this turn ends with his first move, so there is no place to leave and come back to; the gate reads it on idea '+O.keep);
        else{r.keep=K;K.mv=mv.slice();K.p=await pics();K.st=await store();await tap('^Back$',800);await D.states['tactics'](b);await b.settle(800);K.at=await count();K.p2=await pics();K.m=await rd({});K.intro=(await rt(T,{says:'^Your turn: ',dialog:true})).bub;
        await tap(n<18?'^Next idea$':'^Previous idea$',500);await tap(n<18?'^Previous idea$':'^Next idea$',500);K.p3=await pics();K.m3=await rd({});
        await tap('^Show the whole lesson$',500);K.les=await lesson(n);K.p4=await pics();if(K.les.bub&&K.les.bub.close){const c=K.les.bub.close;await b.page.mouse.click(c.l+c.w/2,c.t+c.h/2);await wait(500);}K.p5=await pics();K.intro2=(await rt(T,{says:'^Your turn: ',dialog:true})).bub;}}
      /* to the goal */
      const g=await toGoal(T,mv);r.go=g;r.end=await rt(T,{says:'Goal reached',dialog:true});r.pe=await pics();r.fs2=await b.page.evaluate(MINFS,'\u2713 '+T.goal);r.st=await store();r.tail2=await sqOf(b,G.side?'a6':'d8');await shot(b,G.k+'-'+n+'-5-the-goal');
      await shut(r.end);r.done=await b.page.evaluate(LINE,'\u2713 '+T.goal);r.more2=await more();
      await tap('^Idea \\d+ of 18, ',500);r.row=await row(n);await closeList();
      if(i===0){   /* the same turn finished again: nothing more is counted */
        await tap('^Show the whole lesson$',500);await openTurn(n,true);const g2=await toGoal(T,[]);r.again=g2;r.st2=await store();}
    }
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,240);}
  const u=(m)=>m&&m.bub?m.bub.text:null;const first=ids.find(n=>R[n]&&R[n].m0);
  if(G.card){for(const n of ids){const T=turn(n)||{},r=R[n]||{};const hs=(m)=>m?byName(m,/^Hint$/).length+byName(m,/^Show me$/).length:-1;
    L.say(!err&&!r.dialog&&!!r.pill&&r.pill.met&&r.pill.rh>=43.5&&r.pill.rw>=43.5&&r.pill.fs>=12&&r.pill.inBox&&r.pill.over===0&&proper(r.pill)&&hs(r.m0)===0&&!!r.goal&&r.goal.whole&&!!r.task&&r.task.whole&&!!r.les&&r.les.whole&&r.fit===''&&hs(r.m1)===2&&r.ms!=null&&r.ms<=1000&&!!r.back&&r.back.met&&hs(r.m2)===0&&!!r.eyes,
      P+TC+'t idea '+n+' on the tablet: no bubble opens ('+(r.dialog?'ONE DID':'none')+'); the card holds the lesson ('+(r.les?(r.les.whole?'whole':'CUT'):'MISSING')+', type '+(r.les?r.les.fs:'-')+') and ends with "'+(r.pill?r.pill.says:'NOTHING')+'" (a tap of '+(r.pill?r.pill.rw+' by '+r.pill.rh:'-')+', type '+(r.pill?r.pill.fs:'-')+', '+face(r.pill)+'); the tap puts the goal ('+(r.goal?(r.goal.whole?'whole':'CUT'):'MISSING')+') and the task ('+(r.task?(r.task.whole?'whole':'CUT')+', type '+r.task.fs:'MISSING')+') in the card, the turn\'s position on the board ('+(r.fit===''?'yes':'NO: '+r.fit)+') and Hint and Show me in the row ('+hs(r.m1)+' of 2, none while reading: '+hs(r.m0)+'); a move is answered in '+r.ms+' ms; The idea brings the lesson back ('+(r.eyes?'yes':'NO')+', Hint and Show me gone: '+(hs(r.m2)===0?'yes':'NO')+')'+(err?' ('+err+')':''),{pill:r.pill,goal:r.goal});}
    {const S=(R.pair||[]).filter(x=>x[1]),all=S.length===2*ids.length+1,at=[...new Set(S.map(x=>x[1].tabs.map(t=>t.box).join(' and ')))],bd=[...new Set(S.map(x=>x[1].board))],fs=S.map(x=>x[1].fs),bad=(f)=>S.filter(x=>!f(x[1],x[0])).map(x=>x[0]);
      const hid=bad(x=>x.hidden!==null&&x.hidden<=1&&!x.fade),lit=bad((x,k)=>x.tabs[k==='Tactics'?0:1].lit&&!x.tabs[k==='Tactics'?1:0].lit),tap=bad(x=>x.tabs.every(t=>t.tap[0]>=43.5&&t.tap[1]>=43.5)),place=bad((x,k)=>G.pair?x.tabs.every(t=>t.top)&&x.title===null:x.tabs.every(t=>!t.top)&&x.title===(k==='Tactics'?'Tactics':'Strategy'));
      L.say(all&&hid.length===0&&lit.length===0&&place.length===0&&bd.length===1&&(!G.pair||(at.length===1&&tap.length===0))&&Math.min(...fs)>=15&&Math.max(...fs.slice(1))<=18,
        P+TC+'w '+(all?S.length+' readings, Tactics and each idea read and played':'ONLY '+S.length+' READINGS OF '+(2*ids.length+1))+': the card hides nothing'+(hid.length?' BUT ON '+hid.map(k=>k+' ('+(S.find(x=>x[0]===k)[1].hidden)+')').join(', '):'')+', its words '+Math.min(...fs)+' to '+Math.max(...fs)+'; the two tabs stand '+(G.pair?'in the top row in place of the title, at '+at.join('  OR  '):'in the card, with the title in the top row')+(place.length?' - NOT ON '+place.join(', '):'')+', the one he is in lit'+(lit.length?' - NOT ON '+lit.join(', '):'')+(G.pair?', each 44 or more to the finger'+(tap.length?' - NOT ON '+tap.slice(0,3).join(', ')+': '+S[0][1].tabs.map(t=>t.tap.join(' by ')).join(', '):''):'')+'; the board one box, '+bd.join('  AND  ')+(err?' ('+err+')':''),S.filter(x=>hid.includes(x[0])||place.includes(x[0])).slice(0,3));}
    L.say(b.errs.length===0,P+TC+'z zero app errors',b.errs.slice(0,3));await b.close();return;}
  L.say(!err&&!!t0&&!!first&&ids.every(n=>R[n]&&R[n].at===n&&R[n].end),P+TC+'a PRECONDITION Strategy is up and '+ids.filter(n=>R[n]&&R[n].end).length+' of '+ids.length+' turns ('+ids.join(', ')+') were opened and played to the end'+(err?' ('+err+')':''),{at:ids.map(n=>R[n]&&R[n].at)});
  for(const n of ids){const T=turn(n),r=R[n];const Q=P+'idea '+n+': ';if(!T||!r||!r.m0){L.note(Q+'not reached: its lines were not judged');L.say(false,Q+TC+'h not reached',null);continue;}
    const les=norm(STR[n-1].text),lt=u(r.m0)||'';const pl=r.pill;
    L.say(flat(lt).endsWith(flat(les)+'Yourturn')&&!!pl&&pl.says==='Your turn'&&pl.dialog&&pl.met&&pl.rw>=43.5&&pl.rh>=43.5&&pl.fs>=12&&pl.inBox&&pl.over===0&&proper(pl)&&byName(r.m0,/^Hint$/).length===0&&byName(r.m0,/^Show me$/).length===0,
      Q+TC+'h reading: the lesson\'s bubble ends "'+lt.slice(-34)+'"; Your turn takes a tap of '+(pl?pl.rw+' by '+pl.rh:'NOTHING')+' in type of '+(pl?pl.fs:'-')+', '+(pl&&pl.inBox?'whole inside the bubble':'NOT WHOLE INSIDE THE BUBBLE')+', over '+(pl?pl.over:'-')+' of its words, '+face(pl)+'; Hint '+byName(r.m0,/^Hint$/).length+' and Show me '+byName(r.m0,/^Show me$/).length+' in the row while reading',{pill:pl});
    const m1=r.m1,hint=m1&&byName(m1,/^Hint$/)[0],sm=m1&&byName(m1,/^Show me$/)[0],fl=m1&&byName(m1,/^Flip$/)[0],th=t0&&byName(t0,/^Hint$/)[0],ts=t0&&byName(t0,/^Show answer$/)[0];const want='Your turn: '+T.head+' '+norm(T.say);
    const psz=[...new Set((r.p1||[]).filter(x=>x.p).map(x=>x.k))];
    L.say(u(m1)===want&&fits(r.p1,T.fen)===''&&psz.length>0&&psz.every(k=>Math.abs(k-1.06)<=0.012)&&!!hint&&!!sm&&!!fl&&hint.hit&&sm.hit&&!hint.dis&&!sm.dis&&same(hint,th)&&same(sm,ts)&&hint.h>=43.5&&sm.h>=43.5&&hint.w>=43.5&&sm.w>=43.5&&hint.r<=sm.l+0.5&&sm.r<=fl.l+0.5&&!!r.goal&&r.goal.lines===1&&r.goal.whole&&r.goal.hit&&r.goal.fs>=12&&!r.m1x&&!!r.more,
      Q+TC+'i started by '+(r.byX?'the x':'Your turn')+': the bubble says "'+String(u(m1)).slice(0,60)+'..."'+(u(m1)===want?'':' NOT "'+want.slice(0,60)+'..."')+'; the board is the turn\'s own position ('+(fits(r.p1,T.fen)===''?'yes':'NO: '+fits(r.p1,T.fen))+'), its pieces drawn '+psz.join(' and ')+' of a square as on every board; Hint '+pt(hint)+' and Show me '+pt(sm)+' stand left of Flip '+pt(fl)+', where Tactics has its two ('+(same(hint,th)&&same(sm,ts)?'yes':'NO: '+pt(th)+' and '+pt(ts))+'); its x closes it ('+(r.m1x?'NO':'yes')+') and the card under it begins with the goal "'+T.goal+'" on '+(r.goal?r.goal.lines+' line, '+(r.goal.whole?'whole':'CUT')+(r.goal.hit?'':', COVERED')+', type '+r.goal.fs:'NO LINE')+', with the whole lesson one tap away ('+(r.more?'yes':'NO')+')',{goal:r.goal,hint,sm});
    {const s0=sig(r.m0),s1=sig(m1);L.say(!!m1&&same(r.m0.board,m1.board)&&same(m1.board,t0.board)&&s0.every(Boolean)&&eq(s0,s1)&&m1.root[0]<=m1.root[1]&&(!r.end||(same(r.end.board,m1.board)&&eq(sig(r.end),s1))),
      Q+TC+'j the board is the same box while reading ('+pt(r.m0.board)+'), while playing ('+pt(m1&&m1.board)+'), at the goal ('+pt(r.end&&r.end.board)+') and on Tactics ('+pt(t0.board)+'); Back, the menu, Flip, Previous, Next and the count stand where they stood ('+(eq(s0,s1)?'yes':'NO: '+s0.map((x,i)=>same(x,s1[i])?'':String(NAMES[i])+' '+pt(x)+' then '+pt(s1[i])).filter(Boolean).join(', '))+'); the page does not scroll ('+(m1?m1.root.join(' of '):'-')+')',{s0,s1});}
    {const s=r.s,ms=r.ms;const want=s?norm(s.head+' '+s.body):'';const pk=s&&r.sel&&r.sel[rc(s.u.slice(0,2))[0]*8+rc(s.u.slice(0,2))[1]];
      L.say(!!s&&u(ms)===want&&samePics(r.pb,r.pa)&&!!pk&&pk.ring&&!!r.sel&&r.sel.some(x=>x.dot),Q+TC+'k the slip '+(s?s.san:'(none found)')+': the bubble says "'+String(u(ms)).slice(0,90)+'"'+(u(ms)===want?', the judge\'s own words':' NOT "'+want.slice(0,90)+'"')+'; the piece picked up stood in a frame with '+(r.sel?r.sel.filter(x=>x.dot).length:0)+' dots on the squares it may go to; the board is square for square as before the move ('+(samePics(r.pb,r.pa)?'yes':'NO')+')',{want,got:u(ms)});
      if(ms&&ms.bub)bubble(Q,'the slip\'s sentence',ms,m1,r.sat2,GB,/lets it slip|is stalemate|hangs|drops|allows|loses|walks|gives|leaves/,TC+'p-slip-');}
    if(m1&&m1.bub)bubble(Q,'the turn\'s bubble',m1,r.m0,r.tail1,GB,/^Your turn: /,TC+'p-turn-');
    {const g=r.go,e=r.end;const hd=e&&byName(e,/^Hint$/)[0],sd=e&&byName(e,/^Show me$/)[0];const want='\u2713 Goal reached! '+norm(T.won);
      L.say(!!g&&!g.lost&&u(e)===want&&g.slow<=1000&&!!hd&&!!sd&&hd.dis&&sd.dis&&!!r.done&&r.done.whole&&r.done.lines===1&&r.done.hit&&!!r.more2,Q+TC+'l played to the goal on the screen ('+(g?g.n+' moves'+(g.lost?', LOST: '+g.lost:''):'not played')+'): the slowest reply was on the board '+(g?g.slow:'-')+' ms after his move; the bubble says "'+String(u(e)).slice(0,70)+'..."'+(u(e)===want?'':' NOT "'+want.slice(0,70)+'..."')+'; Hint and Show me are switched off ('+(hd&&sd&&hd.dis&&sd.dis?'yes':'NO')+'); with its x tapped the card\'s goal line reads "\u2713 '+T.goal+'" ('+(r.done?(r.done.whole?(r.done.hit?'whole':'COVERED'):'CUT'):'MISSING')+') and the lesson is one tap away ('+(r.more2?'yes':'NO')+')',{g,e:u(e)});
      if(e&&e.bub)bubble(Q,'the goal\'s bubble',e,m1,r.tail2,GB,/Goal reached/,TC+'p-goal-');}
    {const d=r.st&&r.st.d3,tac=(r.st&&r.st.tac)||[];const i=ids.indexOf(n);const wantPuz=Math.min(2,i+1);const row=r.row&&r.row[2];
      const again=i!==0||(!!r.again&&!r.again.lost&&!!r.st2&&!!r.st2.d3&&r.st2.d3.puz===d.puz&&JSON.stringify(r.st2.tac)===JSON.stringify(tac));
      L.say(!!d&&d.puz===wantPuz&&!!d.ids&&d.ids['strat'+n]===1&&tac.filter(x=>x===100+n-1).length===1&&/, done/.test(row||'')&&again&&!!r.st&&!(r.st.place&&r.st.place.u),Q+TC+'m finished: the idea list says "'+row+'"; the day counts '+(d?d.puz:'-')+' of its two puzzles (this is finish '+(i+1)+' of this run, so '+wantPuz+'), with strat'+n+' among them ('+(d&&d.ids&&d.ids['strat'+n]===1?'yes':'NO')+'); the tick is kept once as '+(100+n-1)+' in the ticks '+JSON.stringify(tac)+(i===0?'; finished again, the day still counts '+(r.st2&&r.st2.d3?r.st2.d3.puz:'-')+' and the ticks are '+JSON.stringify(r.st2&&r.st2.tac):'')+'; no place of a turn is kept after it ('+(!r.st?'NOT READ':r.st.place&&r.st.place.u?'ONE IS':'none')+')',{d,tac,row});}
    if(r.h1&&!(r.h2&&r.s1&&r.su&&r.sat))L.say(false,Q+TC+'n was not read: the walk stopped before Show me'+(err?' ('+err+')':''),null);
    else if(r.h1){const hb=byName(r.h1,/^Hint$/)[0];const sp=r.sp,f=rc(r.su.slice(0,2)),t=rc(r.su.slice(2,4));const sn=sanOf(E.fromFEN(T.fen),r.su);const e=r.shownEnd,row=r.shownRow&&r.shownRow[2],ss=r.shownStore;
      L.say(u(r.h1)===norm('\u{1F4A1} '+T.hint)&&!!hb&&hb.pr==='true'&&!r.h2.bub&&u(r.s1)==='The move is '+sn+'.'&&!!sp&&sp[f[0]*8+f[1]].bg===GOLD&&sp[t[0]*8+t[1]].bg===GREEN&&!!e&&/not ticked yet/.test(u(e)||'')&&!/, done/.test(row||'')&&!!ss&&!(ss.tac||[]).includes(100+n-1)&&u(r.m1b)==='Your turn: '+T.head+' '+norm(T.say),
        Q+TC+'n Hint opens "'+String(u(r.h1)).slice(0,50)+'..." with the button lit ('+(hb&&hb.pr==='true'?'yes':'NO')+') and a second tap closes it ('+(r.h2.bub?'NO':'yes')+'); Show me says "'+u(r.s1)+'" and lights '+r.su.slice(0,2)+' ('+(sp?sp[f[0]*8+f[1]].bg:'-')+') and '+r.su.slice(2,4)+' ('+(sp?sp[t[0]*8+t[1]].bg:'-')+'); finished with a move shown the bubble says so ('+(/not ticked yet/.test(u(e)||'')?'yes':'NO: "'+String(u(e)).slice(-60)+'"')+'), the list has no tick ("'+row+'") and the ticks are '+JSON.stringify(ss&&ss.tac)+'; from the lesson its x starts a new run ('+(u(r.m1b)?'yes':'NO')+')',{h:u(r.h1),s:u(r.s1)});
      if(r.h1.bub)bubble(Q,'the hint',r.h1,m1,null,GB,/^\u{1F4A1}/u,TC+'p-hint-');}
    if(r.keep){const K=r.keep;const pl=K.st&&K.st.place;const kept=!!pl&&!!pl.u&&pl.u.s===n-1&&JSON.stringify(pl.u.mv)===JSON.stringify(K.mv);const hs=(m)=>!!m&&byName(m,/^Hint$/).length===1&&byName(m,/^Show me$/).length===1;
      L.say(K.mv.length>=(n===O.keep?4:0)/* two of his moves on the gate's own idea; a run that leaves that idea out reads another, whose turn may end sooner */&&kept&&K.at===n&&samePics(K.p,K.p2)&&hs(K.m)&&!K.intro&&samePics(K.p,K.p3)&&hs(K.m3)&&!!K.les.bub&&fits(K.p4,STR[n-1].fen)===''&&samePics(K.p,K.p5)&&!K.intro2,
        Q+TC+'o after '+K.mv.length/2+' of his moves the place is kept ('+(kept?JSON.stringify(pl.u.mv):'NOT KEPT: '+JSON.stringify(pl))+'); left by Back and opened again the page is on idea '+K.at+', on the turn (Hint and Show me '+(hs(K.m)?'there':'MISSING')+', no bubble: '+(K.intro?'ONE':'none')+'), the same position ('+(samePics(K.p,K.p2)?'yes':'NO')+'); so it is after the next idea and back ('+(samePics(K.p,K.p3)&&hs(K.m3)?'yes':'NO')+'); more opens the lesson over the idea\'s own picture ('+(K.les.bub&&fits(K.p4,STR[n-1].fen)===''?'yes':'NO')+') and its x brings the turn back as it was ('+(samePics(K.p,K.p5)&&!K.intro2?'yes':'NO')+')',{pl});}
    {const f=[r.fs1,r.fs2].filter(Boolean);const min=f.length?Math.min(...f.map(x=>x.min)):0;L.say(f.length===2&&f.every(x=>x.boxes>0&&x.min<99)&&min>=12,Q+TC+'p no type in the turn\'s bubbles or its card is under 12 points: the smallest is '+min+(f.length===2?' ("'+(f.find(x=>x.min===min)||{}).what+'")':' - NOT READ'),f);}
  }
  L.say(b.errs.length===0,P+TC+'z zero app errors',b.errs.slice(0,3));await b.close();};


/* the blocks of a gate: rows and engine in node, screen in the page */
const run=async(extra)=>{const on=(k)=>!ONLYB.length||ONLYB.includes(k);if(on('rows'))rows();if(on('engine'))await engine();if(on('screen'))for(const G of ALLG){if(ONLYG.length&&!ONLYG.includes(G.k))continue;await screen(G);}
  for(const k of Object.keys(extra||{}))if(on(k))await extra[k]({geos:ALLG.filter(G=>!ONLYG.length||ONLYG.includes(G.k))});};
return {run,H,ALLG};
};
