'use strict';
// BR8 inapp.js - IS THE NODE LIST THE ONE THE REAL APP MAKES? Opens every one of the 42 games in the built app in Chromium at his phone's size, each from
// its stored Quick review (seed8.js), and reads three things: the review's own graded rows (window.__ctReview), the '(!!)' marks painted on the move
// strip, and the drill's store (ct_mybrilliancies) after all of them. Compared with out/missed-42.json, ply by ply.
// usage: CT_APP=<bundle> BR11_DATA=<folder> node inapp.js <out.jsonl> [first] [count]       (one line per game, appended as it goes; rerun resumes)
const fs=require('fs'),path=require('path');const B=require('./lib8.js'),S8=require('./seed8.js');const L=require(path.join(B.W,'gates/lib.js'));const D=require(path.join(B.W,'gates/drive/review.js'));
const OUTF=process.argv[2],first=+(process.argv[3]||0),count=+(process.argv[4]||99),STORE=process.env.BR8_STORE==='1';   // BR8_STORE=1: only the drill's store, for the games with a missed Brilliant (the strip is not read)if(!OUTF){console.log('usage: node inapp.js <out.jsonl> [first] [count]');process.exit(2);}
const E=B.engine(null);const HAS=new Set(JSON.parse(fs.readFileSync(path.join(B.OUT,'missed-42.json'),'utf8')).his.map(x=>x.gid));const all=B.games42(E).games.filter(g=>!STORE||HAS.has(g.gid)),games=all.slice(first,first+count);
const done=new Set();if(!STORE)try{for(const l of fs.readFileSync(OUTF,'utf8').split('\n'))if(l.trim()){const o=JSON.parse(l);if(o.gid)done.add(o.gid);}}catch(e){}
(async()=>{const b=await L.launch({geo:'kunal761',name:'br8-inapp',store:S8.store(games)});await b.open();await b.tile('Review');await b.settle(1500);
  const strip=()=>b.page.evaluate(()=>[...document.querySelectorAll('span')].filter(x=>x.children.length===0&&(x.textContent||'').trim()==='(!!)'&&x.getBoundingClientRect().width>0).map(x=>(x.parentElement.innerText||'').replace(/\s+/g,' ').trim()));
  for(let k=0;k<games.length;k++){const g=games[k];if(done.has(g.gid)){console.log('skip '+g.gid);continue;}
    await D.toList(b);await b.settle(300);const row=b.page.locator('[data-ct="game-row"]').nth(k);await b.page.evaluate(()=>{window.__ctReview=null;});await row.click({timeout:8000});
    await b.page.waitForFunction(()=>!!(window.__ctReview&&window.__ctReview.analysis&&window.__ctReview.analysis.length),null,{timeout:120000});await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:60000}).catch(()=>{});
    const r=await L.readReview(b.page);const eng=await b.page.evaluate(()=>{const e=window.__ctReview&&window.__ctReview.engine;return e?{path:e.path,cached:e.cached,level:e.level}:null;});
    let st=null;if(!STORE){await b.tapText(/^Start review/,{wait:700}).catch(()=>{});await b.settle(500);st=await strip();}
    const uc=r.summary&&r.summary.userColor,bk=(r.summary&&r.summary.book)||0;
    const mb=[];r.analysis.forEach((a,i)=>{if(a.mbril)mb.push({i,turn:r.positions[i].turn,san:a.mbril.san,loss:a.loss,label:a.cls.label});});
    const o={gid:g.gid,plies:r.plies.length,uc,book:bk,engine:eng,mbril:mb,strip:st,errs:b.errs.length,bundle:b.bundleMd5||null};fs.appendFileSync(OUTF,JSON.stringify(o)+'\n');console.log(g.gid+' '+g.opp+': '+mb.length+' mbril ('+mb.filter(x=>x.turn===uc).length+' his), strip '+JSON.stringify(st)+', book '+bk+', engine '+JSON.stringify(eng)+(b.errs.length?' ERRS '+JSON.stringify(b.errs.slice(0,2)):''));}
  await D.toList(b);await b.settle(1200);
  const cards=await b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_mybrilliancies')||'[]');}catch(e){return null;}});
  fs.appendFileSync(OUTF,JSON.stringify({store:cards,first,count:games.length})+'\n');console.log('drill store: '+(cards?cards.length:'unreadable')+' cards, '+(cards||[]).filter(c=>c.missed).length+' missed, '+(cards||[]).filter(c=>c.run>1).length+' runs');
  await b.close();console.log('INAPP-DONE');process.exit(0);})().catch(e=>{console.log('INAPP-FAILED '+(e&&e.stack||e));process.exit(1);});
