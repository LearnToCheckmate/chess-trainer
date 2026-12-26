'use strict';
// gates/regress/440-the-coach-counts-its-free-looks.js - THE COACH SAYS WHICH FREE LOOK THIS IS, HOME SAYS PRO ONCE THEY ARE USED, AND NOTATION HAS ITS OWN TILE. TC-HM10a..i.
//
// WHY [batch 18 #557 B2, HM10; jobs/the-coach-shows-its-three-free-looks-2026-12-23; the app audit's finding A7-04; his pick B on Desk question 255, Wed 23 Dec 2026]:
// a player without Pro opened the Coach from Home three times with no word that it is Pro or that looks are counted; the fourth tap, and every tap after it, opened the
// Account sheet while the line on Home still ended in 'open' - and Read chess notation, whose only door was a row on that page, went with it. His pick keeps the three
// looks and shows them: the Coach page says 'Free look 2 of 3', Home's line ends in a gold PRO once they are used, and Discover has a tile for Read chess notation.
// GEOMETRY: kunal761 (his phone, R19), se (320x568) and a sideways phone with its real insets (812x375, 0,21,47,47).
// THE ENGINE BRANCH: nothing here asks an engine for anything (Home, the Coach, Discover, the Account sheet); ct_pool '3' keeps the review pool off.
// WHAT IT READS: the bundle under test (CT_APP). Everything is found by its WORDS and its place, never by a hook this build added (#432).
//  Signed out, from a store that has never opened the Coach, three taps on Home's coach line, going Home by the Coach's own Home button after each:
//  (a) PRECONDITION before the first tap the line is on Home and ends in 'open', and nothing says PRO;
//  (b) each tap opens the Coach, and it says which look this is - 'Free look 1 of 3', then 2, then 3 - once, whole, on screen without scrolling, 12px or more, clear of the header;
//  (c) back on Home the line ends in 'open' after the first and second, and in PRO after the third; its message is whole each time and the line is 44 tall upright;
//  (d) the fourth tap opens no Coach but the Account sheet, whose first line says why and that Pro is coming (gate 439 reads its place).
//  (e) Discover shows the tile 'Read chess notation' beside the four, whole, clear of the tab bar and of each other, 44 or more tall; upright the last of them ends within 60 of the
//      bar and nothing scrolls, sideways all seven are on one row (seven since batch 18 LS45 put Great games beside it, six since LS31 put First steps there; five until then); (f) a tap on it opens the notation page, though
//      the Coach is shut.
//  Signed in without Pro, the looks used: (g) the line says PRO there too.
//  WITH PRO, the looks used before he had it, and the account answering the way the real one does (no at 0.3 s from the subscription, yes at 0.7 s from the owner's grant):
//  (h) the line ends in 'open' in every look from the first paint on - it never flashes PRO - and the Coach opens with no free-look count.
//  (i) zero app errors.
// KNOW ITS LIMIT: the count following an account (users/{uid}.coachfree) is not read here; the icons of the tile in each style are gate 108's.
// CONTROL-RECORD: c3d44714 2026-12-24 total=70 red=18 scope=trial:5bd49bab8e9d how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-coach-shows-its-three-free-looks-2026-12-23.json, break the-coach-never-says-the-count: the Coach opens with no word that looks are counted, as before - red: TC-HM10b; the real code (bundle a77637c9371d) 70 of 70 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=70 red=6 scope=trial:da5fb87f61e0 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-coach-shows-its-three-free-looks-2026-12-23.json, break home-still-says-open: after the third look Home's coach line still ends in open though it no longer opens the Coach - red: TC-HM10c, TC-HM10g; the real code (bundle a77637c9371d) 70 of 70 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=70 red=9 scope=trial:861a14858405 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-coach-shows-its-three-free-looks-2026-12-23.json, break no-notation-tile-on-discover: Read chess notation has no tile: its only door is the Coach page, which shuts - red: TC-HM10e, TC-HM10f; the real code (bundle a77637c9371d) 70 of 70 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=70 red=3 scope=trial:a2e79d4e1784 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-coach-shows-its-three-free-looks-2026-12-23.json, break pro-flashes-for-a-subscriber: a player with Pro sees the line say PRO until the account has answered, at every launch - red: TC-HM10h; the real code (bundle a77637c9371d) 70 of 70 in the same run
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: its load never held what the app had saved, which the app takes for a deleted account since AC15 and signs him out a few seconds in.
const L=require('../lib');const {standIn}=require('../drive/stand-in-account');
const CELLS=[{tag:'kunal761',geo:'kunal761',ins:null},{tag:'se',geo:'se',ins:null},{tag:'w812h375-insets',geo:'w812h375',ins:'0,21,47,47'}];
const ONLY=(process.env.CT_G440_CELLS||'').split(',').filter(Boolean);
const STUB=(cfg)=>{const me={uid:'u-hm10',name:'Test Player',email:'test.player@example.test',photo:''};
  const base={ready:true,user:cfg.user?me:null,onAuth(cb){setTimeout(()=>{try{cb(cfg.user?me:null);}catch(e){}},40);return ()=>{};},
    proWatch(cb){const t=[];const say=(a,ms)=>t.push(setTimeout(()=>{try{cb(a);}catch(e){}},ms));if(cfg.pro){say(false,300);say(true,700);}else say(false,50);return ()=>t.forEach(clearTimeout);},
    load:async()=>null,save:async()=>{},signIn(){return Promise.reject(new Error('closed'));},signOut:async()=>{},gameList:async()=>[],friendId(){return cfg.user?me.uid:null;},
    friendsWatch(cb){setTimeout(()=>{try{cb({incoming:[],friends:[]});}catch(e){}},0);return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});
  // what Home's coach line ends in, at every frame from the first paint on (read by (h))
  window.__ends=[];const look=()=>{try{const x=[...document.querySelectorAll('button')].find(x=>/^\u{1F393}/u.test((x.innerText||'').trim())&&x.getBoundingClientRect().width>1);if(x){const w=x.dataset.ct==='home-coach-door'?(/PRO$/.test((x.innerText||'').trim())?'PRO':'open'):(x.innerText||'').replace(/\s+/g,' ').trim().split(' ').pop();if(window.__ends[window.__ends.length-1]!==w)window.__ends.push(w);}}catch(e){}requestAnimationFrame(look);};requestAnimationFrame(look);};
