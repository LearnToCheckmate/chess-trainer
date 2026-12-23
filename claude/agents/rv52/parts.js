'use strict';
// RV52 parts.js - A SERVER REVIEW IN PARTS (functions/review-run.js, the app's own steps, commands and engine), so a Deepest review can be measured in runs of two
// minutes: every finished group of positions and every later search (each from a cleared table, so its answer stands alone) is kept with its time in a file, and
// the next run goes on from there. The engine is asked for nothing twice, and nothing is read back that depended on what the engine held in its table.
// parts(tree, pgn, level, file, seconds) -> {out, first:[ms...], later:{'<fen>|<depth>':ms}} when the review is whole, or {stopped:true, groups, later:n}
const fs=require('fs'),path=require('path');
async function parts(T,pgn,lv,file,seconds){const RUN=require(path.join(T,'functions/review-run.js')),{openEngine}=require(path.join(T,'functions/sfnode.js'));
  const part={},gms={},memo={};try{for(const l of fs.readFileSync(file,'utf8').split('\n')){if(!l.trim())continue;const o=JSON.parse(l);if(o.g!=null){o.rs.forEach((r,j)=>{part[o.g+j]=r;});gms[o.g]=o.ms;}else memo[o.k]=o;}}catch(e){}
  const put=(o)=>{fs.mkdirSync(path.dirname(file),{recursive:true});fs.appendFileSync(file,JSON.stringify(o)+'\n');};
  const e=await openEngine();let fresh=false,pos='',cur=null,first=true,hear=()=>{},times=[];const t0=Date.now();
  e.onLine((x)=>{const l=String(x);if(cur){if(/^info .* score /.test(l))cur.lines.push(l);if(l.startsWith('bestmove')){const c=cur;cur=null;const ms=Date.now()-c.t;if(first)times.push(ms);else if(c.fresh){memo[c.k]={k:c.k,ms,lines:c.lines.slice(-24).concat([l])};put(memo[c.k]);}}}hear(l);});
  const eng={onLine:(f)=>{hear=f;},quit:()=>e.quit(),send:(x)=>{const c=String(x).trim();if(c==='ucinewgame')fresh=true;const p=/^position fen (.*)$/.exec(c);if(p)pos=p[1];const g=/^go depth (\d+)/.exec(c);
      if(g){const k=pos+'|'+g[1],f=fresh;fresh=false;if(!first&&f&&memo[k]){const m=memo[k];setImmediate(()=>{for(const l of m.lines)hear(l);});return;}cur={k,fresh:f,t:Date.now(),lines:[]};}e.send(c);}};
  let out=null;try{out=await RUN.runReview(eng,pgn,lv,{part,stopped:()=>(Date.now()-t0)/1000>seconds,onProgress:(f)=>{times=[];if(f>=1)first=false;},onGroup:(g,rs)=>{gms[g]=times.slice(-rs.length);put({g,rs,ms:gms[g]});times=[];}});}catch(err){e.quit();if(err&&err.stopped)return {stopped:true,groups:Object.keys(gms).length,later:Object.keys(memo).length};throw err;}
  e.quit();return {out,first:Object.keys(gms).map(Number).sort((a,b)=>a-b).flatMap(g=>gms[g]),later:Object.fromEntries(Object.keys(memo).map(k=>[k,memo[k].ms]))};}
module.exports={parts};
