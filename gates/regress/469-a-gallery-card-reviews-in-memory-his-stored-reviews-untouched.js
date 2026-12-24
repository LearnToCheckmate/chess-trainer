'use strict';
// GEOMETRY: his phone upright (kunal761, 375x761 with ct_safe 51,31, R19). One size: the lines are about what is stored and which screen comes up, not about place.
// INPUT SPACE: VISITS the Preview gallery's wait card (WAI), pressed as its own one-card recording (ct_walkfrom and ct_walkn), on two stores: A, his phone as it can be - a finished
//   review of the card's game stored under the app's own key, and the storage filled to its limit with other reviews, as a phone that keeps every review it runs ends up; and B, the
//   same review with room left. Then the same game opened by hand from the PGN box. NEVER VISITS: Safari's own storage limit (Chromium's is met here by filling the store until it
//   refuses), a signed-in phone, a deeper review than Quick.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3' (carried into the example copy), so the card's review runs on the pooled Stockfish path; the single-worker and built-in fallbacks are not exercised.
// gates/regress/469-a-gallery-card-reviews-in-memory-his-stored-reviews-untouched.js - A GALLERY CARD THAT REVIEWS A GAME SHOWS THE WAIT ON A PHONE THAT ALREADY REVIEWED IT, AND LEAVES
// WHAT IS STORED THERE AS IT WAS, BYTE FOR BYTE. TC-R557qa36a..e. Batch 18 QA36 (jobs/gallery-analysis-wait-steps-skip-on-his-phone-2026-12-15): on his #555 and #556 recordings the
// step that shows the waiting line went straight to the summary, because the game was already reviewed on his phone. #556 moved that review aside for the step by writing a copy of it
// first; on a full store the copy is refused, nothing moves, and the review opens at once - which is block A on the tree before.
// RE-KEYED with QA47: every gallery recording runs on an example copy of the store, in memory, so the card's review neither reads nor writes his. What is read here as his store is read
// through the browser's own functions, taken before the app loads. The card's game is one of his own (103 plies); the stored review of it is made here (its key is the app's, its numbers
// are not an engine's) and is shown to be the one the app serves.
//  TC-R557qa36a A, PRECONDITIONS: the stored review is the one the app serves (opened by hand from the PGN box the game comes up from the cache, no wait), and the store is full (a
//               further write of 2000 characters is refused). A and B: the card's game, in the app under test, is the game stored.
//  TC-R557qa36b A and B: while the wait step's caption is up, the waiting line is on screen, it is what the step opens with, and its count goes up: the engine is reading the game.
//  TC-R557qa36c A and B: every key in his localStorage reads the same at every look while the card is out and after the app has started again: no key added, removed or changed.
//  TC-R557qa36d B: he leaves the card half way (the app is opened afresh while the card's review runs, after several moves are done): the same, and nothing is left aside.
//  TC-R557qa36e A: after the card the game still opens from his stored review at once.
// CT_G469_ONLY=A,B narrows a run.
// SELECTOR-OPENED: ana-progress reading=presence B7 batch 18: the waiting line's own hook, older than this gate (gate 230 reads it); the control is the tree before, where it never shows on a full store
const L=require('../lib');const R=require('../drive/review');const fs=require('fs');const path=require('path');
const ONLY=(process.env.CT_G469_ONLY||'').split(',').filter(Boolean);const SRC=fs.readFileSync(process.env.CT_APP||path.join(__dirname,'..','..','app.js'),'utf8');
const E=require('../engine-extract');
const CARD='WAI',WAIT='WAI-1',N=103,GAMEMOVES='1. e4 e5 2. Bc4 f5 3. exf5 Nc6 4. d3 Nf6 5. Nf3 Bc5 6. O-O d5 7. Bb3 Bxf5 8. Bg5 Qe7 9. Bxf6 gxf6 10. Nc3 d4 11. Nd5 Qd6 12. Nh4 Bg6 13. Qg4 f5 14. Qg5 Rf8 15. Nxg6 hxg6 16. f4 Ne7 17. Nxe7 Qxe7 18. Qxg6+ Kd7 19. fxe5 Rae8 20. Rxf5 Kc8 21. Rxf8 Rxf8 22. Qg4+ Kb8 23. e6 Qf6 24. Qe2 c6 25. e7 Bxe7 26. c3 dxc3 27. bxc3 Qxc3 28. Rf1 Bc5+ 29. Kh1 Rd8 30. h3 a6 31. Rf3 Qc1+ 32. Rf1 Qc3 33. h4 Rxd3 34. Qe8+ Ka7 35. Rf3 Rxf3 36. gxf3 Qxf3+ 37. Kh2 Bd6+ 38. Kg1 Qg3+ 39. Kf1 Qh3+ 40. Ke2 Qh2+ 41. Kd3 Qh3+ 42. Ke2 Qg4+ 43. Kd3 Qxh4 44. Qe3+ Ka8 45. Qe8+ Bb8 46. Kc3 Qh3+ 47. Kb2 Qh2+ 48. Ka3 Qd6+ 49. Kb2 Qd2+ 50. Ka3 Qa5+ 51. Kb2 Qd2+ 52. Ka3 1-0';
// a finished Quick review of that game under the app's own key (evalCacheKeyOf's reading of the moves), as his phone holds one: every number says the game is level and every best move is the one played
const STORED=(()=>{const R=E.loadSANs(E.parsePGN(GAMEMOVES)),P=R.plies;let h=5381;const t=P.map(p=>p.san).join(' ')+'|sf18c';for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))>>>0;
  const sq=(r,c)=>'abcdefgh'[c]+(8-r),u=P.map(p=>sq(p.move.fr,p.move.fc)+sq(p.move.tr,p.move.tc)+(p.move.promo?String(p.move.promo).toLowerCase():''));const nil=(n)=>new Array(n).fill(null);
  return {n:P.length,key:'g'+h.toString(36)+'-'+P.length,en:{evW:new Array(P.length+1).fill(20),ev2W:nil(P.length+1),bU:u,aU:nil(P.length),pvU:nil(P.length+1),thU:{},det:1,at:1766400000000}};})();
