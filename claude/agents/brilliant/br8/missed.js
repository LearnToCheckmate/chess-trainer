'use strict';
// BR8 missed.js - THE COUNT: what the drill would hold and what the review would mark, over the 42 reviewed games, by the app's own functions.
// usage: BR11_DATA=<folder with pgns/ and reviews.json> node missed.js        -> prints the report, writes out/missed-42.json
const fs=require('fs'),path=require('path');const B=require('./lib8.js');
const E=B.engine(null);const G=B.games42(E);const M=B.drillMerge(E,null);
console.log('# BR8 missed.js | chess.jsx '+E.SOURCE_MD5+' (unpatched) | engine numbers '+path.basename(B.APP16)+' md5 '+B.md5f(B.APP16)+' | '+G.games.length+' games, '+G.positions+' positions, '+G.groups+' table groups, '+G.fixes+' second looks');
console.log('# MISSED_BRIL '+E.MISSED_BRIL+', MISS_CLEAR '+E.MISS_CLEAR+', rule '+E.BRIL_RULE+' (GRADE_VER '+E.GRADE_VER+')');
const all=[],opp=[];let plies=0,hisPlies=0;const played={his:0,opp:0,ccB:0,both:0};const per=[];
for(const g of G.games){const gr=B.gradeGame(E,g);plies+=gr.rows.length;gr.rows.forEach((a,i)=>{const his=g.res.positions[i].turn===g.uc;if(his)hisPlies++;const b=a.cls.label==='Brilliant';if(b){if(his)played.his++;else played.opp++;if(g.cc[i]==='Brilliant')played.both++;}if(g.cc[i]==='Brilliant')played.ccB++;});
  const m=B.missedOf(E,g,gr),o=B.missedOf(E,g,gr,g.uc==='w'?'b':'w');all.push(...m);opp.push(...o);per.push({g,gr,m,o,cards:M.cardRuns(m.map(B.cardOf),M.brilRunKey)});}
const marks=all.filter(x=>x.mark);
console.log('\n## THE COUNTS');
console.log('moves graded '+plies+', his '+hisPlies+' | Brilliants PLAYED by the app\'s rule: his '+played.his+', his opponents '+played.opp+' (chess.com '+played.ccB+', both '+played.both+')');
console.log('positions of his where a Brilliant was there and he played something else: '+all.length+' in '+new Set(all.map(x=>x.gid)).size+' games');
console.log('  of them CLEAR (he lost '+E.MISS_CLEAR+' centipawns or more): '+all.filter(x=>x.clear).length+', inside the Book: '+all.filter(x=>x.inBook).length+' (clear and in the Book: '+all.filter(x=>x.inBook&&x.clear).length+')');
console.log('MARKED BY THE REVIEW (clear, past the Book, his): '+marks.length+' in '+new Set(marks.map(x=>x.gid)).size+' games');
const cards=per.reduce((a,p)=>a+p.cards.length,0);console.log('DRILL CARDS (one per chance, the app\'s cardRuns): '+cards+' from '+all.length+' positions');
console.log('his opponents, not marked by the app: '+opp.length+' positions, '+opp.filter(x=>x.clear&&!x.inBook).length+' clear and past the Book');
const line=(x)=>'  '+x.gid+' v '+x.opp+' '+x.name+' (missed '+x.missed+')  '+(x.mark?'MARKED':x.mine===false?(x.clear&&!x.inBook?'clear':'not clear'):x.clear?'clear, in Book':'drill only')+'  lost '+x.loss+'cp, '+x.wdrop+'% | best '+x.evBest+', played '+x.evPlayed+', next best '+x.evNext+' | '+x.arm+' '+x.gT+x.gSq+' sac '+x.sac+' | '+x.kind+' | shown '+x.shown+', chess.com '+x.cc;
console.log('\n## HIS, GAME BY GAME');for(const p of per)if(p.m.length){console.log(p.g.gid+' '+p.g.white+' v '+p.g.black+' ('+p.g.date+', '+p.g.tc+'), Book '+p.gr.book+': '+p.m.length+' in the drill as '+p.cards.length+' card'+(p.cards.length===1?'':'s')+', '+p.m.filter(x=>x.mark).length+' marked');for(const x of p.m)console.log(line(x));}
console.log('\n## HIS OPPONENTS (the app marks none of these)');for(const p of per)for(const x of p.o)console.log(line(x));
fs.mkdirSync(B.OUT,{recursive:true});fs.writeFileSync(path.join(B.OUT,'missed-42.json'),JSON.stringify({what:'BR8 missed.js',chessJsx:E.SOURCE_MD5,numbers:B.md5f(B.APP16),his:all,opp,cards:per.map(p=>({gid:p.g.gid,book:p.gr.book,cards:p.cards}))},null,1));
