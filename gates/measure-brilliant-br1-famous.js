// gates/measure-brilliant-br1-famous.js - batch 17 BR1: the 28 famous games, per rule, named moves kept (the "why" keys of brilliancy-classics-games.json) and extras. REPORT-ONLY. usage: node gates/measure-brilliant-br1-famous.js <repo-root> <scratch-dir-with-pgns-dir>  (it writes vD.jsx..vM2.jsx variant copies of chess.jsx into the scratch dir; needs the 196 PGNs in <scratch>/pgns for --one, from docs/chesscom-reviewed-games-<his account>-since-2026-09-01)
const fs=require('fs'),cp=require('child_process'),path=require('path');process.env.CT_BR1='1';
const R=process.argv[2],S=process.argv[3];const {VARIANTS}=require(R+'/gates/measure-brilliant-step7.js');
const src=fs.readFileSync(R+'/chess.jsx','utf8');const games=JSON.parse(fs.readFileSync(R+'/gates/fixtures/brilliancy-classics-games.json','utf8')).games;
const want=new Set();let nm=0;for(const g of games)for(const k of Object.keys(g.why||{})){want.add(g.id+' '+k);nm++;}
console.log('named famous moves (the "why" lists of the 28 games):',nm);
for(const v of Object.keys(VARIANTS)){let s=src;for(const [a,b] of VARIANTS[v])s=s.replace(a,b);const f=S+'/v'+v+'.jsx';fs.writeFileSync(f,s);
 const o=JSON.parse(cp.execFileSync(process.execPath,[R+'/gates/measure-brilliant-step7.js','--one',v,S+'/pgns'],{env:Object.assign({},process.env,{CT_SRC:f}),maxBuffer:1<<28}).toString());
 const got=new Set(o.C.map(c=>c.id+' '+c.name));const kept=[...want].filter(k=>got.has(k));const extra=[...got].filter(k=>!want.has(k));
 console.log(v,'| Brilliant in the 28 games',got.size,'| named moves kept',kept.length+'/'+nm,'| extras',extra.length,'| named moves lost:',[...want].filter(k=>!got.has(k)).join(', ')||'none');}