const NATIVE=()=>{const P=Storage.prototype;if(!window.__nat)window.__nat={get:P.getItem,set:P.setItem,key:P.key,len:Object.getOwnPropertyDescriptor(P,'length').get};};
const openGallery=async(b)=>{await b.home();const gb=b.page.locator('button[title="Preview gallery (dev)"]');await gb.waitFor({state:'visible',timeout:8000});await gb.click();await b.settle(400);};
// the game opened by hand: the list of games, the PGN box, Analyze. Says whether a waiting line was seen and how the review was made
const byHand=async(b)=>{await R.toList(b);await R.openAdd(b);
  await b.page.evaluate(()=>{window.__g469w=0;window.__ctReview=null;clearInterval(window.__g469i);window.__g469i=setInterval(()=>{if(document.querySelector('[data-ct="ana-progress"]'))window.__g469w++;},30);});
  await b.page.locator('[data-ct="paste-box"]').fill('[White "Rook_Lift"] [Black "example_player"] [Result "1-0"] '+GAMEMOVES);await b.settle(200);await b.tapCt('paste-analyze');
  await b.page.waitForFunction(()=>!!(window.__ctReview&&window.__ctReview.engine),null,{timeout:90000}).catch(()=>{});
  const r=await b.page.evaluate(()=>{clearInterval(window.__g469i);const V=window.__ctReview;return {wait:window.__g469w,path:V&&V.engine?V.engine.path:null,cached:!!(V&&V.engine&&V.engine.cached),plies:V&&V.plies?V.plies.length:0};});return r;};
// everything stored, key by key; DIFF names what moved between two readings
const SNAP=()=>{const n=window.__nat,o={},m=n.len.call(localStorage);for(let i=0;i<m;i++){const k=n.key.call(localStorage,i);o[k]=n.get.call(localStorage,k);}return o;};
const DIFF=(was)=>{const n=window.__nat,now={},m=n.len.call(localStorage);for(let i=0;i<m;i++){const k=n.key.call(localStorage,i);now[k]=n.get.call(localStorage,k);}const out=[];
  for(const k of new Set([...Object.keys(was),...Object.keys(now)])){if(was[k]!==now[k])out.push(k+(was[k]===undefined?' added':now[k]===undefined?' removed':' changed')+' ('+String(was[k]||'').length+' to '+String(now[k]||'').length+' characters)');}
  return {n:Object.keys(was).length,out};};
