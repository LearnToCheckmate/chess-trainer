'use strict';
// gates/regress/585-strategy-ends-with-your-turn.js - AN IDEA OF STRATEGY ENDS WITH HIS TURN: A POSITION WHERE THE IDEA WINS, PLAYED AGAINST THE APP TO A GOAL SAID IN ONE LINE.
// US-R400 / TC-TS12a..z. The first five ideas: passed pawns (8), open files (3), knight outposts (4), the opposition (16), trading when ahead (9).
//
// WHY [batch 18 #557 B21; jobs/strategy-your-turn-the-first-five-ideas-2026-12-23 (TS12); his answer A on question 278, 3:49pm ET Wed 23 Dec 2026, with its picture 'Strategy you play,
// not only read': 'yes, all 18 ideas end with your turn']: each idea was a still board and a few lines, with nothing to do. The job: after the idea is read it is his turn - closing the
// bubble, or a tap on Your turn at its end, makes the board playable, and Hint and Show me fill the two empty places in Strategy's icon row; the other side's moves come from the app; one
// line says the goal and the turn ends when it is reached; any move that keeps the goal is accepted, a move that lets it slip gets one sentence that says what the other side does now
// and is not played; nothing needs the internet; a finished turn marks the idea in the list and counts as a puzzle for the day, once.
// ITS CLOSE: (1) a gate plays each turn to its goal twice, along the engine's best line and along another good one, and plays one slip; (2) each start is checked on the job's record
// (claude/agents/ts12/); (3) a reply comes within a second, and the board's box is the same while reading and while playing, at his size, 375 by 667, 320 by 568 and sideways;
// (4) leaving and coming back keeps the place; (5) his look in the gallery set (the gallery job's, not read here).
// HOW IT FINDS THINGS (#432: never by a hook this change adds): the turns' rows and the judge are the shipped ones, run in node (gates/engine-extract.js: STRAT_TURN, turnJudge,
// turnShow, kpkNow); the rules are the app's own (getLegal, makeMove, getStatus). On the screen the bubble is the dialog that says the words (gates/drive/bubble.js), every control is
// found by its NAME, the board by its 64 squares, the goal line and the list's rows by their WORDS.
// THE ENGINE BRANCH: the page runs no engine in a turn (an exact table for king and pawn against king, the turn's own table for the others) and every launch passes ct_pool '3'. The
// block 'engine' asks the repository's own Stockfish in node: one process, one thread, a fixed depth, so the answer is the same every run.
// WHAT IT ASSERTS
//  in node, the shipped judge (block rows):
//  TC-TS12a DENOMINATOR the five ideas have a turn: a legal start with the learner to move, the bubble's words, a goal line, a hint and the words at the goal; the bundle carries each.
//  TC-TS12b each turn is played to its goal TWICE: along the line Show me plays (the engine's best: the exact table's quickest, the table's first) and along another good one that
//           leaves it at the first position where a second move keeps the goal; every reply is a legal move of the other side.
//  TC-TS12c one slip a turn: the move is refused with a sentence that names the other side's reply, and that reply is a legal move in the position after the slip.
//  TC-TS12d the whole of each turn, every position he can reach by moves that keep the goal: none without a move that keeps it, the goal reached from each by the moves Show me
//           plays, every other legal move refused with a sentence whose named reply is legal; on the exact table every answer of the king is one of those that hold out longest.
//  TC-TS12e what a slip's sentence says of the board is true of it, recomputed here: 'takes the pawn', 'inside the pawn's square', 'takes the opposition', 'takes the queen',
//           'is stalemate'; a table turn's goal is on the board at each of its ends (the rook on the seventh rank, the knight on its square, the queens gone).
//  TC-TS12f each sentence of a turn that makes a claim about its position holds there: one predicate a claim, pinned by its own words (gate 175's pattern).
//  with the engine (block engine):
//  TC-TS12g at the first position of each turn that has a move to refuse, the moves that keep the goal are the engine's best and every other move is worse by a clear margin (a
//           pawn or more; a win against a draw on the exact table), and after the slip and the reply the sentence names, the engine agrees the goal is gone. On a turn's own table the
//           other side's answer to each move that keeps the goal is read too: it gives nothing away that Black could keep (0.6 at most, by the engine's score before and after it).
//  on the screen (block screen), at his size (375x761 with his insets), 375x667, 320x568, 320x520 and held sideways (812x375 with the real insets):
//  TC-TS12h reading: the lesson's bubble ends with Your turn, a tap of 44 by 44 or more in type of 12 points or more, drawn whole inside the bubble and over none of its words
//           (under the bubble's x where the bubble has the room, else at the end of the words, a scroll away on a short phone);
//           the icon row has no Hint and no Show me yet.
//  TC-TS12i the turn starts by the x on one idea and by Your turn on the next: the bubble says 'Your turn: ' and the task, the board is the turn's own position, Hint and Show me
//           stand in the two places left of Flip, where Tactics has its two, and the card's first line is the goal, one whole line.
//  TC-TS12j the board, Back, the menu, Flip, Previous, Next and the count are the same boxes while reading and while playing, and the page does not scroll.
//  TC-TS12k the slip found in node, played on the screen: the bubble's words are the judge's own for that move, the bubble points at the square the move went to, and the board is
//           square for square as it was before it.
//  TC-TS12l the turn played to its goal on the screen: every reply is on the board within a second of his move; the bubble says the goal is reached and the turn's own words;
//           Hint and Show me are switched off; the goal line carries the tick.
//  TC-TS12m the finished idea is ticked in the idea list, and the first finish counts as ONE of the day's puzzles; the same turn finished again counts nothing more.
//  TC-TS12n Hint opens the turn's hint in the bubble with no tail and closes on a second tap; Show me says the move and lights its two squares; a turn finished with a move shown
//           is not ticked.
//  TC-TS12o leaving and coming back keeps the place: after two of his moves the page is left by Back and opened again - the same idea, the turn, the same position; so it is after
//           the next idea and back; the lesson is one tap away and its x brings the turn back as it was.
//  TC-TS12p every bubble of the turn is the white bubble, whole, never over the board or a button (the lines of gates/drive/bubble.js), and no type on the page's turn is under 12 points.
//  TC-TS12t the tablet (820x1180): the card holds the lesson and ends with Your turn; the tap puts the goal and the task in the card with Hint and Show me in the row, the board takes
//           a move, and The idea brings the lesson back.
//  TC-TS12u [the lead's look at TS11's pictures, 24 Dec 2026] the count box of Tactics ('Motif 1 of 13' over 'Fork') and of Strategy, upright and sideways, read from its painted pixels
//           at three to a point (block count): between the count's dotted underline and the tops of the small word under it there are 2 to 3 points of ground (there was 0.7), and the box
//           is 44 tall as it was.
//  TC-TS12z zero app errors.
// KNOW ITS LIMIT: whether a start is the BEST lesson of its idea is his look, not a gate's. The engine block reads one position a turn (and the slip), not every position of a
// table: the job's record has every move of every position. The computer's layout (no top bar) is not driven here. The test browser's type is wider than an iPhone's.
// CONTROL-RECORD: 1c70a8b7 2026-12-24 total=4 red=2 scope=env:CT_G585_BLOCKS=count,env:CT_G585_GEOS=kunal761,trial:862003782a17 how=batch 18 B14, THE TREE BEFORE the count box's two points: TC-TS12u red on Tactics and on Strategy (0.67 points of ground under the dotted line where 2 to 3 are asked), zero errors green; the tree with them (bundle of 9:43am ET) 4 of 4 at his size and sideways. The other controls are the breaks of the two proof files; none of them has run yet
// CT_G585_BLOCKS=rows,engine,screen,count, CT_G585_GEOS=<kunal761,w375h667,se,w320h520,side-ins,tablet> and CT_G585_IDEAS=<8,3,...> narrow a run (a subset is never the whole gate);
// CT_G585_SHOTS=<dir> writes pictures.
const L=require('../lib');const D=require('../drive/lesson');const E=require('../engine-extract');const fs=require('fs');const path=require('path');const crypto=require('crypto');const {spawn}=require('child_process');
const {READ,same,byName,pt,shots,launch,sqOf,bubble}=require('../drive/bubble');
const ROOT=path.join(__dirname,'..','..');const APP=process.env.CT_APP||path.join(ROOT,'app.js');
const FIVE=[8,3,4,16,9];   /* TS12's five, in the job's order */
const csv=(k)=>(process.env[k]||'').split(',').filter(Boolean);const ONLYB=csv('CT_G585_BLOCKS'),ONLYG=csv('CT_G585_GEOS'),ONLYI=csv('CT_G585_IDEAS').map(Number);
const IDEAS=FIVE.filter(n=>!ONLYI.length||ONLYI.includes(n));const shot=shots(process.env.CT_G585_SHOTS||'');
const INS='0,21,47,47';const ALLG=[{k:'kunal761',geo:'kunal761'},{k:'w375h667',geo:'w375h667'},{k:'se',geo:'se'},{k:'w320h520',geo:'w320h520'},{k:'side-ins',geo:'w812h375',ins:INS,side:true},{k:'tablet',geo:'w820h1180',card:true}];
const esc=(s)=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');const norm=(s)=>String(s||'').replace(/\s+/g,' ').trim();const flat=(s)=>String(s||'').replace(/\s+/g,'');
const TT=E.STRAT_TURN||{},STR=E.STRAT||[];const turn=(n)=>TT[n]||null;let _tb=null;const tb=(T)=>T&&T.kpk?(_tb||(_tb=E.kpkNow())):null;
const sq=(r,c)=>'abcdefgh'[c]+(8-r);const rc=(s)=>[8-(+s[1]),'abcdefgh'.indexOf(s[0])];
const sanOf=(g,u)=>{const m=g&&E.uciToMove(g,u);return m?E.makeMove(g,m).history.slice(-1)[0].san:null;};
const legalQ=(g)=>E.getLegal(g).filter(m=>!m.promo||m.promo==='q');   /* on the screen a pawn on its last step is a queen */
const judgeAll=(T,mv)=>{const g=E.turnAt(T,mv);const acc=[],no=[];if(g)for(const m of legalQ(g)){const j=E.turnJudge(T,tb(T),mv,m);if(j.ok)acc.push(j);else no.push({u:E.turnUci(m),san:sanOf(g,E.turnUci(m)),head:j.head,body:j.body,to:j.to});}return {g,acc,no};};
/* one line of a turn through the shipped judge. other: leave the line Show me plays at the first position where another move keeps the goal */
const playLine=(T,other,max)=>{let mv=[],left=false;const sans=[];for(let i=0;i<(max||40);i++){const {g,acc}=judgeAll(T,mv);if(!g||!acc.length)return {mv,sans,done:false,why:'no move keeps the goal after '+(sans.join(' ')||'the start')};
    const show=E.turnShow(T,tb(T),mv);let j=acc.find(x=>x.u===show);if(!j)return {mv,sans,done:false,why:'the move Show me plays ('+show+') is refused'};
    if(other&&!left&&acc.length>1){j=acc.filter(x=>x.u!==show).sort((p,q)=>(p.u<q.u?-1:1))[0];left={at:i,u:j.u,shown:show};}
    sans.push(sanOf(g,j.u));mv=[...mv,j.u];
    if(j.reply){const g2=E.turnAt(T,mv);if(!g2||!E.uciToMove(g2,j.reply))return {mv,sans,done:false,why:'the reply '+j.reply+' is no legal move after '+sans.join(' ')};sans.push(sanOf(g2,j.reply));mv=[...mv,j.reply];}
    if(j.done)return {mv,sans,done:true,n:i+1,left};}
  return {mv,sans,done:false,why:'no goal in '+(max||40)+' moves',left};};
