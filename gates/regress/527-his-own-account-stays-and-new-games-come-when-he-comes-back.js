'use strict';
// GEOMETRY [batch 18 B1, RV70]: the refusal of a ninth account at his phone (kunal761, 375x761), the narrowest named phone (se, 320x568) and a phone on its side with his insets (812x375, 0,21,47,47),
// because its words and buttons are new; everything else is behaviour and is read at 375x761.
// gates/regress/527-his-own-account-stays-and-new-games-come-when-he-comes-back.js - EIGHT ACCOUNTS IS THE MOST, AND NONE IS TAKEN OFF FOR A NINTH; NEW GAMES COME IN WHENEVER HE LOOKS AT THE
// LIST; THE LIST AND ITS ACCOUNTS STAY WHERE HE LEFT THEM. TC-RV70-a..o, US-R340.
//
// WHY [jobs/his-own-account-never-drops-out-and-new-games-come-when-he-comes-back-2026-12-23]: five faults the final read of batch 18 found on the Review list, 23 Dec 2026.
//  1. With eight accounts listed a ninth name took the first one off with all its games and without a word. Every visit refreshes them all in turn, so the first one was his own.
//  2. He plays on Chess.com and comes back to the app with the list open: nothing was asked for, however long he had been away; and a check that failed counted as done for five minutes.
//  3. The download button on the folded Add games row opened the whole panel when the name box is empty, and his list went down by it.
//  4. The accounts changed places at every refresh while he read them, so a tap on "mine" could land on the next one.
//  5. A game opened below row 40 and closed again left the list higher than he left it.
// WHAT IT ASSERTS:
//  (a) eight listed, a ninth typed and fetched: it is not asked for, the eight stay with his own first and its games in the store, and the box says that eight is the most and names the ninth;
//  (b) its words are whole, 12 points or more, inside the screen, its two buttons 44 tall; (c) Choose one to remove opens the accounts, and with one removed the ninth is fetched and listed.
//  (d) back at the app within five minutes of an answer nothing is asked; (e) after six, with the list still open, every account is, once, and a game played meanwhile is at the top; (f) the same
//      when he closes a review; (g) a check that failed rests nobody: with the connection back the next opening asks again, and the one after that, within five minutes of the answers, does not.
//      (o) Back at the app before the phone's connection is, the round is tried once more by itself, 4 s on.
//  (h) the row's download button with an empty box asks for every account and the row stays folded, the first card where it was; (i) the row he opened himself is folded again at the next visit.
//  (j) while the accounts are refreshed one after another the chips and the Accounts sheet keep their order. (k) A game opened at about row 90 and closed: the list is where he left it, the same card
//      in the same place, in the first frame that shows cards and after.
//  (l) his two phones with eleven accounts between them: his own stays, the three that went are named the next time he opens Review; (m) OK puts the note away for good.
//  (n) in Node, on the app's own rule: only an answer that worked rests an account.
// chess.com is a stand-in here: it answers one month for any name, can be made unreachable, and can hold each answer back. The clock is driven (ct g527_skew ms are added to Date.now).
// CT_G527_ONLY=A,B,C,D,E,F,N runs some blocks (A: a, b, c; B: d, e, f, g, o; C: h, i; D: j; E: k; F: l, m; N: n), CT_G527_GEOS the sizes of A. A part is never the whole gate.
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3', and no line depends on it: requests, names, places and words are read, and the one review that is opened stands in the store with its numbers. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=25 red=12 scope=trial:6958af31aad2 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/his-own-account-never-drops-out-and-new-games-come-when-he-comes-back-2026-12-23.json, break a-ninth-takes-one-off: a ninth name is fetched and one of the eight goes for it, without a word - red: TC-RV70-a, TC-RV70-b; the real code (bundle f54819fb7dee) 25 of 25 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=25 red=2 scope=trial:a3557ce857b6 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/his-own-account-never-drops-out-and-new-games-come-when-he-comes-back-2026-12-23.json, break nothing-is-asked-when-he-comes-back: he comes back to the app with the list open and the game he has just played is not asked for - red: TC-RV70-e, TC-RV70-o; the real code (bundle f54819fb7dee) 25 of 25 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=25 red=2 scope=trial:b672c469c0b6 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/his-own-account-never-drops-out-and-new-games-come-when-he-comes-back-2026-12-23.json, break forty-rows-whatever-his-place: a game opened at row 90 and closed leaves the list at row 40 - red: TC-RV70-k; the real code (bundle f54819fb7dee) 25 of 25 in the same run
const L=require('../lib');const R=require('../drive/review');const fs=require('fs'),path=require('path');
const ONLY=(process.env.CT_G527_ONLY||'A,B,C,D,E,F,N').split(','),GEOS=(process.env.CT_G527_GEOS||'kunal761,se,w812h375').split(',');
const T='TC-RV70-',NAME={kunal761:'375x761',se:'320x568',w812h375:'812x375'};
const HIS='gatemine',FO=['anna1','bert2','cora3','dirk4','elsa5','fred6','gwen7'],DAY=86400000,NOW=Date.now();
const MOVES=R.PGN_OPERA.slice(R.PGN_OPERA.lastIndexOf(']')+1).trim(),EV=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','opera-review-cache.json'),'utf8')).ct_evalcache;
const pgn=(w,b)=>'[Event "Live Chess"]\n[Site "Chess.com"]\n[White "'+w+'"]\n[Black "'+b+'"]\n[Result "1-0"]\n\n'+MOVES;
const held=(who,opp,at)=>({src:'cc',acct:who,pgn:pgn(who,opp),white:who,black:opp,wr:'win',tc:'blitz',date:Math.floor(at/1000)*1000});
const LISTED=(n,o)=>{const names=[HIS,...FO].slice(0,n),G={},mine={},asked={};names.forEach((x,i)=>{G['cc:'+x]=[held(x,'Old'+x,NOW-DAY*(2+i))];asked['cc:'+x]=1;if(i)mine['cc:'+x]=false;});
  return {ct_pool:'3',ct_demodone:'1',ct_ccuser:'',ct_liuser:'',ct_acctask_swept:'1',ct_bril_reset_v1:'1',ct_accts:names.map(x=>'cc:'+x),ct_acctgames:G,ct_acctmine:mine,ct_acctasked:asked,ct_evalcache:EV,...o};};
