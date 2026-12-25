'use strict';
// GEOMETRY [batch 18 B1, RV65]: his phone (kunal761, 375x761), the narrowest named phone (se, 320x568), a phone on its side with his insets (812x375, 0,21,47,47) and a laptop (1280x800) for the card
// itself; what the answer does and the reviews at 375x761, the question and its answer at 320x568 too.
// gates/regress/507-a-shared-game-is-his-and-finds-wait-for-his-answer.js - A GAME BETWEEN TWO OF THE ACCOUNTS ON HIS LIST IS SHOWN FROM HIS SIDE, AND WHAT A REVIEW FINDS WAITS FOR HIS
// ANSWER TO "IS X YOUR ACCOUNT?". TC-RV65-a..m, US-R317.
//
// WHY [jobs/a-game-is-his-when-one-of-its-players-is-him-and-its-drill-cards-wait-for-his-yes-2026-12-23]: two findings of the final read of batch 18, 23 Dec 2026, the second also
// seen in a real browser that day:
//  1. A game reviewed while "Is X your account?" stood unanswered gave no drill card and no Brilliant (RV33 asks for that), and his Yes brought none: 0 before, 0 after, 1 only once the same game
//     was opened again. It reaches his own phone, whose own name was not in the import box on 21 Dec.
//  2. A game between two listed accounts was taken from whichever account comes first by name. He beat a player he follows: at the first open the card read "vs jfiddler1112 WON", and after the
//     app was closed and opened, nothing else done, "vs dukekarlcountisouard99 (not mine) LOST": the store (IndexedDB) reads back in the order of the names. Its review said YOU of the other
//     player and "That blunder cost you", it was missing under his own chip and under Won, and it fed no drill.
// WHAT IT ASSERTS:
//  (a) at the four sizes: the card of the shared game is his ("Aaron11 vs gatemine", WON, the white square, no "(not mine)", nothing of it cut) at the first open;
//  (b) and after the app is opened again: the same card.
//  (c) with the account chips it is under his own chip and under the other player's, with Won it is there and with Lost it is not; it is one card and one game in the count.
//  (d) its review is his: YOU over White, no "That blunder cost you"; its three Brilliants, all with White to move, are in his drill, and no mistake of the other player.
//  (e) a review counted for the other player by an older build: the card never shows those counts, and with no tap at all it shows what the review's own summary gives for his side; its Brilliants are in
//      his drill. (f) The same with the engine numbers gone from the phone: the card shows a guess and looks like one.
//  (g) a review made while the question stands feeds neither drill (RV33 stands), and (h) after the app is opened again it still waits; (i) his Yes brings it in with nothing opened again; (j) his No
//      brings nothing, also after another opening.
//  (k) the same for a review the server made. (l) the same for the Brilliants the new grading finds. (m) an answer he gave on another phone does it here.
//  (n) in Node, on the app's own code: the order of the accounts (his, not answered, not his; of two that are his the one that became his first; else by name) for every order the store can give, and
//      what waits: one card a position, a second review of the same game adds none, a Brilliant taken back is not brought in.
// The engine's numbers come from the kept review of the Opera Game (fixtures/opera-review-cache.json), so no review here waits for an engine. chess.com answers 404 to everything.
// CT_G507_ONLY=A,B,C,D,E,F,G,H,N runs some blocks (A: a, b; B: c, d; C: e; D: f; E: g, h, i, j; F: k; G: l; H: m; N: n), CT_G507_GEOS the sizes of A. A part is never the whole gate.
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3', and no line waits for it: every review is opened from the kept numbers of the Opera Game, and (f) reads a card whose numbers are gone. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=44 red=14 scope=trial:46eb2355ce23 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-game-is-his-when-one-of-its-players-is-him-and-its-drill-cards-wait-for-his-yes-2026-12-23.json, break the-order-of-the-store-picks-the-side: a game two listed accounts hold is taken from whichever account the store reads first: his win reads as the other player's loss from the second opening on - red: TC-RV65-b, TC-RV65-c, TC-RV65-d, TC-RV65-e; the real code (bundle 6cb62b4e2b67) 44 of 44 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=44 red=4 scope=trial:d12da7bcce98 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-game-is-his-when-one-of-its-players-is-him-and-its-drill-cards-wait-for-his-yes-2026-12-23.json, break what-a-review-finds-does-not-wait: a review made while the question about its account stands leaves nothing behind, so his Yes brings nothing - red: TC-RV65-i; the real code (bundle 6cb62b4e2b67) 44 of 44 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=44 red=3 scope=trial:56d532cd10b9 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-game-is-his-when-one-of-its-players-is-him-and-its-drill-cards-wait-for-his-yes-2026-12-23.json, break the-other-players-counts-stay: a review an older build counted for the other player keeps those counts under his name and never reaches his drill - red: TC-RV65-e; the real code (bundle 6cb62b4e2b67) 44 of 44 in the same run
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: its load never held what the app had saved, which the app takes for a deleted account since AC15 and signs him out a few seconds in.
const L=require('../lib');const R=require('../drive/review');const {standIn}=require('../drive/stand-in-account');const fs=require('fs'),path=require('path');
const ONLY=(process.env.CT_G507_ONLY||'A,B,C,D,E,F,G,H,N').split(','),GEOS=(process.env.CT_G507_GEOS||'kunal761,se,w812h375,w1280h800').split(',');
const T='TC-RV65-',NAME={kunal761:'375x761',se:'320x568',w812h375:'812x375',w1280h800:'1280x800'};
// ── two accounts on his list: his own, and a player he follows whose name comes first ──
const ME='cc:gatemine',FO='cc:aaron11',DAY=86400000,T0=Date.now()-DAY,MOVES=R.PGN_OPERA.slice(R.PGN_OPERA.lastIndexOf(']')+1).trim();
const EV=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','opera-review-cache.json'),'utf8')).ct_evalcache,EK=Object.keys(EV)[0];
const pgn=(w,b)=>'[Event "Live Chess"]\n[Site "Chess.com"]\n[White "'+w+'"]\n[Black "'+b+'"]\n[Result "1-0"]\n\n'+MOVES;
const row=(acct,w,b,d)=>({src:'cc',acct,pgn:pgn(w,b),white:w,black:b,wr:'win',tc:'blitz',date:T0-(d||0)*DAY});
const SHARED=(a)=>row(a,'GateMine','Aaron11',0),K0='cc:'+T0+':GateMine:Aaron11';   // he beat Aaron11
const OTHERS={[ME]:[1,2,3].map(i=>row('gatemine','Bob22','GateMine',i)),[FO]:[4,5,6].map(i=>row('aaron11','Carol33','Aaron11',i))};   // he lost three to Bob22; Aaron11 lost three to Carol33
const BASE={ct_pool:'3',ct_demodone:'1',ct_ccuser:'gatemine',ct_acctask_swept:'1',ct_bril_reset_v1:'1',ct_mymistakes:[],ct_mybrilliancies:[]};
const TWO=(o)=>({...BASE,ct_accts:[ME,FO],ct_acctgames:{[FO]:[SHARED('aaron11'),...OTHERS[FO]],[ME]:[SHARED('gatemine'),...OTHERS[ME]]},ct_acctmine:{[FO]:false},ct_acctasked:{[FO]:1},ct_evalcache:EV,...o});
const ASKED=(o)=>({...BASE,ct_ccuser:'',ct_accts:[ME],ct_acctgames:{[ME]:[row('gatemine','Aaron11','GateMine',0)]},ct_acctask_pending:[ME],ct_evalcache:EV,...o});   // he lost this one: its review has his mistake
// ── reading ──
const CARD=(i)=>{const r=[...document.querySelectorAll('[data-ct="game-row"]')].filter(e=>e.getBoundingClientRect().height>0)[i];if(!r)return null;const g=(c)=>r.querySelector('[data-ct="'+c+'"]'),t=(c)=>{const e=g(c);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;};
  const q=r.getBoundingClientRect();return {names:t('game-names'),badge:t('game-badge'),side:g('game-color')?g('game-color').getAttribute('data-color'):null,notMine:!!g('game-notmine'),
    n:['bril','best','great','blun'].map(k=>{const e=g('gstat-'+k);return e&&e.getAttribute('data-known')!=='0'?+((/\d+/.exec(e.innerText)||[NaN])[0]):null;}),kind:g('gstat-rev')?'review':g('gstat-est')?'guess':'none',
    cut:['game-opp','game-src','game-badge'].filter(c=>g(c)&&g(c).scrollWidth>g(c).clientWidth+1),inside:q.left>=0&&q.right<=innerWidth+0.5};};
