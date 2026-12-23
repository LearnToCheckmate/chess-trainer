'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: the six common Android screens, upright and held sideways, as Chrome shows a page on them: L.ANDROID in
// gates/lib.js, twelve pages from 360x512 to 1280x632, with where each number was read. Blocks B and O run on one of them (360x672).
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool 2, so the app runs its POOLED Stockfish path; the single-worker and built-in fallbacks are not run here.
// The lines read boxes and which screen is in front, not what the engine says.
// gates/regress/515-every-screen-fits-common-android-phones-and-back-works.js - EVERY SCREEN FITS THE COMMON ANDROID PHONES, AND BACK WORKS. Story US-R328, cases TC-WB6a to TC-WB6m.
//
// WHY [batch 18 WB6; jobs/every-screen-fits-common-android-phones-and-back-works-2026-12-23]. His order of 19 Dec 2026 (question 217): the website, then Google Play. On an Android phone the
// app's page is what Chrome leaves: 512 of 640, and 280 when a small phone is held sideways. Found first, on the tree before: held sideways a game's button row was cut to 24 of its 44, Puzzles'
// two rows were off the foot, and so was Review's; upright on the smallest a game's board was 304 of 360 and Tactics' 282; on an open foldable a game's board was 377 of 673.
//
// BLOCK W, THE WALK. Each screen is reached once, by real taps, then read on each of the twelve pages:
//  TC-WB6a DENOMINATOR the screen is there, with its board where it has one, on all twelve pages (its own line: a screen that was not reached proves nothing)
//  TC-WB6b nothing on it is cut, covered or off the page (gates/drive/layout.js, the reading of gates 177 and 178), and on a board screen the page and the column beside the board hold all of
//          it without scrolling
//  TC-WB6c no word is drawn under 12 points (gates/drive/drawn.js: the stated size times every scale round it)
//  TC-WB6d every control a finger meets takes a tap over 44 by 44, or stands in STAY with its reason
//  TC-WB6e the board is at its limit: upright the page's full width, held sideways its full height, or what LIMIT names for the page where the rows round it need the room
// BLOCK B, BACK. Every sheet and screen the app counts as a step (navSheets and navPlace in chess.jsx) is opened by real taps and the system Back pressed until it leaves the app:
//  TC-WB6f DENOMINATOR the sheet is in front   TC-WB6g one Back closes it and the screen it was opened from is in front   TC-WB6h then one screen a press, Home, and out of the app
// BLOCK O, THE ADDRESS. ?open=play, puzzles, review and discover open that screen as the tile on Home does (the entries of the app's icon on Android):
//  TC-WB6i each of the four opens its screen   TC-WB6j a word it does not know, and no word, open Home   TC-WB6k ?review= wins where both are there   TC-WB6l the word leaves the address, so a
//  reload is Home and Back does not open it again   TC-WB6m zero app errors
// KNOW ITS LIMIT: Chromium at the page sizes, not a phone; Android's own Back is the browser's history step here (gate 471 says what is owed on a real one).
// CT_G515_BLOCKS=<W,B,O>, CT_G515_ONLY=<regular expression on a screen or sheet> and CT_G515_PAGES=<regular expression on a page> narrow the run (a scoped run is never the whole gate).
const L=require('../lib');const A=require('../drive/android'),BK=require('../drive/back');
const BLOCKS=(process.env.CT_G515_BLOCKS||'W,B,O').split(','),re=(v)=>process.env[v]?new RegExp(process.env[v]):null,ONLY=re('CT_G515_ONLY'),RPAGE=re('CT_G515_PAGES');
const T='TC-WB6',few=(a,n)=>a.slice(0,n||4).join('; ')+(a.length>(n||4)?'; and '+(a.length-(n||4))+' more':'');

// ── W: each screen on the twelve pages. Two browsers side by side: a screen takes about ten seconds.
async function walk(){
  const todo=A.SCREENS.filter(s=>!ONLY||ONLY.test(s.k)),pages=A.PAGES.filter(p=>!RPAGE||RPAGE.test(p.n));
  const start=(k)=>L.launch({geo:'w360h672',dev:false,name:'g515-'+k,store:{ct_pool:'2'}});
  const one=async(id)=>{let b=await start('w'+id);
    for(let s;(s=todo.shift());){const bad={cut:[],under:[],small:[],board:[]};let seen=0,ctl=0,why='';
      try{await A.reach(b,s);
        for(const p of pages){await A.page(b,p);const m=await A.read(b);if(m.vw!==p.w||m.vh!==p.h)throw new Error('the page is '+m.vw+'x'+m.vh+', not '+p.n);if(!s.board||m.board)seen++;ctl+=m.n;
          const f=A.judge(s,p,m);for(const k in bad)if(f[k].length)bad[k].push(p.n+': '+few(f[k],2));await b.shot('g515-'+s.k.replace(/[^a-z0-9]+/gi,'-')+'-'+p.n);}}
      catch(e){why=String(e&&e.message||e).split('\n')[0].slice(0,200);}
      const Q=s.k+': ';
      L.say(!why&&seen===pages.length&&ctl>0,Q+T+'a DENOMINATOR it is there on '+seen+' of the '+pages.length+' pages, with '+ctl+' controls a finger meets',why||undefined);
      if(why){b.errs.length=0;try{await b.close();}catch(e){}b=await start('w'+id);continue;}
      L.say(!bad.cut.length,Q+T+'b nothing on it is cut, covered or off the page'+(s.board?', and none of it has to be scrolled to':'')+(bad.cut.length?' - '+few(bad.cut,3):''),bad.cut);
      L.say(!bad.under.length,Q+T+'c no word is drawn under 12 points'+(bad.under.length?' - '+few(bad.under,3):''),bad.under);
      L.say(!bad.small.length,Q+T+'d every control takes a tap over 44 by 44'+(bad.small.length?' - '+few(bad.small,3):''),bad.small);
      if(s.board)L.say(!bad.board.length,Q+T+'e the board is as big as the page allows'+(bad.board.length?' - '+few(bad.board,4):''),bad.board);
      L.say(b.errs.length===0,Q+T+'m zero app errors',b.errs.slice(0,3));b.errs.length=0;}
    await b.close();};
  await Promise.all([one(1),one(2)]);
}

