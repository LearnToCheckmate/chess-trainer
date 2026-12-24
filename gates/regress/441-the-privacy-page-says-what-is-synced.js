'use strict';
// gates/regress/441-the-privacy-page-says-what-is-synced.js - THE PRIVACY PAGE'S LIST AND THE APP'S OWN LIST ARE THE SAME, AND THE SIGN OUT SHEET AGREES. TC-AC6a..k.
//
// WHY [batch 18 #557 B2, AC6; jobs/the-privacy-page-and-sign-out-say-what-is-synced-2026-12-23; the app audit's finding A7-03; bug 11 of his 23 Dec list]:
// the page said 'Not synced: linked usernames, imported games and game reviews stay on your device' and the Sign out sheet said linked usernames 'are kept only on this
// device', while the app had been sending the usernames, the accounts he follows, his saved coach games and their notes, the followed players' brilliant moves, sound,
// piece set, the chosen opponent and the review depth to the account since #550. The page went stale because nothing compared it with the app. This gate does, both ways.
// HOW THE TWO ARE COMPARED: each line of the page's synced list carries data-sync, the app's own names of what the line covers (a hook this build added - so the WORDS of the
// line are read too, one expected phrase for each name, and a name this gate has no phrase for is red until the page and the table below both have it).
//  THE APP'S LIST is read from the bundle under test (the SYNC_KEYS array, and the fields of every other save to the account) and from index.html's own writes to users/{uid};
//  (a) DENOMINATOR both lists were found, 25 or more names each;
//  (b) everything the app syncs is on the page; (c) nothing is on the page that the app does not sync; (d) each line says in words what its names are;
//  (e) what the page lists as kept on the device is really in the app and really not synced, and that list names no username;
//  (f) every collection the cloud functions and index.html keep (functions/*.js, index.html) is named on the page (data-store), unless it holds nothing of the player's,
//      is written in the Firebase console only, or belongs to a feature that is switched off in chess.jsx - which must be on the page the day its switch is turned on.
//  THE APP ITSELF, signed in on a recording stand-in for the cloud (no live service is ever called):
//  (g) what it really sends to the account is all on the page, and the linked usernames are among it;
//  (h) the Sign out sheet says the usernames he linked or follows and his coach games stay in the account, and that only imported games and their reviews are on this
//      device; (i) its words are whole, on screen and 12px or more, its four sentences start on one left edge, and both its buttons can be reached, at his phone, the small
//      phone and sideways;
//  BATCH 18 AC13 (jobs/signing-out-names-what-only-this-device-has-and-keeps-his-tactics-ticks-2026-12-23): TC-AC13a every name the app stores under is on one of the two lists or in the
//      table below with what it is, so a new store cannot come in unseen; b the page says, in its list and under signing out, that the game in progress and pasted games older than the newest
//      20 are only on the device; c with 23 pasted games and a game in progress the Sign out sheet names the 3 oldest and the game before he taps. What it leaves out when there is nothing is
//      gate 473's. (AC16, batch 18, jobs/his-pasted-games-are-kept-in-the-account-2026-12-23: until then all his pasted games were on the device only, and b and c read three.)
//  (j) the page is readable there: no sideways scrolling, every line of the two lists painted, 12px or more; (k) zero app errors.
// THE ENGINE BRANCH: nothing here asks an engine for anything; ct_pool '3' keeps the review pool off.
// CT_PRIVACY and CT_INDEX name another copy of the page or of index.html (the controls). CT_G441_ONLY=lists runs (a)-(f) alone, with no browser window opened for the app.
// KNOW ITS LIMIT: the words are checked by one phrase a name, not understood; what Google or Stripe keep is not the app's to read; his contact address, the operator's name
// and the other bracketed facts of the page are job AC3's and are not read here.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=28 red=1 scope=trial:0b1699603dbd how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/signing-out-names-what-only-this-device-has-and-keeps-his-tactics-ticks-2026-12-23--page.json, break a-new-store-nobody-named: the app stores something under a name that neither the page nor the gate's table knows - red: TC-AC13a; the real code (bundle 181081466c1e) 28 of 28 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=28 red=6 scope=trial:418e803eb8f6 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/signing-out-names-what-only-this-device-has-and-keeps-his-tactics-ticks-2026-12-23--page.json, break the-sheet-says-nothing-of-them: the Sign out sheet does not name his pasted games and the game in progress - red: TC-AC13c, TC-AC6i; the real code (bundle 181081466c1e) 28 of 28 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=28 red=5 scope=trial:0b8fb07a5777 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-privacy-page-and-sign-out-say-what-is-synced-2026-12-23.json, break usernames-back-under-not-synced: the page says again that the linked usernames stay on the device, though the app sends them to the account - red: TC-AC6b, TC-AC6e, TC-AC13a, TC-AC13b, TC-AC6g; the real code (bundle 7e91384666e4) 28 of 28 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=28 red=3 scope=trial:5ab39af3712d how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-privacy-page-and-sign-out-say-what-is-synced-2026-12-23.json, break a-new-synced-thing-the-page-does-not-name: a later build syncs the Ask why questions and nobody tells the page - red: TC-AC6b, TC-AC6e, TC-AC6g; the real code (bundle 7e91384666e4) 28 of 28 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=28 red=12 scope=trial:fa4c1204dd20 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-privacy-page-and-sign-out-say-what-is-synced-2026-12-23.json, break sign-out-says-usernames-stay-on-the-phone: the Sign out sheet says the linked usernames are kept only on this device, as before - red: TC-AC6h, TC-AC6i, TC-AC13c; the real code (bundle 7e91384666e4) 28 of 28 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=28 red=1 scope=trial:5b3075314e62 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-privacy-page-and-sign-out-say-what-is-synced-2026-12-23.json, break the-daily-counts-are-not-said: the cloud functions keep a daily count of photos and questions under his user id and the page does not say so - red: TC-AC6f; the real code (bundle 7e91384666e4) 28 of 28 in the same run
const fs=require('fs'),path=require('path');const L=require('../lib');const APP_NAME=require('../app-settings').appName();   // WB1 (batch 18): from app-settings.json
const ROOT=path.join(__dirname,'..','..');const PAGE=process.env.CT_PRIVACY||path.join(ROOT,'privacy.html'),IDX=process.env.CT_INDEX||path.join(ROOT,'index.html'),APP=process.env.CT_APP||path.join(ROOT,'app.js');
const ONLY=process.env.CT_G441_ONLY||'';
const norm=s=>String(s||'').replace(/\s+/g,' ').trim();
// what each name is called on the page
const WORDS={ct_learnprog:/lines you have learned/i,ct_train:/opening training/i,ct_lessonfin:/lessons you finished/i,ct_firststeps:/place in First steps/i /* LS44 (batch 18, B9): on this device only until then */,ct_lastlesson:/last lesson you opened/i,ct_daily:/streaks/i,ct_daily3:/daily goals/i,ct_achv:/achievements/i,
  pz:/puzzles you solved/i,ct_pzshown:/were shown/i,ct_rating:/your rating/i,ct_rated:/online games are already counted/i,ct_elo:/computer's level/i,ct_bot:/opponent you chose/i,ct_gamestats:/game statistics: for each game you reviewed, its date, the two players' names/i,ct_gdepth:/review depth/i,
  ct_mymistakes:/saved mistakes/i,ct_spotwork:/practiced of your trouble spots/i /* DR13 (batch 18, B13) */,ct_mybrilliancies:/brilliant moves/i,ct_followbril:/brilliant moves of players you follow, with their usernames/i,ct_coachgames:/coach games, with their notes/i,ct_coachstyle:/its look/i,ct_coachtargets:/lessons you are aiming for/i,
  ct_coachtier:/your level/i,coachfree:/free looks you have used/i,ct_ccuser:/Chess\.com and Lichess usernames you linked/i,ct_liuser:/Chess\.com and Lichess usernames you linked/i,ct_accts:/accounts you follow/i,ct_acctmine:/are yours/i,ct_acctasked:/you said/i,ct_tacsolved:/ticks in Tactics/i,
  handle:{test:(t)=>t.toLowerCase().includes(APP_NAME.toLowerCase()+' username, the @name')},theme:/board colors/i,skin:/style/i,ct_pieceSet:/piece set/i,ct_depth:/board depth/i,ct_hideEval:/evaluation bar/i,ct_evalgraph:/graph/i,ct_sound:/sound/i,hintprefs:/hint preferences/i,games:/codes of your online games/i,
  ask18:/said that you are 18 or older/i /* SC7 (batch 18, B15): the yes before the first Ask why question, kept with the account and taken back under More settings */,
  ct_pasted:/newest 20 games you pasted into Review and the last 30 games you finished here .*with their game reviews/i /* AC16 (batch 18, B2): he had them on one phone only */,ct_chatok:/agreed to the rules for chat/i /* ON8 (batch 18, B2) */};
