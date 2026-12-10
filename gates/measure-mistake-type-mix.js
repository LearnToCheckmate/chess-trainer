'use strict';
// gates/measure-mistake-type-mix.js - HOW HIS SAVED MISTAKES FALL ACROSS THE NINE TYPES, measured over his 40 recorded games, so the per-type
// numbers the saved-mistakes list keeps (MISTAKE_TYPE_CAP in chess.jsx; #555 B2, jobs/saved-mistakes-grouped-by-type-the-cards-first-need-a-type-
// 2026-12-01, his q25 answer C) rest on a count and not on a guess.
// WHAT IT READS: gates/fixtures/kunal/kunal-40.pgn (his games) and kunal-40-evals.json (the RECORDED engine output the review grades from: evW,
// the eval of every position from White's side, and bU, the engine's best move there), and the SHIPPED winDrop, mistakeType, loadSANs and
// parsePGN through gates/engine-extract.js (it prints the chess.jsx md5 it read).
// WHAT IT COUNTS: every move of HIS (Kunal2023's side) whose drop in the chance to win (winDrop) is 10 or more - the band the review grades
// Mistake or Blunder (CLS_BANDS2), the grades the drill keeps (his pick a37) - typed by mistakeType(fen before the move, engine best move).
// That is the capture rule's selection without the review's book and forced-move exceptions, so the count is a close stand-in for his cards,
// not the cards themselves. Run: node gates/measure-mistake-type-mix.js
const fs=require('fs'),path=require('path');const E=require('./engine-extract');
const FX=path.join(__dirname,'fixtures','kunal');
const PGN=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8');const REC=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-evals.json'),'utf8'));
const GAMES=PGN.split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
const tag=(g,k)=>{const m=g.match(new RegExp('\\['+k+' "([^"]*)"\\]'));return m?m[1]:null;};
const n={};let total=0,games=0;
for(const G of GAMES){const fx=REC.games[tag(G,'Link')];if(!fx)continue;const e=fx.entry;const me=tag(G,'White')==='Kunal2023'?'w':'b';
  let L;try{L=E.loadSANs(E.parsePGN(G));}catch(err){continue;}games++;
  for(let i=0;i<L.plies.length;i++){const pos=L.positions[i];if(pos.turn!==me)continue;
    const d=E.winDrop(e.evW[i],e.evW[i+1],me);if(!(d>=10))continue;const u=e.bU&&e.bU[i];if(!u)continue;
    const t=E.mistakeType(E.toFEN(pos),u)||'null';n[t]=(n[t]||0)+1;total++;}}
console.log('chess.jsx md5 '+E.SOURCE_MD5+'; '+games+' games, '+total+' moves of his graded Mistake or Blunder (drop >= 10)');
for(const t of [...E.MISTAKE_TYPES,'null'])if(n[t]!=null||t!=='null')console.log(t.padEnd(11)+String(n[t]||0).padStart(4)+'  '+(100*(n[t]||0)/Math.max(1,total)).toFixed(1)+'%');
