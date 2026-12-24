'use strict';
// gates/regress/312-online-puzzles-offline-holds-the-board-slot.js - ONLINE PUZZLES WITH NO PUZZLE UP HOLD THE BOARD'S OWN BOX. US-R147 / TC-R562a..c.
//
// WHY [#554 seat B4; jobs/online-puzzles-offline-leaves-a-blank-page-under-the-message-aud-l20-2026-12-01, AUD-L20 (P3) of
// docs/app-audit-2026-11-11; the lead's option (a), "the board must never jump"]: offline, Online puzzles showed the Daily button and
// "Couldn't reach Lichess" and then nothing to the tab bar - measured on 758d9f1f at kunal761: pz-top 188.5 tall, no board, no bottom rows,
// so a puzzle arriving re-laid the whole column (board top 234, size 334). Now the column holds the boxes it holds with a puzzle: the info
// line, a goal card of the same make with the message written over it, the board's slot (an empty outline at the board's size) and the
// bottom rows (Hint, Show, Reset switched off; New daily live as the retry).
// WHAT IT READS: the bundle under test (CT_APP) at kunal761 and 320x568, twice each: OFFLINE (lichess.org blocked, as gates/lib.js does by
// design) and ONLINE (the daily endpoint served from a route, gate 18's DAILY fixture shape). Every box is found by what it is - the board
// as the widest 8-column grid, the slot as the widest SQUARE box under the top stack, the message by its words - never by a data-ct this
// build added (CLAUDE.md, #432).
// KNOWN LIMIT: the stand-in goal line is the longest goal the Lichess loader writes ('Black to move: win the position', two lines at 320
// wide). A shorter real goal that takes one line where the stand-in takes two leaves the board one line higher than the slot. The fixture's
// goal is that longest one, so the slot and the board are measured on the same wrap.
//  TC-R562a offline, the square box under the message is the online board's box: left, top, width and height within 1px.
//  TC-R562b offline, the page under the message is not blank: no empty vertical band of 60 or more between the message and the tab bar
//           (Kunal's 60px rule, #547 item 87), counted over painted boxes.
//  TC-R562c offline, 'New daily' is on screen and live (the retry), and online the puzzle loads (the board is drawn) - zero app errors.
//  TC-R562d [batch 18, B1] offline, Hint, Show move and Reset are off for the keyboard and a screen reader too: none of them takes the focus, so Enter does
//           nothing. A finger never reached them (the row lets a tap through), but Enter on Show move threw "reading 'brill'" of no puzzle.
//  TC-R562e [batch 18, B7; seen on the gallery's sideways recording, 24 Dec 2026] held sideways, and on an iPad or a computer, the outline stood alone in the middle of the screen and the way
//           back, the title and the message were under the fold; the board then landed at the left. The outline is the online board's box there too, its column beside it, and nothing scrolls.
//           CT_G312_GEOS=<kunal761,se,w761h375,w1180h820> narrows a run (a part, never the suite).
// ON THE REAL TREE: 15 pass, 0 fail on trial 97552a00577f (chess.jsx 5070760889cb, commit 550b78d1), 2 Dec 2026 about 12:05am ET.
// CONTROL-RECORD: 550b78d1 2026-12-01 total=15 red=6 scope=trial:1c113f87e745 how=#554 seat B4 AUD-L20: THE TREE BEFORE (758d9f1f's chess.jsx, ca57802115b7) - TC-R562a red at kunal761 and 320x568 (no square box under the message; the board lands at 234), TC-R562b red (empty bands 514.5 and 329.5 under the message) and TC-R562c's New daily line red (no bottom row offline); the online PRECONDITIONs and the error lines green on both. The estimate was 45 minutes and the lead allowed 60-90 for option (a); the build took about 35 (11:55pm to 12:27am ET)
const L=require('../lib');
const DAILY={game:{pgn:'1. e4 e5 2. Nf3 Nc6 3. Bb5'},puzzle:{id:'ctgate312',initialPly:5,solution:['a7a6','b5a4'],rating:1500,themes:['mix']}};
const MSG=/Couldn.t reach Lichess|You are offline/;const r1=(v)=>Math.round(v*10)/10;
async function openOnline(b){await b.tile('Puzzles');await b.settle(1000);const ob=b.page.locator('button',{hasText:/^Online/ /* PZ25 (batch 18): the tile's word; it was the globe and Online puzzles */}).last();await ob.scrollIntoViewIfNeeded();await ob.click();await b.settle(2600);}
const read=(b,src)=>b.page.evaluate((src)=>{const re=new RegExp(src);const R=e=>{const q=e.getBoundingClientRect();return {l:+q.left.toFixed(1),t:+q.top.toFixed(1),w:+q.width.toFixed(1),h:+q.height.toFixed(1),b:+q.bottom.toFixed(1)};};
  const vis=e=>{const q=e.getBoundingClientRect();if(!(q.width>0&&q.height>0))return false;for(let x=e;x;x=x.parentElement){const s=getComputedStyle(x);if(s.visibility==='hidden'||s.display==='none'||+s.opacity===0)return false;}return true;};
  const grids=[...document.querySelectorAll('div')].filter(d=>(d.getAttribute('style')||'').indexOf('repeat(8')>=0&&vis(d))   /* the inline style: computed style resolves repeat() to pixels */.sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width);
  const leaf=[...document.querySelectorAll('div,span')].filter(d=>vis(d)&&d.children.length===0&&re.test((d.textContent||'').trim()));
  const msg=leaf.length?R(leaf[0]):null;
  const tabs=[...document.querySelectorAll('button,a')].filter(x=>/^(Home|Discover|Puzzles|Review|Play)$/.test((x.innerText||'').trim().split('\n').pop())&&vis(x)).map(R);const tabTop=tabs.length?Math.min(...tabs.map(x=>x.t)):innerHeight;
  const sq=[...document.querySelectorAll('div')].filter(d=>{if(!vis(d))return false;const q=d.getBoundingClientRect();return q.width>=120&&Math.abs(q.width-q.height)<1&&(!msg||q.top>=msg.b);}).map(R).sort((a,b)=>b.w-a.w);
  // painted boxes between the message and the tab bar: visible elements that draw something (a background, a border, or text of their own)
  const painted=[];if(msg){for(const e of document.querySelectorAll('body *')){if(!vis(e))continue;const q=e.getBoundingClientRect();if(q.top<msg.b-0.5||q.top>=tabTop)continue;   /* a box that starts above the message (a screen layer, the column) is not something painted UNDER it */const s=getComputedStyle(e);
    const bg=s.backgroundColor&&!/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor),bd=parseFloat(s.borderTopWidth)>0&&s.borderTopStyle!=='none',txt=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
    if(bg||bd||txt||e.tagName==='svg'||e.tagName==='IMG')painted.push([Math.max(q.top,msg.b),Math.min(q.bottom,tabTop)]);}}
  painted.sort((a,b)=>a[0]-b[0]);let y=msg?msg.b:0,gap=0,at=null;for(const [t,bt] of painted){if(t>y&&t-y>gap){gap=t-y;at=[y,t];}y=Math.max(y,bt);}if(msg&&tabTop-y>gap){gap=tabTop-y;at=[y,tabTop];}
  const nd=[...document.querySelectorAll('button')].find(x=>/^New daily/.test((x.innerText||'').trim())&&vis(x));let ndLive=false;if(nd){/* below the fold at 320x568, as on the online screen: brought on screen by #root, the app's own scroller (CLAUDE.md: below the fold is not unreachable) */const RT=document.getElementById('root');let q=nd.getBoundingClientRect();if(q.bottom>tabTop&&RT){RT.scrollTop+=q.bottom-tabTop+8;q=nd.getBoundingClientRect();}
    const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);ndLive=!!h&&(h===nd||nd.contains(h))&&q.bottom<=tabTop;if(RT)RT.scrollTop=0;}
  return {board:grids.length?R(grids[0]):null,msg,slot:sq.length?sq[0]:null,gap:+gap.toFixed(1),at,tabTop,ndLive};},src);