/* the reply a slip's sentence names: '<Side> plays <move>...' or the board's own reason '(<move>)' / '<move> takes back' */
const named=(no)=>{const b=no.head+' '+no.body;let m=/(?:Black|White) plays (\S+?)(?:[:,.]| and |$)/.exec(b);if(m)return m[1];m=/\(([^()\s]+)\)/.exec(b);if(m)return m[1];m=/: (\S+) takes back/.exec(b);return m?m[1]:null;};
const replySans=(T,mv,u)=>{const g=E.turnAt(T,[...mv,u]);return g?E.getLegal(g).map(m=>sanOf(g,E.turnUci(m))):[];};
/* the nearest position of a turn with a move to refuse, and the slip played there: at the start where there is one, else down the line Show me plays, else down the other line */
const slipOf=(T)=>{for(const other of [false,true]){const ln=playLine(T,other);for(let k=0;k<=ln.mv.length;k+=2){const mv=ln.mv.slice(0,k);const {no}=judgeAll(T,mv);const pick=no.filter(x=>named(x)).sort((p,q)=>(p.u<q.u?-1:1))[0];if(pick)return {mv,...pick,reply:named(pick)};}}return null;};
/* the whole of a turn: every position reached by moves that keep the goal (read once a turn, kept) */
const _wh=new Map();const whole=(T)=>{if(!_wh.has(T))_wh.set(T,walkAll(T));return _wh.get(T);};
const walkAll=(T)=>{const seen=new Set(),q=[[]],bad=[];let acc=0,no=0,ends=0,dead=0,far=0,unsaid=0,soft=0,ans=0;const goals=[];
  while(q.length){const mv=q.shift();const {g,acc:A,no:N}=judgeAll(T,mv);if(!g){bad.push('no position after '+mv.join(' '));continue;}const key=E.toFEN(g).split(' ').slice(0,2).join(' ');if(seen.has(key))continue;seen.add(key);
    if(!A.length){dead++;bad.push('nothing keeps the goal at '+key);continue;}acc+=A.length;no+=N.length;
    for(const x of N){const r=named(x);const stale=/is stalemate/.test(x.head);if(stale?E.getStatus(E.turnAt(T,[...mv,x.u]))!=='stalemate':(!r||!replySans(T,mv,x.u).includes(r))){unsaid++;if(bad.length<6)bad.push(x.san+' at '+key+': "'+x.head+' '+x.body+'"');}}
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
const GOAL={3:(g)=>g.board[1].some(p=>p&&p.c==='w'&&p.t==='r'),9:(g)=>!g.board.flat().some(p=>p&&p.t==='q')};   /* a table turn's goal on the board: a white rook on the seventh rank; the queens gone. Idea 4's is its square, read from its goal line */
const goalOf=(n,T)=>{if(GOAL[n])return GOAL[n];const m=/knight to ([a-h][1-8])/.exec(T.goal||'');if(m){const [r,c]=rc(m[1]);return (g)=>{const p=g.board[r][c];return !!p&&p.c==='w'&&p.t==='n';};}return null;};
/* a sentence's claim about the turn's position: [which words, the claim's own words, the predicate over (the start, the turn, its number)] */
const mainEnd=(T)=>{const ln=playLine(T,false);return ln.done?E.turnAt(T,ln.mv):null;};
const pushes=(T)=>{let mv=[];for(let i=0;i<8;i++){const {g,acc}=judgeAll(T,mv);const j=acc.find(x=>{const [r,c]=rc(x.u);return g.board[r][c].t==='p';});if(!j)return false;if(j.done)return true;mv=[...mv,j.u,j.reply];}return false;};
const ends=(T)=>whole(T).goals.map(mv=>E.turnAt(T,mv));   /* every position in which the turn reaches its goal */
const bearsN=(a,b)=>{const x=Math.abs(a.r-b.r),y=Math.abs(a.c-b.c);return (x===1&&y===2)||(x===2&&y===1);};
/* a line piece bears on a square: the row, the file or the diagonal between them is empty */
const bearsL=(g,a,b,diag)=>{const dr=Math.sign(b.r-a.r),dc=Math.sign(b.c-a.c);const line=a.r===b.r||a.c===b.c;if(diag?Math.abs(a.r-b.r)!==Math.abs(a.c-b.c):!line)return false;if(a.r===b.r&&a.c===b.c)return false;for(let r=a.r+dr,c=a.c+dc;r!==b.r||c!==b.c;r+=dr,c+=dc)if(g.board[r][c])return false;return true;};
const at=(s)=>{const [r,c]=rc(s);return {r,c};};const is=(g,s,c,t)=>{const [r,k]=rc(s);const p=g.board[r][k];return !!p&&p.c===c&&p.t===t;};
/* no black pawn can ever attack the square (its two neighbour files hold none that could still walk to the rank above it) */
const never=(g,s)=>{const q=at(s);return !find(g,'b','p').some(p=>{if(Math.abs(p.c-q.c)!==1||p.r>q.r-1)return false;for(let r=p.r+1;r<=q.r-1;r++)if(g.board[r][p.c]&&g.board[r][p.c].c==='w'&&g.board[r][p.c].t==='p')return false;return true;});};
const CLAIMS={
 3:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/No pawn stands on the c-file/,(g)=>!g.board.some(r=>r[2]&&r[2].t==='p')],
    ['say',/Put a rook on it/,(g,T)=>{const a=judgeAll(T,[]).acc;return a.length>0&&a.every(x=>{const [r,c]=rc(x.u);return g.board[r][c].t==='r'&&x.u[2]==='c';});}],
    ['say',/before Black has brought his pieces out/,(g)=>is(g,'a8','b','r')&&is(g,'b8','b','n')&&is(g,'h8','b','r')&&find(g,'b','k')[0].r===0],
    ['hint',/Either rook can go to c1/,(g,T)=>{const a=judgeAll(T,[]).acc.map(x=>x.u);return ['a1c1','f1c1'].every(u=>a.includes(u))&&a.length===2;}],
    ['hint',/The next stop is c7/,(g,T)=>ends(T).every(e=>is(e,'c7','w','r'))],
    ['won',/Your rook stands on the seventh rank/,(g,T)=>ends(T).every(GOAL[3])],['won',/attacks the pawn on b7 from the side/,(g,T)=>ends(T).every(e=>is(e,'b7','b','p')&&is(e,'c7','w','r')&&bearsL(e,at('c7'),at('b7'),false))]],
 4:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/Black wants to push a pawn to d4/,(g)=>is(g,'d5','b','p')&&E.getLegal(asBlack(g)).some(m=>E.turnUci(m)==='d5d4')],
    ['say',/walk his king in behind it/,(g)=>{const g1=E.makeMove(asBlack(g),E.uciToMove(asBlack(g),'d5d4'));return E.getLegal(asBlack(g1)).some(m=>g1.board[m.fr][m.fc].t==='k'&&sq(m.tr,m.tc)==='d5');}],
    ['say',/no black pawn can chase it away there/,(g,T)=>never(g,'d4')&&ends(T).every(e=>never(e,'d4'))],
    ['hint',/needs two jumps to reach d4/,(g)=>{const n=find(g,'w','n')[0],d=at('d4');if(bearsN(n,d))return false;for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(bearsN(n,{r,c})&&bearsN({r,c},d))return true;return false;}],
    ['hint',/After the first it must already guard that square/,(g,T)=>{const a=judgeAll(T,[]).acc,n=find(g,'w','n')[0];return a.length>0&&a.every(x=>{const [r,c]=rc(x.u);return r===n.r&&c===n.c&&bearsN(at(x.u.slice(2,4)),at('d4'));});}],
    ['won',/Your knight stands on d4/,(g,T)=>ends(T).every(e=>is(e,'d4','w','n'))],['won',/attacks the pawns on b5, e6 and f5/,(g,T)=>ends(T).every(e=>['b5','e6','f5'].every(q=>is(e,q,'b','p')&&bearsN(at('d4'),at(q))))]],
 9:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/You are a knight ahead/,(g)=>material(g)===3&&find(g,'w','n').length===1&&find(g,'b','n').length===0],
    ['say',/Black is about to give mate on g2 or h1/,(g)=>{const b=asBlack(g);const to=E.getLegal(b).filter(m=>E.getStatus(E.makeMove(b,m))==='checkmate').map(m=>sq(m.tr,m.tc)).sort();return to.join(' ')==='g2 h1';}],
    ['say',/Trade the queens, and the mates are gone/,(g,T)=>ends(T).every(e=>{const b=asBlack(e);return !E.getLegal(b).some(m=>E.getStatus(E.makeMove(b,m))==='checkmate');})],
    ['hint',/look at each other along the third rank/,(g)=>{const a=find(g,'w','q')[0],b=find(g,'b','q')[0];return a.r===5&&b.r===5;}],['hint',/Nothing stands between them/,(g)=>bearsL(g,find(g,'w','q')[0],find(g,'b','q')[0],false)],
    ['won',/The queens are off, and so are the mates/,(g,T)=>ends(T).every(GOAL[9])],['won',/You are still a knight ahead/,(g,T)=>ends(T).every(e=>material(e)===3)]],
 8:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/The black king is outside the pawn\u2019s square/,(g)=>inSquare(g)===false],['say',/so it cannot catch the pawn/,(g,T)=>pushes(T)],
    ['hint',/A king outside its square cannot catch it/,(g,T)=>inSquare(g)===false&&pushes(T)],['hint',/each move you spend elsewhere lets that king come a step nearer/,(g,T)=>{const a=judgeAll(T,[]).acc.find(x=>g.board[rc(x.u)[0]][rc(x.u)[1]].t==='k');if(!a)return false;const k0=find(g,'b','k')[0],p=find(g,'w','p')[0],k1=find(E.turnAt(T,[a.u,a.reply]),'b','k')[0];return cheb(k1,{r:0,c:p.c})===cheb(k0,{r:0,c:p.c})-1;}],
    ['won',/The pawn is a queen/,(g,T)=>{const e=mainEnd(T);return !!e&&find(e,'w','q').length===1&&find(e,'w','p').length===0;}],['won',/the black king was too far away to stop it/,(g,T)=>{const e=mainEnd(T);return !!e&&!E.getLegal(e).some(m=>e.board[m.tr][m.tc]);}]],
 16:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/Step in front of the black king with one square between you/,(g,T)=>{const a=judgeAll(T,[]).acc;if(a.length!==1)return false;const g1=E.turnAt(T,[a[0].u]);const w=find(g1,'w','k')[0],b=find(g1,'b','k')[0];return w.c===b.c&&w.r-b.r===2&&g.board[rc(a[0].u)[0]][rc(a[0].u)[1]].t==='k';}],
    ['say',/so that it has to give way/,(g,T)=>{const a=judgeAll(T,[]).acc[0];const g1=E.turnAt(T,[a.u]);const b0=find(g1,'b','k')[0];return g1.turn==='b'&&E.getLegal(g1).every(m=>{const g2=E.makeMove(g1,m);const w=find(g2,'w','k')[0],b=find(g2,'b','k')[0];return !(w.c===b.c&&w.r-b.r===2&&b.r===b0.r);});}],
    ['hint',/the one that has to move gives way/,(g,T)=>{const a=judgeAll(T,[]).acc[0];return facing(E.turnAt(T,[a.u]))&&judgeAll(T,[]).no.some(x=>/takes the opposition/.test(x.body));}],
    ['won',/The pawn is a queen/,(g,T)=>{const e=mainEnd(T);return !!e&&find(e,'w','q').length===1&&find(e,'w','p').length===0;}],['won',/The king led the way and the pawn followed/,(g,T)=>{const ln=playLine(T,false);return ln.done&&/^K/.test(ln.sans[0]);}]],
};
const rows=()=>{const P='the judge: ';const src=fs.readFileSync(APP,'utf8');
  console.log('     bundle: '+APP+'  md5 '+crypto.createHash('md5').update(src).digest('hex').slice(0,12)+'   rules: chess.jsx md5 '+E.SOURCE_MD5);
  {const bad=[];for(const n of FIVE){const T=turn(n);if(!T){bad.push(n+' has no turn');continue;}let g=null;try{g=E.fromFEN(T.fen);}catch(e){}
      const ok=!!g&&find(g,'w','k').length===1&&find(g,'b','k').length===1&&!E.isInCheck(g.board,g.turn==='w'?'b':'w')&&E.getLegal(g).length>0;if(!ok)bad.push(n+': no legal start ('+T.fen+')');
      for(const k of ['head','say','goal','hint','won'])if(typeof T[k]!=='string'||T[k].length<8)bad.push(n+': no '+k);if(!T.kpk&&!(T.book&&T.book.m))bad.push(n+': neither the exact table nor a table of its own');
      if(!src.includes(T.fen))bad.push(n+': its start is not in the bundle');if(!STR[n-1])bad.push(n+': no such idea');}
    L.say(bad.length===0&&STR.length===18,P+'TC-TS12a DENOMINATOR the five ideas '+FIVE.join(', ')+' have a turn with a legal start, the bubble\'s words, a goal line, a hint and the words at the goal, and the bundle carries each'+(bad.length?'; NOT '+bad.join('; '):'')+' ('+FIVE.map(n=>n+' '+(turn(n)?(turn(n).kpk?'on the exact table':'on its own table')+', "'+turn(n).goal+'"':'-')).join('; ')+')',bad);}
  for(const n of IDEAS){const T=turn(n),Q=P+'idea '+n+' ('+(STR[n-1]?STR[n-1].title:'?')+'): ';if(!T){L.say(false,Q+'TC-TS12b no turn to play',null);continue;}
    const a=playLine(T,false),b=playLine(T,true);
    L.say(a.done&&b.done&&!!b.left&&a.mv.join(' ')!==b.mv.join(' '),Q+'TC-TS12b played to its goal twice: along the line Show me plays, '+(a.done?a.sans.join(' ')+' ('+a.n+' moves)':'NOT REACHED - '+a.why)+'; and along another good one, '+(b.done?b.sans.join(' ')+(b.left?' (leaving it at move '+(b.left.at+1)+')':' - THE SAME LINE: no position has a second move that keeps the goal'):'NOT REACHED - '+b.why),{a:a.mv,b:b.mv});
    const s=slipOf(T);const legal=s?replySans(T,s.mv,s.u):[];
    L.say(!!s&&legal.includes(s.reply)&&s.head.length>4&&s.body.length>4,Q+'TC-TS12c a slip'+(s?(s.mv.length?' after '+s.mv.map((u,i)=>sanOf(E.turnAt(T,s.mv.slice(0,i)),u)).join(' '):' at the start')+', '+s.san+': "'+s.head+' '+s.body+'" - the reply it names, '+s.reply+', is '+(legal.includes(s.reply)?'a legal move there':'NO LEGAL MOVE there'):': NONE FOUND - no position on its two lines has a move to refuse with a reply to name'),s);
    const w=whole(T);
    L.say(w.n>0&&w.ends>0&&w.dead===0&&w.far===0&&w.unsaid===0&&w.soft===0&&w.bad.length===0,Q+'TC-TS12d the whole turn: '+w.n+' positions he can reach, '+w.acc+' moves that keep the goal, '+w.no+' refused, the goal reached at '+w.ends+' ends; '+w.dead+' positions with no move that keeps it, '+w.far+' from which Show me does not reach the goal, '+w.unsaid+' refusals whose named reply is no legal move'+(T.kpk?'; of '+w.ans+' answers of the king '+w.soft+' that do not hold out as long as he can':'')+(w.bad.length?'; '+w.bad.slice(0,3).join('; '):''),w.bad);
    /* e: what the sentences of every refusal say of the board */
    {const bad=[];let said={pawn:0,square:0,opp:0,queen:0,rook:0,hit:0,guard:0,stands:0,past:0,stale:0,plain:0,board:0};const seen=new Set(),q=[[]];const gf=T.kpk?null:goalOf(n,T);let ends=0;
      while(q.length){const mv=q.shift();const {g,acc,no}=judgeAll(T,mv);if(!g)continue;const key=E.toFEN(g).split(' ').slice(0,2).join(' ');if(seen.has(key))continue;seen.add(key);
        for(const x of no){const t=x.head+' '+x.body;const g1=E.turnAt(T,[...mv,x.u]);const r=named(x);const m=r&&E.getLegal(g1).find(y=>sanOf(g1,E.turnUci(y))===r);const g2=m?E.makeMove(g1,m):null;const w=[];
          if(/is stalemate/.test(t)){said.stale++;if(E.getStatus(g1)!=='stalemate')w.push('not stalemate');}
          else if(/takes the queen/.test(t)){said.queen++;if(!g2||find(g2,'w','q').length)w.push('the queen stands');}
          else if(/next his rook comes to c8, and the file is not yours alone/.test(t)){said.rook++;if(!g2||!E.getLegal(asBlack(g2)).some(y=>g2.board[y.fr][y.fc].t==='r'&&sq(y.tr,y.tc)==='c8'))w.push('no black rook can come to c8 next');}
          else if(/your knight is hit and has to move/.test(t)){said.hit++;const kn=g2&&find(g2,'w','n')[0];if(!kn||!E.getLegal(asBlack(g2)).some(y=>y.tr===kn.r&&y.tc===kn.c&&g2.board[y.fr][y.fc].t==='p'))w.push('no black pawn attacks the knight');}
          else if(/ and hits your knight/.test(t)){said.hit++;const kn=g2&&find(g2,'w','n')[0];if(!kn||!E.getLegal(asBlack(g2)).some(y=>y.tr===kn.r&&y.tc===kn.c))w.push('nothing of Black attacks the knight');}
          else if(/his king guards c7 now/.test(t)){said.guard++;const k=g2&&find(g2,'b','k')[0];if(!k||cheb(k,at('c7'))!==1)w.push('the king is not beside c7');}
          else if(/the pawn stands on your knight\u2019s square now/.test(t)){said.stands++;if(!g2||!is(g2,'d4','b','p'))w.push('no black pawn on d4');}
          else if(/his king guards the pawn on d4 now/.test(t)){said.guard++;const k=g2&&find(g2,'b','k')[0];if(!k||!is(g2,'d4','b','p')||cheb(k,at('d4'))!==1)w.push('no black king beside a black pawn on d4');}
          else if(/the pawn has gone past d4/.test(t)){said.past++;if(!g2||!is(g2,'d3','b','p'))w.push('no black pawn on d3');}
          else if(/takes the pawn/.test(t)){said.pawn++;if(!g2||find(g2,'w','p').length)w.push('the pawn stands');}
          else if(/inside the pawn\u2019s square/.test(t)){said.square++;if(!g2||inSquare(g2)!==true)w.push('the king is outside the square');}
          else if(/takes the opposition/.test(t)){said.opp++;if(!g2||!facing(g2))w.push('the kings do not face each other with one square between');}
          else if(/with best play it is a draw/.test(t))said.plain++;else said.board++;
          if(w.length&&bad.length<5)bad.push(x.san+': "'+t+'" - '+w.join(', '));}
        for(const j of acc){const m2=[...mv,j.u,...(j.reply?[j.reply]:[])];if(j.done){ends++;const e=E.turnAt(T,m2);if(T.kpk?!(find(e,'w','q').length===1&&!E.getLegal(e).some(y=>e.board[y.tr][y.tc])&&E.getStatus(e)!=='stalemate'):!(gf&&gf(e))){if(bad.length<5)bad.push('the goal is not on the board after '+m2.join(' '));}}else q.push(m2);}}
      L.say(bad.length===0&&ends>0&&(T.kpk||!!gf),Q+'TC-TS12e what its refusals say of the board is true of it ('+Object.keys(said).filter(k=>said[k]).map(k=>said[k]+' '+({pawn:'take the pawn',square:'inside the square',opp:'take the opposition',queen:'take the queen',rook:'a rook that can come to c8',hit:'the knight hit',guard:'the king beside c7 or the pawn on d4',stands:'the pawn on d4',past:'the pawn past d4',stale:'stalemate',plain:'a draw with best play (the engine block reads one)',board:'by the board\'s own reason or the reply alone'})[k]).join(', ')+'), and the goal "'+T.goal+'" is on the board at each of its '+ends+' ends'+(bad.length?'; NOT '+bad.join('; '):''),bad);}
    /* f: the claims of its sentences */
    {const C=CLAIMS[n]||[];const g=E.fromFEN(T.fen);const bad=[];for(const [k,re,fn] of C){let ok=false;try{ok=re.test(T[k])&&fn(g,T,n)===true;}catch(e){ok=false;}if(!ok)bad.push(k+' "'+String(re).slice(1,48)+'"'+(re.test(T[k]||'')?' DOES NOT HOLD':' IS NOT IN ITS WORDS'));}
      L.say(C.length>=4&&bad.length===0,Q+'TC-TS12f '+C.length+' claims of its sentences hold on its position'+(bad.length?'; NOT '+bad.join('; '):'')+(C.length<4?' - FEWER THAN FOUR CLAIMS ARE WRITTEN FOR IT':''),bad);}
  }};

