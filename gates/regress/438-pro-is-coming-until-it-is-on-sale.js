'use strict';
// gates/regress/438-pro-is-coming-until-it-is-on-sale.js - UNTIL PRO IS ON SALE THE ACCOUNT SHEET SAYS SO, AND NOTHING STARTS A PAYMENT. TC-AC7a..g.
//
// WHY [batch 18 #557 B2, AC7; jobs/pro-is-coming-until-it-is-on-sale-2026-12-23; the app audit's finding A7-02; his pick A on Desk question 256, Wed 23 Dec 2026]:
// the Account sheet sold Chess Trainer Pro with a Monthly and an Annual button, no price anywhere, and signed in a tap asked the payment service for a checkout
// at a price the code marks as a test price - though he left payments out on 23 Oct. In their place the card now says 'Pro is coming.' over 'Nothing to buy
// yet.' (his picture A). One switch in chess.jsx, PRO_ON_SALE, brings the two buttons back, each printing its price, the day Pro goes on sale.
// GEOMETRY: kunal761 (his phone, R19), se (320x568) and a sideways phone with its real insets (812x375, 0,21,47,47), signed out and signed in (without Pro).
// THE ENGINE BRANCH: no line asks an engine for anything (Home, New game, Look and feel and the Account sheet); ct_pool '3' keeps the review pool off.
// NO LIVE SERVICE IS EVER CALLED: window.CTCloud is a stand-in installed before the page's scripts (the shape gate 137 uses), pinned with a setter that ignores
// index.html's own bridge; its proCheckout and proPortal only RECORD that they were asked. The browser's requests are read too, for any to Stripe.
// WHAT IT READS: the bundle under test (CT_APP). Everything is found by its WORDS and its place, never by a hook this build added (#432). The Pro card is the
// nearest drawn box around the words 'Chess Trainer Pro'; the sheet is the fixed layer around it.
// Every door that opens that sheet with its Pro card is opened: (1) Home's account button; (2) a locked style (Look and feel, Style, Playful); (3) Home's coach
// line once the free looks are used; (4) signed out only, the small sign-in window's Sign in (Play nearby's; Scan's until batch 18 SC5, when a scan stopped asking for an account). At each:
//  (a) PRECONDITION the sheet is up and its Pro card is what a finger meets there;
//  (b) the card says 'Pro is coming.' and 'Nothing to buy yet.', whole, on screen, under its three promises;
//  (c) no plan button (Monthly, Annual) and no price is anywhere on the screen, and the card holds no button at all;
//  (d) at door (1), signed out, the sheet no longer promises 'to unlock Pro' by signing in;
//  (e) after every door, with the coming words and the card tapped at each: the payment service was asked for nothing (no checkout, no portal, no request to Stripe).
//  (f) SOMEONE WHO ALREADY HAS PRO (a live subscription on the stand-in): the card says ACTIVE, has Manage subscription, and says nothing about Pro coming; a tap on
//      Manage subscription asks for the portal once, and never for a checkout.
//  (g) zero app errors.
// THE SWITCH'S OTHER SIDE, NOT THE SUITE: CT_G438_SALE=1 on a bundle built with PRO_ON_SALE=true (the pairs break the-switch-is-on) reads the day Pro goes on sale -
// both plan buttons with a price printed on each, a tap asking for one checkout with that plan's price id, and signed out 'Sign in first to upgrade.' instead.
// KNOW ITS LIMIT: the live payment service is not reachable from here and is never asked; index.html's bridge still defines proCheckout for that day.
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=94 red=48 scope=trial:239d2d149c16 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/pro-is-coming-until-it-is-on-sale-2026-12-23.json, break the-switch-is-on: PRO_ON_SALE is true before Pro is on sale: the two plan buttons are back and a tap signed in asks for a checkout - red: TC-AC7b, TC-AC7c, TC-AC7d, TC-AC7e; the real code (bundle 4e1f6b45a5e5) 94 of 94 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=94 red=30 scope=trial:ee3cfc82b974 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/pro-is-coming-until-it-is-on-sale-2026-12-23.json, break the-buttons-stay-beside-the-line: the card says Pro is coming but Monthly and Annual are still drawn under it, with no price, and still start a checkout - red: TC-AC7c, TC-AC7e, TC-AC7b; the real code (bundle 4e1f6b45a5e5) 94 of 94 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=94 red=6 scope=trial:fa5c0d635e2d how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/pro-is-coming-until-it-is-on-sale-2026-12-23.json, break a-subscriber-cannot-manage-pro: the coming line replaces Manage subscription too, so someone who already has Pro has no way to manage or cancel it - red: TC-AC7f; the real code (bundle 4e1f6b45a5e5) 94 of 94 in the same run
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: its load never held what the app had saved, which the app takes for a deleted account since AC15 and signs him out a few seconds in.
const L=require('../lib');const H=require('../drive/home'),P=require('../drive/play');const {standIn}=require('../drive/stand-in-account');
const SALE=process.env.CT_G438_SALE==='1';
const CELLS=[{tag:'kunal761',geo:'kunal761'},{tag:'se',geo:'se'},{tag:'w812h375-insets',geo:'w812h375',ins:'0,21,47,47'}];
const ONLY=(process.env.CT_G438_CELLS||'').split(',').filter(Boolean);
const STUB=(cfg)=>{const me={uid:'u-ac7',name:'Test Player',email:'test.player@example.test',photo:''};const pay=window.__pay={checkout:[],portal:0};
  const base={ready:true,user:cfg.user?me:null,onAuth(cb){setTimeout(()=>{try{cb(cfg.user?me:null);}catch(e){}},40);return ()=>{};},
    proWatch(cb){setTimeout(()=>{try{cb(!!cfg.pro);}catch(e){}},50);return ()=>{};},
    proCheckout(p){pay.checkout.push(String(p));return Promise.reject(new Error('timeout'));},proPortal(){pay.portal++;return Promise.resolve();},
    load:async()=>null,save:async()=>{},signIn(){return Promise.reject(new Error('closed'));},signOut:async()=>{},gameList:async()=>[],friendId(){return cfg.user?me.uid:null;},
    friendsWatch(cb){setTimeout(()=>{try{cb({incoming:[],friends:[]});}catch(e){}},0);return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const PLAYFUL='Bright, rounded and friendly';
// the sheet, read by its words
const SHEET=(b)=>b.page.evaluate((NAME)=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim();const r1=x=>Math.round(x*10)/10;
  const vis=e=>{const q=e.getBoundingClientRect();const cs=getComputedStyle(e);return q.width>1&&q.height>1&&cs.visibility!=='hidden'&&cs.display!=='none';};
  const leaf=(re)=>[...document.querySelectorAll('div,span')].filter(e=>e.children.length===0&&vis(e)&&re.test(norm(e.textContent)));
  const R=e=>{const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const top=e=>{const q=e.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h)||h.contains(e));};
  const btns=[...document.querySelectorAll('button')].filter(vis);
  const plan=btns.filter(x=>/^(Monthly|Annual)\b/.test(norm(x.innerText))).map(x=>norm(x.innerText));
  // text only: a price in any currency sign, on any element the player sees
  const price=[...document.querySelectorAll('div,span,button')].filter(e=>vis(e)&&[...e.childNodes].some(c=>c.nodeType===3&&/[$\u20ac\u00a3]\s?\d/.test(c.textContent))).map(e=>norm(e.textContent).slice(0,40));
  const head=leaf({test:t=>t===NAME+' Pro'})[0]||null;if(!head)return {open:false,plan,price};
  let card=head;while(card&&!(parseFloat(getComputedStyle(card).borderTopWidth)>0))card=card.parentElement;
  let lay=card;while(lay&&getComputedStyle(lay).position!=='fixed')lay=lay.parentElement;if(!card||!lay)return {open:false,plan,price};
  head.scrollIntoView({block:'center'});
  const one=(re)=>{const e=[...card.querySelectorAll('div,span')].filter(e=>e.children.length===0&&vis(e)&&re.test(norm(e.textContent)))[0];if(!e)return null;e.scrollIntoView({block:'center'});
    const q=e.getBoundingClientRect();return {...R(e),onTop:top(e),inView:q.top>=-0.5&&q.bottom<=innerHeight+0.5&&q.left>=-0.5&&q.right<=innerWidth+0.5,cut:e.scrollWidth>e.clientWidth+0.5||e.scrollHeight>e.clientHeight+1,fs:parseFloat(getComputedStyle(e).fontSize)};};
  const last=[...card.querySelectorAll('span')].filter(e=>e.children.length===0&&/^New features first$/.test(norm(e.textContent)))[0];
  const coming=one(/^Pro is coming\.$/),nothing=one(/^Nothing to buy yet\.$/);const promise=last?R(last):null;
  const cq=card.getBoundingClientRect();
  return {open:true,onTop:top(head),coming,nothing,promise,below:coming&&last?one(/^Pro is coming\.$/).t>=R(last).b-1:null,plan,price,
    cardBtns:[...card.querySelectorAll('button')].filter(vis).map(x=>({...R(x),t:norm(x.innerText)})),active:leaf(/^ACTIVE$/).length>0,
    card:R(card),words:norm(lay.innerText)};},require('../app-settings').appName());   // WB1 (batch 18): the name from app-settings.json
// a tap on a visible thing found by its words, scrolled into view first and hit-tested
const tapWords=async(b,src,sel,wait)=>{const h=await b.page.evaluate(([src,sel])=>{const re=new RegExp(src,'u');const norm=s=>(s||'').replace(/\s+/g,' ').trim();
    const el=[...document.querySelectorAll(sel)].filter(x=>re.test(norm(x.innerText||x.textContent)||x.getAttribute('aria-label')||'')&&x.getBoundingClientRect().width>1).sort((p,q)=>p.getBoundingClientRect().width*p.getBoundingClientRect().height-q.getBoundingClientRect().width*q.getBoundingClientRect().height)[0];
    if(!el)return null;el.scrollIntoView({block:'center'});const q=el.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};},[src,sel||'button']);
  if(!h)return false;await b.page.mouse.click(h.x,h.y);await b.settle(wait||700);return true;};