// batch 18 AC13: what is kept on the device only, and what the page calls it
const ONLYHERE={acctgames:/games you import/i,ct_keptgame:/in the middle of/i,ct_evalcache:/game reviews/i,ct_anapart:/game reviews/i,ct_acctwait:/game reviews/i /* RV65: what reviews found in an account's games, until he says whose it is */,ct_spots:/game reviews/i /* DR12 (batch 18, B13): what the engine read of his games for Your trouble spots, a review's figures after move 10 and after move 20 and the moves he missed; it is read again when it is gone */,ct_askwhy:/questions you ask/i,ct_feedback_notes:/notes you type/i,ct_feedback:/thumbs/i};
// and every other name the app stores under, with what it is: none of them is a thing the player made. A store that is in neither list and not here turns TC-AC13a red, until someone has
// said what it is - pasted games and the game in progress came in on batch 18 and the page did not know them
const OTHER={'once done':'ct_acctask_swept ct_acctgames_migrated ct_bril_reset_v1 ct_evalmig361 ct_evalmig550 ct_libmig549 ct_libmig550 ct_libmig557 ct_regrade550 ct_demodone ct_welcome ct_streak_dismiss ct_coach_dismiss ct_notation',
  'how this device shows things':'ct_evalunder ct_graphsize ct_layoutgrid ct_revgrade ct_revlist ct_sideslot ct_safe','where he was':'ct_lessonplace ct_lineintro ct_tacplace ct_lastlessonname ct_firstlesson',
  'the accounts and the backup, kept in order':'ct_acctask_pending ct_acctcap ct_acctforget ct_acctfresh ct_acctout ct_syncmeta ct_owner ct_docseen ct_left ct_srvjobs','the players he blocked, a copy of what the account has (the page says it under Blocked players and reports), and how many reports he sent today':'ct_blocks ct_reports','the colours and the style the account is known to have':'ct_looksent','looked up, not his':'ct_country',
  'the move to a new address: this one has said it and handed over, that one has taken it in':'ct_moved ct_movedin',
  'switches for tests and the preview':'ct_alertson ct_asklive ct_scanphone ct_pool ct_engdet ct_book_table ct_bril_lib ct_bril_rule ct_celebrate_ms ct_errrow ct_galaside ct_galtap ct_galx ct_grades2 ct_live_review ct_missed_bril ct_pro ct_protest ct_probe_ ct_review_two ct_schold ct_scmax ct_scsteps ct_srvreview ct_vc_noring ct_vc_timeout_ms ct_walkfrom ct_walkn'};
