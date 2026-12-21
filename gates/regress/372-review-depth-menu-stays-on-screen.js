'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3' (in STORE); no review is started here, only the menu opened.
// gates/regress/372-review-depth-menu-stays-on-screen.js - RV35, THE REVIEW DEPTH MENU OPENED FROM A CARD LOW ON THE SCREEN STAYS WHOLE ABOVE THE TAB BAR.
//
// WHY [batch 17 RV35, seat B6; jobs/the-review-depth-menu-runs-off-the-bottom-of-the-screen-2026-12-15, Kunal's phone recording of the #555 Play
// all 16, Recording A 5:06 to 5:12, gallery step LST-2]: the depth menu opened downward from a game card low on the screen; on his phone (375x812
// from the Home Screen icon) it ran over the tab bar and off the screen - Deeper cut in half, Deepest not visible. The menu opened downward
// whenever it fitted above the bottom of the WINDOW (vp.h-8), and the tab bar was not counted. The fix (chess.jsx depthMenuAt, search RV35): the
// floor is the top of the tab bar drawn below the button, less 8; below when the whole menu fits above it, else above the button.
//
// WHAT IT READS: the bundle under test (CT_APP); the games list seeded as gate 173 seeds it (six games); at his two geometries:
//   kunal761 (375x761 with insets) - card 2's depth button brought to 510 from the top by scrolling the list (a card low on the screen);
//   L.HOME_SCREEN_APP (375x812, the Home Screen app: the 812 shell, the tab bar 725..812) - card 0's button where the list puts it (bottom 529).
//   TC-RV35-a PRESENCE FIRST: the tap opens the menu with its four rows Quick, Deep, Deeper, Deepest, and the tab bar is drawn below the button.
//   TC-RV35-b every row of the menu, Deepest included, lies whole above the tab bar's top edge and inside the screen (the defect: Deepest's
//            bottom 743 under a tab bar starting at 725 at 375x812; 738 under 705 at 375x761).
//   TC-RV35-c the menu still belongs to its button: its top edge within 8px of the button's bottom, or its bottom edge within 8px of the
//            button's top (the app places it 6px from the card's depth face, which sits a few px inside the button's tap box).
// Elements are found by hooks that predate this build (game-depth and depth-menu: 3dd181fe, depth-opt, tabbar), the rows also by their words.
//
// CONTROLS: today's bundle 292011995a53 (before the fix).
// CONTROL-RECORD: 28ddad1f 2026-12-15 total=8 red=2 scope=trial:292011995a53 how=RV35 THE SUBJECT REMOVED: today's bundle (before the fix) - TC-RV35-b red at both geometries: 375x761 the menu opens down from the button at 510 to 731, Deepest ends 724 under the tab bar from 705; 375x812 Home Screen it opens down to 750, Deepest ends 743 under the tab bar from 725 (his recording's defect). Fix trial 80d0b1c23fe5: 8/0
// CONTROL-RECORD: 28ddad1f 2026-12-15 total=8 red=2 scope=trial:d7210ca55a32 how=RV35 the menu kept whole above the tab bar but parted from its button (depthMenuAt's top = the floor less the menu's height, always) - TC-RV35-c red at both geometries (475..697 against the button 466..510; 495..717 against 485..529); TC-RV35-b green
const L=require('../lib');const R=require('../drive/review');
const DAY=86400000,D0=1763000000000;
const ME=['cc','jsmiller1112','Jsmiller1112'];
const SHORT='1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 *';
const mk=(n,opp,wr,tc,white,pgn)=>({src:ME[0],acct:ME[1],white:white?ME[2]:opp,black:white?opp:ME[2],wr,tc,date:D0-n*DAY,pgn:pgn||('[White "'+(white?ME[2]:opp)+'"]\n[Black "'+(white?opp:ME[2])+'"]\n[Result "*"]\n\n'+SHORT)});
// newest first: 0 the Opera Game (seeded review tally), 1 a short game (Quick, no tally the gate depends on), 2 a 25-character opponent at Deepest,
// 3 a tally from before the Best/Great split at Deep, 4 and 5 fillers.
const G=[mk(1,'DukeKarlCountIsouard99','win','blitz',true,R.PGN_OPERA),mk(2,'magnus','checkmated','rapid',true),mk(3,'AVeryLongOpponentHandle25ch','agreed','daily',true),mk(4,'bob','win','bullet',false),mk(5,'opp5','win','blitz',true),mk(6,'opp6','resigned','rapid',true)];
const gk=g=>g.src+':'+g.date+':'+g.white+':'+g.black;
const TALLY={[gk(G[0])]:{bril:1,great:5,best:3,grt:2,inacc:0,mist:4,blun:1,src:'review'},[gk(G[2])]:{bril:0,great:0,best:0,grt:0,inacc:0,mist:0,blun:0,src:'review'},[gk(G[3])]:{bril:0,great:4,inacc:0,mist:1,blun:2,src:'review'}};
const DEPTH={[gk(G[2])]:3,[gk(G[3])]:1};
const STORE={ct_ccuser:'',ct_liuser:'',ct_acctask_swept:'1',ct_accts:['cc:jsmiller1112'],ct_acctgames:{'cc:jsmiller1112':G},ct_gamestats:TALLY,ct_gdepth:DEPTH,ct_pool:'3',ct_bril_reset_v1:'1'};
const near=(a,b,t)=>Math.abs(a-b)<=t;
const read=(b,i)=>b.page.evaluate((i)=>{const rr=e=>{if(!e)return null;const x=e.getBoundingClientRect();return {t:x.top,b:x.bottom,l:x.left,r:x.right,h:x.height};};
  const btn=document.querySelectorAll('[data-ct="game-depth"]')[i];const m=document.querySelector('[data-ct="depth-menu"]');
  const opts=[...document.querySelectorAll('[data-ct="depth-opt"]')].map(o=>({w:(o.innerText||'').replace(/^\u2713\s*/,'').trim().split(/\s*\(/)[0].trim(),...rr(o)}));
  const tb=[...document.querySelectorAll('[data-ct="tabbar"]')].map(rr).filter(x=>x&&x.h>0).sort((a,c)=>a.t-c.t)[0]||null;
  return {btn:rr(btn),menu:rr(m),opts,tb,screen:Math.max(innerHeight,document.documentElement.getBoundingClientRect().bottom)};},i);
L.run(async()=>{
  for(const [tag,opts,ci,want] of [['375x761',{geo:'kunal761'},2,510],['375x812 Home Screen',L.HOME_SCREEN_APP,0,null]]){
    const o=Object.assign({},opts,{name:'g372-'+tag.replace(/\W+/g,''),store:Object.assign({},opts.store||{},STORE)});
    const b=await L.launch(L.geoOpts(o));await b.open();let err=null,r=null;
    try{await b.tile('Review');await b.settle(1300);
      if(want!=null)await b.page.evaluate(([i,T])=>{const bt=document.querySelectorAll('[data-ct="game-depth"]')[i];let p=bt.parentElement;while(p&&!(p.scrollHeight>p.clientHeight+2&&/auto|scroll/.test(getComputedStyle(p).overflowY)))p=p.parentElement;if(p)p.scrollTop+=bt.getBoundingClientRect().bottom-T;},[ci,want]);
      await b.settle(400);await b.page.locator('[data-ct="game-depth"]').nth(ci).click();await b.settle(500);r=await read(b,ci);}catch(e){err=String(e.message||e).slice(0,160);}
    const words=r?r.opts.map(x=>x.w):[];
    L.say(!err&&!!r&&!!r.menu&&JSON.stringify(words)===JSON.stringify(['Quick','Deep','Deeper','Deepest'])&&!!r.tb&&r.tb.t>=r.btn.b-1&&(want==null||near(r.btn.b,want,2)),tag+' TC-RV35-a PRESENCE the depth button of card '+ci+' (its bottom at '+(r&&r.btn?Math.round(r.btn.b):'?')+', the tab bar from '+(r&&r.tb?Math.round(r.tb.t):'?')+') opens the menu with '+words.join(', '),{err,btn:r&&r.btn,tb:r&&r.tb,words});
    const low=r&&r.opts.length?r.opts[r.opts.length-1]:null;
    L.say(!!r&&!!r.tb&&r.opts.length===4&&r.opts.every(x=>x.t>=0&&x.b<=r.tb.t+0.5&&x.b<=r.screen+0.5)&&r.menu.b<=r.tb.t+0.5,tag+' TC-RV35-b every row lies whole above the tab bar: Deepest ends at '+(low?Math.round(low.b):'?')+', the menu at '+(r&&r.menu?Math.round(r.menu.b):'?')+', the tab bar starts at '+(r&&r.tb?Math.round(r.tb.t):'?'),r&&{menu:r.menu,opts:r.opts,tb:r.tb});
    L.say(!!r&&!!r.menu&&!!r.btn&&(near(r.menu.t,r.btn.b,8)||near(r.menu.b,r.btn.t,8)),tag+' TC-RV35-c the menu sits by its button ('+(r&&r.menu?Math.round(r.menu.t)+'..'+Math.round(r.menu.b):'?')+' against the button '+(r&&r.btn?Math.round(r.btn.t)+'..'+Math.round(r.btn.b):'?')+')',r&&{menu:r.menu,btn:r.btn});
    L.say(b.errs.length===0,tag+' TC-RV35 zero app errors',b.errs.slice(0,3));
    await b.close();}
  L.done();
},'372-review-depth-menu-stays-on-screen');