/* the repository's own Stockfish, one thread, a fixed depth: the best n moves of a position, mover's view (as gate 496's best3) */
const bestN=(fen,n,depth)=>new Promise((done)=>{const p=spawn('node',[path.join(ROOT,'stockfish-18-lite-single.js')],{cwd:ROOT});let buf='',ls=[],to=null;
  const end=()=>{clearTimeout(to);try{p.kill();}catch(e){}done(ls.filter(Boolean).map(l=>{const s=/score (cp|mate) (-?\d+)/.exec(l),v=/ pv (\S+)/.exec(l);return {m:v[1],mate:s[1]==='mate'?+s[2]:null,v:s[1]==='mate'?(+s[2]>0?100:-100):(+s[2])/100};}));};to=setTimeout(end,120000);
  p.on('error',end);p.stdout.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\n'))>=0){const l=buf.slice(0,i).trim();buf=buf.slice(i+1);if(l==='uciok'){p.stdin.write('setoption name Threads value 1\nsetoption name MultiPV value '+n+'\nposition fen '+fen+'\ngo depth '+depth+'\n');}else if(/^info .* pv /.test(l)){const m=/multipv (\d+)/.exec(l);ls[(m?+m[1]:1)-1]=l;}else if(/^bestmove/.test(l))end();}});p.stdin.write('uci\n');});
/* the nearest position of a turn that has both a move that keeps the goal and a move to refuse */
const forkOf=(T)=>{for(const other of [false,true]){const ln=playLine(T,other);for(let k=0;k<=ln.mv.length;k+=2){const mv=ln.mv.slice(0,k);const J=judgeAll(T,mv);if(J.acc.length&&J.no.length)return {mv,...J};}}return null;};
const engine=async()=>{const P='the engine: ';const show=(x)=>x.m+' '+(x.mate!=null?'mate in '+x.mate:x.v.toFixed(2));
  for(const n of IDEAS){const T=turn(n),Q=P+'idea '+n+' ('+(STR[n-1]?STR[n-1].title:'?')+'): ';const F=T&&forkOf(T),s=T&&slipOf(T);if(!T||!F||!s){L.say(false,Q+'TC-TS12g no position of its turn has both a move that keeps the goal and a move to refuse',null);continue;}
    const depth=T.kpk?26:18,fen=E.toFEN(F.g),A=F.acc.map(x=>x.u);const r=await bestN(fen,A.length+1,depth);const top=r.slice(0,A.length),next=r[A.length];
    const setOk=top.length===A.length&&top.every(x=>A.includes(x.m)),low=top.length?Math.min(...top.map(x=>x.v)):-999;
    const clear=!!next&&(T.kpk?(low>=2&&next.v<=0.5):(low-next.v>=1));
    /* the slip, then the reply its sentence names: the engine's reading for the learner, who is to move again */
    const g1=E.turnAt(T,[...s.mv,s.u]);const rm=g1&&E.getLegal(g1).find(y=>sanOf(g1,E.turnUci(y))===s.reply);const g2=rm?E.makeMove(g1,rm):null;const mated=!!g2&&E.getStatus(g2)==='checkmate';const after=(g2&&!mated)?(await bestN(E.toFEN(g2),1,depth))[0]:null;
    const kept=(await bestN(E.toFEN(E.turnAt(T,s.mv)),1,depth))[0];   /* the best there is where the slip was played */
    const gone=mated||!!after&&!!kept&&(T.kpk?(Math.abs(after.v)<=0.5&&kept.v>=2):(kept.v-after.v>=1));
    /* 'the other side defends as well as it can', on a turn's own table (the exact table's answers are read in d): the score after each kept move's answer is not better for him than the engine held before it */
    const soft=[],said=[];if(!T.kpk)for(const a of F.acc)if(a.reply){const before=(r.find(x=>x.m===a.u)||{}).v,g3=E.turnAt(T,[...F.mv,a.u,a.reply]);const w=g3?(await bestN(E.toFEN(g3),1,depth))[0]:null;if(!w||before==null){soft.push(a.u+' '+a.reply+' not read');continue;}said.push(a.u+' '+a.reply+' '+before.toFixed(2)+' then '+w.v.toFixed(2));if(w.v-before>0.6)soft.push(a.u+' '+a.reply+' gives him '+(w.v-before).toFixed(2));}
    L.say(setOk&&clear&&gone&&soft.length===0,Q+'TC-TS12g at '+fen+' (depth '+depth+') the '+A.length+' move'+(A.length>1?'s':'')+' that keep'+(A.length>1?'':'s')+' the goal ('+A.join(', ')+') '+(setOk?'are':'ARE NOT')+' the engine\'s best - '+r.map(show).join(', ')+' - '+(clear?'clear of':'NOT CLEAR OF')+' the next; after the slip '+s.san+' and '+s.reply+(mated?' he is checkmated':' the engine reads '+(after?show(after):'nothing'))+' where it read '+(kept?show(kept):'nothing')+' before: the goal is '+(gone?'gone':'NOT GONE')+(T.kpk?'':'; Black\'s answer to each move that keeps the goal gives nothing away ('+(said.join(', ')||'none is answered there')+')'+(soft.length?' BUT '+soft.join('; '):'')),{r,after,kept,soft});}};

/* ── the screen ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────── */
/* the 64 squares as drawn: a picture a piece, '' an empty square (gate 496's reading) */
const PICS=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>100).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];if(!g)return null;
  return [...g.children].slice(0,64).map(c=>{const i=c.querySelector('img');return {p:i?i.getAttribute('src'):((c.textContent||'').replace(/[a-h1-8\s]/g,'')||''),bg:getComputedStyle(c).backgroundColor,ring:/inset/.test(getComputedStyle(c).boxShadow||''),dot:[...c.children].some(x=>x.getAttribute('aria-hidden')==='true'&&getComputedStyle(x).borderRadius==='50%')};});};