// ── chess.com, and the clock ──
const net=async(b)=>{const n={hits:[],down:false,hold:false,wait:[],extra:[]};await b.ctx.addInitScript(()=>{try{const d=Date.now.bind(Date);Date.now=()=>d()+(+localStorage.getItem('g527_skew')||0);}catch(e){}});
  await b.ctx.route(/api\.chess\.com|lichess\.org/,async(route)=>{const u=route.request().url(),who=decodeURIComponent((/\/player\/([^/?]+)/.exec(u)||[])[1]||'?').toLowerCase(),games=/\/games\//.test(u);if(games)n.hits.push(who);
    if(n.down)return route.abort('internetdisconnected').catch(()=>{});if(n.hold&&games)await new Promise(r=>n.wait.push(r));
    const J=(o,s)=>route.fulfill({status:s||200,contentType:'application/json',body:JSON.stringify(o)}).catch(()=>{});if(!games)return J({},404);
    const d=new Date(NOW),ym=d.getUTCFullYear()+'/'+String(d.getUTCMonth()+1).padStart(2,'0');if(/archives$/.test(u))return J({archives:['https://api.chess.com/pub/player/'+who+'/games/'+ym]});
    const G=[['Old'+who,NOW-DAY*(2+Math.max(0,[HIS,...FO].indexOf(who)))],...n.extra.filter(x=>x[0]===who).map(x=>[x[1],x[2]])];
    return J({games:G.map(([o,at],i)=>({url:'https://www.chess.com/game/live/'+i,pgn:pgn(who,o),white:{username:who,result:'win'},black:{username:o,result:'resigned'},time_class:'blitz',rules:'chess',end_time:Math.floor(at/1000)}))});});
  n.asked=()=>{const h=n.hits.splice(0);return [...new Set(h)].join(' ')||'nobody';};n.quiet=async(ms)=>{let last=-1;for(let i=0;i<60;i++){if(n.hits.length===last)return;last=n.hits.length;await b.settle(ms||500);}};
  /* the names asked for in one round: until k of them have been (15 s at most) and it has been quiet a while, so a busy machine cannot end it between two accounts; k 0: nobody within 2 s */
  n.round=async(k)=>{if(!k)await b.settle(1500);for(let i=0;i<60&&new Set(n.hits).size<k;i++)await b.settle(250);await n.quiet(700);return n.asked();};
  n.step=()=>{const w=n.wait.splice(0);w.forEach(r=>r());return w.length;};return n;};
