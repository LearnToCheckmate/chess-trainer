'use strict';
// BR11: WHICH OF OUR DEPTHS COMES CLOSEST TO chess.com's OWN GRADES? On the candidate moves of the 42 saved reviews that have numbers at every
// level, our band for the move (the engine's first choice = Best; else by winning chances given up: under 3 Excellent, under 6 Good, under 10
// Inaccuracy, under 25 Mistake, else Blunder - chess.jsx classifyMove) against chess.com's grade. chess.com's Great counts as Best; its
// Brilliant, Miss, Book and Forced moves are left out (they are not bands). usage: node depthfit.js [H|B4]
const L=require('./lib11');const S=L.loadSet(process.argv[2]||'H');
const band=x=>x.wasBest?'B':x.lossWin<3?'e':x.lossWin<6?'g':x.lossWin<10?'i':x.lossWin<25?'m':'b';const ord='Begimb';
const ccb=c=>c==='G'?'B':('Begimb'.indexOf(c)>=0?c:null);
const keys=S.R.K['16'].filter(x=>L.saved(x)&&ccb(L.cc(x))&&S.depths.every(D=>{const y=S.R.K[D].find(z=>L.key(z)===L.key(x));return y&&!y.miss;})).map(L.key);
console.log('# BR11 depthfit.js | set '+S.name+' | '+keys.length+' candidate moves of the 42 reviews with a chess.com band and numbers at every level here');
for(const D of S.depths){let same=0,near=0,ours=0,theirs=0;for(const k of keys){const x=S.R.K[D].find(z=>L.key(z)===k);const a=band(x),b=ccb(L.cc(x));if(a===b)same++;if(Math.abs(ord.indexOf(a)-ord.indexOf(b))<=1)near++;if(ord.indexOf(a)<ord.indexOf(b))ours++;if(ord.indexOf(a)>ord.indexOf(b))theirs++;}
  console.log(' '+L.LEVEL[D].padEnd(7)+' same band '+same+' of '+keys.length+' | same or the next band '+near+' | we grade it higher '+ours+' | chess.com grades it higher '+theirs);}