const fenA=(f)=>{const o=[];for(const c of f.split(' ')[0]){if(c==='/')continue;if(/\d/.test(c)){for(let k=0;k<+c;k++)o.push('');}else o.push(c);}return o;};
/* one picture stands for one piece, both ways, and every empty square is empty */
const fits=(pics,fen)=>{if(!pics||pics.length!==64)return 'no board of 64 squares';const a=fenA(fen),k={},v={};for(let i=0;i<64;i++){const x=pics[i].p;if(!!a[i]!==!!x)return (a[i]?'nothing drawn':'a piece drawn')+' on '+sq(Math.floor(i/8),i%8);if(a[i]){if(k[x]&&k[x]!==a[i])return 'one picture for two pieces';if(v[a[i]]&&v[a[i]]!==x)return 'two pictures for one piece';k[x]=a[i];v[a[i]]=x;}}return '';};
const samePics=(p,q)=>!!p&&!!q&&p.length===64&&q.length===64&&p.every((x,i)=>x.p===q[i].p);
/* a line of the page found by its words (not in a bubble): how many lines it is drawn on, whether each is whole inside every box that clips it, its type size, and whether it is on top there */
const LINE=(t)=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim();const own=e=>norm([...e.childNodes].filter(x=>x.nodeType===3).map(x=>x.data).join(''));
  const shown=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none'||+c.opacity<0.05)return false;}return true;};
  const e=[...document.querySelectorAll('div,span')].find(x=>!x.closest('[role=dialog]')&&own(x)===norm(t)&&shown(x));if(!e)return null;const fs=parseFloat(getComputedStyle(e).fontSize);
  let ct=-1e9,cb=1e9;for(let x=e;x&&x!==document.documentElement;x=x.parentElement){const c=getComputedStyle(x);if(c.overflowY!=='visible'){const q=x.getBoundingClientRect();ct=Math.max(ct,q.top+(parseFloat(c.borderTopWidth)||0));cb=Math.min(cb,q.bottom-(parseFloat(c.borderBottomWidth)||0));}}
  const rs=[];for(const n of e.childNodes){if(n.nodeType!==3||!/\S/.test(n.data))continue;const g=document.createRange();g.selectNodeContents(n);for(const q of g.getClientRects())if(q.width>0.5&&q.height>0.5)rs.push(q);}
  const tops=[...new Set(rs.map(q=>Math.round(q.top)))];const whole=rs.length>0&&rs.every(q=>{const it=q.top+(q.height-fs)/2,ib=q.bottom-(q.height-fs)/2;return it>=ct-0.6&&ib<=cb+0.6&&q.top>=0&&q.bottom<=innerHeight&&q.left>=0&&q.right<=innerWidth;});
  const f=rs[0],h=f?document.elementFromPoint(f.left+Math.min(20,f.width/2),f.top+f.height/2):null;return {lines:tops.length,whole,fs,hit:!!h&&(h===e||e.contains(h)),t:f?Math.round(f.top*10)/10:null,b:f?Math.round(f.bottom*10)/10:null};};
