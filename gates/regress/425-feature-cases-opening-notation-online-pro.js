'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'. Nothing here asks the engine for a move (Pass and Play,
// Home, the Online lobby and the Account sheet), so no line depends on what an engine returns.
// gates/regress/425-feature-cases-opening-notation-online-pro.js - SEVEN FEATURES WITH A STORY AND NO TEST CASE. TC-FT-OPEN, TC-FT-NOTATION,
// TC-FT-QM, TC-FT-SOCIAL-OUT, TC-FT-PRO.
// WHY [batch 18 B3, QA8; jobs/coverage-count-features; claude/agents/FEATURE-COVERAGE-550.md section 8, 'FOR AN OPUS SEAT']: the 24 feature
// stories US-FT-01..24 were written at batch 18 and 20 of them had no case row, so their features were mapped and uncovered. This gate
// asserts the seven that a headless run can drive as a player would and that no gate read:
//  A TC-FT-OPEN (US-FT-04, play-opening-id). Gate 46's TC-PL-057 asserts that SOME text shows in the play context row after five plies
//    and that the board does not move; it does not read WHICH opening. Here the name is pinned to the game: 1.e4 e5 2.Nf3 Nc6 3.Bb5 is the
//    Ruy Lopez and 1.d4 d5 2.c4 e6 3.Nc3 Nf6 is a Queen's Gambit, whatever the app's list calls its entries - a wrong name is wrong on the
//    chess, not on a copy of the app's table. Before a named position (three half-moves of the Ruy, two of the Queen's Gambit, which 2.c4 names since PL13) the row shows the app's name and no opening; the name
//    is painted exactly once.
//  B TC-FT-NOTATION (US-FT-10, lesson-notation). Home's coach line opens the Coach's plan (gate 248 stops there); the sheet's row
//    'Read chess notation' takes the sheet and Home down and lands on the notation trainer ('Every square has a name, and every move is
//    written down.').
//  C TC-FT-QM (US-FT-05, online-quick-match), on a stand-in window.CTCloud as gates 96, 103 and 375 use (the real bridge is blocked here):
//    signed in, the Online lobby's Quick match asks the cloud for a match once and shows the search with a Cancel; Cancel ends it at once
//    and tells the cloud; a match delivered by the cloud starts that game from the colour the cloud gave (Black: the board is turned); a
//    search the cloud refuses says matchmaking is unavailable and is not left searching. Signed out (no stand-in) the lobby offers sign-in
//    and no Quick match.
//  D TC-FT-SOCIAL-OUT (US-FT-06, 07, 08: friends, nearby-players, tournaments). Signed out, the New game sheet's Friends, Play nearby and
//    Tournaments each ask for the sign-in under their own title (RE-KEYED at batch 18 AC8, his pick A on question 261: the small pop-up Scan has,
//    with Sign in and Not now; until then each opened the Account sheet with its sentence last. Gate 439 reads the pop-up at every size).
//  E TC-FT-PRO (US-FT-19, pro-subscription). A free player's third Coach look opens the plan (PRECONDITION: the route is live); the fourth
//    opens the Account sheet saying the free looks are used (its first line since batch 18 AC8; until then its last, 'That was your last free Coach
//    preview. Unlock Pro to keep your coach.'), with no plan sheet; and signed out there is no plan to tap: 'Pro is coming.'
//    stands where the Monthly button was (RE-KEYED at batch 18 AC7, his pick A on question 256 - a tap on Monthly said 'Sign in first to
//    upgrade.' until then; gate 438 reads every door and the stand-in payment service).
// HOW EACH THING IS FOUND: by WHAT IT SAYS (a button's or a leaf's painted words), never by a hook - this build adds no app code and no
// selector. [data-ct="play-opening"] and [data-ct="chrome-app"] are #370's and #548's.
// KNOW ITS LIMIT: the stand-in is one phone and no Firestore - whether live matchmaking, friends, nearby and tournaments work signed in on
// his phone is his to confirm (Firestore rules he owns). The third upgrade message ('Sign in to review on the server.') is not driven: it
// needs the server review's own error path. Checkout itself (Stripe) is not reachable here.
// GEOMETRY: kunal761 (375x761, R19) only - what it asserts is behaviour and words, not layout.
// CT_G425_ONLY=a|b|c|d|e runs one block (a subset; never a push gate).
// THE CONTROLS, all run at c6f68da1 on 23 Dec 2026 against this file's 36 lines (35 of its own and the harness's font pin); the tree's trial 93da23544d4a
// (src b4bd4ed3f5b1) reads 36 pass, 0 fail. Each trial is the tree's chess.jsx with the one-line breaks named. Between them every line of the gate but
// the PRECONDITION, DENOMINATOR and zero-app-errors lines has gone red at least once. The first two trials were first run at d2604d33 on the 33-line
// text (23/10 and 22/11); the text then changed (the 'exactly once' compound split in two, the Home-tiles reader fixed - it matched nothing, so the
// 'Home is down' half could not fail - and its DENOMINATOR added, the tile PRECONDITION made positive) and they were run again.
// CONTROL-RECORD: c6f68da1 2026-12-23 total=36 red=10 scope=trial:d4590d88a08e how=batch 18 B3 QA8, six breaks in one trial: nameOpening names the first opening on the list whatever was played (both 'names the opening' lines red, "Italian Game"); the notation row lands on Tactics (the landing line); Cancel does not end the search (Cancel, the second-search PRECONDITION and the match line); the Tournaments tile's sign-in guard removed and Play nearby given the Friends sentence (one line each); COACH_FREE_LOOKS 99 (the fourth-look line and the Monthly line)
// CONTROL-RECORD: c6f68da1 2026-12-23 total=36 red=12 scope=trial:99151a408348 how=batch 18 B3 QA8, five breaks in a second trial: the notation row leaves Home up (the landing line, covered, and 'the plan sheet and Home are both down', 2 tiles on screen); Quick match never shows the search (the tap, Cancel and second-search lines); a refused search says nothing (the refused line); the Friends and Play nearby sign-in guard removed (the friends line, then the next two tiles' PRECONDITION and sentence lines under the Friends sheet); the Monthly plan's signed-out sentence removed (the Monthly line)
// CONTROL-RECORD: c6f68da1 2026-12-23 total=36 red=5 scope=trial:a87ae59f99b2 how=batch 18 B3 QA8, three breaks in a third trial, for the lines the first two left green: the opening printed a second time beside the row ('painted exactly once' red in both games, 2 leaves); the notation row leaves the plan sheet up (the landing line and 'both down', Your coach still on screen); the signed-out Online lobby renders the signed-in card (the signed-out lobby line: Quick match offered)
// CONTROL-RECORD: c6f68da1 2026-12-23 total=11 red=2 scope=env:CT_G425_ONLY=a how=batch 18 B3 QA8, a fourth trial (43d420e94374), block A alone: the app's name never fades (opacity 1 whatever the row shows) - 'the app's name has given the row to it' red in both games, every other block-A line green
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: it answered every load with nothing, which the app takes for a deleted account since AC15, and he was signed out a few seconds in.
const L=require('../lib');const P=require('../drive/play');const H=require('../drive/home');const {standIn}=require('../drive/stand-in-account');
const ONLY=process.env.CT_G425_ONLY||'';const on=k=>!ONLY||ONLY===k;
const GEO='kunal761';const STORE={ct_pool:'3'};
// what the play context row's middle shows: the opening line and the app name, each with its painted opacity, and how many painted leaves
// on the whole screen carry the opening's words
const mid=(b)=>b.page.evaluate(()=>{const a=document.querySelector('[data-ct="chrome-app"]'),o=document.querySelector('[data-ct="play-opening"]');const t=o?(o.innerText||'').replace(/\u00a0/g,' ').trim():null;
  const n=t?[...document.querySelectorAll('body *')].filter(e=>e.children.length===0&&(e.textContent||'').trim()===t&&e.getBoundingClientRect().width>0&&+getComputedStyle(e).opacity>0).length:0;
  return {txt:t,op:o?+getComputedStyle(o).opacity:null,app:a?(a.innerText||'').trim():null,appOp:a?+getComputedStyle(a).opacity:null,n};});
// a painted leaf whose whole text is `s`, on screen
const leaf=(b,s)=>b.page.evaluate((s)=>[...document.querySelectorAll('div,span,button')].some(e=>e.children.length===0&&(e.textContent||'').replace(/\s+/g,' ').trim()===s&&(()=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight;})()),s);
// the fixed layer that owns the middle of the screen, as words
const topLayer=(b)=>b.page.evaluate(()=>{let s=document.elementFromPoint(innerWidth/2,innerHeight/2);while(s&&getComputedStyle(s).position!=='fixed')s=s.parentElement;return s?(s.innerText||'').replace(/\s+/g,' ').trim():'';});
// a player's tap on the visible button whose words match: scrolled into view, hit-tested at its centre, then a mouse click there
const tapWords=async(b,src,wait)=>{const h=await b.page.evaluate((src)=>{const re=new RegExp(src,'u');const el=[...document.querySelectorAll('button')].find(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1);
    if(!el)return {found:false};el.scrollIntoView({block:'center'});const r=el.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const at=document.elementFromPoint(x,y);return {found:true,x,y,onTop:!!at&&(el===at||el.contains(at))};},src);
  if(h.found&&h.onTop){await b.page.mouse.click(h.x,h.y);await b.settle(wait||900);}return h;};
