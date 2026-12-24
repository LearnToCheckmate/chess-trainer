'use strict';
// gates/regress/472-account-sheet-fits-and-its-buttons-are-44.js - THE ACCOUNT SHEET IS NEVER TALLER THAN THE SCREEN, AND ITS BUTTONS ARE 44. TC-AC9a..h.
//
// WHY [batch 18 #557 B2, AC9; jobs/the-account-sheet-fits-sideways-with-44-point-buttons-2026-12-23; the app audit's findings A7-06 and A7-09; US-R283]: held sideways the
// sheet's delete step ran from 43 above the screen to 43 below it, 9 of the Close's 44 points showed and could not be scrolled to, and Delete my account ended under the
// screen; signed out from a locked style, and on the smallest phone, the first sheet was cut too. Manage subscription, Sign out, Delete account and the sign out step's two
// buttons were 38 tall. The sheet now stops at the screen less its safe areas and scrolls inside, under a title and a Close that stand still, and the five are 44.
// GEOMETRY: kunal761 (his phone, R19), se (320x568), his phone sideways with its real insets (812x375, 0,21,47,47), the smallest phone sideways (568x320, no insets: it has a
// home button) and a laptop window (1280x800).
// THE ENGINE BRANCH: nothing here asks an engine for anything (Home, Look and feel and the Account sheet); ct_pool '3' keeps the review pool off.
// WHAT IT READS: the bundle under test (CT_APP). The sheet is found by its words: the drawn box around the title 'Account', its Close beside the title, and what scrolls in it
// by its computed overflow. NOTHING IS DELETED OR SIGNED OUT: the two steps are opened and never confirmed; window.CTCloud is a stand-in and no live service is called.
//  THE STATES: signed out from Home's account button; signed out from a locked style (the reason is one more line); signed in without Pro, with a 38 letter name and a 55 letter
//  email; its sign out step; its delete step; signed in with Pro; its delete step (one line and Manage subscription more, first in the question since AC14).
//  At each:
//  (a) PRECONDITION the state is up, found by its words;
//  (b) the sheet is inside the screen less its safe areas on all four sides;
//  (c) the title and the Close are whole and a finger meets them, and the Close is 44 by 44;
//  (d) every button of the state can be brought whole under a finger by scrolling inside the sheet, and with the sheet at its end its last words are on screen while the title
//      and the Close stand where they were;
//  (e) a step shows its own heading ('Sign out?', 'Delete your account?') without scrolling, though the button that opened it was at the sheet's end;
//  (f) every button of the state is 44 or more tall - Manage subscription, Sign out, Delete account, the sign out step's Sign out and Cancel, the delete step's two;
//  (g) the Close closes the sheet; (h) zero app errors.
// CT_G472_SHOT=<path prefix> takes the pictures on the way: the sign out step on his phone, and every step sideways, the delete step also at its end.
// KNOW ITS LIMIT: scrolling is a scrollTop on the element a finger can scroll, not a drag; a browser's own zoom of the text is not driven.
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=276 red=72 scope=trial:8e6a6b2a6090 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-account-sheet-fits-sideways-with-44-point-buttons-2026-12-23.json, break the-sheet-has-no-height-limit: the sheet is as tall as what is in it, as before: sideways it runs out of the screen at both ends and its Close is cut - red: TC-AC9b, TC-AC9c, TC-AC9d, TC-AC9g, TC-AC9a, TC-AC9e, TC-AC9f; the real code (bundle c233c8b77a6b) 276 of 276 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=276 red=23 scope=trial:7c14917e9783 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-account-sheet-fits-sideways-with-44-point-buttons-2026-12-23.json, break the-title-and-the-close-scroll-away: the whole sheet scrolls, so at its end the title and the Close are gone from the screen - red: TC-AC9d, TC-AC9c; the real code (bundle c233c8b77a6b) 276 of 276 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=276 red=10 scope=trial:e3f5ed3f8ac3 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-account-sheet-fits-sideways-with-44-point-buttons-2026-12-23.json, break the-five-buttons-are-38-again: Manage subscription, Sign out, Delete account and the sign out step's two buttons are 38 tall again - red: TC-AC9f; the real code (bundle c233c8b77a6b) 276 of 276 in the same run
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: its load never held what the app had saved, which the app takes for a deleted account since AC15 and signs him out a few seconds in.
const L=require('../lib');const H=require('../drive/home');const {standIn}=require('../drive/stand-in-account');
const CELLS=[{tag:'kunal761',geo:'kunal761',ins:null},{tag:'se',geo:'se',ins:null},{tag:'w812h375-insets',geo:'w812h375',ins:'0,21,47,47'},{tag:'w568h320',geo:'w568h320',ins:null},{tag:'w1280h800',geo:'w1280h800',ins:null}];
const ONLY=(process.env.CT_G472_CELLS||'').split(',').filter(Boolean),SHOT=process.env.CT_G472_SHOT||'';
const STUB=(cfg)=>{const me={uid:'u-ac9',name:'Maximiliana Alexandrina Featherstonehaugh',email:'maximiliana.alexandrina.featherstonehaugh@example-mail.test',photo:''};
  const base={ready:true,user:cfg.user?me:null,onAuth(cb){setTimeout(()=>{try{cb(cfg.user?me:null);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(!!cfg.pro);}catch(e){}},50);return ()=>{};},
    load:async()=>null,save:async()=>{},signIn(){return Promise.reject(new Error('closed'));},signOut(){window.__did=(window.__did||0)+1;return Promise.resolve();},deleteAccount(){window.__did=(window.__did||0)+1;return Promise.reject(new Error('closed'));},proPortal(){return Promise.resolve();},
    gameList:async()=>[],friendId(){return cfg.user?me.uid:null;},friendsWatch(){return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
// one look at the sheet: its box, title, Close, what scrolls in it, every button, and whether the words given are on screen; `end` scrolls it to its end first. Each button is
// also brought into view through the scroller a finger can move (never scrollIntoView, which moves a box a finger cannot) and met there
const LOOK=(b,o)=>b.page.evaluate(({end,head,bring})=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim(),r1=x=>Math.round(x*10)/10;const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1;};
  const R=e=>{const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  // met by a finger at its middle and at the middle of its top and bottom edges: a box cut by the screen or by the sheet fails one of the three
  const met=e=>{const q=e.getBoundingClientRect();return [q.top+2,q.top+q.height/2,q.bottom-2].every(y=>{const h=document.elementFromPoint(q.left+q.width/2,y);return !!h&&(h===e||e.contains(h));});};
  const title=[...document.querySelectorAll('span')].find(e=>e.children.length===0&&vis(e)&&norm(e.textContent)==='Account');if(!title)return {open:false};
  let card=title.parentElement;while(card&&!(parseFloat(getComputedStyle(card).borderTopWidth)>0))card=card.parentElement;if(!card)return {open:false};
  const scr=[card,...card.querySelectorAll('*')].filter(e=>/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.scrollHeight>e.clientHeight+1);
  if(end!=null)for(const e of scr)e.scrollTop=end?e.scrollHeight:0;
  const x=[...card.querySelectorAll('button')].find(e=>e.getAttribute('aria-label')==='Close');
  const into=e=>{for(const c of scr)if(c.contains(e)){const p=c.getBoundingClientRect(),q=e.getBoundingClientRect();c.scrollTop+=q.top-p.top-(p.height-q.height)/2;}return met(e);};
  const lastTxt=(()=>{const w=document.createTreeWalker(card,NodeFilter.SHOW_TEXT);let n,z=null;while((n=w.nextNode())){if(!norm(n.textContent)||!vis(n.parentElement))continue;const g=document.createRange();g.selectNodeContents(n);const q=g.getBoundingClientRect();if(q.width<1)continue;if(!z||q.bottom>z.b)z={x:norm(n.textContent).slice(0,40),t:r1(q.top),b:r1(q.bottom)};}return z;})();
  const out={open:true,vw:innerWidth,vh:innerHeight,card:R(card),title:{...R(title),met:met(title)},x:x?{...R(x),met:met(x)}:null,scrolls:scr.map(e=>e.scrollHeight+' in '+e.clientHeight),lastTxt,words:norm(card.innerText)};
  const bs=[...card.querySelectorAll('button')].filter(e=>vis(e)&&e!==x).map(e=>{const r={...R(e),n:norm(e.innerText)};if(bring)r.met=into(e);return r;});if(bring)for(const c of scr)c.scrollTop=0;
  const hd=head?[...card.querySelectorAll('div,span')].find(e=>e.children.length===0&&vis(e)&&norm(e.textContent)===head):null;
  return Object.assign(out,{btns:bs,head:hd?{...R(hd),met:met(hd)}:null});},o||{});
const tap=async(b,re,ms)=>{const h=await b.page.evaluate(s=>{const re=new RegExp(s);const norm=s=>(s||'').replace(/\s+/g,' ').trim();const title=[...document.querySelectorAll('span')].find(e=>e.children.length===0&&norm(e.textContent)==='Account'&&e.getBoundingClientRect().width>1);
    let card=title&&title.parentElement;while(card&&!(parseFloat(getComputedStyle(card).borderTopWidth)>0))card=card.parentElement;const e=card&&[...card.querySelectorAll('button')].find(x=>re.test(norm(x.innerText))||re.test(x.getAttribute('aria-label')||''));if(!e)return null;
    e.scrollIntoView({block:'nearest'});const q=e.getBoundingClientRect();return {x:q.left+q.width/2,y:Math.min(innerHeight-1,Math.max(1,q.top+q.height/2))};},re);
  if(!h)return false;await b.page.mouse.click(h.x,h.y);await b.settle(ms||450);return true;};
const account=async b=>{await b.home();await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(x=>/^(Sign in|Account)$/.test(x.title||'')&&x.getBoundingClientRect().width>1);if(x)x.click();});await b.settle(600);};
const locked=async b=>{await H.states['home-look'](b);const t=async(sel,re)=>{await b.page.evaluate(([sel,s])=>{const re=new RegExp(s);const e=[...document.querySelectorAll(sel)].find(x=>re.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1);if(e)e.click();},[sel,re]);await b.settle(600);};
  await t('[data-ct="look"] button','^Style');await t('button','Bright, rounded and friendly');};
