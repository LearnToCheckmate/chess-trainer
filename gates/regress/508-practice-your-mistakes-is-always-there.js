'use strict';
// gates/regress/508-practice-your-mistakes-is-always-there.js - REVIEW'S PRACTICE YOUR MISTAKES CARD IS THERE BEFORE THE FIRST MISTAKE IS SAVED AND AFTER THE LAST ONE IS FIXED.
// TC-DR10a..h.
//
// WHY [batch 18 #557 B8, DR10; jobs/practice-your-mistakes-shows-before-the-first-mistake-2026-12-23; the app audit's A4-10; US-R318]: Review had no Practice your mistakes row until
// a review saved a card, and it vanished again after the last one was fixed, so a new player never learned the drill exists and the list under it moved each time. The card
// stays now, faded while the drill has nothing to deal, with a short line where the count stands ("None yet", "All fixed", and "None due today" for cards that wait for their
// day), and a tap says the whole line: "Review a game and the moves you missed land here." or "All fixed. Review another game to add more."
// SIZES: his phone (kunal761, R19), 320x568 (se), his phone held sideways with its real insets (812x375, 0,21,47,47), 568x320, an iPad upright (820x1180) and 1280x800.
// THE ENGINE BRANCH, STATED: ct_pool '3'; the review pool is never asked for anything here.
// WHAT IT READS: the card by its name, its line and the thing said after a tap by their words, on a store of ten games (gate 182's shape) or none. On the tree before there is no
// card at zero, so its lines are red there for want of the card itself.
//  TC-DR10a A FRESH PHONE, no games and no cards: the card stands beside the Brilliant card with "None yet" under its name, 44 or more tall, paler than with cards.
//  TC-DR10b a tap on it says "Review a game and the moves you missed land here.", whole, on the screen and 12 points or more, and opens nothing.
//  TC-DR10c THE ROW KEEPS ITS PLACE with ten games listed: at zero, at three cards due and at cards that wait, the card, the Add games row under it and the first game card
//           stand at the same places, to a point.
//  TC-DR10d with three cards the card reads "3 due today" and a tap opens the drill, as before.
//  TC-DR10e AFTER THE LAST FIX (his phone): the one card left is answered right on its return; back on Review the card says "All fixed", in the same place, also after the app is
//           opened again, and a tap says "All fixed. Review another game to add more."
//  TC-DR10f cards that all wait for their day: "None due today", and a tap says when the next one comes back.
//  TC-DR10g the words of all states, by the shipped function in node.
//  TC-DR10h zero app errors.
// RE-KEYED batch 18 DR12 (his answer to question 309, 24 Dec 2026): the card is the first of three boxes, named "Practice mistakes", and its line is one short count: "3 due", "none due",
// "all fixed", "none yet". The records under this were taken with the older words ("3 due today", "None due today", "All fixed", "None yet").
// CT_G508_GEOS=<a,b> narrows the run (a scoped run is never the whole gate).
// KNOW ITS LIMIT: hand-made cards; how long the drill keeps a card waiting is gate 464's.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=72 red=20 scope=trial:528ca0410fab how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/practice-your-mistakes-shows-before-the-first-mistake-2026-12-23.json, break no-card-at-zero: the card is drawn only while cards are saved, as before: a fresh phone and the day after the last fix have none, and the row's other card takes its place - red: TC-DR10a, TC-DR10c, TC-DR10e; the real code (bundle 06007e41a0b9) 79 of 79 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=79 red=13 scope=trial:8abeb9a75d12 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/practice-your-mistakes-shows-before-the-first-mistake-2026-12-23.json, break an-empty-tap-says-nothing: a tap on the faded card goes to the drill's own start instead of saying the line - red: TC-DR10b, TC-DR10f, TC-DR10e; the real code (bundle 06007e41a0b9) 79 of 79 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=79 red=3 scope=trial:51aa5a70153f how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/practice-your-mistakes-shows-before-the-first-mistake-2026-12-23.json, break the-last-fix-is-forgotten: after the last card is fixed the card reads 'None yet', as on a fresh phone - red: TC-DR10e; the real code (bundle 06007e41a0b9) 79 of 79 in the same run
const L=require('../lib');const R=require('../drive/review');
const vm=require('vm');const fs=require('fs'),path=require('path');
const SIZES={kunal761:{geo:'kunal761'},se:{geo:'se'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47'},w568h320:{geo:'w568h320'},w820h1180:{geo:'w820h1180'},w1280h800:{geo:'w1280h800'}};
const GEOS=(process.env.CT_G508_GEOS||Object.keys(SIZES).join(',')).split(',').filter(x=>SIZES[x]);
const LINE0='Review a game and the moves you missed land here.',LINE1='All fixed. Review another game to add more.';
const DAY=86400000;const today=(()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);})();
const FENS=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1','4k3/8/8/8/8/8/3Q4/4K3 w - - 0 1'],UCIS=['b2b7','c2c7','d2d7'];
const card=(i,x)=>Object.assign({fen:FENS[i],uci:UCIS[i],label:'Blunder',played:'Kd1',ts:1791000000000-i*1000,last:null,why:'w',hint:'h',wc:{g:'Blunder',drop:25},type:'quiet',typeV:2},x||{});
const GAMES=(()=>{const g=[];for(let i=0;i<10;i++)g.push({src:'cc',acct:'jsmiller1112',pgn:R.PGN_OPERA,white:'Jsmiller1112',black:'Opponent'+i,wr:(i%3?'win':'checkmated'),tc:'blitz',date:Date.now()-(i+1)*DAY});return g;})();
const WITH={ct_acctask_swept:'1',ct_accts:['cc:jsmiller1112'],ct_acctgames:{'cc:jsmiller1112':GAMES},ct_pool:'3',ct_bril_reset_v1:'1'};
const READ=()=>{const q0=q=>({l:q.left,t:q.top,r:q.right,b:q.bottom,w:q.width,h:q.height,cx:q.left+q.width/2,cy:q.top+q.height/2});
  const sr=(n)=>{for(let e=n.parentElement;e;e=e.parentElement){const c=getComputedStyle(e);if(/inset\(50%\)/.test(c.clipPath||'')||c.display==='none'||c.visibility==='hidden')return true;}return false;};
  const painted=(root)=>{const out=[];const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=(n.nodeValue||'').replace(/\s+/g,' ').trim();if(!t||sr(n))continue;const g=document.createRange();g.selectNodeContents(n);const q=g.getBoundingClientRect();if(q.width<1||q.height<1)continue;
    const c=getComputedStyle(n.parentElement);const m=/rgba?\(([^)]+)\)/.exec(c.color);const a=m?m[1].split(',').map(Number):[];out.push({t,r:q0(q),fs:parseFloat(c.fontSize),ink:a.length>3?a[3]:1});}return out;};
  const btn=[...document.querySelectorAll('button')].filter(e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1;}).map(e=>({e,p:painted(e)}));
  const find=re=>btn.find(x=>x.p.some(y=>re.test(y.t)));const pack=x=>x?Object.assign(q0(x.e.getBoundingClientRect()),{p:x.p}):null;
  const mk=pack(find(/^Practice mistakes$/)),br=pack(find(/^Brilliant moves$/));const under=(re)=>{const e=[...document.querySelectorAll('div,span')].find(x=>x.children.length===0&&re.test((x.textContent||'').trim())&&x.getBoundingClientRect().width>1);return e?e.getBoundingClientRect().top:null;};
  const g=document.querySelector('[data-ct="game-row"]');const line=mk?(mk.p.find(y=>y.t!=='Practice mistakes'&&/[A-Za-z]/.test(y.t))||null):null,name=mk?mk.p.find(y=>y.t==='Practice mistakes'):null;
  return {mk,br,line,name,add:under(/^Add games$/),game:g?g.getBoundingClientRect().top:null,drill:!!document.querySelector('[data-ct="pz-top"]'),vw:innerWidth,vh:innerHeight};};