const COACH='^\\u{1F393} .* (open|PRO)$';   // batch 18 HM10: the line ends in PRO once the free looks are used (gate 440 reads which)
// THE STAND-IN CLOUD: a signed-in player; mmFind records what was asked and keeps the app's callback, mmCancel is counted, and a match is
// delivered by the gate calling that callback. cfg.fail makes the search reject, as the bridge does when matchmaking cannot be reached.
const CLOUD=(cfg)=>{const me={uid:'u-me',name:'Me',displayName:'Me'};const mm={find:[],cancel:0,cb:null,watch:null};window.__mm=mm;
  const doc={id:'g9',code:'QMQMQ',status:'active',moves:[],chat:[],tc:null,w:{uid:'u-them',name:'Them'},b:{uid:me.uid,name:me.name}};
  const base={ready:Promise.resolve(true),onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},
    mmFind(tc,cb){mm.find.push(tc||null);mm.cb=cb;return cfg.fail?Promise.reject(new Error('unavailable')):Promise.resolve(true);},mmCancel(){mm.cancel++;mm.cb=null;},
    gameWatch(id,cb){mm.watch=id;setTimeout(()=>cb(JSON.parse(JSON.stringify(doc))),30);return ()=>{};},gamePush:async()=>true};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  // index.html's own bridge script assigns window.CTCloud AFTER this init script; a setter that ignores the write keeps the stand-in
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const lobby=(b)=>b.page.evaluate(()=>{const t=document.body.innerText.replace(/\s+/g,' ');const btn=(re)=>[...document.querySelectorAll('button')].some(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1);
  return {qm:btn(/^⚡ Quick match/),cancel:btn(/^Cancel$/),signin:btn(/^Sign in with Google$/),finding:/🔎 Finding an opponent…/.test(t),unavail:/Quick match is not available right now\. You can still play a friend with an invite code\./.test(t),
    files:(t.match(/\b(a b c d e f g h|h g f e d c b a)\b/)||[null])[0],them:/\bThem\b/.test(t),mm:window.__mm?{find:window.__mm.find.length,cancel:window.__mm.cancel,watch:window.__mm.watch,cb:!!window.__mm.cb}:null};});