const card=(b,i)=>b.page.evaluate(CARD,i||0);
const his=(c)=>!!c&&/^(!! ?)?Aaron11 vs gatemine\b/.test(c.names)&&c.badge==='WON'&&c.side==='w'&&!c.notMine;
const say=(c)=>c?('"'+c.names+'" '+c.badge+', '+(c.side==='w'?'White':c.side==='b'?'Black':'no side')+(c.n.every(x=>x===null)?'':', '+c.n.join(' '))):'no card';
const pools=(b)=>b.page.evaluate(()=>{const g=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};const m=g('ct_mymistakes')||[],x=g('ct_mybrilliancies')||[];
  return {mis:m.length,bril:x.length,sides:[...new Set(m.concat(x).map(c=>String(c.fen).split(' ')[1]))].join(''),wait:g('ct_acctwait')?Object.keys(g('ct_acctwait')):[]};});
const until=async(b,ms,f)=>{const t=Date.now();for(;;){const v=await f().catch(()=>null);if(v)return v;if(Date.now()-t>ms)return null;await b.settle(250);}};
const stub=(b)=>b.ctx.route(/api\.chess\.com|lichess\.org/,(r)=>r.fulfill({status:404,contentType:'application/json',body:'{}'}));
const start=async(geo,name,store,init)=>{const b=await L.launch(L.geoOpts({geo,dev:false,name:'g507'+name,store,...(geo==='w812h375'?{realInsets:'0,21,47,47'}:{})}));await stub(b);if(init)await standIn(b.ctx,init[0],init[1]);await b.open();return b;};
const list=async(b)=>{await b.tile('Review');await b.page.waitForSelector('[data-ct="game-row"]',{timeout:15000});await b.settle(700);};
const again=async(b)=>{await b.page.reload({waitUntil:'domcontentloaded'});await b.page.waitForFunction(()=>{const r=document.getElementById('root');return !!r&&(r.innerText||'').length>40;},null,{timeout:30000});await b.settle(700);await list(b);};   // the app closed and opened
const review=async(b,i)=>{await b.page.locator('[data-ct="game-names"]').nth(i||0).click();await b.page.waitForSelector('[data-ct="rev-summary"]',{timeout:60000});await b.settle(500);
  return b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-summary"]'),t=(e.innerText||'').replace(/\s+/g,' '),v=window.__ctReview,s=v&&v.summary;const side=(k)=>s?['Brilliant','Best','Great','Blunder'].map(x=>s[k].counts[x]||0):null;
    return {you:(/(White|Black) ?YOU/i.exec(t)||[])[1]||null,cost:/That blunder cost you|the game was still lost/i.test(t),w:side('w'),b:side('b')};});};
