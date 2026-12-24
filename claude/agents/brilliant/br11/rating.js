'use strict';
// BR11: what the data we hold can say about "more generous for newer players". The 42 saved chess.com reviews: each side's rating (PGN header),
// chess.com's own game-rating estimate (the review page), and where chess.com's Brilliants and Greats fall by the mover's rating.
// usage: node rating.js
const fs=require('fs'),path=require('path');const F=__dirname,DATA=process.env.BR11_DATA||__dirname;
const CC=JSON.parse(fs.readFileSync(path.join(DATA,'reviews.json'),'utf8')).games;
const tag=(p,k)=>(new RegExp('\\['+k+' "([^"]*)"').exec(p)||[])[1]||'';
const med=a=>{const s=a.slice().sort((x,y)=>x-y);return s.length?s[Math.floor((s.length-1)/2)]:null;};
const IDS=require('./ids.js')(DATA);const rows=[];const his=[],opp=[],gr=[];let n=0;
const bands=[[0,850],[850,950],[950,1050],[1050,9999]];const B=bands.map(()=>({moves:0,bril:0,great:0,games:new Set()}));
const who={his:{moves:0,bril:0,great:0},opp:{moves:0,bril:0,great:0}};
for(const gid of Object.keys(CC).sort()){const p=fs.readFileSync(path.join(DATA,'pgns',gid+'.pgn'),'utf8');const w=tag(p,'White'),b=tag(p,'Black'),eW=+tag(p,'WhiteElo'),eB=+tag(p,'BlackElo'),tc=tag(p,'TimeControl');
  const kW=IDS.isHis(w);const g=CC[gid];const ra=(g.reviewAccuracyAndRating||'').split(',').map(Number);
  his.push(kW?eW:eB);opp.push(kW?eB:eW);gr.push({his:kW?ra[2]:ra[3],opp:kW?ra[3]:ra[2]});
  for(let i=0;i<g.grades.length;i++){const c=g.grades[i];if(c==='k'||c==='f')continue;const white=i%2===0;const elo=white?eW:eB;const mine=white===kW;const bi=bands.findIndex(x=>elo>=x[0]&&elo<x[1]);
    B[bi].moves++;B[bi].games.add(gid);if(c==='!')B[bi].bril++;if(c==='G')B[bi].great++;const W=mine?who.his:who.opp;W.moves++;if(c==='!')W.bril++;if(c==='G')W.great++;}
  rows.push(gid+' '+(g.type||'')+' tc '+tc+' | '+w+' '+eW+' - '+b+' '+eB+' | chess.com game ratings '+ra[2]+'/'+ra[3]+' | Brilliants '+(g.grades.split('!').length-1)+' Greats '+(g.grades.split('G').length-1));n++;}
console.log('# BR11 rating.js | the 42 saved chess.com reviews (reviews.json) and their PGN headers (pgns/)');
console.log('his rating in these games: min '+Math.min(...his)+', median '+med(his)+', max '+Math.max(...his)+' | his opponents: min '+Math.min(...opp)+', median '+med(opp)+', max '+Math.max(...opp));
const gh=gr.map(x=>x.his).filter(x=>x>0),go=gr.map(x=>x.opp).filter(x=>x>0);
console.log('chess.com\'s game-rating estimate (review page): his min '+Math.min(...gh)+', median '+med(gh)+', max '+Math.max(...gh)+' | opponents min '+Math.min(...go)+', median '+med(go)+', max '+Math.max(...go)+' ('+gh.length+' and '+go.length+' readings)');
console.log('\nby the mover\'s rating (moves chess.com graded, book and forced moves left out): band | games | moves | chess.com Brilliants (per 1000 moves) | chess.com Greats (per 1000)');
bands.forEach((x,i)=>{const b=B[i];console.log(' '+x[0]+'-'+(x[1]===9999?'up':x[1]-1)+' | '+b.games.size+' | '+b.moves+' | '+b.bril+' ('+(b.moves?(1000*b.bril/b.moves).toFixed(1):'-')+') | '+b.great+' ('+(b.moves?(1000*b.great/b.moves).toFixed(1):'-')+')');});
for(const k of ['his','opp'])console.log(' '+(k==='his'?'his moves':'opponents\' moves')+' | '+who[k].moves+' | Brilliants '+who[k].bril+' ('+(1000*who[k].bril/who[k].moves).toFixed(1)+' per 1000) | Greats '+who[k].great+' ('+(1000*who[k].great/who[k].moves).toFixed(1)+' per 1000)');
if(process.argv[2]==='games')for(const r of rows)console.log(r);