// ── B: Back, from every sheet and screen
async function back(){for(const set of BK.SETS){const ks=set.steps.filter(x=>!ONLY||ONLY.test(x.k));if(!ks.length)continue;const b=await BK.start(set,'g515-back');
  for(const x of ks){const Q='Back from '+x.k+': ';let r=null,why='';try{r=await BK.walk(b,x);}catch(e){why=String(e&&e.message||e).split('\n')[0].slice(0,200);}
    L.say(!!r&&r.up===x.k,Q+T+'f DENOMINATOR it is in front ('+(r?r.up:'not reached')+')',why||undefined);if(!r)continue;
    L.say(r.chain[0]===x.under,Q+T+'g one Back closes it: '+r.chain[0]+' is in front',{want:x.under,chain:r.chain});
    L.say(r.chain[r.chain.length-1]==='out of the app'&&r.chain[r.chain.length-2]==='Home'&&r.chain.length===x.n,Q+T+'h then one screen a press, Home, and out of the app ('+r.chain.join(', ')+')',{want:x.n,chain:r.chain});
    L.say(b.errs.length===0,Q+T+'m zero app errors',b.errs.slice(0,3));b.errs.length=0;}
  await b.close();}}

// ── O: the address that names a screen
async function address(){
  const b=await L.launch({geo:'w360h672',dev:false,name:'g515-open',store:{ct_pool:'2',ct_demodone:'1'}});const at=async(q)=>{await b.open('index.html'+q);await b.settle(700);return BK.front(b);};const search=()=>b.page.evaluate(()=>location.search);
  for(const [w,k] of [['play','New game'],['puzzles','Puzzles'],['review','Review'],['discover','Discover']]){if(ONLY&&!ONLY.test(k))continue;const Q='?open='+w+': ';
    const f=await at('?open='+w),s=await search();L.say(f===k,Q+T+'i it opens '+k+' ('+f+' is in front)');
    await b.page.reload({waitUntil:'domcontentloaded'});await b.page.waitForSelector('[data-ct="tile-ic-play"]',{timeout:20000}).catch(()=>{});await b.settle(600);const f2=await BK.front(b);
    await b.tile('Discover');await b.settle(500);const f3=await BK.front(b);await b.page.goBack({waitUntil:'commit',timeout:4000}).catch(()=>{});await b.settle(500);const f4=await BK.front(b);
    L.say(s===''&&f2==='Home'&&f3==='Discover'&&f4==='Home',Q+T+'l the word is out of the address ("'+s+'"), a reload is Home ('+f2+'), and from there Discover and one Back is Home ('+f3+', '+f4+')');}
  for(const q of ['?open=settings','?open=','']){const f=await at(q),s=await search();L.say(f==='Home'&&!/open/.test(s),(q||'no word')+': '+T+'j Home opens ('+f+' is in front, the address ends "'+s+'")');}
  for(const q of ['?review=nobodys-job&open=play','?open=play&review=nobodys-job']){const f=await at(q),s=await search();L.say(f!=='New game'&&f!=='none'&&!/open=/.test(s),q+': '+T+'k the review in the address goes before the word (New game did not open: '+f+')',{address:s});}
  {const q='?g=ABCDE&open=puzzles';const f=await at(q),s=await search();L.say(f!=='Puzzles'&&f!=='Home'&&!/open=/.test(s),q+': '+T+'k the invite in the address goes before the word ('+f+' is in front)',{address:s});}
  L.say(b.errs.length===0,'the address: '+T+'m zero app errors',b.errs.slice(0,3));await b.close();}

L.run(async()=>{if(BLOCKS.includes('O'))await address();if(BLOCKS.includes('B'))await back();if(BLOCKS.includes('W'))await walk();},'515-every-screen-fits-common-android-phones-and-back-works');