// LS39 (batch 18, B9): ct_notation says that Read chess notation has been opened once here, so a lesson's first card stops saying where its codes are explained. It is never sent.
// ON6 (batch 18, B19): ct_alertson is the gates' switch for the Alerts page (chess.jsx ALERTS), named with the other switches above.
// SC5 (batch 18, B18): ct_scanphone is the gates' switch for the phone's own board reader (chess.jsx SCAN_PHONE), and is named there too.
// SC7 (batch 18, B15): ct_asklive is the gates' switch that opens Ask why (chess.jsx ASK_LIVE).
// WB4 (batch 18, B12): ct_moved and ct_movedin are KEPT ON THIS DEVICE AND NEVER SENT. Each holds a day and nothing he made: ct_moved, at the former address, that it was said and when it was
// handed over; ct_movedin, at the new one, when that last arrived. SYNC_KEYS has neither (TC-AC6b goes red the day it does) and the hand over itself leaves both behind (moveKey), so the
// page's two lists, which name what is his, stay as they are.
// ON8 (batch 18, B2): ct_blocks is in the account by a road of its own (the collection blocks, TC-AC6f), so it is on neither list; ct_reports is a day and a number.
// AC20 (batch 18, B2): ct_left is the note of what the last player left on a cleared phone (its colours, sound and the rest), so that it is not taken for the next player's.
// sent along with the list and not a thing of the player's: the container itself, the time of the save, the change times that merge two devices, three older copies of the last lesson
const INNER=new Set(['ctProgress','updatedAt','ct_syncmeta','ct_lastlesson549','ct_lastlesson550','ct_lastlesson557' /* LS42 */]);
const topKeys=(s,i)=>{ // the top-level property names of the object literal that opens at s[i]
  const out=[];let d=0,q=null,key='',want=true;for(let k=i;k<s.length;k++){const c=s[k];
    if(q){if(c==='\\'){k++;continue;}if(c===q)q=null;continue;}
    if(c==='"'||c==="'"||c==='`'){q=c;continue;}
    if(c==='{'||c==='['||c==='('){d++;if(d===1){want=true;key='';}continue;}
    if(c==='}'||c===']'||c===')'){d--;if(d===0){if(want&&norm(key))out.push(norm(key));return out;}continue;}
    if(d!==1)continue;if(c===','){if(want&&norm(key))out.push(norm(key));want=true;key='';continue;}
    if(c===':'&&want){out.push(norm(key));want=false;key='';continue;}if(want)key+=c;}
  return out;};
