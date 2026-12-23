'use strict';
// RV52 fixture.js - writes gates/fixtures/445-a-forced-reply-and-a-big-slip.json from what the measuring scripts left in out/: the audit's game at each depth
// hamppe.js was run at (out/hamppe-<level>.json), and one of his games at Quick with its second look (a line of out/level-0.jsonl, level.js), the opponent's name
// left out. `pins` are written by hand below and checked against the app's own functions by gate 445, not here.
// usage: BR11_DATA=<folder> node fixture.js <game id>
const fs=require('fs'),path=require('path');const O=path.join(__dirname,'out');const B=require('../brilliant/br8/lib8.js');const id=process.argv[2];
const PINS=require('./pins.json');   // {again:[plies],moved:[[ply,name,first,now]],stay:[[ply,name,label]]}
const levels=[0,1,2,3].filter(l=>fs.existsSync(path.join(O,'hamppe-'+l+'.json'))).map(l=>{const h=JSON.parse(fs.readFileSync(path.join(O,'hamppe-'+l+'.json'),'utf8')),e=h.entry;return {lv:l,name:['Quick','Deep','Deeper','Deepest'][l],evW:e.evW,ev2W:e.ev2W,bU:e.bU,aU:e.aU,pvU:l===0?e.pvU:undefined,ag:e.ag||{i:[],p:{}},key:h.key};});
if(!levels.length)throw new Error('no hamppe-<level>.json in out/');
const PGN='[White "Hamppe"]\n[Black "Meitner"]\n[Result "1/2-1/2"]\n\n1. e4 e5 2. Nc3 Bc5 3. Na4 Bxf2+ 4. Kxf2 Qh4+ 5. Ke3 Qf4+ 6. Kd3 d5 7. Kc3 Qxe4 8. Kb3 Na6 9. a3 Qxa4+ 10. Kxa4 Nc5+ 11. Kb4 a5+ 12. Kxc5 Ne7 13. Bb5+ Kd8 14. Bc6 b6+ 15. Kb5 Nxc6 16. Kxc6 Bb7+ 17. Kb5 Ba6+ 18. Kc6 Bb7+ 1/2-1/2';
const row=fs.readFileSync(path.join(O,'level-0.jsonl'),'utf8').split('\n').filter(Boolean).map(l=>JSON.parse(l)).filter(r=>r.id===id).pop();if(!row)throw new Error('game '+id+' is not in out/level-0.jsonl');
const pgn=B.readPgn(id),me=/\[White "kunal/i.test(pgn)?'w':'b';const anon=pgn.replace(/\[(?!White |Black |Result )[^\]]*\]\n?/g,'').replace(/\[White "[^"]*"\]/,'[White "'+(me==='w'?'Kunal':'Opponent')+'"]').replace(/\[Black "[^"]*"\]/,'[Black "'+(me==='b'?'Kunal':'Opponent')+'"]').replace(/\{[^}]*\}/g,'').replace(/\s+\n/g,'\n').replace(/[ ]{2,}/g,' ').trim();
const cutPv=(ag)=>({i:ag.i,p:Object.fromEntries(Object.entries(ag.p).map(([k,v])=>[k,[v[0],v[1],v[2],v[3],Array.isArray(v[4])?v[4].slice(0,6):null]]))});
const fx={made:'claude/agents/rv52/fixture.js, from the app\'s own search (functions/review-run.js): the numbers a review stores',audit:{pgn:PGN,key:levels[0].key,levels:levels.map(({key,...l})=>({...l,ag:cutPv(l.ag)}))},his:{pgn:anon,me,lv:0,evW:row.evW,ev2W:row.ev2W,bU:row.bU,aU:row.aU||new Array(row.bU.length).fill(null),ag:cutPv(row.ag),pins:PINS}};
const F=path.join(__dirname,'../../../gates/fixtures/445-a-forced-reply-and-a-big-slip.json');fs.writeFileSync(F,JSON.stringify(fx)+'\n');console.log('wrote '+F+' '+fs.statSync(F).size+' bytes, levels '+levels.map(l=>l.name).join(', '));
