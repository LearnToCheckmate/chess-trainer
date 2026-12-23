'use strict';
// GEOMETRY [batch 18 B1, SP3]: his phone (kunal761, 375x761, R19), the narrowest named screen (se, 320x568) and his phone turned (w761h375).
// INPUT SPACE: VISITS two listed Chess.com accounts with games stored, his name typed in the box, five openings of Review in one launch with the
//   answers held back until the gate lets them go (so what is on the screen BEFORE the network answers is read, not raced), and one launch whose
//   first answer is an error. NEVER VISITS: a Lichess account (the same acctStore and mergeGames), the signed-in sync path, a real network, a real
//   finger (the press is the mouse's; the app reads touch and mouse the same way), his phone.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing asserted reads an engine number.
// gates/regress/435-review-list-holds-still-when-a-refresh-lands.js - OPENING REVIEW DRAWS THE GAMES ALREADY ON THE PHONE BEFORE ANY ANSWER
// COMES, AND NOTHING HE IS READING MOVES WHEN THE ANSWER DOES. TC-SP3-a..j.
//
// WHY [batch 18 SP3; jobs/review-entry-costs-seven-requests-and-623kb-with-no-progress-shown-2026-09-29]: since RV48 every opening of Review asks
// for new games, and the answer lands seconds after he has started to read. Measured on the tree before (bundle ac28534aade9): his name in the box,
// the whole list went down by a progress line as Review opened and back up when the answer came; further down the list, ten new games moved
// every row under his finger, so a tap opened another game; and the opening moves of every stored game were read through before the list could
// draw and again twice for each account refreshed, for the Train page, which was not on the screen.
// THE NETWORK IS STUBBED: api.chess.com answers an index (2026/08, 2026/09) and Sep's games; nothing leaves the container. THE ANSWERS ARE HELD
// until the gate releases them. THE CLOCK IS DRIVEN: localStorage 'g435_skew' ms is added to Date.now, so '6 minutes later' is one write.
// EVERY FRAME IS READ: a requestAnimationFrame loop started before the tap keeps the first card's place, the card in the middle of the screen, the
// words on the Add games row and the progress line. A card is named by its opponent, and each seeded game has its own.
//  TC-SP3-a DENOMINATOR the stored games are on the screen while not one answer has been given (the requests are waiting at the stub).
//  TC-SP3-b the first card does not move from the first frame that draws it until after the answers (nothing new in them), no progress line comes
//           or goes above the list, and the Add games row's own second line says 'Checking for new games' while the answers are out and not after.
//  TC-SP3-c scrolled down, new games arrive: the card in the middle of the screen is the same game in the same place, and the new games are stored.
//  TC-SP3-d they are announced by one button naming how many, on the screen, 44 tall at least, its words whole; one tap goes to the top and
//           they are the first cards.
//  TC-SP3-e scrolled down again, more arrive, and he scrolls back to the top himself: they go in without a tap and the button is gone.
//  TC-SP3-m two more are waiting while he is down the list and he types one of their names in the search box: the search finds it (a game that waits
//           is never one the list says he does not have).
//  TC-SP3-f at the top with a finger down on a card: the card under it is the same game until it lifts, then the new game goes in.
//  TC-SP3-g at the top with no finger down: the new game goes in at the top by itself.
//  TC-SP3-h the check fails (the site answers 503): the first card does not move, and the Add games row says it could not check.
//  TC-SP3-i opening Review, and a refresh that brings nothing, read no stored game's PGN through (counted as String.replace calls on one).
//  TC-SP3-j DENOMINATOR for i: the Train page, which prints the figures that reading is for, still has them from his stored games.
//  TC-SP3-k when the newest stored game is of this month, a refresh asks each account for this month and nothing else (one request, no index of
//           months), and a new game in it still comes in.
//  TC-SP3-l when that month does not answer, the refresh goes through the index as before and the new game still comes in; and two days either side
//           of a month's end the index is asked first, because the month before can still hold something new.
//  and zero app errors.
// CT_G435_GEOS=kunal761,se,w761h375 narrows a run, CT_G435_ONLY=A,B,C,D runs some blocks (A: a-g, B: h, C: i and j, D: k and l; a subset is never
// the whole gate).
const L=require('../lib');
const GEOS=(process.env.CT_G435_GEOS||'kunal761,se,w761h375').split(','),ONLY=(process.env.CT_G435_ONLY||'A,B,C,D').split(',');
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
  await b.ctx.addInitScript(()=>{try{const n=Date.now.bind(Date);Date.now=()=>n()+(+localStorage.getItem('g435_skew')||0);
    // the PGNs read through: a String.replace called on a whole stored game (its text starts with the first tag)
    window.__g435pgn=0;const rp=String.prototype.replace;String.prototype.replace=function(a,c){if(this.length>200&&this.charCodeAt(0)===91&&this.startsWith('[Event '))window.__g435pgn++;return rp.call(this,a,c);};}catch(e){}});
  await b.ctx.route(/api\.chess\.com/,(route)=>{const u=route.request().url();const who=((u.match(/player\/([^/]+)\//)||[])[1]||'').toLowerCase();st.hits.push(who);st.asked.push(who+' '+(u.split('/games/')[1]||'?'));
    const answer=()=>{st.answered++;if(st.fail)return route.fulfill({status:503,contentType:'application/json',body:'{}'}).catch(()=>{});
      if(/\/games\/archives$/.test(u))return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({archives:['2026/08','2026/09'].map(m=>'https://api.chess.com/pub/player/'+who+'/games/'+m)})}).catch(()=>{});
      const m=u.match(/games\/(\d{4})\/(\d{2})$/);if(m&&st.noDirect&&st.asked.indexOf(who+' archives')<0)return route.fulfill({status:404,contentType:'application/json',body:'{}'}).catch(()=>{});
      const all=(who===ME?MINE:FOLL).concat(who===ME?st.extra:[]);
      const games=m?all.filter(g=>{const d=new Date(g.date);return d.getUTCFullYear()===+m[1]&&d.getUTCMonth()+1===+m[2];}).map(api):[];
      return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({games})}).catch(()=>{});};
    if(st.hold)st.wait.push(answer);else answer();});
}
const newSt=(o)=>Object.assign({hold:false,wait:[],hits:[],asked:[],answered:0,extra:[],fail:false,noDirect:false},o||{});
const release=(st)=>{st.hold=false;const w=st.wait.splice(0);w.forEach(f=>f());};
let nNew=0;const add=(st,n)=>{const o=[];for(let i=0;i<n;i++){const g=mk(ME,1000+nNew,SEP(21,1)+nNew*30*MIN);nNew++;st.extra.push(g);o.push(g);}return o;};
const nameOf=(g)=>g.black;
// ── the frames ──
const ARM=()=>{const R=window.__g435={fr:[],on:true};let last='';
  const card=(r)=>{const o=r&&r.querySelector('[data-ct="game-opp"]');return o?o.textContent:null;};
  const read=()=>{const rs=document.querySelectorAll('[data-ct="game-row"]');let a=null;for(const r of rs){const q=r.getBoundingClientRect();if(q.height>0){a={k:card(r),y:Math.round(q.top*10)/10};break;}}
    const el=document.elementFromPoint(Math.round(innerWidth*0.4),Math.round(innerHeight*0.62));const m=el&&el.closest&&el.closest('[data-ct="game-row"]');
    const row=[...document.querySelectorAll('button')].find(b=>/^Add games/.test((b.textContent||'').trim())&&b.getBoundingClientRect().height>0);const pg=document.querySelector('[data-ct="cc-progress"]');
    return {n:rs.length,k0:a&&a.k,y0:a&&a.y,mk:card(m),my:m?Math.round(m.getBoundingClientRect().top*10)/10:null,row:row?(row.textContent||'').trim().replace(/^Add games/,''):null,pg:!!(pg&&pg.getBoundingClientRect().height>0),st:Math.round(document.getElementById('root').scrollTop)};};
  const f=()=>{if(!R.on)return;try{const o=read();const s=JSON.stringify(o);if(s!==last){last=s;o.t=Math.round(performance.now());R.fr.push(o);}}catch(e){}requestAnimationFrame(f);};requestAnimationFrame(f);};