const SAID=(w)=>{const e=[...document.querySelectorAll('div')].filter(x=>x.children.length===0&&(x.textContent||'').trim()===w&&x.getBoundingClientRect().width>1);if(!e.length)return null;const q=e[0].getBoundingClientRect(),c=getComputedStyle(e[0]);let fixed=false;for(let x=e[0];x;x=x.parentElement)if(getComputedStyle(x).position==='fixed')fixed=true;
  return {l:q.left,t:q.top,r:q.right,b:q.bottom,fs:parseFloat(c.fontSize),cut:e[0].scrollWidth>e[0].clientWidth+1||e[0].scrollHeight>e[0].clientHeight+1,fixed};};
const r1=v=>v==null?null:Math.round(v*10)/10;
const launch=async(g,store,name)=>{const b=await L.launch(L.geoOpts(Object.assign({},SIZES[g],{dev:false,name:'g508-'+name+'-'+g,store})));await b.open();await b.tile('Review');await b.settle(1000);return b;};
const look=(b)=>b.page.evaluate(READ);
const tapCard=async(b,m)=>{await b.page.mouse.click(m.mk.cx,m.mk.cy);await b.settle(450);};
const place=(m)=>m&&m.mk?[m.mk.l,m.mk.t,m.mk.w,m.mk.h,m.add,m.game].map(r1):null;
const same=(a,c)=>!!a&&!!c&&a.every((v,i)=>(v==null&&c[i]==null)||Math.abs(v-c[i])<=1);
const says=async(b,g,id,want,m)=>{const s=await b.page.evaluate(SAID,want);const after=await look(b);
  L.say(!!s&&s.fixed&&!s.cut&&s.fs>=12&&s.l>=-0.5&&s.r<=m.vw+0.5&&s.t>=-0.5&&s.b<=m.vh+0.5&&!after.drill&&!!after.mk,'TC-DR10'+id+' '+g+' a tap on it says "'+want+'", whole and on the screen, and opens nothing',{s,drill:after.drill});return s;};
