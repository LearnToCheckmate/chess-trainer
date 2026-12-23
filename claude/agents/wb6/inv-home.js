'use strict';
// what gate 26 reads on Home at the four sizes it pins, on two bundles: its own page function, taken out of its source
const WT='/home/user/chess-trainer/.claude/worktrees/agent-a049d9ea570b99802';const L=require(WT+'/gates/lib'),R=require(WT+'/gates/drive/review');const fs=require('fs');
const src=fs.readFileSync(WT+'/gates/regress/26-invariants.js','utf8').split('\n');const i=src.findIndex(l=>l.startsWith('const ROWS = function(opt){'));let j=i+1;while(!/^\};?$/.test(src[j]))j++;
const ROWS=new Function('return ('+src.slice(i,j+1).join('\n').replace('const ROWS = ','').replace(/;$/,'')+')')();
(async()=>{for(const [tag,app] of [...(process.env.AFTER?[]:[['before',__dirname+'/wb6-b.js']]),['after',__dirname+'/'+(process.env.NEW||'wb6-5.js')]])for(const geo of ['se','kunal730','short375','kunal761']){const b=await L.launch(L.geoOpts({geo,store:R.SEED,name:'inv-home',app}));await b.open();await b.home();await b.settle(900);
  const iv=await b.page.evaluate(ROWS);console.log('INVHOME '+tag+' '+geo+' icons '+Object.keys(iv.iconH).join(',')+' | rows '+iv.rows.length+' | ctls '+iv.ctls+' | covered '+JSON.stringify(iv.coveredList||iv.covered)+' | small '+JSON.stringify(iv.small.map(s=>s.lab+' '+s.box)));await b.close();}
  process.exit(0);})();