const frames=(b)=>b.page.evaluate(()=>{const R=window.__g435;if(!R)return [];return R.fr;});
const stop=(b)=>b.page.evaluate(()=>{const R=window.__g435;if(!R)return [];R.on=false;return R.fr;});
const now=(b)=>b.page.evaluate(()=>{const card=(r)=>{const o=r&&r.querySelector('[data-ct="game-opp"]');return o?o.textContent:null;};const rs=[...document.querySelectorAll('[data-ct="game-row"]')].filter(r=>r.getBoundingClientRect().height>0);
  const el=document.elementFromPoint(Math.round(innerWidth*0.4),Math.round(innerHeight*0.62));const m=el&&el.closest&&el.closest('[data-ct="game-row"]');
  // the button is found by its words, not by a hook this job added
  const nb=[...document.querySelectorAll('button')].find(x=>/^\d+ new games?$/.test((x.textContent||'').trim())&&x.getBoundingClientRect().height>0);const q=nb&&nb.getBoundingClientRect();const hit=q&&document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
  const root=document.getElementById('root');
  return {first:rs.slice(0,4).map(card),n:rs.length,mid:card(m),midY:m?Math.round(m.getBoundingClientRect().top*10)/10:null,st:Math.round(root.scrollTop),
    btn:q?{t:(nb.textContent||'').trim(),l:q.left,r:q.right,top:q.top,b:q.bottom,h:q.height,cut:nb.scrollWidth>nb.clientWidth+1,hit:!!hit&&(hit===nb||nb.contains(hit)),x:q.left+q.width/2,y:q.top+q.height/2}:null,vw:innerWidth,vh:innerHeight,
    cnt:([...document.querySelectorAll('span')].map(e=>(e.textContent||'').trim()).find(t=>/^\d+ (loaded|of \d+)$/.test(t))||null)};});
