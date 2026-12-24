'use strict';
// RV68 twice.js - THE SAME GAME REVIEWED AGAIN: his stored games reviewed by the real app from an empty store, on the number of engines asked for, each review's stored numbers and grades written
// down; compare.js sets the runs side by side. Report-only. jobs/a-second-review-of-the-same-game-gives-the-same-grades-2026-12-23.
// usage: CT_APP=<bundle> BR11_DATA=<folder> node twice.js <out.jsonl> <level 0-3> <engines> <run name> [game ids...]     env RV_MAXSEC: start no game after this many seconds
// Without ids: 20 of his 42 reviewed games, every second one by length. A game already in out.jsonl under the same level, engines and run is not reviewed again.
const fs=require('fs'),path=require('path');const W=path.resolve(__dirname,'../../..'),L=require(W+'/gates/lib'),B=require('../brilliant/br8/lib8.js'),E=B.engine(null);
const [OUT,LV0,POOL,RUN,...IDS]=process.argv.slice(2);if(!OUT||!RUN){console.log('usage: node twice.js <out.jsonl> <level> <engines> <run> [ids]');process.exit(2);}const LV=+LV0,MAX=+(process.env.RV_MAXSEC||110);
const all=Object.keys(JSON.parse(fs.readFileSync(path.join(B.DATA||process.env.BR11_DATA,'reviews.json'),'utf8')).games).map(id=>[E.loadSANs(E.parsePGN(B.readPgn(id))).plies.length,id]).sort((a,b)=>a[0]-b[0]||(a[1]<b[1]?-1:1));
const ids=IDS.length?IDS:all.filter((x,i)=>i%2===0).slice(0,20).map(x=>x[1]);
const done=new Set();try{for(const l of fs.readFileSync(OUT,'utf8').split('\n'))if(l.trim()){const o=JSON.parse(l);done.add([o.id,o.lv,o.pool,o.run].join());}}catch(e){}
const load=()=>fs.readFileSync('/proc/loadavg','utf8').split(' ')[0];
L.run(async()=>{const t0=Date.now();let n=0,left=0;for(const id of ids){if(done.has([id,LV,+POOL,RUN].join()))continue;if((Date.now()-t0)/1000>MAX){left++;continue;}
  const pgn0=B.readPgn(id),me=/\[White "kunal/i.test(pgn0)?'w':'b';const pgn=pgn0.replace(/\[(?!White |Black |Result )[^\]]*\]\n?/g,'').replace(/\[White "[^"]*"\]/,'[White "'+(me==='w'?'Jsmiller1112':'Opponent')+'"]').replace(/\[Black "[^"]*"\]/,'[Black "'+(me==='b'?'Jsmiller1112':'Opponent')+'"]').replace(/\{[^}]*\}/g,'').replace(/[ ]{2,}/g,' ').trim();
  const g={src:'cc',acct:'jsmiller1112',white:me==='w'?'Jsmiller1112':'Opponent',black:me==='b'?'Jsmiller1112':'Opponent',wr:'win',tc:'blitz',date:1763000000000-86400000,pgn},gk=g.src+':'+g.date+':'+g.white+':'+g.black,l0=load(),a=Date.now();
  const b=await L.launch(L.geoOpts({geo:'kunal761',name:'rv68',store:{ct_ccuser:'',ct_liuser:'',ct_acctask_swept:'1',ct_accts:['cc:jsmiller1112'],ct_acctgames:{'cc:jsmiller1112':[g]},ct_gamestats:{[gk]:{bril:0,great:0,best:0,grt:0,inacc:0,mist:0,blun:0,src:'review',engine:'sf',dp:0,gv:99}},...(LV?{ct_gdepth:{[gk]:LV}}:{}),ct_pool:POOL,ct_bril_reset_v1:'1'}}));
  let r=null;try{await b.open();await b.tile('Review');await b.settle(700);await b.page.locator('[data-ct="game-opp"]').first().click();await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:900000});
    r=await b.page.evaluate(()=>{const v=window.__ctReview,E=JSON.parse(localStorage.getItem('ct_evalcache')||'{}'),k=Object.keys(E)[0],e=E[k]||{};return {k,n:Object.keys(E).length,path:v.engine.path,workers:v.engine.workers,retried:v.engine.retried,labels:v.analysis.map(a=>a.cls&&a.cls.label),evW:e.evW,ev2W:e.ev2W,bU:e.bU,aU:e.aU,ag:e.ag||null};});}finally{await b.close();}
  const o={id,lv:LV,pool:+POOL,run:RUN,secs:Math.round((Date.now()-a)/1000),load:[l0,load()],md5:b.bundleMd5||null,...r};fs.appendFileSync(OUT,JSON.stringify(o)+'\n');n++;console.log('RV68 '+id+' level '+LV+', '+POOL+' engine(s), run '+RUN+': '+(r?r.labels.length+' moves, path '+r.path+', workers '+r.workers+', searched again '+r.retried:'nothing')+', '+o.secs+' s');}
  L.say(true,left?'TWICE-PART '+n+' reviewed, '+left+' left':'TWICE-DONE '+n+' reviewed');
},'rv68-twice');