const closeSheet=async b=>{await b.page.evaluate(()=>{const s=[...document.querySelectorAll('span')].find(e=>e.children.length===0&&(e.textContent||'').trim()==='Account'&&e.getBoundingClientRect().width>1);const x=s&&s.parentElement&&s.parentElement.querySelector('button[aria-label="Close"]');if(x)x.click();});await b.settle(400);};
const PAY=b=>b.page.evaluate(()=>window.__pay?{checkout:window.__pay.checkout.slice(),portal:window.__pay.portal}:null);
async function launch(cell,name,cfg,store){const b=await L.launch(Object.assign({geo:cell.geo,name,store:Object.assign({ct_pool:'3'},store||{})},cell.ins?{realInsets:cell.ins}:{}));
  b._stripe=[];b.page.on('request',r=>{try{if(/stripe/i.test(r.url()))b._stripe.push(r.url().slice(0,120));}catch(e){}});await standIn(b.ctx,STUB,cfg);await b.open();await b.settle(700);return b;}
const DOORS=[
  {k:'account',say:'Home\'s account button',go:async b=>{await b.home();await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(x=>/^(Sign in|Account)$/.test(x.title||'')&&x.getBoundingClientRect().width>1);if(x)x.click();});await b.settle(700);}},
  {k:'style',say:'a locked style (Look and feel, Style, Playful)',go:async b=>{await H.states['home-look'](b);await tapWords(b,'^Style','[data-ct="look"] button',600);await tapWords(b,PLAYFUL,'button',700);}},
  {k:'coach',say:'the coach line, its three free looks used',go:async b=>{await b.home();await tapWords(b,'^\\u{1F393} .*(open|PRO)$','button',900);}},
  {k:'nearby',out:true,say:'the small sign-in window\'s Sign in (Play nearby)',go:async b=>{await P.states['setup'](b);await b.settle(300);await tapWords(b,'Play nearby$','button',500);await tapWords(b,'^Sign in$','button',700);}}];
