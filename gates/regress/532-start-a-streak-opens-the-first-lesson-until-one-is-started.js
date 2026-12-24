'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no engine is used here (Home, a lesson's first screen, Discover and one built-in puzzle with its own answer); ct_pool keeps the
// review's workers off.
// gates/regress/532-start-a-streak-opens-the-first-lesson-until-one-is-started.js - THE STREAK CARD OPENS THE FIRST LESSON FOR WHOEVER HAS STARTED NONE. TC-HM19a..f, US-R345.
//
// WHY [#557 HM19, batch 18 B13; jobs/start-a-streak-never-lands-in-discover-for-somebody-who-has-no-lesson-yet-2026-12-23, the review screens reader's finding 14]: "A player who
// solved one puzzle, or has one mistake card, and never started a lesson still lands in Discover from Start a streak. The test in the code is the New here card's own, not 'no
// lesson started'." HM11 (gate 453) sent a new player's tap to his first lesson; the first solved puzzle took that away again, and the tap went back to 166 lessons to choose from.
//
// WHAT IT READS: the bundle under test (CT_APP), everything by its words: the streak card by 'Today n of 3', the New here card by its label, the lesson by its name on the screen,
// Discover by its question; a card or a question counts only when the point at its middle hits it. The taps are real taps at that point.
// WHAT IT ASSERTS, each line prefixed with its geometry and the player it is about:
//  TC-HM19a DENOMINATOR Home shows the streak card with the lesson undone and none to go on with, and no New here card: this player has used the app.
//  TC-HM19b with one solved puzzle, and with one mistake card, the streak card opens the first lesson - the Italian Game, or the one the welcome's answer picked.
//  TC-HM19c closing it comes back to Home, as for somebody new.
//  TC-HM19d BY HAND at kunal761: a puzzle solved on the board, Home, the card tapped (it says 1-day streak by then): the first lesson.
//  TC-HM19e once a lesson has been started nothing changes: one opened and left is gone on with by name; one watched to its end, or a day banked, still opens Discover.
//  TC-HM19f zero app errors.
// Geometries: kunal761 (his phone) runs all of it; se (320x568), w812h375r (his phone sideways with his real insets) and w1280h800 run the solved puzzle. CT_G532_GEOS narrows a run
// (a subset is never the whole gate).
// CONTROLS: gates/pairs/jobs/start-a-streak-never-lands-in-discover-for-somebody-who-has-no-lesson-yet-2026-12-23.json.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=28 red=13 scope=trial:602071de506a how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/start-a-streak-never-lands-in-discover-for-somebody-who-has-no-lesson-yet-2026-12-23.json, break only-a-new-player-gets-the-first-lesson: the tree before: the card asks whether the app has been used, so one solved puzzle or one mistake card sends the tap to Discover - red: TC-HM19b, TC-HM19c, TC-HM19d; the real code (bundle b485e68b8b15) 28 of 28 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=28 red=2 scope=trial:cb45365c133c how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/start-a-streak-never-lands-in-discover-for-somebody-who-has-no-lesson-yet-2026-12-23.json, break a-watched-lesson-counts-as-none: only a lesson opened last counts as started, so a player who watched one to its end or banked a day is sent back to his first lesson - red: TC-HM19e; the real code (bundle b485e68b8b15) 28 of 28 in the same run
const L=require('../lib');const Z=require('../drive/puzzles');
const GEOS=(process.env.CT_G532_GEOS||'kunal761,se,w812h375r,w1280h800').split(',').filter(Boolean);
const PZ=JSON.stringify({solved:{g0:1},streak:1,best:1,xp:60,online:0,onlineIds:{}}),PZKEY='chesstrainer.progress.v1';
const CARD=JSON.stringify([{fen:'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',uci:'e7e5',played:'a7a6',label:'Mistake'}]);
const NAMES=['Italian Game','Queen\'s Gambit'],CLUB='I play sometimes';   // CLUB: the welcome's answer whose first lesson is the Queen's Gambit
const look=(b)=>b.page.evaluate((NAMES)=>{const tx=e=>(e.innerText||'').replace(/\s+/g,' ').trim();
  const front=e=>{const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return null;const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>innerWidth||y>innerHeight)return null;const h=document.elementFromPoint(x,y);return h&&(h===e||e.contains(h))?{x,y}:null;};
  const on=e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;};
  const card=re=>{for(const e of document.querySelectorAll('button')){const t=tx(e);if(!re.test(t))continue;const p=front(e);if(p)return Object.assign({t},p);}return null;};
  const leaf=[...document.querySelectorAll('div,span,h1,h2,h3,b')].filter(e=>e.children.length===0&&on(e));
  return {today:card(/Today [0-3] of 3/),nh:card(/^New here\? Start here/i),name:leaf.map(tx).map(t=>t.replace(/\u2019/g,'\'')).filter(t=>NAMES.includes(t))[0]||null,discover:leaf.some(e=>/^What do you want to learn\?$/.test(tx(e))&&!!front(e))};},NAMES);
