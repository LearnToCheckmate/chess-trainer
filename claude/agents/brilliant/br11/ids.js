'use strict';
// THE 42 REVIEWED GAMES GO BY NUMBER IN THIS PUBLIC REPOSITORY: "7" is the 7th of them in the order of their chess.com numbers, sorted as text. Who
// played it and when is not here. The list that turns a number back into a game is the tracker's (collection docs, his 42 saved reviews
// of 2026-11-10, saved as reviews.json in the folder BR11_DATA names), so a script that has the games reads the kept numbers as before, and nobody else can.
// use: const IDS=require('./ids.js')(DATA);   IDS.idOf('7') -> chess.com's number;   IDS.noOf(<chess.com's number>) -> '7'
// HIS SIDE is not written here either: he is the one player who is in all 42 games.   IDS.isHis(<a player's name>) -> true or false;   IDS.me() -> his account
const fs=require('fs'),path=require('path');
module.exports=(DATA)=>{let L=null,M=null;const games=()=>JSON.parse(fs.readFileSync(path.join(DATA,'reviews.json'),'utf8')).games;const low=(n)=>String(n||'').toLowerCase();
  const list=()=>{if(L)return L;const a=Object.keys(games()).sort();
    if(a.length!==42)throw new Error('reviews.json holds '+a.length+' games, not the 42 these numbers were given to');return L=a;};
  const me=()=>{if(M)return M;const c={};for(const g of Object.values(games()))for(const n of [low(g.white),low(g.black)])c[n]=(c[n]||0)+1;const all=Object.keys(c).filter(n=>n&&c[n]===list().length);
    if(all.length!==1)throw new Error(all.length+' players are in every game of reviews.json, not one');return M=all[0];};
  return {list,me,isHis:(n)=>low(n)===me(),idOf:(k)=>/^\d{1,2}$/.test(k)?list()[k-1]:k,noOf:(id)=>{const n=list().indexOf(String(id));return n<0?String(id):String(n+1);}};};