const RUNS=[
 {k:'out',cfg:{user:false},states:[{n:'signed out',go:account,words:/Sign in to keep your progress/,want:['^G ?Sign in with Google$']},{n:'signed out, from a locked style',go:locked,words:/^Account ?.? ?Playful is a Pro style/,want:['^G ?Sign in with Google$']}]},
 {k:'in',cfg:{user:true},states:[{n:'signed in',go:account,words:/Maximiliana Alexandrina Featherstonehaugh/,want:['^Sign out$','^Delete account$']},
   {n:'the sign out step',go:async b=>{await account(b);await tap(b,'^Sign out$');},words:/Sign out\?/,head:'Sign out?',want:['^Sign out$','^Cancel$']},{n:'the delete step',go:async b=>{await account(b);await tap(b,'^Delete account$');},words:/Delete your account\?/,head:'Delete your account?',want:['^Delete my account$','^Cancel$']}]},
 {k:'pro',cfg:{user:true,pro:true},states:[{n:'signed in with Pro',go:account,words:/ACTIVE/,want:['Manage subscription$','^Sign out$','^Delete account$']},{n:'the delete step with Pro',go:async b=>{await account(b);await tap(b,'^Delete account$');},words:/Your Pro subscription is still running\. Cancel it first/,head:'Delete your account?',want:['Manage subscription$','^Delete my account$','^Cancel$']}]}];
