'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch here passes ct_pool 3; nothing in this gate analyses a game (the subject is the
// Review list's layout before any review), so no engine path is exercised.
// gates/regress/389-review-list-add-games-row.js - THE REVIEW LIST FOLDS FETCHING, PASTING, HIS ACCOUNTS AND THE NOTE INTO ONE ADD GAMES ROW,
// SO FOUR GAMES SHOW ON THE FIRST SCREEN. TC-R557ag1..ag8.
//
// WHY [#557 RV41, batch 18 B6; jobs/the-review-list-folds-its-setup-into-one-add-games-row-2026-12-20, which carries RV24
// (jobs/review-list-the-search-box-on-the-your-games-line-and-the-final-layout-2026-11-18)]. His #556 recording of Sat 19 Dec: the first
// screen of the Review list showed one and a half games, because the top 560 points were setup (his progress, the PGN box, the two drills,
// the account panel with three accounts, the player box and a note). His pick "Yes, as drawn" on picture 3: fetching, pasting a PGN, his 3
// accounts and the note fold into one Add games row that opens when tapped; his progress and the two drill buttons stay; four games show.
//
// WHAT IT READS: the bundle under test (CT_APP) with his shape of store - three Chess.com accounts (one marked not mine), 50 games, one saved
// mistake (so both practice cards show) and a walk bound on one account (ct_acctcap 'months'), so the note "Games back to ... older ones
// aren't loaded." has something to say. The folded controls are found by WHAT THEY ARE (the PGN box by its placeholder, the site picker by
// its Chess.com option, the username box by its placeholder, the inner fetch by its name 'Fetch', the account chips by their mine/not mine
// toggles' names, the note by its words), never only by a hook this job added (CLAUDE.md #432), so the tree before the change is measured and
// reddened for its layout, not for a missing selector. Painted = laid out with a box, not display:none, not clipped for a screen reader.
// THE TWO SITES ARE A STAND-IN [batch 18 B60]: api.chess.com answers for each of the three accounts with the newest game the store already
// holds, so the check that opening Review starts (RV48) is answered and brings nothing new. Without an answer the row's own second line says
// "Could not look for new games" (SP3), which is true, and is gate 436's; here the row is read once the check is over.
// WHAT IT ASSERTS, each line prefixed with its geometry and skin (375x761 his phone in Classic and Medieval, 320x568, 1280x800 a laptop):
//  TC-R557ag1 DENOMINATOR the list is up: 50 game cards, the practice cards, the Your games line (the name box or the count).
//  TC-R557ag2 folded on arrival: none of the folded controls is painted - the PGN box, its '?' and Analyze, the site picker, the username
//             box, the inner Fetch, the three account chips, the note; and the Add games row is: one row at most 50 tall naming "Add games",
//             its line whole and saying "From Chess.com or Lichess, 3 accounts" where that has room, and "From Chess.com or Lichess" where it
//             has not (HM21, row 62: measured, not guessed - a wide window has the room, 320x568 has not, and on his phone it goes by the
//             letters: this browser's need 265 of 257), the accounts always in the row's name for a screen reader; its fetch icon 44x44
//             painting no letters.
//  TC-R557ag3 the order down the page: YOUR PROGRESS, the practice cards (one row), the Add games row, the Your games line, the first card.
//  TC-R557ag4 the first screen: at 375x761 and 1280x800 at least four game cards start above the tab bar (the fourth card's top is above
//             it); at 320x568 the first card is whole above the tab bar and the second starts above it.
//  TC-R557ag5 tapped, the row opens every folded control: each one painted and on screen (the page scrolled if it must), the row says it is
//             open (aria-expanded), and the Your games line now starts below the opened box.
//  TC-R557ag6 tapped again it folds: every folded control gone again and the first card back where it was (within 0.5px).
//  TC-R557ag7 the row's fetch icon never fetches nothing: with no username in the box and three accounts listed it checks all three, and the
//             row stays folded with the first card where it was (RV48, RV70: until then it opened the row, and his list went down by it);
//             with no account listed either, it opens the row with the username box on screen and asks nobody.
//  TC-R557ag8 with no games stored the row starts open (nothing to fold away): the PGN box and the username box painted on arrival.
//  and zero app errors.
// CT_G389_RUNS=kunal761:classic,kunal761:medieval,se:classic,w1280h800:classic narrows a run (a subset is never the whole gate).
// CONTROLS: gates/pairs/jobs/the-review-list-folds-its-setup-into-one-add-games-row-2026-12-20.json (the accounts back on the page; a row
// that does not open; the note left out of the fold).
// CONTROL-RECORD: e19d51c6 2026-12-20 total=39 red=27 scope=trial:ddc51cfce4b4 how=THE TREE BEFORE (e19d51c6's chess.jsx, no Add games row): ag2-ag7 red at 375x761 Classic and Medieval, 320x568 and 1280x800, ag8 red where it runs (no row to start open); ag1 and the error lines green
// CONTROL-RECORD: a52749ef 2026-12-20 total=39 red=12 scope=trial:c92322ad5352 how=pairs break nothing-folds-with-accounts (the row's body shows whenever an account is listed): ag2, ag4 and ag6 red in all four situations
// CONTROL-RECORD: a52749ef 2026-12-20 total=39 red=4 scope=trial:e4fae098aa08 how=pairs break the-row-does-not-open (the toggle does nothing): ag5 red in all four situations
// CONTROL-RECORD: a52749ef 2026-12-20 total=39 red=4 scope=trial:f3f239d49cab how=pairs break note-left-out-of-the-fold (the note is dropped): ag5 red in all four situations
const L=require('../lib');const R=require('../drive/review');
const RUNS=(process.env.CT_G389_RUNS||'kunal761:classic,kunal761:medieval,se:classic,w1280h800:classic').split(',').map(x=>x.split(':'));
const LBL={kunal761:'375x761',se:'320x568',w1280h800:'1280x800'};
const DAY=86400000,D0=Date.now()-DAY;
const mk=(acct,n,w)=>{const a=[];for(let i=0;i<n;i++)a.push({src:'cc',acct,white:w?acct:'Opp'+acct.slice(0,3)+i,black:w?'Opp'+acct.slice(0,3)+i:acct,wr:i%2?'win':'resigned',tc:'blitz',date:D0-i*DAY,pgn:R.PGN_OPERA});return a;};
const MK=[{fen:'4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1',uci:'b2b7',label:'Blunder',played:'Kd1',ts:1791000000000,last:null,why:'the queen gets behind the pawn',hint:'look up the file',wc:{g:'Blunder',drop:25}}];
const STORE={ct_acctask_swept:'1',ct_ccuser:'',ct_liuser:'',ct_accts:['cc:sam_rivers_fan','cc:kunal2023','cc:kunalschess'],ct_acctmine:{'cc:sam_rivers_fan':false},
  ct_acctgames:{'cc:sam_rivers_fan':mk('sam_rivers_fan',12,true),'cc:kunal2023':mk('kunal2023',30,false),'cc:kunalschess':mk('kunalschess',8,true)},
  ct_acctcap:{'cc:kunal2023':'months'},ct_mymistakes:MK,ct_pool:'3',ct_bril_reset_v1:'1'};
