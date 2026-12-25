'use strict';
// GEOMETRY [batch 18 B1, SP3]: his phone (kunal761, 375x761, R19), the narrowest named screen (se, 320x568) and his phone turned (w761h375).
// INPUT SPACE: VISITS two listed Chess.com accounts with games stored, his name typed in the box, Review opened again and again in one launch with
//   the answers held back until the gate lets them go (so what is on the screen BEFORE the network answers is read, not raced), an account that
//   cannot be reached beside one that can, none that can, and a game under review while the answers land. NEVER VISITS: a Lichess account (the same
//   acctStore and mergeGames), the signed-in sync path, a real network, a real finger (the press is the mouse's; the app reads touch and mouse the
//   same way), a swipe between games in progress (gate 427's ground), his phone.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing asserted reads an engine number.
// gates/regress/436-review-list-holds-still-when-a-refresh-lands.js - OPENING REVIEW DRAWS THE GAMES ALREADY ON THE PHONE BEFORE ANY ANSWER
// COMES, AND NOTHING HE IS READING MOVES WHEN THE ANSWER DOES. TC-SP3-a..r.
//
// WHY [batch 18 SP3; jobs/review-entry-costs-seven-requests-and-623kb-with-no-progress-shown-2026-09-29]: since RV48 every opening of Review asks
// for new games, and the answer lands seconds after he has started to read. Measured on the tree before (bundle ac28534aade9): his name in the box,
// the whole list went down by a progress line as Review opened and back up when the answer came; further down the list, ten new games moved
// every row under his finger, so a tap opened another game; and the opening moves of every stored game were read through before the list could
// draw and again twice for each account refreshed, for the Train page, which was not on the screen.
// THE NETWORK IS STUBBED: api.chess.com answers an index (2026/08, 2026/09) and Sep's games; nothing leaves the container. THE ANSWERS ARE HELD
// until the gate releases them. THE CLOCK IS DRIVEN: localStorage 'g436_skew' ms is added to Date.now, so '6 minutes later' is one write.
// EVERY FRAME IS READ: a requestAnimationFrame loop started before the tap keeps the first card's place, the card in the middle of the screen, the
// words on the Add games row and the progress line. A card is named by its opponent, and each seeded game has its own.
//  TC-SP3-a DENOMINATOR the stored games are on the screen while not one answer has been given (the requests are waiting at the stub).
//  TC-SP3-b the first card does not move from the first frame that draws it until after the answers (nothing new in them), no progress line comes
//           or goes above the list, and the Add games row's own second line says it is checking while the answers are out and not after.
//  TC-SP3-c 700 px down the list new games arrive: the card in the middle of the screen is the same game in the same place, and they are stored.
//  TC-SP3-d one button names how many, on the screen, 44 tall at least, its words whole; a tap goes to the top and they are the first cards.
//  TC-SP3-e 60 px down more arrive: the first card stays where it is, the button stands over the list's top edge, clear of the Add games row and the
//           tab bar; he scrolls back to the top himself, they go in without a tap and the button is gone.
//  TC-SP3-f at the top with a finger down on a card: the card under it is the same game until it lifts, then the new game goes in.
//  TC-SP3-g at the top with nothing down the new game goes in at the top by itself.
//  TC-SP3-h none of his accounts can be reached (503): the first card does not move, nothing is drawn over or above the list, and the row says it
//           could not check.
//  TC-SP3-i opening Review, and a refresh that brings nothing, read no stored game's PGN through (counted as String.replace calls on one).
//  TC-SP3-j DENOMINATOR for i: the Train page, which prints the figures that reading is for, has them from his stored games, the ones that wait behind
//           the list's button included.
//  TC-SP3-k when the newest stored game is of this month, a refresh asks each account for this month and nothing else (one request, no index of
//           months), and a new game in it still comes in.
//  TC-SP3-l when that month does not answer, or answers with no games, the refresh goes through the index as before and the new game still comes in;
//           with a month missing on record ('+gap') the whole walk is made; and at a month's edge the index is asked first, because the month before
//           can still hold something new.
//  TC-SP3-m two more wait while he is down the list and he types one of their names in the search box: the search finds it (a game that waits is never
//           one the list says he does not have); and one he is already looking for, with no match on the screen, comes straight in.
//  TC-SP3-n new games arrive while a game he opened from down the list is under review: back at the list it is where he left it, the same card in the
//           same place, and the button says how many.
//  TC-SP3-o a search he has typed keeps its place: a new game it matches waits behind the button, and after the tap his words are still in the box.
//  TC-SP3-p one account answers and one cannot be reached: the first card does not move, the row names the one it could not reach, once; the next
//           visit does not repeat it.
//  TC-SP3-q the row's words are whole at this phone and at 125% text on it (the screen resized, which is what a text size is), and the row keeps its
//           height whatever it says.
//  TC-SP3-r at the end of the list, two new games waiting, he taps Load older games: no card moves while they load or when they come, the older ones
//           follow the last card he had, and the two new ones still wait behind the button.
//  and zero app errors.
// CT_G436_GEOS=kunal761,se,w761h375 narrows a run, CT_G436_ONLY=A,B,C,D,E,F runs some blocks (A: a-g, m, o; B: h, p, q at the two upright phones;
// C: i, j; D: k, l; E: n; F: r; C to F at his phone). A subset is never the whole gate.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=15 red=1 scope=trial:c69887016870 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/review-entry-costs-seven-requests-and-623kb-with-no-progress-shown-2026-09-29--reads-and-requests.json, break the-openings-are-read-on-review-again: the Train page's figures are worked out whenever the games list changes, reading every stored PGN before the list can draw - red: TC-SP3-j; the real code (bundle 67fd0d28696c) 15 of 15 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=15 red=1 scope=trial:fb4f199b33cf how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/review-entry-costs-seven-requests-and-623kb-with-no-progress-shown-2026-09-29--reads-and-requests.json, break the-train-page-misses-what-waits: new games that wait while he is down the list are left out of the Train page's figures until he has been back to the top - red: TC-SP3-j; the real code (bundle 67fd0d28696c) 15 of 15 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=15 red=4 scope=trial:70aa6f952ae8 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/review-entry-costs-seven-requests-and-623kb-with-no-progress-shown-2026-09-29--reads-and-requests.json, break the-index-is-asked-every-time: every refresh asks for the index of months before the one month that can hold anything new - red: TC-SP3-k, TC-SP3-l; the real code (bundle 67fd0d28696c) 15 of 15 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=15 red=2 scope=trial:545a2b4daaf3 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/review-entry-costs-seven-requests-and-623kb-with-no-progress-shown-2026-09-29--reads-and-requests.json, break older-games-bring-the-waiting-ones-in: his tap on Load older games at the end of the list also draws the new games that were waiting, at the top, so every card he is looking at moves down - red: TC-SP3-r; the real code (bundle 67fd0d28696c) 15 of 15 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=57 red=22 scope=trial:cefcacf31041 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/review-entry-costs-seven-requests-and-623kb-with-no-progress-shown-2026-09-29.json, break the-refresh-lands-under-his-finger: a landing refresh is always drawn at once, wherever he is in the list and whatever his finger is on - red: TC-SP3-c, TC-SP3-d, TC-SP3-e, TC-SP3-m, TC-SP3-o, TC-SP3-f, TC-SP3-n; the real code (bundle 954bde3db325) 57 of 57 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=57 red=17 scope=trial:ac9649ed9a11 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/review-entry-costs-seven-requests-and-623kb-with-no-progress-shown-2026-09-29.json, break the-check-is-said-under-the-row-again: the progress line and the error come and go above the list again, so the first card goes down and back up - red: TC-SP3-b, TC-SP3-q, TC-SP3-h, TC-SP3-p, TC-SP3-n; the real code (bundle 954bde3db325) 57 of 57 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=57 red=7 scope=trial:dc90039bb85c how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/review-entry-costs-seven-requests-and-623kb-with-no-progress-shown-2026-09-29.json, break what-waits-never-goes-in: the waiting games stay behind the button when he scrolls back to the top and when his finger lifts - red: TC-SP3-e, TC-SP3-f, TC-SP3-m; the real code (bundle 954bde3db325) 57 of 57 in the same run
const L=require('../lib');
const GEOS=(process.env.CT_G436_GEOS||'kunal761,se,w761h375').split(','),ONLY=(process.env.CT_G436_ONLY||'A,B,C,D,E,F').split(',');
const MOVES='1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0';
const ME='gatemine',FO='gatefollow',MIN=60*1000;
const pgnOf=(w,bk,t)=>{const d=new Date(t),p=(n)=>String(n).padStart(2,'0');return '[Event "Live Chess"]\n[Site "Chess.com"]\n[Date "'+d.getUTCFullYear()+'.'+p(d.getUTCMonth()+1)+'.'+p(d.getUTCDate())+'"]\n[White "'+w+'"]\n[Black "'+bk+'"]\n[Result "1-0"]\n[TimeControl "180"]\n[Link "https://www.chess.com/game/live/'+Math.floor(t/1000)+'"]\n\n'+MOVES+'\n';};
const SEP=(day,h)=>Date.UTC(2026,8,day,h||12,0,0);
// 60 of his games and 20 of the followed account's, Aug and Sep 2026, newest 20 Sep; every opponent's name is its own
const mk=(who,i,t)=>({src:'cc',acct:who,pgn:pgnOf(who,who.slice(4,6)+'opp'+i,t),white:who,black:who.slice(4,6)+'opp'+i,wr:'win',tc:'blitz',date:t});
const held=(who,n,h)=>Array.from({length:n},(_,i)=>mk(who,i,SEP(20,h)-i*12*3600e3));
const MINE=held(ME,60,12),FOLL=held(FO,20,9);
const stats=()=>{const o={};MINE.concat(FOLL).forEach(g=>{o['cc:'+g.date+':'+g.white+':'+g.black]={src:'review',gv:99,bril:0,great:1,best:3,grt:1,inacc:2,mist:1,blun:0,obril:0};});return o;};
const STORE=()=>({ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_acctasked:{['cc:'+ME]:1,['cc:'+FO]:1},ct_acctmine:{['cc:'+FO]:false},ct_ccuser:ME,ct_liuser:'',
  ct_accts:['cc:'+ME,'cc:'+FO],ct_acctcap:{['cc:'+ME]:'all',['cc:'+FO]:'all'},ct_acctgames:{['cc:'+ME]:MINE,['cc:'+FO]:FOLL},ct_gamestats:stats()});