/* LS27 [26 Dec 2026]: at 320x568 Home has no room for the coach's line; his picture in the foot row (home-coach-door) opens the same page and counts the same looks. It has no words that end in 'open': it is open
   until the looks are used, and then it wears PRO, as the line does. So the door is read as the line there; its tap is 44 (ct-hit44, gate 475) */
const LINE='^\\u{1F393}( |$|Coach)';
// the whole screen in one look: Home's coach line, the Coach page, the Account sheet's first line
const LOOK=(b)=>b.page.evaluate(()=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim(),r1=x=>Math.round(x*10)/10;
  const vis=e=>{const q=e.getBoundingClientRect();const cs=getComputedStyle(e);return q.width>1&&q.height>1&&cs.visibility!=='hidden'&&cs.display!=='none';};
  const R=q=>({l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)});
  const hit=e=>{const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h)||h.contains(e));};
  const leaves=[...document.querySelectorAll('div,span')].filter(e=>e.children.length===0&&vis(e));const out={vw:innerWidth,vh:innerHeight,line:null,coach:false,looks:[],why:null};
  const ln=[...document.querySelectorAll('button')].find(x=>x.dataset.ct!=='home-coach-door'&&/^\u{1F393} /u.test(norm(x.innerText))&&vis(x));
  const dr=!ln&&[...document.querySelectorAll('[data-ct="home-coach-door"]')].find(vis);
  if(dr&&hit(dr)){const q=R(dr.getBoundingClientRect());out.line={...q,h:dr.classList.contains('ct-hit44')?Math.max(44,q.h):q.h,words:norm(dr.innerText)+' ('+(dr.getAttribute('aria-label')||'no name')+')',msg:norm(dr.getAttribute('aria-label')),end:/PRO$/.test(norm(dr.innerText))?'PRO':'open',cut:dr.scrollWidth>dr.clientWidth+1,endIn:true};}
  if(ln&&hit(ln)){const kids=[...ln.children];const msg=kids[1];const g=document.createRange();if(msg)g.selectNodeContents(msg);const mq=msg?g.getBoundingClientRect():null;const end=kids[kids.length-1];
    out.line={...R(ln.getBoundingClientRect()),words:norm(ln.innerText),msg:msg?norm(msg.textContent):null,end:norm(end.textContent),cut:msg?(msg.scrollWidth>msg.clientWidth+1||msg.scrollHeight>msg.clientHeight+1||getComputedStyle(msg).textOverflow==='ellipsis'&&mq.width>msg.getBoundingClientRect().width+0.5):null,
      endIn:end.getBoundingClientRect().right<=ln.getBoundingClientRect().right+0.5&&(!msg||end.getBoundingClientRect().left>=mq.left)};}
  const plan=leaves.find(e=>/^Today's plan$/i.test(norm(e.textContent))&&hit(e));out.coach=!!plan&&leaves.some(e=>/^Your coach$/.test(norm(e.textContent))&&hit(e));
  const menu=[...document.querySelectorAll('button')].filter(x=>/^Menu and settings$/.test(x.getAttribute('aria-label')||'')&&vis(x)&&hit(x))[0];out.menuB=menu?r1(menu.getBoundingClientRect().bottom):null;
  out.looks=leaves.filter(e=>/^Free look \d+ of \d+$/.test(norm(e.textContent))).map(e=>({x:norm(e.textContent),...R(e.getBoundingClientRect()),onTop:hit(e),fs:parseFloat(getComputedStyle(e).fontSize),cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1}));
  const title=[...document.querySelectorAll('span')].find(e=>e.children.length===0&&vis(e)&&norm(e.textContent)==='Account');
  if(title){let lay=title;while(lay&&getComputedStyle(lay).position!=='fixed')lay=lay.parentElement;const w=document.createTreeWalker(lay,NodeFilter.SHOW_TEXT);let n;const all=[];
    while((n=w.nextNode())){const t=norm(n.textContent);if(!t||n.parentElement===title||t==='\u2715'||!vis(n.parentElement))continue;const g=document.createRange();g.selectNodeContents(n);const q=g.getBoundingClientRect();if(q.width>=1)all.push({t,y:q.top,x:q.left});}
    all.sort((p,q)=>p.y-q.y||p.x-q.x);out.why=all[0]?all[0].t:'';}
  return out;});
