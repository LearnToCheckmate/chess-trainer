'use strict';
// gates/regress/471-the-browsers-back-goes-back-one-screen.js - THE BROWSER'S BACK GOES BACK ONE SCREEN INSTEAD OF LEAVING THE APP. Story US-R282,
// cases TC-HM16-a to s.
//
// WHY [batch 18 HM16; jobs/the-browsers-back-goes-back-one-screen-2026-12-23; the app audit of 22 Dec 2026, A1-03]. Two screens deep the browser's
// history had not grown (2 before, 2 after), so Back left the app for the page before it, from inside a lesson and with a sheet open too. Now each screen
// and each sheet is a step: Back closes the sheet on top, else goes back to the screen he was on before, and leaves the app only from Home.
//
// WHAT NO GATE HERE PROVES, AND WHAT IS OWED. The Back that Playwright presses goes to the step before, always. The Back BUTTON of Chrome (Android and
// desktop), Safari and Firefox jumps over a step that a page added without a tap since the last Back or Forward. The app adds a step only at a tap for that
// reason, and TC-HM16-p reads that it does, but that the buttons then stop at every step is owed one try on a real Android phone or a desktop Chrome.
//
// EVERY TAP HERE IS A REAL ONE (the mouse or the finger of the browser, never el.click()), because a step is only added at a tap. A SCREEN IS NAMED BY WHAT IS IN
// FRONT: an element of it, found by a hook older than this job, must be the one a finger would hit (elementFromPoint), so a screen under a sheet does not count.
//  TC-HM16-a DENOMINATOR the walk of the record is made by real taps: Home, Discover, Openings, a lesson, its More sheet, each in front in turn.
//  TC-HM16-b each of the four taps adds one step to the browser's history.
//  TC-HM16-c Back goes sheet, lesson, Openings, Discover, Home, one press each; Forward after the first and after the last shows nothing else.
//  TC-HM16-d and from Home it leaves the app. (a to d at 375x761 with his insets, 320x568, 812x375 with 47 at both sides, 1280x800)
//  TC-HM16-e the screens' own arrows take their steps with them: back on Home by them, one Back leaves the app.
//  TC-HM16-f the card a lesson opens with is closed by the first Back, and the second goes to the list.
//  TC-HM16-g tabs: from Openings to Puzzles, Review and New game in the tab bar, Back goes through each of them again, last first, and ends on Home.
//  TC-HM16-h a drill goes back to Review, a review's moves to its summary, the summary to the list, and a lesson's own analysis board (LS19) to the lesson.
//  TC-HM16-i each sheet that a tap opens is closed by one Back, and the screen under it is there again (one line a sheet).
//  TC-HM16-j a reload with four steps open: Home, on the first step; Forward shows nothing; Discover opens and closes; Back leaves the app.
//  TC-HM16-k from an iPhone's Home Screen (navigator.standalone) nothing changes: the history is as long as it was through the whole walk, and the arrows work.
//  TC-HM16-l a game against the computer: Back goes Home without a question, the game is offered there and opens as it was, every piece, move and clock bar.
//  TC-HM16-m the same for two players. n its analysis: Back from the review of the game in progress is the game again.
//  TC-HM16-o an analysis board: with nothing tried Back goes to the moves; with a move on it the first Back asks and the move stays, the second goes; and the
//            next board with a move on it asks again, however soon.
//  TC-HM16-q an online game with a clock running: the first Back asks and the board stays, the second goes Home, and nothing was sent about the game.
//  TC-HM16-r while a review runs Back asks as Stop does, once more puts the question away, the review runs on; Stop review goes to the list. A review that
//            stopped by itself (its engine failed) is left at once, for the list.
//  TC-HM16-p DENOMINATOR for the buttons: over the whole walk no step was added more than a tap's own time after a tap, and none between a Back and the next tap.
//  TC-HM16-s NODE the order of the screens on seventeen walks, among them the ones no sheet of this gate reaches (Home straight to a lesson, a late lesson library).
//  and zero app errors.
// CT_G471_ONLY=A,B,C,D,E,F,G,N runs some blocks (A: a to d; B: k; C: j; D: i, f; E: e, g, h, and of r a review that stopped by itself; F: l to q; G: r; N: s), CT_G471_GEOS the sizes of A. A part is never the
// whole gate.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=42 red=1 scope=trial:b10e451257bb how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-browsers-back-goes-back-one-screen-2026-12-23.json, break back-itself-adds-a-step: a press of Back that only asks is answered with a new step, which the Back button of a real browser jumps over, and every step of the app with it - red: TC-HM16-p; the real code (bundle 34b579780845) 42 of 42 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=42 red=2 scope=trial:d36e7970666e how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-browsers-back-goes-back-one-screen-2026-12-23.json, break steps-from-the-home-screen-too: the app on an iPhone's Home Screen gets steps, so a swipe from the left edge, beside the board, goes back - red: TC-HM16-k; the real code (bundle 34b579780845) 42 of 42 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=41 red=3 scope=trial:7ef0b942520c how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-browsers-back-goes-back-one-screen-2026-12-23.json, break back-leaves-without-asking: Back leaves an online game with its clock running, or the moves tried on an analysis board, at the first press - red: TC-HM16-o, TC-HM16-q; the real code (bundle 34b579780845) 42 of 42 in the same run
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: its load never held what the app had saved, which the app takes for a deleted account since AC15 and signs him out a few seconds in.
const L=require('../lib');const {standIn}=require('../drive/stand-in-account');const R=require('../drive/review'),K=require('../drive/kept'),P=require('../drive/play'),H=require('../drive/lesson');const fs=require('fs'),path=require('path');
const ONLY=(process.env.CT_G471_ONLY||'A,B,C,D,E,F,G,N').split(','),GEOS=(process.env.CT_G471_GEOS||'kunal761,se,w812h375,w1280h800').split(',');
const T='TC-HM16-',NAME={kunal761:'375x761',se:'320x568',w812h375:'812x375',w1280h800:'1280x800'};
// ── what a phone holds: a game with its review kept, a long one without, an account, two mistakes and a brilliant move ──
const F1='r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3',F2='6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1',TS=Date.UTC(2026,10,20,12,0,0);
const LONG=(()=>{const c=[['Nf3','Nf6'],['Ng1','Ng8']];let s='';for(let i=0;i<120;i++)s+=(i+1)+'. '+c[i%2].join(' ')+' ';return '[White "Anna"]\n[Black "Boris"]\n[Result "1/2-1/2"]\n\n'+s+'1/2-1/2';})();
const OP={evW:[41,34,33,38,55,54,81,90,137,139,127,118,210,208,208,204,155,192,281,289,389,496,525,526,529,542,584,602,603,626,99800,99900,99900,99950],ev2W:Array(34).fill(0),bU:Array(33).fill(null),aU:Array(33).fill(null),pvU:Array.from({length:34},()=>[]),thU:{}};
const ckey=(s)=>{let h=5381;const str=s.join(' ')+'|sf18c';for(let i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))>>>0;return 'g'+h.toString(36)+'-'+s.length;};   // chess.jsx evalCacheKeyOf, as gates 482 and 484 have it
const cache=()=>{const E=require('../engine-extract');const s=E.loadSANs(E.parsePGN(R.PGN_OPERA)).plies.map(p=>p.san);return {[ckey(s)]:{...OP,at:Date.now()}};};
const past=(id,pgn,w,b,at)=>({src:'pg',id,pgn,white:w,black:b,res:'1-0',day:'2026.10.02',at,mv:'e4 e5'});
const STORE=()=>({ct_pool:'3',ct_welcome:'harness',ct_demodone:'1',ct_accts:['cc:gatemine'],ct_acctask_swept:'1',ct_acctasked:{'cc:gatemine':1},ct_evalcache:cache(),ct_bril_reset_v1:'1',
  ct_pasted:[past('g471a-33',R.PGN_OPERA,'Paul Morphy','Duke Karl',TS),past('g471b-240',LONG,'Anna','Boris',TS-86400000)],
  ct_mymistakes:[{fen:F1,uci:'g8f6',label:'Mistake',ts:TS,last:null,played:'h6',why:'Nf6 develops and hits e4.',type:'quiet',typeV:2,no:3},{fen:F2,uci:'d1d5',label:'Blunder',ts:TS-1,last:null,played:'Kf1'}],
  ct_mybrilliancies:[{fen:F2,uci:'d1d5',label:'Brilliant',ts:TS,last:null,why:'The rook takes the queen.',no:21}]});