// sideways: the outline (the largest square box), the board, and the column's way back, title and message - each found by what it is, and whether it is on the screen
const SIDE=(src)=>{const re=new RegExp(src),R=e=>{const q=e.getBoundingClientRect();return {l:+q.left.toFixed(1),t:+q.top.toFixed(1),r:+q.right.toFixed(1),b:+q.bottom.toFixed(1)};};const vis=e=>{const q=e.getBoundingClientRect();if(!(q.width>0&&q.height>0))return false;for(let x=e;x;x=x.parentElement){const s=getComputedStyle(x);if(s.visibility==='hidden'||s.display==='none'||+s.opacity===0)return false;}return true;};
  const big=(a)=>a.sort((x,y)=>y.getBoundingClientRect().width-x.getBoundingClientRect().width)[0]||null,D=[...document.querySelectorAll('div')].filter(vis);const grid=big(D.filter(d=>(d.getAttribute('style')||'').indexOf('repeat(8')>=0&&d.getBoundingClientRect().width>=120)),sq=big(D.filter(d=>{const q=d.getBoundingClientRect();return q.width>=120&&Math.abs(q.width-q.height)<1;}));
  const leaf=(f)=>{const e=D.concat([...document.querySelectorAll('span')].filter(vis)).find(d=>d.children.length===0&&f.test((d.textContent||'').trim()));return e?R(e):null;};const back=[...document.querySelectorAll('button')].find(e=>/^Back/.test(e.getAttribute('aria-label')||'')&&vis(e)),root=document.getElementById('root');
  return {board:grid?R(grid):null,slot:sq?R(sq):null,back:back?R(back):null,title:leaf(/^Online puzzles$/),msg:leaf(re),over:root.scrollHeight-root.clientHeight,vw:innerWidth,vh:innerHeight};};