L.run(async()=>{
  // the shipped words, in node
  {const src=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8');const i=src.indexOf('function mistakesIdle('),j=src.indexOf('function capMistakes(',i);let f=null;try{f=vm.runInNewContext('const AGAIN_MAX=7;'+src.slice(i,j)+';mistakesIdle');}catch(e){}
   const w=(due)=>({again:{at:1,day:1,due}});const ok=f&&f([],0,0,false,100)[0]==='none yet'&&f([],0,0,false,100)[1]===LINE0&&f([],0,0,true,100)[0]==='all fixed'&&f([],0,0,true,100)[1]===LINE1&&f([{}],1,1,false,100)===null&&f([{}],1,0,false,100)[1]===null
     &&f([w(103),w(101)],0,0,false,100)[1]==='Nothing is due today. The next one comes back tomorrow.'&&f([w(107),w(103)],0,0,true,100)[1]==='Nothing is due today. The next one comes back in 3 days.';
   L.say(!!ok,'TC-DR10g NODE the words of every state: none yet, all fixed, none due today with the day the next one comes back, and nothing to say while the drill has cards'+(f?'':' (the app has no such rule)'),f?[f([],0,0,false,100),f([],0,0,true,100),f([w(107),w(103)],0,0,true,100)]:null);}
  for(const g of GEOS){let b;
    try{b=await launch(g,{ct_pool:'3'},'fresh');const m=await look(b);await b.shot('557-dr10-fresh-'+g);
      L.say(!!m.mk&&!!m.br&&!!m.line&&m.line.t==='none yet'&&m.mk.h>=43.5&&Math.abs(m.mk.t-m.br.t)<=1&&Math.abs(m.mk.h-m.br.h)<=1&&m.name.ink<=0.7&&m.line.fs>=12&&m.line.r.r<=m.mk.r-3&&m.name.r.r<=m.mk.r-3,'TC-DR10a '+g+' on a fresh phone the card stands beside the Brilliant card, faded, with "'+(m.line&&m.line.t)+'" under its name ('+(m.mk&&r1(m.mk.w)+'x'+r1(m.mk.h))+')',{mk:m.mk,br:m.br});
      if(m.mk){await tapCard(b,m);await says(b,g,'b',LINE0,m);if(g==='kunal761')await b.shot('557-dr10-fresh-said-'+g);}
      L.say(b.errs.length===0,'TC-DR10h '+g+' a fresh phone: zero app errors',b.errs.slice(0,3));}catch(e){L.say(false,'TC-DR10a '+g+' the fresh phone could not be read: '+String(e&&e.message||e).split('\n')[0].slice(0,140));}if(b)await b.close().catch(()=>{});b=null;
    // ten games: none, three due, three that wait
    const was={};
    for(const [k,cards] of [['none',[]],['three',[card(0),card(1),card(2)]],['wait',[card(0,{again:{at:1,day:today,due:today+3}}),card(1,{again:{at:1,day:today,due:today+5}})]]]){
      try{b=await launch(g,Object.assign({},WITH,{ct_mymistakes:cards}),k);const m=await look(b);was[k]=place(m);if(k!=='wait')await b.shot('557-dr10-'+k+'-'+g);
        if(k==='none')L.say(!!m.mk&&!!m.line&&m.line.t==='none yet'&&m.game!=null,'TC-DR10c '+g+' DENOMINATOR ten games are listed and the card stands over them with "'+(m.line&&m.line.t)+'"',{line:m.line,game:m.game});
        if(k==='three'){L.say(!!m.mk&&m.line.t==='3 due'&&m.name.ink>0.95,'TC-DR10d '+g+' with three cards it reads "'+(m.line&&m.line.t)+'"',{line:m.line});await tapCard(b,m);await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:10000}).catch(()=>{});const d=await look(b);L.say(d.drill,'TC-DR10d '+g+' and a tap opens the drill',{drill:d.drill});}
        if(k==='wait'){L.say(!!m.mk&&!!m.line&&m.line.t==='none due','TC-DR10f '+g+' with both cards waiting for their day it reads "'+(m.line&&m.line.t)+'"',{line:m.line});if(m.mk){await tapCard(b,m);await says(b,g,'f','Nothing is due today. The next one comes back in 3 days.',m);}}
        L.say(b.errs.length===0,'TC-DR10h '+g+' '+k+': zero app errors',b.errs.slice(0,3));}catch(e){L.say(false,'TC-DR10c '+g+' '+k+' could not be read: '+String(e&&e.message||e).split('\n')[0].slice(0,140));}if(b)await b.close().catch(()=>{});b=null;}
    L.say(same(was.none,was.three)&&same(was.wait,was.three),'TC-DR10c '+g+' the row keeps its place: the card, Add games under it and the first game card stand where they do with three cards, at none and while they wait (left, top, width, height, Add games, first game: '+['none','three','wait'].map(k=>k+' '+(was[k]?was[k].join(' '):'-')).join('; ')+')',was);}
  // after the last fix, by the player's own route
  if(GEOS.includes('kunal761')){let b;try{b=await launch('kunal761',Object.assign({},WITH,{ct_mymistakes:[card(0,{practisedAt:1,again:{at:1,day:today-5,due:today-1}})]}),'last');const m0=await look(b);
    L.say(!!m0.mk&&m0.line.t==='1 due','TC-DR10e DENOMINATOR one card is left, back for its last showing ("'+(m0.line&&m0.line.t)+'")',{line:m0.line});
    await tapCard(b,m0);await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:10000});await b.settle(900);await b.move('b2','b7',900);await b.settle(700);await b.tapCt('drill-next',700);await b.settle(400);
    await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/^\u2039 Review$/.test((x.innerText||'').trim())&&x.getBoundingClientRect().width>1);if(e)e.click();});await b.settle(1000);
    const m1=await look(b);const left=await b.page.evaluate(()=>JSON.parse(localStorage.getItem('ct_mymistakes')||'[]').length);await b.shot('557-dr10-all-fixed-kunal761');
    L.say(left===0&&!!m1.mk&&!!m1.line&&m1.line.t==='all fixed'&&same(place(m1),place(m0)),'TC-DR10e the last card is fixed (saved now: '+left+') and Review\'s card says "'+(m1.line&&m1.line.t)+'" in the same place ('+(place(m1)||[]).join(' ')+', it was '+(place(m0)||[]).join(' ')+')',{left,m1:m1.line});
    await b.open();await b.tile('Review');await b.settle(1000);const m2=await look(b);L.say(!!m2.line&&m2.line.t==='all fixed','TC-DR10e also after the app is opened again ("'+(m2.line&&m2.line.t)+'")',{line:m2.line});
    if(m2.mk){await tapCard(b,m2);await says(b,'kunal761','e',LINE1,m2);}
    L.say(b.errs.length===0,'TC-DR10h kunal761 after the last fix: zero app errors',b.errs.slice(0,3));}catch(e){L.say(false,'TC-DR10e the last card could not be driven: '+String(e&&e.message||e).split('\n')[0].slice(0,140));}if(b)await b.close().catch(()=>{});}
},'508-practice-your-mistakes-is-always-there');