// ── what is in front ──
const MARKS=[['Home','[data-ct="tile-ic-play"]'],['Discover','[data-ct="disc-ic-openings"]'],['Openings','[data-ct="lib-sec"],[data-ct="lib-filter"]'],['Openings','button','^[\u2654\u265a]'],['the lesson','[data-ct="lesson-close"]'],['its More sheet','[data-ct^="lesson-sheet-"],[data-ct="lesson-more-close"]'],
  ['Tactics','[data-ct="tactics-back"]'],['Puzzles','[data-ct="pz-freeplay"]'],['a puzzle','[data-ct="pz-back"][aria-label="Back to Journey"]'],['the drill','[data-ct="pz-back"][aria-label="Back to Review"]'],['Review','[data-ct="add-games-toggle"]'],
  ['the summary','[data-ct="rev-summary-back"]'],['the moves','[data-ct="rev-fab"]'],['the analysis board','button','Exit analysis$'],['the lesson\'s own board','button','^\\u2039\\s*Lesson$'],['New game','[data-ct="setup-start"]'],['the opponents','[data-ct="bot-back"]'],['the game','[data-ct="play-home"]'],['the wait','[data-ct="ana-stop"]'],['its question','[data-ct="ana-stop-ask"]'],['the review that stopped','[data-ct="ana-fail-back"]']];
