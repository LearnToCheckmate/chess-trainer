'use strict';
// tryturn.js - IS THIS START GOOD FOR A TURN? The quick look before mkbook.js: the same rules at a lower depth, with only the best few moves of each position, stopping at the first thing that is wrong.
// tryTurn(sf, fen, goal, o) -> {ok, why, n: positions, fork: a position with two moves that keep the goal, low: the least margin, text}. goal: a function of the position (see goalOf). o: depth (13), band (0.75), gap (1.1),
// max (his moves at most, 4), min (his moves at least, 1), kept (the most moves kept in one position, 3), win (the least score of the start's best, 1.4), positions (the most positions, 12), prefer (the idea's own answers).
// As a program: node tryturn.js <depth> <seconds> <goal> <file of FENs> [max] : one line a start, '* ' before the good ones. goal as in mkbook's spec ('js:castled()', 'rook7', ...).
const SF=require('./sf');const E=require(SF.ROOT+'/gates/engine-extract');
const rc=(s)=>[8-(+s[1]),'abcdefgh'.indexOf(s[0])];const san=(g,u)=>{const m=E.uciToMove(g,u);return m?E.makeMove(g,m).history.slice(-1)[0].san:u;};
const goalOf=(k)=>{if(k==='rook7')k="js:g.board[1].some(p=>p&&p.c==='w'&&p.t==='r')";if(k==='noqueens')k="js:count('w','q')+count('b','q')===0";const kn=/^knight:([a-h][1-8])$/.exec(k);if(kn)k="js:has('w','n','"+kn[1]+"')";if(!/^js:/.test(k))throw new Error('no such goal '+k);
  const V={p:1,n:3,b:3,r:5,q:9,k:0};const men=(g)=>g.board.flat().filter(Boolean);const f=new Function('g','has','count','ahead','mate','castled','queened','behind','rooks7','return ('+k.slice(3)+');');
  return (g)=>!!f(g,(c,t,s)=>{const [r,q]=rc(s);const p=g.board[r][q];return !!p&&p.c===c&&p.t===t;},(c,t)=>men(g).filter(p=>p.c===c&&p.t===t).length,()=>men(g).reduce((a,p)=>a+(p.c==='w'?1:-1)*V[p.t],0),()=>E.getStatus(g)==='checkmate',
    ()=>g.history.some((h,i)=>i%2===0&&/^O-O/.test(h.san)),()=>men(g).some(p=>p.c==='w'&&p.t==='q')&&!(g.turn==='b'&&E.getLegal(g).some(m=>g.board[m.tr][m.tc]&&g.board[m.tr][m.tc].t==='q')),(c)=>behind(g,c),()=>g.board[1].filter(p=>p&&p.c==='w'&&p.t==='r').length);};
/* a white rook behind the passed pawn of side c: on its file, on the side the pawn comes from, nothing between them; passed: no pawn of the other side before it on its file or on the two beside it */
const behind=(g,c)=>{const B=g.board,o=c==='w'?'b':'w',d=c==='w'?-1:1;for(let r=1;r<7;r++)for(let f=0;f<8;f++){const p=B[r][f];if(!p||p.c!==c||p.t!=='p')continue;let ok=true;for(let q=r+d;q>=0&&q<8&&ok;q+=d)for(const e of [f-1,f,f+1]){const x=B[q][e];if(x&&x.c===o&&x.t==='p')ok=false;}if(!ok)continue;
  for(let q=r-d;q>=0&&q<8;q-=d){const x=B[q][f];if(!x)continue;if(x.c==='w'&&x.t==='r')return true;break;}}return false;};
const f2=(x)=>x.mate!=null?'#'+x.mate:x.v.toFixed(2);
async function tryTurn(sf,fen,goal,o){o=Object.assign({depth:13,band:0.75,gap:1.1,max:4,min:1,kept:3,win:1.4,positions:12,prefer:[]},o||{});let g0;try{g0=E.fromFEN(fen);}catch(e){return {ok:false,why:'no position'};}
  if(E.isInCheck(g0.board,g0.turn==='w'?'b':'w')||E.getStatus(g0)==='checkmate'||goal(g0))return {ok:false,why:'no start'};let n=0,fork=null,low=99,first='';const text=[];const seen=new Set();
  const node=async(g,mv,d)=>{if(d>=o.max)return 'no goal in '+o.max+' moves';const key=E.toFEN(g).split(' ').slice(0,2).join(' ');if(seen.has(key))return '';seen.add(key);if(++n>o.positions)return 'more than '+o.positions+' positions';
    const nl=E.getLegal(g).length;const r=await sf.go(E.toFEN(g),{depth:o.depth,multipv:Math.min(nl,o.kept+1)});if(!r.length)return 'no moves';if(d===0&&r[0].v<o.win)return 'the best is worth '+f2(r[0]);
    const keep=r.filter(x=>x.v>=r[0].v-o.band),rest=r.filter(x=>!keep.includes(x));if(keep.length>o.kept)return 'more than '+o.kept+' moves keep it'+(d?' after '+mv.join(' '):'');const m=rest.length?keep[keep.length-1].v-rest[0].v:99;if(nl>keep.length&&m<o.gap)return 'margin '+m.toFixed(2)+(d?' after '+mv.join(' '):' at the start');
    low=Math.min(low,m);if(d===0)first=r.map(x=>san(g,x.m)+' '+f2(x)).join(', ');if(keep.length>1&&!fork)fork=mv.join(' ')||'the start';
    for(const x of keep){const g1=E.makeMove(g,E.uciToMove(g,x.m));const s=san(g,x.m);if(goal(g1)){if(d+1<o.min)return 'the goal in '+(d+1);text.push([...mv,s].join(' ')+' GOAL');continue;}if(!x.pv[1])return 'no answer after '+[...mv,s].join(' ');const u=o.prefer.find(p=>x.pv[1]===p)||x.pv[1];const g2=E.makeMove(g1,E.uciToMove(g1,u));const s2=san(g1,u);if(goal(g2)){if(d+1<o.min)return 'the goal in '+(d+1);text.push([...mv,s,s2].join(' ')+' GOAL');continue;}
      const w=await node(g2,[...mv,s,s2],d+1);if(w)return w;}
    return '';};
  const why=await node(g0,[],0);return {ok:!why&&!!fork,why:why||(fork?'':'no position with two moves that keep the goal'),n,fork,low,first,text};}
module.exports={tryTurn,goalOf,SF,E,san,f2};
if(require.main===module)(async()=>{const [,,D,SEC,G,F,MAX]=process.argv;const sf=SF.open();const goal=goalOf(G);const t0=Date.now();for(const line of require('fs').readFileSync(F,'utf8').split('\n').map(s=>s.trim()).filter(s=>s&&s[0]!=='#')){if(Date.now()-t0>+SEC*1000){console.log('OUT OF TIME at '+line);break;}
  const [fen,tag]=line.split('|').map(s=>s.trim());const r=await tryTurn(sf,fen,goal,{depth:+D,max:+(MAX||4)});console.log((r.ok?'* ':'  ')+(tag?tag+' ':'')+fen+'  '+(r.ok?r.n+' positions, two ways at '+r.fork+', least margin '+r.low.toFixed(2)+'\n      '+r.first+'\n      '+r.text.join(' | '):r.why+'   '+(r.first||'')));}
  sf.close();console.log(((Date.now()-t0)/1000).toFixed(1)+' s');})();