const EMPTY={ct_ccuser:'',ct_liuser:'',ct_pool:'3',ct_bril_reset_v1:'1'};
const ALL3=['kunal2023','kunalschess','sam_rivers_fan'].join(' '),SAYS='From Chess.com or Lichess';
const FOLDED=['paste','help','ana','site','user','fetch','chips','note'];
// the two sites: they know the three accounts, and nothing newer than the newest game held of each. asked: whose games were asked for
const NEWEST=(who)=>(STORE.ct_acctgames['cc:'+who]||[])[0];
async function sites(b){const asked=[];await b.ctx.route(/api\.chess\.com|lichess\.org/,(route)=>{const u=route.request().url(),who=decodeURIComponent((/\/(?:player|user)\/([^/?]+)/.exec(u)||[])[1]||'?').toLowerCase(),G=NEWEST(who);
    const J=(o,s)=>route.fulfill({status:s||200,contentType:'application/json',body:JSON.stringify(o)}).catch(()=>{});if(!/\/games\//.test(u))return J({},404);asked.push(who);if(!G)return J({},404);
    const d=new Date(G.date),ym=d.getUTCFullYear()+'/'+String(d.getUTCMonth()+1).padStart(2,'0');if(/archives$/.test(u))return J({archives:['https://api.chess.com/pub/player/'+who+'/games/'+ym]});
    return J({games:u.endsWith('/'+ym)?[{url:'https://www.chess.com/game/live/389',pgn:G.pgn,white:{username:G.white,result:G.wr},black:{username:G.black,result:G.wr==='win'?'resigned':'win'},time_class:G.tc,rules:'chess',end_time:Math.floor(G.date/1000)}]:[]});});
  // a check is over when the three have been asked and the row's name no longer says that it is checking; answers whom it asked
  return {asked,over:async()=>{for(let i=0;i<80&&new Set(asked).size<3;i++)await b.settle(250);await b.page.waitForFunction(()=>{const t=document.querySelector('button[aria-label^="Add games"]');return !!t&&!/Checking/.test(t.getAttribute('aria-label'));},null,{timeout:20000}).catch(()=>{});await b.settle(300);return [...new Set(asked.splice(0))].sort().join(' ')||'nobody';}};}

function read(){
  const FULL='From Chess.com or Lichess, 3 accounts';
  const sr=(e)=>{for(;e&&e!==document.body;e=e.parentElement){const c=getComputedStyle(e);if(/inset\(50%\)/.test(c.clipPath||'')||c.display==='none'||c.visibility==='hidden')return true;}return false;};
  const R0=(e)=>{if(!e||sr(e))return null;const q=e.getBoundingClientRect();if(q.width<1||q.height<1)return null;return {l:q.left,t:q.top,r:q.right,b:q.bottom,w:q.width,h:q.height,cy:q.top+q.height/2};};
  const painted=(root)=>{const out=[];if(!root)return out;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=(n.nodeValue||'').trim();if(!t||sr(n.parentElement))continue;const rg=document.createRange();rg.selectNodeContents(n);const q=rg.getBoundingClientRect();if(q.width<1||q.height<1)continue;out.push(t);}return out;};
  const root=document.getElementById('root');
  const tb=document.querySelector('[data-ct="tabbar"]');const tab=tb&&tb.getBoundingClientRect().height>0?tb.getBoundingClientRect().top:innerHeight;
  const btns=[...document.querySelectorAll('button')];
  const paste=[...document.querySelectorAll('textarea')].find(e=>/^Paste a game$/.test(e.placeholder||''));
  const help=btns.find(e=>/How to get a PGN/.test(e.getAttribute('aria-label')||''));
  const ana=btns.find(e=>/^(\u26a1 )?Analyze game$/i.test(((e.getAttribute('aria-label')||'')||(e.innerText||'')).trim())||/Analyze game/i.test(e.innerText||''));
  const site=[...document.querySelectorAll('select')].find(e=>[...e.options].some(o=>o.value==='cc'));
  const user=[...document.querySelectorAll('input')].find(e=>/username/i.test(e.placeholder||''));
  const fetch=btns.find(e=>((e.getAttribute('aria-label')||'').trim()==='Fetch')||(e.innerText||'').trim()==='Fetch');
  const mine=btns.filter(e=>/^Mark .+ as (not )?your account$/.test(e.getAttribute('aria-label')||''));
  const chipsR=mine.map(R0).filter(Boolean);
  const LIM=/games back to|older (ones|games) aren.t loaded/i;
  const noteEl=[...root.querySelectorAll('div,span,p')].find(x=>x.children.length===0&&LIM.test((x.textContent||'').trim()));
  const prog=document.querySelector('[data-ct="prog-panel"]');
  const leaf=(name)=>[...root.querySelectorAll('span,div,b')].find(z=>z.children.length===0&&(z.textContent||'').trim()===name&&!sr(z));
  const mkL=leaf('Practice mistakes'),brL=leaf('Brilliant moves');   // RE-KEYED batch 18 DR12 (question 309): the names have no 'your'
  const mkC=mkL&&mkL.closest('button'),brC=brL&&brL.closest('button');
  // the Add games row: the element painting the words "Add games", up to the bordered box that holds it
  const agL=leaf('Add games');let box=agL;while(box&&box!==root){const c=getComputedStyle(box);if(parseFloat(c.borderTopWidth)>0&&c.borderTopStyle!=='none')break;box=box.parentElement;}if(box===root)box=null;
  const tog=agL&&agL.closest('button');
  const rowFetch=btns.find(e=>(e.getAttribute('aria-label')||'')==='Fetch games');
  const nb=[...document.querySelectorAll('input')].find(e=>e.getAttribute('aria-label')==='Filter by player name'&&e.getBoundingClientRect().width>0);
  const cnt=[...document.querySelectorAll('span')].find(e=>e.children.length===0&&/^\d+ (games?|of \d+)$/.test((e.innerText||'').trim())&&e.getBoundingClientRect().width>0);
  const line=R0(nb)||R0(cnt);
  const rows=[...document.querySelectorAll('[data-ct="game-row"]')].map(R0).filter(Boolean);
  const boxText=box?painted(box).join(' | '):'';
  return {vw:innerWidth,vh:innerHeight,tab,
    ctl:{paste:R0(paste),help:R0(help),ana:R0(ana),site:R0(site),user:R0(user),fetch:R0(fetch),chips:chipsR.length>=3?chipsR:null,note:R0(noteEl)},
    nChips:chipsR.length,noteTxt:noteEl?(noteEl.textContent||'').trim():null,
    prog:R0(prog),mk:R0(mkC),br:R0(brC),box:R0(box),boxText,addTitle:!!agL&&!sr(agL),tog:R0(tog),expanded:tog?tog.getAttribute('aria-expanded'):null,
    togName:tog?tog.getAttribute('aria-label'):null,line2:(()=>{const e=tog&&[...tog.querySelectorAll('div,span')].filter(x=>x.children.length===0&&!sr(x)&&(x.textContent||'').trim()&&x!==agL).pop();if(!e)return null;const c=e.cloneNode(false);c.textContent=FULL;Object.assign(c.style,{position:'absolute',visibility:'hidden',width:'auto',maxWidth:'none',overflow:'visible'});e.parentElement.appendChild(c);const need=Math.round(c.getBoundingClientRect().width*10)/10;c.remove();return {t:(e.textContent||'').trim(),cut:e.scrollWidth>e.clientWidth+1,room:e.clientWidth,need};})(),
    rowFetch:R0(rowFetch),rowFetchPainted:rowFetch?painted(rowFetch).join(''):null,line,rows,nRows:document.querySelectorAll('[data-ct="game-row"]').length,
    scrollY:(document.getElementById('root')||{}).scrollTop||0};
}
// the row's second line holds the longer words exactly where they fit it (within a point either way is not asked)
const fitsAs=(l)=>l.t===SAYS+', 3 accounts'?l.need<l.room+1:l.t===SAYS&&l.need>l.room-1;
const onScreen=(r,m)=>!!r&&r.t>=-0.5&&r.b<=m.tab+0.5&&r.l>=-0.5&&r.r<=m.vw+0.5;