const FRONT=(marks)=>{const btn=(x)=>x&&x.closest?x.closest('button,[role=button]'):null;
  const hit=(e)=>{const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>=innerWidth||y>=innerHeight)return false;const h=document.elementFromPoint(x,y);return !!h&&(h===e||e.contains(h)||(!!btn(e)&&btn(e)===btn(h)));};
  return [...new Set(marks.filter(m=>[...document.querySelectorAll(m[1])].some(e=>(!m[2]||new RegExp(m[2]).test((e.innerText||'').trim()))&&hit(e))).map(m=>m[0]))];};
const OUT='out of the app';
const inApp=(b)=>b.page.url().indexOf(b.url)===0;
const front=async(b)=>{if(!inApp(b))return OUT;try{return (await b.page.evaluate(FRONT,MARKS)).join(' + ')||'none of them';}catch(e){return inApp(b)?'none of them':OUT;}};
const back=async(b,ms)=>{try{await b.page.goBack({waitUntil:'commit',timeout:4000});}catch(e){}await b.settle(ms==null?420:ms);return front(b);};
const fwd=async(b)=>{try{await b.page.goForward({waitUntil:'commit',timeout:2500});}catch(e){}await b.settle(500);return front(b);};
const len=(b)=>b.page.evaluate(()=>history.length).catch(()=>-1);
const errs=(b,q)=>L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,q+'z zero app errors',b.errs.slice(0,3));
const arm=(q,e)=>L.say(false,q+'the walk stopped: '+String(e&&e.message||e).split('\n')[0].slice(0,200));
const geoOf=(g)=>({geo:g,...(g==='w812h375'?{realInsets:'0,21,47,47'}:{})});
// the walk of the record; at each stop: what is in front, and how long the history is. The lesson's first card is put away by its own button
const walk=async(b,stop)=>{const o=[[await front(b),await len(b)]];const on=async()=>{o.push([await front(b),await len(b)]);};
  await b.tile('Discover');await b.settle(350);await on();await b.tapText(/^Openings$/,{wait:450});await on();if(stop===2)return o;
  await H.openSections(b);const c=await H.openRow(b,0);if(c&&c.held)await H.tapBtn(b,/^Watch the moves/,350);await on();if(stop===3)return o;
  await H.tapBtn(b,/^More for this lesson$/,400);await on();return o;};
const WALK=['Home','Discover','Openings','the lesson','its More sheet'];
// every step the page adds, and when: beside the last tap and the last Back or Forward (rule 1 of the browsers)
const SPY=()=>{const S=window.__g471={push:[]};let tap=-1e9,move=0;for(const k of ['pointerup','click','keydown'])window.addEventListener(k,(e)=>{if(e.isTrusted)tap=performance.now();},true);window.addEventListener('popstate',()=>{move=performance.now();},true);
  const o=history.pushState;history.pushState=function(...a){const n=performance.now();S.push.push({after:Math.round(n-tap),tapped:tap>move});return o.apply(this,a);};};
const steps=async(b,q,least,where)=>{const S=await b.page.evaluate(()=>window.__g471&&window.__g471.push).catch(()=>null)||[];const bad=S.filter(x=>!x.tapped||x.after>1500);
  L.say(S.length>=least&&bad.length===0,q+'p DENOMINATOR for the browsers\' own buttons, '+where+': '+S.length+' steps added, each within '+Math.max(0,...S.map(x=>x.after))+' ms of a tap and '+(bad.length?bad.length+' of them':'none')+' between a Back and the next tap',{S:S.slice(0,8)});};
// the account of a player in an online game with a clock running: what the app sends about the game is kept
const ONLINE=()=>{const me={uid:'u-me',name:'Me'};const W=[],S=window.__g471on={sent:[],left:0};const doc={id:'g1',code:'ABCDE',status:'active',moves:[],chat:[],tc:{kind:'live',init:600,inc:0},clk:{w:600000,b:600000},moveAt:Date.now(),w:{uid:'u-me',name:'Me'},b:{uid:'u-them',name:'Them'}};
  const tell=()=>W.forEach(cb=>cb(JSON.parse(JSON.stringify(doc))));const base={ready:Promise.resolve(true),user:me,onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},load:async()=>null,save:async()=>true,gameJoin:async()=>({id:'g1',color:'w'}),gameWatch(id,cb){W.push(cb);setTimeout(tell,30);return ()=>{};},
    gamePush:async(id,d)=>{S.sent.push(Object.keys(d).join(','));Object.assign(doc,d);setTimeout(tell,20);return true;},gameLeave(){S.left++;},mmCancel(){},gameList:async()=>[],proWatch(cb){setTimeout(()=>cb(false),40);return ()=>{};}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});window.__g471doc=doc;};
const NOTE=(re)=>{const r=new RegExp(re);const e=[...document.querySelectorAll('div')].find(x=>!x.children.length&&r.test(x.textContent||''));if(!e)return null;const q=e.getBoundingClientRect(),cs=getComputedStyle(e);return {t:(e.textContent||'').trim(),pt:parseFloat(cs.fontSize),on:q.left>=0&&q.right<=innerWidth&&q.top>=0&&q.bottom<=innerHeight,cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1};};