const api=(g)=>({url:'https://www.chess.com/game/live/'+Math.floor(g.date/1000),pgn:g.pgn,white:{username:g.white,result:'win'},black:{username:g.black,result:'checkmated'},time_class:g.tc,rules:'chess',end_time:Math.floor(g.date/1000)});
async function stub(b,st){
  await b.ctx.addInitScript(()=>{try{const n=Date.now.bind(Date);Date.now=()=>n()+(+localStorage.getItem('g436_skew')||0);
    // the PGNs read through: a String.replace called on a whole stored game (its text starts with the first tag)
    window.__g436pgn=0;const rp=String.prototype.replace;String.prototype.replace=function(a,c){if(this.length>200&&this.charCodeAt(0)===91&&this.startsWith('[Event ')){window.__g436pgn++;if(!document.querySelector('[data-ct="game-row"]'))(window.__g436early=window.__g436early||new Set()).add(String(this));}return rp.call(this,a,c);};}catch(e){}});
  await b.ctx.route(/api\.chess\.com/,(route)=>{const u=route.request().url();const who=((u.match(/player\/([^/]+)\//)||[])[1]||'').toLowerCase();st.hits.push(who);st.asked.push(who+' '+(u.split('/games/')[1]||'?'));
    const answer=()=>{st.answered++;if(st.fail===true||st.fail===who)return route.fulfill({status:503,contentType:'application/json',body:'{}'}).catch(()=>{});
      if(/\/games\/archives$/.test(u))return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({archives:['2026/08','2026/09'].map(m=>'https://api.chess.com/pub/player/'+who+'/games/'+m)})}).catch(()=>{});
      const m=u.match(/games\/(\d{4})\/(\d{2})$/);if(m&&st.noDirect&&st.asked.indexOf(who+' archives')<0)return route.fulfill(st.noDirect==='empty'?{status:200,contentType:'application/json',body:'{"games":[]}'}:{status:404,contentType:'application/json',body:'{}'}).catch(()=>{});
      const all=(who===ME?MINE:FOLL).concat(who===ME?st.extra:[],who===ME?st.older:[]);
      const games=m?all.filter(g=>{const d=new Date(g.date);return d.getUTCFullYear()===+m[1]&&d.getUTCMonth()+1===+m[2];}).map(api):[];
      return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({games})}).catch(()=>{});};
    if(st.hold)st.wait.push(answer);else answer();});
}
const newSt=(o)=>Object.assign({hold:false,wait:[],hits:[],asked:[],answered:0,extra:[],older:[],fail:false,noDirect:false},o||{});
const release=(st)=>{st.hold=false;const w=st.wait.splice(0);w.forEach(f=>f());};
let nNew=0;const add=(st,n)=>{const o=[];for(let i=0;i<n;i++){const g=mk(ME,1000+nNew,SEP(21,1)+nNew*30*MIN);nNew++;st.extra.push(g);o.push(g);}return o;};
const nameOf=(g)=>g.black;
// ── the frames ──
const ARM=()=>{const R=window.__g436={fr:[],on:true};let last='';
  const card=(r)=>{const o=r&&r.querySelector('[data-ct="game-opp"]');return o?o.textContent:null;};
  const read=()=>{const rs=document.querySelectorAll('[data-ct="game-row"]');let a=null;for(const r of rs){const q=r.getBoundingClientRect();if(q.height>0){a={k:card(r),y:Math.round(q.top*10)/10};break;}}
    const el=document.elementFromPoint(Math.round(innerWidth*0.4),Math.round(innerHeight*0.62));const m=el&&el.closest&&el.closest('[data-ct="game-row"]');
    const row=[...document.querySelectorAll('button')].find(b=>/^Add games/.test((b.textContent||'').trim())&&b.getBoundingClientRect().height>0);const pg=document.querySelector('[data-ct="cc-progress"]');
    return {n:rs.length,k0:a&&a.k,y0:a&&a.y,mk:card(m),my:m?Math.round(m.getBoundingClientRect().top*10)/10:null,row:row?(row.textContent||'').trim().replace(/^Add games/,''):null,pg:!!(pg&&pg.getBoundingClientRect().height>0),st:Math.round(document.getElementById('root').scrollTop)};};
  const f=()=>{if(!R.on)return;try{const o=read();const s=JSON.stringify(o);if(s!==last){last=s;o.t=Math.round(performance.now());R.fr.push(o);}}catch(e){}requestAnimationFrame(f);};requestAnimationFrame(f);};