const LOOK=()=>{const v=(s)=>{const e=document.querySelector(s);if(!e)return false;const q=e.getBoundingClientRect();return q.width>1&&q.height>1;};const c=document.querySelector('[data-ct="rec-cap"]');const t=c?(c.innerText||'').replace(/\s+/g,' '):'';
  const m=/·\s([A-Z][A-Z0-9]{2}(?:-\d+)?|START|SOUND|END)\s·/.exec(' '+t+' ');const p=document.querySelector('[data-ct="ana-progress"]');
  return {copy:Storage.prototype.getItem!==window.__nat.get,way:/ Next: /.test(t),at:p?+((/move (\d+) of/.exec((p.innerText||'').replace(/\s+/g,' '))||[])[1]||0):0,cap:m?m[1]:null,done:/RECORDING COMPLETE/.test(t),wait:v('[data-ct="ana-progress"]'),line:p?(p.innerText||'').replace(/\s+/g,' ').slice(0,60):'',sum:v('[data-ct="rev-summary"]')};};
L.run(async()=>{
  for(const block of ['A','B']){if(ONLY.length&&!ONLY.includes(block))continue;const T=block+(block==='A'?' (his review stored, the storage full): ':' (his review stored, room left): ');
    const b=await L.launch({geo:'kunal761',name:'g469-'+block,store:{ct_pool:'3',ct_galx:'3',ct_evalcache:{[STORED.key]:STORED.en},ct_anapart:{},ct_walkfrom:'0',ct_walkn:'1'}});await b.ctx.addInitScript(NATIVE);await b.open();
    // the card's place in the queue is read, never written here, so a card added before it does not send this gate to another one
    await openGallery(b);const at=await b.page.evaluate((id)=>{const G=(window.__ctGallery||[]).filter(x=>x.g==='up').map(x=>x.id);const i=G.indexOf(id);if(i>=0)localStorage.setItem('ct_walkfrom',String(i));return i;},CARD);
    await (await b.galleryClose()).click();await b.settle(300);
    if(!L.say(at>=0,T+'TC-R557qa36a PRECONDITION card '+CARD+' is in the upright recording (place '+at+')',at)){await b.close();continue;}
    const same=SRC.includes(GAMEMOVES);L.say(STORED.n===N&&same,T+'TC-R557qa36a PRECONDITION the game stored ('+STORED.n+' plies) is the game the card reviews (its moves stand in the app under test: '+(same?'yes':'NO')+')',{key:STORED.key});
    if(block==='A'){const h=await byHand(b);
      L.say(h.cached&&h.path==='cache'&&h.plies===N&&h.wait===0,T+'TC-R557qa36a PRECONDITION opened by hand, the game comes up from the stored review with no wait (path '+h.path+', '+h.plies+' plies, waiting line seen '+h.wait+' times)',h);
      await b.home();
      const f=await b.page.evaluate(()=>{const put=(k,v)=>window.__nat.set.call(localStorage,k,v);   // the browser's own write, kept before the app wraps it: since RV71 any write of the app's makes room on a full phone by letting the oldest reviews go, so a store filled through it ends with no review at all
        const all=JSON.parse(localStorage.getItem('ct_evalcache'));const one=Object.values(all)[0];
        const pad=(n)=>{const o=Object.assign({},all);for(let i=0;i<n;i++)o['gother'+i+'-103']=Object.assign({},one,{at:1});return JSON.stringify(o);};
        let lo=0,hi=2400;while(lo<hi){const mid=(lo+hi+1)>>1;let ok=true;try{put('ct_evalcache',pad(mid));}catch(e){ok=false;}if(ok)lo=mid;else hi=mid-1;}
        put('ct_evalcache',pad(lo));let buf='';for(let st=4096;st>=16;){let ok=true;try{put('ct_g469fill',buf+'x'.repeat(st));}catch(e){ok=false;}if(ok)buf+='x'.repeat(st);else st>>=1;}
        put('ct_g469fill',buf.slice(1500));let refused=false;try{put('ct_g469try','y'.repeat(2000));localStorage.removeItem('ct_g469try');}catch(e){refused=true;}
        return {reviews:Object.keys(JSON.parse(localStorage.getItem('ct_evalcache'))).length,refused};});
      L.say(f.refused&&f.reviews>100,T+'TC-R557qa36a PRECONDITION the store is full: it holds '+f.reviews+' reviews and refuses 2000 characters more',f);}
    // the card, pressed as a one-card recording
    const press=async()=>{await openGallery(b);const s=await b.page.evaluate(SNAP);await b.page.evaluate(()=>{window.__ctReview=null;});await b.page.locator('[data-ct="gal-rec-up"]').click();return s;};
    const s0=await press();const t0=Date.now();const looks=[];const moved=new Map();let done=false,back=false,copied=0,keys=0,nd=0;
    while(Date.now()-t0<130000){const r=await b.page.evaluate(LOOK).catch(()=>null);if(!r){await b.settle(200);continue;}
      looks.push(r);if(r.copy)copied++;const d=await b.page.evaluate(DIFF,s0).catch(()=>null);if(d){keys=d.n;nd++;for(const x of d.out)if(!moved.has(x.split(' (')[0]))moved.set(x.split(' (')[0],x+' at '+(r.cap||'no caption'));}
      if(r.done)done=true;if(done&&copied&&!r.copy){back=true;break;}await b.settle(r.cap===WAIT?120:250);}
    const W=looks.filter(r=>r.cap===WAIT&&!r.way);const saw=W.filter(r=>r.wait);const at1=saw.map(r=>r.at).filter(n=>n>0);
    L.say(W.length>=3&&saw.length===W.length&&!W[0].sum,T+'TC-R557qa36b '+WAIT+' opens on the waiting line and shows it ('+saw.length+' of its '+W.length+' looks; "'+((saw[0]||{}).line||'')+'")',{first:W[0]||null});
    L.say(at1.length>=3&&Math.max(...at1)>Math.min(...at1)&&new RegExp('of '+Math.ceil(N/2)+'\\b').test((saw[0]||{}).line||''),T+'TC-R557qa36b its count goes up, so the engine is reading the game and no stored review is served (move '+(at1.length?Math.min(...at1)+' to '+Math.max(...at1):'none')+' of '+Math.ceil(N/2)+')',at1);
    L.say(done&&back&&copied>=5,T+'TC-R557qa36c the card ran on the example copy, ended on RECORDING COMPLETE and the app started again on his own store ('+Math.round((Date.now()-t0)/1000)+' s)',{done,back,copied});
    await b.settle(1200);const dEnd=await b.page.evaluate(DIFF,s0);
    L.say(keys>=5&&nd>=10&&moved.size===0&&dEnd.out.length===0,T+'TC-R557qa36c everything stored reads the same at all '+nd+' looks and after the app has started again ('+keys+' keys; moved: '+([...moved.values()].concat(dEnd.out.map(x=>x+' at the end')).slice(0,4).join('; ')||'none')+')',[...moved.values()].slice(0,6));
    if(block==='B'){
      // he leaves half way: the app is opened afresh while the card's review runs
      await b.open();await b.settle(500);
      const s1=await press();const got=await b.page.waitForFunction(()=>{const p=document.querySelector('[data-ct="ana-progress"]');const m=p&&/move (\d+) of/.exec((p.innerText||'').replace(/\s+/g,' '));return m&&+m[1]>=5?+m[1]:false;},null,{timeout:90000}).then(h=>h.jsonValue()).catch(()=>0);
      await b.open();await b.settle(800);const d1=await b.page.evaluate(DIFF,s1);const aside=await b.page.evaluate(()=>localStorage.getItem('ct_galaside'));
      L.say(got>=5,T+'TC-R557qa36d PRECONDITION the app was opened afresh while the card\'s review was at move '+got,got);
      L.say(d1.out.length===0&&aside===null,T+'TC-R557qa36d left half way, everything stored reads the same and nothing is left aside ('+d1.n+' keys; moved: '+(d1.out.slice(0,4).join('; ')||'none')+')',d1.out);
    }else{
      await b.open();await b.settle(500);const h=await byHand(b);
      L.say(h.cached&&h.path==='cache'&&h.wait===0,T+'TC-R557qa36e after the card his game still opens from his stored review at once (path '+h.path+')',h);}
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'TC-R557qa36 zero app errors',b.errs.slice(0,3));await b.close();
  }
},'469-a-gallery-card-reviews-in-memory-his-stored-reviews-untouched');
// CONTROL-RECORD: b0be935d 2026-12-23 total=9 red=1 scope=env:CT_G469_ONLY=B,trial:cf316ba53c5b how=QA36 (batch 18, B7), THE TREE BEFORE (chess.jsx as it was before QA36, his stored review with room left in the store): red on 'everything stored reads the same' - ct_evalcache 4386 to 2 characters, ct_galaside added, ct_anapart changed while the card was out; the same block on the change (trial 2ec65fb92f05) read 9/0. Run in the browser 17:43Z on the gate's text at b0be935d, before its rebase
