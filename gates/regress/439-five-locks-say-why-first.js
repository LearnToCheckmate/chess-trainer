'use strict';
// gates/regress/439-five-locks-say-why-first.js - FRIENDS, PLAY NEARBY AND TOURNAMENTS ASK FOR THE SIGN-IN IN A SMALL POP-UP; THE TWO PRO LOCKS SAY WHY FIRST. TC-AC8a..i.
//
// WHY [batch 18 #557 B2, AC8; jobs/friends-nearby-and-tournaments-get-the-small-sign-in-pop-up-2026-12-23; the app audit's findings A2-06 and A7-05; his pick A on Desk
// question 261, Wed 23 Dec 2026]: signed out, five locks opened the Account sheet with the reason as the LAST of 18 lines, in gold inside the Pro card - so Friends, Play
// nearby and Tournaments, which need only a sign-in, read as if they were paid. He had turned that down for Scan with camera on 21 Dec (gate 412). Now those three open the
// same small pop-up, each under its own title, with Sign in and Not now and no Pro card; a locked style and the Coach keep the sheet, with the reason as its first line -
// and while Pro is not on sale (gate 438) the reason does not tell him to buy it. Upload a photo, the button beside Scan with camera, was a sixth and took the pop-up too until batch 18 SC5: the phone
// reads a photo itself now, so a scan asks nobody to sign in (gate 412).
// GEOMETRY: kunal761 (his phone, R19), se (320x568) and a sideways phone with its real insets (812x375, 0,21,47,47).
// THE ENGINE BRANCH: nothing here asks an engine for anything (New game, Look and feel, Home and the Account sheet); ct_pool '3' keeps the review pool off.
// WHAT IT READS: the bundle under test (CT_APP). Everything is found by its WORDS and its place, never by a hook this build added (#432): the pop-up is the drawn box around
// a button that reads 'Not now', the sheet is the fixed layer around the title 'Account', and a line is a painted text run, read in the order the eye meets them.
//  Signed out, on New game, for each of Friends, Play nearby and Tournaments:
//  (a) PRECONDITION the tile is painted, a finger meets it, and no pop-up is up;
//  (b) a tap opens the pop-up, and it says its title, Sign in and Not now and nothing else; the Account sheet and the Pro card are not on the screen;
//  (c) the pop-up is inside the screen clear of the notch and the round corners, nothing in it is cut, and both buttons are at least 44 tall; New game behind it did not move;
//  (d) Not now closes it and opens nothing; a tap outside closes it too;
//  (e) Sign in closes it and opens the Account sheet, whose first line is the sign-in line.
//  Signed out and signed in without Pro, for a locked style (Look and feel, Style, Playful) and the Coach once its free looks are used:
//  (f) the Account sheet opens and its FIRST line, right under the title, is the reason: it names what was tapped and says it is part of Pro and that Pro is coming;
//  (g) the reason is on screen without scrolling, whole, above the sign-in button or his name and above the Pro card, and is said once;
//  (h) the reason asks him to buy nothing (no upgrade, unlock, buy or subscribe), and it does not stay: the same sheet from Home's account button has no reason line;
//      signed in, once the account turns out to have Pro while the sheet is up, the reason goes and the card says ACTIVE;
//  (i) zero app errors.
// KNOW ITS LIMIT: signing in itself is not driven (the Google window needs the network); signed in is the stand-in CTCloud. The server review's lock (gate 357) opens the
// sheet the same way and is read there by its words, not by its place.
// CONTROL-RECORD: c3d44714 2026-12-24 total=109 red=12 scope=trial:3af084495847 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/friends-nearby-and-tournaments-get-the-small-sign-in-pop-up-2026-12-23.json, break tournaments-back-to-the-account-sheet: signed out, Tournaments opens the Account sheet again, its Pro card under a line about tournaments - red: TC-AC8b, TC-AC8c, TC-AC8d, TC-AC8e; the real code (bundle 0f33e241e03b) 109 of 109 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=109 red=9 scope=trial:c70e3511787d how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/friends-nearby-and-tournaments-get-the-small-sign-in-pop-up-2026-12-23.json, break one-title-for-every-door: the pop-up says Sign in to scan a board whichever tile opened it - red: TC-AC8b; the real code (bundle 0f33e241e03b) 109 of 109 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=109 red=39 scope=trial:ca93895540a8 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/friends-nearby-and-tournaments-get-the-small-sign-in-pop-up-2026-12-23.json, break the-reason-back-in-the-pro-card: a locked style and the Coach put the reason last again, in gold inside the Pro card - red: TC-AC8f, TC-AC8g, TC-AC8h; the real code (bundle 0f33e241e03b) 109 of 109 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=109 red=39 scope=trial:3f7284495cdd how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/friends-nearby-and-tournaments-get-the-small-sign-in-pop-up-2026-12-23.json, break the-reason-sells-pro: the reason says Upgrade to use Playful and Medieval, or Unlock Pro, though Pro is not on sale - red: TC-AC8f, TC-AC8g, TC-AC8h; the real code (bundle 0f33e241e03b) 109 of 109 in the same run
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: its load never held what the app had saved, which the app takes for a deleted account since AC15 and signs him out a few seconds in.
const L=require('../lib');const H=require('../drive/home'),P=require('../drive/play');const {standIn}=require('../drive/stand-in-account');
const CELLS=[{tag:'kunal761',geo:'kunal761',ins:null},{tag:'se',geo:'se',ins:null},{tag:'w812h375-insets',geo:'w812h375',ins:'0,21,47,47'}];
const ONLY=(process.env.CT_G439_CELLS||'').split(',').filter(Boolean);
const STUB=(cfg)=>{const me={uid:'u-ac8',name:'Test Player',email:'test.player@example.test',photo:''};
  const base={ready:true,user:cfg.user?me:null,onAuth(cb){setTimeout(()=>{try{cb(cfg.user?me:null);}catch(e){}},40);return ()=>{};},proWatch(cb){window.__pro=cb;setTimeout(()=>{try{cb(false);}catch(e){}},50);return ()=>{};},
    load:async()=>null,save:async()=>{},signIn(){return Promise.reject(new Error('closed'));},signOut:async()=>{},gameList:async()=>[],friendId(){return cfg.user?me.uid:null;},
    friendsWatch(cb){setTimeout(()=>{try{cb({incoming:[],friends:[]});}catch(e){}},0);return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const TILES=[{k:'Friends',src:'^\\u{1F465} Friends$',title:'Sign in to add friends'},{k:'Play nearby',src:'^\\u{1F4CD} Play nearby$',title:'Sign in to play nearby'},
  {k:'Tournaments',src:'^\\u{1F3C6} Tournaments$',title:'Sign in to join tournaments'}];
const TITLES=[...new Set(TILES.map(t=>t.title))];
// one look at the whole screen: the pop-up, the Account sheet's lines in reading order, and the button named by `src`
const APP_NAME=require('../app-settings').appName();   // WB1 (batch 18): from app-settings.json
const LOOK=(b,src)=>b.page.evaluate(([src,titles,NAME])=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim(),r1=x=>Math.round(x*10)/10;
  const vis=e=>{const q=e.getBoundingClientRect();const cs=getComputedStyle(e);return q.width>1&&q.height>1&&cs.visibility!=='hidden'&&cs.display!=='none';};
  const R=q=>({l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)});
  const cut=e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1;
  const btns=[...document.querySelectorAll('button')].filter(vis);const out={vw:innerWidth,vh:innerHeight,pop:null,sheet:null,tile:null};
  const no=btns.find(x=>norm(x.innerText)==='Not now');
  if(no){let box=no.parentElement;while(box&&!(parseFloat(getComputedStyle(box).borderTopWidth)>0))box=box.parentElement;
    if(box){const q=box.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);const go=[...box.querySelectorAll('button')].find(x=>norm(x.innerText)==='Sign in');
      out.pop={...R(q),words:norm(box.innerText),onTop:!!h&&box.contains(h),cut:cut(box)||[...box.querySelectorAll('*')].some(cut),go:go?R(go.getBoundingClientRect()):null,no:R(no.getBoundingClientRect())};}}
  const title=[...document.querySelectorAll('span')].find(e=>e.children.length===0&&vis(e)&&norm(e.textContent)==='Account');
  if(title){let lay=title;while(lay&&getComputedStyle(lay).position!=='fixed')lay=lay.parentElement;
    if(lay){const lines=[];const w=document.createTreeWalker(lay,NodeFilter.SHOW_TEXT);let n;
      // a line that React writes in pieces (the app's name from its settings file, then ' Pro') is one run
      while((n=w.nextNode())){if(n.previousSibling&&n.previousSibling.nodeType===3)continue;let z=n,tx=n.textContent;while(z.nextSibling&&z.nextSibling.nodeType===3){z=z.nextSibling;tx+=z.textContent;}
        const t=norm(tx);if(!t||!vis(n.parentElement)||n.parentElement===title||t==='\u2715')continue;const g=document.createRange();g.setStart(n,0);g.setEnd(z,z.length);const q=g.getBoundingClientRect();if(q.width<1)continue;
        const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);lines.push({x:t,...R(q),fs:parseFloat(getComputedStyle(n.parentElement).fontSize),onTop:!!h&&(n.parentElement===h||n.parentElement.contains(h)||h.contains(n.parentElement)),cut:cut(n.parentElement)});}
      lines.sort((p,q)=>p.t-q.t||p.l-q.l);out.sheet={title:R(title.getBoundingClientRect()),lines,words:norm(lay.innerText)};}}
  // the words of the three titles and of the sheet, wherever they are painted
  out.titles=titles.filter(t=>[...document.querySelectorAll('div,span')].some(e=>e.children.length===0&&vis(e)&&norm(e.textContent)===t));
  out.pro=[...document.querySelectorAll('div,span')].some(e=>e.children.length===0&&vis(e)&&[NAME+' Pro','Pro is coming.'].includes(norm(e.textContent)));
  if(src){const re=new RegExp(src,'u');const t=btns.find(x=>re.test(norm(x.innerText)));if(t){const q=t.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);out.tile={...R(q),onTop:!!h&&(t===h||t.contains(h))};}}
  return out;},[src||'',TITLES,APP_NAME]);