const tapWords=async(b,src,wait)=>{const h=await b.page.evaluate(src=>{const re=new RegExp(src,'u');const el=[...document.querySelectorAll('button')].filter(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1)[0];
    if(!el)return null;el.scrollIntoView({block:'nearest'});const q=el.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};},src);
  if(!h)return false;await b.page.mouse.click(h.x,h.y);await b.settle(wait||900);return true;};
// the Coach's own Home button: the one named Home that a finger meets
const goHome=async b=>{const h=await b.page.evaluate(()=>{for(const x of document.querySelectorAll('button[aria-label="Home"]')){const q=x.getBoundingClientRect();if(q.width<2)continue;const at=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);if(at&&(at===x||x.contains(at)))return {x:q.left+q.width/2,y:q.top+q.height/2};}return null;});
  if(!h)return false;await b.page.mouse.click(h.x,h.y);await b.settle(700);return true;};
// Discover's tiles: the four by their labels, the fifth, the sixth (LS31, batch 18: First steps) and the seventh (LS45: Great games)
const TILES=(b)=>b.page.evaluate(()=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim(),r1=x=>Math.round(x*10)/10;const NAMES=['Openings','Gambits & Traps','Endgames','Tactics & strategy','Read chess notation','First steps','Great games'];
  const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1;};const out={tiles:[],vw:innerWidth,vh:innerHeight};
  for(const nm of NAMES){const lab=[...document.querySelectorAll('button div')].find(e=>e.children.length===0&&vis(e)&&norm(e.textContent)===nm);const t=lab&&lab.closest('button');if(!t){out.tiles.push(null);continue;}
    const q=t.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
    // the ink of the tile: what is drawn in it, not its padding
    const ink=[...t.querySelectorAll('div')].filter(vis).map(e=>e.getBoundingClientRect());const ib=Math.max(...ink.map(z=>z.bottom)),it=Math.min(...ink.map(z=>z.top));
    out.tiles.push({nm,l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),h:r1(q.height),inkT:r1(it),inkB:r1(ib),onTop:!!h&&(h===t||t.contains(h)),cut:[t,...t.querySelectorAll('div')].some(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1)});}
  const tb=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).position==='fixed'&&/Discover/.test(d.innerText||'')&&/Puzzles/.test(d.innerText||'')).map(d=>d.getBoundingClientRect()).sort((a,c)=>a.width*a.height-c.width*c.height)[0];
  out.bar=tb?{l:r1(tb.left),t:r1(tb.top),w:r1(tb.width),h:r1(tb.height)}:null;const rt=document.getElementById('root');out.scrolls=!!rt&&rt.scrollHeight>rt.clientHeight+1;return out;});
