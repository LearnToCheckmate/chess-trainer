'use strict';
// what gate 26 reads on Home at the four sizes it pins, on one bundle or two: its own page function, taken out of its source.  NEW=<bundle> [BEFORE=<bundle>] node inv-home.js
const WT=require('path').resolve(__dirname,'../../..');const L=require(WT+'/gates/lib'),R=require(WT+'/gates/drive/review');const fs=require('fs');
const src=fs.readFileSync(WT+'/gates/regress/26-invariants.js','utf8').split('\n');const i=src.findIndex(l=>l.startsWith('const ROWS = function(opt){'));let j=i+1;while(!/^\};?$/.test(src[j]))j++;
const ROWS=new Function('return ('+src.slice(i,j+1).join('\n').replace('const ROWS = ','').replace(/;$/,'')+')')();
(async()=>{for(const [tag,app] of [...(process.env.BEFORE?[['before',process.env.BEFORE]]:[]),['after',process.env.NEW||process.env.CT_APP]])for(const geo of ['se','kunal730','short375','kunal761']){const b=await L.launch(L.geoOpts({geo,store:R.SEED,name:'inv-home',app}));await b.open();await b.home();await b.settle(900);
  const iv=await b.page.evaluate(ROWS);console.log('INVHOME '+tag+' '+geo+' icons '+Object.keys(iv.iconH).join(',')+' | rows '+iv.rows.length+' | ctls '+iv.ctls+' | covered '+JSON.stringify(iv.coveredList||iv.covered)+' | small '+JSON.stringify(iv.small.map(s=>s.lab+' '+s.box)));await b.close();}
  process.exit(0);})();
