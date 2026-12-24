'use strict';
// THE 42 REVIEWED GAMES GO BY NUMBER IN THIS PUBLIC REPOSITORY: "7" is the 7th of them in the order of their chess.com numbers, sorted as text. Who
// played it and when is not here. The list that turns a number back into a game is the tracker's (docs/chesscom-saved-reviews-kunal2023-2026-11-10,
// saved as reviews.json in the folder BR11_DATA names), so a script that has the games reads the kept numbers as before, and nobody else can.
// use: const IDS=require('./ids.js')(DATA);   IDS.idOf('7') -> chess.com's number;   IDS.noOf(<chess.com's number>) -> '7'
const fs=require('fs'),path=require('path');
module.exports=(DATA)=>{let L=null;
  const list=()=>{if(L)return L;const a=Object.keys(JSON.parse(fs.readFileSync(path.join(DATA,'reviews.json'),'utf8')).games).sort();
    if(a.length!==42)throw new Error('reviews.json holds '+a.length+' games, not the 42 these numbers were given to');return L=a;};
  return {list,idOf:(k)=>/^\d{1,2}$/.test(k)?list()[k-1]:k,noOf:(id)=>{const n=list().indexOf(String(id));return n<0?String(id):String(n+1);}};};