L.run(async()=>{
  for(const cell of CELLS){if(ONLY.length&&!ONLY.includes(cell.tag))continue;
    if(!SALE)for(const user of [false,true]){const who=user?'signed in, no Pro':'signed out';const T=cell.tag+' '+who+': ';
      const b=await launch(cell,'g438-'+cell.tag+(user?'-in':'-out'),{user,pro:false},{ct_coachfree:'3'});let taps=0;
      for(const d of DOORS){if(d.out&&user)continue;const at=T+d.say+' ';
        let ok=true;try{await d.go(b);}catch(e){ok=false;L.note(at+'could not be driven: '+String(e&&e.message||e).split('\n')[0]);}
        const s=await SHEET(b);
        L.say(ok&&s.open&&s.onTop,'TC-AC7a '+at+'PRECONDITION opens the Account sheet with its Pro card on top (open '+s.open+', on top '+s.onTop+')',{open:s.open,onTop:s.onTop,words:(s.words||'').slice(0,160)});
        const w=(x)=>!!x&&x.onTop&&x.inView&&!x.cut&&x.fs>=12;
        L.say(w(s.coming)&&w(s.nothing)&&s.nothing.t>=s.coming.b-2&&s.below===true,'TC-AC7b '+at+'the card says "Pro is coming." and under it "Nothing to buy yet.", whole and on screen, below its three promises ('+(s.coming?s.coming.fs+'px at '+s.coming.t:'absent')+' / '+(s.nothing?s.nothing.fs+'px at '+s.nothing.t:'absent')+')',{coming:s.coming,nothing:s.nothing,promise:s.promise});
        L.say(s.open&&s.plan.length===0&&s.price.length===0&&s.cardBtns.length===0,'TC-AC7c '+at+'no plan button and no price is on the screen, and the Pro card holds no button (plans '+JSON.stringify(s.plan)+', prices '+JSON.stringify(s.price)+', the card\'s buttons '+JSON.stringify((s.cardBtns||[]).map(x=>x.t))+')',{plan:s.plan,price:s.price,cardBtns:s.cardBtns});
        if(d.k==='account'&&!user)L.say(s.open&&/Sign in to keep your progress/.test(s.words)&&!s.words.includes('unlock Pro'),'TC-AC7d '+at+'the sign-in line offers the syncing and no longer "to unlock Pro" ("'+((s.words||'').match(/Sign in to sync[^.]*\./)||[''])[0]+'")',(s.words||'').slice(0,200));
        /* tap what stands where the plan buttons were, and the card's own buttons if there are any: whatever is there, the payment service must hear nothing */
        if(s.open){for(const x of (s.cardBtns||[])){await tapWords(b,'^'+x.t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$','button',500);taps++;}
          if(await tapWords(b,'^Pro is coming\\.$','div,span',300))taps++;if(await tapWords(b,'^Nothing to buy yet\\.$','div,span',300))taps++;}
        await closeSheet(b);}
      const pay=await PAY(b);
      L.say(!!pay&&taps>=2*DOORS.filter(d=>!(d.out&&user)).length,'TC-AC7e '+T+'DENOMINATOR the stand-in payment service is in place and what stands where the plan buttons were was tapped at every door ('+taps+' taps)',{pay,taps});
      L.say(!!pay&&pay.checkout.length===0&&pay.portal===0&&b._stripe.length===0,'TC-AC7e '+T+'the payment service was asked for nothing at any door (checkouts '+JSON.stringify(pay&&pay.checkout)+', portals '+(pay&&pay.portal)+', requests to Stripe '+b._stripe.length+')',{pay,stripe:b._stripe});
      L.say(b.errs.length===0,'TC-AC7g '+T+'zero app errors',b.errs.slice(0,3));await b.close();}
    if(!SALE){const T=cell.tag+' already has Pro: ';const b=await launch(cell,'g438-'+cell.tag+'-pro',{user:true,pro:true});await DOORS[0].go(b);const s=await SHEET(b);const m=(s.cardBtns||[]).find(x=>/Manage subscription$/.test(x.t));
      L.say(s.open&&s.active&&!!m&&s.cardBtns.length===1&&!s.coming&&!s.nothing&&s.plan.length===0,'TC-AC7f '+T+'the card says ACTIVE and has Manage subscription, and nothing about Pro coming (buttons '+JSON.stringify((s.cardBtns||[]).map(x=>x.t+' '+x.w+'x'+x.h))+')',{active:s.active,cardBtns:s.cardBtns,coming:s.coming});
      const t=await tapWords(b,'Manage subscription$','button',600);const pay=await PAY(b);
      L.say(t&&!!pay&&pay.portal===1&&pay.checkout.length===0,'TC-AC7f '+T+'a tap on Manage subscription asks for the subscription portal once and never for a checkout (portals '+(pay&&pay.portal)+', checkouts '+(pay&&pay.checkout.length)+')',pay);
      L.say(b.errs.length===0,'TC-AC7g '+T+'zero app errors',b.errs.slice(0,3));await b.close();}
    if(SALE)for(const user of [true,false]){const T=cell.tag+' ON SALE '+(user?'signed in':'signed out')+': ';const b=await launch(cell,'g438-'+cell.tag+'-sale',{user,pro:false});await DOORS[0].go(b);const s=await SHEET(b);
      L.say(s.open&&s.plan.length===2&&s.plan.every(x=>/^(Monthly|Annual) \$\d+\.\d\d a (month|year)$/.test(x))&&!s.coming,'TC-AC7s '+T+'both plan buttons are back, each with its price, and the coming line is gone ('+JSON.stringify(s.plan)+')',s.plan);
      await tapWords(b,'^Annual','button',700);const pay=await PAY(b);const s2=await SHEET(b);
      L.say(user?(pay.checkout.length===1&&/^price_/.test(pay.checkout[0])):(pay.checkout.length===0&&/Sign in first to upgrade\./.test(s2.words)),'TC-AC7s '+T+(user?'a tap on Annual asks for one checkout with that plan\'s price id ('+JSON.stringify(pay.checkout)+')':'a tap on Annual says "Sign in first to upgrade." and asks for nothing'),pay);
      L.say(b.errs.length===0,'TC-AC7s '+T+'zero app errors',b.errs.slice(0,3));await b.close();}
  }
},'438-pro-is-coming-until-it-is-on-sale');