L.run(async()=>{
  for(const [geo,sk] of RUNS){
    const gn=LBL[geo]||geo;const tag=gn+' '+sk;const med=sk==='medieval';const narrow=geo==='se';
    const b=await L.launch(L.geoOpts({geo,dev:false,name:'b389-'+geo+'-'+sk,...(med?{pro:true}:{}),store:{...STORE,...(med?{ct_skin:'2'}:{})}}));const net=await sites(b);await b.open();
    try{await b.tile('Review');await b.settle(1500);}catch(e){L.note(tag+' open: '+String(e).slice(0,120));}
    // after an interaction: YOUR PROGRESS opened and closed again, then read
    try{await b.page.locator('[data-ct="prog-toggle"]').click({timeout:3000});await b.settle(500);await b.page.locator('[data-ct="week-back"]').click({timeout:3000});await b.settle(500);}catch(e){L.note(tag+' progress: '+String(e).slice(0,100));}   /* RE-KEYED batch 18 HM25: the line opens the page Your week now, and its Back closes it */
    const first=await net.over(),m=await b.page.evaluate(read);
    L.say(m.nRows===50&&!!m.mk&&!!m.br&&!!m.line&&first===ALL3,tag+' TC-R557ag1 DENOMINATOR the list is up: '+m.nRows+' game cards, the practice cards '+!!m.mk+'/'+!!m.br+', the Your games line '+!!m.line+'; the check of the accounts is over ('+first+' were asked)',{rows:m.nRows,first});
    const shown=FOLDED.filter(k=>m.ctl[k]);
    const rowOk=!!m.box&&m.box.h<=50&&m.addTitle&&!!m.line2&&!m.line2.cut&&fitsAs(m.line2)&&(!narrow||m.line2.t===SAYS)&&(geo!=='w1280h800'||m.line2.t!==SAYS)&&m.togName==='Add games: '+SAYS+', 3 accounts'&&!!m.rowFetch&&Math.abs(m.rowFetch.w-44)<=1&&Math.abs(m.rowFetch.h-44)<=1&&!/[A-Za-z]/.test(m.rowFetchPainted||'')&&m.expanded==='false';
    L.say(shown.length===0&&m.nChips===0&&rowOk,tag+' TC-R557ag2 folded on arrival: painted of the folded controls ['+shown.join(',')+'] (account toggles x'+m.nChips+'), the Add games row '+(m.box?Math.round(m.box.h):'-')+' tall reading "'+m.boxText.slice(0,70)+'"'+(m.line2?(m.line2.cut?' (CUT)':'')+' (with the accounts it needs '+m.line2.need+' of '+m.line2.room+')':'')+', its name "'+m.togName+'", its fetch icon '+(m.rowFetch?Math.round(m.rowFetch.w)+'x'+Math.round(m.rowFetch.h):'-')+' painting "'+(m.rowFetchPainted||'')+'", aria-expanded '+m.expanded,{shown,box:m.box,line2:m.line2,rowFetch:m.rowFetch});
    const ord=[m.prog&&m.prog.b,m.mk&&m.mk.t,m.mk&&m.mk.b,m.box&&m.box.t,m.box&&m.box.b,m.line&&m.line.t,m.line&&m.line.b,m.rows[0]&&m.rows[0].t];
    L.say(ord.every(x=>x!=null)&&ord.every((x,i)=>i===0||x>=ord[i-1]-0.5)&&!!m.br&&Math.abs(m.mk.t-m.br.t)<=1,tag+' TC-R557ag3 the order down the page: YOUR PROGRESS, the practice cards (one row), Add games, the Your games line, the first card ('+ord.map(x=>x==null?'-':Math.round(x)).join(' <= ')+')',ord);
    const tops=m.rows.slice(0,5).map(r=>+r.t.toFixed(1));
    if(!narrow)L.say(m.rows.length>=4&&m.rows[3].t<m.tab-0.5,tag+' TC-R557ag4 four game cards start on the first screen: the fourth card\'s top '+(m.rows[3]?m.rows[3].t.toFixed(1):'-')+' is above the tab bar at '+m.tab.toFixed(1)+' (tops '+tops.join(', ')+')',{tops,tab:m.tab});
    else L.say(m.rows.length>=2&&m.rows[0].t>=0&&m.rows[0].b<=m.tab+0.5&&m.rows[1].t<m.tab-0.5,tag+' TC-R557ag4 the first card is whole on the first screen ('+(m.rows[0]?Math.round(m.rows[0].t)+'..'+Math.round(m.rows[0].b):'-')+') and the second starts above the tab bar at '+Math.round(m.tab)+' (tops '+tops.join(', ')+')',{tops,tab:m.tab});
    // ag5: open it
    let opened=false;try{await b.page.locator('button[aria-label^="Add games"]').first().click({timeout:3000});await b.settle(700);opened=true;}catch(e){L.note(tag+' open the row: '+String(e).slice(0,100));}
    const o=await b.page.evaluate(read);
    const miss=[],off=[];
    for(const k of FOLDED){const r=o.ctl[k];if(!r){miss.push(k);continue;}
      const rs=Array.isArray(r)?r:[r];for(const x of rs){if(onScreen(x,o))continue;
        // below the fold is not unreachable: scroll the page's scroller to it and read again
        const ok=await b.page.evaluate((k)=>{const f={paste:()=>[...document.querySelectorAll('textarea')].find(e=>/^Paste a game$/.test(e.placeholder||'')),note:()=>[...document.querySelectorAll('div')].find(x=>x.children.length===0&&/games back to/i.test(x.textContent||''))}[k];const e=f&&f();if(!e)return null;const sc=document.getElementById('root');const q=e.getBoundingClientRect();sc.scrollTop+=q.bottom-(innerHeight*0.6);const q2=e.getBoundingClientRect();return q2.top>=0&&q2.bottom<=innerHeight-60;},k);
        if(!ok)off.push(k);break;}}
    L.say(opened&&miss.length===0&&off.length===0&&o.nChips===3&&o.expanded==='true'&&!!o.box&&!!o.line&&o.line.t>=o.box.b-0.5,tag+' TC-R557ag5 tapped, Add games opens every folded control: missing ['+miss.join(',')+'], not on screen ['+off.join(',')+'], account toggles x'+o.nChips+', the note "'+(o.noteTxt||'').slice(0,60)+'", aria-expanded '+o.expanded+', the Your games line at '+(o.line?Math.round(o.line.t):'-')+' below the box ending '+(o.box?Math.round(o.box.b):'-'),{miss,off,box:o.box,line:o.line});
    // ag6: fold it again
    try{await b.page.evaluate(()=>{const sc=document.getElementById('root');if(sc)sc.scrollTop=0;});await b.settle(300);await b.page.locator('button[aria-label^="Add games"]').first().click({timeout:3000});await b.settle(700);}catch(e){L.note(tag+' fold the row: '+String(e).slice(0,100));}
    const f=await b.page.evaluate(read);const back=FOLDED.filter(k=>f.ctl[k]);
    L.say(back.length===0&&!!f.rows[0]&&!!m.rows[0]&&Math.abs(f.rows[0].t-m.rows[0].t)<=0.5&&f.expanded==='false',tag+' TC-R557ag6 tapped again it folds: painted ['+back.join(',')+'], the first card at '+(f.rows[0]?f.rows[0].t.toFixed(1):'-')+' against '+(m.rows[0]?m.rows[0].t.toFixed(1):'-')+' before',{back});
    // ag7: the row's fetch icon with no username, the accounts listed
    net.asked.length=0;let tapped=false;try{await b.page.locator('button[aria-label="Fetch games"]').first().click({timeout:3000});tapped=true;}catch(e){L.note(tag+' row fetch: '+String(e).slice(0,100));}
    const who=await net.over(),g=await b.page.evaluate(read),shut=FOLDED.filter(k=>g.ctl[k]);
    L.say(tapped&&who===ALL3&&g.expanded==='false'&&shut.length===0&&g.nRows===50&&!!g.rows[0]&&!!f.rows[0]&&Math.abs(g.rows[0].t-f.rows[0].t)<=0.5,tag+' TC-R557ag7 the row\'s fetch icon with no username and three accounts listed checks '+who+'; the row stays folded (aria-expanded '+g.expanded+', painted ['+shut.join(',')+']) and the first card at '+(g.rows[0]?g.rows[0].t.toFixed(1):'-')+' against '+(f.rows[0]?f.rows[0].t.toFixed(1):'-')+' before',{who,shut,n:g.nRows});
    L.say(b.errs.length===0,tag+' zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
    await b.close();
    // ag8: no games stored, and ag7 with no account to check
    {const e=await L.launch(L.geoOpts({geo,dev:false,name:'b389e-'+geo+'-'+sk,...(med?{pro:true}:{}),store:{...EMPTY,...(med?{ct_skin:'2'}:{})}}));const n0=await sites(e);await e.open();
      try{await e.tile('Review');await e.settle(1200);}catch(x){L.note(tag+' empty open: '+String(x).slice(0,100));}
      const n=await e.page.evaluate(read);
      L.say(n.nRows===0&&!!n.ctl.paste&&!!n.ctl.user&&n.expanded==='true',tag+' TC-R557ag8 with no games stored Add games starts open: the PGN box '+!!n.ctl.paste+', the username box '+!!n.ctl.user+', aria-expanded '+n.expanded+' ('+n.nRows+' cards)',{n:n.nRows});
      const tap=async(sel)=>{try{await e.page.evaluate(()=>{const sc=document.getElementById('root');if(sc)sc.scrollTop=0;});await e.page.locator(sel).first().click({timeout:3000});await e.settle(700);return true;}catch(x){L.note(tag+' '+sel+': '+String(x).slice(0,100));return false;}};
      const t1=await tap('button[aria-label^="Add games"]'),z=await e.page.evaluate(read),t2=await tap('button[aria-label="Fetch games"]'),y=await e.page.evaluate(read);
      L.say(t1&&z.expanded==='false'&&!z.ctl.user&&!z.ctl.paste&&t2&&y.expanded==='true'&&onScreen(y.ctl.user,y)&&n0.asked.length===0,tag+' TC-R557ag7 with no account listed the row, folded by a tap (aria-expanded '+z.expanded+'), is opened by its fetch icon: aria-expanded '+y.expanded+', the username box '+(y.ctl.user?Math.round(y.ctl.user.t)+'..'+Math.round(y.ctl.user.b):'(not painted)')+', and nobody\'s games are asked for ('+(n0.asked.join(' ')||'nobody')+')',{user:y.ctl.user,asked:n0.asked});
      L.say(e.errs.length===0,tag+' zero app errors with no games ('+e.errs.length+')',e.errs.slice(0,3));
      await e.close();}
  }
},'389-review-list-add-games-row');