const toList=async(b)=>{await b.tapCt('rev-summary-back',600);await b.page.waitForSelector('[data-ct="game-row"]',{timeout:8000});};
const ask=(b)=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('body *')].find(x=>!x.children.length&&/^Is \S+ your account\?$/.test((x.textContent||'').trim())&&x.getBoundingClientRect().height>0);return e?e.textContent.trim():null;});
const answer=async(b,y)=>{const e=b.page.locator('button',{hasText:y?/^Yes, it.s mine$/:/^No$/}).first();await e.scrollIntoViewIfNeeded();await e.click();await b.settle(900);};
const errs=(b,q)=>L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,q+'z zero app errors',b.errs.slice(0,3));
const arm=(q,e)=>L.say(false,q+'the walk stopped: '+String(e&&e.message||e).split('\n')[0].slice(0,200));
// a signed-in account in the page: what its copy holds (doc), and the server's answer about a review (job)
const CLOUD=(o)=>{try{const me={uid:'g507',name:'Gate',email:'',photo:''},un=()=>()=>{};const base={ready:true,user:me,onAuth(cb){setTimeout(()=>{try{cb(me);}catch(e){}},40);},proWatch(cb){setTimeout(()=>{try{cb(false);}catch(e){}},50);return ()=>{};},
    load:async()=>o.doc||null,save:async()=>{},signOut:async()=>{},gameList:async()=>[],friendId(){return me.uid;},friendsWatch(cb){setTimeout(()=>{try{cb({incoming:[],friends:[]});}catch(e){}},0);return ()=>{};},gameWatch:un(),nearbyList:un(),tourList:un(),tourWatch:un(),gameLeave(){},mmCancel(){},
    reviewWatch(id,cb){window.__g507watched=(window.__g507watched||[]).concat([id]);setTimeout(()=>{try{cb(o.job);}catch(e){}},120);return ()=>{};}};
  const s=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return s;},set(v){}});}catch(e){}};