/* a tap found by its name: the room it takes round its own centre, its pill's words and type, whether the pill is whole inside the bubble (or the card) it stands in and over none of its words */
const PILL=(name)=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim();const r1=v=>Math.round(v*10)/10;
  const shown=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none'||+c.opacity<0.05)return false;}return true;};
  const bt=[...document.querySelectorAll('button')].find(x=>shown(x)&&(x.getAttribute('aria-label')||'')===name);if(!bt)return null;const pill=bt.querySelector('span')||bt;const q=pill.getBoundingClientRect(),cx=q.left+q.width/2,cy=q.top+q.height/2;
  const hit=(x,y)=>{const h=document.elementFromPoint(x,y);return !!h&&(h===bt||bt.contains(h));};const walk=(dx,dy)=>{let k=0;while(k<120&&hit(cx+dx*(k+1)*0.5,cy+dy*(k+1)*0.5))k++;return k*0.5;};const met=hit(cx,cy);
  const box=bt.closest('[role=dialog]')||(()=>{for(let x=bt.parentElement;x&&x!==document.body;x=x.parentElement){const c=getComputedStyle(x);if(parseFloat(c.borderTopWidth)>0&&parseFloat(c.borderTopLeftRadius)>0)return x;}return null;})();const o=box?box.getBoundingClientRect():null;
  let over=0;if(box){const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!/\S/.test(n.data)||bt.contains(n)||(n.parentElement&&n.parentElement.closest('button')))continue;const g=document.createRange();g.selectNodeContents(n);for(const z of g.getClientRects())if(z.width>0.5&&z.height>0.5&&z.left<q.right-0.5&&z.right>q.left+0.5&&z.top<q.bottom-0.5&&z.bottom>q.top+0.5)over++;}}
  return {says:norm(pill.textContent),fs:parseFloat(getComputedStyle(pill).fontSize),met,rw:met?r1(walk(-1,0)+walk(1,0)+0.5):0,rh:met?r1(walk(0,-1)+walk(0,1)+0.5):0,x:r1(cx),y:r1(cy),inBox:!!o&&q.left>=o.left-0.5&&q.right<=o.right+0.5&&q.top>=o.top-0.5&&q.bottom<=o.bottom+0.5&&q.top>=0&&q.bottom<=innerHeight,dialog:!!bt.closest('[role=dialog]'),over};};
/* the smallest type among the words of every open bubble and of the card that holds the goal line */
const MINFS=(t)=>{const shown=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.visibility==='hidden'||c.display==='none'||+c.opacity<0.05)return false;}return true;};
  const boxes=[...document.querySelectorAll('[role=dialog]')].filter(shown);const e=[...document.querySelectorAll('div,span')].find(x=>!x.closest('[role=dialog]')&&[...x.childNodes].some(n=>n.nodeType===3&&n.data.replace(/\s+/g,' ').trim()===t)&&shown(x));
  for(let x=e&&e.parentElement;x&&x!==document.body;x=x.parentElement){const c=getComputedStyle(x);if(parseFloat(c.borderTopWidth)>0&&parseFloat(c.borderTopLeftRadius)>0){boxes.push(x);break;}}
  let min=99,what='';for(const b of boxes){const w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!/\S/.test(n.data)||!n.parentElement||!shown(n.parentElement))continue;const f=parseFloat(getComputedStyle(n.parentElement).fontSize);if(f<min){min=f;what=n.data.trim().slice(0,24);}}}return {min,what,boxes:boxes.length};};
const NAMES=[/^Back$/,/^Menu and settings$/,/^Flip$/,/^Previous idea$/,/^Next idea$/,/^Idea \d+ of \d+/];const sig=(m)=>m?NAMES.map(re=>byName(m,re)[0]||null):[];const eq=(p,q)=>!!p&&!!q&&p.length===q.length&&p.every((x,i)=>same(x,q[i]));
const GOLD='rgb(216, 178, 74)',GREEN='rgb(82, 183, 136)';