const where=(a)=>a.today?'Home is still up':a.discover?'Discover ("What do you want to learn?")':a.name?'the lesson '+a.name:'neither a lesson nor Discover';
L.run(async()=>{
  for(const geo of GEOS){const r=geo==='w812h375r',P=geo+' ';
    const b=await L.launch(Object.assign(L.geoOpts({geo:r?geo.slice(0,-1):geo,name:'532-'+geo,store:{ct_pool:'3'}}),r?{realInsets:'0,21,47,47'}:{}));await b.open();
    const KEYS=[PZKEY,'ct_mymistakes','ct_demodone','ct_learnprog','ct_lastlesson','ct_lastlessonname','ct_firstlesson','ct_daily','ct_daily3','ct_train','ct_lessonplace'];
    const set=async(o)=>{await b.page.evaluate(([KEYS,o])=>{for(const k of KEYS)localStorage.removeItem(k);for(const k in o)localStorage.setItem(k,o[k]);},[KEYS,o]);await b.open();await b.page.waitForFunction(()=>!!window.__ctLessonsLoaded,null,{timeout:15000}).catch(()=>L.note(P+'the lessons did not load in 15 s'));await b.settle(300);};
    const tap=async(c)=>{await b.page.mouse.click(c.x,c.y);await b.settle(1500);};
    const close=async()=>{await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));if(g)g.click();});await b.settle(500);
      const c=await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button[aria-label="Close lesson"]')].find(e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2;});if(!x)return false;x.click();return true;});await b.settle(900);return c;};
    const one=async(who,o,want)=>{await set(o);const h=await look(b);
      L.say(!!h.today&&/Today 0 of 3/.test(h.today.t)&&!/Continue:/.test(h.today.t)&&!h.nh,P+who+': TC-HM19a DENOMINATOR the streak card is up with no lesson to go on with, and no New here card: "'+(h.today?h.today.t.slice(0,60):'none')+'"',{nh:!!h.nh});
      let a=null;if(h.today){await tap(h.today);a=await look(b);}
      L.say(!!a&&a.name===want&&!a.discover&&!a.today,P+who+': TC-HM19b the streak card opens his first lesson, '+want+': '+(a?where(a):'no card to tap'),a);
      let c=false,z=null;if(a&&a.name&&!a.today){c=await close();z=await look(b);}
      L.say(c&&!!z&&!!z.today,P+who+': TC-HM19c closing it comes back to Home: '+(z?where(z).replace('still ',''):'no lesson was open to close'),{c});};
    await one('one solved puzzle',{[PZKEY]:PZ},'Italian Game');
    if(geo==='kunal761'){
      await one('one mistake card',{ct_mymistakes:CARD},'Italian Game');
      // the Queen's Gambit's number, from the welcome's own answer
      await b.page.evaluate(([KEYS])=>{for(const k of KEYS.concat('ct_welcome'))localStorage.removeItem(k);},[KEYS]);await b.open();await b.page.waitForFunction(()=>!!window.__ctLessonsLoaded,null,{timeout:15000}).catch(()=>{});await b.settle(300);
      await b.page.locator('[data-ct="welcome"] button',{hasText:CLUB}).first().click({timeout:5000}).catch(e=>L.note(P+'the welcome: '+String(e.message||e).slice(0,120)));await b.settle(700);
      const QG=await b.page.evaluate(()=>localStorage.getItem('ct_firstlesson'));L.say(QG!=null&&QG!=='0',P+'DENOMINATOR the welcome\'s answer "'+CLUB+'" picks a first lesson of its own (number '+QG+')',{QG});
      await one('one solved puzzle, '+CLUB+' at the welcome',{[PZKEY]:PZ,ct_firstlesson:QG||''},'Queen\'s Gambit');
      // by hand
      {let h=null,a=null,ok=true;try{await set({});await Z.startTraining(b);await Z.toPz(b,'g0'); /* RE-KEYED batch 18 PZ24 (jobs/novice-opens-with-the-simplest-boards-2026-12-23) */await b.move('e1','e8',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('e8','f8',0);await Z.waitMsg(b,/^🎉/,3000);await b.settle(1200);await b.home();await b.settle(400);h=await look(b);if(h.today){await tap(h.today);a=await look(b);}}catch(e){ok=false;L.note(P+'by hand: '+String(e.message||e).slice(0,160));}
        L.say(ok&&!!h&&!!h.today&&/1-day streak/.test(h.today.t)&&/Today 1 of 3/.test(h.today.t)&&!!a&&a.name==='Italian Game'&&!a.discover,P+'by hand: TC-HM19d a puzzle solved, the card says "'+(h&&h.today?h.today.t.slice(0,34):'none')+'" and opens the first lesson: '+(a?where(a):'no card to tap'),a);}
      // a lesson started
      for(const [who,o,want] of [['a lesson opened and left',{[PZKEY]:PZ,ct_lastlesson:QG||'1',ct_lastlessonname:'Queen\'s Gambit'},'Queen\'s Gambit'],['a lesson watched to its end',{[PZKEY]:PZ,ct_demodone:'1'},'Discover'],['a day banked on a lesson',{[PZKEY]:PZ,ct_learnprog:JSON.stringify({'Italian Game':{learned:true,days:['2026-11-05']}})},'Discover']]){
        await set(o);const h=await look(b);let a=null;if(h.today){await tap(h.today);a=await look(b);}
        L.say(!!a&&!a.today&&(want==='Discover'?a.discover&&!a.name:a.name===want&&/Continue: /.test(h.today.t)),P+who+': TC-HM19e the streak card opens what it did, '+want+': '+(a?where(a):'no card to tap'),{card:h.today&&h.today.t,a});}
    }
    const bad=b.errs.filter(e=>!/RuntimeError: unreachable/.test(e));L.say(bad.length===0,P+'TC-HM19f zero app errors ('+bad.length+')',bad.slice(0,2));
    await b.close();}
},'532-start-a-streak-opens-the-first-lesson-until-one-is-started');