async function launch(cell,name,cfg,store){const b=await L.launch(Object.assign({geo:cell.geo,name,store:Object.assign({ct_pool:'3'},store||{})},cell.ins?{realInsets:cell.ins}:{}));
  await standIn(b.ctx,STUB,cfg);await b.open();await b.settle(700);return b;}
L.run(async()=>{
  for(const cell of CELLS){if(ONLY.length&&!ONLY.includes(cell.tag))continue;const ins=(cell.ins||'0,0,0,0').split(',').map(Number);const up=!cell.ins;   // top, bottom, left, right
    { const T=cell.tag+' signed out: ';const b=await launch(cell,'g440-'+cell.tag+'-out',{user:false});await b.home();await b.settle(300);const s0=await LOOK(b);
      L.say(!!s0.line&&s0.line.end==='open'&&!s0.coach&&!s0.why,'TC-HM10a '+T+'PRECONDITION the coach line is on Home and ends in "open" before the first look ("'+(s0.line?s0.line.words:'absent')+'")',s0.line);
      for(let k=1;k<=3;k++){const tapped=await tapWords(b,LINE,1000);const s=await LOOK(b);const p=s.looks[0];
        L.say(tapped&&s.coach&&s.looks.length===1&&p.x==='Free look '+k+' of 3','TC-HM10b '+T+'look '+k+' opens the Coach, and it says "Free look '+k+' of 3" once (it says '+JSON.stringify(s.looks.map(x=>x.x))+')',{coach:s.coach,looks:s.looks});
        L.say(!!p&&p.onTop&&!p.cut&&p.fs>=12&&s.menuB!=null&&p.t>=s.menuB-0.5&&p.b<=s.vh-ins[1]+0.5&&p.l>=ins[2]-0.5&&p.r<=s.vw-ins[3]+0.5,'TC-HM10b '+T+'look '+k+': the count is whole and on screen without scrolling, under the header ('+(p?p.fs+'px, '+p.t+' to '+p.b+', the header ends at '+s.menuB:'absent')+')',{p,menuB:s.menuB});
        const back=await goHome(b);const h=await LOOK(b);const want=k<3?'open':'PRO';
        L.say(back&&!h.coach&&!!h.line&&h.line.end===want&&h.line.endIn===true,'TC-HM10c '+T+'back on Home after look '+k+' the line ends in "'+want+'" ("'+(h.line?h.line.words:'absent')+'")',h.line);
        L.say(!!h.line&&!h.line.cut&&(!up||h.line.h>=43.5)&&h.line.b<=h.vh+0.5,'TC-HM10c '+T+'after look '+k+' its message is whole'+(up?' and the line is 44 tall or more':'')+' ('+(h.line?h.line.w+'x'+h.line.h:'absent')+')',h.line);}
      const t4=await tapWords(b,LINE,1000);const s4=await LOOK(b);
      L.say(t4&&!s4.coach&&/^You have used your 3 free looks at your coach.s plan\./.test(s4.why||'')&&/\bPro is coming\. Coach mode in New game and your reviews stay free\.$/.test(s4.why||'')/* RE-KEYED batch 18 for HM22: the plan by its name, and what the lock leaves free */,'TC-HM10d '+T+'the fourth tap opens no Coach but the Account sheet, its first line saying why ("'+(s4.why||'no sheet')+'")',{coach:s4.coach,why:s4.why});
      await b.page.evaluate(()=>{const s=[...document.querySelectorAll('span')].find(e=>e.children.length===0&&(e.textContent||'').trim()==='Account'&&e.getBoundingClientRect().width>1);const x=s&&s.parentElement&&s.parentElement.querySelector('button[aria-label="Close"]');if(x)x.click();});await b.settle(400);
      let ok=true;try{await b.home();await b.tile('Discover');await b.settle(1400);}catch(e){ok=false;L.note(T+'Discover: '+String(e&&e.message||e).split('\n')[0]);}
      const d=await TILES(b);const ts=d.tiles;const five=ts.length===7&&ts.every(Boolean);const nt=ts[4];   /* five: all of them found - seven of them since LS45 */
      L.say(ok&&!!nt&&nt.onTop&&!nt.cut&&nt.h>=44&&nt.inkB<=(up&&d.bar?d.bar.t:d.vh-ins[1])+0.5&&nt.l>=ins[2]-0.5&&nt.r<=(up||!d.bar?d.vw-ins[3]:d.bar.l)+0.5,'TC-HM10e '+T+'Discover has the tile "Read chess notation", whole, 44 or more tall and clear of the tabs ('+(nt?nt.l+'..'+nt.r+' x '+nt.t+'..'+nt.b:'absent')+')',{nt,bar:d.bar});
      const over=[];if(five)for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){const p=ts[i],q=ts[j];if(Math.min(p.r,q.r)-Math.max(p.l,q.l)>0.5&&Math.min(p.b,q.b)-Math.max(p.t,q.t)>0.5)over.push(p.nm+' and '+q.nm);}
      const low=five?Math.max(...ts.map(x=>x.b)):null;
      L.say(five&&over.length===0&&(up?(!!d.bar&&d.bar.t-low<=60&&low<=d.bar.t+0.5&&!d.scrolls):(new Set(ts.map(x=>Math.round(x.t))).size===1&&new Set(ts.map(x=>Math.round(x.inkT))).size===1&&!d.scrolls)),
        'TC-HM10e '+T+(up?'the seven tiles fill the page without scrolling: the lowest ends '+(d.bar&&low!=null?Math.round((d.bar.t-low)*10)/10:'?')+' above the tab bar (60 at most)':'the seven tiles are on one row, their icons on one line, and the page does not scroll')+(over.length?'; overlapping: '+over.join(', '):''),{tiles:ts,bar:d.bar,scrolls:d.scrolls,over});
      const tn=nt?await tapWords(b,'^(\\u{1F524} )?Read chess notation\\b',900):false;const note=await b.page.evaluate(()=>[...document.querySelectorAll('div')].some(e=>e.children.length===0&&/^Every square has a name, and every move is written down\.$/.test((e.textContent||'').trim())&&e.getBoundingClientRect().width>1));
      L.say(tn&&note,'TC-HM10f '+T+'a tap on it opens the notation page, though the Coach is shut',{tn,note});
      L.say(b.errs.length===0,'TC-HM10i '+T+'zero app errors',b.errs.slice(0,3));await b.close(); }
    { const T=cell.tag+' signed in without Pro: ';const b=await launch(cell,'g440-'+cell.tag+'-in',{user:true},{ct_coachfree:'3'});await b.home();await b.settle(1800);const s=await LOOK(b);
      L.say(!!s.line&&s.line.end==='PRO'&&!s.line.cut,'TC-HM10g '+T+'the free looks used, the line on Home ends in PRO ("'+(s.line?s.line.words:'absent')+'")',s.line);
      L.say(b.errs.length===0,'TC-HM10i '+T+'zero app errors',b.errs.slice(0,3));await b.close(); }
    { const T=cell.tag+' with Pro: ';const b=await launch(cell,'g440-'+cell.tag+'-pro',{user:true,pro:true},{ct_coachfree:'3'});await b.home();await b.settle(2600);const s=await LOOK(b);const ends=await b.page.evaluate(()=>window.__ends);
      L.say(ends.length>=1&&ends.every(x=>x==='open')&&!!s.line&&s.line.end==='open','TC-HM10h '+T+'the line ends in "open" at every frame since the first, though the account says no before it says yes (it read '+JSON.stringify(ends)+')',{ends,line:s.line});
      const t=await tapWords(b,LINE,1000);const c=await LOOK(b);
      L.say(t&&c.coach&&c.looks.length===0,'TC-HM10h '+T+'the Coach opens and counts no free look',{coach:c.coach,looks:c.looks});
      L.say(b.errs.length===0,'TC-HM10i '+T+'zero app errors',b.errs.slice(0,3));await b.close(); }
  }
},'440-the-coach-counts-its-free-looks');