const screen=async(G)=>{const P=G.k+': ';const b=await launch(G,'g585-'+G.k);let err=null,t0=null;const R={};const need=[/^Back$/,/^Menu and settings$/,/^Hint$/,/^Show me$/,/^Flip$/,/^Previous idea$/,/^Next idea$/,/^Idea \d+ of \d+/];const GB=Object.assign({},G,{need});
  const wait=(ms)=>b.page.waitForTimeout(ms);const rd=(a)=>b.page.evaluate(READ,a||{});const pics=()=>b.page.evaluate(PICS);
  const store=()=>b.page.evaluate(()=>{const j=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};return {place:j('ct_tacplace'),d3:j('ct_daily3'),tac:j('ct_tacsolved')};});
  /* a control by its name (its aria-label, else its words), the one that is on top where it stands */
  const spot=(re)=>b.page.evaluate((s)=>{const re=new RegExp(s,'u');for(const x of document.querySelectorAll('button,[role=button]')){const q=x.getBoundingClientRect();if(!(q.width>1&&q.height>1)||getComputedStyle(x).visibility==='hidden')continue;if(!re.test((x.getAttribute('aria-label')||(x.textContent||'')).replace(/\s+/g,' ').trim()))continue;const cx=q.left+q.width/2,cy=q.top+q.height/2;if(cx<0||cy<0||cx>=innerWidth||cy>=innerHeight)continue;const h=document.elementFromPoint(cx,cy);if(h&&(h===x||x.contains(h)))return [cx,cy,x.getAttribute('aria-label')||''];}return null;},re);
  const tap=async(re,ms)=>{const p=await spot(re);if(!p)throw new Error('no control says '+re);await b.page.mouse.click(p[0],p[1]);await wait(ms==null?450:ms);return p;};
  const count=()=>b.page.evaluate(()=>{for(const e of document.querySelectorAll('button,[aria-label]')){const m=/^Idea (\d+) of 18, /.exec(e.getAttribute('aria-label')||'');if(m)return +m[1];}return null;});
  /* a row of the idea list by its number, scrolled to the middle of its list first, as a finger does on a short screen */
  const row=async(n)=>{await b.page.evaluate((n)=>{const e=[...document.querySelectorAll('[role=dialog] button')].find(x=>(x.getAttribute('aria-label')||(x.textContent||'')).trim().startsWith(n+'. '));if(e)e.scrollIntoView({block:'center'});},n);await wait(150);return spot('^'+n+'\\. ');};
  const goIdea=async(n)=>{if((await count())===n)return;await tap('^Idea \\d+ of 18, ',500);await row(n);await tap('^'+n+'\\. ',600);};
  const lesson=(n)=>rd({says:'^(\u{1F440} .*)?'+esc(STR[n-1].text.slice(0,24)),dialog:true});
  /* his move on the screen: the piece, then the square; ms until the board shows the position after the moves `after` (with the reply, where one comes) */
  const play=async(T,u,after)=>{await b.tapSq(u.slice(0,2));const c=await b.sqCenter(u.slice(2,4));const want=E.toFEN(E.turnAt(T,after));const t=Date.now();await b.page.mouse.click(c.x,c.y);
    for(;;){const ms=Date.now()-t;if(fits(await pics(),want)==='')return Date.now()-t;if(ms>3000)return null;await wait(40);}};
  /* from the moves mv to the goal along the line Show me plays: the slowest reply, and whether every position came */
  const toGoal=async(T,mv0)=>{let mv=mv0.slice(),slow=0,n=0,lost=null;for(let i=0;i<40;i++){const u=E.turnShow(T,tb(T),mv);const j=u&&judgeAll(T,mv).acc.find(x=>x.u===u);if(!j){lost='no move to play after '+mv.join(' ');break;}const after=[...mv,j.u,...(j.reply?[j.reply]:[])];const ms=await play(T,j.u,after);if(ms==null){lost='the board never showed '+after.join(' ');break;}if(j.reply)slow=Math.max(slow,ms);n++;mv=after;await wait(460);if(j.done)break;}return {mv,slow,n,lost};};
  const openTurn=async(n,byX)=>{const m=await lesson(n);if(byX&&m.bub&&m.bub.close){const c=m.bub.close;await b.page.mouse.click(c.l+c.w/2,c.t+c.h/2);}else await tap('^Your turn$',0);await wait(500);return m;};
  const ids=IDEAS.slice();
  try{await b.open();await D.states['tactics'](b);await b.settle(900);t0=await rd({});await tap('^Strategy$',500);await b.settle(400);
    if(G.card){const n=ids[0],T=turn(n),r=R[n]={};await goIdea(n);await b.settle(300);r.dialog=(await lesson(n)).bub;r.pill=await b.page.evaluate(PILL,'Your turn');r.m0=await rd({});await tap('^Your turn$',500);r.m1=await rd({});r.goal=await b.page.evaluate(LINE,'\u{1F3AF} '+T.goal);r.task=await b.page.evaluate(LINE,T.say);r.fit=fits(await pics(),T.fen);
      const u=E.turnShow(T,tb(T),[]),j=judgeAll(T,[]).acc.find(x=>x.u===u);r.ms=await play(T,u,[u,...(j.reply?[j.reply]:[])]);await wait(460);r.back=await b.page.evaluate(PILL,'The idea');await tap('^The idea$',500);r.m2=await rd({});r.eyes=await b.page.evaluate(LINE,'\u{1F440} '+STR[n-1].look);}
    else for(let i=0;i<ids.length;i++){const n=ids[i],T=turn(n),r=R[n]={};if(!T)continue;await goIdea(n);await b.settle(300);r.at=await count();
      /* reading */
      r.m0=await lesson(n);await b.page.evaluate(()=>{const d=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getAttribute('aria-label')==='The lesson');const sc=d&&[d,...d.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY));if(sc)sc.scrollTop=sc.scrollHeight;});await wait(120);   /* on a short phone the lesson scrolls in its bubble and the tap ends its words: read it at their end */
      r.pill=await b.page.evaluate(PILL,'Your turn');r.p0=await pics();await shot(b,G.k+'-'+n+'-1-reading');
      /* the turn starts: by the x on one idea, by Your turn on the next */
      r.byX=i%2===0;await openTurn(n,r.byX);r.m1=await rd({says:'^Your turn: ',dialog:true});r.p1=await pics();r.goal=await b.page.evaluate(LINE,'\u{1F3AF} '+T.goal);r.fs1=await b.page.evaluate(MINFS,'\u{1F3AF} '+T.goal);r.tail1=await sqOf(b,G.side?'a6':'d8');await shot(b,G.k+'-'+n+'-2-your-turn');
      if(i===1){   /* Hint, twice; then Show me */
        await tap('^Hint$',450);r.h1=await rd({says:'^\u{1F4A1}',dialog:true});await tap('^Hint$',450);r.h2=await rd({says:'^\u{1F4A1}',dialog:true});
        await tap('^Show me$',450);r.s1=await rd({says:'^The move is ',dialog:true});r.sp=await pics();r.su=E.turnShow(T,tb(T),[]);r.sat=await sqOf(b,r.su.slice(2,4));await shot(b,G.k+'-'+n+'-3-show-me');
        const g=await toGoal(T,[]);r.shownEnd=await rd({says:'Goal reached',dialog:true});r.shownGo=g;r.shownStore=await store();await tap('^Idea \\d+ of 18, ',500);r.shownRow=await row(n);await tap('^Close$',400);
        await tap('^Show the whole lesson$',500);await openTurn(n,true);r.m1b=await rd({says:'^Your turn: ',dialog:true});}
      /* the slip found in node */
      const s=slipOf(T);r.s=s;if(s){let mv=[];for(let k=0;k<s.mv.length;k+=2){const ms=await play(T,s.mv[k],s.mv.slice(0,k+2));if(ms==null)throw new Error('idea '+n+': the board never showed '+s.mv.slice(0,k+2).join(' '));mv=s.mv.slice(0,k+2);await wait(460);}
        r.pb=await pics();await b.tapSq(s.u.slice(0,2));r.sel=await pics();await b.tapSq(s.u.slice(2,4));await wait(400);r.ms=await rd({says:esc(s.head.slice(0,10)),dialog:true});r.pa=await pics();r.sat2=await sqOf(b,s.u.slice(2,4));await shot(b,G.k+'-'+n+'-4-a-slip');}
      /* leaving and coming back, on the longest turn */
      let mv=s?s.mv.slice():[];
      if(n===16||(ids.indexOf(16)<0&&i===ids.length-1)){const K=r.keep={};for(let k=0;k<2;k++){const u=E.turnShow(T,tb(T),mv),j=judgeAll(T,mv).acc.find(x=>x.u===u);if(!j||j.done)break;const after=[...mv,j.u,...(j.reply?[j.reply]:[])];if((await play(T,j.u,after))==null)throw new Error('idea '+n+': the board never showed '+after.join(' '));mv=after;await wait(460);}
        K.mv=mv.slice();K.p=await pics();K.st=await store();await tap('^Back$',800);await D.states['tactics'](b);await b.settle(800);K.at=await count();K.p2=await pics();K.m=await rd({});K.intro=(await rd({says:'^Your turn: ',dialog:true})).bub;
        await tap(n<18?'^Next idea$':'^Previous idea$',500);await tap(n<18?'^Previous idea$':'^Next idea$',500);K.p3=await pics();K.m3=await rd({});
        await tap('^Show the whole lesson$',500);K.les=await lesson(n);K.p4=await pics();if(K.les.bub&&K.les.bub.close){const c=K.les.bub.close;await b.page.mouse.click(c.l+c.w/2,c.t+c.h/2);await wait(500);}K.p5=await pics();K.intro2=(await rd({says:'^Your turn: ',dialog:true})).bub;}
      /* to the goal */
      const g=await toGoal(T,mv);r.go=g;r.end=await rd({says:'Goal reached',dialog:true});r.pe=await pics();r.done=await b.page.evaluate(LINE,'\u2713 '+T.goal);r.fs2=await b.page.evaluate(MINFS,'\u2713 '+T.goal);r.st=await store();r.tail2=await sqOf(b,G.side?'a6':'d8');await shot(b,G.k+'-'+n+'-5-the-goal');
      await tap('^Idea \\d+ of 18, ',500);r.row=await row(n);await tap('^Close$',400);
      if(i===0){   /* the same turn finished again: nothing more is counted */
        await tap('^Show the whole lesson$',500);await openTurn(n,true);const g2=await toGoal(T,[]);r.again=g2;r.st2=await store();}
    }
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,240);}
  const u=(m)=>m&&m.bub?m.bub.text:null;const first=ids.find(n=>R[n]&&R[n].m0);
  if(G.card){const n=ids[0],T=turn(n),r=R[n]||{};const hs=(m)=>m?byName(m,/^Hint$/).length+byName(m,/^Show me$/).length:-1;
    L.say(!err&&!r.dialog&&!!r.pill&&r.pill.met&&r.pill.rh>=43.5&&r.pill.rw>=43.5&&r.pill.fs>=12&&r.pill.inBox&&r.pill.over===0&&hs(r.m0)===0&&!!r.goal&&r.goal.whole&&!!r.task&&r.task.whole&&r.fit===''&&hs(r.m1)===2&&r.ms!=null&&r.ms<=1000&&!!r.back&&r.back.met&&hs(r.m2)===0&&!!r.eyes,
      P+'TC-TS12t idea '+n+' on the tablet: no bubble opens ('+(r.dialog?'ONE DID':'none')+'); the card ends with "'+(r.pill?r.pill.says:'NOTHING')+'" (a tap of '+(r.pill?r.pill.rw+' by '+r.pill.rh:'-')+', type '+(r.pill?r.pill.fs:'-')+'); the tap puts the goal ('+(r.goal?(r.goal.whole?'whole':'CUT'):'MISSING')+') and the task ('+(r.task?(r.task.whole?'whole':'CUT'):'MISSING')+') in the card, the turn\'s position on the board ('+(r.fit===''?'yes':'NO: '+r.fit)+') and Hint and Show me in the row ('+hs(r.m1)+' of 2, none while reading: '+hs(r.m0)+'); a move is answered in '+r.ms+' ms; The idea brings the lesson back ('+(r.eyes?'yes':'NO')+', Hint and Show me gone: '+(hs(r.m2)===0?'yes':'NO')+')'+(err?' ('+err+')':''),{pill:r.pill,goal:r.goal});
    L.say(b.errs.length===0,P+'TC-TS12z zero app errors',b.errs.slice(0,3));await b.close();return;}
  L.say(!err&&!!t0&&!!first&&ids.every(n=>R[n]&&R[n].at===n&&R[n].end),P+'TC-TS12a PRECONDITION Strategy is up and '+ids.filter(n=>R[n]&&R[n].end).length+' of '+ids.length+' turns ('+ids.join(', ')+') were opened and played to the end'+(err?' ('+err+')':''),{at:ids.map(n=>R[n]&&R[n].at)});
  for(const n of ids){const T=turn(n),r=R[n];const Q=P+'idea '+n+': ';if(!T||!r||!r.m0){L.note(Q+'not reached: its lines were not judged');L.say(false,Q+'TC-TS12h not reached',null);continue;}
    const les=norm(STR[n-1].text),lt=u(r.m0)||'';const pl=r.pill;
    L.say(flat(lt).endsWith(flat(les)+'Yourturn')&&!!pl&&pl.says==='Your turn'&&pl.dialog&&pl.met&&pl.rw>=43.5&&pl.rh>=43.5&&pl.fs>=12&&pl.inBox&&pl.over===0&&byName(r.m0,/^Hint$/).length===0&&byName(r.m0,/^Show me$/).length===0,
      Q+'TC-TS12h reading: the lesson\'s bubble ends "'+lt.slice(-34)+'"; Your turn takes a tap of '+(pl?pl.rw+' by '+pl.rh:'NOTHING')+' in type of '+(pl?pl.fs:'-')+', '+(pl&&pl.inBox?'whole inside the bubble':'NOT WHOLE INSIDE THE BUBBLE')+', over '+(pl?pl.over:'-')+' of its words; Hint '+byName(r.m0,/^Hint$/).length+' and Show me '+byName(r.m0,/^Show me$/).length+' in the row while reading',{pill:pl});
    const m1=r.m1,hint=m1&&byName(m1,/^Hint$/)[0],sm=m1&&byName(m1,/^Show me$/)[0],fl=m1&&byName(m1,/^Flip$/)[0],th=t0&&byName(t0,/^Hint$/)[0],ts=t0&&byName(t0,/^Show answer$/)[0];const want='Your turn: '+T.head+' '+norm(T.say);
    L.say(u(m1)===want&&fits(r.p1,T.fen)===''&&!!hint&&!!sm&&!!fl&&hint.hit&&sm.hit&&!hint.dis&&!sm.dis&&same(hint,th)&&same(sm,ts)&&hint.h>=43.5&&sm.h>=43.5&&hint.w>=43.5&&sm.w>=43.5&&hint.r<=sm.l+0.5&&sm.r<=fl.l+0.5&&!!r.goal&&r.goal.lines===1&&r.goal.whole&&r.goal.hit&&r.goal.fs>=12,
      Q+'TC-TS12i started by '+(r.byX?'the x':'Your turn')+': the bubble says "'+String(u(m1)).slice(0,60)+'..."'+(u(m1)===want?'':' NOT "'+want.slice(0,60)+'..."')+'; the board is the turn\'s own position ('+(fits(r.p1,T.fen)===''?'yes':'NO: '+fits(r.p1,T.fen))+'); Hint '+pt(hint)+' and Show me '+pt(sm)+' stand left of Flip '+pt(fl)+', where Tactics has its two ('+(same(hint,th)&&same(sm,ts)?'yes':'NO: '+pt(th)+' and '+pt(ts))+'); the card\'s first line is the goal "'+T.goal+'" on '+(r.goal?r.goal.lines+' line, '+(r.goal.whole?'whole':'CUT')+', type '+r.goal.fs:'NO LINE'),{goal:r.goal,hint,sm});
    {const s0=sig(r.m0),s1=sig(m1);L.say(!!m1&&same(r.m0.board,m1.board)&&same(m1.board,t0.board)&&s0.every(Boolean)&&eq(s0,s1)&&m1.root[0]<=m1.root[1]&&(!r.end||(same(r.end.board,m1.board)&&eq(sig(r.end),s1))),
      Q+'TC-TS12j the board is the same box while reading ('+pt(r.m0.board)+'), while playing ('+pt(m1&&m1.board)+'), at the goal ('+pt(r.end&&r.end.board)+') and on Tactics ('+pt(t0.board)+'); Back, the menu, Flip, Previous, Next and the count stand where they stood ('+(eq(s0,s1)?'yes':'NO: '+s0.map((x,i)=>same(x,s1[i])?'':String(NAMES[i])+' '+pt(x)+' then '+pt(s1[i])).filter(Boolean).join(', '))+'); the page does not scroll ('+(m1?m1.root.join(' of '):'-')+')',{s0,s1});}
    {const s=r.s,ms=r.ms;const want=s?norm(s.head+' '+s.body):'';const pk=s&&r.sel&&r.sel[rc(s.u.slice(0,2))[0]*8+rc(s.u.slice(0,2))[1]];
      L.say(!!s&&u(ms)===want&&samePics(r.pb,r.pa)&&!!pk&&pk.ring&&!!r.sel&&r.sel.some(x=>x.dot),Q+'TC-TS12k the slip '+(s?s.san:'(none found)')+': the bubble says "'+String(u(ms)).slice(0,90)+'"'+(u(ms)===want?', the judge\'s own words':' NOT "'+want.slice(0,90)+'"')+'; the piece picked up stood in a frame with '+(r.sel?r.sel.filter(x=>x.dot).length:0)+' dots on the squares it may go to; the board is square for square as before the move ('+(samePics(r.pb,r.pa)?'yes':'NO')+')',{want,got:u(ms)});
      if(ms&&ms.bub)bubble(Q,'the slip\'s sentence',ms,m1,r.sat2,GB,/lets it slip|is stalemate|hangs|drops|allows mate/,'TC-TS12p-slip-');}
    if(m1&&m1.bub)bubble(Q,'the turn\'s bubble',m1,r.m0,r.tail1,GB,/^Your turn: /,'TC-TS12p-turn-');
    {const g=r.go,e=r.end;const hd=e&&byName(e,/^Hint$/)[0],sd=e&&byName(e,/^Show me$/)[0];const want='\u2713 Goal reached! '+norm(T.won);
      L.say(!!g&&!g.lost&&u(e)===want&&g.slow<=1000&&!!hd&&!!sd&&hd.dis&&sd.dis&&!!r.done&&r.done.whole&&r.done.lines===1,Q+'TC-TS12l played to the goal on the screen ('+(g?g.n+' moves'+(g.lost?', LOST: '+g.lost:''):'not played')+'): the slowest reply was on the board '+(g?g.slow:'-')+' ms after his move; the bubble says "'+String(u(e)).slice(0,70)+'..."'+(u(e)===want?'':' NOT "'+want.slice(0,70)+'..."')+'; Hint and Show me are switched off ('+(hd&&sd&&hd.dis&&sd.dis?'yes':'NO')+'); the goal line reads "\u2713 '+T.goal+'" ('+(r.done?(r.done.whole?'whole':'CUT'):'MISSING')+')',{g,e:u(e)});
      if(e&&e.bub)bubble(Q,'the goal\'s bubble',e,m1,r.tail2,GB,/Goal reached/,'TC-TS12p-goal-');}
    {const d=r.st&&r.st.d3,tac=(r.st&&r.st.tac)||[];const i=ids.indexOf(n);const wantPuz=Math.min(2,i+1);const row=r.row&&r.row[2];
      const again=i!==0||(!!r.again&&!r.again.lost&&!!r.st2&&!!r.st2.d3&&r.st2.d3.puz===d.puz&&JSON.stringify(r.st2.tac)===JSON.stringify(tac));
      L.say(!!d&&d.puz===wantPuz&&!!d.ids&&d.ids['strat'+n]===1&&tac.filter(x=>x===100+n-1).length===1&&/, done/.test(row||'')&&again&&!(r.st.place&&r.st.place.u),Q+'TC-TS12m finished: the idea list says "'+row+'"; the day counts '+(d?d.puz:'-')+' of its two puzzles (this is finish '+(i+1)+' of this run, so '+wantPuz+'), with strat'+n+' among them ('+(d&&d.ids&&d.ids['strat'+n]===1?'yes':'NO')+'); the tick is kept once as '+(100+n-1)+' in the ticks '+JSON.stringify(tac)+(i===0?'; finished again, the day still counts '+(r.st2&&r.st2.d3?r.st2.d3.puz:'-')+' and the ticks are '+JSON.stringify(r.st2&&r.st2.tac):'')+'; no place of a turn is kept after it ('+(r.st.place&&r.st.place.u?'ONE IS':'none')+')',{d,tac,row});}
    if(r.h1){const hb=byName(r.h1,/^Hint$/)[0];const sp=r.sp,f=rc(r.su.slice(0,2)),t=rc(r.su.slice(2,4));const sn=sanOf(E.fromFEN(T.fen),r.su);const e=r.shownEnd,row=r.shownRow&&r.shownRow[2],ss=r.shownStore;
      L.say(u(r.h1)===norm('\u{1F4A1} '+T.hint)&&!!hb&&hb.pr==='true'&&!r.h2.bub&&u(r.s1)==='The move is '+sn+'.'&&!!sp&&sp[f[0]*8+f[1]].bg===GOLD&&sp[t[0]*8+t[1]].bg===GREEN&&!!e&&/not ticked yet/.test(u(e)||'')&&!/, done/.test(row||'')&&!!ss&&!(ss.tac||[]).includes(100+n-1)&&u(r.m1b)==='Your turn: '+T.head+' '+norm(T.say),
        Q+'TC-TS12n Hint opens "'+String(u(r.h1)).slice(0,50)+'..." with the button lit ('+(hb&&hb.pr==='true'?'yes':'NO')+') and a second tap closes it ('+(r.h2.bub?'NO':'yes')+'); Show me says "'+u(r.s1)+'" and lights '+r.su.slice(0,2)+' ('+(sp?sp[f[0]*8+f[1]].bg:'-')+') and '+r.su.slice(2,4)+' ('+(sp?sp[t[0]*8+t[1]].bg:'-')+'); finished with a move shown the bubble says so ('+(/not ticked yet/.test(u(e)||'')?'yes':'NO: "'+String(u(e)).slice(-60)+'"')+'), the list has no tick ("'+row+'") and the ticks are '+JSON.stringify(ss&&ss.tac)+'; from the lesson its x starts a new run ('+(u(r.m1b)?'yes':'NO')+')',{h:u(r.h1),s:u(r.s1)});
      if(r.h1.bub)bubble(Q,'the hint',r.h1,m1,null,GB,/^\u{1F4A1}/u,'TC-TS12p-hint-');}
    if(r.keep){const K=r.keep;const pl=K.st&&K.st.place;const kept=!!pl&&!!pl.u&&pl.u.s===n-1&&JSON.stringify(pl.u.mv)===JSON.stringify(K.mv);const hs=(m)=>!!m&&byName(m,/^Hint$/).length===1&&byName(m,/^Show me$/).length===1;
      L.say(K.mv.length>=4&&kept&&K.at===n&&samePics(K.p,K.p2)&&hs(K.m)&&!K.intro&&samePics(K.p,K.p3)&&hs(K.m3)&&!!K.les.bub&&fits(K.p4,STR[n-1].fen)===''&&samePics(K.p,K.p5)&&!K.intro2,
        Q+'TC-TS12o after '+K.mv.length/2+' of his moves the place is kept ('+(kept?JSON.stringify(pl.u.mv):'NOT KEPT: '+JSON.stringify(pl))+'); left by Back and opened again the page is on idea '+K.at+', on the turn (Hint and Show me '+(hs(K.m)?'there':'MISSING')+', no bubble: '+(K.intro?'ONE':'none')+'), the same position ('+(samePics(K.p,K.p2)?'yes':'NO')+'); so it is after the next idea and back ('+(samePics(K.p,K.p3)&&hs(K.m3)?'yes':'NO')+'); more opens the lesson over the idea\'s own picture ('+(K.les.bub&&fits(K.p4,STR[n-1].fen)===''?'yes':'NO')+') and its x brings the turn back as it was ('+(samePics(K.p,K.p5)&&!K.intro2?'yes':'NO')+')',{pl});}
    {const f=[r.fs1,r.fs2].filter(Boolean);const min=f.length?Math.min(...f.map(x=>x.min)):0;L.say(f.length===2&&min>=12,Q+'TC-TS12p no type in the turn\'s bubbles or its card is under 12 points: the smallest is '+min+(f.length===2?' ("'+(f.find(x=>x.min===min)||{}).what+'")':' - NOT READ'),f);}
  }
  L.say(b.errs.length===0,P+'TC-TS12z zero app errors',b.errs.slice(0,3));await b.close();};

