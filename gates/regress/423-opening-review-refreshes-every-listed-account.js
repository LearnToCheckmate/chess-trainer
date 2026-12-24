'use strict';
// GEOMETRY [batch 18 B1, RV48]: his phone (kunal761, 375x761, R19) and the narrowest named screen (se, 320x568). The rule is not a layout one;
// the two geometries are where the Review list and its download buttons are reached, and each runs the whole empty-box story.
// gates/regress/423-opening-review-refreshes-every-listed-account.js - OPENING REVIEW REFRESHES EVERY LISTED ACCOUNT, EACH TIME, SKIPPING ONLY
// ONE FETCHED IN THE LAST 5 MINUTES; THE DOWNLOAD BUTTON WITH AN EMPTY BOX REFRESHES THEM ALL. TC-RV48-a..g.
//
// WHY [batch 18 RV48; jobs/entering-review-refreshes-every-listed-account-each-time-2026-12-21; his chat about 4:28pm ET Mon 21 Dec 2026: "whenever
// we go onto that page, for all the IDs that are listed, all the games should be pulled in ... because my ID wasn't physically typed into that box
// ... I had to add it and then hit download"]. Until now (#549 item 103, kept by RV33) opening Review fetched the typed account once a launch and
// at most ONE other stored account a launch, only when its last fetch was over 24 hours old. Gate 61's A24/A35 pinned that rule and are re-keyed
// to this one in the same commit.
// THE NETWORK IS STUBBED: api.chess.com answers an archive index (2026/08, 2026/09) and Sep's games for each account, lichess.org one NDJSON
// answer; nothing leaves the container. A REFRESH IS COUNTED as one archive-index request for a Chess.com account (every walk starts there, and
// the walk asks for the index exactly once) and one games request for a Lichess account (Lichess is one request).
// THE CLOCK IS DRIVEN, NOT WAITED FOR: an init script adds localStorage 'g423_skew' ms to Date.now, so "6 minutes later" is one write.
// THE SEED: three listed accounts - cc:gatemine (his), cc:gatefollow (followed), li:gatelich (Lichess) - each holding 2 Aug games, no ct_acctfresh
// entry, and (empty-box story) no username in either box.
//  TC-RV48-a opening Review the first time refreshes all three, one walk each (index 1, 1, Lichess 1), and each account's new games are merged
//            into what it held (2 held + 3 new = 5 each in the store, the 2 held still there);
//  TC-RV48-b Home and Review again inside 5 minutes asks for nothing (0 requests), and a reload inside 5 minutes asks for nothing either;
//  TC-RV48-c the clock driven 6 minutes on, Home and Review again refreshes all three again, one walk each;
//  TC-RV48-d inside 5 minutes of that, the Add games row's download button with the box empty refreshes all three (no cool-down: he asked);
//  TC-RV48-e and so does the box's own Fetch with the box empty;
//  TC-RV48-f nothing is said on screen by a quiet refresh: no progress line, no error card (zero app errors with it);
//            (SP3, the same batch: the Add games row's own second line does say that the check is running, which moves nothing; that is gate 436's b
//            and q. This line is about what would push his list down: the progress line under the row, and an error)
//  TC-RV48-g (kunal761, box TYPED with gatemine): opening Review fetches all three; Home and Review inside 5 minutes asks nothing; 6 minutes on,
//            Home and Review in the same launch asks all three again, the typed account too ("whether or not one is typed").
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3'. What is counted is requests to the two sites; a grade the pooled path may be giving meanwhile stands in no line. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
// CONTROL-RECORD: a5449cfb 2026-12-23 total=23 red=14 scope=trial:df9d36083438 how=THE TREE BEFORE (c33dda82's chess.jsx: one stale account a launch, the empty box's download asks for a name): a, c, d, e red at kunal761 and se (the first opening asks gatemine alone, 6 minutes on asks none, both buttons ask none), b's reload line red (the 24h rule refreshes gatefollow on the reload), g's first and third lines red; b's same-launch line, f and the zero-error lines green. The fixed tree reads 23 pass, 0 fail on trial c5f460ada479
const L=require('../lib');
const MOVES='1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0';
const CC=['gatemine','gatefollow'], LI='gatelich', IDS=['cc:gatemine','cc:gatefollow','li:gatelich'];
const pgnOf=(site,w,bk,y,m,d)=>'[Event "Live Chess"]\n[Site "'+site+'"]\n[Date "'+y+'.'+String(m).padStart(2,'0')+'.'+String(d).padStart(2,'0')+'"]\n[White "'+w+'"]\n[Black "'+bk+'"]\n[Result "1-0"]\n[TimeControl "180"]\n\n'+MOVES+'\n';
const held=(src,who)=>[10,12].map(d=>({src,acct:who,pgn:pgnOf(src==='cc'?'Chess.com':'https://lichess.org/held'+who+d,who,who+'_held'+d,2026,8,d),white:who,black:who+'_held'+d,wr:'win',tc:'blitz',date:Date.UTC(2026,7,d,12,0,0)}));
const seedStore=(extra)=>Object.assign({ct_grades2:'0',ct_pool:'3',ct_acctask_swept:'1',ct_acctasked:{'cc:gatemine':1,'cc:gatefollow':1,'li:gatelich':1},ct_accts:IDS,
  ct_acctgames:{'cc:gatemine':held('cc','gatemine'),'cc:gatefollow':held('cc','gatefollow'),'li:gatelich':held('li',LI)}},extra||{});
