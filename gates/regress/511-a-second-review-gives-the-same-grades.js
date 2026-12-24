'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with insets 51/31). What is read is what the review stored and graded, which no width changes.
// INPUT SPACE. VISITS: Hamppe v Meitner (36 half moves), the game the audit saw graded two ways, reviewed three times at Quick from an empty store: on four engines, on one, and with no
//   engine pool at all (a phone that cannot start it). NEVER VISITS: a deeper level and his own games (measured over 20 of them, claude/agents/rv68/), the built-in engine of a phone with no
//   Stockfish (it says so on its summary, gate 146), a review stopped half way and taken up again (gate 404).
// THE ENGINE BRANCH: all three are driven, and each run asserts the one it took.
// gates/regress/511-a-second-review-gives-the-same-grades.js - RV68. TC-RV68a..TC-RV68e, story US-R324.
//
// WHY [batch 18, jobs/a-second-review-of-the-same-game-gives-the-same-grades-2026-12-23; the app audit's A8-15]. A stored review hides it on one phone; a second device, a cleared app or a
// friend reviews the game again. The answer must not depend on how many engines the phone starts, on which of them takes which part of the game, or on how busy it is. So a position is
// searched to a set depth, not for a set time, and the engine's table is cleared at every fourth position: the review is a function of the game. Gate 33 compares the summary of three
// reviews of another game (counts, and the accuracy to a point); this one compares every number a review stores and every grade.
//  a  PRECONDITION: three reviews from an empty store, on the three engine paths, one grade a move.
//  b  every stored number is the same on all three: the score, the second line's, the best move and the second best, at every position; and what the second look asked and got.
//  c  every move has the same grade, and both sides the same accuracy.
//  d  and they are the numbers recorded for this game by the server's reviewer on another day (gates/fixtures/445-a-forced-reply-and-a-big-slip.json).
//  e  zero app errors.
// KNOW ITS LIMIT: one build of the engine. A new Stockfish file changes the numbers, on every phone alike.
const fs=require('fs'),path=require('path');const L=require('../lib');const R=require('../drive/review');
const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','445-a-forced-reply-and-a-big-slip.json'),'utf8')).audit,Q=FX.levels.find(l=>l.lv===0);
const J=JSON.stringify,PATHS=[['four engines',{ct_pool:'4'},null],['one engine',{ct_pool:'1'},null],['no pool',{ct_pool:'3'},'pool']];
const same=(a,b)=>{let n=0;const bad=[];for(let i=0;i<a.evW.length;i++){n++;const x=[a.evW[i],a.ev2W[i]==null?null:a.ev2W[i],a.bU[i]||null,a.aU[i]||null],y=[b.evW[i],b.ev2W[i]==null?null:b.ev2W[i],b.bU[i]||null,b.aU[i]||null];if(J(x)!==J(y))bad.push({i,x,y});}return {n,bad};};
L.run(async()=>{const got=[],errs=[];
  for(const [name,store,fail] of PATHS){const b=await L.launch(Object.assign({geo:'kunal761',name:'g511',store},fail?{engineFail:fail}:{}));
    try{await b.open();const t=Date.now();await R.importPgn(b,FX.pgn,300000);const r=await b.page.evaluate(()=>{const v=window.__ctReview,E=JSON.parse(localStorage.getItem('ct_evalcache')||'{}'),k=Object.keys(E),e=E[k[0]]||null;return {path:v.engine.path,workers:v.engine.workers,entries:k.length,e,labels:v.analysis.map(a=>(a.cls&&a.cls.label)||null),acc:[v.summary.w.accuracy,v.summary.b.accuracy]};});
      const ef=fail?await b.engineFail():null;got.push(Object.assign(r,{name,secs:Math.round((Date.now()-t)/1000),failed:ef&&ef.failed}));errs.push(...b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)));
    }catch(e){L.note(name+': '+String(e).slice(0,200));}finally{await b.close();}}
  const [four,one,none]=PATHS.map(p=>got.find(r=>r.name===p[0]));const whole=(r)=>!!r&&!!r.e&&r.entries===1&&r.e.evW.length===37&&r.labels.length===36&&r.labels.every(Boolean);
  L.say(whole(four)&&four.path==='pool'&&four.workers===4&&whole(one)&&one.path==='pool'&&one.workers===1&&whole(none)&&none.path==='one'&&none.failed>0,'TC-RV68a PRECONDITION the game was reviewed three times from an empty store: '+got.map(r=>r.name+' (path '+r.path+', '+r.workers+' in the pool, '+r.secs+' s)').join('; '),got.map(r=>({name:r.name,path:r.path,workers:r.workers,entries:r.entries,n:r.labels.length})));
  if(!whole(four)){L.say(false,'TC-RV68b there is no first review to hold the others against');return;}
  for(const r of [one,none]){if(!whole(r)){L.say(false,'TC-RV68b one of the reviews is not whole');continue;}
    const s=same(four.e,r.e);L.say(s.bad.length===0&&J(four.e.ag||null)===J(r.e.ag||null),'TC-RV68b '+r.name+': the four numbers stored at each of the '+s.n+' positions are the ones of the review on four engines ('+s.bad.length+' differ), the second look\'s too',{bad:s.bad.slice(0,4),ag:[four.e.ag&&four.e.ag.i,r.e.ag&&r.e.ag.i]});
    const d=four.labels.map((v,i)=>v===r.labels[i]?null:(Math.floor(i/2)+1)+(i%2?'...':'.')+' '+v+' / '+r.labels[i]).filter(Boolean);L.say(d.length===0&&J(four.acc)===J(r.acc),'TC-RV68c '+r.name+': all '+four.labels.length+' moves have the same grade ('+d.length+' differ) and the accuracies are the same, '+r.acc.join(' and '),{d,acc:[four.acc,r.acc]});}
  const s=same(four.e,Q);L.say(s.bad.length===0,'TC-RV68d and they are the numbers the server\'s reviewer recorded for this game on another day ('+s.n+' positions, '+s.bad.length+' differ)',s.bad.slice(0,4));
  L.say(errs.length===0,'TC-RV68e zero app errors',errs.slice(0,3));
},'511-a-second-review-gives-the-same-grades');