const stop=(b)=>b.page.evaluate(()=>{const R=window.__g436;if(!R)return [];R.on=false;return R.fr;});
const now=(b)=>b.page.evaluate(()=>{const card=(r)=>{const o=r&&r.querySelector('[data-ct="game-opp"]');return o?o.textContent:null;};const rs=[...document.querySelectorAll('[data-ct="game-row"]')].filter(r=>r.getBoundingClientRect().height>0);
  const el=document.elementFromPoint(Math.round(innerWidth*0.4),Math.round(innerHeight*0.62));const m=el&&el.closest&&el.closest('[data-ct="game-row"]');const r1=(n)=>Math.round(n*10)/10;
  // the button is found by its words, not by a hook this job added; the Add games row by its title, up to its bordered box
  const nb=[...document.querySelectorAll('button')].find(x=>/^\d+ new games?$/.test((x.textContent||'').trim())&&x.getBoundingClientRect().height>0);const q=nb&&nb.getBoundingClientRect();const hit=q&&document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
  const root=document.getElementById('root');let ag=[...document.querySelectorAll('button')].find(x=>/^Add games/.test((x.textContent||'').trim()));while(ag&&ag!==root){const c=getComputedStyle(ag);if(parseFloat(c.borderTopWidth)>0&&c.borderTopStyle!=='none')break;ag=ag.parentElement;}const aq=ag&&ag!==root?ag.getBoundingClientRect():null;
  const tb=document.querySelector('[data-ct="tabbar"]'),tq=tb&&tb.getBoundingClientRect();const over=(p,z)=>!!p&&!!z&&z.width>0&&z.height>0&&p.left<z.right-0.5&&p.right>z.left+0.5&&p.top<z.bottom-0.5&&p.bottom>z.top+0.5;
  return {first:rs.slice(0,4).map(card),y0:rs[0]?r1(rs[0].getBoundingClientRect().top):null,n:rs.length,mid:card(m),midY:m?r1(m.getBoundingClientRect().top):null,st:Math.round(root.scrollTop),
    btn:q?{t:(nb.textContent||'').trim(),l:q.left,r:q.right,top:r1(q.top),b:r1(q.bottom),h:q.height,cut:nb.scrollWidth>nb.clientWidth+1,hit:!!hit&&(hit===nb||nb.contains(hit)),x:q.left+q.width/2,y:q.top+q.height/2,overRow:over(q,aq),overTab:over(q,tq)}:null,vw:innerWidth,vh:innerHeight,row:aq?[r1(aq.top),r1(aq.bottom)]:null,
    cnt:([...document.querySelectorAll('span')].map(e=>(e.textContent||'').trim()).find(t=>/^\d+ (games?|of \d+)$/.test(t))||null)};});
