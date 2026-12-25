'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; no review runs here - the Review list is seeded with one stored game.
// gates/regress/416-sheet-edges-account-chip-and-build-line.js - THE FORMATTING AUDIT'S LEFTOVERS (LY3, batch 18): ONE SHEET EDGE, A 44 TAP ON
// THE ACCOUNT CHIP'S 'mine', AND HOME'S BUILD LINE WHOLE. TC-R557ly1..ly4.
//
// WHY [#557 LY3, batch 18 B4; jobs/formatting-audit-p2-p3-2026-11-12, docs/formatting-audit-2026-11-12]. Kunal, chat 12 Nov: "All in this batch,
// top first". #550 built the sheet HEADER of FMT-A-04 (one title, one 44x44 X) and left its outer half: the sheets sat 10 (Look and feel),
// 12 (Menu), 16 (Account, Send feedback, Style) and 15 (the lesson intro card, 92% wide) from the screen edge, radius 16 or 18, padding 13 to 18.
// The audit's figure is the Menu's: 12 from the edge, radius 16, padding 14. FMT-B-06's 'Review games list' left the account chip's 'mine'
// toggle drawn 20 tall with a 20 tap (the proposal: keep the drawn size, give it an invisible 44 tap where height is tight). FMT-A-13: Home's
// build line (developer view) cut with an ellipsis at his phone's width (394 of text in 351).
// WHAT IT READS: the bundle under test (CT_APP) at kunal761 (375x761, insets 51/31), se (320x568) and 390 (390x844).
//  ly1 the sheet edge: Menu, Look and feel, Account, Send feedback, Style and the lesson intro card - each sheet (the X's ancestor whose parent is
//      the fixed backdrop) 12 from the left and right edges and 14 padding at the sides; radius 16 on every one, the Account sheet included (Desk 245 A,
//      his pick: its corners 16 like every other sheet; #550 cg6's FMT-A-09 had made it 12); padding 14 top and bottom on the four sheets that are
//      not one-screen sheets (the Menu and Look and feel keep their tight 10/8 so they fit one screen).
//  ly2 Look and feel still fits one screen (its sheet does not scroll) at all three sizes - the narrower sheet must not cost it a row.
//  ly3 the Review list's account chip 'mine' is still drawn 20 tall (the chip row does not grow), and a tap 11 above and 11 below its box lands on it.
//  ly4 Home's build line (developer view, Home scrolled to its end) is whole: its text is no wider than its box (the box shrinks to its text
//      up to the column's width, so an overflow reads text > box). At 320 Home's column is scaled to fit, so the line is read in layout px.
// KNOW ITS LIMIT: the Board colours sheet (themeOpen) uses the same SHEET_EDGE/SHEET_R/SHEET_PAD but nothing in the app opens it today (no
// setThemeOpen(true) in chess.jsx), so it is not reached here. The small sign-in pop-up (scan-signin, gate 412) is deliberately 320 wide and is
// not one of these sheets.
// CT_416_ONLY=1|2|3|4 runs one block.
// CONTROL-RECORD: 1b291bf5 2026-12-22 total=127 red=60 scope=trial:a7eba78398d2 how=#557 LY3 B4, THE TREE BEFORE (61c9f1a3's chess.jsx, the run head): ly1 red on Look and feel (10 from the edge), Account (16, radius 12, padding 18/20), Send feedback, Style and the lesson intro card (16 or 15, radius 18, padding 18) at kunal761, se and 390; ly3 red at all three (mine tapped only on its drawn 20); ly4 red at all three (394 of text in 351, 348, 366); every PRECONDITION and error line and the Menu's lines green. The fix (trial edf5ccc04615, with Desk 245 A's Account radius 16) 127/0; the final tree a64c2ea3 (trial 1f2b394026aa) 127/0
const L=require('../lib');const M=require('../drive/menu');const D=require('../drive/lesson');const H=require('../drive/home');const R=require('../drive/review');
const ONLY=process.env.CT_416_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);
const GEOS=['kunal761','se','390'];
const near=(a,b,t)=>Math.abs(a-b)<=(t==null?0.6:t);
const SHEET=()=>{const xs=[...document.querySelectorAll('button[aria-label="Close"]')].filter(x=>{const q=x.getBoundingClientRect();if(!(q.width>0))return false;const c=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!c&&(x===c||x.contains(c));});
  const x=xs.pop();if(!x)return null;let e=x;while(e.parentElement&&e.parentElement!==document.body&&getComputedStyle(e.parentElement).position!=='fixed')e=e.parentElement;
  if(!e.parentElement||e.parentElement===document.body)return null;const r=e.getBoundingClientRect(),s=getComputedStyle(e);
  return {l:+r.left.toFixed(1),r:+(innerWidth-r.right).toFixed(1),w:+r.width.toFixed(1),br:parseFloat(s.borderTopLeftRadius),pl:parseFloat(s.paddingLeft),pr:parseFloat(s.paddingRight),pt:parseFloat(s.paddingTop),pb:parseFloat(s.paddingBottom),scroll:e.scrollHeight-e.clientHeight,first:(e.innerText||'').trim().split('\n')[0].slice(0,30)};};
