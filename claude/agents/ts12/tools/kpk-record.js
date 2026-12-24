'use strict';
// node kpk-record.js <idea> : THE RECORD OF A KING AND PAWN TURN (batch 18 TS12), from the app's own exact table: every legal move of every position he can reach by moves that keep the goal, with what it is worth
// (a queen in so many of his moves, or a draw) and the answer or the sentence the app gives. The table itself was held against the repository's Stockfish at depth 22 on 41 positions, ten from the textbooks and
// thirty-one drawn at random: 41 the same (scores.js with 'kpk').
const path=require('path');const E=require(path.resolve(__dirname,'..','..','..','..','gates','engine-extract'));const n=+process.argv[2],T=E.STRAT_TURN[n];if(!T||!T.kpk){console.error('idea '+n+' has no king and pawn turn');process.exit(2);}
const tb=E.kpkNow();const san=(g,m)=>E.makeMove(g,m).history.slice(-1)[0].san;const seen=new Set(),q=[[]];let k=0,acc=0,no=0;
console.log('IDEA '+n+', '+E.STRAT[n-1].title+'. '+T.fen+'. Goal: '+T.goal+'.');
while(q.length){const mv=q.shift();const g=E.turnAt(T,mv);const key=E.toFEN(g).split(' ').slice(0,2).join(' ');if(seen.has(key))continue;seen.add(key);k++;const keep=[],slip=[];
  for(const m of E.getLegal(g)){if(m.promo&&m.promo!=='q')continue;const j=E.turnJudge(T,tb,mv,m);const u=E.turnUci(m);if(j.ok){acc++;const ng=E.turnAt(T,[...mv,u]);const v=j.done?0:E.kpkPlies(tb,ng);const rs=j.reply?E.getLegal(ng).find(x=>E.turnUci(x)===j.reply):null;keep.push({v,s:san(g,m)+(j.done?' makes the queen, and nothing takes it':' keeps the win, the queen at most '+Math.ceil(v/2)+' more moves away; Black answers '+san(ng,rs))});if(!j.done)q.push([...mv,u,j.reply]);}
    else{no++;slip.push(san(g,m)+': '+j.head+' '+j.body);}}
  keep.sort((a,b)=>a.v-b.v);console.log('\nPOSITION '+k+' after '+(mv.map((u,i)=>{const gi=E.turnAt(T,mv.slice(0,i));return san(gi,E.uciToMove(gi,u));}).join(' ')||'the start')+'  '+E.toFEN(g));console.log('  Show me: '+san(g,E.uciToMove(g,E.turnShow(T,tb,mv))));for(const x of keep)console.log('  '+x.s);for(const x of slip)console.log('  REFUSED '+x);}
console.log('\n'+k+' positions, '+acc+' moves that keep the win, '+no+' refused.');