/* u: the count box's two lines, by their painted rows. The button is found by its name; its picture is taken at three pixels a point; a row has ink where a pixel stands out from the
   box's own ground (its middle brightness) by three tenths of the brightest letter's. From the top: the count's letters, its dotted underline, the small word */
const COUNTBOX=(s)=>{const re=new RegExp(s);const bt=[...document.querySelectorAll('button')].find(e=>re.test(e.getAttribute('aria-label')||'')&&e.getBoundingClientRect().width>1);if(!bt)return null;const q=bt.getBoundingClientRect();return {l:q.left,t:q.top,w:q.width,h:q.height,says:(bt.innerText||'').replace(/\s+/g,' ').trim()};};
const BANDS=async(a)=>{const im=new Image();im.src='data:image/png;base64,'+a.png;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,c.width,c.height).data;const lum=[];for(let i=0;i<d.length;i+=4)lum.push(0.2126*d[i]+0.7152*d[i+1]+0.0722*d[i+2]);
  const so=lum.slice().sort((p,q)=>p-q),gr=so[so.length>>1],hi=so[so.length-1],k=c.height/a.h;const out=[];for(let y=0;y<c.height;y++){let m=0;for(let x=0;x<c.width;x++)m=Math.max(m,lum[y*c.width+x]-gr);if(m>=0.3*(hi-gr)){if(out.length&&out[out.length-1][1]===y)out[out.length-1][1]=y+1;else out.push([y,y+1]);}}return {k,bands:out.map(z=>[z[0]/k,z[1]/k].map(v=>Math.round(v*100)/100))};};