// a tap on a visible button found by its words, scrolled into view first; false when it is not there (the assertion after it goes red and the gate carries on)
const tapWords=async(b,src,sel,wait)=>{const h=await b.page.evaluate(([src,sel])=>{const re=new RegExp(src,'u');const norm=s=>(s||'').replace(/\s+/g,' ').trim();
    const el=[...document.querySelectorAll(sel)].filter(x=>re.test(norm(x.innerText))&&x.getBoundingClientRect().width>1).sort((p,q)=>p.getBoundingClientRect().width*p.getBoundingClientRect().height-q.getBoundingClientRect().width*q.getBoundingClientRect().height)[0];
    if(!el)return null;el.scrollIntoView({block:'nearest'});const q=el.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};},[src,sel||'button']);
  if(!h)return false;await b.page.mouse.click(h.x,h.y);await b.settle(wait||500);return true;};
const closeSheet=async b=>{await b.page.evaluate(()=>{const s=[...document.querySelectorAll('span')].find(e=>e.children.length===0&&(e.textContent||'').trim()==='Account'&&e.getBoundingClientRect().width>1);const x=s&&s.parentElement&&s.parentElement.querySelector('button[aria-label="Close"]');if(x)x.click();});await b.settle(350);};
const clear=async b=>{const s=await LOOK(b);if(s.pop)await tapWords(b,'^Not now$','button',350);if(s.sheet)await closeSheet(b);};
const account=async b=>{await b.home();await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(x=>/^(Sign in|Account)$/.test(x.title||'')&&x.getBoundingClientRect().width>1);if(x)x.click();});await b.settle(600);};
const LOCKS=[{k:'a locked style',names:/^Playful\b/,ends:/\bPro is coming\.$/,go:async b=>{await H.states['home-look'](b);await tapWords(b,'^Style','[data-ct="look"] button',600);await tapWords(b,'Bright, rounded and friendly','button',700);}},
  {k:'the Coach, its free looks used',names:/\byour coach\u2019s plan\b/,ends:/\bPro is coming\. Coach mode in New game and your reviews stay free\.$/ /* RE-KEYED batch 18 HM22 (B4-09): it said "the Coach" and ended with Pro is coming, and a player could think Coach mode was gone too */,go:async b=>{await b.home();await tapWords(b,'^\\u{1F393} .*(open|PRO)$','button',900);}}];
