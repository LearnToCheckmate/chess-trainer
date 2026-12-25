'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: his phone (kunal761) upright plus three sideways phones (667x375, 761x375, 844x390): it asserts Home fits one screen sideways. Batch 18 WB6 adds
// his phone held sideways with its real edges (812x375, 47 at each side and 21 at the bottom), where the corner buttons stand 47 further in.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch in this file passes ct_pool, so the app runs its POOLED Stockfish path; the
// single-worker and built-in fallbacks are NOT exercised here. Its assertions do NOT depend on that branch: Home starts no engine work.
// gates/regress/329-home-sideways-one-screen.js - SIDEWAYS, HOME IS ONE SCREEN: THE TODAY AND FIRST-LESSON CARDS SIDE BY SIDE, THE FOUR TILES IN
// ONE ROW ALONG THE BOTTOM, NOTHING TO SCROLL, NO ZOOM, TILES AT LEAST 44PT, TEXT AT LEAST 12PX; UPRIGHT HOME UNCHANGED. TC-R555hs-a..g.
//
// WHY [#555 B2; jobs/play-setup-and-home-scroll-in-landscape-aud-r22-2026-12-01, the Home half; his pick A on question 132 (docs/run-answers
// build__1796085192000-q29-answer-layout, 1:38pm EST Wed 2 Dec 2026): "build his sideways Home layout as drawn: the four tiles in one row along
// the bottom, the streak and first-lesson cards side by side above, everything on one screen with nothing to scroll at 761x375, 667x375 and
// 844x390, tiles at least 44 points, text at least 12px. Sideways only; upright Home does not change." Measured before (#554, AUD-R22):
// home-scroller 590 in 375 at 761x375, the column zoomed to 0.75 with text at 9px.
// WHAT IT ASSERTS, at w761h375, w667h375 and w844h390, for a new player (both cards) and a returning one (Today card, no first-lesson card):
//  a  DENOMINATOR Home is up and its four tiles are found BY THEIR CAPTIONS (Discover, Puzzles, Review, Play - not by a hook this build adds)
//     and the Today card by its words (its own L.say);
//  b  the four tiles sit in ONE row, left to right Discover, Puzzles, Review, Play (tops within 2px), each tap box at least 44x44, and the row
//     is below the cards;
//  c  new player: the Today card and the first-lesson card ('New here? Start here') are SIDE BY SIDE - their vertical spans overlap and the
//     first-lesson card is to the right - both above the tiles, and neither under the fixed account and menu buttons;
//  d  the Home scroller does not overflow (scrollHeight within 1px of clientHeight) and nothing on Home runs past the screen's right edge;
//  e  no zoom on the column, and every painted text on Home is at least 12px (font size times every zoom above it);
//  f  UPRIGHT (kunal761) Home is unchanged: the tiles are two rows of two, the cards one above the other (the denominator that (b) and (c) are
//     about sideways only);
//  g  zero app errors;
//  h  [batch 18 WB6, the lead's note of 23 Dec 2026] with a game in progress that has a clock: its row and the clock in it stand clear of the account button by 4 points or more, and on his phone
//     with its real edges everything on Home stands between the two side strips. It was measured from the screen's edge while the buttons were measured from the strip's: the row ran 41 under the button.
// HOW TO BREAK IT (the controls): the tree before (one centred column, zoomed); hSide never true; the tiles kept two by two sideways.
// CONTROL-RECORD: d7640170 2026-12-08 total=37 red=21 scope=trial:9ab195ad1603 how=(run at 065f3221) #555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/play-setup-and-home-scroll-in-landscape-aud-r22-2026-12-01--555-home.json, run at base 065f3221; the real tree bundle 227960aca03b passed every checked line): break never-sideways, the sideways layout never turns on, so Home is the one centred column again, zoomed to 0.75 or 0.85 with 9px text, and scrolls 590 or 682 in 375 - red: TC-R555hs-b, TC-R555hs-c, TC-R555hs-d, TC-R555hs-e [cited at 5ec611a9, the commit that numbered the gate 99x; run at the sha first written here, under the 9xx name; the L.say lines are unchanged by the rename]
// CONTROL-RECORD: d7640170 2026-12-08 total=37 red=12 scope=trial:3c2acf299b09 how=(run at 065f3221) #555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/play-setup-and-home-scroll-in-landscape-aud-r22-2026-12-01--555-home.json, run at base 065f3221; the real tree bundle 227960aca03b passed every checked line): break tiles-two-by-two-sideways, sideways the tiles stay two rows of two, so they are not one row and Home runs past the bottom - red: TC-R555hs-b, TC-R555hs-d [cited at 5ec611a9, the commit that numbered the gate 99x; run at the sha first written here, under the 9xx name; the L.say lines are unchanged by the rename]
// CONTROL-RECORD: d7640170 2026-12-08 total=37 red=3 scope=trial:36e881fa56d0 how=(run at 065f3221) #555 B2 (jobs/control-audit-exists-is-red-and-nothing-runs-it, batch 16) from the grading machine (gates/pairs/jobs/play-setup-and-home-scroll-in-landscape-aud-r22-2026-12-01--555-home.json, run at base 065f3221; the real tree bundle 227960aca03b passed every checked line): break cards-under-the-top-buttons, the cards row runs the full width, so the first-lesson card sits under the fixed account and menu buttons - red: TC-R555hs-c [cited at 5ec611a9, the commit that numbered the gate 99x; run at the sha first written here, under the 9xx name; the L.say lines are unchanged by the rename]
const L=require('../lib');
const STRIPS={w812h375:'0,21,47,47'};   // the real edges of his phone held sideways: top, bottom, left, right
const GAME={v:1,id:'g329',at:1,opp:'computer',pc:'w',elo:500,bot:'pip',tc:{label:'5 min',init:300,inc:0},clk:{w:272000,b:281000,run:true},start:null,began:true,mv:['e2e4','e7e5'],fen:'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1'};
const read=(b)=>b.page.evaluate(()=>{
  const box=e=>{const r=e.getBoundingClientRect();return {x:Math.round(r.left*10)/10,y:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,r:Math.round(r.right*10)/10,b:Math.round(r.bottom*10)/10};};
  const sc=document.querySelector('[data-ct="home-scroller"]');if(!sc)return null;
  const vis=e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1;};
  const tile=(lab)=>{const t=[...sc.querySelectorAll('button')].filter(vis).filter(bt=>[...bt.querySelectorAll('div')].some(d=>d.children.length===0&&(d.innerText||'').trim()===lab));return t.length?box(t[0]):null;};
  const tiles=['Discover','Puzzles','Review','Play'].map(tile);
  const byText=(re)=>{const c=[...sc.querySelectorAll('button')].filter(vis).filter(bt=>re.test((bt.innerText||'').replace(/\s+/g,' ')));c.sort((a,b)=>a.getBoundingClientRect().width*a.getBoundingClientRect().height-b.getBoundingClientRect().width*b.getBoundingClientRect().height);return c.length?box(c[0]):null;};
  const today=byText(/Today [0-3] of 3/),newhere=byText(/New here\? Start here/i);
  const gameEl=[...sc.querySelectorAll('button')].filter(vis).find(bt=>/^\S*\s*Game in progress, /.test((bt.innerText||'').replace(/\s+/g,' ').trim()));const game=gameEl?box(gameEl):null;
  const ck=gameEl?[...gameEl.querySelectorAll('span')].filter(vis).find(e=>/^\d+:\d\d$/.test((e.innerText||'').trim())):null;const clock=ck?Object.assign(box(ck),{t:(ck.innerText||'').trim()}):null;
  const btns=[...document.querySelectorAll('button[aria-label="Menu and settings"],button[title="Account"],button[title="Sign in"]')].filter(vis).filter(e=>{const q=e.getBoundingClientRect(),h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h));})/* Home's own: the page under Home has a menu button at nearly the same place */.map(box);
  const col=sc.querySelector('[data-ct="home-col"]');
  let minFont=99,minTxt='',far=0,farTxt='';
  for(const e of sc.querySelectorAll('*')){const tn=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!tn||!vis(e))continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||+cs.opacity===0)continue;
    let z=1;for(let p=e;p;p=p.parentElement){const zo=parseFloat(getComputedStyle(p).zoom||'1');if(zo&&zo!==1)z*=zo;}
    const f=parseFloat(cs.fontSize)*z;if(f<minFont){minFont=f;minTxt=(e.innerText||'').trim().slice(0,30);}
    const r=e.getBoundingClientRect();if(r.right>innerWidth+0.5&&r.right-innerWidth>far){far=r.right-innerWidth;farTxt=(e.innerText||'').trim().slice(0,30);}}
  return {vp:[innerWidth,innerHeight],sh:sc.scrollHeight,ch:sc.clientHeight,sw:sc.scrollWidth,cw:sc.clientWidth,tiles,today,newhere,game,clock,btns,zoom:col?getComputedStyle(col).zoom:null,minFont:Math.round(minFont*100)/100,minTxt,far:Math.round(far*10)/10,farTxt};});
