#!/usr/bin/env node
// gates/record-audit-reviews.js - RECORD THE APP'S OWN REVIEW OF THE AUDIT'S GAMES ONCE (batch 18, B4; RV49, RV50, RV51). REPORT-ONLY: not a gate, asserts nothing.
//
// WHY: the app audit of 22 Dec 2026 read its findings A8-01 to A8-05 off nine pasted games (docs/app-audit-2026-12-22-c). Three of them hold every sentence this lane changed, and the
// longest is 158 half moves, minutes of engine time at each size a gate reads. So the engine's numbers are recorded here once, the way a real review searches them, and the gates
// put them in the review cache before they paste the game: the bundle under test grades and words the review itself, with no search.
// HOW: functions/review-run.js (the server's review: the app's own search pieces, cut from chess.jsx) on functions/sfnode.js (the app's own Stockfish file), at the level asked. Gate 356
// TC-R555sr2 holds that search equal to the app's recorded reviews number for number. `entry` is what the app keeps in ct_evalcache under `key`.
// usage: node gates/record-audit-reviews.js [level 0-3] [game,game,...]   writes gates/fixtures/audit-2026-12-22/reviews-<level name>.json, one game at a time (a game already in it is
//        searched again only with CT_AGAIN=1). Each finished table group is kept in <CT_PART or the OS temp folder>/record-audit-<game>-<level>.json, so a stopped run resumes.
"use strict";
const fs=require("fs"),path=require("path"),os=require("os");
const ROOT=path.join(__dirname,".."),FX=path.join(__dirname,"fixtures","audit-2026-12-22");
const RUN=require(path.join(ROOT,"functions","review-run.js")),SF=require(path.join(ROOT,"functions","sfnode.js")),C=require(path.join(ROOT,"functions","review-core.gen.js"));
const LV=Math.max(0,Math.min(3,parseInt(process.argv[2]||"0",10)||0)),NAME=["quick","deep","deeper","deepest"][LV];
const OUT=path.join(FX,"reviews-"+NAME+".json");
const IDS=(process.argv[3]?process.argv[3].split(","):fs.readdirSync(FX).filter(f=>/\.pgn$/.test(f)).map(f=>f.replace(/\.pgn$/,""))).sort();
const TMP=process.env.CT_PART||os.tmpdir(),MAX=+(process.env.CT_MAXSEC||0),T0=Date.now();   // CT_MAXSEC: stop cleanly after that many seconds, the finished table groups kept
const load=()=>{try{return JSON.parse(fs.readFileSync(OUT,"utf8"));}catch(e){return {what:"",games:{}};}};
(async()=>{
  for(const id of IDS){
    if(load().games[id]&&!process.env.CT_AGAIN){console.log(id+": already recorded at "+NAME);continue;}
    const pgn=fs.readFileSync(path.join(FX,id+".pgn"),"utf8"),pf=path.join(TMP,"record-audit-"+id+"-"+LV+".json");let part={};try{part=JSON.parse(fs.readFileSync(pf,"utf8"));}catch(e){part={};}
    const t0=Date.now(),eng=await SF.openEngine();
    let r=null;try{r=await RUN.runReview(eng,pgn,LV,{part,stopped:()=>MAX>0&&(Date.now()-T0)/1000>MAX,onGroup:async(g,rs)=>{rs.forEach((x,j)=>{part[g+j]=x;});fs.writeFileSync(pf,JSON.stringify(part));}});}catch(e){if(!e||!e.stopped)throw e;console.log(id+": stopped after "+MAX+" s with "+Object.keys(part).length+" positions kept; run it again to go on");process.exit(0);}
    eng.quit();const D=load();
    D.what="The app's own "+NAME+" review (level "+LV+") of the app audit's games of 22 Dec 2026 (finding ids A8-01 to A8-05; the players are invented or from old published games). Written by gates/record-audit-reviews.js: functions/review-run.js on the app's own Stockfish file, which gate 356 holds equal to the app's recorded reviews. For each game: pgn as the audit pasted it, key (its ct_evalcache key), entry (what the app keeps under it: evW, ev2W, bU, aU, pvU, thU, d2U), and the grades the same source gave it. Read by gates 442 and 443.";
    D.games[id]={pgn,key:r.key,lv:r.lv,plies:r.plies,gradeVer:r.gradeVer,coreMd5:r.coreMd5,entry:r.entry,grades:r.grades};
    fs.writeFileSync(OUT,JSON.stringify(D));try{fs.unlinkSync(pf);}catch(e){}
    console.log(id+": "+r.plies+" plies at "+NAME+" in "+Math.round((Date.now()-t0)/1000)+" s, core "+r.coreMd5+", grades "+JSON.stringify(r.counts));
  }
  process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