async function launch(cell,name,cfg,store){const b=await L.launch(Object.assign({geo:cell.geo,name,store:Object.assign({ct_pool:'3'},store||{})},cell.ins?{realInsets:cell.ins}:{}));
  await standIn(b.ctx,STUB,cfg);await b.open();await b.settle(700);return b;}
L.run(async()=>{
  for(const cell of CELLS){if(ONLY.length&&!ONLY.includes(cell.tag))continue;const ins=(cell.ins||'0,0,0,0').split(',').map(Number);   // top, bottom, left, right
    { const b=await launch(cell,'g439-'+cell.tag+'-out',{user:false});let up=true;try{await P.states['setup'](b);await b.settle(300);}catch(e){up=false;L.note('New game: '+String(e&&e.message||e).split('\n')[0]);}
      for(const t of TILES){const T=cell.tag+' '+t.k+': ';
        await b.page.evaluate(src=>{const re=new RegExp(src,'u');const x=[...document.querySelectorAll('button')].find(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1);if(x)x.scrollIntoView({block:'nearest'});},t.src);
        const s0=await LOOK(b,t.src);
        L.say(up&&!!s0.tile&&s0.tile.onTop&&!s0.pop&&!s0.sheet&&s0.titles.length===0,'TC-AC8a '+T+'PRECONDITION signed out, the tile is on New game under the finger, and no pop-up or sheet is up',{tile:s0.tile,pop:s0.pop,titles:s0.titles});
        const tapped=await tapWords(b,t.src,'button',500);const s=await LOOK(b,t.src);const p=s.pop;
        L.say(tapped&&!!p&&p.onTop&&p.words.replace(/ /g,'')===(t.title+'Sign inNot now').replace(/ /g,'')&&s.titles.length===1&&s.titles[0]===t.title&&!s.sheet&&!s.pro,'TC-AC8b '+T+'the tap opens the small pop-up "'+t.title+'" with Sign in and Not now and nothing else - no Account sheet, no Pro card (it says "'+(p?p.words:s.sheet?'the Account sheet: '+(s.sheet.lines[0]||{}).x:'nothing')+'")',{pop:p,sheet:!!s.sheet,pro:s.pro});
        L.say(!!p&&!!p.go&&p.go.h>=44&&p.no.h>=44&&!p.cut&&p.l>=ins[2]-0.5&&p.r<=s.vw-ins[3]+0.5&&p.t>=ins[0]-0.5&&p.b<=s.vh-ins[1]+0.5&&!!s.tile&&!!s0.tile&&Math.abs(s.tile.t-s0.tile.t)<0.5&&Math.abs(s.tile.l-s0.tile.l)<0.5,
          'TC-AC8c '+T+'the pop-up is whole and clear of the edges, its buttons 44 tall or more ('+(p&&p.go?p.go.h+' and '+p.no.h:'absent')+'), and New game behind it did not move',{pop:p,vw:s.vw,vh:s.vh,tile0:s0.tile,tile:s.tile});
        const no=p?await tapWords(b,'^Not now$','button',400):false;const s1=await LOOK(b,t.src);
        const again=no?await tapWords(b,t.src,'button',400):false;const s2=await LOOK(b,t.src);
        if(s2.pop)await b.page.mouse.click(ins[2]+4,s2.pop.t+s2.pop.h/2);await b.settle(400);const s3=await LOOK(b,t.src);
        L.say(no&&!s1.pop&&!s1.sheet&&again&&!!s2.pop&&!s3.pop&&!s3.sheet&&!!s3.tile&&s3.tile.onTop,'TC-AC8d '+T+'Not now closes it and opens nothing, and a tap outside it does the same',{no,after:!!s1.pop,sheet:!!s1.sheet,again,second:!!s2.pop,outside:!!s3.pop});
        await clear(b);const op=await tapWords(b,t.src,'button',400);const go=op&&(await LOOK(b)).pop?await tapWords(b,'^Sign in$','button',600):false;const s4=await LOOK(b);const f=s4.sheet&&s4.sheet.lines[0];
        L.say(go&&!s4.pop&&!!f&&/^Sign in to keep your progress\b/.test(f.x),'TC-AC8e '+T+'Sign in closes it and opens the Account sheet, its first line the sign-in line ("'+(f?f.x.slice(0,60):'no sheet')+'")',{go,pop:!!s4.pop,first:f});
        await clear(b);}
      L.say(b.errs.length===0,'TC-AC8i '+cell.tag+' New game signed out: zero app errors',b.errs.slice(0,3));await b.close(); }
    for(const user of [false,true]){const who=user?'signed in without Pro':'signed out';const b=await launch(cell,'g439-'+cell.tag+(user?'-lock-in':'-lock-out'),{user},{ct_coachfree:'3'});
      for(const d of LOCKS){const T=cell.tag+' '+who+', '+d.k+': ';let ok=true;try{await d.go(b);}catch(e){ok=false;L.note(T+'could not be driven: '+String(e&&e.message||e).split('\n')[0]);}
        const s=await LOOK(b);const ln=s.sheet?s.sheet.lines:[];const f=ln[0]||null;const why=f?f.x:'';
        const isWhy=d.names.test(why)&&/\bPro\b/.test(why)&&d.ends.test(why);
        L.say(ok&&!!s.sheet&&isWhy,'TC-AC8f '+T+'the Account sheet opens and its first line is why: "'+(why||'no sheet').slice(0,110)+'"',{first:f,second:ln[1]});
        const below=ln.filter(x=>['Sign in with Google','Sign-in unavailable here','Test Player',APP_NAME+' Pro'].includes(x.x));const said=ln.filter(x=>x.x===why).length;
        L.say(isWhy&&f.onTop&&!f.cut&&f.fs>=12&&f.t>=s.sheet.title.b-6&&f.t-s.sheet.title.b<=40&&f.b<=s.vh-ins[1]+0.5&&f.l>=ins[2]-0.5&&f.r<=s.vw-ins[3]+0.5&&below.length===2&&below.every(x=>x.t>=f.b-1)&&said===1,
          'TC-AC8g '+T+'the reason is whole, on screen without scrolling, right under the title (title ends '+(s.sheet?s.sheet.title.b:'?')+', the reason runs '+(f?f.t+' to '+f.b:'?')+'), above '+below.map(x=>x.x+' at '+x.t).join(' and ')+', and said once ('+said+')',{first:f,title:s.sheet&&s.sheet.title,below:below.map(x=>[x.x,x.t])});
        if(user&&d===LOCKS[LOCKS.length-1]){await b.page.evaluate(()=>{if(window.__pro)window.__pro(true);});await b.settle(500);const q=await LOOK(b);const act=!!q.sheet&&q.sheet.lines.some(x=>x.x==='ACTIVE');
          L.say(isWhy&&act&&!q.sheet.lines.some(x=>x.x===why),'TC-AC8h '+T+'the account turning out to have Pro while the sheet is up takes the reason away, and the card says ACTIVE ('+(q.sheet?'first line "'+q.sheet.lines[0].x.slice(0,40)+'"':'no sheet')+')',{act,first:q.sheet&&q.sheet.lines[0]});
          await b.page.evaluate(()=>{if(window.__pro)window.__pro(false);});await b.settle(400);}
        const sells=(why.match(/\b(upgrade|unlock|buy|purchase|subscribe)\w*/i)||[])[0]||null;
        await closeSheet(b);await account(b);const a=await LOOK(b);const af=a.sheet&&a.sheet.lines[0]&&a.sheet.lines[0].x;const kept=!!a.sheet&&a.sheet.lines.some(x=>x.x===why);
        L.say(isWhy&&sells===null&&!!a.sheet&&!kept,'TC-AC8h '+T+'the reason asks him to buy nothing (selling word: '+(sells||'none')+'), and from Home\'s account button the same sheet has no reason line (first line "'+(af||'no sheet').slice(0,50)+'")',{sells,af,kept});
        await closeSheet(b);}
      L.say(b.errs.length===0,'TC-AC8i '+cell.tag+' '+who+', the two Pro locks: zero app errors',b.errs.slice(0,3));await b.close(); }
  }
},'439-five-locks-say-why-first');
