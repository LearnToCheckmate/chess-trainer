'use strict';
// BR8 old33.js - THE LAST LIST, ENTRY BY ENTRY, ON THE APP'S OWN NUMBERS. #549's list (33 missed Brilliants over his 196 games, the old rule, each position
// searched alone) is asked again of today's marker on the numbers a Quick review holds: 6 of the 33 are in the 42 games (BR11's app16.jsonl), the other 27 were
// searched the same way for this (br11/search-app.js with BR_GROUPS, only the table groups holding each move's before and after: BR8_OLD27).
// Each entry reads MARKED, drill only, or gone - and gone says whether the engine's first move moved (numbers) or the rule did.
// usage: BR11_DATA=<folder> BR8_LIST=<the list, as history.js's header says> BR8_OLD27=<that search's output> node old33.js      (neither file is kept here: they name his games)
const fs=require('fs'),path=require('path');const B=require('./lib8.js');const E=B.engine(null);const L=JSON.parse(fs.readFileSync(process.env.BR8_LIST||path.join(B.OUT,'list549.json'),'utf8'));
const H=B.app16().H;const F27=process.env.BR8_OLD27||path.join(B.OUT,'old27.jsonl');for(const l of fs.readFileSync(F27,'utf8').split('\n')){if(!l.trim())continue;const o=JSON.parse(l);if(!o.rs)continue;const h=H[o.gid]=H[o.gid]||{};for(const p of Object.keys(o.rs))if(!h[p])h[p]=o.rs[p];}
const s0=(s)=>s.replace(/[+#]/g,'');const pg={};const n={mark:0,drill:0,numbers:0,rule:0,own:0};const rows=[];
console.log('# BR8 old33.js | chess.jsx '+E.SOURCE_MD5+' | numbers '+B.md5f(B.APP16)+' and '+path.basename(F27)+' '+B.md5f(F27));
for(const r of L.rule1){const g=pg[r.gid]||(pg[r.gid]=(()=>{const pgn=B.readPgn(r.gid),res=E.loadSANs(E.parsePGN(pgn));const sans=res.plies.map(p=>p.san);return {gid:r.gid,res,sans,book:E.openingBookPlies(sans,res.positions,B.OPENINGS)||0};})());
  const side=/\.\.\./.test(r.name)?'b':'w',i=(parseInt(r.name,10)-1)*2+(side==='b'?1:0),pos=g.res.positions[i],h=H[r.gid]||{},sg=side==='w'?1:-1;if(!h[i]||!h[i+1]){console.log('  '+r.gid+' '+r.name+': NO NUMBERS');continue;}
  const evW=[],ev2W=[],bU=[],aU=[];for(let k=Math.max(0,i-1);k<=i+1;k++){if(h[k]){evW[k]=h[k].w1;ev2W[k]=h[k].w2;bU[k]=h[k].b;aU[k]=h[k].alt;}}
  const G={gid:r.gid,res:g.res,sans:g.sans,evW,ev2W,bU,aU};const a=B.gradePly(E,G,i,undefined,true);const bm=E.uciToMove(pos,bU[i]),best=E.toSAN(pos,bm,E.applyMove(pos.board,bm)),mm=E.getLegal(pos).find(m=>s0(E.toSAN(pos,m,E.applyMove(pos.board,m)))===s0(r.missed));
  const cl=(x)=>Math.max(-99,Math.min(99,x/100)),gt=E.brilliantGate(pos,mm,0,cl(evW[i]),cl(evW[i]),ev2W[i]==null?null:cl(ev2W[i]),undefined,{lossWin:0,playedIsBest:true,positions:g.res.positions,i});
  let v;if(a.mbril&&s0(a.mbril.san)===s0(r.missed)){v=(a.loss>=E.MISS_CLEAR&&i>=g.book)?'MARKED':'drill only';n[v==='MARKED'?'mark':'drill']++;}
  else if(s0(best)===s0(r.played)){v='gone: his own move is the engine\'s first choice on the app\'s numbers';n.own++;}
  else if(s0(best)!==s0(r.missed)){v='gone: the engine\'s first choice there is '+best+(a.mbril?' (itself a missed Brilliant)':'');n.numbers++;}
  else{v='gone by the rule: '+(gt.take?'taking the piece on '+gt.take.sq+' wins '+gt.take.won+' and loses '+gt.take.back:'sac '+gt.sac+', '+(a.cls.label==='Brilliant'?'his own move is Brilliant':JSON.stringify({age:gt.hangAge,orig:gt.originPre})));n.rule++;}
  rows.push({gid:r.gid,name:r.name,missed:r.missed,in42:r.in42,verdict:v,loss:a.loss,wdrop:a.wdrop,label:a.cls.label});
  console.log('  '+(r.in42?'[42] ':'     ')+r.gid+' v '+(r.white==='Kunal2023'?r.black:r.white)+' '+r.name+' (missed '+r.missed+') | '+v+' | best '+best+' '+sg*evW[i]/100+', his '+sg*evW[i+1]/100+', gave up '+a.loss+'cp, '+a.wdrop.toFixed(2)+'% ('+a.cls.label+')');}
console.log('\nof '+rows.length+': still marked '+n.mark+', in the drill only '+n.drill+', gone because his own move is now the engine\'s first choice '+n.own+', because the engine\'s first choice is another move '+n.numbers+', by the rule '+n.rule);
fs.writeFileSync(path.join(B.OUT,'old33.json'),JSON.stringify(rows,null,1));
