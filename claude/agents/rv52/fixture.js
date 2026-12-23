'use strict';
// RV52 fixture.js - writes gates/fixtures/445-a-forced-reply-and-a-big-slip.json from what the measuring scripts left: the audit's game at each depth hamppe.js was run at
// (<RV_OUT>/hamppe-<level>.json), or the two groups of positions around 14...b6+ alone (window.js), and one of his games at Quick with the answers again.js wrote down for it, the opponent's name left out. WHICH positions are asked and which moves are
// graded on the deeper pair is worked out here by the app's own revLookAgain over those answers, so the fixture always speaks for the rule in chess.jsx; a position it asks that nobody has
// searched stops it.
// usage: RV_OUT=<folder> BR11_DATA=<folder> node fixture.js <game id> <again.jsonl ...>
const fs=require('fs'),path=require('path');const O=process.env.RV_OUT||path.join(__dirname,'out');const B=require('../brilliant/br8/lib8.js');const E=B.engine(null),C=require('../../../functions/review-core.gen.js');const id=process.argv[2],files=process.argv.slice(3);
const PGN='[White "Hamppe"]\n[Black "Meitner"]\n[Result "1/2-1/2"]\n\n1. e4 e5 2. Nc3 Bc5 3. Na4 Bxf2+ 4. Kxf2 Qh4+ 5. Ke3 Qf4+ 6. Kd3 d5 7. Kc3 Qxe4 8. Kb3 Na6 9. a3 Qxa4+ 10. Kxa4 Nc5+ 11. Kb4 a5+ 12. Kxc5 Ne7 13. Bb5+ Kd8 14. Bc6 b6+ 15. Kb5 Nxc6 16. Kxc6 Bb7+ 17. Kb5 Ba6+ 18. Kc6 Bb7+ 1/2-1/2';
const look=async(what,res,n,kept,answers,lv)=>{const X=E.revPairs(res,n,null),r=await E.revLookAgain(res,X,(i)=>E.revGradePly(res,X,i,false,null),kept,async(ps)=>{const o={};for(const p of ps){if(!answers[p])throw new Error(what+': nobody has searched position '+p);o[p]=answers[p];}return o;},16+C.REV_DEPTHS[lv].dx);return r.ag;};
const cut=(ag)=>({i:ag.i,p:Object.fromEntries(Object.entries(ag.p).map(([k,v])=>[k,[v[0],v[1],v[2],v[3],Array.isArray(v[4])?v[4].slice(0,6):null]]))});
(async()=>{const res=E.loadSANs(E.parsePGN(PGN)),levels=[];let key=null;
  for(const lv of [0,1,2,3]){const f=path.join(O,'hamppe-'+lv+'.json');if(!fs.existsSync(f))continue;const h=JSON.parse(fs.readFileSync(f,'utf8')),e=h.entry;if(lv===0)key=h.key;const n={evW:e.evW,ev2W:e.ev2W,bU:e.bU,aU:e.aU};
    const ag=await look('the audit\'s game at level '+lv,res,n,(e.ag&&e.ag.p)||{},{},lv);levels.push({lv,name:C.REV_DEPTHS[lv].name,...n,pvU:lv===0?e.pvU:undefined,ag:cut(ag)});}
  if(!levels.length||levels[0].lv!==0)throw new Error('no hamppe-0.json in '+O);
  for(const lv of [1,2,3]){if(levels.some(l=>l.lv===lv))continue;const f=path.join(O,'window-'+lv+'.json');if(!fs.existsSync(f))continue;const w=JSON.parse(fs.readFileSync(f,'utf8')),e=w.entry;if(e.evW.slice(w.from,w.to+1).some(v=>typeof v!=='number'))throw new Error('window-'+lv+'.json is not whole');levels.push({lv,name:C.REV_DEPTHS[lv].name,from:w.from,to:w.to,evW:e.evW,ev2W:e.ev2W,bU:e.bU,aU:e.aU,ag:{i:[],p:{}}});}   // window.js: positions 24 to 31 alone
  levels.sort((a,b)=>a.lv-b.lv);
  const held={};for(const f of files)for(const l of fs.readFileSync(f,'utf8').split('\n')){if(!l.trim())continue;const o=JSON.parse(l);if(o.gid===id&&o.dx===E.REV_AGAIN_DX[0])held[o.p]=o.r;}
  const g=B.games42(E,[id]).games[0],n={evW:g.evW,ev2W:g.ev2W,bU:g.bU,aU:g.aU},ag=await look('his game',g.res,n,null,held,0);
  const pgn=B.readPgn(id),me=/\[White "kunal/i.test(pgn)?'w':'b';const anon=pgn.replace(/\[(?!White |Black |Result )[^\]]*\]\n?/g,'').replace(/\[White "[^"]*"\]/,'[White "'+(me==='w'?'Kunal':'Opponent')+'"]').replace(/\[Black "[^"]*"\]/,'[Black "'+(me==='b'?'Kunal':'Opponent')+'"]').replace(/\{[^}]*\}/g,'').replace(/\s+\n/g,'\n').replace(/[ ]{2,}/g,' ').replace(/(\d+\. \S+) \d+\.\.\. /g,'$1 ').trim();
  const again=E.loadSANs(E.parsePGN(anon));if(!again.ok||again.plies.length!==g.res.plies.length||again.plies.some((p,i)=>p.san!==g.res.plies[i].san))throw new Error('his game does not read back the same');
  const fx={made:'claude/agents/rv52/fixture.js, from the app\'s own search (functions/review-run.js): the numbers a review stores',audit:{pgn:PGN,key,levels},his:{pgn:anon,me,...n,ag:cut(ag)}};
  const F=path.join(__dirname,'../../../gates/fixtures/445-a-forced-reply-and-a-big-slip.json');fs.writeFileSync(F,JSON.stringify(fx)+'\n');
  console.log('wrote '+F+' '+fs.statSync(F).size+' bytes | levels '+levels.map(l=>l.name+' asks '+Object.keys(l.ag.p).join(',')+', on the deeper pair '+(l.ag.i.join(',')||'none')).join(' | ')+' | his game '+id+' asks '+Object.keys(ag.p).join(',')+', on the deeper pair '+ag.i.join(','));})().catch(e=>{console.log('FIXTURE-FAILED '+(e&&e.message||e));process.exit(1);});