// the Add games row's second line: the last leaf with words in the row's own button, whole or cut, and the button's height
const LINE=()=>{const t=[...document.querySelectorAll('button')].find(b=>/^Add games/.test((b.textContent||'').trim())&&b.getBoundingClientRect().height>0);if(!t)return null;const lf=[...t.querySelectorAll('span,div')].filter(e=>e.children.length===0&&(e.textContent||'').trim()&&(e.textContent||'').trim()!=='Add games').pop();if(!lf)return null;
  return {t:(lf.textContent||'').trim(),cut:lf.scrollWidth>lf.clientWidth,room:lf.clientWidth,need:lf.scrollWidth,h:Math.round(t.getBoundingClientRect().height*10)/10,over:/answered with an error|Couldn.t reach (Chess\.com|Lichess)\.|has no account called/.test(document.body.innerText||'')};};
const storedN=async(b)=>{const A=await L.acctGames(b.page);return ((A.map||{})['cc:'+ME]||[]).length;};
async function waitFor(b,fn,ms){const t0=Date.now();for(;;){const v=await fn();if(v)return v;if(Date.now()-t0>ms)return null;await b.settle(120);}}
const rowsUp=(b)=>waitFor(b,()=>b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="game-row"]')].some(r=>r.getBoundingClientRect().height>0)),12000);
const top=(b)=>b.page.evaluate(()=>{document.getElementById('root').scrollTop=0;});
let skew=0;const later=async(b)=>{skew+=6*MIN;await b.page.evaluate((s)=>localStorage.setItem('g436_skew',String(s)),skew);};
async function openReview(b,st){await b.home();await b.settle(400);const h=st.hits.length;st.hold=true;await b.tile('Review');await rowsUp(b);await waitFor(b,()=>st.hits.length>h&&st.wait.length>0,6000);}
async function landed(b,want){const r=await waitFor(b,async()=>(await storedN(b))>=want,12000);await b.settle(900);return !!r;}
const range=(a)=>a.length?+(Math.max(...a)-Math.min(...a)).toFixed(1):null;
L.run(async()=>{
  for(const g0 of GEOS){const geo=L.geoIs(g0,761,375)?'w761h375':g0;const gn=L.GEOS[geo].w+'x'+L.GEOS[geo].h;const T=gn+' TC-SP3-';
    const wheel=async(b,dy)=>{await b.page.mouse.move(Math.round(L.GEOS[geo].w*0.4),Math.round(L.GEOS[geo].h*(L.GEOS[geo].h<500?0.85:0.62)));await b.page.mouse.wheel(0,dy);/* on the cards: sideways 0.62 is under the new games button (220 to 264), which is fixed, and a browser scrolls nothing from there */await b.settle(500);};
    if(ONLY.includes('A')){skew=0;nNew=0;const st=newSt();const b=await L.launch(L.geoOpts({geo,dev:false,name:'g436a-'+geo,store:STORE()}));await stub(b,st);await b.open();
      // a, b: the first opening of the launch - his name is typed, so this fetch starts by itself and was the loud one
      st.hold=true;await b.page.evaluate(ARM);await b.tile('Review');const up=await rowsUp(b);await waitFor(b,()=>st.wait.length>0,6000);await b.settle(700);
      const a0=await now(b),h0={asked:st.hits.length,answered:st.answered,waiting:st.wait.length};
      L.say(!!up&&a0.n>0&&a0.first[0]===nameOf(MINE[0])&&h0.answered===0&&h0.waiting>0,T+'a DENOMINATOR the stored games are on the screen before any answer: '+a0.n+' cards, the first '+a0.first[0]+', with '+h0.waiting+' request waiting and '+h0.answered+' answered',{a0:a0.first,h0});
      const h=st.hits.length;release(st);await waitFor(b,()=>st.answered>=4,12000);await b.settle(1500);const fr=await stop(b);
      const dr=fr.filter(f=>f.y0!=null);const rg=range(dr.map(f=>f.y0));const said=dr.some(f=>/^Checking/.test(f.row||'')),after=(fr[fr.length-1]||{}).row||'';const pg=dr.filter(f=>f.pg).length;
      L.say(dr.length>0&&st.answered>=4&&rg<=0.5&&pg===0,T+'b the first card does not move from its first frame until after the answers: '+rg+'px over '+dr.length+' changes of the screen, a progress line above the list in '+pg+' of them ('+st.answered+' answers, nothing new)',{rg,ys:[...new Set(dr.map(f=>f.y0))].slice(0,8),answered:st.answered,h});
      L.say(said&&!/^Checking/.test(after),T+'b and the Add games row says it is checking while the answers are out, and not after ("'+after.slice(0,40)+'")',{said,rows:[...new Set(dr.map(f=>f.row))]});
      // c: down the list when three new games land
      await later(b);let base=await storedN(b);add(st,3);await openReview(b,st);await wheel(b,700);const c0=await now(b);release(st);const okc=await landed(b,base+3);const c1=await now(b);
      L.say(c0.st>300&&!!c0.mid&&c1.mid===c0.mid&&Math.abs(c1.midY-c0.midY)<=0.5&&c1.st===c0.st&&okc,T+'c '+c0.st+'px down the list, three new games arrive and the card in the middle of the screen is the same game in the same place ('+c0.mid+' at '+c0.midY+' -> '+c1.mid+' at '+c1.midY+'), the three stored ('+base+' -> '+(await storedN(b))+')',{before:[c0.mid,c0.midY,c0.st],after:[c1.mid,c1.midY,c1.st],stored:okc});
      // d: the button
      const B=c1.btn;const on=!!B&&B.l>=0&&B.r<=c1.vw&&B.top>=0&&B.b<=c1.vh&&B.h>=44&&!B.cut&&B.hit;let d1=null;
      if(B){await b.page.mouse.click(B.x,B.y);await b.settle(900);d1=await now(b);}
      const want3=st.extra.slice(-3).map(nameOf).reverse();
      L.say(on&&B.t==='3 new games',T+'d one button says so: "'+(B?B.t:'none')+'", '+(B?Math.round(B.b-B.top):0)+' tall, on the screen with its words whole and taking a tap ('+on+')',{B});
      L.say(!!d1&&d1.st===0&&d1.first.slice(0,3).join()===want3.join()&&!d1.btn,T+'d a tap on it goes to the top, the three new games are the first cards ('+(d1?d1.first.slice(0,3).join(', '):'-')+') and it is gone',{d1:d1&&[d1.st,d1.first,!!d1.btn],want3});
      // e: just off the top, and he scrolls back up himself
      await later(b);base=await storedN(b);add(st,2);await openReview(b,st);await top(b);await b.settle(200);await wheel(b,60);const e0=await now(b);release(st);await landed(b,base+2);const e1=await now(b),Q=e1.btn;await wheel(b,-3000);await b.settle(700);const e2=await now(b);
      const want2=st.extra.slice(-2).map(nameOf).reverse();
      L.say(e0.st>2&&e0.st<=61&&e1.first[0]===e0.first[0]&&Math.abs(e1.y0-e0.y0)<=0.5&&!!Q&&Q.t==='2 new games'&&!Q.overRow&&!Q.overTab&&Q.hit&&Q.top>=e1.y0-1&&Q.top<=e1.y0+60,T+'e '+e0.st+'px down, two more arrive: the first card stays ('+e1.first[0]+' at '+e0.y0+' -> '+e1.y0+') and the button stands over the list\'s top edge ('+(Q?Q.top+'..'+Q.b:'-')+'), clear of the Add games row ('+(e1.row||[]).join('..')+') and the tab bar',{e0:[e0.first[0],e0.y0,e0.st],e1:[e1.first[0],e1.y0],Q});
      L.say(e2.st===0&&e2.first.slice(0,2).join()===want2.join()&&!e2.btn,T+'e he scrolls back to the top himself: they are the first cards ('+e2.first.slice(0,2).join(', ')+') and the button is gone',{e2:[e2.first,e2.st,!!e2.btn],want2});
      // m: a search finds a game that is waiting
      await later(b);base=await storedN(b);add(st,2);await openReview(b,st);await top(b);await wheel(b,700);release(st);await landed(b,base+2);const m1=await now(b);const wantM=nameOf(st.extra[st.extra.length-1]);
      let m2=null;try{const sb=b.page.locator('input[aria-label="Filter by player name"]').first();await sb.fill(wantM);await b.settle(700);m2=await b.page.evaluate(()=>({names:[...document.querySelectorAll('[data-ct="game-row"]')].map(r=>{const o=r.querySelector('[data-ct="game-opp"]');return o?o.textContent:null;}),empty:/No games match/.test(document.body.innerText||'')}));await sb.fill('');await b.settle(500);}catch(e){L.note('search: '+String(e).slice(0,120));}
      L.say(!!m1.btn&&!!m2&&m2.names.length===1&&m2.names[0]===wantM&&!m2.empty,T+'m two more wait ('+(m1.btn?m1.btn.t:'no button')+') and a search for one of them, '+wantM+', finds it ('+(m2?m2.names.slice(0,3).join(', '):'-')+')',{m1:m1.btn&&m1.btn.t,m2,wantM});
      // m: and one he is already searching for
      await later(b);base=await storedN(b);add(st,1);await top(b);await openReview(b,st);const wantR=nameOf(st.extra[st.extra.length-1]);const seen=()=>b.page.evaluate(()=>({names:[...document.querySelectorAll('[data-ct="game-row"]')].map(r=>{const o=r.querySelector('[data-ct="game-opp"]');return o?o.textContent:null;}),empty:/No games match/.test(document.body.innerText||'')}));
      let s1=null,s2=null;try{const sb=b.page.locator('input[aria-label="Filter by player name"]').first();await sb.fill(wantR);await b.settle(600);s1=await seen();release(st);await landed(b,base+1);s2=await seen();await sb.fill('');await b.settle(500);}catch(e){L.note('search first: '+String(e).slice(0,120));}
      L.say(!!s1&&s1.names.length===0&&s1.empty&&!!s2&&s2.names.join()===wantR,T+'m he searches for '+wantR+' before it has come in ('+(s1&&s1.empty?'no games match':'-')+') and it comes straight in ('+(s2&&s2.names.join(', '))+')',{s1,s2,wantR});
      // o: a search he has typed keeps its place
      await later(b);base=await storedN(b);add(st,1);await top(b);await openReview(b,st);await top(b);let o1=null,o2=null,v2=null;const wantO=nameOf(st.extra[st.extra.length-1]);
      try{const sb=b.page.locator('input[aria-label="Filter by player name"]').first();await sb.fill('miopp');await b.settle(500);await wheel(b,700);release(st);await landed(b,base+1);o1=await now(b);if(o1.btn){await b.page.mouse.click(o1.btn.x,o1.btn.y);await b.settle(900);}o2=await now(b);v2=await sb.inputValue();await sb.fill('');await b.settle(500);}catch(e){L.note('search place: '+String(e).slice(0,120));}
      L.say(!!o1&&!!o1.btn&&o1.btn.t==='1 new game'&&!!o2&&o2.st===0&&o2.first[0]===wantO&&v2==='miopp'&&/ of /.test(o2.cnt||''),T+'o with a search typed a new game it matches waits ('+(o1&&o1.btn?o1.btn.t:'no button')+'); after the tap it is first ('+(o2&&o2.first[0])+') and his words are still in the box ("'+v2+'", '+(o2&&o2.cnt)+')',{o1:o1&&o1.btn&&o1.btn.t,o2:o2&&[o2.first[0],o2.st,o2.cnt],wantO});
      // f: a finger down on a card at the top
      await later(b);base=await storedN(b);add(st,1);await openReview(b,st);await top(b);await b.settle(300);
      const p=await b.page.evaluate(()=>{const lim=innerHeight-60;for(const r of document.querySelectorAll('[data-ct="game-row"]')){const q=r.getBoundingClientRect();if(q.height>0&&q.top<lim-24){const o=r.querySelector('[data-ct="game-opp"]');return {x:q.left+30,y:Math.min(q.top+16,lim-8),k:o?o.textContent:null};}}return null;});
      const under=()=>b.page.evaluate((p)=>{const el=document.elementFromPoint(p.x,p.y);const r=el&&el.closest&&el.closest('[data-ct="game-row"]');const o=r&&r.querySelector('[data-ct="game-opp"]');return o?o.textContent:null;},p);
      let u1=null,f2=null,f1=null;if(p){await b.page.mouse.move(p.x,p.y);await b.page.mouse.down();release(st);await landed(b,base+1);u1=await under();f1=await now(b);await b.page.mouse.move(2,2);await b.page.mouse.up();await b.settle(1200);f2=await now(b);}
      const wantF=nameOf(st.extra[st.extra.length-1]);
      L.say(!!p&&u1===p.k&&!!f2&&f2.first[0]===wantF,T+'f at the top with a finger down on '+(p&&p.k)+' the card under it is still '+u1+' after a new game was stored; it lifts and the new game goes in ('+(f2&&f2.first[0])+')',{p,u1,held:f1&&f1.first[0],after:f2&&f2.first.slice(0,2),wantF});
      // g: at the top, nothing down
      await later(b);base=await storedN(b);add(st,1);await openReview(b,st);await top(b);await b.settle(300);const g1=await now(b);release(st);await landed(b,base+1);const g2=await now(b);const wantG=nameOf(st.extra[st.extra.length-1]);
      L.say(g1.first[0]!==wantG&&g2.first[0]===wantG&&!g2.btn,T+'g at the top with nothing down a new game goes in by itself ('+g1.first[0]+' -> '+g2.first[0]+')',{g1:g1.first[0],g2:g2.first.slice(0,2),wantG});
      L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'z zero app errors (block A)',b.errs.slice(0,3));await b.close();}
    if(ONLY.includes('B')&&geo!=='w761h375'){skew=0;nNew=0;const G=L.GEOS[geo],BIG={width:Math.round(G.w/1.25),height:Math.round(G.h/1.25)},OWN={width:G.w,height:G.h};const st=newSt({fail:true,hold:true});const b=await L.launch(L.geoOpts({geo,dev:false,name:'g436b-'+geo,store:STORE()}));await stub(b,st);await b.open();
      const at=async(z)=>{await b.page.setViewportSize(z);await b.settle(500);return b.page.evaluate(LINE);};const both=async()=>{const big=await at(BIG),own=await at(OWN);return {own,big};};
      const y=(fr)=>range(fr.filter(f=>f.y0!=null).map(f=>f.y0)),ys=(fr)=>[...new Set(fr.filter(f=>f.y0!=null).map(f=>f.y0))].slice(0,6);
      // q and h: nobody can be reached, on the first opening of the launch (the fetch of the name in the box was the loud one, with an error card)
      await b.tile('Review');await rowsUp(b);await waitFor(b,()=>st.wait.length>0,6000);await b.settle(500);const q1=await both();
      await b.page.evaluate(ARM);await b.settle(300);release(st);await waitFor(b,()=>st.answered>=2,8000);await b.settle(1500);const fr1=await stop(b);const h1=await both();
      L.say(!!q1.own&&!!q1.big&&/^Checking/.test(q1.own.t)&&/^Checking/.test(q1.big.t)&&!q1.own.cut&&!q1.big.cut,T+'q the row says it is checking in whole words: "'+(q1.own&&q1.own.t)+'" ('+(q1.own&&q1.own.need)+' of '+(q1.own&&q1.own.room)+'), at 125% text "'+(q1.big&&q1.big.t)+'" ('+(q1.big&&q1.big.need)+' of '+(q1.big&&q1.big.room)+')',q1);
      L.say(st.answered>=2&&fr1.length>0&&y(fr1)<=0.5&&!!h1.own&&/^(Could not look for new games|Couldn.t check)$/.test(h1.own.t)&&!h1.own.over,T+'h none of his accounts can be reached: the first card does not move ('+y(fr1)+'px over '+fr1.length+' changes of the screen), nothing is drawn above the list and the row says "'+(h1.own&&h1.own.t)+'"',{h1,ys:ys(fr1),answered:st.answered});
      // p: the next visit, his account answers and the followed one cannot be reached; the one after does not repeat it
      await later(b);st.fail=FO;await b.home();await b.settle(300);st.hold=true;await b.page.evaluate(ARM);await b.tile('Review');await rowsUp(b);await waitFor(b,()=>st.wait.length>0,6000);await b.settle(500);const a2=st.answered;release(st);await waitFor(b,()=>st.answered>=a2+3,8000);await b.settle(1500);const fr2=await stop(b);const p1=await both();
      L.say(fr2.length>0&&y(fr2)<=0.5&&!!p1.own&&/(gatefollow|1 not reached)$/.test(p1.own.t)&&!p1.own.over,T+'p his account answers and the followed one cannot be reached: the first card does not move ('+y(fr2)+'px) and the row says so ("'+(p1.own&&p1.own.t)+'")',{p1,ys:ys(fr2),answered:st.answered-a2});
      await later(b);const h2=st.hits.length;await openReview(b,st);const during=await b.page.evaluate(LINE);release(st);await waitFor(b,()=>st.hits.length>=h2+3&&st.answered>=st.hits.length,8000);await b.settle(1500);const p2=await b.page.evaluate(LINE);
      L.say(!!during&&/^Checking/.test(during.t)&&!!p2&&/^From Chess\.com or Lichess/.test(p2.t),T+'p the next visit asks again ("'+(during&&during.t)+'") and does not repeat it: the row\'s usual line is back ("'+(p2&&p2.t)+'")',{during,p2,asked:st.hits.length-h2});
      const all=[h1,p1];const H=[q1.own,h1.own,p1.own,p2].map(x=>x&&x.h);
      L.say(all.every(x=>!!x.own&&!!x.big&&!x.own.cut&&!x.big.cut&&/check|reach|look for new games/.test(x.big.t))&&new Set(H).size===1,T+'q both are whole words, at 125% text too ("'+all.map(x=>x.big&&x.big.t).join('", "')+'"), and the row is '+H[0]+' tall whatever it says',{h1,p1,H});
      L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'z zero app errors (block B)',b.errs.slice(0,3));await b.close();}
  }
  if(ONLY.includes('C')){skew=0;const T='375x761 TC-SP3-';const st=newSt();const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g436c',store:STORE()}));await stub(b,st);await b.open();await b.settle(2500);
    const cnt=()=>b.page.evaluate(()=>window.__g436pgn);const n0=await cnt();await b.tile('Review');const up=await rowsUp(b);await waitFor(b,()=>st.answered>=4,12000);await b.settle(2000);const n1=await cnt(),early=await b.page.evaluate(()=>window.__g436early?window.__g436early.size:0);
    /* the third box over the list counts his trouble spots since batch 18 (question 309, his answer of 24 Dec): the games are read for it behind the list that stands, a few milliseconds at a time, and kept */
    L.say(!!up&&st.answered>=4&&n0===0&&n1>0&&early<=1,T+'i opening Review and a refresh of both accounts that brings nothing: before the list stands no stored game is read through but one ('+early+'), the newest from before this week, for the line Your week is ready (HM25); the rest is read behind it ('+(n1-n0)+' reads, '+(MINE.length+FOLL.length)+' games stored, '+st.answered+' answers)',{n0,n1,early,answered:st.answered});
    await b.home();await b.settle(400);await b.tile('Review');const up2=await rowsUp(b);await b.settle(2500);const n1b=await cnt();
    L.say(!!up2&&n1b===n1,T+'i opened a second time it reads none of them again ('+n1+' reads, then '+n1b+')',{n1,n1b});
    // Home's coach line (its mortar board) opens the coach's sheet, whose 'Train your openings' row opens the page the figures are for (gates 248 and 425's way in)
    const train=async()=>{try{await b.home();await b.settle(400);await b.page.locator('button',{hasText:/^\u{1F393}/u}).first().click({timeout:4000});await b.settle(800);await b.tapText(/^Train your openings$/);await b.settle(1500);return await b.page.evaluate(()=>document.body.innerText||'');}catch(e){L.note('train page: '+String(e).slice(0,160));return '';}};
    const based=(t)=>(t.match(/Based on (\d+) of your games/)||[])[1];
    const tx=await train();const n2=await cnt();const m=based(tx);
    L.say(m!=null&&+m>=MINE.length&&n1>0&&/Philidor/i.test(tx),T+'j DENOMINATOR the Train page still has its figures from his games: based on '+m+' of them, the opening they all play named ('+/Philidor/i.test(tx)+'), '+(n2-n1)+' reads of a PGN to work them out',{m,reads:n2-n1});
    // j: and the games that wait behind the list's button are in them
    await later(b);nNew=0;const base=await storedN(b);add(st,2);await openReview(b,st);await b.page.mouse.move(150,470);await b.page.mouse.wheel(0,700);await b.settle(500);release(st);await landed(b,base+2);const w1=await now(b);const m2=based(await train());
    L.say(!!w1.btn&&w1.btn.t==='2 new games'&&m!=null&&+m2===+m+2,T+'j with two more waiting in the list ("'+(w1.btn?w1.btn.t:'no button')+'") the Train page counts them too ('+m+' -> '+m2+')',{btn:w1.btn&&w1.btn.t,m,m2});
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'z zero app errors (block C)',b.errs.slice(0,3));await b.close();}
  if(ONLY.includes('D')){const T='375x761 TC-SP3-';nNew=0;skew=SEP(22,12)-Date.now();   // the app's clock: noon UTC on 22 September 2026, two days after his newest stored game
    const st=newSt();const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g436d',store:Object.assign(STORE(),{g436_skew:String(skew)})}));await stub(b,st);await b.open();
    const round=async(n)=>{st.asked=[];const base=await storedN(b);if(n)add(st,n);await b.home();await b.settle(400);await b.tile('Review');await rowsUp(b);await waitFor(b,()=>st.asked.some(x=>x.startsWith(FO+' ')),12000);await waitFor(b,async()=>(await storedN(b))>=base+(n||0),8000);await b.settle(1500);
      return {me:st.asked.filter(x=>x.startsWith(ME+' ')).map(x=>x.slice(ME.length+1)),fo:st.asked.filter(x=>x.startsWith(FO+' ')).map(x=>x.slice(FO.length+1)),added:(await storedN(b))-base};};
    const k1=await round(0);await later(b);const k2=await round(1);
    L.say(k1.me.join()==='2026/09'&&k1.fo.join()==='2026/09'&&k1.added===0,T+'k with his newest stored game of this month, opening Review asks each account for this month and nothing else ('+ME+': '+k1.me.join(', ')+'; '+FO+': '+k1.fo.join(', ')+')',k1);
    L.say(k2.me.join()==='2026/09'&&k2.added===1,T+'k and a new game in it still comes in ('+k2.me.join(', ')+', '+k2.added+' added)',k2);
    st.noDirect=true;await later(b);const l1=await round(1);st.noDirect=false;
    L.say(l1.me.join()==='2026/09,archives,2026/09'&&l1.added===1,T+'l when that month does not answer, the refresh goes through the index and the new game still comes in ('+l1.me.join(', ')+', '+l1.added+' added)',l1);
    st.noDirect='empty';await later(b);const l3=await round(1);st.noDirect=false;
    L.say(l3.me.join()==='2026/09,archives,2026/09'&&l3.added===1,T+'l and the same when that month answers with no games in it ('+l3.me.join(', ')+', '+l3.added+' added)',l3);
    // a month the last walk could not read is on record ('+gap'): this month alone would leave it missing for good
    await later(b);await b.page.evaluate((me)=>localStorage.setItem('ct_acctcap',JSON.stringify({[me]:'months+gap','cc:gatefollow':'all'})),'cc:'+ME);await b.open();const l4=await round(0);
    L.say(l4.me[0]==='archives'&&l4.me.includes('2026/08'),T+'l and with a month missing on record the whole walk is made, the index first ('+l4.me.join(', ')+')',l4);
    skew=Date.UTC(2026,9,1,6,0,0)-Date.now();await b.page.evaluate((s)=>localStorage.setItem('g436_skew',String(s)),skew);const l2=await round(0);
    L.say(l2.me[0]==='archives'&&l2.me.includes('2026/09'),T+'l at six in the morning on 1 October the index is asked first ('+l2.me.join(', ')+')',l2);
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'z zero app errors (block D)',b.errs.slice(0,3));await b.close();}
  if(ONLY.includes('E')){skew=0;nNew=0;const T='375x761 TC-SP3-';const st=newSt();const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g436e',store:STORE()}));await stub(b,st);await b.open();
    let r0=null,r1=null,base=0,ok=true;try{base=await storedN(b);add(st,2);st.hold=true;await b.tile('Review');await rowsUp(b);await waitFor(b,()=>st.wait.length>0,6000);await b.page.mouse.move(150,470);await b.page.mouse.wheel(0,900);await b.settle(700);r0=await now(b);
      await b.page.mouse.click(150,Math.round(r0.midY+16));await b.settle(600);release(st);await landed(b,base+2);await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});await b.settle(1000);await b.tapText(/^‹ Back to games$/,{wait:1200});await b.settle(700);r1=await now(b);}catch(e){ok=false;L.note('a game open: '+String(e).slice(0,160));}
    L.say(ok&&!!r0&&!!r1&&r0.st>300&&Math.abs(r1.st-r0.st)<=2&&r1.mid===r0.mid&&Math.abs(r1.midY-r0.midY)<=2&&!!r1.btn&&r1.btn.t==='2 new games'&&(await storedN(b))===base+2,T+'n two new games arrive while '+(r0&&r0.mid)+' is under review: back at the list it is where he left it ('+(r0&&r0.st)+' -> '+(r1&&r1.st)+', '+(r0&&r0.midY)+' -> '+(r1&&r1.midY)+') and the button says "'+(r1&&r1.btn?r1.btn.t:'none')+'"',{r0:r0&&[r0.mid,r0.midY,r0.st],r1:r1&&[r1.mid,r1.midY,r1.st,r1.btn&&r1.btn.t]});
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'z zero app errors (block E)',b.errs.slice(0,3));await b.close();}
  if(ONLY.includes('F')){skew=0;nNew=0;const T='375x761 TC-SP3-';const st=newSt({older:Array.from({length:5},(_,i)=>mk(ME,900+i,Date.UTC(2026,7,6-i,12,0,0)))});   // five games from early August that the phone does not hold
    const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g436f',store:Object.assign(STORE(),{ct_acctcap:{['cc:'+ME]:'months',['cc:'+FO]:'all'}})}));await stub(b,st);await b.open();
    const lastK=nameOf(MINE[MINE.length-1]);const end=()=>b.page.evaluate((k)=>{const nm=(r)=>{const o=r&&r.querySelector('[data-ct="game-opp"]');return o?o.textContent:null;};const rs=[...document.querySelectorAll('[data-ct="game-row"]')];const i=rs.findIndex(r=>nm(r)===k);
      const lb=[...document.querySelectorAll('button')].find(x=>/^Load older games$/.test((x.textContent||'').trim()));const q=lb&&lb.getBoundingClientRect();
      return {n:rs.length,y:i<0?null:Math.round(rs[i].getBoundingClientRect().top*10)/10,next:rs.slice(i+1,i+6).map(nm),vh:innerHeight,lb:q?{x:q.left+q.width/2,y:q.top+q.height/2}:null};},lastK);
    const base=await storedN(b);add(st,2);await openReview(b,st);await b.page.mouse.move(150,470);for(let k=0;k<3;k++){await b.page.mouse.wheel(0,60000);await b.settle(500);}release(st);await landed(b,base+2);const e0=await end(),w0=await now(b);
    await b.page.evaluate(ARM);await b.settle(200);if(e0.lb)await b.page.mouse.click(e0.lb.x,e0.lb.y);await landed(b,base+7);const fr=await stop(b);const e1=await end(),w1=await now(b);const rg=range(fr.filter(f=>f.y0!=null).map(f=>f.y0));
    L.say(!!e0.lb&&e0.y!=null&&e0.y>0&&e0.y<e0.vh&&!!w0.btn&&w0.btn.t==='2 new games'&&e1.y===e0.y&&rg<=0.5,T+'r at the end of the list with '+(w0.btn?w0.btn.t:'no new games')+' waiting he taps Load older games: the last card he had, '+lastK+', stays where it is ('+e0.y+' -> '+e1.y+') and no card moves while they load ('+rg+'px over '+fr.length+' changes of the screen)',{e0,rg,ys:[...new Set(fr.map(f=>f.y0))].slice(0,6)});
    L.say(e1.next.join()===st.older.map(nameOf).join()&&!!w1.btn&&w1.btn.t==='2 new games'&&(await storedN(b))===base+7,T+'r the five older games follow it ('+e1.next.slice(0,3).join(', ')+' ...) and the new ones still wait ("'+(w1.btn?w1.btn.t:'none')+'")',{next:e1.next,btn:w1.btn&&w1.btn.t,n:[e0.n,e1.n]});
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'z zero app errors (block F)',b.errs.slice(0,3));await b.close();}
});