L.run(async()=>{
  for(const cell of CELLS){if(ONLY.length&&!ONLY.includes(cell.tag))continue;const ins=(cell.ins||'0,0,0,0').split(',').map(Number);   // top, bottom, left, right
    for(const run of RUNS){const b=await L.launch(Object.assign({geo:cell.geo,name:'g472-'+cell.tag+'-'+run.k,store:{ct_pool:'3'}},cell.ins?{realInsets:cell.ins}:{}));await standIn(b.ctx,STUB,run.cfg);await b.open();await b.settle(600);
      for(const st of run.states){const T=cell.tag+' '+st.n+': ';let ok=true;try{await st.go(b);}catch(e){ok=false;L.note(T+'could not be driven: '+String(e&&e.message||e).split('\n')[0]);}
        const s=await LOOK(b,{head:st.head});const up=ok&&s.open&&st.words.test(s.words);
        L.say(up,'TC-AC9a '+T+'PRECONDITION the Account sheet is up in this state',{open:s.open,words:(s.words||'').slice(0,120)});
        if(!s.open)continue;
        L.say(up&&s.card.t>=ins[0]-0.5&&s.card.b<=s.vh-ins[1]+0.5&&s.card.l>=ins[2]-0.5&&s.card.r<=s.vw-ins[3]+0.5,'TC-AC9b '+T+'the sheet is inside the screen less its safe areas ('+s.card.t+' to '+s.card.b+' of '+s.vh+' less '+ins[0]+' and '+ins[1]+', '+s.card.l+' to '+s.card.r+' of '+s.vw+')',s.card);
        L.say(up&&s.title.met&&!!s.x&&s.x.met&&s.x.w>=44&&s.x.h>=44,'TC-AC9c '+T+'the title and the Close are whole and in reach, the Close '+(s.x?s.x.w+'x'+s.x.h+' at '+s.x.t:'absent'),{title:s.title,x:s.x});
        if(st.head)L.say(up&&!!s.head&&s.head.met,'TC-AC9e '+T+'its heading "'+st.head+'" is on screen without scrolling ('+(s.head?s.head.t+' to '+s.head.b:'absent')+')',s.head);
        const pic=(cell.tag==='kunal761'&&st.n==='the sign out step')||cell.tag==='w812h375-insets'&&run.k!=='out',shot=async(x)=>{if(SHOT&&pic)await b.page.screenshot({path:SHOT+'-'+st.n.replace(/[^a-z]+/gi,'-').toLowerCase()+x+'-'+cell.tag+'.png'});};await shot('');
        const g=await LOOK(b,{end:0,bring:1});const wants=st.want.map(w=>g.btns.find(x=>new RegExp(w).test(x.n)));
        L.say(up&&wants.every(Boolean)&&g.btns.every(x=>x.met),'TC-AC9d '+T+'every button can be brought whole under a finger inside the sheet ('+g.btns.map(x=>x.n+(x.met?' yes':' NO')).join(', ')+')',{btns:g.btns});
        const e=await LOOK(b,{end:1,head:st.head});const last=e.lastTxt;if(st.n==='the delete step')await shot('-at-its-end');
        L.say(up&&!!last&&last.b<=Math.min(e.card.b,e.vh-ins[1])+0.5&&last.t>=e.title.b-0.5&&!!e.x&&!!s.x&&Math.abs(e.x.t-s.x.t)<=0.5&&Math.abs(e.title.t-s.title.t)<=0.5&&e.x.met&&e.title.met,'TC-AC9d '+T+'at the sheet\'s end its last words "'+(last?last.x:'none')+'" are on screen, and the title and the Close stand where they were ('+(s.scrolls.length?'it scrolls inside, '+s.scrolls.join(', '):'nothing to scroll')+')',{last,x:e.x,title:e.title,scrolls:s.scrolls});
        const low=g.btns.filter(x=>x.h<44-0.05);
        L.say(up&&wants.every(Boolean)&&low.length===0,'TC-AC9f '+T+'every button is 44 or more tall ('+g.btns.map(x=>x.n+' '+x.h).join(', ')+')',{low,missing:st.want.filter((w,i)=>!wants[i])});
        await LOOK(b,{end:0});const c=await tap(b,'^Close$');const z=await LOOK(b);
        L.say(up&&c&&!z.open,'TC-AC9g '+T+'the Close closes it',{tapped:c,still:z.open});}
      const did=await b.page.evaluate(()=>window.__did||0);
      L.say(b.errs.length===0&&did===0,'TC-AC9h '+cell.tag+' '+run.k+': zero app errors, and nothing was signed out or deleted',{errs:b.errs.slice(0,3),did});await b.close();}
  }
},'472-account-sheet-fits-and-its-buttons-are-44');