L.run(async()=>{
  // ════════ A: the opening is named, by the game ════════
  if(on('a')){
    for(const [nm,moves,want,pre] of [['1.e4 e5 2.Nf3 Nc6 3.Bb5',[['e2','e4'],['e7','e5'],['g1','f3'],['b8','c6'],['f1','b5']],/^Ruy L[oó]pez\b/,3],['1.d4 d5 2.c4 e6 3.Nc3 Nf6',[['d2','d4'],['d7','d5'],['c2','c4'],['e7','e6'],['b1','c3'],['g8','f6']],/^Queen's Gambit\b/,2 /* RE-KEYED batch 18 PL13: 3 before - the Queen's Gambit is named at 2.c4, its own move, so nothing is named for one half-move less */]]){
      const b=await L.launch({geo:GEO,name:'g425a',store:STORE});await b.open();let ok=true;try{await P.states['pp-m0'](b);}catch(e){ok=false;L.note('A route: '+String(e.message||e).slice(0,140));}await b.settle(600);
      let m3=null;try{for(let i=0;i<moves.length;i++){await b.move(moves[i][0],moves[i][1],500);if(i===pre-1){await b.settle(700);m3=await mid(b);}}}catch(e){ok=false;L.note('A moves: '+String(e.message||e).slice(0,140));}
      await b.settle(900);const m=await mid(b);
      L.say(ok&&!!m3&&m3.op===0&&!m3.txt&&m3.appOp===1&&!!m3.app,'TC-FT-OPEN PRECONDITION '+nm+': after '+pre+' half-moves no opening is named and the row shows the app\'s name, not a gap ("'+(m3&&m3.app)+'")',m3);
      L.say(ok&&!!m.txt&&want.test(m.txt)&&m.op===1,'TC-FT-OPEN after '+nm+' the row names the opening the game is in ("'+m.txt+'", want '+want+')',m);
      L.say(ok&&m.n===1,'TC-FT-OPEN '+nm+': the name is painted exactly once on the screen ('+m.n+' painted leaf/leaves carry "'+m.txt+'")',m);
      L.say(ok&&m.appOp===0,'TC-FT-OPEN '+nm+': the app\'s name has given the row to it (the app name\'s opacity is '+m.appOp+')',m);
      L.say(b.errs.length===0,'TC-FT-OPEN zero app errors ('+nm+')',b.errs.slice(0,3));await b.close();}
  }
  // ════════ B: Read chess notation, from Home ════════
  if(on('b')){
    const b=await L.launch({geo:GEO,name:'g425b',store:STORE});let ok=true;try{await b.open();await b.settle(1000);await H.fresh(b);}catch(e){ok=false;L.note('B did not reach Home: '+String(e.message||e).slice(0,140));}
    const NOTE='Every square has a name, and every move is written down.';
    const tilesUp=()=>b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return /^(\u{1F4C8} Review (?:Learn from your own games|Review your games)|\u265F\uFE0F Play Computer or a friend)/u.test((x.innerText||'').replace(/\s+/g,' ').trim())&&r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight;}).length);
    const t0=await tilesUp();L.say(ok&&t0===2,'TC-FT-NOTATION DENOMINATOR on Home the Review and Play tiles are on screen, read by their words ('+t0+' of 2) - the reader the \'Home is down\' line uses',{t0});
    const before=await leaf(b,NOTE);const h=ok?await tapWords(b,COACH,1500):{found:false};
    const sheet=await leaf(b,'Your coach');
    L.say(ok&&h.found&&h.onTop&&sheet&&!before,'TC-FT-NOTATION PRECONDITION Home\'s coach line opens the Coach\'s plan, and the notation trainer is not on screen yet',{h,sheet,before});
    const r=await tapWords(b,'^(\\u{1F524} )?Read chess notation\\b' /* batch 18 HM28: the picture of the scroll stands where the sign stood */,1500);
    L.say(r.found&&r.onTop,'TC-FT-NOTATION PRECONDITION the plan shows the row \'Read chess notation\' and the tap point is that row',r);
    const a=await b.page.evaluate(()=>{const vis=(e)=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight;};const lf=(s)=>[...document.querySelectorAll('div,span')].find(e=>e.children.length===0&&(e.textContent||'').trim()===s&&vis(e));
      const head=lf('Read chess notation'),sub=lf('Every square has a name, and every move is written down.');let onTop=false;if(sub){const q=sub.getBoundingClientRect();const at=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);onTop=!!at&&(at===sub||sub.contains(at)||at.contains(sub));}
      return {head:!!head,sub:!!sub,onTop,coach:!![...document.querySelectorAll('div,span')].find(e=>e.children.length===0&&(e.textContent||'').trim()==='Your coach'&&vis(e)),tiles:[...document.querySelectorAll('button')].filter(x=>/^(\u{1F4C8} Review (?:Learn from your own games|Review your games)|\u265F\uFE0F Play Computer or a friend)/u.test((x.innerText||'').replace(/\s+/g,' ').trim())&&vis(x)).length};});
    L.say(a.head&&a.sub&&a.onTop,'TC-FT-NOTATION the tap lands on the notation trainer: its title and \'Every square has a name...\' are on screen and nothing covers them',a);
    L.say(!a.coach&&a.tiles===0,'TC-FT-NOTATION and the plan sheet and Home are both down (Your coach '+a.coach+', Home tiles on screen '+a.tiles+')',a);
    L.say(b.errs.length===0,'TC-FT-NOTATION zero app errors',b.errs.slice(0,3));await b.close();
  }
  // ════════ C: Quick match, on the stand-in cloud ════════
  if(on('c')){
    { const b=await L.launch({geo:GEO,name:'g425c',store:STORE});await standIn(b.ctx,CLOUD,{});await b.open();await b.settle(1200);let ok=true;
      try{await P.states['online-continue'](b);}catch(e){ok=false;L.note('C route: '+String(e.message||e).slice(0,140));}await b.settle(800);
      const l0=await lobby(b);
      L.say(ok&&l0.qm&&!l0.finding&&!l0.cancel&&!!l0.mm&&l0.mm.find===0&&l0.files==='a b c d e f g h','TC-FT-QM PRECONDITION signed in on the stand-in, the Online lobby shows Quick match, nothing is searching and the cloud has been asked for nothing',l0);
      await tapWords(b,'^⚡ Quick match',800);const l1=await lobby(b);
      L.say(l1.finding&&l1.cancel&&!l1.qm&&l1.mm.find===1&&l1.mm.cb,'TC-FT-QM a tap on Quick match asks the cloud for a match once and shows the search with a Cancel (\'Finding an opponent…\' '+l1.finding+', asked '+l1.mm.find+')',l1);
      await tapWords(b,'^Cancel$',600);const l2=await lobby(b);
      L.say(!l2.finding&&!l2.cancel&&l2.qm&&l2.mm.cancel>=1&&l2.mm.find===1,'TC-FT-QM Cancel ends the search at once: the lobby is back with Quick match, and the cloud was told (mmCancel '+l2.mm.cancel+')',l2);
      await tapWords(b,'^⚡ Quick match',800);const l3=await lobby(b);
      const had=await b.page.evaluate(()=>{if(!window.__mm.cb)return false;window.__mm.cb({id:'g9',color:'b'});return true;});await b.settle(2000);const l4=await lobby(b);
      L.say(l3.finding&&had,'TC-FT-QM PRECONDITION a second search is up and the app has given the cloud a callback for the match',{l3,had});
      L.say(!l4.finding&&!l4.qm&&l4.mm.watch==='g9'&&l4.them&&l4.files==='h g f e d c b a','TC-FT-QM a match from the cloud starts that game with my colour set: the search is gone, game g9 is watched, the opponent is named and the board is turned for Black (files read '+l4.files+')',l4);
      L.say(b.errs.length===0,'TC-FT-QM zero app errors (search, cancel, match)',b.errs.slice(0,3));await b.close(); }
    { const b=await L.launch({geo:GEO,name:'g425c-fail',store:STORE});await standIn(b.ctx,CLOUD,{fail:true});await b.open();await b.settle(1200);
      try{await P.states['online-continue'](b);}catch(e){L.note('C fail route: '+String(e.message||e).slice(0,140));}await b.settle(800);const f0=await lobby(b);
      await tapWords(b,'^⚡ Quick match',900);const f1=await lobby(b);
      L.say(f0.qm&&!f0.unavail&&f1.mm.find===1&&f1.unavail&&!f1.finding&&f1.qm,'TC-FT-QM a search the cloud refuses says \'Quick match is not available right now. You can still play a friend with an invite code.\' and is not left searching',{f0,f1});
      await b.close(); }
    { const b=await L.launch({geo:GEO,name:'g425c-out',store:STORE});await b.open();await b.settle(1000);
      try{await P.states['online-continue'](b);}catch(e){L.note('C signed-out route: '+String(e.message||e).slice(0,140));}await b.settle(800);const s=await lobby(b);
      L.say(s.signin&&!s.qm&&!s.finding,'TC-FT-QM signed out, the Online lobby offers \'Sign in with Google\' and no Quick match: nothing can be searched',s);
      await b.close(); }
  }
  // ════════ D: Friends, Play nearby and Tournaments, signed out ════════
  if(on('d')){
    const b=await L.launch({geo:GEO,name:'g425d',store:STORE});await b.open();await b.settle(1000);let ok=true;
    try{await b.home();await b.tile('Play');await b.settle(700);}catch(e){ok=false;L.note('D route: '+String(e.message||e).slice(0,140));}
    const rows=[['^\\u{1F465} Friends$','Sign in to add friends','friends (US-FT-06)'],['^\\u{1F4CD} Play nearby$','Sign in to play nearby','nearby-players (US-FT-07)'],['^\\u{1F3C6} Tournaments$','Sign in to join tournaments','tournaments (US-FT-08)']];
    const ALL=rows.map(r=>r[1]);
    for(const [src,msg,nm] of rows){
      const pre=[];for(const m of ALL)pre.push(await leaf(b,m));const t0=await topLayer(b);
      const h=ok?await tapWords(b,src,900):{found:false};const t1=await topLayer(b);const shown=[];for(const m of ALL)if(await leaf(b,m))shown.push(m);
      L.say(h.found&&h.onTop&&pre.length===3&&pre.every(x=>x===false)&&/^\u{1F3E0} New game\b/u.test(t0),'TC-FT-SOCIAL-OUT PRECONDITION '+nm+': the New game sheet is the layer in front, it shows the tile, the tap point is the tile, and none of the three sign-in titles is up yet',{h,pre,t0:t0.slice(0,40)});
      L.say(t1.replace(/ /g,'')===(msg+'Sign inNot now').replace(/ /g,'')&&shown.length===1&&shown[0]===msg,'TC-FT-SOCIAL-OUT '+nm+': signed out, the tile opens the small pop-up under its own title, with Sign in and Not now ("'+shown.join('" + "')+'", want "'+msg+'")',{shown,t1:t1.slice(0,60)});
      const nn=await tapWords(b,'^Not now$',600);if(!nn.found)await tapWords(b,'^✕$',600);
    }
    L.say(b.errs.length===0,'TC-FT-SOCIAL-OUT zero app errors',b.errs.slice(0,3));await b.close();
  }
  // ════════ E: the upgrade messages, by their trigger ════════
  if(on('e')){
    const LAST='You have used your 3 free looks at your coach\u2019s plan. It is part of Pro, and Pro is coming. Coach mode in New game and your reviews stay free.',FIRST='Sign in first to upgrade.';
    { const b=await L.launch({geo:GEO,name:'g425e-third',store:Object.assign({ct_coachfree:'2'},STORE)});let ok=true;try{await b.open();await b.settle(1000);await H.fresh(b);}catch(e){ok=false;}
      const h=ok?await tapWords(b,COACH,1500):{found:false};const sheet=await leaf(b,'Your coach');const last=await leaf(b,LAST);const n=await b.page.evaluate(()=>localStorage.getItem('ct_coachfree'));
      L.say(h.found&&h.onTop&&sheet&&!last&&n==='3','TC-FT-PRO PRECONDITION a free player\'s third Coach look opens the plan and is counted (ct_coachfree 2 -> '+n+'), with no upgrade message',{h,sheet,last,n});await b.close(); }
    { const b=await L.launch({geo:GEO,name:'g425e-fourth',store:Object.assign({ct_coachfree:'3'},STORE)});let ok=true;try{await b.open();await b.settle(1000);await H.fresh(b);}catch(e){ok=false;}
      const h=ok?await tapWords(b,COACH,1500):{found:false};const sheet=await leaf(b,'Your coach');const last=await leaf(b,LAST);const t=await topLayer(b);
      L.say(h.found&&h.onTop&&!sheet&&last&&/^Account\b/.test(t)&&t.includes(require('../app-settings').appName()+' Pro'),'TC-FT-PRO the fourth look opens no plan: the Account sheet is up, showing Pro and \''+LAST+'\'',{h,sheet,last,t:t.slice(0,80)});
      const coming=await leaf(b,'Pro is coming.');const m=await tapWords(b,'^(Monthly|Annual)\\b',700);const first=await leaf(b,FIRST);
      L.say(coming&&!m.found&&!first,'TC-FT-PRO signed out, the card says \'Pro is coming.\' and has no plan to tap, so \''+FIRST+'\' is never said (a plan button '+(m.found?'is':'is not')+' there)',{coming,m,first});
      L.say(b.errs.length===0,'TC-FT-PRO zero app errors',b.errs.slice(0,3));await b.close(); }
  }
},'425-feature-cases-opening-notation-online-pro');
