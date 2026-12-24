'use strict';
// BR11 - shared reading of the records h.js writes and of the 42 saved chess.com reviews. A rule is a predicate over the shipped gate's own inputs.
// THREE SETS OF ENGINE NUMBERS, never mixed in one cell:
//   H   out/recs.json       the measuring harness: one position at a time, table cleared before each, Hash 16; Quick/Deep/Deeper/Deepest (16/18/20/22)
//   B4  out/recs-cap.json   seat B4's 51 moves searched the way a review searches (Hash 64, table cleared every 4 positions); Quick and Deep
//   APP out/recs-app16.json this seat's search of every position of the 42 saved-review games the way a review searches; Quick only
const fs=require('fs'),path=require('path');
const F=__dirname,DATA=process.env.BR11_DATA||__dirname;
const CC=JSON.parse(fs.readFileSync(path.join(DATA,'reviews.json'),'utf8')).games;
const LET={'!':'Brilliant',B:'Best',G:'Great',b:'Blunder',e:'Excellent',f:'Forced',g:'Good',i:'Inaccuracy',k:'Book',m:'Mistake',x:'Miss'};
const LEVEL={'16':'Quick','18':'Deep','20':'Deeper','22':'Deepest'};
const key=x=>x.gid+':'+x.i,cc=x=>CC[x.gid]&&CC[x.gid].grades?CC[x.gid].grades[x.i]:null,saved=x=>!!CC[x.gid];
const nm=x=>(Math.floor(x.i/2)+1)+(x.i%2?'...':'.')+x.san,full=x=>x.gid+' '+x.w+'-'+x.b+' '+nm(x);
const opp=x=>{const me=/^kunal2023$/i;return me.test(x.w)?x.b:x.w;};const byKunal=x=>/^kunal2023$/i.test(x.i%2?x.b:x.w);
// the state q14's rows were written on (04:25Z Wed 23 Dec): which candidates had no deeper numbers then, read from BR10's own verdict file
// (br10-el5/k2-D-K0.json, its `miss` flags per depth: 389 of the 594 candidates at each deeper level, 39 of them in the 42 saved reviews).
// Only the having-numbers flag is taken from that file; every verdict is this harness's own.
const MISSK2=(()=>{try{const o=JSON.parse(fs.readFileSync(process.env.BR11_K2||'/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/br10-el5/k2-D-K0.json','utf8'));const m={};for(const D of Object.keys(o.K_)){m[D]=new Set(o.K_[D].filter(x=>x.miss).map(x=>x.gid+':'+x.i));}return m;}catch(e){return null;}})();
function loadSet(name){const file={H:'recs.json',B4:'recs-cap.json',APP:'recs-app16.json'}[name]||name;const R=JSON.parse(fs.readFileSync(path.isAbsolute(file)?file:path.join(F,'out',file),'utf8'));
  const Q16={};for(const x of R.K['16'])Q16[key(x)]=x;return {name,R,Q16,depths:Object.keys(R.K)};}
const LINE_A=3.6754,LINE_D=8.2096,FLOOR=-1.0;
const capK0=x=>x.loss<x.cap,capK15=x=>x.loss<x.cap||x.evA>=5;
// a rule: (x, q) -> boolean; x the move's record at the level, q the same move's record at Quick (depth 16) IN THE SAME SET of numbers
const mk=(o)=>{const sac=o.sacKey?(x=>!!(x.sv&&x.sv[o.sacKey])):o.C?(x=>x.isSac3C):(x=>x.isSac3),cap=o.cap||capK0;
  return (x,q)=>!!(x&&!x.miss&&sac(x)&&cap(x)&&x.lossWin<(o.line||LINE_A)&&x.evA>=FLOOR&&(!o.quickLine||(q&&!q.miss&&q.lossWin<o.quickLine))&&(!o.extra||o.extra(x,q)));};
const RULES={
  A:mk({line:LINE_A}),
  D:mk({line:LINE_D}),
  E:mk({line:LINE_D,quickLine:LINE_A}),
  'E+K1-5':mk({line:LINE_D,quickLine:LINE_A,cap:capK15})};
const PICKED=o=>mk(Object.assign({line:LINE_D,quickLine:LINE_A,cap:capK15},o||{}));   // the rule he picked on Desk 250, plus whatever a candidate adds
// records at a level; state 'krep2' leaves without numbers what BR10 had no numbers for (as q14's rows), 'now' uses every number on disk
function recsAt(S,D,state){return S.R.K[D].map(x=>(state==='krep2'&&MISSK2&&MISSK2[D].has(key(x)))?Object.assign({},x,{miss:true}):x);}
function fires(S,rule,D,state){return recsAt(S,D,state).filter(x=>rule(x,S.Q16[key(x)]));}
function cell(S,rule,D,state){const Fi=fires(S,rule,D,state).filter(saved);return {hit:Fi.filter(x=>cc(x)==='!'),ex:Fi.filter(x=>cc(x)!=='!')};}
const famous=(S,rule)=>S.R.C.filter(c=>rule(Object.assign({miss:false},c),Object.assign({miss:false},c)));
const NAMED=(()=>{const W=process.env.BR11_W||(require('fs').existsSync(require('path').resolve(__dirname,'../../../../chess.jsx'))?require('path').resolve(__dirname,'../../../..'):'/home/user/chess-trainer/.claude/worktrees/agent-ac373157ede06c4a5');const g=JSON.parse(fs.readFileSync(W+'/gates/fixtures/brilliancy-classics-games.json','utf8')).games;const s=new Set();for(const x of g)for(const k of Object.keys(x.why||{}))s.add(x.id+' '+k);return s;})();
const namedKept=(S,rule)=>{const got=new Set(famous(S,rule).map(c=>c.id+' '+c.name));return [...NAMED].filter(k=>got.has(k));};
const IDS=require('./ids.js')(DATA),REG=IDS.idOf('9')+':64';   // 33.Reg6+ of game 9
const qfire=(S,rule,name,D)=>{const x=S.R.Q[name]&&S.R.Q[name][D],q=S.R.Q[name]&&S.R.Q[name]['16'];if(!x||x.miss)return null;return rule(Object.assign({miss:false},x),q?Object.assign({miss:false},q):null);};
const yn=v=>v==null?'-':(v?'Y':'n');
function row(S,label,rule,state){const cells=[],reg=[],qx=[];for(const D of S.depths){const c=cell(S,rule,D,state);cells.push(c.hit.length+','+c.ex.length);reg.push(fires(S,rule,D,state).some(x=>key(x)===REG)?'Y':'n');qx.push(yn(qfire(S,rule,'26...Qxa2',D)));}
  return label+' | '+cells.join(' / ')+(S.R.C&&S.R.C.length?' | famous '+famous(S,rule).length+' | named '+namedKept(S,rule).length+' of '+NAMED.size:'')+' | Reg6+ '+reg.join('')+' | Qxa2 '+qx.join('');}
const r2=x=>x==null?'-':(Math.round(x*100)/100);
const sg=v=>v==null?'-':(v>=0?'+':'')+(Math.abs(v)>=90?(v>0?'mate':'-mate'):r2(v));
module.exports={IDS,CC,LET,LEVEL,key,cc,saved,nm,full,opp,byKunal,MISSK2,loadSet,LINE_A,LINE_D,FLOOR,capK0,capK15,mk,RULES,PICKED,recsAt,fires,cell,famous,NAMED,namedKept,REG,qfire,yn,row,r2,sg,F};
