'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no engine is used here. The gate reads Home, a lesson's first screen and Discover; nothing in it
// depends on which engine a device takes.
// gates/regress/453-streak-card-opens-the-first-lesson.js - A NEW PLAYER'S STREAK CARD OPENS HIS FIRST LESSON, NOT DISCOVER. TC-HM11a..h.
//
// WHY [#557 HM11, batch 18 B13; jobs/the-streak-card-opens-the-first-lesson-2026-12-23, his idea 2 of 7, Wed 23 Dec 2026]: "While no lesson has been
// started, Home's Start a streak card opens the same first lesson as the New here card, not Discover. Once a lesson has been started nothing changes."
// The app audit's finding A1-11: a first open on the phone, New to chess picked, the streak card tapped - Discover came up, 'What do you want to
// learn?', 166 lessons to choose from, one row above the blue card that opens the Italian Game itself. "Started" is the New here card's own test.
//
// WHAT IT READS: the bundle under test (CT_APP) from a TRUE first open (L.launch welcome:true), everything found by its words - the streak card by
// 'Today n of 3', the New here card by its label, the lesson by its name on screen, Discover by its question. A card or a question counts only when the
// point at its centre hits it, because Home is a layer over the other screens and Discover is mounted behind it. The taps are real taps at that point.
// Each further state in a launch starts from an emptied store (the harness's own two keys kept) and a fresh load of the page.
// WHAT IT ASSERTS, each line prefixed with its geometry:
//  TC-HM11a DENOMINATOR the welcome's pick was made and Home shows both cards: the streak card says 'Start a streak', Today 0 of 3 and no
//           'Continue:', and the New here card is under it (beside it sideways).
//  TC-HM11b the streak card opens the pick's first lesson - the Queen's Gambit for I play sometimes, the Sicilian Defense for I'm a strong player - with
//           Home gone and Discover's question not up. KEYED AGAIN BY LS31 (batch 18, jobs/first-steps-lessons-six-to-ten-and-the-way-in-2026-12-23, his
//           pick A on question 277): for New to chess and for Skip for now, a brand new player's first lesson is First steps, the course (it was the Italian
//           Game); gate 545 holds that the Italian Game follows the course. The rule of this gate is unchanged: the same lesson as the New here card, not Discover.
//  TC-HM11c it is the lesson the New here card opens: the same start again, the blue card tapped, the same name and the same stored lesson (the course: First
//           steps again).
//  TC-HM11d closing it comes back to Home, as closing the New here card's lesson does (the course: its own Back).
//  TC-HM11e once the app has been used (a walkthrough watched to its end; no lesson to go on with) the New here card is gone and the streak card
//           opens Discover, as before.
//  TC-HM11f with a lesson to go on with the card says 'Continue: <its name>' and opens that one, as before - for a player the New here card still
//           counts as new, too.
//  TC-HM11g tapped before the lessons have loaded (lessons.js held back) both cards still open a club player's own first lesson once it is there.
//  TC-HM11h zero app errors.
// His phone (kunal761) runs all of it; 320x568, his phone sideways (761x375) and the laptop (1280x800) run New to chess (a to d) and e.
// CT_G453_GEOS=kunal761,se,w761h375,w1280h800 narrows a run (a subset is never the whole gate).
// CONTROLS: gates/pairs/jobs/the-streak-card-opens-the-first-lesson-2026-12-23.json.
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=49 red=22 scope=trial:daeb79a985d1 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-streak-card-opens-the-first-lesson-2026-12-23.json, break streak-card-back-to-discover: the streak card's Next goes to Discover for a new player again (the tree before): 166 lessons to choose from, one row above the card that opens the lesson - red: TC-HM11b, TC-HM11d, TC-HM11c, TC-HM11g; the real code (bundle c233c8b77a6b) 49 of 49 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=49 red=12 scope=trial:f5b44a852e42 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-streak-card-opens-the-first-lesson-2026-12-23.json, break not-his-pick: the streak card opens the first lesson in the list for everyone, not the one his level picked at the welcome, and closing it goes to Discover instead of Home - red: TC-HM11d, TC-HM11b, TC-HM11c, TC-HM11g; the real code (bundle c233c8b77a6b) 49 of 49 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=49 red=1 scope=trial:c61e82a0d951 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-streak-card-opens-the-first-lesson-2026-12-23.json, break forgets-the-lesson-to-go-on-with: the streak card says 'Continue: <lesson>' and opens the first lesson instead, for a player who opened a lesson and left it - red: TC-HM11f; the real code (bundle c233c8b77a6b) 49 of 49 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=49 red=9 scope=trial:ce950df4287e how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-streak-card-opens-the-first-lesson-2026-12-23.json, break everyone-counts-as-new: the test for a new player never ends: after the app has been used the New here card stays and the streak card still opens the first lesson - red: TC-HM11e, TC-HM11f; the real code (bundle c233c8b77a6b) 49 of 49 in the same run
const L=require('../lib');
const GEOS=(process.env.CT_G453_GEOS||'kunal761,se,w761h375,w1280h800').split(',');
const FULL={kunal761:1};
const ONLY=process.env.CT_G453_ONLY||'';   // 'g' runs the tap made before the lessons have loaded, alone (his phone): a try, never the graded run
const PICKS=[['New to chess',/^First steps$/],['I play sometimes',/^Queen.s Gambit$/],['a strong player',/^Sicilian Defense$/],['Skip for now',/^First steps$/]];   // LS31: First steps (the course) for a brand new player, it was the Italian Game
const FIRST=['Italian Game','Queen\'s Gambit','Sicilian Defense'];
function read(FIRST){
  const tx=(e)=>(e.innerText||'').replace(/\s+/g,' ').trim();
  const front=(e)=>{const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return null;const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>innerWidth||y>innerHeight)return null;const h=document.elementFromPoint(x,y);return (h&&(h===e||e.contains(h)))?{x,y,l:r.left,t:r.top,r:r.right,b:r.bottom}:null;};
  const on=(e)=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;};
  const btns=[...document.querySelectorAll('button')];
  const card=(re)=>{for(const e of btns){const t=tx(e);if(!re.test(t))continue;const p=front(e);if(p)return Object.assign({txt:t},p);}return null;};
  const leaf=[...document.querySelectorAll('div,span,h1,h2,h3,b')].filter(e=>e.children.length===0&&on(e));
  const names=[...new Set(leaf.map(tx).filter(t=>FIRST.includes(t.replace(/\u2019/g,'\''))))];
  const nm=[...document.querySelectorAll('[data-ct="lesson-name"]')].filter(on).map(tx)[0]||null;
  const fsb=document.querySelector('[data-ct="fs-board"]'),course=!!fsb&&on(fsb)&&[...document.querySelectorAll('[data-ct="top-title"]')].some(e=>on(e)&&tx(e)==='First steps')&&leaf.some(e=>/^Lesson \d+ of 10/.test(tx(e))&&!!front(e));   // LS31: the course's own page - its board, its title and its count
  return {welcome:!!btns.find(e=>/New to chess(?!\?)/.test(tx(e))&&front(e)) /* not Home's coach line, 'New to chess? Lock in the endgame basics' */,today:card(/Today [0-3] of 3/),nh:card(/^New here\? Start here/i),
    name:course?'First steps':(nm||names[0]||null),course,names,discover:leaf.some(e=>/^What do you want to learn\?$/.test(tx(e))&&!!front(e)),
    gotIt:!!btns.find(e=>/^Watch the moves/.test(tx(e))&&on(e)),ll:localStorage.getItem('ct_lastlesson'),first:localStorage.getItem('ct_firstlesson'),lib:!!window.__ctLessonsLoaded};
}
L.run(async()=>{
  for(const geo of GEOS){const P=geo+' ';
    const b=await L.launch({geo,name:'453-'+geo,welcome:true});
    // holds lessons.js back for TC-HM11g (whose own denominator reds if it did not), as gate 434 does: no service worker, which answers every load after the first from its
    // own store and is never seen by a page's route, and the hold on the whole context, so the app's own later asks (#557 SP4) wait too
    let hold=null;if(b.ctx&&b.ctx.route){await b.ctx.addInitScript(()=>{try{delete Navigator.prototype.serviceWorker;}catch(e){}});await b.ctx.route(/\/lessons\.js(\?.*)?$/,async(r)=>{if(hold)await hold;await r.continue().catch(()=>{});});}
    await b.open();
    const look=()=>b.page.evaluate(read,FIRST);
    // an emptied store (the harness's own keys kept) and the page loaded again
    const reset=async(store)=>{await b.page.evaluate((o)=>{const k2={};for(const k of ['ct_safe','ct_engdet']){const v=localStorage.getItem(k);if(v!=null)k2[k]=v;}localStorage.clear();for(const k in k2)localStorage.setItem(k,k2[k]);for(const k in o)localStorage.setItem(k,o[k]);},store||{});await b.open();};
    const libUp=()=>b.page.waitForFunction(()=>!!window.__ctLessonsLoaded,null,{timeout:15000}).then(()=>b.settle(300)).catch(()=>L.note(P+'the lessons did not load in 15 s'));
    const pick=async(words)=>{await b.page.locator('[data-ct="welcome"] button',{hasText:words}).first().click();await b.settle(700);};
    const tap=async(c)=>{await b.page.mouse.click(c.x,c.y);await b.settle(1500);};
    const where=(m)=>(m.today?'Home is still up':m.discover?'Discover ("What do you want to learn?")':m.name?'the lesson '+m.name:'no lesson and no Discover');
    let QG=null;   // the Queen's Gambit's stored number, read from the pick below
    if(ONLY==='g'){await reset();await libUp();await pick('I play sometimes');QG=(await look()).first;}
    for(const [words,want] of ONLY==='g'?[]:FULL[geo]?PICKS:PICKS.slice(0,1)){
      const W=P+'"'+words+'": ';
      const start=async()=>{await reset();await libUp();await pick(words);return look();};
      const h=await start();if(words==='I play sometimes')QG=h.first;
      const den=!h.welcome&&!!h.today&&/Start a streak/.test(h.today.txt)&&/Today 0 of 3/.test(h.today.txt)&&!/Continue:/.test(h.today.txt)&&!!h.nh;
      L.say(den,W+'TC-HM11a DENOMINATOR Home shows both cards for a new player: the streak card "'+(h.today?h.today.txt.slice(0,64):'(none)')+'", the New here card '+(h.nh?'up':'not up'),{h});
      if(!den)continue;
      await tap(h.today);const a=await look();
      L.say(!!a.name&&want.test(a.name)&&!a.discover&&!a.today,W+'TC-HM11b the streak card opens his first lesson: '+where(a)+' (wanted '+String(want).replace(/[\/^$]/g,'')+')',{name:a.name,discover:a.discover,home:!!a.today,ll:a.ll});
      // d: close it the way a player does - the intro's own button, then the back chevron named Close lesson
      let back=null;if(a.name&&!a.today){
        await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim()));if(g)g.click();});await b.settle(500);
        const cl=await b.page.evaluate((course)=>{const x=[...document.querySelectorAll(course?'[data-ct="fs-bar"] button[aria-label="Back"]':'button[aria-label="Close lesson"]')].find(e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2;});if(!x)return false;x.click();return true;},!!a.course);   /* LS31: the course is left by its own Back */
        await b.settle(900);back=await look();back.cl=cl;}
      L.say(!!back&&back.cl&&!!back.today&&!back.discover,W+'TC-HM11d closing it comes back to Home: '+(back?(back.cl?where(back).replace('Home is still up','Home is up'):'no Close lesson button'):'no lesson was open to close'),{back:back&&{home:!!back.today,discover:back.discover,cl:back.cl}});
      // c: the same start again, the blue card this time
      const h2=await start();let n=null;if(h2.nh){await tap(h2.nh);n=await look();}
      L.say(!!n&&!!n.name&&n.name===a.name&&(a.course?n.course:(n.ll!=null&&n.ll===a.ll)) /* LS31: the course stores no last lesson */,W+'TC-HM11c it is the lesson the New here card opens: the streak card '+(a.name||'none')+' (stored '+a.ll+'), the New here card '+(n&&n.name||'none')+' (stored '+(n&&n.ll)+')',{streak:[a.name,a.ll],newHere:n&&[n.name,n.ll]});
    }
    // e: the app has been used - a walkthrough watched to its end, nothing to go on with
    if(ONLY!=='g'){await reset({ct_welcome:'new',ct_firstlesson:'0',ct_demodone:'1'});await libUp();const h=await look();
      L.say(!!h.today&&!h.nh&&!/Continue:/.test(h.today.txt),P+'TC-HM11e DENOMINATOR once the app has been used the New here card is gone and the streak card has no lesson to go on with',{today:h.today&&h.today.txt,nh:!!h.nh});
      if(h.today){await tap(h.today);const a=await look();
        L.say(a.discover&&!a.today&&a.ll==null,P+'TC-HM11e its streak card opens Discover, as before: '+where(a),{discover:a.discover,ll:a.ll});}}
    if(FULL[geo]){
      // f: a lesson to go on with - for a player the New here card still counts as new (opened and left), and for one who has used the app
      for(const [who,store] of ONLY==='g'?[]:[['a lesson opened and left, New here still up',{}],['the app used',{ct_demodone:'1'}]]){
        await reset(Object.assign({ct_welcome:'new',ct_firstlesson:'0',ct_lastlesson:QG||'1'},store));await libUp();const h=await look();
        const nm=h.today&&(/Continue: (.+?) Puzzle Puzzle/.exec(h.today.txt)||[])[1];
        L.say(!!nm&&!!h.nh===!store.ct_demodone,P+'TC-HM11f DENOMINATOR '+who+': the streak card says "Continue: '+nm+'", the New here card '+(h.nh?'up':'gone'),{today:h.today&&h.today.txt});
        if(h.today){await tap(h.today);const a=await look();
          L.say(!!nm&&!!a.name&&a.name===nm&&!a.today,P+'TC-HM11f '+who+': it opens the lesson it names, as before: '+where(a),{want:nm,got:a.name});}}
      // g: a club player's tap while lessons.js is still on its way, on each card
      for(const which of ['today','nh']){
        let go=null;hold=new Promise(r=>{go=r;});
        await reset({ct_welcome:'club',ct_firstlesson:QG||'1'});const h=await look();const c=h[which];
        const den=!!c&&!h.lib&&QG!=null;
        L.say(den,P+'TC-HM11g DENOMINATOR the lessons have not loaded yet and the '+(which==='today'?'streak':'New here')+' card is there to tap',{lib:h.lib,card:!!c,first:QG});
        if(c)await tap(c);const mid=await look();go();hold=null;await libUp();await b.settle(1500);const a=await look();
        L.say(den&&!mid.name&&!!a.name&&/^Queen.s Gambit$/.test(a.name)&&a.ll===QG,P+'TC-HM11g the '+(which==='today'?'streak':'New here')+' card, tapped before the lessons had loaded, opens a club player\'s own first lesson once they have: '+where(a),{mid:mid.name,got:a.name,ll:a.ll,want:QG});}
    }
    L.say(b.errs.length===0,P+'TC-HM11h zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
    await b.close();
  }
},'453-streak-card-opens-the-first-lesson');