const until=async(b,f,ms)=>{const t=Date.now();while(Date.now()-t<(ms||8000)){if(await f().catch(()=>false))return true;await b.settle(200);}return false;};
const skew=(b,min)=>b.page.evaluate((ms)=>localStorage.setItem('g527_skew',String(ms)),min*60000);
const start=async(geo,name,store,init)=>{const b=await L.launch(L.geoOpts({geo,dev:false,name:'g527'+name,store,...(geo==='w812h375'?{realInsets:'0,21,47,47'}:{})}));const n=await net(b);if(init)await b.ctx.addInitScript(init[0],init[1]);await b.open();return [b,n];};
const list=async(b)=>{await b.tile('Review');await b.page.waitForSelector('[data-ct="game-row"]',{timeout:15000});await b.settle(500);};
const visit=async(b)=>{await b.home();await b.settle(400);await list(b);};
const back=(b)=>b.page.evaluate(()=>{document.dispatchEvent(new Event('visibilitychange'));window.dispatchEvent(new Event('focus'));});   // what a browser says when he comes back to the app
const store=(b,k)=>b.page.evaluate((k)=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}},k);
const listed=async(b)=>((await store(b,'ct_accts'))||[]).map(x=>x.replace(/^cc:/,''));
const cards=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="game-names"]')].filter(e=>e.getBoundingClientRect().height>0).slice(0,4).map(e=>(e.innerText||'').replace(/\s+/g,' ').replace(/^!! ?/,'').trim()));
const panel=(b)=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('textarea,input')].find(x=>/^Paste( a game)?$/.test(x.placeholder||''));return !!e&&e.getBoundingClientRect().height>0;});
const type=async(b,v)=>{if(!(await panel(b)))await press(b,'add-games-toggle',400);const i=b.page.locator('input[placeholder="Username"]').first();await i.fill(v);await b.settle(150);};
const press=async(b,ct,ms)=>{await b.page.locator('[data-ct="'+ct+'"]').last().click();await b.settle(ms==null?400:ms);};   // scrolled to where a finger could reach it, then tapped
const NOTE=()=>{const t=[...document.querySelectorAll('body *')].find(e=>!e.children.length&&/accounts is the most this list holds/.test(e.textContent||'')&&e.getBoundingClientRect().height>0);if(!t)return null;const x=t.parentElement,v=[...x.querySelectorAll('*')].filter(e=>!e.children.length&&(e.textContent||'').trim());
  const q=x.getBoundingClientRect();return {t:(x.innerText||'').replace(/\s+/g,' ').trim(),l:Math.round(q.left),r:Math.round(q.right),vw:innerWidth,pt:Math.min(...v.map(e=>parseFloat(getComputedStyle(e).fontSize))),cut:v.filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline').length,
    btn:[...x.querySelectorAll('button')].map(b=>({t:b.innerText.trim(),h:Math.round(b.getBoundingClientRect().height),cut:b.scrollWidth>b.clientWidth+1}))};};
const errs=(b,q)=>L.say(b.errs.filter(e=>!/RuntimeError: unreachable|ERR_INTERNET_DISCONNECTED|Failed to load/.test(e)).length===0,q+'z zero app errors',b.errs.slice(0,3));
const arm=(q,e)=>L.say(false,q+'the walk stopped: '+String(e&&e.message||e).split('\n')[0].slice(0,200));
const CLOUD=(o)=>{try{const me={uid:'g527',name:'Gate',email:'',photo:''},un=()=>()=>{};const base={ready:true,user:me,onAuth(cb){setTimeout(()=>{try{cb(me);}catch(e){}},40);},proWatch(cb){return ()=>{};},load:async()=>o.doc,save:async()=>{},signOut:async()=>{},gameList:async()=>[],friendId(){return me.uid;},
    friendsWatch(cb){setTimeout(()=>{try{cb({incoming:[],friends:[]});}catch(e){}},0);return ()=>{};},gameWatch:un(),nearbyList:un(),tourList:un(),tourWatch:un(),gameLeave(){},mmCancel(){}};
  const s=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return s;},set(v){}});}catch(e){}};

