'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with insets 51/31). Its assertions read grades, which the screen size does not change.
// INPUT SPACE. VISITS: every move of his recorded games (gates/fixtures/kunal/kunal-40.pgn with the engine output the app recorded for them,
//   gates/fixtures/kunal/kunal-40-evals.json), graded twice: by the bundle under test in a browser (the app's own cached review) and by the
//   server's copy (functions/review-core.gen.js) in Node. NEVER VISITS: a live engine search (none is run: both sides grade the same recorded
//   engine output, so no search decides a line here), a stored switch other than a fresh install's (the server grades as a fresh install
//   does), Firestore, FCM, a deploy, any game not his.
// THE ENGINE BRANCH: every launch passes ct_pool 3; no assertion depends on it, since every review here takes the cache path (asserted).
// gates/regress/424-server-grading-is-the-apps-grading.js - THE SERVER GRADES A MOVE AS THE APP DOES, ON THE SAME GAMES. TC-R557gp1..gp4.
//
// WHY [#557 batch 18 B1, RV10, jobs/long-reviews-run-on-the-server-as-a-paid-pro-feature-with-a-ready-notification-2026-11-22, close part 3:
// "the server review built, with grading that matches the app (a check on the same games)"; the #555 landing read found no named check].
// Gate 356's TC-R555sr3 reads the server's grader against ITSELF (both sides of that line are functions/review-core.gen.js); nothing put the
// server's copy beside the grades THE APP SHOWS. This gate does: the same stored games, the same recorded engine output, graded
//  - by the app: the bundle under test opens each game on its cache path (the recorded entry seeded into ct_evalcache, as gates 239 and 260
//    do) and its review is read through the harness seam (gates/lib.js readReview: window.__ctReview.analysis);
//  - by the server: functions/review-core.gen.js's revPairs and revGradePly (RV52; sfGradePly under them), called as functions/review-run.js calls them.
// WHAT IT READS:
//  gp1 functions/review-core.gen.js is byte for byte what functions/gen-review-core.js generates from chess.jsx at this head, and the md5 it
//      names is the md5 of the text it took - so the server's copy is generated from the app's source today, not a stale or hand-edited copy.
//  gp2 DENOMINATOR, each its own line: the games compared, that the app's review of every one was read with one grade per move, and that
//      every one took the cache path (so the app graded the recorded engine output and searched nothing).
//  gp3 THE PARITY: move by move, the app's grade name is the server's, over every move of every game (the count is printed), and every
//      grade is one of the app's grade names. The first differences are printed with game, move and both grades.
//  gp4 the same moves agree in what the grade is made of: the win-percent loss, the selected grade (sel) and the best move's name.
// KNOW ITS LIMIT: the server's ENGINE output being the app's is gate 356's TC-R555sr2 (three games searched in Node), not read here; this
// gate holds the grading step, on recorded output. The order of functions/review-run.js's steps is 356's. Nothing is deployed or switched on.
// THE SET: the first 12 of his 40 games by default (about 800 moves; a cached review takes about 25 s a game to open in the harness, so all
// forty is about 17 minutes and is run by hand: CT_G424_GAMES=40). CT_G424_GAMES=<n> takes the first n; the DENOMINATOR line prints n.
// CONTROL-RECORD: a572104d 2026-12-23 total=9 red=3 scope=env:CT_G424_GAMES=3 how=#557 batch 18 B1 RV10 (the app side the trial bundle 23eb0b0cf7d8 of a572104d's chess.jsx; the first three games, 200 moves): THE SERVER'S COPY'S GRADING LINE CHANGED - functions/review-core.gen.js CLS_BANDS2 [10,'Inaccuracy'] made [14,'Inaccuracy'] (pairs break the-server-copy-grades-on-another-band) - both TC-R557gp1 lines red (the copy is not what chess.jsx generates; its text's md5 00e0dc83476a is not the 34d43ab27af1 it names) and TC-R557gp3's move-by-move line red at 193 of 200 (seven of his Mistakes graded Inaccuracy by the server, 14...d5 of game 0 the first); the three DENOMINATOR lines, the grade-names line and gp4 green. The unbroken tree reads 9 pass, 0 fail on the same bundle and set
const L=require('../lib');const RV=require('../drive/review');
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const ROOT=path.join(__dirname,'..','..'),FN=path.join(ROOT,'functions'),FX=path.join(__dirname,'..','fixtures','kunal');
const GEN=require(path.join(FN,'gen-review-core.js'));
const PGN=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8');
const REC=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-evals.json'),'utf8'));
const GAMES=PGN.split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
const tag=(g,k)=>{const m=g.match(new RegExp('\\['+k+' "([^"]*)"\\]'));return m?m[1]:null;};
const NAMES=new Set(['Brilliant','Great','Best','Excellent','Good','Book','Inaccuracy','Mistake','Miss','Blunder','Forced']);
const r3=(v)=>typeof v==='number'?Math.round(v*1000)/1000:(v==null?null:v);
L.run(async()=>{
  // gp1: the server's copy is what chess.jsx generates at this head
  const src=fs.readFileSync(process.env.CT_SRC||path.join(ROOT,'chess.jsx'),'utf8');
  const genPath=path.join(FN,'review-core.gen.js');
  let have='';try{have=fs.readFileSync(genPath,'utf8');}catch(e){}
  const want=GEN.generate(src);
  const named=(have.split('\n')[0].match(/md5 (\w+)/)||[])[1],wantMd5=(want.split('\n')[0].match(/md5 (\w+)/)||[])[1];
  L.say(have.length>0&&have===want,'TC-R557gp1 functions/review-core.gen.js is byte for byte what gen-review-core.js generates from chess.jsx at this head (file names '+named+', chess.jsx gives '+wantMd5+'; '+have.length+' vs '+want.length+' bytes)');
  let C=null,cErr=null;try{C=require(genPath);}catch(e){cErr=String(e).slice(0,200);}
  // the md5 the file names is the md5 of the declarations it carries (the text between the generator's preamble and its exports line)
  const body=(()=>{const a=have.indexOf('const window = undefined, document = undefined;\n'),z=have.lastIndexOf('\nmodule.exports = {');if(a<0||z<0)return null;return have.slice(a+'const window = undefined, document = undefined;\n'.length,z);})();
  const bodyMd5=body==null?null:crypto.createHash('md5').update(body).digest('hex').slice(0,12);
  L.say(!!C&&bodyMd5!=null&&bodyMd5===named&&C.SOURCE_MD5===named,'TC-R557gp1 the md5 the server\'s copy names ('+named+') is the md5 of the grading text it carries ('+bodyMd5+') and what it exports as SOURCE_MD5 ('+(C&&C.SOURCE_MD5)+')',cErr);
  if(!C){L.say(false,'TC-R557gp3 the server\'s copy could not be loaded, so nothing was compared',cErr);return;}

  const NG=Math.max(1,Math.min(GAMES.length,+(process.env.CT_G424_GAMES||12)));
  L.note('the first '+NG+' of his '+GAMES.length+' games'+(process.env.CT_G424_GAMES?' (CT_G424_GAMES='+process.env.CT_G424_GAMES+')':' (the default set; CT_G424_GAMES=40 for all)'));
  const set=GAMES.slice(0,NG).map((g,gi)=>({gi,g,link:tag(g,'Link')})).map(x=>Object.assign(x,{fx:REC.games[x.link]})).filter(x=>x.fx);
  // the server's grades of the recorded engine output: revPairs, then revGradePly a move (RV52), called as functions/review-run.js's grade() calls them; the recorded output holds no second look
  const serverGrades=(x)=>{const st=C.pgnStart(x.g);const res=C.loadSANs(C.parsePGN(x.g),st.game);const e=x.fx.entry;const out=[];
    const X=C.revPairs(res,e,null);for(let i=0;i<res.plies.length;i++){let g=null,err=null;try{g=C.revGradePly(res,X,i,C.MISSED_BRIL,null);}catch(er){err=String(er).slice(0,120);}
      out.push({label:(g&&g.cls&&g.cls.label)||'',sel:(g&&g.sel)||null,loss:g?r3(g.loss):null,bestSan:(g&&g.bestSan)||'',san:res.plies[i].san,err});}
    return out;};
  // the app's grades: the bundle under test, each game opened on its cache path
  const b=await L.launch({geo:'kunal761',name:'g424',store:{ct_pool:'3'}});const got=[];const t0=Date.now();
  try{await b.open();
    for(const x of set){
      try{
        await b.page.evaluate(([k,e])=>{localStorage.setItem('ct_evalcache',JSON.stringify({[k]:Object.assign({},e,{at:Date.now()})}));},[x.fx.key,x.fx.entry]);
        await RV.importPgn(b,x.g,120000);
        const rv=await L.readReview(b.page);got.push(Object.assign({},x,{rv}));
      }catch(e){got.push(Object.assign({},x,{err:String(e).slice(0,200)}));if(/has been closed/.test(String(e)))break;}
    }
  }finally{try{await b.close();}catch(e){}}
  const secs=Math.round((Date.now()-t0)/1000);
  const ok=got.filter(x=>x.rv&&!x.rv.unreadable&&Array.isArray(x.rv.analysis)&&x.rv.analysis.length===x.rv.plies.length&&x.rv.plies.length===x.fx.plies);
  const cachePath=ok.filter(x=>x.rv.engine&&x.rv.engine.path==='cache');
  L.say(set.length>0&&set.length===NG,'TC-R557gp2 DENOMINATOR '+set.length+' of his '+NG+' games carry the app\'s recorded engine output (recorded on bundle '+(REC.recordedOn&&REC.recordedOn.bundleMd5)+')');
  L.say(ok.length===set.length&&ok.length>0,'TC-R557gp2 DENOMINATOR the app\'s review of every one was read, one grade per move ('+ok.length+' of '+set.length+' games, '+ok.reduce((s,x)=>s+x.rv.plies.length,0)+' moves, '+secs+' s)',got.filter(x=>!ok.includes(x)).slice(0,3).map(x=>({gi:x.gi,err:x.err||(x.rv===null?'readReview null':(x.rv&&x.rv.unreadable)||'lengths differ')})));
  L.say(cachePath.length===ok.length&&ok.length>0,'TC-R557gp2 DENOMINATOR every review took the cache path, so the app graded the recorded engine output and searched nothing ('+cachePath.length+' of '+ok.length+')',ok.filter(x=>!cachePath.includes(x)).slice(0,3).map(x=>({gi:x.gi,path:x.rv.engine&&x.rv.engine.path})));

  let moves=0,same=0,inNames=0,sameParts=0;const diffs=[],partDiffs=[],tally={};
  for(const x of ok){const S=serverGrades(x),A=x.rv.analysis;
    if(S.length!==A.length){diffs.push({gi:x.gi,why:'the server reads '+S.length+' moves, the app '+A.length});continue;}
    for(let i=0;i<A.length;i++){const a=A[i]||{},s=S[i];moves++;
      const al=(a.cls&&a.cls.label)||'';
      const no=Math.floor(i/2)+1+(i%2?'...':'.')+s.san;
      if(al===s.label&&al!==''){same++;tally[al]=(tally[al]||0)+1;}else diffs.push({gi:x.gi,move:no,app:al,server:s.label,err:s.err||undefined});
      if(NAMES.has(al)&&NAMES.has(s.label))inNames++;
      const ap={sel:a.sel||null,loss:r3(a.loss),bestSan:a.bestSan||''},sp={sel:s.sel,loss:s.loss,bestSan:s.bestSan};
      if(JSON.stringify(ap)===JSON.stringify(sp))sameParts++;else partDiffs.push({gi:x.gi,move:no,app:ap,server:sp});
    }}
  L.say(moves>0&&same===moves&&diffs.length===0,'TC-R557gp3 move by move, the server\'s grade is the app\'s grade: '+same+' of '+moves+' moves agree over '+ok.length+' games, '+diffs.length+' differ ('+Object.keys(tally).sort().map(k=>k+' '+tally[k]).join(', ')+')',diffs.slice(0,8));
  L.say(moves>0&&inNames===moves,'TC-R557gp3 every grade on both sides is one of the app\'s grade names ('+inNames+' of '+moves+')');
  L.say(moves>0&&sameParts===moves,'TC-R557gp4 the same moves agree in the win-percent loss, the selected grade and the best move\'s name ('+sameParts+' of '+moves+')',partDiffs.slice(0,6));
  const errs=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));
  if(errs.length)L.note('page errors: '+errs.slice(0,3).join(' | '));
});
