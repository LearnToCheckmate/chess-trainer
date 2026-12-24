// gates/board-reader/positions.js - SC5 (batch 18, B18). Real positions for the board reader's pictures, and the table the reader
// uses to tell which side is at the bottom of a picture.
//   node gates/board-reader/positions.js <work folder>      writes <work>/positions.json and prints the counts
// The games are the repository's own fixtures, replayed with the app's own move code (gates/engine-extract.js, so the md5 of the
// chess.jsx it read is printed): his 40 games (gates/fixtures/kunal/kunal-40.pgn) and the 28 famous games behind the Brilliant shelf
// (gates/fixtures/brilliancy-classics-games.json). Every fifth game is KEPT APART ('test'): its positions are only measured on, never
// trained on, and the side table below is counted from the other games only.
'use strict';
const fs=require('fs'),path=require('path');
const E=require('../engine-extract');
const WORK=path.resolve(process.argv[2]||process.env.BR_WORK||'');
if(!process.argv[2]&&!process.env.BR_WORK){console.error('usage: node gates/board-reader/positions.js <work folder>');process.exit(2);}
const FX=path.join(__dirname,'..','fixtures');
const games=[];
{const PGN=fs.readFileSync(path.join(FX,'kunal','kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
  PGN.forEach((p,i)=>games.push({id:'kunal-'+i,pgn:p}));
  const C=JSON.parse(fs.readFileSync(path.join(FX,'brilliancy-classics-games.json'),'utf8')).games;
  C.forEach((g,i)=>{if(!g.fen)games.push({id:'classic-'+g.id,pgn:g.pgn});});}
const out={train:[],test:[]};const seen={train:new Set(),test:new Set()};let read=0,bad=0;
games.forEach((g,i)=>{const R=E.loadSANs(E.parsePGN(g.pgn));if(!R.positions||R.positions.length<10){bad++;return;}read++;
  const split=(i%5===4)?'test':'train';
  R.positions.forEach((pos,k)=>{const pl=E.toFEN(pos).split(' ')[0];if(seen[split].has(pl))return;seen[split].add(pl);out[split].push(pl);});});
// a position the training games also reached is not a test position
out.test=out.test.filter(pl=>!seen.train.has(pl));
// THE SIDE TABLE: how often each piece stands on each square, in the training games, seen from White's side (row 0 is rank 8).
// The reader compares a reading as it stands with the same reading turned half round.
const P='PNBRQKpnbrqk';const cnt=Array.from({length:12},()=>new Array(64).fill(0));
for(const pl of out.train){const rows=pl.split('/');for(let r=0;r<8;r++){let c=0;for(const ch of rows[r]){if(/\d/.test(ch)){c+=+ch;continue;}const k=P.indexOf(ch);if(k>=0)cnt[k][r*8+c]++;c++;}}}
out.side={pieces:P,counts:cnt,positions:out.train.length};
out.source={chessJsxMd5:E.SOURCE_MD5,games:read,unread:bad,files:['gates/fixtures/kunal/kunal-40.pgn','gates/fixtures/brilliancy-classics-games.json']};
fs.writeFileSync(path.join(WORK,'positions.json'),JSON.stringify(out));
console.log('positions: chess.jsx md5 '+E.SOURCE_MD5+'; '+read+' games read ('+bad+' not read); '+out.train.length+' positions to train on, '+out.test.length+' kept apart to measure on');