L.run(async()=>{
  // ════════ N: the app's own rules, in Node ════════
  if(ONLY.includes('N')){const q='node '+T+'n ';let X=null;
    try{const src=fs.readFileSync(path.join(__dirname,'..','..','chess.jsx'),'utf8');const one=(re)=>{const m=re.exec(src);if(!m)throw new Error('not in chess.jsx: '+re);return m[0];};
      X=new Function(one(/^const acctCopyOrder=.*$/m)+'\n'+one(/^const acctSide=.*$/m)+'\nconst MISTAKES_CAP=300;\n'+one(/^function acctWaitAdd\([\s\S]*?\n  return .*\}$/m)+'\nreturn {acctCopyOrder,acctSide,acctWaitAdd};')();}catch(e){arm(q,e);}
    if(X){const perm=(a)=>a.length<2?[a]:a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(r=>[x,...r]));
      const rank={'cc:aaron':0,'cc:bea':1,'cc:cleo':2,'cc:dan':2,'cc:zoe':0},since={'cc:cleo':50,'cc:dan':20};const out=new Set(perm(Object.keys(rank)).map(o=>X.acctCopyOrder(o,k=>rank[k],k=>since[k]||0).join(' ')));
      L.say(out.size===1&&[...out][0]==='cc:dan cc:cleo cc:bea cc:aaron cc:zoe',q+'whatever order the store gives five accounts in (120), the copies are taken from his own first, the one that was his first ahead, then the one not answered about, then the others by name: '+[...out].slice(0,2).join(' | '),{n:out.size});
      L.say(X.acctSide({white:'GateMine',black:'Aaron11'},ME)==='w'&&X.acctSide({white:'GateMine',black:'Aaron11'},FO)==='b'&&X.acctSide({white:'x',black:'y'},ME)===null,q+'an account\'s side is read from the names, in any letters, and a game it is not in has none');
      const c=(f,u)=>({fen:f,uci:u}),k=(x)=>x.map(y=>y.fen+y.uci).join();let o=X.acctWaitAdd({},ME,[c('p1','a')],[c('q1','b')],[]);const o1=o;o=X.acctWaitAdd(o,ME,[c('p1','a'),c('p2','a')],[c('q1','b')],[]);o=X.acctWaitAdd(o,FO,[c('p9','a')],[],[]);const g=X.acctWaitAdd(o,ME,[],[],['q1|b']);const back=X.acctWaitAdd(g,ME,[],[c('q1','b')],[]);
      L.say(k(o[ME].m)==='p1a,p2a'&&k(o[ME].b)==='q1b'&&k(o[FO].m)==='p9a'&&k(o1[ME].m)==='p1a'&&k(g[ME].b)===''&&g[ME].d.join()==='q1|b'&&k(back[ME].b)==='q1b'&&back[ME].d.length===0&&X.acctWaitAdd({},ME,[],[],[])[ME]===undefined,
        q+'what waits is kept by account, a position once, a Brilliant taken back is not brought in and one found again is',{m:k(o[ME].m),b:k(o[ME].b),g:g[ME],back:back[ME]});}}
  // ════════ A: the card, at the first open and at the second ════════
  if(ONLY.includes('A'))for(const g of GEOS){const q=NAME[g]+' '+T;const b=await start(g,'a-'+g,TWO({ct_evalcache:{},ct_acctgames:{[ME]:[SHARED('gatemine'),...OTHERS[ME]],[FO]:[SHARED('aaron11'),...OTHERS[FO]]}}));   // his own account first, as on the day he added the other one
    try{await list(b);const c1=await card(b);L.say(his(c1)&&c1.cut.length===0&&c1.inside,q+'a the first open: the game he won against a player he follows is his: '+say(c1),c1);
      await again(b);const c2=await card(b);L.say(his(c2)&&!!c1&&c2.names.replace(/^!! ?/,'')===c1.names.replace(/^!! ?/,'')&&c2.cut.length===0&&c2.inside,q+'b the app opened again, nothing else done: '+say(c2),c2);
      if(g==='kunal761')await b.shot('rv65-a-shared-game-is-his-375x761');
    }catch(e){arm(q+'a ',e);}
    errs(b,q);await b.close();}
  // ════════ B: the chips, and its review ════════
  if(ONLY.includes('B')){const q='375x761 '+T;const b=await start('kunal761','b',TWO());
    try{await list(b);await again(b);const rd=()=>b.page.evaluate(()=>({count:(document.querySelector('[data-ct="glist-count"]')||{}).innerText||'',rows:[...document.querySelectorAll('[data-ct="game-row"]')].filter(e=>e.getBoundingClientRect().height>0).map(r=>(r.querySelector('[data-ct="game-names"]').innerText||'').replace(/\s+/g,' ').replace(/^!! ?/,'').trim()+' '+(r.querySelector('[data-ct="game-badge"]').innerText||'').trim())}));
      const has=(r)=>r.rows.filter(x=>/^Aaron11 vs gatemine WON$/.test(x)).length,chip=async(c)=>{await b.tapCt(c,350);const r=await rd();await b.tapCt(c,250);return r;};
      const all=await rd();await b.tapCt('gf-toggle',400);const m=await chip('gf-acct-gatemine'),f=await chip('gf-acct-aaron11'),w=await chip('gf-res-win'),l=await chip('gf-res-loss');
      L.say(has(all)===1&&all.count==='7 games',q+'c it is one card among the seven games of the two accounts ('+all.count+')',all);
      L.say(has(m)===1&&m.count==='4 of 7',q+'c under his own chip it is there ('+m.count+')',m);
      L.say(has(f)===1&&f.count==='4 of 7',q+'c and under the other player\'s chip, who played it too ('+f.count+')',f);
      L.say(has(w)===1&&has(l)===0,q+'c under Won it is there ('+w.count+'), under Lost it is not ('+l.count+')',{w,l});
      await b.tapCt('gf-toggle',300);const s=await review(b,0),p=await pools(b);
      L.say(s.you==='White'&&!s.cost,q+'d its review is his: YOU over '+s.you+(s.cost?', and it says the blunder cost him the game he won':''),s);
      L.say(p.mis===0&&p.bril===3&&p.sides==='w',q+'d and feeds his drill: '+p.bril+' Brilliants of his ('+(p.sides||'none')+' to move), '+p.mis+' of the other player\'s mistakes',p);
      await toList(b);const c=await card(b);L.say(!!s.w&&c.kind==='review'&&c.n.join()===s.w.join(),q+'d and its card counts his moves ('+c.n.join(' ')+'), as the review does ('+(s.w||[]).join(' ')+')',{c,w:s.w});
    }catch(e){arm(q+'c ',e);}
    errs(b,q);await b.close();}
  // ════════ C, D: a review an older build counted for the other player ════════
  const OLD={[K0]:{bril:0,great:3,inacc:3,mist:0,blun:1,obril:3,best:3,grt:0,src:'review',engine:'sf',dp:0,gv:18}};   // what that build stored of this very review: the other player's moves, and not whose they are
  if(ONLY.includes('C')){const q='375x761 '+T;const b=await start('kunal761','c',TWO({ct_gamestats:OLD}));
    try{await list(b);const c0=await card(b);const ok=await until(b,30000,async()=>{const c=await card(b);return c&&c.kind==='review'&&c.n[0]!==0?c:null;}),c1=ok||await card(b);await b.settle(400);const p=await pools(b);const s=await review(b,0),p2=await pools(b);
      L.say(!!c0&&(c0.n.every(x=>x===null)||c0.n.join()===(s.w||[]).join()),q+'e the counts made for the other player ('+[0,3,0,1].join(' ')+') are not shown as his: '+say(c0),c0);
      L.say(!!s.w&&!!s.b&&s.b.join()==='0,3,0,1'&&s.w.join()!==s.b.join(),q+'e DENOMINATOR the review itself counts '+(s.w||[]).join(' ')+' for him and '+(s.b||[]).join(' ')+' for the other player',s);
      L.say(his(c1)&&c1.kind==='review'&&c1.n.join()===(s.w||[]).join(),q+'e with no tap at all the card then counts his moves: '+say(c1),c1);
      L.say(p.bril===3&&p.mis===0&&p.sides==='w'&&s.you==='White'&&p2.bril===3,q+'e and his '+p.bril+' Brilliants of it were in his drill before it was opened; opened, it is his (YOU over '+s.you+') and adds none twice ('+p2.bril+')',{p,p2});
    }catch(e){arm(q+'e ',e);}
    errs(b,q);await b.close();}
  if(ONLY.includes('D')){const q='375x761 '+T;const b=await start('kunal761','d',TWO({ct_gamestats:OLD,ct_evalcache:{}}));
    try{await list(b);const c=await until(b,30000,async()=>{const x=await card(b);return x&&x.kind==='guess'?x:null;})||await card(b);
      L.say(his(c)&&c.kind==='guess',q+'f a review of the other side whose engine numbers are gone: the card shows a guess for his side and looks like one ('+c.kind+'): '+say(c),c);
    }catch(e){arm(q+'f ',e);}
    errs(b,q);await b.close();}
  // ════════ E: a review while the question stands; Yes, No, and the app opened again between ════════
  if(ONLY.includes('E'))for(const [g,yes] of [['kunal761',true],['se',true],['kunal761',false]]){const q=NAME[g]+' '+T;const b=await start(g,'e-'+g+(yes?'y':'n'),ASKED());
    try{await list(b);const a0=await ask(b);const s=await review(b,0),p0=await pools(b);await toList(b);const a1=await ask(b);
      L.say(a0==='Is gatemine your account?'&&a1===a0&&s.you==='Black'&&(s.b||[])[3]===1,q+'g DENOMINATOR "'+a0+'" stands before and after the review, which finds '+((s.b||[])[3])+' blunder of his',{a0,a1,s});
      L.say(p0.mis===0&&p0.bril===0,q+'g until he answers it feeds neither drill ('+p0.mis+' mistakes, '+p0.bril+' Brilliants)',p0);
      await again(b);const a2=await ask(b),p1=await pools(b);L.say(a2===a0&&p1.mis===0&&p1.bril===0,q+'h the app opened again: the question stands and nothing has come in',{a2,p1});
      await answer(b,yes);const a3=await ask(b),p2=await pools(b);
      if(yes){L.say(a3===null&&p2.mis===1&&p2.sides==='b',q+'i his Yes brings in what the review found, with nothing opened again: '+p2.mis+' mistake',{a3,p2});
        const t=await b.page.locator('[data-ct="mistakes-tile"]:not([data-idle])').count();L.say(t===1,q+'i and Practice your mistakes has it to deal' /* RE-KEYED batch 18 DR10: the card is on the screen at zero cards too, faded, so its presence says nothing any more */,{t});}
      else{L.say(a3===null&&p2.mis===0&&p2.bril===0,q+'j his No brings nothing ('+p2.mis+' mistakes, '+p2.bril+' Brilliants)',{a3,p2});await again(b);const p3=await pools(b),a4=await ask(b);L.say(a4===null&&p3.mis===0&&p3.bril===0&&p3.wait.length===0,q+'j and nothing comes later or waits on, the app opened again',{p3,a4});}
    }catch(e){arm(q+(yes?'i ':'j '),e);}
    errs(b,q);await b.close();}
  // ════════ F: a review the server made ════════
  if(ONLY.includes('F')){const q='375x761 '+T;const st=ASKED({ct_evalcache:{},ct_srvreview:'1',ct_srvjobs:[{id:'job507',pgn:pgn('Aaron11','GateMine'),meta:{key:'cc:'+T0+':Aaron11:GateMine',userColor:'b',acctId:ME,depth:0},lv:0}]});
    const b=await start('kunal761','f',st,[CLOUD,{job:{status:'done',progress:1,lv:0,pgn:pgn('Aaron11','GateMine'),result:{key:EK,entry:EV[EK]}}}]);
    try{const kept=await until(b,20000,async()=>b.page.evaluate(()=>!!window.__ctReview&&(window.__g507watched||[]).length>0));await list(b).catch(()=>{});if(!(await b.page.locator('[data-ct="game-row"]').count()))await toList(b);const a0=await ask(b),p0=await pools(b);
      L.say(!!kept&&a0==='Is gatemine your account?'&&p0.mis===0&&p0.bril===0,q+'k a review the server finished while the question stands feeds neither drill',{kept,a0,p0});
      await answer(b,true);const p1=await pools(b);L.say(p1.mis===1&&p1.sides==='b',q+'k and his Yes brings in what it found: '+p1.mis+' mistake',p1);
    }catch(e){arm(q+'k ',e);}
    errs(b,q);await b.close();}
  // ════════ G: the new grading ════════
  if(ONLY.includes('G')){const q='375x761 '+T;const b=await start('kunal761','g',ASKED({ct_acctgames:{[ME]:[SHARED('gatemine')]},ct_gamestats:{[K0]:{bril:1,great:10,inacc:0,mist:0,blun:0,obril:0,best:6,grt:4,src:'review',engine:'sf',dp:0,gv:1}}}));
    try{await list(b);await b.page.waitForSelector('[data-ct="regrade-confirm"]',{timeout:20000});const add=await b.page.locator('[data-ct="regrade-add"]').count();await b.tapCt('regrade-confirm',900);const p0=await pools(b);
      L.say(add>0&&p0.bril===0&&(await ask(b))!==null,q+'l DENOMINATOR the new grading finds '+add+' Brilliants more in a game of the account he is asked about; Update leaves his drill as it is',{add,p0});
      await answer(b,true);const p1=await pools(b);L.say(p1.bril===add&&p1.sides==='w',q+'l and his Yes brings them in: '+p1.bril,p1);
    }catch(e){arm(q+'l ',e);}
    errs(b,q);await b.close();}
  // ════════ H: answered on his other phone ════════
  if(ONLY.includes('H')){const q='375x761 '+T;const t=Date.now()-60000;const doc={ctProgress:{ct_accts:JSON.stringify([ME]),ct_acctasked:JSON.stringify({[ME]:t}),ct_acctmine:'{}',ct_syncmeta:JSON.stringify({t:{ct_acctasked:t},s:{ct_accts:{[ME]:[t-1000,0]}}})}};
    const b=await start('kunal761','h',ASKED({ct_acctwait:{[ME]:{m:[{fen:'4kb1r/p2B1ppp/4qn2/4p1B1/4P3/1Q6/PPP2PPP/2KR4 b k - 0 1',uci:'e6d7',label:'Blunder',ts:T0,last:null,played:'Nxd7',why:'Qxd7 was stronger.',type:'defense',typeV:2,no:15}],b:[],d:[]}}}),[CLOUD,{doc}]);
    try{await list(b);const p=await until(b,15000,async()=>{const x=await pools(b);return x.mis?x:null;})||await pools(b),a=await ask(b);
      L.say(a===null&&p.mis===1&&p.wait.length===0,q+'m he said Yes on his other phone: here the question is gone and what waited is in his drill ('+p.mis+' mistake)',{a,p});
    }catch(e){arm(q+'m ',e);}
    errs(b,q);await b.close();}
},'507-a-shared-game-is-his-and-finds-wait-for-his-answer');