const storedN=async(b)=>{const A=await L.acctGames(b.page);return ((A.map||{})['cc:'+ME]||[]).length;};
async function waitFor(b,fn,ms){const t0=Date.now();for(;;){const v=await fn();if(v)return v;if(Date.now()-t0>ms)return null;await b.settle(120);}}
const rowsUp=(b)=>waitFor(b,()=>b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="game-row"]')].some(r=>r.getBoundingClientRect().height>0)),12000);
let skew=0;const later=async(b)=>{skew+=6*MIN;await b.page.evaluate((s)=>localStorage.setItem('g435_skew',String(s)),skew);};
async function openReview(b,st){await b.home();await b.settle(400);const h=st.hits.length;st.hold=true;await b.tile('Review');await rowsUp(b);await waitFor(b,()=>st.hits.length>h&&st.wait.length>0,6000);}
async function landed(b,want){const r=await waitFor(b,async()=>(await storedN(b))>=want,12000);await b.settle(900);return !!r;}
const range=(a)=>a.length?+(Math.max(...a)-Math.min(...a)).toFixed(1):null;
L.run(async()=>{
  for(const g0 of GEOS){const geo=L.geoIs(g0,761,375)?'w761h375':g0;const gn=L.GEOS[geo].w+'x'+L.GEOS[geo].h;const T=gn+' TC-SP3-';
    const wheel=async(b,dy)=>{await b.page.mouse.move(Math.round(L.GEOS[geo].w*0.4),Math.round(L.GEOS[geo].h*0.62));await b.page.mouse.wheel(0,dy);await b.settle(500);};
    if(ONLY.includes('A')){skew=0;nNew=0;const st=newSt();const b=await L.launch(L.geoOpts({geo,dev:false,name:'g435a-'+geo,store:STORE()}));await stub(b,st);await b.open();
      // a, b: the first opening of the launch - his name is typed, so this fetch starts by itself and was the loud one
      st.hold=true;await b.page.evaluate(ARM);await b.tile('Review');const up=await rowsUp(b);await waitFor(b,()=>st.wait.length>0,6000);await b.settle(700);
      const a0=await now(b),h0={asked:st.hits.length,answered:st.answered,waiting:st.wait.length};
      L.say(!!up&&a0.n>0&&a0.first[0]===nameOf(MINE[0])&&h0.answered===0&&h0.waiting>0,T+'a DENOMINATOR the stored games are on the screen before any answer: '+a0.n+' cards, the first '+a0.first[0]+', with '+h0.waiting+' request waiting and '+h0.answered+' answered',{a0:a0.first,h0});
      const h=st.hits.length;release(st);await waitFor(b,()=>st.answered>=4,12000);await b.settle(1500);const fr=await stop(b);
      const dr=fr.filter(f=>f.y0!=null);const rg=range(dr.map(f=>f.y0));const said=dr.some(f=>/^Checking for new games/.test(f.row||'')),after=(fr[fr.length-1]||{}).row||'';const pg=dr.filter(f=>f.pg).length;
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
      // e: he scrolls back up himself
      await later(b);base=await storedN(b);add(st,2);await openReview(b,st);await b.page.evaluate(()=>{document.getElementById('root').scrollTop=0;});await wheel(b,700);const e0=await now(b);release(st);await landed(b,base+2);const e1=await now(b);await wheel(b,-3000);await b.settle(700);const e2=await now(b);
      const want2=st.extra.slice(-2).map(nameOf).reverse();
      L.say(e0.st>300&&e1.mid===e0.mid&&!!e1.btn&&e2.st===0&&e2.first.slice(0,2).join()===want2.join()&&!e2.btn,T+'e two more arrive while he is down the list ('+(e1.btn?e1.btn.t:'no button')+'); he scrolls back to the top himself and they are the first cards ('+e2.first.slice(0,2).join(', ')+'), the button gone',{e0:[e0.mid,e0.st],e1:[e1.mid,e1.btn&&e1.btn.t],e2:[e2.first,e2.st,!!e2.btn],want2});
      // m: a search finds a game that is waiting
      await later(b);base=await storedN(b);add(st,2);await openReview(b,st);await b.page.evaluate(()=>{document.getElementById('root').scrollTop=0;});await wheel(b,700);release(st);await landed(b,base+2);const m1=await now(b);const wantM=nameOf(st.extra[st.extra.length-1]);
      let m2=null;try{const sb=b.page.locator('input[aria-label="Filter by player name"]').first();await sb.fill(wantM);await b.settle(700);m2=await b.page.evaluate(()=>({names:[...document.querySelectorAll('[data-ct="game-row"]')].map(r=>{const o=r.querySelector('[data-ct="game-opp"]');return o?o.textContent:null;}),empty:/No games match/.test(document.body.innerText||'')}));await sb.fill('');await b.settle(500);}catch(e){L.note('search: '+String(e).slice(0,120));}
      L.say(!!m1.btn&&!!m2&&m2.names.length===1&&m2.names[0]===wantM&&!m2.empty,T+'m two more wait ('+(m1.btn?m1.btn.t:'no button')+') and a search for one of them, '+wantM+', finds it ('+(m2?m2.names.slice(0,3).join(', '):'-')+')',{m1:m1.btn&&m1.btn.t,m2,wantM});
      // f: a finger down on a card at the top
      await later(b);base=await storedN(b);add(st,1);await openReview(b,st);await b.page.evaluate(()=>{document.getElementById('root').scrollTop=0;});await b.settle(300);
      const p=await b.page.evaluate(()=>{const lim=innerHeight-60;for(const r of document.querySelectorAll('[data-ct="game-row"]')){const q=r.getBoundingClientRect();if(q.height>0&&q.top<lim-24){const o=r.querySelector('[data-ct="game-opp"]');return {x:q.left+30,y:Math.min(q.top+16,lim-8),k:o?o.textContent:null};}}return null;});
      const under=()=>b.page.evaluate((p)=>{const el=document.elementFromPoint(p.x,p.y);const r=el&&el.closest&&el.closest('[data-ct="game-row"]');const o=r&&r.querySelector('[data-ct="game-opp"]');return o?o.textContent:null;},p);
      let u1=null,f2=null,f1=null;if(p){await b.page.mouse.move(p.x,p.y);await b.page.mouse.down();release(st);await landed(b,base+1);u1=await under();f1=await now(b);await b.page.mouse.move(2,2);await b.page.mouse.up();await b.settle(1200);f2=await now(b);}
      const wantF=nameOf(st.extra[st.extra.length-1]);
      L.say(!!p&&u1===p.k&&!!f2&&f2.first[0]===wantF,T+'f at the top with a finger down on '+(p&&p.k)+' the card under it is still '+u1+' after a new game was stored; it lifts and the new game goes in ('+(f2&&f2.first[0])+')',{p,u1,held:f1&&f1.first[0],after:f2&&f2.first.slice(0,2),wantF});
      // g: at the top, nothing down
      await later(b);base=await storedN(b);add(st,1);await openReview(b,st);await b.page.evaluate(()=>{document.getElementById('root').scrollTop=0;});await b.settle(300);const g1=await now(b);release(st);await landed(b,base+1);const g2=await now(b);const wantG=nameOf(st.extra[st.extra.length-1]);
      L.say(g1.first[0]!==wantG&&g2.first[0]===wantG&&!g2.btn,T+'g at the top with nothing down a new game goes in by itself ('+g1.first[0]+' -> '+g2.first[0]+')',{g1:g1.first[0],g2:g2.first.slice(0,2),wantG});
      L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'z zero app errors (block A)',b.errs.slice(0,3));await b.close();}
    if(ONLY.includes('B')&&geo!=='w761h375'){skew=0;const st=newSt({fail:true,hold:true});const b=await L.launch(L.geoOpts({geo,dev:false,name:'g435b-'+geo,store:STORE()}));await stub(b,st);await b.open();
      await b.page.evaluate(ARM);await b.tile('Review');await rowsUp(b);await waitFor(b,()=>st.wait.length>0,6000);await b.settle(600);release(st);await waitFor(b,()=>st.answered>=2,8000);await b.settle(1500);const fr=await stop(b);
      const dr=fr.filter(f=>f.y0!=null),rg=range(dr.map(f=>f.y0)),end=(fr[fr.length-1]||{}).row||'';
      L.say(dr.length>0&&st.answered>=1&&rg<=0.5,T+'h the site answers 503 and the first card does not move ('+rg+'px over '+dr.length+' changes of the screen)',{rg,ys:[...new Set(dr.map(f=>f.y0))].slice(0,8),answered:st.answered});
      L.say(/check for new games$/.test(end)&&!/^Checking/.test(end),T+'h and the Add games row says it could not check ("'+end+'")',{rows:[...new Set(dr.map(f=>f.row))]});
      L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'z zero app errors (block B)',b.errs.slice(0,3));await b.close();}
  }
  if(ONLY.includes('C')){skew=0;const T='375x761 TC-SP3-';const st=newSt();const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g435c',store:STORE()}));await stub(b,st);await b.open();await b.settle(2500);
    const cnt=()=>b.page.evaluate(()=>window.__g435pgn);const n0=await cnt();await b.tile('Review');const up=await rowsUp(b);await waitFor(b,()=>st.answered>=4,12000);await b.settle(2000);const n1=await cnt();
    L.say(!!up&&st.answered>=4&&n1-n0===0,T+'i opening Review and a refresh of both accounts that brings nothing read no stored game through: '+(n1-n0)+' reads of a whole PGN with '+(MINE.length+FOLL.length)+' stored ('+st.answered+' answers)',{n0,n1,answered:st.answered});
    // Home's coach line (its mortar board) opens the coach's sheet, whose 'Train your openings' row opens the page the figures are for (gates 248 and 425's way in)
    let tx='';try{await b.home();await b.settle(400);await b.page.locator('button',{hasText:/^\u{1F393}/u}).first().click({timeout:4000});await b.settle(800);await b.tapText(/^Train your openings$/);await b.settle(1500);tx=await b.page.evaluate(()=>document.body.innerText||'');}catch(e){L.note('train page: '+String(e).slice(0,160));}
    const n2=await cnt();const m=(tx.match(/Based on (\d+) of your loaded games/)||[])[1];
    L.say(m!=null&&+m>=MINE.length&&n2>n1&&/Philidor/i.test(tx),T+'j DENOMINATOR the Train page still has its figures from his games: based on '+m+' of them, the opening they all play named ('+/Philidor/i.test(tx)+'), '+(n2-n1)+' reads of a PGN to work them out',{m,reads:n2-n1});
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'z zero app errors (block C)',b.errs.slice(0,3));await b.close();}
  if(ONLY.includes('D')){const T='375x761 TC-SP3-';nNew=0;skew=SEP(22,12)-Date.now();   // the app's clock: noon UTC on 22 September 2026, two days after his newest stored game
    const st=newSt();const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g435d',store:Object.assign(STORE(),{g435_skew:String(skew)})}));await stub(b,st);await b.open();
    const round=async(n)=>{st.asked=[];const base=await storedN(b);if(n)add(st,n);await b.home();await b.settle(400);await b.tile('Review');await rowsUp(b);await waitFor(b,()=>st.asked.some(x=>x.startsWith(FO+' ')),12000);await waitFor(b,async()=>(await storedN(b))>=base+(n||0),8000);await b.settle(1500);
      return {me:st.asked.filter(x=>x.startsWith(ME+' ')).map(x=>x.slice(ME.length+1)),fo:st.asked.filter(x=>x.startsWith(FO+' ')).map(x=>x.slice(FO.length+1)),added:(await storedN(b))-base};};
    const k1=await round(0);await later(b);const k2=await round(1);
    L.say(k1.me.join()==='2026/09'&&k1.fo.join()==='2026/09'&&k1.added===0,T+'k with his newest stored game of this month, opening Review asks each account for this month and nothing else ('+ME+': '+k1.me.join(', ')+'; '+FO+': '+k1.fo.join(', ')+')',k1);
    L.say(k2.me.join()==='2026/09'&&k2.added===1,T+'k and a new game in it still comes in ('+k2.me.join(', ')+', '+k2.added+' added)',k2);
    st.noDirect=true;await later(b);const l1=await round(1);st.noDirect=false;
    L.say(l1.me.join()==='2026/09,archives,2026/09'&&l1.added===1,T+'l when that month does not answer, the refresh goes through the index and the new game still comes in ('+l1.me.join(', ')+', '+l1.added+' added)',l1);
    skew=Date.UTC(2026,9,1,6,0,0)-Date.now();await b.page.evaluate((s)=>localStorage.setItem('g435_skew',String(s)),skew);const l2=await round(0);
    L.say(l2.me[0]==='archives'&&l2.me.includes('2026/09'),T+'l at six in the morning on 1 October the index is asked first ('+l2.me.join(', ')+')',l2);
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'z zero app errors (block D)',b.errs.slice(0,3));await b.close();}
});