const countBox=async(G)=>{const P=G.k+': ';const b=await L.launch(Object.assign({geo:G.geo,name:'g585-count-'+G.k,dpr:3,store:{ct_pool:'3'}},G.ins?{realInsets:G.ins}:{}));let err=null;const got={};
  try{await b.open();await D.states['tactics'](b);await b.settle(700);
    for(const [tab,re] of [['Tactics','^Motif \\d+ of \\d+'],['Strategy','^Idea \\d+ of \\d+']]){if(tab==='Strategy'){await b.tapText(/^Strategy$/,{wait:500});await b.settle(300);}
      const q=await b.page.evaluate(COUNTBOX,re);if(!q)continue;const png=(await b.page.screenshot({clip:{x:q.l,y:q.t,width:q.w,height:q.h}})).toString('base64');got[tab]={q,...(await b.page.evaluate(BANDS,{png,h:q.h}))};}
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  for(const tab of ['Tactics','Strategy']){const x=got[tab];const z=x?x.bands:[];const gap=z.length>=3?Math.round((z[2][0]-z[1][1])*100)/100:null;const line=z.length>=3&&z[1][1]-z[1][0]<=2.5;   /* a taller second band is the underline and the word grown together */
    L.say(!err&&!!x&&x.k>=2.9&&line&&gap>=1.9&&gap<=3.1&&Math.abs(x.q.h-44)<=0.6,P+'TC-TS12u the count box of '+tab+' "'+(x?x.q.says:'NOT FOUND')+'" is '+(x?Math.round(x.q.h*10)/10:'-')+' tall and has '+(line?gap+' points of ground':'NO GROUND')+' between the count\'s dotted underline and the small word under it (2 to 3; ink from its top: '+z.map(v=>v.join(' to ')).join(', ')+')'+(err?' ('+err+')':''),x);}
  L.say(b.errs.length===0,P+'TC-TS12z zero app errors',b.errs.slice(0,3));await b.close();};

L.run(async()=>{const on=(k)=>!ONLYB.length||ONLYB.includes(k);
  if(on('rows'))rows();
  if(on('engine'))await engine();
  if(on('screen'))for(const G of ALLG){if(ONLYG.length&&!ONLYG.includes(G.k))continue;await screen(G);}
  if(on('count'))for(const G of ALLG.filter(x=>x.k==='kunal761'||x.side)){if(ONLYG.length&&!ONLYG.includes(G.k))continue;await countBox(G);}
},'585-strategy-ends-with-your-turn');
