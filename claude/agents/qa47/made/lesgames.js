// lesgames.js <lesson ...> : what a lesson's box Your games says for the example player of the world 'spots'
process.env.CT_EXTRACT_ALLOW_STALE='1';const W=require('path').join(__dirname,'..','..','..','..')+'/';const E=require(W+'gates/engine-extract');const fs=require('fs'),vm=require('vm');
const OPEN=(()=>{const c={window:{}};vm.runInNewContext(fs.readFileSync(W+'lessons.js','utf8'),c);return c.window.CTLESSONS.OPENINGS;})();
const g=fs.readFileSync(W+'chess.jsx','utf8');const c={};vm.createContext(c);const a=g.indexOf('const GAL_FAM='),b=g.indexOf(';\n',a);vm.runInContext(g.slice(a,b+1).replace('const GAL_FAM','var GAL_FAM'),c);
const RES={W:'win',D:'draw',L:'loss'},rows=[];let n=0;for(const [f,side,mv,res] of c.GAL_FAM)[...res].forEach((x,i)=>{rows.push(E.gamesRow({pgn:mv,date:Date.UTC(2026,10,1)+(n++)*0.7*864e5},f+'_'+(i+1),side,RES[x],OPEN));});
for(const nm of process.argv.slice(2)){const op=OPEN.find(o=>o.name===nm);if(!op){console.log(nm,'no lesson');continue;}const G=E.lessonGames(op,rows,OPEN);console.log(nm,'|',G?E.lessonGamesSay(G,op):'no box');}
