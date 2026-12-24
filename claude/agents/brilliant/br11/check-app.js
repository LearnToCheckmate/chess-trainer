'use strict';
// BR11: IS THE NODE CADENCE SEARCH THE APP'S OWN SEARCH? One of the 42 saved-review games is also in gates/fixtures/kunal/kunal-40-evals.json,
// the review cache the real app wrote in Chromium (recorded by gates/record-kunal-40-evals.js). This sets search-app.js's numbers for that game
// against the browser's, position by position: evaluation, best move, second line. usage: node check-app.js [app16.jsonl]
const fs=require('fs'),path=require('path');const F=__dirname,DATA=process.env.BR11_DATA||__dirname;
const W=process.env.BR11_W||(fs.existsSync(path.resolve(__dirname,'../../../../chess.jsx'))?path.resolve(__dirname,'../../../..'):'/home/user/chess-trainer/.claude/worktrees/agent-ac373157ede06c4a5');
const d=JSON.parse(fs.readFileSync(W+'/gates/fixtures/kunal/kunal-40-evals.json','utf8'));const r=JSON.parse(fs.readFileSync(path.join(DATA,'reviews.json'),'utf8')).games;
const IDS=require('./ids.js')(DATA);const H={};for(const l of fs.readFileSync(process.argv[2]||path.join(F,'out','app16.jsonl'),'utf8').split('\n')){if(!l.trim())continue;const o=JSON.parse(l);o.gid=IDS.idOf(o.gid);if(o.fixesDone)continue;const h=H[o.gid]=H[o.gid]||{};if(o.fix!=null){if(o.r)h[o.fix]=Object.assign({},o.r,{first:h[o.fix]});}else for(const p of Object.keys(o.rs))if(!h[p])h[p]=o.rs[p];}
console.log('# BR11 check-app.js | the browser fixture: '+JSON.stringify(d.recordedOn));let n=0;
for(const link of Object.keys(d.games)){const id=link.split('/').pop();if(!r[id])continue;n++;const e=d.games[link],h=H[id];if(!h){console.log('game '+id+': in the fixture and in the 42, not searched here yet');continue;}
  let same=0,diff=0,sb=0,db=0,s2=0,d2=0;const ex=[];for(let i=0;i<=e.plies;i++){if(!h[i]){diff++;continue;}if(h[i].w1===e.entry.evW[i])same++;else{diff++;ex.push('position '+i+': browser '+e.entry.evW[i]+', here '+h[i].w1);}
    if(i<e.plies){if(h[i].b===e.entry.bU[i])sb++;else db++;if(h[i].w2===e.entry.ev2W[i])s2++;else d2++;}}
  console.log('game '+id+' ('+e.plies+' moves): evaluations equal '+same+', differ '+diff+' | best move equal '+sb+', differ '+db+' | second line equal '+s2+', differ '+d2);for(const x of ex.slice(0,12))console.log('   '+x);}
console.log(n+' of the fixture\'s 40 games are among the 42 saved reviews');