L.run(async()=>{
  if(ONLY.includes('N')){const q='NODE '+T;let nt=null,why='';
    try{const s=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8');const a=s.indexOf('const navNo='),f=s.indexOf('function navTrail(',a);
      // from the first line of the part to the end of navTrail, the first place where it can be read as a whole: what stands after it in the file is no matter (screens of their own, in JSX, since DR22)
      for(let z=f<a||a<0?-1:s.indexOf('}\n',f);z>0&&!nt&&z<f+9000;z=s.indexOf('}\n',z+1)){try{nt=new Function(s.slice(a,z+1)+'\n;return navTrail;')();}catch(e){why=String(e).slice(0,120);}}if(nt)why='';}catch(e){why=String(e).slice(0,120);}
    const go=(steps)=>{let t=[];for(const x of steps){const [p,how]=Array.isArray(x)?x:[x,''];if(how==='pop')t=nt(t.slice(0,-1),p,'back');else t=nt(t,p,how);}return t.map(e=>e.p).join(' > ');};
    const W=[['Home straight to a lesson',['learn/openings/lesson'],'learn/openings/lesson'],['the same while the lessons still load',['learn',['learn/openings/lesson','pass']],'learn/openings/lesson'],['a lesson closed by its arrow',['learn','learn/openings','learn/openings/lesson','learn/openings'],'learn > learn/openings'],
      ['three tabs',['learn','learn/openings','puzzle','analyze'],'learn > learn/openings > puzzle > analyze'],['a tab he was on before',['learn','learn/openings','puzzle','learn'],'puzzle > learn'],['from a lesson to a review',['learn','learn/openings','learn/openings/lesson','analyze/run','analyze/sum'],'learn > learn/openings > analyze/sum'],
      ['a finished game to its review',['new','game','analyze/run','analyze/sum'],'analyze > analyze/sum'],['a game in progress to its analysis and back',['new','game','analyze/run','analyze/sum',['game','pop']],'game'],['a position of a review played on',['analyze','analyze/sum','analyze/sum/moves','new','game'],'analyze > analyze/sum > analyze/sum/moves > game'],
      ['New game, then the game',['new','game'],'game'],['New game opened over a game, and back',['new','game','new',['game','pop']],'game'],['a new game started there',['new','game','new','game'],'game'],['a puzzle while a review runs, and back when it is done',['analyze','analyze/run','puzzle/play',['analyze/sum','pop']],'analyze > analyze/sum'],['the drill and its analysis board',['analyze','analyze/drill','analyze/drill/ana'],'analyze > analyze/drill > analyze/drill/ana'],
      ['a lesson\'s own analysis board',['learn','learn/openings','learn/openings/lesson','learn/openings/lesson/ana'],'learn > learn/openings > learn/openings/lesson > learn/openings/lesson/ana'],['the coach, a page of his, and back',['coach','learn/train',['coach','pop']],'coach'],['Home ends it',['learn','puzzle',null],'']];
    const bad=nt?W.map(([n,s,w])=>[n,go(s),w]).filter(x=>x[1]!==x[2]):W.map(x=>[x[0]]);
    L.say(!!nt&&bad.length===0,q+'s the screens he came through, on '+W.length+' walks'+(nt?(bad.length?': '+bad.map(x=>x[0]+' gives '+x[1]).join('; ').slice(0,300):' (all as he walked them)'):' (the app keeps no such list)'),{why,bad:bad.slice(0,3)});}
  // ════════ A: the record's walk, at four sizes ════════
  if(ONLY.includes('A'))for(const g of GEOS){const q=(NAME[g]||g)+' '+T;const b=await L.launch(L.geoOpts({...geoOf(g),dev:false,name:'g471a-'+g,store:{ct_pool:'3',ct_welcome:'harness',ct_demodone:'1'}}));await b.ctx.addInitScript(SPY);await b.open();
    try{const w=await walk(b),nm=w.map(x=>x[0]),l=w.map(x=>x[1]);
      L.say(nm.join('|')===WALK.join('|'),q+'a DENOMINATOR the walk by real taps: '+nm.join(', '),w);
      L.say(l.every((x,i)=>i===0||x===l[i-1]+1),q+'b each tap adds one step to the browser\'s history ('+l.join(', ')+')',l);
      const got=[await back(b)];const f1=got[0]===OUT?OUT:await fwd(b);for(let i=0;i<3&&got[got.length-1]!==OUT;i++)got.push(await back(b));
      const want=WALK.slice(0,4).reverse();const f2=got[got.length-1]===OUT?OUT:await fwd(b);
      L.say(got.join('|')===want.join('|'),q+'c Back, one press each: '+got.join(', '),{got,want});
      L.say(f1===want[0]&&f2==='Home',q+'c Forward shows nothing else, after the first Back ('+f1+') and on Home ('+f2+')',{f1,f2});
      if(g===GEOS[0])await steps(b,q,4,'the walk');
      const end=got.includes(OUT)?'before Home':await back(b);L.say(end===OUT,q+'d and from Home Back leaves the app ('+end+')',{end});
    }catch(e){arm(q,e);}
    errs(b,q);await b.close();}
  // ════════ B: from an iPhone's Home Screen ════════
  if(ONLY.includes('B')){const q='375x761 '+T;const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g471b',store:{ct_pool:'3',ct_welcome:'harness',ct_demodone:'1'}}));
    await b.ctx.addInitScript(()=>{try{Object.defineProperty(Navigator.prototype,'standalone',{configurable:true,get(){return true;}});}catch(e){}});await b.open();
    try{const on=await b.page.evaluate(()=>navigator.standalone===true);const w=await walk(b),nm=w.map(x=>x[0]),l=w.map(x=>x[1]);const st=await b.page.evaluate(()=>JSON.stringify(history.state));
      L.say(on&&nm.join('|')===WALK.join('|')&&l.every(x=>x===l[0])&&st==='null',q+'k from an iPhone\'s Home Screen the history is as long as it was through the whole walk ('+l.join(', ')+'), so a swipe from the edge has nowhere to go',{on,w,st});
      await H.closeSheet(b);const a=[await front(b)];   // upright the sheet has no X: a tap beside it closes it
      await b.tapCt('lesson-close',450);a.push(await front(b));await b.tapCt('top-back',450);a.push(await front(b));await b.tab('Home');a.push(await front(b));
      L.say(a.join('|')==='the lesson|Openings|Discover|Home'&&(await len(b))===l[0],q+'k and the screens\' own arrows go back as they did: '+a.join(', '),{a,n:await len(b)});
    }catch(e){arm(q+'k ',e);}
    errs(b,q);await b.close();}
  // ════════ C: a reload in the middle ════════
  if(ONLY.includes('C')){const q='375x761 '+T;const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g471c',store:{ct_pool:'3',ct_welcome:'harness',ct_demodone:'1'}}));await b.open();
    try{await walk(b);const s0=await b.page.evaluate(()=>(history.state||{}).ct);await b.page.reload({waitUntil:'domcontentloaded'});
      await b.page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length&&!document.getElementById('boot');},null,{timeout:30000});await b.settle(1300);
      const f0=await front(b),s1=await b.page.evaluate(()=>(history.state||{}).ct),f1=await fwd(b),s2=await b.page.evaluate(()=>(history.state||{}).ct);
      L.say(s0===4&&f0==='Home'&&s1===0&&f1==='Home'&&s2===0,q+'j a reload on step '+s0+': the app opens on '+f0+' and the browser is on the first step ('+s1+'); Forward to the old steps shows nothing ('+f1+', step '+s2+')',{s0,f0,s1,f1,s2});
      await b.tile('Discover');await b.settle(400);const f2=await front(b),f3=await back(b),f4=f3===OUT?OUT+' already':await back(b);
      L.say(f2==='Discover'&&f3==='Home'&&f4===OUT,q+'j and it goes on working: '+f2+' opens, Back is '+f3+', the next Back '+f4,{f2,f3,f4});
    }catch(e){arm(q+'j ',e);}
    errs(b,q);await b.close();}
  // ════════ D: every sheet ════════
  if(ONLY.includes('D')){const q='375x761 '+T;const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g471d',store:STORE()}));await b.open();let gone=0;
    // one sheet: what is in front before, the tap, what is in front then (not the screen under it), one Back, and the screen under it again
    const sheet=async(what,open)=>{if(gone>2){L.say(false,q+'i '+what+': not tried, Back has left the app three times');return;}
      let w0='?',w1='?',w2='?',n0=0,n1=0;try{w0=await front(b);n0=await len(b);await open();await b.settle(150);w1=await front(b);n1=await len(b);w2=await back(b);}catch(e){w2='stopped: '+String(e.message||e).split('\n')[0].slice(0,120);}
      L.say(w0!=='none of them'&&w1!==w0&&w2===w0,q+'i '+what+' over '+w0+': one Back and '+(w2===w0?w0+' is there again':w2),{w0,w1,w2,steps:[n0,n1]});if(w2===OUT){gone++;await b.open();return false;}return true;};
    try{
      await sheet('the menu',()=>b.tapCt('home-menu',400));await sheet('Look and feel',()=>b.tapCt('home-look',400));await sheet('Look and feel, opened from the menu,',async()=>{await b.tapCt('home-menu',400);await b.tapCt('menu-look',400);});
      await sheet('the account',async()=>{const e=b.page.locator('button[title="Sign in"]').last();const r=await e.boundingBox();await b.page.mouse.click(r.x+r.width/2,r.y+r.height/2);await b.settle(400);});
      if(gone<3){await b.home();await walk(b,2);await H.openSections(b);const c=await H.openRow(b,1);const card=await b.page.evaluate(()=>[...document.querySelectorAll('button')].some(x=>/^Watch the moves/.test((x.innerText||'').trim())));
        const f1=await back(b,600),gone1=f1===OUT?false:await b.page.evaluate(()=>![...document.querySelectorAll('button')].some(x=>/^Watch the moves/.test((x.innerText||'').trim())));const f2=f1===OUT?OUT:await back(b);
        L.say(!!(c&&c.held)&&card&&f1==='the lesson'&&gone1&&f2==='Openings',q+'f the card a lesson opens with: the first Back puts it away ('+f1+'), the second goes to '+f2,{c,card,f1,gone1,f2});if(f1===OUT)gone++;
        if(f1!==OUT){const c2=await H.openRow(b,1);if(c2&&c2.held)await H.tapBtn(b,/^Watch the moves/,350);await sheet('the list of lessons',()=>b.tapCt('lesson-count',400));}}
      if(gone<3){await b.open();await b.tile('Discover');await b.settle(300);await b.tapText(/^Tactics( & strategy)?$/,{wait:500});await sheet('the list of motifs',()=>b.tapCt('tactics-count',400));}
      if(gone<3){await b.open();await b.tile('Puzzles');await b.settle(400);await b.tapCt('pz-freeplay',700);await sheet('the number of a puzzle',()=>b.tapCt('pz-count',400));}
      if(gone<3){await b.open();await b.tile('Play');await b.settle(500);await sheet('the opponents',()=>P.tapBtn(b,/^Computer$/,450));
        await P.tapBtn(b,/^Online$/,450);await sheet('the question to sign in, from Friends,',()=>b.tapText(/^Friends$/,{wait:450}));}
      if(gone<3){await b.open();await b.tile('Review');await b.settle(1100);await sheet('the accounts',()=>b.tapCt('acct-gear',450));await sheet('his brilliant moves',()=>b.tapCt('bril-tile',450));
        await sheet('the depth of a review',async()=>{const e=b.page.locator('[data-ct="game-depth"]').first();const r=await e.boundingBox();await b.page.mouse.click(r.x+r.width/2,r.y+r.height/2);await b.settle(400);});
        const cd=b.page.locator('[data-ct="game-row"]',{hasText:'Morphy'}).first();const r=await cd.boundingBox();await b.page.mouse.click(r.x+r.width*0.3,r.y+Math.min(30,r.height/3));await b.page.waitForSelector('[data-ct="rev-summary-back"]',{timeout:20000});await b.settle(400);
        await b.tapText(/^Start review ›$/,{wait:600});await sheet('a review\'s More',()=>b.tapCt('rev-more',450));}
      if(gone<3){await b.open();await K.clockGame(b,{pp:1});await sheet('a game\'s More',()=>b.tapCt('play-more',450));}
    }catch(e){arm(q+'i ',e);}
    errs(b,q);await b.close();}
  // ════════ E: tabs, the drill, a review, and the arrows ════════
  if(ONLY.includes('E')){const q='375x761 '+T;const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g471e',store:STORE()}));await b.open();
    // first, because it ends outside the app: only the first page of a launch has nothing of the app before it
    try{await walk(b);await H.closeSheet(b);await b.tapCt('lesson-close',450);await b.tapCt('top-back',450);await b.tab('Home');await b.settle(500);const f=await front(b),s=await b.page.evaluate(()=>(history.state||{}).ct),f1=await back(b);
      L.say(f==='Home'&&s===0&&f1===OUT,q+'e by a tap beside the sheet and the screens\' own arrows to '+f+' the browser is on the first step again ('+s+'), and one Back is '+f1,{f,s,f1});
    }catch(e){arm(q+'e ',e);}
    try{await b.open();const o=[];await b.tile('Discover');await b.settle(350);await b.tapText(/^Openings$/,{wait:450});o.push(await front(b));for(const t of ['Puzzles','Review','Play']){await b.tab(t);await b.settle(500);o.push(await front(b));}
      const got=[];for(let i=0;i<5;i++){const f=await back(b,600);got.push(f);if(f===OUT)break;}
      L.say(o.join('|')==='Openings|Puzzles|Review|New game'&&got.join('|')==='Review|Puzzles|Openings|Discover|Home',q+'g by the tab bar from '+o.join(' to ')+'; Back: '+got.join(', '),{o,got});
    }catch(e){arm(q+'g ',e);}
    try{await b.open();await b.tile('Review');await b.settle(1000);await b.tapCt('mistakes-tile',900);const d=await front(b),d1=await back(b,700);let m='-',m1='-',m2='-',m3='-';
      if(d1!==OUT){const cd=b.page.locator('[data-ct="game-row"]',{hasText:'Morphy'}).first();const r=await cd.boundingBox();await b.page.mouse.click(r.x+r.width*0.3,r.y+Math.min(30,r.height/3));await b.page.waitForSelector('[data-ct="rev-summary-back"]',{timeout:20000});await b.settle(400);await b.tapText(/^Start review ›$/,{wait:600});
        m=await front(b);m1=await back(b);m2=await back(b,700);m3=await back(b);}
      L.say(d==='the drill'&&d1==='Review'&&m==='the moves'&&m1==='the summary'&&m2==='Review'&&m3==='Home',q+'h Back from '+d+': '+d1+'; from '+m+': '+[m1,m2,m3].join(', '),{d,d1,m,m1,m2,m3});
      if(d1!==OUT){await b.open();await walk(b,3);await H.fwd(b,2);await H.tapAnalyze(b);}
      const l0=await front(b),l1=d1===OUT?OUT:await back(b,700);L.say(l0==='the lesson\'s own board'&&l1==='the lesson',q+'h Analyze this line in a lesson opens '+l0+', and Back is '+l1,{l0,l1});
    }catch(e){arm(q+'h ',e);}
    errs(b,q);await b.close();
    // a review whose engine gave up: there is nothing to ask about, so Back leaves it as its own button does
    const c=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g471e2',engineFail:'review',store:STORE()}));await c.open();
    try{await c.tile('Review');await c.settle(1000);const cd=c.page.locator('[data-ct="game-row"]',{hasText:'Boris'}).first();const r=await cd.boundingBox();await c.page.mouse.click(r.x+r.width*0.3,r.y+Math.min(30,r.height/3));const up=await c.page.waitForSelector('[data-ct="ana-fail-back"]',{timeout:120000}).then(()=>true,()=>false);await c.settle(400);const ef=await c.engineFail();   /* gate 110's wait: a dead engine is only given up after 20 s of silence, more than once */
      L.say(up&&!!ef&&ef.failed>0,q+'r DENOMINATOR the review stopped by itself: '+(ef&&ef.failed)+' engine(s) gave up on it',{up,ef});
      const f0=await front(c),f1=await back(c,600),f2=f1===OUT?OUT:await back(c,600);L.say(f0==='the review that stopped'&&f1==='Review'&&f2==='Home',q+'r from '+f0+' by itself Back is '+f1+', then '+f2,{f0,f1,f2});
    }catch(e){arm(q+'r ',e);}
    await c.close();}
  // ════════ F: nothing is lost ════════
  if(ONLY.includes('F')){const q='375x761 '+T;
    {const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g471f1',store:{ct_pool:'3',ct_welcome:'harness',ct_demodone:'1'}}));await b.open();
      try{await K.clockGame(b,{bot:'Pip',time:'10 min'});await b.move('e2','e4',300);await K.until(b,15000,async()=>(await K.nMoves(b))>=2);await b.move('g1','f3',300);await K.until(b,15000,async()=>(await K.nMoves(b))>=4);await b.settle(700);
        const s0=await K.seen(b),n0=await K.nMoves(b),f0=await front(b),f1=await back(b,700);let r=null,s1=null,f2='-';if(f1!==OUT){r=await K.row(b);if(r){await K.tapRow(b,900);s1=await K.seen(b);f2=await front(b);}}
        L.say(f0==='the game'&&f1==='Home'&&n0>=4&&!!r&&f2==='the game'&&K.same(s0,s1),q+'l a game against the computer, '+n0+' moves in: Back is '+f1+', it is offered there ("'+(r&&r.say)+'") and opens as it was',{f0,f1,n0,r:r&&r.say,f2,d:s0&&s1?K.diff(s0,s1):null});
        if(f2==='the game'){await b.tapCt('play-more',450);await b.tapCt('moves-analyze',400);await b.page.waitForSelector('[data-ct="rev-summary-back"]',{timeout:40000}).catch(()=>{});await b.settle(600);const f3=await front(b),f4=await back(b,900),s2=f4===OUT?null:await K.seen(b);
          L.say(f3==='the summary'&&f4==='the game'&&K.same(s0,s2),q+'n its analysis ('+f3+'): Back is '+f4+', as it was',{f3,f4,d:s0&&s2?K.diff(s0,s2):null});}else L.say(false,q+'n not reached: the game was not there to analyse');
      }catch(e){arm(q+'l ',e);}
      errs(b,q);await b.close();}
    {const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g471f2',store:STORE()}));await b.ctx.addInitScript(SPY);await b.open();
      try{await K.clockGame(b,{pp:1});await b.move('e2','e4',300);await b.move('e7','e5',500);const s0=await K.seen(b),f1=await back(b,700);let r=null,s1=null;if(f1!==OUT){r=await K.row(b);if(r){await K.tapRow(b,900);s1=await K.seen(b);}}
        L.say(f1==='Home'&&!!r&&K.same(s0,s1),q+'m a game of two players, 2 moves in: Back is '+f1+', it is offered there ("'+(r&&r.say)+'") and opens as it was',{f1,r:r&&r.say,d:s0&&s1?K.diff(s0,s1):null});
      }catch(e){arm(q+'m ',e);}
      try{await b.open();await b.tile('Review');await b.settle(1000);const cd=b.page.locator('[data-ct="game-row"]',{hasText:'Morphy'}).first();const r=await cd.boundingBox();await b.page.mouse.click(r.x+r.width*0.3,r.y+Math.min(30,r.height/3));await b.page.waitForSelector('[data-ct="rev-summary-back"]',{timeout:20000});await b.settle(400);await b.tapText(/^Start review ›$/,{wait:600});
        await b.tapCt('rev-fab',700);const a0=await front(b),a1=await back(b,600);await b.tapCt('rev-fab',700).catch(()=>{});const pp=await K.seen(b);await b.move('d2','d4',600);const p0=await K.seen(b),f0=await front(b),f1=await back(b,600),n=f1===OUT?null:await b.page.evaluate(NOTE,'Go back again'),p1=f1===OUT?null:await K.seen(b),f2=f1===OUT?OUT:await back(b,600);
        L.say(a0==='the analysis board'&&a1==='the moves',q+'o an analysis board with nothing tried: Back is '+a1,{a0,a1});
        L.say(f0==='the analysis board'&&!!pp&&!!p0&&pp.sq!==p0.sq&&f1===f0&&!!p1&&p0.sq===p1.sq&&!!n&&n.on&&!n.cut&&n.pt>=12&&f2==='the moves',q+'o with a move tried the first Back asks ("'+(n&&n.t)+'") and the move stays on the board, the second is '+f2,{f0,moved:!!pp&&!!p0&&pp.sq!==p0.sq,f1,n,f2,same:!!p0&&!!p1&&p0.sq===p1.sq});
        await steps(b,q,4,'after a question that Back asked');
        if(f2==='the moves'){await b.tapCt('rev-fab',400);await b.move('e2','e4',300);const f3=await back(b,400),n3=f3===OUT?null:await b.page.evaluate(NOTE,'Go back again');await b.shot('hm16-back-asks-before-tried-moves-go-375x761');
          L.say(f3==='the analysis board'&&!!n3,q+'o and the next time it asks again, however soon ('+f3+', "'+(n3&&n3.t)+'")',{f3,n3});}   // on the first tree this board was left without a question: the last one was under 4 seconds old
      }catch(e){arm(q+'o ',e);}
      errs(b,q);await b.close();}
    {const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g471f3',store:{ct_pool:'3',ct_welcome:'harness',ct_demodone:'1'}}));await standIn(b.ctx,ONLINE);await b.open('index.html?g=ABCDE');
      try{await b.settle(1300);await b.move('e2','e4',700);const s0=await K.seen(b),f0=await front(b),d0=await b.page.evaluate(()=>({sent:window.__g471on.sent.length,mv:window.__g471doc.moves.length}));
        const f1=await back(b,600),n=f1===OUT?null:await b.page.evaluate(NOTE,'Go back again'),s1=f1===OUT?null:await K.seen(b),f2=f1===OUT?OUT:await back(b,600);const d1=f2===OUT?null:await b.page.evaluate(()=>({sent:window.__g471on.sent.slice(),left:window.__g471on.left,st:window.__g471doc.status,res:window.__g471doc.result||null,addr:location.search}));
        L.say(d0.mv===1&&f0==='the game',q+'q DENOMINATOR an online game with a clock running, one move played ('+f0+')',{d0,f0});
        L.say(f1===f0&&!!n&&n.on&&!n.cut&&n.pt>=12&&!!s0&&!!s1&&s0.sq===s1.sq&&f2==='Home',q+'q the first Back asks ("'+(n&&n.t)+'") and the board stays, the second is '+f2,{f1,n,f2});
        const said=d1?d1.sent.slice(d0.sent).filter(x=>/result|status|resign|draw|endBy|rematch|moves/.test(x)):['?'];L.say(!!d1&&said.length===0&&d1.left===0&&d1.st==='active'&&!d1.res&&d1.addr==='',q+'q no move, no resigning and no end was sent: the game is still on, and the address holds no invite to open again',{d1,said});
      }catch(e){arm(q+'q ',e);}
      errs(b,q);await b.close();}}
  // ════════ G: while a review runs ════════
  if(ONLY.includes('G')){const q='375x761 '+T;const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'g471g',store:{...STORE(),ct_pool:'1'}}));await b.ctx.addInitScript(SPY);await b.open();
    try{await b.tile('Review');await b.settle(1000);const cd=b.page.locator('[data-ct="game-row"]',{hasText:'Boris'}).first();const r=await cd.boundingBox();await b.page.mouse.click(r.x+r.width*0.3,r.y+Math.min(30,r.height/3));await b.page.waitForSelector('[data-ct="ana-stop"]',{timeout:15000});await b.settle(500);
      const pct=()=>b.page.evaluate(()=>{const m=/(\d+)%/.exec(([...document.querySelectorAll('div,span')].find(e=>!e.children.length&&/^Analyzing/.test((e.textContent||'').trim()))||{}).textContent||'');return m?+m[1]:-1;}).catch(()=>-1);
      const w0=await front(b),w1=await back(b,500),w2=w1===OUT?OUT:await back(b,500),p0=await pct();await b.settle(2500);const p1=await pct(),w3=w2===OUT?OUT:await back(b,500);let w4='-',w5='-';if(w3==='its question'){await b.tapCt('ana-stop-yes',900);w4=await front(b);w5=await back(b,600);}
      L.say(w0==='the wait'&&w1==='its question'&&w2==='the wait'&&p1>=p0&&p1>=0,q+'r while a review runs Back asks as Stop does ('+w1+'), once more puts it away ('+w2+') and the review runs on ('+p0+'% to '+p1+'%)',{w0,w1,w2,p0,p1});
      L.say(w3==='its question'&&w4==='Review'&&w5==='Home',q+'r Stop review is '+w4+', and Back from there '+w5,{w3,w4,w5});
      await steps(b,q,2,'while a review runs');
    }catch(e){arm(q+'r ',e);}
    errs(b,q);await b.close();}
});
