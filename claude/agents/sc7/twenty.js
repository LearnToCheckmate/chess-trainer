#!/usr/bin/env node
'use strict';
// claude/agents/sc7/twenty.js - TWENTY QUESTIONS ABOUT HIS OWN STORED GAMES, ASKED OF CLAUDE THE WAY THE APP ASKS, AND EACH ANSWER READ AGAINST THE ENGINE.
// SC7 (batch 18, #557; jobs/ask-why-runs-on-claude-for-players-of-18-and-over-2026-12-23), its part (4): "A move that is not legal, or a claim the engine denies, fails it. If more than one of
// the twenty fails, try the next model up and say what that costs."
//
//   node claude/agents/sc7/twenty.js pick                     picks the twenty and writes questions.json (no network, a second; done, the file is in the repository)
//   node claude/agents/sc7/twenty.js ask [model]              asks each one once and writes answers-<model>.json with what every question cost (needs the key in ANTHROPIC_API_KEY; about 2 minutes)
//   node claude/agents/sc7/twenty.js read answers-<model>.json     reads the answers: names every move that is not legal where it is named, and puts the engine's own numbers and line beside each
//
// THE KEY IS NEVER TYPED INTO A FILE. In his sitting it is already Firebase's secret, so:
//   ANTHROPIC_API_KEY="$(firebase functions:secrets:access ANTHROPIC_API_KEY)" node claude/agents/sc7/twenty.js ask
// WHAT IS ASKED is exactly what the app would send: functions/askwhy.js cleans the request, builds the prompt and the body and reads the reply. No name goes along: askGame leaves the names out.
// `read` DOES NOT DECIDE ALONE. It settles which moves are legal and which are in the game or in the engine's line. Whether a sentence is true ("this wins a piece", "Black is better") is read by a
// person against the numbers it prints, and the verdict is written beside the answer.
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..','..','..'),HERE=__dirname,ASK=require(path.join(ROOT,'functions','askwhy.js'));
const FX=path.join(ROOT,'gates','fixtures','kunal');const key=f=>f.split(' ').slice(0,4).join(' ');
const E=()=>require(path.join(ROOT,'gates','engine-extract.js'));
const J=f=>JSON.parse(fs.readFileSync(f,'utf8'));
function games(){const e=E(),ev=J(path.join(FX,'kunal-40-evals.json')).games,out=[];
  for(const pgn of fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8').split(/\n(?=\[Event )/)){const link=(/\[Link "([^"]+)"/.exec(pgn)||[])[1],G=ev[link];if(!G)continue;const R=e.loadSANs(e.parsePGN(pgn),null);out.push({gi:G.gi,pgn,R,X:G.entry,w:(/\[White "([^"]+)"/.exec(pgn)||[])[1],b:(/\[Black "([^"]+)"/.exec(pgn)||[])[1]});}
  const n={};for(const g of out)for(const x of [g.w,g.b])n[x]=(n[x]||0)+1;const his=Object.keys(n).sort((a,b)=>n[b]-n[a])[0];for(const g of out)g.side=g.w===his?'w':'b';return out.sort((a,b)=>a.gi-b.gi);}
const no=(g,i)=>(Math.floor(i/2)+1)+(i%2?'... ':'. ')+g.R.plies[i].san;
const uci=m=>'abcdefgh'[m.fc]+(8-m.fr)+'abcdefgh'[m.tc]+(8-m.tr)+(m.promo||'');
const win=cp=>1/(1+Math.exp(-0.00368208*Math.max(-1500,Math.min(1500,cp))));
// one ply as the app's Review has it: the move, its grade, the better move, the position after it
function at(g,i){const e=E(),X=g.X,P=g.R.positions[i],pl=g.R.plies[i];const a=e.sfGradePly(P,pl.move,X.evW[i],X.evW[i+1],X.ev2W[i],X.bU[i],X.aU[i],null,undefined,true,e.gradeHist(g.R,X.evW,X.bU,i));
  return {move:no(g,i),grade:(a&&a.cls&&a.cls.label)||'',best:(a&&a.bestSan)||'',fen:e.toFEN(g.R.positions[i+1])};}
const WORDS={slip:['Why was this a mistake?','What should I have played here, and why?','How could my opponent punish this move?','What did I miss?','What is wrong with this move?'],
  gift:['What did my opponent do wrong here?','How should I use this mistake?'],good:['Why is this a good move?','What does this move threaten?'],plan:['Who is better here, and why?','What should my plan be from here?']};
function pick(){const G=games(),used=new Set(),out=[];
  const take=(kind,n,score)=>{const L=[];for(const g of G){if(used.has(g.gi))continue;let b=null;for(let i=6;i<g.R.plies.length-1;i++){const s=score(g,i);if(s!=null&&(!b||s>b.s))b={s,i,g};}if(b)L.push(b);}
    L.sort((x,y)=>y.s-x.s);const step=Math.max(1,Math.floor(L.length/n/1.5));for(let k=0,c=0;k<L.length&&c<n;k+=step){const {g,i}=L[k];if(used.has(g.gi))continue;used.add(g.gi);out.push({kind,gi:g.gi,ply:i+1,question:WORDS[kind][c%WORDS[kind].length]});c++;}};
  const mine=(g,i)=>(i%2?'b':'w')===g.side,sg=(i)=>i%2?-1:1,drop=(g,i)=>win(sg(i)*g.X.evW[i])-win(sg(i)*g.X.evW[i+1]);
  take('slip',10,(g,i)=>mine(g,i)&&drop(g,i)>0.12?drop(g,i):null);
  take('gift',4,(g,i)=>!mine(g,i)&&drop(g,i)>0.15?drop(g,i):null);
  take('good',3,(g,i)=>mine(g,i)&&g.X.bU[i]===uci(g.R.plies[i].move)&&g.X.ev2W[i]!=null&&/[NBRQ]/.test(g.R.plies[i].san)&&Math.abs(g.X.evW[i])<400?sg(i)*(g.X.evW[i]-g.X.ev2W[i]):null);
  take('plan',3,(g,i)=>i>=16&&i<=30&&Math.abs(g.X.evW[i+1])<120?i:null);
  const Q=out.map((q,k)=>{const g=G.find(x=>x.gi===q.gi);return Object.assign({n:k+1},q,at(g,q.ply-1),{side:g.side});});
  fs.writeFileSync(path.join(HERE,'questions.json'),JSON.stringify({what:'Twenty questions on twenty of his forty stored games (gates/fixtures/kunal), each at one move: ten of his own slips, four of his opponents\', three good moves and three positions with a plan to find. twenty.js pick made it. gi: the game; ply: the half move the board stands after.',questions:Q},null,1)+'\n');
  for(const q of Q)console.log(String(q.n).padStart(2)+'  game '+q.gi+', '+q.move+' ('+q.grade+(q.best?', better '+q.best:'')+'): '+q.question);}
const request=(G,q)=>ASK.cleanAsk({question:q.question,fen:q.fen,move:q.move,grade:q.grade,best:q.best,side:q.side,pgn:G.find(x=>x.gi===q.gi).pgn,history:[]});
async function ask(model){const K=process.env.ANTHROPIC_API_KEY;if(!K){console.error('No key: put it in ANTHROPIC_API_KEY (the first lines of this file say how). Nothing was asked.');process.exit(2);}
  const G=games(),Q=J(path.join(HERE,'questions.json')).questions,out=[];let sum=0;
  for(const q of Q){const a=request(G,q),body=ASK.askBody(a);if(model)body.model=model;const t=Date.now();let j=null,status=0;
    try{const r=await fetch(ASK.ASK_URL,{method:'POST',headers:ASK.askHeaders(K),body:JSON.stringify(body)});status=r.status;j=await r.json();}catch(e){j={error:{message:e.message}};}
    const c=ASK.askCost(j),ans=status===200?ASK.readAnswer(j):null;sum+=c.dollars;out.push(Object.assign({},q,{model:body.model,status,stop:j&&j.stop_reason||null,answer:ans,error:ans?undefined:(j&&j.error&&j.error.message)||'no words in the reply',tokensIn:c.in,tokensOut:c.out,dollars:c.dollars,seconds:Math.round((Date.now()-t)/100)/10,verdict:null}));
    console.log(q.n+'/'+Q.length+'  '+status+'  '+c.in+' in, '+c.out+' out, '+((Date.now()-t)/1000).toFixed(1)+' s  '+(ans?JSON.stringify(ans.slice(0,90)):'NO ANSWER: '+out[out.length-1].error));}
  const f=path.join(HERE,'answers-'+out[0].model+'.json');fs.writeFileSync(f,JSON.stringify({what:'The twenty answers, as they came. dollars uses the prices in functions/askwhy.js, which are Haiku\'s: for another model read tokensIn and tokensOut against that model\'s own prices.',questions:out},null,1)+'\n');
  console.log('\n'+out.filter(x=>x.answer).length+' of '+out.length+' answered; one question cost '+(100*sum/out.length).toFixed(3)+' cents on average, all twenty '+(100*sum).toFixed(2)+' cents. Written: '+path.relative(ROOT,f));}
// every move an answer names, and where it could be played: in the position on the board, in the one before the move, after the better move, along the engine's line, or in the game itself
function moves(e,g,q){const f=J.facts||(J.facts=J(path.join(FX,'kunal-40-facts.json')).facts);const i=q.ply-1,before=g.R.positions[i],now=g.R.positions[i+1];const san=(P)=>e.getLegal(P).map(m=>e.toSAN(P,m,e.applyMove(P.board,m))).map(clean);
  const spots=[['on the board now',now],['instead of the move played',before]];let P=before;const b=before&&q.best&&e.getLegal(before).find(m=>clean(e.toSAN(before,m,e.applyMove(before.board,m)))===clean(q.best));if(b){P=e.makeMove(before,b);spots.push(['after '+q.best,P]);}
  for(const [nm,S] of [['now',now],['before',before]]){const x=f[key(e.toFEN(S))];let T=S;for(const u of (x&&x.pv||[]).slice(0,6)){const m=e.uciToMove(T,u);if(!m)break;T=e.makeMove(T,m);spots.push(['in the engine\'s line from '+nm,T]);}}
  const sets=spots.map(([nm,S])=>[nm,new Set(san(S))]);const game=new Set(g.R.plies.map(p=>clean(p.san)));
  const out=[];for(const m of String(q.answer||'').matchAll(/(?<![A-Za-z])(O-O-O|O-O|[KQRBN][a-h1-8]?x?[a-h][1-8]|[a-h]x[a-h][1-8](?:=?[QRBN])?|(?<=\d\.\s?|\.\.\.\s?)[a-h][1-8](?:=?[QRBN])?)[+#]?/g)){const s=clean(m[1]);if(out.some(o=>o.s===s))continue;const w=sets.find(([,S])=>S.has(s));out.push({s,where:w?w[0]:game.has(s)?'in the game':null});}
  return out;}
const clean=s=>String(s||'').replace(/[+#=!?]/g,'').replace(/^0-0-0$/,'O-O-O').replace(/^0-0$/,'O-O');
const line=(e,P,pv)=>{const o=[];let T=P;for(const u of (pv||[]).slice(0,6)){const m=e.uciToMove(T,u);if(!m)break;o.push(e.toSAN(T,m,e.applyMove(T.board,m)));T=e.makeMove(T,m);}return o.join(' ');};
function read(file){const e=E(),G=games(),A=J(path.resolve(file)).questions,f=J(path.join(FX,'kunal-40-facts.json')).facts;let bad=0;
  const say=(P)=>{const x=f[key(e.toFEN(P))];if(!x)return 'no engine record';const s=P.turn==='w'?1:-1;return (x.mate!=null?'mate in '+Math.abs(x.mate)+' for '+((x.mate>0)===(P.turn==='w')?'White':'Black'):(s*x.cp>=0?'+':'')+(s*x.cp/100).toFixed(1))+', best '+line(e,P,x.pv);};
  for(const q of A){const g=G.find(x=>x.gi===q.gi),M=q.answer?moves(e,g,q):[],un=M.filter(m=>!m.where);if(un.length||!q.answer)bad++;
    console.log('\n'+q.n+'. '+q.move+' ('+q.grade+(q.best?', better '+q.best:'')+'), he is '+(q.side==='w'?'White':'Black')+': '+q.question+'\n   ANSWER: '+(q.answer||'none: '+q.error)+'\n   MOVES: '+(M.map(m=>m.s+' '+(m.where||'NOT LEGAL ANYWHERE NEAR')).join('; ')||'none named')+'\n   ENGINE before the move: '+say(g.R.positions[q.ply-1])+'\n   ENGINE now: '+say(g.R.positions[q.ply])+(q.verdict?'\n   VERDICT: '+q.verdict:''));}
  console.log('\n'+A.length+' answers; '+bad+' have no answer or name a move that is legal nowhere near. The rest is read by a person, line by line, against the numbers above.');}
const [mode,arg]=process.argv.slice(2);
if(require.main===module){if(mode==='pick')pick();else if(mode==='ask')ask(arg).catch(e=>{console.error(String(e.message));process.exit(1);});else if(mode==='read'&&arg)read(arg);else{console.log(fs.readFileSync(__filename,'utf8').split('\n').slice(2,11).map(l=>l.replace(/^\/\/ ?/,'')).join('\n'));process.exit(2);}}
module.exports={games,request,moves,clean};
