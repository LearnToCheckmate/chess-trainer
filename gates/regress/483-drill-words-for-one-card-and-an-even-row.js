'use strict';
// gates/regress/483-drill-words-for-one-card-and-an-even-row.js - THE DRILL'S WORDS FIT ONE CARD, AND A SOLVED CARD KEEPS AN EVEN ROW OF BUTTONS. TC-DR8a..j.
//
// WHY [batch 18 #557 B8; jobs/drill-words-for-one-card-and-an-even-button-row-2026-12-23, his answer B on question 267, 23 Dec 2026; the app audit's findings A4-08 and A4-09]:
// a run of one Brilliant card began at a button reading "Practice these 1" and ended "That's all 1 brilliant moves: you found 0 of 1." behind a party popper, in the green box of
// a win. And on a solved card the row went from four even buttons to Analyze, Reset, a hole 100 points wide, Flip. What he agreed to: "(1) The one card forms: 'Practice this
// one', 'That was the only card: you found it' or 'not this time'; the party popper only when at least one card was found. (2) After a solve the row keeps four filled places:
// Analyze, Show (faded), Reset, Flip, with the play button in its place on cards that end in mate."
// THE ENGINE BRANCH: every launch passes ct_pool '3'. One line depends on the engine: TC-DR8h waits for the mate line of a card that claims a mate (gate 195 grades that line).
// WHAT IT READS. Block 'words': the shipped drillEndTxt, lifted out of chess.jsx by its name (no browser). The other blocks: the bundle under test (CT_APP), taps on real buttons.
// The row is every button PAINTED in it, by its accessible name and its box; the end card is found by its words and its two buttons, never by a hook this change added.
//  TC-DR8a NODE the last words for 1 to 6 cards, none to all of them found, both drills, the tall card and the short one: one card has its own words and no plural; the popper is
//           there exactly when at least one was found; the words that were right stay as they were.
//  TC-DR8b the Brilliant library's button for one card reads "Practice this one", for a kind that holds one and for his own only card; for more it counts them.
//  TC-DR8c a run of one card, missed: "That was the only card: not this time." (a short phone's card: "Only card: not this time"), no popper, not the green of a win.
//  TC-DR8d found: "That was the only card: you found it." with the popper, in the green; on a mistake the coming back after it (DR7).
//  TC-DR8e the end card with those words is whole, over no part of the board, its two buttons 44 tall and under their own centres.
//  TC-DR8f a solved card's row, no mate and no line: Analyze, Show move (switched off), Reset, Flip - as many filled places as before the solve, in the same places, the gaps even.
//  TC-DR8g with the bubble closed the second place is the eye, live, named 'Show the explanation', and a tap opens the words again; the row does not change.
//  TC-DR8h a card that ends in mate: Play ('Show the mate in N') is in that second place, and the place is filled by the faded Show until the line is ready.
//  TC-DR8i a Brilliant with a stored line keeps its six even places.
//  TC-DR8j the board and the row do not move from the unsolved card to the end card; zero app errors.
// SIZES: kunal761 (his phone), se (320x568, the short end card), w812h375 (a phone sideways, insets 0,21,47,47), w1280h800 (a laptop: Previous and Next card were in the row too, six in all, until batch 18 LY39 gave them the row under it as on a phone).
// KNOW ITS LIMIT: headless DejaVu, not his fonts (wider than his phone's, so a line that fits here fits there).
// CT_G483_BLOCKS=<words,one,mate,lib> and CT_G483_GEOS=<a,b> narrow the run (a scoped run is never the whole gate).
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=68 red=13 scope=trial:86556c020827 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/drill-words-for-one-card-and-an-even-button-row-2026-12-23.json, break one-card-reads-as-many: a run of one card ends 'That's all 1 of your mistakes: you fixed 0 of 1.' again, as the audit read it - red: TC-DR8a, TC-DR8c, TC-DR8d; the real code (bundle 473a96875440) 68 of 68 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=68 red=7 scope=trial:f95d548ae5f3 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/drill-words-for-one-card-and-an-even-button-row-2026-12-23.json, break the-popper-comes-every-time: a run in which nothing was found ends behind a party popper in the green of a win - red: TC-DR8a, TC-DR8c; the real code (bundle 473a96875440) 68 of 68 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-23 total=68 red=12 scope=trial:8de843fa9ffb how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/drill-words-for-one-card-and-an-even-button-row-2026-12-23.json, break the-hole-is-back: on a solved card with no mate line the place beside Analyze is empty while the bubble is up: a hole a button wide in the row - red: TC-DR8f, TC-DR8g; the real code (bundle 473a96875440) 68 of 68 in the same run
const L=require('../lib');const Z=require('../drive/puzzles');const fs=require('fs'),path=require('path');
const BLOCKS=(process.env.CT_G483_BLOCKS||'words,one,mate,lib').split(',');const gl=(d)=>(process.env.CT_G483_GEOS||d).split(',');
const ONE=gl('kunal761,se,w812h375,w1280h800'),MATE=gl('kunal761,w812h375'),LIB=gl('kunal761,se');
const INS='0,21,47,47';const opt=(geo,name,store)=>L.geoOpts({geo,dev:false,name,...(/^w812/.test(geo)?{realInsets:INS}:{}),store:{ct_acctask_swept:'1',ct_ccuser:'',ct_liuser:'',ct_pool:'3',ct_bril_reset_v1:'1',...store}});
const MISTAKE={fen:'6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1',uci:'d1d5',label:'Mistake',played:'Kf1',ts:3,last:null,wc:{g:'Mistake',drop:15,v:1},why:'the rook takes the queen, which nothing guards',hint:'Look at what stands undefended.'};
const HIS={fen:'r2qr3/1ppb1p1R/p1nbpk2/8/3P4/2PB1N2/PPQ2PPP/R5K1 w - - 0 1',uci:'f3g5',label:'Brilliant',ts:1791000000000,last:null,why:'You gave up the knight on g5. If Kxg5, Qd2+ and it is mate in 4.'};   // gate 195's card