const RETURNING={ct_lastlesson:'0',ct_demodone:'1','chesstrainer.progress.v1':JSON.stringify({solved:{g1:1,g2:1},streak:2,streakAt:Date.now(),best:2,xp:40,online:0,onlineIds:{}})};
L.run(async()=>{
  for(const geo of (process.env.CT_G329_GEOS||'w761h375,w667h375,w844h390,w812h375,kunal761').split(','))for(const who of ['new','returning','game']){   // CT_G329_GEOS narrows it (a scoped run is never the whole gate)
    if(geo==='kunal761'&&who!=='new')continue;if(who==='game'&&geo!=='w667h375'&&geo!=='w812h375')continue;
    const T=geo+' '+who+': ';const side=geo!=='kunal761';
    const b=await L.launch(L.geoOpts({geo,name:'ghs-'+geo+'-'+who,...(STRIPS[geo]?{realInsets:STRIPS[geo]}:{}),store:Object.assign({ct_pool:'1'},who==='new'?{}:RETURNING,who==='game'?{ct_keptgame:GAME}:{})}));
    let s=null;try{await b.open();await b.home();await b.settle(1500);s=await read(b);}catch(e){L.note(T+'home: '+String(e).slice(0,160));}
    const four=!!s&&s.tiles.every(Boolean);
    L.say(four&&!!s.today&&(who!=='new'||!!s.newhere),T+'TC-R555hs-a DENOMINATOR Home is up: the four tiles found by their captions and the Today card'+(who==='new'?' and the first-lesson card':'')+' by their words',s&&{tiles:s.tiles,today:s.today,newhere:s.newhere});
    if(!s){await b.browser.close();continue;}
    await b.shot('g329-'+geo+'-'+who);
    const t=s.tiles;
    if(side){
      const oneRow=four&&t.every(x=>Math.abs(x.y-t[0].y)<=2)&&t.every((x,i)=>i===0||x.x>t[i-1].r-1);
      L.say(oneRow&&t.every(x=>x.w>=44&&x.h>=44)&&!!s.today&&t.every(x=>x.y>=s.today.b-0.5),T+'TC-R555hs-b the four tiles are one row, Discover Puzzles Review Play, each at least 44x44, below the cards: tops '+(four?t.map(x=>x.y).join(','):'-'),t);
      if(who==='new'){const a=s.today,n=s.newhere;const sbs=!!a&&!!n&&n.x>=a.r-0.5&&n.y<a.b&&a.y<n.b;
        const clear=!!a&&!!n&&s.btns.every(bt=>[a,n].every(c=>c.r<=bt.x+0.5||c.b<=bt.y+0.5||c.y>=bt.b-0.5));
        L.say(sbs&&clear&&four&&t.every(x=>x.y>=Math.max(a.b,n.b)-0.5),T+'TC-R555hs-c the Today card and the first-lesson card are side by side above the tiles, clear of the account and menu buttons',{today:a,newhere:n,btns:s.btns});}
      const [L0,R0]=(STRIPS[geo]||'0,0,0,0').split(',').slice(2).map(Number);
      if(who==='game'||STRIPS[geo]){const all=[s.today,s.newhere,s.game,s.clock,...t].filter(Boolean);const off=all.filter(c=>c.x<L0-0.5||c.r>s.vp[0]-R0+0.5);const under=[s.game,s.clock,who==='game'?null:s.today,s.newhere].filter(Boolean).filter(c=>s.btns.some(bt=>c.r>bt.x-4&&c.x<bt.r+4&&c.b>bt.y+0.5&&c.y<bt.b-0.5));
        L.say(s.btns.length===2&&off.length===0&&under.length===0&&(who!=='game'||(!!s.game&&!!s.clock)),T+'TC-R555hs-h '+(who==='game'?('the row of the game in progress ends at '+(s.game?s.game.r:'-')+', its clock '+(s.clock?s.clock.t+' at '+s.clock.r:'is missing')+', clear of the account button at '+(s.btns.length?Math.min(...s.btns.map(q=>q.x)):'-')):'the cards end clear of the account button at '+(s.btns.length?Math.min(...s.btns.map(q=>q.x)):'-'))+(L0?', and everything stands between the two side strips':''),{off,under,btns:s.btns,game:s.game,clock:s.clock});}
      L.say(s.sh<=s.ch+1&&s.sw<=s.cw+1&&s.far===0,T+'TC-R555hs-d Home does not scroll: '+s.sh+' in '+s.ch+(s.far?(', and "'+s.farTxt+'" runs '+s.far+'px past the right edge'):''),{sh:s.sh,ch:s.ch,sw:s.sw,cw:s.cw,far:s.far});
      L.say((s.zoom==null||+s.zoom===1)&&s.minFont>=12,T+'TC-R555hs-e no zoom ('+s.zoom+') and the smallest text is '+s.minFont+'px ("'+s.minTxt+'")',{zoom:s.zoom,minFont:s.minFont,minTxt:s.minTxt});
    }else{
      const twoByTwo=four&&Math.abs(t[0].y-t[1].y)<=2&&Math.abs(t[2].y-t[3].y)<=2&&t[2].y>t[0].b-1;
      const stacked=!!s.today&&!!s.newhere&&s.newhere.y>=s.today.b-0.5;
      L.say(twoByTwo&&stacked,T+'TC-R555hs-f upright Home is unchanged: the tiles two rows of two and the cards one above the other',{tiles:t,today:s.today,newhere:s.newhere});
    }
    L.say(b.errs.length===0,T+'TC-R555hs-g zero app errors',b.errs.slice(0,3));
    await b.browser.close();}
});