const GEOS=(process.env.CT_G312_GEOS||'kunal761,se,w761h375,w1180h820').split(',');
L.run(async()=>{if(GEOS.length<4)L.note('CT_G312_GEOS: '+GEOS.join(',')+' - a part, never the suite');
  for(const gk of ['w761h375','w1180h820'].filter(k=>GEOS.includes(k))){const got={};
    for(const k of ['on','off']){const b=await L.launch(L.geoOpts({geo:gk,name:'g312-'+k+'-'+gk}));if(k==='on')await b.ctx.route(/lichess\.org\/api\/puzzle\/daily/,r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(DAILY)}));
      await b.open();try{await openOnline(b);}catch(e){L.note(gk+' '+k+': '+String(e).slice(0,120));}got[k]=await b.page.evaluate(SIDE,MSG.source);got[k].errs=b.errs.slice(0,3);await b.close();}
    const B=got.on.board,o=got.off,S=o.slot,on=(q)=>!!q&&q.l>=-0.5&&q.t>=-0.5&&q.r<=o.vw+0.5&&q.b<=o.vh+0.5;
    L.say(!!B&&!o.board&&!!o.msg,'TC-R562e '+gk+' PRECONDITION online the daily\'s board is drawn ('+(B?r1(B.r-B.l)+' at '+B.l+','+B.t:'none')+'), offline there is no board and the message is there',{on:B,off:o});
    L.say(!!B&&!!S&&['l','t','r','b'].every(k=>Math.abs(S[k]-B[k])<=1),'TC-R562e '+gk+' offline the outline is the online board\'s box ('+(S?r1(S.r-S.l)+' at '+S.l+','+S.t:'none')+')',{slot:S,board:B});
    L.say(on(o.back)&&on(o.title)&&on(o.msg)&&!!S&&[o.back,o.title,o.msg].every(q=>q.l>=S.r-1)&&o.over<=1&&!o.errs.length&&!got.on.errs.length,'TC-R562e '+gk+' the way back, the title and the message stand beside it, on the screen, and nothing scrolls ('+o.over+')',{back:o.back,title:o.title,msg:o.msg,over:o.over,errs:o.errs.concat(got.on.errs)});}
  for(const gk of ['kunal761','se'].filter(k=>GEOS.includes(k))){
    const on=await L.launch(L.geoOpts({geo:gk,name:'g312-on-'+gk}));await on.ctx.route(/lichess\.org\/api\/puzzle\/daily/,r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(DAILY)}));
    await on.open();let okOn=true;try{await openOnline(on);}catch(e){okOn=false;L.note(gk+' online: '+String(e).slice(0,120));}
    const mOn=await read(on,MSG.source);
    L.say(okOn&&!!mOn.board&&mOn.board.w>=150,'TC-R562c '+gk+' PRECONDITION online (the daily stubbed) the puzzle loads and its board is drawn ('+(mOn.board?mOn.board.w+' at '+mOn.board.l+','+mOn.board.t:'none')+')',mOn.board);
    L.say(on.errs.length===0,'TC-R562c '+gk+' online zero app errors',on.errs.slice(0,3));await on.close();
    const off=await L.launch(L.geoOpts({geo:gk,name:'g312-off-'+gk}));await off.open();let okOff=true;try{await openOnline(off);}catch(e){okOff=false;L.note(gk+' offline: '+String(e).slice(0,120));}
    const m=await read(off,MSG.source);
    L.say(okOff&&!!m.msg&&!m.board,'TC-R562 '+gk+' PRECONDITION offline the message is on screen ("Couldn\'t reach Lichess") and no puzzle board is drawn',{msg:m.msg,board:m.board});
    const B=mOn.board,S=m.slot,eq=(a,b)=>Math.abs(a-b)<=1;
    L.say(!!B&&!!S&&eq(S.l,B.l)&&eq(S.t,B.t)&&eq(S.w,B.w)&&eq(S.h,B.h),'TC-R562a '+gk+' offline the square box under the message is the online board\'s box - the board lands there (slot '+(S?S.w+'x'+S.h+' at '+S.l+','+S.t:'none')+'; board '+(B?B.w+'x'+B.h+' at '+B.l+','+B.t:'none')+')',{slot:S,board:B});
    L.say(!!m.msg&&m.gap<60,'TC-R562b '+gk+' offline the page under the message is not blank: the widest empty band between the message and the tab bar is '+m.gap+' (under 60)',{gap:m.gap,at:m.at,tabTop:m.tabTop});
    L.say(m.ndLive,'TC-R562c '+gk+' offline "New daily" is drawn and answers a tap at its centre, scrolled on screen by the page where it sits below the fold (the retry)',{ndLive:m.ndLive});
    const three=[];for(const t of ['\u{1F4A1} Hint','\u{1F441} Show move','\u21BA Reset']){const f=await off.page.evaluate((t)=>{const e=[...document.querySelectorAll('button')].find(x=>(x.innerText||'').trim()===t&&x.getBoundingClientRect().width>0);if(!e)return 'not there';e.focus();return document.activeElement===e?'takes the focus':'off';},t);
      if(f==='takes the focus')await off.page.keyboard.press('Enter');await off.settle(150);three.push(t+': '+f);}
    L.say(three.every(x=>/: off$/.test(x))&&off.errs.length===0,'TC-R562d '+gk+' offline the three helpers are off for the keyboard too ('+three.join(', ')+')',{three,errs:off.errs.slice(0,2)});
    L.say(off.errs.length===0,'TC-R562c '+gk+' offline zero app errors',off.errs.slice(0,3));await off.close();}
});