(async()=>{
  if(on('1')||on('2')){
    const SHEETS=[['Menu',b=>M.states['menu-discover'](b),{tight:1}],['Look and feel',b=>M.states['menu-look'](b),{tight:1}],['Account',b=>M.states['menu-skin-pro'](b),{acct:1}],
      ['Report a problem',b=>M.states['feedback-home'](b),{}] /* RE-KEYED batch 18 HM26: it was Send feedback */,['Style',async b=>{await H.states['home-look'](b);await b.page.evaluate(()=>{const r=document.querySelector('[data-ct="look"]');const x=r&&[...r.querySelectorAll('button')].find(e=>/^Style/.test((e.innerText||'').replace(/\s+/g,' ').trim()));if(x)x.click();});await b.settle(600);},{}]   /* the Style row only (drive/home's home-style goes on to tap Playful, which opens the Account sheet) */,['Lesson intro',b=>D.states.intro(b),{}]];
    for(const geo of GEOS)for(const [nm,go,o] of SHEETS){if(!on('1')&&nm!=='Look and feel')continue;const tag=nm+' '+geo;
      const b=await L.launch({geo,name:'sh416-'+geo,store:{ct_pool:'3'}});await b.open();let ok=true;try{await go(b);await b.settle(900);}catch(e){ok=false;L.note(tag+': not reached: '+String(e.message||e).slice(0,140));}
      const s=ok?await b.page.evaluate(SHEET):null;
      L.say(!!s,'TC-R557ly1 '+tag+' PRECONDITION the sheet is up with its X ('+(s?'"'+s.first+'", '+s.w+' wide':'none')+')',s);
      if(s&&on('1')){
        L.say(near(s.l,12)&&near(s.r,12),'TC-R557ly1 '+tag+' the sheet is 12 from the left and right edges ('+s.l+' / '+s.r+')',s);
        L.say(near(s.pl,14,0.1)&&near(s.pr,14,0.1),'TC-R557ly1 '+tag+' its side padding is 14 ('+s.pl+' / '+s.pr+')',s);
        L.say(near(s.br,16,0.1),'TC-R557ly1 '+tag+' its radius is 16 ('+s.br+')',s);
        if(!o.tight)L.say(near(s.pt,14,0.1)&&near(s.pb,14,0.1),'TC-R557ly1 '+tag+' its padding is 14 top and bottom ('+s.pt+' / '+s.pb+')',s);}
      if(s&&nm==='Look and feel'&&on('2'))L.say(s.scroll<=1,'TC-R557ly2 '+tag+' Look and feel fits one screen: the sheet does not scroll ('+s.scroll+')',s);
      L.say(b.errs.length===0,'TC-R557ly1 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  }
  if(on('3')){
    for(const geo of GEOS){const tag='Review list '+geo;
      const store={ct_pool:'3',ct_ccuser:'',ct_liuser:'',ct_acctask_swept:'1',ct_accts:['cc:jfiddler1112'],ct_acctasked:{'cc:jfiddler1112':1},
        ct_acctgames:{'cc:jfiddler1112':[{src:'cc',acct:'jfiddler1112',pgn:R.PGN_OPERA,white:'Jfiddler1112',black:'DukeKarl',wr:'win',tc:'blitz',date:Date.now()-86400000}]},ct_bril_reset_v1:'1'};
      const b=await L.launch({geo,name:'mine416-'+geo,store});await b.open();let ok=true;try{await R.toList(b);await b.settle(800);
        await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="acct-mine"]');if(!e){const a=[...document.querySelectorAll('button')].find(x=>/^(＋|\+)?\s*Add|Import/i.test((x.getAttribute('aria-label')||x.innerText||'').trim()));if(a)a.click();}});await b.settle(600);}catch(e){ok=false;L.note(tag+': not reached: '+String(e.message||e).slice(0,140));}
      const m=ok?await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="acct-mine"]');if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();const cx=r.left+r.width/2;
        const hit=(y)=>{const c=document.elementFromPoint(cx,y);return !!c&&(c===e||e.contains(c));};const chip=e.closest('[data-ct="acct-chip"]').getBoundingClientRect();
        return {w:+r.width.toFixed(1),h:+r.height.toFixed(1),chipH:+chip.height.toFixed(1),centre:hit(r.top+r.height/2),above:hit(r.top-11),below:hit(r.bottom+11),tapH:+(()=>{let t=0,bt=0;for(let y=r.top-20;y<r.bottom+20;y+=0.5){if(hit(y)){if(!t)t=y;bt=y;}}return bt-t+0.5;})().toFixed(1)};}):null;
      L.say(!!m&&m.centre,'TC-R557ly3 '+tag+' PRECONDITION the account chip shows its mine toggle and a tap at its centre lands on it',m);
      if(m){L.say(m.h<=22,'TC-R557ly3 '+tag+' mine is still drawn '+m.h+' tall (no taller than 22), so the chip ('+m.chipH+') does not grow',m);
        L.say(m.above&&m.below&&m.tapH>=43.5,'TC-R557ly3 '+tag+' and its tap area is 44: a tap 11 above and 11 below its box lands on it (tap height '+m.tapH+')',m);}
      L.say(b.errs.length===0,'TC-R557ly3 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  }
  if(on('4')){
    for(const geo of GEOS){const tag='Home build line '+geo;const b=await L.launch({geo,name:'bl416-'+geo,store:{ct_pool:'3'}});await b.open();let ok=true;try{await H.states['home-bottom'](b);await b.settle(700);}catch(e){ok=false;}
      const m=ok?await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="home-build"]');if(!e)return null;const r=e.getBoundingClientRect();return {t:(e.textContent||'').slice(0,60),sw:e.scrollWidth,cw:e.clientWidth,w:+r.width.toFixed(1),fs:getComputedStyle(e).fontSize};}):null;
      L.say(!!m&&m.cw>0,'TC-R557ly4 '+tag+' PRECONDITION the developer build line is on Home ('+(m?'"'+m.t+'"':'none')+')',m);
      if(m){L.say(m.sw<=m.cw,'TC-R557ly4 '+tag+' the line is whole: its text '+m.sw+' fits its box '+m.cw+' (no ellipsis), at '+m.fs,m);}
      L.say(b.errs.length===0,'TC-R557ly4 '+tag+' zero app errors',b.errs.slice(0,3));await b.close();}
  }
  L.done();
})().catch(e=>{L.say(false,'TC-R557ly HARNESS '+String(e&&e.stack||e).slice(0,300));L.done();});