async function stub(b,hits){
  await b.ctx.addInitScript(()=>{try{const n=Date.now.bind(Date);Date.now=()=>n()+(+localStorage.getItem('g423_skew')||0);}catch(e){}});
  await b.ctx.route(/api\.chess\.com/,(route)=>{const u=route.request().url();const who=(u.match(/player\/([^/]+)\//)||[])[1]||'';
    if(/\/games\/archives$/.test(u)){hits.push('cc:'+who);return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({archives:['2026/08','2026/09'].map(m=>'https://api.chess.com/pub/player/'+who+'/games/'+m)})});}
    const m=u.match(/games\/(\d{4})\/(\d{2})$/);if(!m)return route.fulfill({status:404,contentType:'application/json',body:'{}'});
    const games=[];if(+m[2]===9)for(let i=0;i<3;i++){const day=3+i,opp=who+'_sep'+i,end=Math.floor(Date.UTC(2026,8,day,12,0,0)/1000);
      games.push({url:'https://www.chess.com/game/live/'+(9e8+CC.indexOf(who)*10+i),pgn:pgnOf('Chess.com',who,opp,2026,9,day).replace('[TimeControl','[Link "https://www.chess.com/game/live/'+(9e8+CC.indexOf(who)*10+i)+'"]\n[TimeControl'),white:{username:who,result:'win'},black:{username:opp,result:'checkmated'},time_class:'blitz',rules:'chess',end_time:end});}
    return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({games})});});
  await b.ctx.route(/lichess\.org\/api\/games\/user\//,(route)=>{const who=decodeURIComponent((route.request().url().match(/user\/([^/?]+)/)||[])[1]||'').toLowerCase();hits.push('li:'+who);
    const lines=[];for(let i=0;i<3;i++){const t=Date.UTC(2026,8,3+i,12,0,0);lines.push(JSON.stringify({id:'g423li'+i,pgn:pgnOf('https://lichess.org/g423li'+i,who,'liopp'+i,2026,9,3+i),players:{white:{user:{name:who}},black:{user:{name:'liopp'+i}}},winner:'white',speed:'blitz',createdAt:t,lastMoveAt:t}));}
    return route.fulfill({status:200,contentType:'application/x-ndjson',body:lines.join('\n')+'\n'});});
}
const count=(hs)=>{const c={};IDS.forEach(id=>{c[id]=hs.filter(h=>h===id).length;});return c;};
const each1=(c)=>IDS.every(id=>c[id]===1);
const none=(c)=>IDS.every(id=>c[id]===0);
// the round is quiet and paints no busy state, so wait on the REQUESTS: until every account has been asked `want` times (or 20 s), then 2.5 s more so a
// second, unwanted walk would be counted too
async function round(b,hits,from,want){for(let w=0;w<80;w++){const c=count(hits.slice(from));if(IDS.every(id=>c[id]>=want))break;await b.settle(250);}await b.settle(2500);return count(hits.slice(from));}
const skew=(b,ms)=>b.page.evaluate((ms)=>localStorage.setItem('g423_skew',String(ms)),ms);
const screenSays=(b)=>b.page.evaluate(()=>{const t=document.body.innerText||'';return {progress:!!document.querySelector('[data-ct="cc-progress"]'),err:(t.match(/Couldn.t reach (Chess\.com|Lichess)|has no account called|answered, but/)||[''])[0]};});
async function againReview(b){await b.home();await b.settle(500);await b.tile('Review');await b.settle(1500);}
L.run(async()=>{
  for(const geo of ['kunal761','se']){
    const hits=[];const b=await L.launch(L.geoOpts({geo,name:'rv48-empty',store:seedStore()}));await stub(b,hits);await b.open();
    const tag=geo+': TC-RV48';
    let h=hits.length;await b.tile('Review');await b.settle(1500);
    const c1=await round(b,hits,h,1);const AG=await L.acctGames(b.page);const M=AG.map||{};
    const nOf=(id)=>(M[id]||[]).length,heldKept=(id)=>(M[id]||[]).filter(g=>/_held\d+$/.test(g.black||'')).length;
    L.say(each1(c1),tag+'-a opening Review with the box empty refreshes all three listed accounts, one walk each '+JSON.stringify(c1),{c1});
    L.say(IDS.every(id=>nOf(id)===5&&heldKept(id)===2),tag+'-a and each account\'s 3 new games merged into the 2 it held (5 each, the 2 held kept) '+JSON.stringify(IDS.map(id=>nOf(id)+'/'+heldKept(id))),{n:IDS.map(nOf)});
    const s1=await screenSays(b);
    L.say(!s1.progress&&!s1.err,tag+'-f the quiet refresh says nothing on screen: no progress line, no error ('+JSON.stringify(s1)+')',s1);
    h=hits.length;await againReview(b);const c2=await round(b,hits,h,99);
    L.say(none(c2),tag+'-b Home and Review again inside 5 minutes asks for nothing '+JSON.stringify(c2),{c2});
    h=hits.length;await b.page.reload();await b.settle(2500);await b.tile('Review');await b.settle(1500);const c2r=await round(b,hits,h,99);
    L.say(none(c2r),tag+'-b and after a reload inside 5 minutes nothing is asked either '+JSON.stringify(c2r),{c2r});
    await skew(b,6*60*1000);
    h=hits.length;await againReview(b);const c3=await round(b,hits,h,1);
    L.say(each1(c3),tag+'-c 6 minutes on (clock driven), Home and Review again refreshes all three again, one walk each '+JSON.stringify(c3),{c3});
    h=hits.length;const rowBtn=b.page.locator('[data-ct="add-games-fetch"]').first();let tapped=false;
    if(await rowBtn.count()){await rowBtn.scrollIntoViewIfNeeded().catch(()=>{});await rowBtn.click().catch(()=>{});tapped=true;}
    const c4=await round(b,hits,h,1);
    L.say(tapped&&each1(c4),tag+'-d inside 5 minutes of that, the Add games row\'s download button with the box empty refreshes all three '+JSON.stringify(c4),{tapped,c4});
    await b.settle(1500);h=hits.length;const inBtn=b.page.locator('[data-ct="import-fetch"]').first();let tapped2=false;
    if(!(await inBtn.count())||!(await inBtn.isVisible()))await b.tapCt('add-games-toggle',500);   // RV70: the row's own button no longer opens the panel, so he opens it here
    if(await inBtn.count()&&await inBtn.isVisible()){const v=await b.page.evaluate(()=>{const i=[...document.querySelectorAll('input')].find(x=>/username/i.test(x.placeholder||''));return i?i.value:null;});
      if(v==='')  {await inBtn.scrollIntoViewIfNeeded().catch(()=>{});await inBtn.click().catch(()=>{});tapped2=true;}}
    const c5=await round(b,hits,h,1);
    L.say(tapped2&&each1(c5),tag+'-e and the box\'s own Fetch with the box empty refreshes all three '+JSON.stringify(c5),{tapped2,c5});
    const s2=await screenSays(b);
    L.say(!s2.err&&b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,tag+'-f no error card after the refreshes and zero app errors',{s2,errs:b.errs.slice(0,3)});
    await b.close();
  }
  {
    const geo='kunal761',hits=[];const b=await L.launch(L.geoOpts({geo,name:'rv48-typed',store:seedStore({ct_ccuser:'gatemine'})}));await stub(b,hits);await b.open();
    const tag=geo+': TC-RV48-g (box typed gatemine)';
    let h=hits.length;await b.tile('Review');await b.settle(1500);const c1=await round(b,hits,h,1);
    L.say(each1(c1),tag+' opening Review fetches all three listed accounts, the typed one once '+JSON.stringify(c1),{c1});
    h=hits.length;await againReview(b);const c2=await round(b,hits,h,99);
    L.say(none(c2),tag+' Home and Review again inside 5 minutes asks for nothing '+JSON.stringify(c2),{c2});
    await skew(b,6*60*1000);h=hits.length;await againReview(b);const c3=await round(b,hits,h,1);
    L.say(each1(c3),tag+' 6 minutes on, Home and Review in the same launch refreshes all three again, the typed account too '+JSON.stringify(c3),{c3});
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,tag+' zero app errors',b.errs.slice(0,3));
    await b.close();
  }
});