// ── reads, in the page ──
const ROW=()=>{const r=document.querySelector('[data-ct="drill-row"]');if(!r)return null;const q0=r.getBoundingClientRect();const v=(x)=>Math.round(x*10)/10;
  const bt=[...r.querySelectorAll('button')].filter(x=>{const q=x.getBoundingClientRect();return q.width>1&&q.height>1&&getComputedStyle(x).visibility!=='hidden';}).map(x=>{const q=x.getBoundingClientRect(),h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
    return {n:x.getAttribute('aria-label')||(x.textContent||'').trim(),l:v(q.left),r:v(q.right),t:v(q.top),w:v(q.width),h:v(q.height),off:x.disabled===true,fade:+getComputedStyle(x).opacity,hit:!!h&&x.contains(h)};}).sort((p,q)=>p.l-q.l);
  return {l:v(q0.left),r:v(q0.right),t:v(q0.top),h:v(q0.height),bt,gaps:bt.slice(1).map((x,i)=>v(x.l-bt[i].r))};};
const even=(r)=>!!r&&r.bt.length>=4&&Math.max(...r.gaps)-Math.min(...r.gaps)<=1&&Math.max(...r.gaps)<=8&&Math.abs(r.bt[0].l-r.l)<=1&&Math.abs(r.bt[r.bt.length-1].r-r.r)<=1&&r.bt.every(x=>Math.abs(x.w-r.bt[0].w)<=1&&x.h>=43.5&&Math.abs(x.t-r.bt[0].t)<=0.5);
const names=(r)=>r?r.bt.map(x=>x.n+(x.off?' (off)':'')).join(' | '):'no row';
const samePlaces=(p,q)=>!!p&&!!q&&p.bt.length===q.bt.length&&p.bt.every((x,i)=>Math.abs(x.l-q.bt[i].l)<=0.6&&Math.abs(x.r-q.bt[i].r)<=0.6&&Math.abs(x.t-q.bt[i].t)<=0.6);
const END=()=>{const own=(b)=>{const o=[];const w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))if(/\S/.test(n.data)&&!n.parentElement.closest('button'))o.push(n);return o;};
  const box=[...document.querySelectorAll('div')].filter(e=>/Go again/.test(e.textContent||'')&&/Review/.test(e.textContent||'')&&e.getBoundingClientRect().height>1&&own(e).length>0&&/(only card|That's all \d|All \d+ done)/i.test(own(e).map(n=>n.data).join(' '))).sort((p,q)=>p.textContent.length-q.textContent.length)[0];if(!box)return null;
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((p,q)=>q.width-p.width)[0],r=box.getBoundingClientRect(),c=getComputedStyle(box);const cut=[];let lines=0;
  for(const n of own(box)){const q=document.createRange();q.selectNodeContents(n);for(const k of q.getClientRects()){if(k.width<1)continue;lines++;if(k.left<r.left||k.right>r.right||k.top<r.top||k.bottom>r.bottom||k.right>innerWidth||k.bottom>innerHeight)cut.push(n.data.trim().slice(0,40)+' '+Math.round(k.left)+'..'+Math.round(k.right));}}
  const ox=Math.min(r.right,g.right)-Math.max(r.left,g.left),oy=Math.min(r.bottom,g.bottom)-Math.max(r.top,g.top);
  return {w:own(box).map(n=>n.data).join(' ').replace(/\s+/g,' ').trim(),green:/123, 216, 143/.test(c.borderLeftColor+' '+c.backgroundImage),lines,cut,over:ox>0.5&&oy>0.5?Math.round(Math.min(ox,oy)*10)/10:0,
    btns:[...box.querySelectorAll('button')].map(k=>{const q=k.getBoundingClientRect(),h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return {n:(k.innerText||'').trim(),h:q.height,hit:!!h&&k.contains(h)};})};};
const TALL="That was the only card: ",SHORT='Only card: ';
const saysOne=(e,did,back)=>!!e&&(e.w===(did==='you found it'?'🎉 ':'')+TALL+did+'.'+(back?' It comes back once, in 3 to 7 days.':'')||e.w===(did==='you found it'?'🎉 ':'')+SHORT+did);
const whole=(e)=>!!e&&e.lines>0&&e.cut.length===0&&e.over===0&&e.btns.length===2&&e.btns.every(k=>k.h>=43.5&&k.hit);

L.run(async()=>{
  // ════════ the words ════════
  if(BLOCKS.includes('words')){
    const src=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8').split('\n');const i=src.findIndex(l=>l.startsWith('function drillEndTxt('));let f=null,err='';
    if(i>=0){try{let j=i;while(j<src.length&&!/^function capMistakes\(/.test(src[j]))j++;f=Function("const AGAIN_MIN=3,AGAIN_MAX=7;"+src.slice(i,j).join('\n')+';return drillEndTxt;')();}catch(x){err=String(x).slice(0,140);}}
    const P='🎉 ',bad=[];let n=0;const T=(d,tight,w)=>{n++;let g=null;try{g=f(d,tight);}catch(x){g=String(x);}if(g!==w)bad.push([JSON.stringify(d)+(tight?' short':''),g,w]);};
    if(f)for(const kind of ['mistake','brilliant'])for(const famous of kind==='brilliant'?[false,true]:[false]){const of=kind==='mistake'?' of your mistakes':famous?' brilliant moves':' of your brilliant moves',v=kind==='mistake'?'fixed ':'found ';
      for(let c=1;c<=6;c++)for(let k=0;k<=c;k++){const d={n:c,fixed:k,back:0,kind,famous},p=k>0?P:'';
        T(d,false,c===1?(p+'That was the only card: '+(k?'you found it':'not this time')+'.'):(p+"That's all "+c+of+': you '+v+k+' of '+c+'.'));
        T(d,true,c===1?(p+'Only card: '+(k?'you found it':'not this time')):(p+'All '+c+' done: you '+v+k));}}
    if(f){T({n:1,fixed:1,back:1,kind:'mistake'},false,P+'That was the only card: you found it. It comes back once, in 3 to 7 days.');T({n:3,fixed:2,back:2,kind:'mistake'},false,P+"That's all 3 of your mistakes: you fixed 2 of 3. They come back once, in 3 to 7 days.");
      T({n:3,fixed:3,back:1,kind:'mistake'},false,P+"That's all 3 of your mistakes: you fixed 3 of 3. 1 of them comes back once, in 3 to 7 days.");T({n:3,fixed:3,back:2,kind:'mistake'},false,P+"That's all 3 of your mistakes: you fixed 3 of 3. 2 of them come back once, in 3 to 7 days.");
      T({n:3,fixed:2,back:2,kind:'mistake'},true,P+'All 3 done: you fixed 2');}
    L.say(!!f&&!err&&n===167&&bad.length===0,'TC-DR8a NODE the last words of a run, '+n+' of them (1 to 6 cards, none to all found, both drills, the tall card and the short one): one card has its own words, the popper comes only with a card found, and the rest read as they did'+(f?'':' (the app has no such words)'),{err,bad:bad.slice(0,4)});
  }
  const go=async(b)=>{await b.tapText(/Go again/,{wait:700});};
  // ════════ one saved mistake: missed, then found ════════
  if(BLOCKS.includes('one'))for(const geo of ONE){const g=geo+': ';let e='';const b=await L.launch(opt(geo,'b483-one-'+geo,{ct_mymistakes:[MISTAKE]}));await b.open();const bds=[];const bd=async()=>{const x=await b.board();if(x)bds.push([x.y,x.w].map(v=>Math.round(v*10)/10).join(','));};
    try{await b.tile('Review');await b.settle(700);await b.tapText(/^Practice mistakes/,{wait:1200}); /* RE-KEYED batch 18 DR12 (his answer to question 309, 24 Dec 2026): the box says 'Practice mistakes' */await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:10000});await b.settle(700);
      const r0=await b.page.evaluate(ROW);await bd();
      await b.tapCt('drill-next',700);const m=await b.page.evaluate(END);await bd();if(geo==='kunal761')await b.shot('dr8-one-card-missed-'+geo);
      L.say(saysOne(m,'not this time')&&!m.green,g+'TC-DR8c one saved mistake, not played: "'+(m&&m.w)+'", no popper, not the green of a win',m);
      L.say(whole(m),g+'TC-DR8e and that card is whole ('+(m&&m.lines)+' line(s), none cut), over no part of the board, its two buttons 44 tall and under their own centres',m);
      await go(b);await b.move('d1','d5',900);await b.settle(900);const s=await Z.said(b);const r1=await b.page.evaluate(ROW);await bd();if(geo==='kunal761'||geo==='w812h375')await b.shot('dr8-solved-row-'+geo);
      const N=r0?r0.bt.length:0;const nm=['Analyze this position on the review board','Show move','Reset','Flip'];
      L.say(!!s&&/^🎉/u.test(s.t)&&even(r0)&&N===4,g+'TC-DR8f DENOMINATOR the card is solved ("'+(s&&s.t.slice(0,50))+'") and before the solve its row had '+N+' even places: '+names(r0),r0);
      L.say(even(r1)&&samePlaces(r0,r1),g+'TC-DR8f solved, the row keeps '+N+' filled places where they were, the gaps '+(r1&&r1.gaps.join(', '))+': '+names(r1),r1);
      L.say(!!r1&&nm.every((x,i)=>r1.bt[i]&&r1.bt[i].n===x)&&r1.bt[1].off&&r1.bt[1].fade<=0.5&&[0,2,3].every(i=>!r1.bt[i].off&&r1.bt[i].hit),g+'TC-DR8f they are Analyze, Show (switched off and faded), Reset and Flip',r1&&r1.bt);
      await Z.sayClose(b);await b.settle(400);const r2=await b.page.evaluate(ROW);const eye=r2&&r2.bt.find(x=>x.n==='Show the explanation');let s2=null;if(eye){await b.page.mouse.click((eye.l+eye.r)/2,eye.t+eye.h/2);await b.settle(500);s2=await Z.said(b);}
      L.say(!!eye&&!eye.off&&eye.hit&&samePlaces(r1,r2)&&r2.bt.indexOf(eye)===1&&!!s2&&!!s&&s2.t===s.t,g+'TC-DR8g with the bubble closed the second place is the eye, live, and a tap opens the same words again; the row stays as it was: '+names(r2),{r2,s2:s2&&s2.t});
      await b.tapCt('drill-next',700);const f=await b.page.evaluate(END);await bd();if(geo==='kunal761'||geo==='se')await b.shot('dr8-one-card-found-'+geo);
      L.say(saysOne(f,'you found it',true)&&f.green,g+'TC-DR8d the one card found: "'+(f&&f.w)+'", with the popper, in the green',f);
      L.say(whole(f),g+'TC-DR8e and that card is whole ('+(f&&f.lines)+' line(s), none cut), over no part of the board, its two buttons 44 tall and under their own centres',f);
    }catch(x){e=String(x&&x.message||x).split('\n')[0].slice(0,200);}
    L.say(!e,g+'TC-DR8 the walk over one saved mistake reached its end'+(e?' ('+e+')':''),e);
    L.say(bds.length>=4&&new Set(bds).size===1,g+'TC-DR8j the board is where it was on the unsolved card, the solved one and both end cards',[...new Set(bds)]);
    L.say(b.errs.length===0,g+'TC-DR8j zero app errors (one saved mistake)',b.errs.slice(0,3));await b.close();
  }
  const openLib=async(b)=>{await b.tile('Review');await b.settle(700);await b.page.locator('[data-ct="bril-tile"]').click({timeout:5000});await b.settle(800);};
  const goBtn=(b)=>b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].filter(e=>/^Practice (this|these|all)\b/.test((e.innerText||'').trim())&&e.getBoundingClientRect().width>1);return x.length?(x[x.length-1].innerText||'').trim():null;});
  // ════════ his own only Brilliant, which ends in mate ════════
  if(BLOCKS.includes('mate'))for(const geo of MATE){const g=geo+': ';let e='';const b=await L.launch(opt(geo,'b483-mate-'+geo,{ct_mybrilliancies:[HIS]}));await b.open();
    try{await openLib(b);const w=await goBtn(b);L.say(w==='Practice this one',g+'TC-DR8b his own only Brilliant: the library\'s button reads "'+w+'"',{w});
      await b.tapText(/^Practice (this|all)/,{wait:1500});await b.settle(700);const r0=await b.page.evaluate(ROW);await b.move('f3','g5',900);await b.settle(300);
      let r1=null,holes=[],t0=Date.now();for(;;){r1=await b.page.evaluate(ROW);if(r1&&!even(r1))holes.push(names(r1)+' gaps '+r1.gaps.join(','));if(r1&&r1.bt.some(x=>/^Show the mate in \d+$/.test(x.n)))break;if(Date.now()-t0>30000)break;await b.page.waitForTimeout(400);}
      if(geo==='kunal761')await b.shot('dr8-mate-row-'+geo);
      L.say(!!r1&&even(r1)&&samePlaces(r0,r1)&&/^Analyze/.test(r1.bt[0].n)&&/^Show the mate in 4$/.test(r1.bt[1].n)&&!r1.bt[1].off&&r1.bt[2].n==='Reset'&&r1.bt[3].n==='Flip',g+'TC-DR8h a card that ends in mate: Play is in the second place of an even row: '+names(r1),r1);
      L.say(!!r1&&holes.length===0,g+'TC-DR8h and no place was empty while its line was being worked out ('+Math.round((Date.now()-t0)/100)/10+' s)',holes.slice(0,2));
    }catch(x){e=String(x&&x.message||x).split('\n')[0].slice(0,200);}
    L.say(!e,g+'TC-DR8 the walk over the mate card reached its end'+(e?' ('+e+')':''),e);L.say(b.errs.length===0,g+'TC-DR8j zero app errors (the mate card)',b.errs.slice(0,3));await b.close();
  }
  // ════════ the audit's own steps: a famous kind that holds one card ════════
  if(BLOCKS.includes('lib'))for(const geo of LIB){const g=geo+': ';let e='';const E=require('../engine-extract');const sm=(E.BRIL_CLASSIC_CARDS||[]).find(c=>c.classic==='philidor-legacy:1Qg8');
    const b=await L.launch(opt(geo,'b483-lib-'+geo,{ct_mybrilliancies:[]}));await b.open();
    try{await openLib(b);const chip=async(re)=>{const c=b.page.locator('button',{hasText:re}).first();await c.scrollIntoViewIfNeeded({timeout:4000});await c.click({timeout:4000});await b.settle(350);};
      await chip(/^King hunt \d+$/);const many=await goBtn(b);await chip(/^King hunt \d+$/);await chip(/^Smothered mate 1$/);const w=await goBtn(b);
      L.say(w==='Practice this one'&&/^Practice these ([2-9]|\d\d)$/.test(many||''),g+'TC-DR8b a famous kind with one card: the button reads "'+w+'"; King hunt, with more, reads "'+many+'"',{w,many});
      await b.tapText(/^Practice (this|these)/,{wait:1500});await b.settle(700);await b.tapCt('drill-next',800);const m=await b.page.evaluate(END);if(geo==='kunal761')await b.shot('dr8-one-brilliant-missed-'+geo);
      L.say(saysOne(m,'not this time')&&!m.green&&whole(m),g+'TC-DR8c the one Brilliant, not played: "'+(m&&m.w)+'", no popper, not the green of a win, the card whole',m);
      await go(b);await b.move(sm.uci.slice(0,2),sm.uci.slice(2,4),1500);await b.settle(1500);const r=await b.page.evaluate(ROW);
      L.say(even(r)&&r.bt.length===6,g+'TC-DR8i a Brilliant with a stored line keeps six even places, the gaps '+(r&&r.gaps.join(', '))+': '+names(r),r);
      await b.tapCt('drill-next',900);const f=await b.page.evaluate(END);
      L.say(saysOne(f,'you found it')&&f.green&&whole(f),g+'TC-DR8d the one Brilliant found: "'+(f&&f.w)+'", with the popper, in the green, the card whole',f);
    }catch(x){e=String(x&&x.message||x).split('\n')[0].slice(0,200);}
    L.say(!e,g+'TC-DR8 the walk over the one famous card reached its end'+(e?' ('+e+')':''),e);L.say(b.errs.length===0,g+'TC-DR8j zero app errors (the famous card)',b.errs.slice(0,3));await b.close();
  }
},'483-drill-words-for-one-card-and-an-even-row');