const appList=()=>{const s=fs.readFileSync(APP,'utf8');const arrs=(s.match(/\[(?:\s*["']ct_[A-Za-z0-9_]+["']\s*,?){10,}\]/g)||[]).filter(a=>a.includes('ct_learnprog')&&a.includes('ct_liuser'));
  const keys=arrs.length===1?(arrs[0].match(/ct_[A-Za-z0-9_]+/g)||[]):[];const saves=[];let i=-1;while((i=s.indexOf('.save({',i+1))>=0)saves.push(...topKeys(s,i+6));
  // AC20 (batch 18, B2): the colours, the style and the hint choices go up by one function, which leaves out what the last player left on this phone; its names are read where its object is made. Where
  // that object is not found, the save that spreads it keeps its '...' name and TC-AC6b is red.
  const lk=/\{theme:[^{}]*?,skin:[^{}]*?,hintprefs:/.exec(s);if(lk){saves.push(...topKeys(s,lk.index));for(let n=saves.length-1;n>=0;n--)if(/^\.\.\./.test(saves[n]))saves.splice(n,1);}
  const x=fs.readFileSync(IDX,'utf8');const idx=[];for(const re of [/doc\(db,\s*'users',[^)]*\)\s*,\s*\{/g,/\bmine\((?:u|meU)\s*,\s*\{/g /* AC15: the bridge's one way of writing the account's document */,/\b(?:set|update)\(uref\s*,\s*\{/g]){let m;while((m=re.exec(x)))idx.push(...topKeys(x,m.index+m[0].length-1));}
  return {arrays:arrs.length,keys,saves:[...new Set(saves)],idx:[...new Set(idx)],all:[...new Set([...keys,...saves,...idx])].filter(k=>!INNER.has(k)),src:s};};
const pageList=()=>{const h=fs.readFileSync(PAGE,'utf8').replace(/<!--[\s\S]*?-->/g,'');const txt=t=>norm(t.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&rsaquo;/g,'>'));
  const block=n=>{const m=h.match(new RegExp('<ul data-list="'+n+'">([\\s\\S]*?)</ul>'));return m?m[1]:'';};
  const items=(b,a)=>{const out=[];const re=new RegExp('<li ([^>]*)>([\\s\\S]*?)</li>','g');let m;while((m=re.exec(b))){const k=m[1].match(new RegExp(a+'="([^"]*)"'));out.push({keys:k?k[1].split(/\s+/).filter(Boolean):[],x:txt(m[2])});}return out;};
  return {synced:items(block('synced'),'data-sync'),device:items(block('device'),'data-device'),stores:[...new Set((h.match(/data-store="[^"]*"/g)||[]).flatMap(a=>a.slice(12,-1).split(/\s+/)))].filter(Boolean),text:txt(h)};};
const stores=()=>{const out={};const add=(n,w)=>{(out[n]=out[n]||new Set()).add(w);};for(const f of fs.readdirSync(path.join(ROOT,'functions')).filter(f=>/\.js$/.test(f)&&!/\.gen\.js$/.test(f))){const s=fs.readFileSync(path.join(ROOT,'functions',f),'utf8');let m;const re=/collection\(\s*["']([A-Za-z_]+)["']/g;while((m=re.exec(s)))if(s.slice(Math.max(0,m.index-60),m.index).indexOf('.doc(uid).')<0)add(m[1],'functions/'+f);}
  const x=fs.readFileSync(IDX,'utf8');let m;const re=/(?:collection|doc)\(db,\s*'([A-Za-z_]+)'/g;while((m=re.exec(x)))add(m[1],path.basename(IDX));return out;};
const STUB=(cfg)=>{const me={uid:'u-ac6',name:'Test Player',email:'test.player@example.test',photo:''};window.__sent={fields:[],prog:[],names:null};
  const base={ready:true,user:me,onAuth(cb){setTimeout(()=>{try{cb(me);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(false);}catch(e){}},50);return ()=>{};},load:async()=>null,
    save:async(d)=>{const S=window.__sent;for(const k of Object.keys(d||{}))if(!S.fields.includes(k))S.fields.push(k);const p=d&&d.ctProgress;if(p){for(const k of Object.keys(p))if(!S.prog.includes(k))S.prog.push(k);S.names=[p.ct_ccuser||null,p.ct_liuser||null];}},
    signIn(){return Promise.reject(new Error('closed'));},signOut:async()=>{},gameList:async()=>[],friendId(){return me.uid;},friendsWatch(){return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const STORE={ct_pool:'3',ct_ccuser:'test_player_cc',ct_liuser:'test_player_li',ct_coachfree:'1',ct_sound:'0',ct_pieceSet:'classic',ct_coachtargets:['Italian Game'],ct_gdepth:{x:1},
  ct_pasted:Array.from({length:23},(_,i)=>{const mv='a3 a4 b3 b4 c3 c4 d3 d4 e3 e4 f3 f4 g3 g4 h3 h4 Na3 Nc3 Nf3 Nh3'.split(' ')[i%20]+(i<20?' e5':' d5');return {src:'pg',id:'g441-'+i,pgn:'[White "Ann"]\n[Black "Bob"]\n[Result "1-0"]\n\n1. '+mv+' 1-0',white:'Ann',black:'Bob',res:'1-0',day:'2026.12.01',at:1791000000000+i,mv};}),
  ct_keptgame:{v:1,id:'g441',at:1791000000000,opp:'computer',pc:'w',elo:900,bot:'rosa',tc:null,clk:null,start:null,began:true,mv:['e2e4','e7e5'],fen:'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 1'}};
const CELLS=[{tag:'kunal761',geo:'kunal761',ins:null},{tag:'se',geo:'se',ins:null},{tag:'w812h375-insets',geo:'w812h375',ins:'0,21,47,47'}];
const tapLeaf=async(b,re,wait)=>{const h=await b.page.evaluate(([s])=>{const re=new RegExp(s,'u');const norm=s=>(s||'').replace(/\s+/g,' ').trim();const el=[...document.querySelectorAll('button')].filter(x=>(re.test(norm(x.innerText))||re.test(x.title||''))&&x.getBoundingClientRect().width>1).sort((p,q)=>{const z=e=>{let v=0;for(let n=e;n;n=n.parentElement){const c=getComputedStyle(n);if(c.position==='fixed'||c.position==='absolute')v=Math.max(v,parseInt(c.zIndex)||0);}return v;};return z(q)-z(p);})[0];if(!el)return null;el.scrollIntoView({block:'nearest'});const q=el.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};},[re]);
  if(!h)return false;await b.page.mouse.click(h.x,h.y);await b.settle(wait||500);return true;};
// the Sign out sheet's confirm, by its words: the box around 'Sign out?' and every painted run of text in it
const CONFIRM=(b)=>b.page.evaluate(()=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim(),r1=x=>Math.round(x*10)/10;const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1;};
  const t=[...document.querySelectorAll('div')].find(e=>e.children.length===0&&vis(e)&&norm(e.textContent)==='Sign out?');if(!t)return null;const box=t.parentElement;const blocks=[...box.querySelectorAll('div,span')].filter(e=>vis(e)&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()));
  const parts=[];for(const e of blocks){e.scrollIntoView({block:'nearest'});const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+Math.min(q.width/2,40),q.top+q.height/2);parts.push({x:norm(e.innerText),l:r1(q.left),r:r1(q.right),t:r1(q.top),b:r1(q.bottom),fs:parseFloat(getComputedStyle(e).fontSize),onTop:!!h&&(h===e||e.contains(h)||h.contains(e)),cut:e.scrollWidth>e.clientWidth+1&&e.clientWidth>0||e.scrollHeight>e.clientHeight+1&&e.clientHeight>0});}
  const btns=[...box.querySelectorAll('button')].filter(vis).map(e=>{e.scrollIntoView({block:'nearest'});const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return {x:norm(e.innerText),b:r1(q.bottom),onTop:!!h&&(h===e||e.contains(h))};});
  return {words:norm(box.innerText),parts,btns,vw:innerWidth,vh:innerHeight};});
L.run(async()=>{
  // ════════ the two lists ════════
  const A=appList(),P=pageList();const pk=P.synced.flatMap(i=>i.keys);
  L.say(A.arrays===1&&A.keys.length>=25&&A.saves.includes('ctProgress')&&A.idx.length>=2&&pk.length>=25&&P.device.length>=2,'TC-AC6a DENOMINATOR the app\'s list was read ('+A.keys.length+' synced keys, the other saves\' fields '+A.saves.join(' ')+', index.html\'s '+A.idx.join(' ')+') and so was the page\'s ('+P.synced.length+' lines naming '+pk.length+')',{arrays:A.arrays,keys:A.keys.length,saves:A.saves,idx:A.idx,page:pk.length,device:P.device.length});
  const missing=A.all.filter(k=>!pk.includes(k)),extra=pk.filter(k=>!A.all.includes(k)),twice=pk.filter((k,i)=>pk.indexOf(k)!==i);
  L.say(missing.length===0&&A.all.length>0,'TC-AC6b everything the app syncs is in the page\'s list ('+A.all.length+' names; missing from the page: '+(missing.join(', ')||'none')+')',missing);
  L.say(extra.length===0&&twice.length===0&&pk.length>0,'TC-AC6c the page lists nothing the app does not sync, and nothing twice (not synced: '+(extra.join(', ')||'none')+'; twice: '+(twice.join(', ')||'none')+')',{extra,twice});
  const wordless=[];for(const i of P.synced)for(const k of i.keys)if(!WORDS[k]||!WORDS[k].test(i.x))wordless.push(k+(WORDS[k]?'':' (no phrase in this gate)')+' in "'+i.x.slice(0,60)+'"');
  L.say(pk.length>0&&wordless.length===0,'TC-AC6d each line of the page says in words what it covers ('+(wordless.length?wordless.join('; '):pk.length+' names, '+P.synced.length+' lines')+')',wordless);
  const dk=P.device.flatMap(i=>i.keys);const dBad=dk.filter(k=>A.all.includes(k)||A.src.indexOf(k)<0),dNames=P.device.filter(i=>/username/i.test(i.x)).length;
  L.say(dk.includes('acctgames')&&dk.includes('ct_evalcache')&&dBad.length===0&&dNames===0&&P.device.some(i=>/games you import/i.test(i.x))&&P.device.some(i=>/game reviews/i.test(i.x)),'TC-AC6e what the page says stays on the device is in the app and is not synced ('+dk.join(' ')+'; wrong: '+(dBad.join(', ')||'none')+'), and usernames are not among it',{dk,dBad,dNames});
  const known=new Set([...pk,...dk,...pk.map(k=>'ct_'+k),...dk.map(k=>'ct_'+k),...INNER,...Object.values(OTHER).join(' ').split(' ')]),mine=[...new Set((A.src.match(/["'`]ct_[A-Za-z0-9_]+["'`]/g)||[]).map(x=>x.slice(1,-1)))],unnamed=mine.filter(k=>!known.has(k));
  L.say(mine.length>=60&&unnamed.length===0,'TC-AC13a everything the app stores on the phone is on one of the page\'s two lists or is known to be nothing of his ('+mine.length+' names; not accounted for: '+(unnamed.join(', ')||'none')+')',unnamed);
  const dumb=[];for(const i of P.device)for(const k of i.keys)if(!ONLYHERE[k]||!ONLYHERE[k].test(i.x))dumb.push(k+' in "'+i.x.slice(0,60)+'"');
  const older=P.device.some(i=>/^Games you pasted that are older than your newest 20\./.test(i.x))&&/game you are in the middle of is only on the device too, and so are pasted games older than your newest 20/i.test(P.text);   // AC16: the newest 20 are in the account now, with the last 30 he finished here
  L.say(dk.includes('ct_keptgame')&&!dk.includes('ct_pasted')&&dumb.length===0&&older,'TC-AC13b the page says that the game in progress and pasted games older than the newest 20 are only on the device, in its list and under signing out ('+(dumb.join('; ')||dk.length+' names, each in words')+(older?'':'; the older pasted games are not said')+')',dumb);
  const S=stores();const src=fs.readFileSync(path.join(ROOT,'chess.jsx'),'utf8');const sw=re=>{const m=src.match(re);return m?m[1]:null;};const SW={feedback:sw(/const FB_CLOUD_SEND\s*=\s*(true|false)/),reviewJobs:sw(/const SRV_REVIEW_DEFAULT\s*=\s*(true|false)/),pushTokens:(sw(/const SRV_REVIEW_DEFAULT\s*=\s*(true|false)/)==='false'&&sw(/const ALERTS_DEFAULT\s*=\s*(true|false)/)==='false')?'false':'true' /* ON6 (batch 18, B19): the phones' push addresses are kept for the server review's notification OR for the alerts, so the page must name them as soon as either is switched on; it was the review's switch alone */};
  const NOTHIS={users:'the synced list itself',_warm:'a start-up read, holds nothing',products:'the public price list',ownerGrants:'written in the Firebase console only'};
  const unsaid=Object.keys(S).filter(n=>!P.stores.includes(n)&&!NOTHIS[n]&&SW[n]!=='false');
  L.say(Object.keys(S).length>=10&&SW.feedback!==null&&SW.reviewJobs!==null&&unsaid.length===0,'TC-AC6f everything the cloud functions and index.html keep is named on the page ('+P.stores.join(' ')+'; switched off in the app: '+Object.keys(SW).filter(k=>SW[k]==='false').join(' ')+'; kept and not said: '+(unsaid.map(n=>n+' ('+[...S[n]].join(', ')+')').join(', ')||'none')+')',{stores:Object.keys(S),unsaid,SW});
  if(ONLY==='lists')return;
  // ════════ the app itself, signed in ════════
  for(const cell of CELLS){const T=cell.tag+' ';const ins=(cell.ins||'0,0,0,0').split(',').map(Number);
    const b=await L.launch(Object.assign({geo:cell.geo,name:'g441-'+cell.tag,store:STORE},cell.ins?{realInsets:cell.ins}:{}));await b.ctx.addInitScript(STUB,{});await b.open();await b.settle(3200);
    const sent=await b.page.evaluate(()=>window.__sent);const all=[...new Set([...sent.fields,...sent.prog])].filter(k=>!INNER.has(k));const off=all.filter(k=>!pk.includes(k));
    if(cell.tag==='kunal761')L.say(sent.prog.length>=10&&off.length===0&&!!sent.names&&sent.names[0]==='test_player_cc'&&sent.names[1]==='test_player_li','TC-AC6g '+T+'signed in, what the app sends to the account is all on the page ('+all.length+' names sent; not on the page: '+(off.join(', ')||'none')+'), the two linked usernames among it ('+JSON.stringify(sent.names)+')',{sent,off});
    await b.home();const t1=await tapLeaf(b,'^Account$',700);const t2=await tapLeaf(b,'^Sign out$',500);const c=await CONFIRM(b);const w=c?c.words:'';
    const iA=w.indexOf('Stays in your account:'),iD=w.indexOf('Only on this device:');const keep=iA>=0&&iD>iA?w.slice(iA,iD):'',dev=iD>=0?w.slice(iD).replace(/ Sign out Cancel$/,''):'';
    L.say(t1&&t2&&/Chess\.com and Lichess names you linked or follow/.test(keep)&&/coach games and their notes/.test(keep)&&/ratings/.test(keep)&&/imported games/.test(dev)&&/and their reviews/.test(dev) /* AC16: the reviews of the games he pasted or played here are in the account, so it is no longer 'and game reviews' */&&dev.indexOf('linked')<0&&dev.indexOf('username')<0,'TC-AC6h '+T+'the Sign out sheet says what stays in the account and what is only on this device ("'+(keep||w).slice(0,150)+'" / "'+dev.slice(0,110)+'")',{t1,t2,w});
    const bad=(c?c.parts:[]).filter(p=>!p.onTop||p.cut||p.fs<12||p.l<ins[2]-0.5||p.r>c.vw-ins[3]+0.5||p.b>c.vh-ins[1]+0.5||p.t<ins[0]-0.5);
    L.say(!!c&&c.parts.length>=4&&bad.length===0&&c.btns.length===2&&c.btns.every(x=>x.onTop&&x.b<=c.vh-ins[1]+0.5),'TC-AC6i '+T+'its words are whole and readable and both buttons can be reached ('+(c?c.parts.length+' lines, '+c.btns.map(x=>x.x).join(' and '):'no sheet')+(bad.length?'; not whole: '+bad.map(p=>'"'+p.x.slice(0,40)+'"').join(', '):'')+')',{bad,btns:c&&c.btns});
    const gone=w.indexOf('Only here, and gone for good if removed:');L.say(gone>iD&&iD>0&&/gone for good if removed: your 3 oldest pasted games and your game in progress\./.test(w)&&(w.indexOf('Sign out Cancel')<0||gone<w.indexOf('Sign out Cancel')),'TC-AC13c '+T+'and it names, before he taps, what nothing brings back ("'+(gone>=0?w.slice(gone,gone+110):'not said')+'")',{w});
    const edge=(c?c.parts:[]).filter(p=>/^(Remove my data|Stays in your account:|Only on this device:|Only here, and gone)/.test(p.x)).map(p=>p.l);
    L.say(edge.length===4&&Math.max(...edge)-Math.min(...edge)<=1,'TC-AC6i '+T+'its four sentences start on one left edge ('+edge.join(', ')+')',edge);
    L.say(b.errs.length===0,'TC-AC6k '+T+'zero app errors',b.errs.slice(0,3));
    const url=PAGE===path.join(ROOT,'privacy.html')?b.url+'privacy.html':'file://'+PAGE;await b.page.goto(url,{waitUntil:'load'});await b.settle(300);
    const pg=await b.page.evaluate(()=>{const li=[...document.querySelectorAll('ul[data-list] li')];const small=li.filter(e=>parseFloat(getComputedStyle(e).fontSize)<12).length;const out=li.filter(e=>{const q=e.getBoundingClientRect();return !(q.width>40&&q.height>10&&q.left>=-0.5&&q.right<=innerWidth+0.5);}).length;return {n:li.length,small,out,sw:document.documentElement.scrollWidth,vw:innerWidth};});
    L.say(pg.n===P.synced.length+P.device.length&&pg.n>0&&pg.small===0&&pg.out===0&&pg.sw<=pg.vw,'TC-AC6j '+T+'the privacy page is readable: its '+pg.n+' lines painted inside the screen at 12px or more, and no sideways scrolling ('+pg.sw+' in '+pg.vw+')',pg);
    await b.close();}
},'441-the-privacy-page-says-what-is-synced');