L.run(async()=>{
  // ════════ N: the rule of the five minutes, in Node ════════
  if(ONLY.includes('N')){const q='node '+T+'n ';try{const src=fs.readFileSync(path.join(__dirname,'..','..','chess.jsx'),'utf8');const m=/^function acctDue\([\s\S]*?\n\}/m.exec(src);if(!m)throw new Error('acctDue is not in chess.jsx');
      const F={'cc:a':{ok:1000,at:1000},'cc:b':{at:100000},'cc:c':{ok:1000,at:399000},'cc:d':{ok:200000,at:200000}};const due=new Function('F','const acctFreshLoad=()=>F;'+m[0]+';return acctDue;')(F);
      const at=(t)=>due(['cc:a','cc:b','cc:c','cc:d','cc:e','x'],['cc:e'],t,300000).join(' ');
      L.say(at(400000)==='cc:a cc:b cc:c'&&at(1000+300000)==='cc:b',q+'an account rests for five minutes after an answer that worked, a try that failed rests nobody: '+at(400000)+' / '+at(301000));}catch(e){arm(q,e);}}
  // ════════ A: a ninth ════════
  if(ONLY.includes('A'))for(const g of GEOS){const q=NAME[g]+' '+T;const [b,n]=await start(g,'a-'+g,LISTED(8));
    try{await list(b);await n.round(8);const l0=await listed(b);await type(b,'zoe99');await press(b,'import-fetch',400);const a=await n.round(0),l1=await listed(b),note=await b.page.evaluate(NOTE);
      const mine=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="game-names"]')].filter(e=>/ vs gatemine\b/.test((e.innerText||'').replace(/\s+/g,' '))).length);
      L.say(l0.length===8&&l0[0]===HIS&&l1.join()===l0.join()&&mine>0&&a==='nobody',q+'a eight accounts listed, a ninth fetched: '+a+' is asked, the list stays '+l1.length+' long with '+l1[0]+' first, his games are there ('+mine+')',{l0,l1,a});
      L.say(!!note&&/^8 accounts is the most this list holds\. To add zoe99, remove one of them first\./.test(note.t),q+'a and the screen says so: "'+(note&&note.t)+'"',note);
      L.say(!!note&&note.pt>=12&&note.cut===0&&note.l>=0&&note.r<=note.vw&&note.btn.length===2&&note.btn.every(x=>x.h>=44&&!x.cut),q+'b its words are whole, '+(note&&note.pt)+' points or more, and its buttons 44 tall ('+(note?note.btn.map(x=>x.t+' '+x.h).join(', '):'none')+')',note);
      if(g==='kunal761')await b.shot('rv70-eight-is-the-most-375x761');
      const pick=b.page.locator('button',{hasText:/^Choose one to remove$/}).first();await pick.scrollIntoViewIfNeeded();await pick.click();await b.settle(500);const rows=await b.page.locator('[data-ct="acct-row"]').count();
      await b.page.locator('[data-ct="acct-row"][data-acct="cc:dirk4"] [data-ct="acct-rm"]').click();await b.settle(300);await press(b,'acct-rm-yes',500);await press(b,'acct-done',500);const gone=await b.page.evaluate(NOTE);
      await press(b,'import-fetch',400);const a2=await n.round(1);await until(b,async()=>(await listed(b)).length===8);const l2=await listed(b);
      L.say(rows===8&&gone===null&&a2==='zoe99'&&l2.length===8&&l2[0]===HIS&&l2.indexOf('dirk4')<0&&l2.indexOf('zoe99')===7,q+'c Choose one to remove shows the '+rows+'; with one removed the note is gone and Fetch asks for '+a2+', which joins at the end ('+l2.join(' ')+')',{rows,gone,l2});
    }catch(e){arm(q+'a ',e);}
    errs(b,q);await b.close();}
  // ════════ B: coming back, and a check that failed ════════
  if(ONLY.includes('B')){const q='375x761 '+T;const [b,n]=await start('kunal761','b',LISTED(3));const ALL=[HIS,'anna1','bert2'].join(' '),set=(s)=>s.split(' ').sort().join(' ');
    try{await list(b);const a0=await n.round(3);await back(b);const a1=await n.round(0);
      L.say(set(a0)===set(ALL)&&a1==='nobody',q+'d opening the list asks for '+a0+'; back at the app within five minutes of the answers: '+a1,{a0,a1});
      n.extra.push([HIS,'Newcomer8',NOW-60000]);await skew(b,6);await back(b);const a2=await n.round(3);await until(b,async()=>/^Newcomer8/.test((await cards(b))[0]||''));const c=await cards(b);
      L.say(set(a2)===set(ALL)&&/^Newcomer8 vs gatemine\b/.test(c[0]||''),q+'e after six, the list still open: '+a2+' are asked, and the game he played meanwhile is at the top ("'+c[0]+'")',{a2,c});
      await b.page.locator('[data-ct="game-names"]').first().click();await b.page.waitForSelector('[data-ct="rev-summary-back"]',{timeout:60000});await b.settle(400);n.asked();await skew(b,12);await b.tapCt('rev-summary-back',600);const a3=await n.round(3);
      L.say(set(a3)===set(ALL),q+'f a review closed six minutes later brings him to the list, and '+a3+' are asked',{a3});
      n.down=true;await skew(b,18);await visit(b);const a4=await n.round(3);n.down=false;await visit(b);const a5=await n.round(3);await visit(b);const a6=await n.round(0);
      L.say(set(a4)===set(ALL)&&set(a5)===set(ALL)&&a6==='nobody',q+'g no connection: '+a4+' are tried; with it back the next opening asks again ('+a5+'), and the one after, within five minutes of the answers, asks '+a6,{a4,a5,a6});
      await skew(b,24);n.down=true;n.extra.push([HIS,'Latecomer9',NOW-30000]);await back(b);const a7=await n.round(3);n.down=false;const a8=await n.round(3);await until(b,async()=>/^Latecomer9/.test((await cards(b))[0]||''));const c8=await cards(b);
      L.say(set(a7)===set(ALL)&&set(a8)===set(ALL)&&/^Latecomer9 vs gatemine\b/.test(c8[0]||''),q+'o back at the app while its connection is still asleep: '+a7+' are tried, and once more 4 s on ('+a8+'), and the new game is at the top ("'+c8[0]+'")',{a7,a8,c8});
    }catch(e){arm(q+'e ',e);}
    errs(b,q);await b.close();}
  // ════════ C: the download button on the folded row ════════
  if(ONLY.includes('C')){const q='375x761 '+T;const [b,n]=await start('kunal761','c',LISTED(3));const top=()=>b.page.evaluate(()=>{const r=[...document.querySelectorAll('[data-ct="game-row"]')].find(e=>e.getBoundingClientRect().height>0);return r?Math.round(r.getBoundingClientRect().top):null;});
    try{await list(b);await n.round(3);const o0=await panel(b),t0=await top();await b.tapCt('add-games-fetch',400);const a=await n.round(3);await b.settle(400);const o1=await panel(b),t1=await top();
      L.say(!o0&&!o1&&a.split(' ').length===3&&t0!==null&&t0===t1,q+'h the row\'s download button with no name in the box asks for '+a+', the row stays folded and the first card stays at '+t1+' (it was at '+t0+')',{o0,o1,t0,t1,a});
      await press(b,'add-games-toggle',400);const o2=await panel(b);await visit(b);const o3=await panel(b);L.say(o2&&!o3,q+'i the row he opened himself is folded again at the next visit',{o2,o3});
    }catch(e){arm(q+'h ',e);}
    errs(b,q);await b.close();}
  // ════════ D: the order of the accounts ════════
  if(ONLY.includes('D')){const q='375x761 '+T;const [b,n]=await start('kunal761','d',LISTED(4));
    try{await list(b);await n.round(4);await press(b,'add-games-toggle',400);const chips=()=>b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="acct-chip"]')].map(e=>e.getAttribute('data-acct').slice(3)).join(' '));const o0=await chips();
      n.hold=true;await skew(b,6);await back(b);const seen=new Set();let steps=0;for(let i=0;i<40&&steps<8;i++){await b.settle(200);seen.add(await chips());if(n.step())steps++;else if(steps>3)break;}n.hold=false;n.step();await n.quiet();seen.add(await chips());
      await press(b,'acct-gear',500);const sheet=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="acct-row"]')].map(e=>e.getAttribute('data-acct').slice(3)).join(' '));
      L.say(o0.split(' ').length===4&&seen.size===1&&[...seen][0]===o0&&sheet===o0&&n.asked().split(' ').length===4&&steps>=4,q+'j while the four accounts are refreshed one after another ('+steps+' answers) the chips keep their order: '+[...seen].join(' | ')+'; the Accounts sheet: '+sheet,{o0,seen:[...seen],sheet,steps});
    }catch(e){arm(q+'j ',e);}
    errs(b,q);await b.close();}
  // ════════ E: his place below row 40 ════════
  if(ONLY.includes('E')){const q='375x761 '+T;const many=Array.from({length:130},(_,i)=>held(HIS,'Opp'+String(i).padStart(3,'0'),NOW-DAY-i*3600000));const [b,n]=await start('kunal761','e',LISTED(1,{ct_acctgames:{['cc:'+HIS]:many}}));
    try{n.down=true;await list(b);await b.page.waitForFunction(()=>document.querySelectorAll('[data-ct="game-row"]').length>=130,null,{timeout:15000});
      const at=()=>b.page.evaluate(()=>{const r=document.getElementById('root'),y=innerHeight*0.45,e=[...document.querySelectorAll('[data-ct="game-row"]')].find(x=>{const q=x.getBoundingClientRect();return q.top<=y&&q.bottom>y-12;});
        return {st:Math.round(r.scrollTop),name:e?(e.querySelector('[data-ct="game-opp"]').innerText||'').trim():null,top:e?Math.round(e.getBoundingClientRect().top):null,rows:document.querySelectorAll('[data-ct="game-row"]').length};});
      await b.page.evaluate(()=>{const r=document.getElementById('root'),e=document.querySelectorAll('[data-ct="game-row"]')[90];r.scrollTop+=e.getBoundingClientRect().top-innerHeight*0.4;});await b.settle(700);const p0=await at();
      await b.page.locator('[data-ct="game-opp"]',{hasText:p0.name}).first().click();await b.page.waitForSelector('[data-ct="rev-summary-back"]',{timeout:60000});await b.settle(400);
      await b.page.evaluate(()=>{window.__g527=null;const f=()=>{const e=document.querySelector('[data-ct="game-row"]');if(e&&e.getBoundingClientRect().height>0){window.__g527={st:Math.round(document.getElementById('root').scrollTop),rows:document.querySelectorAll('[data-ct="game-row"]').length};return;}requestAnimationFrame(f);};requestAnimationFrame(f);});
      await b.tapCt('rev-summary-back',900);const first=await b.page.evaluate(()=>window.__g527),p1=await at();
      L.say(/^Opp0(8|9)\d$/.test(p0.name||'')&&p1.name===p0.name&&Math.abs(p1.st-p0.st)<=2&&Math.abs(p1.top-p0.top)<=2,q+'k "'+p0.name+'" opened at '+p0.st+' down the list and closed: the list is at '+p1.st+', the same card in the same place ("'+p1.name+'")',{p0,p1});
      L.say(!!first&&Math.abs(first.st-p0.st)<=2,q+'k in the first frame that shows cards already (at '+(first&&first.st)+', '+(first&&first.rows)+' cards drawn)',first);
    }catch(e){arm(q+'k ',e);}
    errs(b,q);await b.close();}
  // ════════ F: two phones, eleven accounts ════════
  if(ONLY.includes('F')){const q='375x761 '+T;const t0=NOW-9*DAY,mk=(l,t)=>{const o={};l.forEach((x,i)=>{o['cc:'+x]=[t+i*1000,0];});return o;},other=['hans8','ines9','jack0'];
    const doc={ctProgress:{ct_accts:JSON.stringify(other.map(x=>'cc:'+x)),ct_syncmeta:JSON.stringify({t:{},s:{ct_accts:mk(other,NOW-DAY)}})}};
    const [b,n]=await start('kunal761','f',LISTED(8,{ct_syncmeta:{t:{},s:{ct_accts:mk([HIS,...FO],t0)}}}),[CLOUD,{doc}]);
    try{let l=[];for(let i=0;i<40;i++){l=await listed(b);if(l.indexOf('jack0')>=0)break;await b.settle(400);}await list(b);const s1=await b.page.evaluate(NOTE);
      L.say(l.length===8&&l.indexOf(HIS)>=0&&other.every(x=>l.indexOf(x)>=0),q+'l DENOMINATOR eleven accounts on two phones: this one keeps eight, his own and the three of the other among them ('+l.join(' ')+')',{l});
      const out=FO.filter(x=>l.indexOf(x)<0);L.say(!!s1&&out.length===3&&out.every(x=>s1.t.indexOf(x)>=0)&&/^8 accounts is the most this list holds\./.test(s1.t)&&s1.pt>=12&&s1.cut===0&&s1.btn.every(x=>x.h>=44),q+'l and it names the ones that went: "'+(s1&&s1.t)+'"',{s1,out});
      await b.shot('rv70-two-phones-more-than-eight-375x761');const ok=b.page.locator('button',{hasText:/^OK$/}).first();await ok.scrollIntoViewIfNeeded();await ok.click();await b.settle(400);const s2=await b.page.evaluate(NOTE);await visit(b);const s3=await b.page.evaluate(NOTE);
      L.say(s2===null&&s3===null&&(await store(b,'ct_acctout'))===null,q+'m OK puts it away, and it is not there at the next visit',{s2,s3});
    }catch(e){arm(q+'l ',e);}
    errs(b,q);await b.close();}
},'527-his-own-account-stays-and-new-games-come-when-he-comes-back');
