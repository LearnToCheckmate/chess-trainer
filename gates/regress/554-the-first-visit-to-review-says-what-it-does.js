'use strict';
// gates/regress/554-the-first-visit-to-review-says-what-it-does.js - TC-RV78 (US-R369)
// RV78 (batch 18 #557, seat B8), jobs/the-first-visit-to-review-says-what-it-does-2026-12-23, from the second app audit of 23 Dec 2026 (docs/app-audit-2-words, finding B4-06, checked by a second
// agent). His "Go" on that audit, Wed 23 Dec 2026.
// WHY. A new player who tapped Review saw "Famous brilliant moves", "Add games", two boxes, two arrows, a ? and a lightning bolt over an empty half of the screen: 395 points on his phone, against his
// rule of 60 for a page that does not scroll (US-INV-06). No sentence said what a review does or that a game played here can be reviewed, and PGN was explained nowhere.
// WHAT IT READS, in the bundle under test, found by the words, never by a hook of this build. A fresh phone opens Review by its tile on Home:
//  TC-RV78a the three lines stand under the boxes, in order, each whole and 15 points or more, nothing over them: his phone, 320x568, 430x932, his phone sideways, an iPad and a computer window.
//  TC-RV78b on his phone they end above the tab bar, the page does not scroll, and between the first line of the page and the tab bar no empty band is over 60 points. A band is measured on what is
//           painted: words, icons, boxes and buttons; the panel the lines stand on does not count, so a tall empty panel is a red line.
//  TC-RV78c the boxes say Username and Paste a game, and both have the room for their words: his phone and 320x568.
//  TC-RV78d the ? names both sites and says "PGN is your game's moves written as text."; every word of it can be read, and the lines are still there under it.
//  TC-RV78e they go with the first game: a short game pasted and reviewed, and back on the list the game is there and the lines are not; also after the app is opened again.
//  TC-RV78f (must not) a player with games never sees them, not for one frame, from the tap on Review on; nor does one whose only game was played here.
//  TC-RV78g zero app errors.
// KNOW ITS LIMIT: that the lines are the right three is the audit's reading. The band is certified on his phone (US-INV-06); other sizes are printed.
// CT_G554_BLOCKS=lines,help,first,never CT_G554_GEOS=kunal761,se run parts of it (never the graded run).
// THE ENGINE BRANCH [batch 18 QA49, B17]: every launch passes ct_pool '3', so the one short game of TC-RV78e is reviewed on the pooled Stockfish path; the line asks only that it is in the list afterwards. The others open no review. The single worker and the built-in engine (the launch option engineFail; gates 34, 86, 110 and 146) are not run.
// CONTROL-RECORD: 0b642105 2026-12-25 total=6 red=2 scope=env:CT_G554_BLOCKS=lines,CT_G554_GEOS=kunal761,trial:66ff1087063e how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/the-first-visit-to-review-says-what-it-does-2026-12-23.json, break the-first-visit-has-no-sentence: with no games the page is boxes and icons over an empty half again, and says nothing - red: TC-RV78a, TC-RV78b; each of them passes on the code as it stands (30 of 30 in the checks' own run, k1)
const L=require('../lib');const R=require('../drive/review');
const BLOCKS=(process.env.CT_G554_BLOCKS||'lines,help,first,never').split(',');const on=(k)=>BLOCKS.includes(k);
const SIZES={kunal761:{geo:'kunal761'},se:{geo:'se'},'430':{geo:'430'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47'},w820h1180:{geo:'w820h1180'},w1280h800:{geo:'w1280h800'}};
const SAY={kunal761:'his phone',se:'320x568','430':'430x932',w812h375:'his phone sideways',w820h1180:'820x1180',w1280h800:'1280x800'};
const GEOS=(process.env.CT_G554_GEOS||Object.keys(SIZES).join(',')).split(',').filter(x=>SIZES[x]);
const LINES=['See where your games turned, move by move.','Play the computer, then tap the magnifier when the game ends.','Or type your Chess.com or Lichess name above.'];
const PGNSAY=/PGN is your game\u2019s moves written as text\./;
const arm=(T,e)=>L.say(false,T+'the arm stopped: '+String(e&&e.message||e).split('\n')[0].slice(0,220));const few=(l)=>l.length?': '+l.slice(0,4).join('; '):'';
const SHORT='[White "You"] [Black "A friend"] [Result "1-0"] 1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0';
const launch=async(g,name,store)=>{const b=await L.launch(L.geoOpts(Object.assign({},SIZES[g],{dev:false,name:'g554-'+name+'-'+g,store:Object.assign({ct_pool:'3'},store||{})})));await b.open();await b.settle(500);return b;};
// what is painted on the page: the three lines and the bands between the ink, read inside the app's scroller
const READ=(lines)=>{const vh=innerHeight,vw=innerWidth,r1=(x)=>Math.round(x*10)/10;const bar=document.querySelector('[data-ct="tabbar"]'),br=bar&&bar.getBoundingClientRect(),floor=br&&br.width>vw/2&&br.height>0?br.top:vh;
  const vis=(e)=>{for(let x=e;x&&x.nodeType===1;x=x.parentElement){const c=getComputedStyle(x);if(c.display==='none'||c.visibility==='hidden'||+c.opacity<0.05||/inset\(50%\)/.test(c.clipPath||''))return false;}return true;};
  const root=document.getElementById('root'),at=(e)=>{const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom)};};
  const leaf=[...document.querySelectorAll('div,span')].filter(e=>e.children.length===0&&(e.textContent||'').trim());
  const got=lines.map(w=>{const e=leaf.find(x=>(x.innerText||'').replace(/\s+/g,' ').trim()===w&&vis(x));if(!e)return null;const g=document.createRange();g.selectNodeContents(e);const q=g.getBoundingClientRect();
    return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),pt:parseFloat(getComputedStyle(e).fontSize),cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1};});
  const boxes=[...document.querySelectorAll('textarea,input')].filter(e=>vis(e)&&e.getBoundingClientRect().height>1).map(e=>({t:at(e).t,b:at(e).b,say:e.placeholder}));
  const iv=[];const add=(t,b)=>{t=Math.max(0,t);b=Math.min(floor,b);if(b-t>0.5)iv.push([t,b]);};const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){if(!(n.data||'').trim()||!n.parentElement||/SCRIPT|STYLE/.test(n.parentElement.tagName)||!vis(n.parentElement))continue;const g=document.createRange();g.selectNodeContents(n);const q=g.getBoundingClientRect();if(q.width<1||q.height<1)continue;add(q.top,q.bottom);}
  for(const e of document.querySelectorAll('svg,img,input,textarea,select,button')){if(!vis(e))continue;const q=e.getBoundingClientRect();if(q.width>1&&q.height>1)add(q.top,q.bottom);}
  /* the square an icon stands on: small, and filled */
  for(const e of document.querySelectorAll('span'))if(e.querySelector(':scope > svg')&&vis(e)){const c=getComputedStyle(e).backgroundColor,m=/rgba?\(([^)]+)\)/.exec(c),a=m?m[1].split(',').map(Number):[],q=e.getBoundingClientRect();if((a.length<4||a[3]>=0.1)&&c!=='rgba(0, 0, 0, 0)'&&q.height<=90)add(q.top,q.bottom);}
  iv.sort((a,b)=>a[0]-b[0]);const from=iv.length?iv[0][0]:0;let cur=from,big=[0,0,0];for(const [a,b] of iv){if(a-cur>big[0])big=[a-cur,cur,a];cur=Math.max(cur,b);}if(floor-cur>big[0])big=[floor-cur,cur,floor];
  return {got,boxes,floor:r1(floor),big:big.map(r1),over:root?r1(root.scrollHeight-root.clientHeight):null,top:root?root.scrollTop:0,vw,vh};};
const look=(b)=>b.page.evaluate(READ,LINES);
// can each line be brought on the screen as a finger would, and is it what is there
const reach=async(b)=>{const out=[];for(const w of LINES)out.push(await b.page.evaluate(async(w)=>{const e=[...document.querySelectorAll('div,span')].find(x=>x.children.length===0&&(x.innerText||'').replace(/\s+/g,' ').trim()===w);if(!e)return false;const root=document.getElementById('root'),q=e.getBoundingClientRect();if(q.top<0||q.bottom>innerHeight-90)root.scrollTop+=q.top-innerHeight/2;await new Promise(r=>setTimeout(r,120));
    const z=e.getBoundingClientRect(),h=document.elementFromPoint(z.left+z.width/2,z.top+z.height/2);return !!h&&(h===e||e.contains(h));},w));await b.page.evaluate(()=>{document.getElementById('root').scrollTop=0;});return out;};

async function lines(g){const T=SAY[g]+': ',b=await launch(g,'lines');
  try{await b.tile('Review');await b.settle(900);const m=await look(b);await b.shot('557-rv78-first-'+g);const hit=await reach(b),low=Math.max(0,...m.boxes.map(x=>x.b));const bad=[];
    m.got.forEach((x,i)=>{const w='"'+LINES[i].slice(0,24)+'..."';if(!x){bad.push(w+' is not there');return;}if(x.cut)bad.push(w+' is cut');if(x.pt<15)bad.push(w+' is '+x.pt+' points');if(x.l<0||x.r>m.vw+0.5)bad.push(w+' leaves the screen');if(!hit[i])bad.push(w+' is under something');if(x.t<low)bad.push(w+' is above the boxes');if(i&&m.got[i-1]&&x.t<m.got[i-1].b)bad.push(w+' is not under the line before it');});
    L.say(m.boxes.length===2&&bad.length===0,T+'TC-RV78a the three lines stand under the two boxes ('+m.got.map(x=>x?x.t+' to '+x.b:'none').join(', ')+' of '+m.floor+', '+((m.got[0]||{}).pt||0)+' points)'+few(bad),{bad,got:m.got,boxes:m.boxes});
    const band=m.big[0]+' points from '+m.big[1]+' to '+m.big[2];
    if(g==='kunal761')L.say(m.got.every(x=>x&&x.b<=m.floor)&&m.over<=1&&m.big[0]<=60,T+'TC-RV78b the lines end above the tab bar at '+m.floor+', the page does not scroll ('+m.over+' over) and the largest empty band is '+band,m);else L.note(T+'the largest empty band is '+band+', the page is '+m.over+' over its room');
    if(g==='kunal761'||g==='se'){const w=await b.page.evaluate(()=>[...document.querySelectorAll('textarea,input')].filter(e=>e.getBoundingClientRect().height>1).map(e=>{const c=getComputedStyle(e),x=document.createElement('canvas').getContext('2d');x.font=c.fontStyle+' '+c.fontWeight+' '+c.fontSize+' '+c.fontFamily;return {say:e.placeholder,need:Math.round(x.measureText(e.placeholder).width*10)/10,has:Math.round(((e.tagName==='INPUT'?e.offsetWidth-parseFloat(c.borderLeftWidth)-parseFloat(c.borderRightWidth):e.clientWidth)-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight))*10)/10 /* [WB6, 24 Dec 2026] an INPUT's clientWidth is its text's room already in this Chromium (a box of 100 with 10 and 10 of padding reads 80), so its padding was taken off twice */};}));
      const s=await b.page.evaluate(()=>{const e=document.querySelector('select[aria-label="Choose site"]');if(!e)return null;const k=e.cloneNode(true);k.style.maxWidth='none';k.style.position='absolute';k.style.visibility='hidden';k.value=e.value;e.parentNode.appendChild(k);const need=k.getBoundingClientRect().width,has=e.getBoundingClientRect().width;k.remove();return {say:e.selectedOptions[0].text,need:Math.round(need*10)/10,has:Math.round(has*10)/10,pt:parseFloat(getComputedStyle(e).fontSize)};});
      L.say(!!s&&s.say==='Chess.com'&&s.need<=s.has+0.5&&s.pt>=12,T+'TC-RV78c the site\'s box is as wide as its words ask, "'+(s&&s.say)+'" whole ('+(s&&s.need)+' in '+(s&&s.has)+', '+(s&&s.pt)+' points)',s);
      L.say(w.length===2&&w[0].say==='Username'&&w[1].say==='Paste a game'&&w.every(x=>x.need<=x.has+0.5),T+'TC-RV78c the boxes say "'+w.map(x=>x.say).join('" and "')+'", with the room for it ('+w.map(x=>x.need+' in '+x.has).join(', ')+')',w);}
  }catch(e){arm(T+'TC-RV78a ',e);}
  L.say(b.errs.length===0,T+'TC-RV78g the first visit: zero app errors',b.errs.slice(0,3));await b.close();}
async function help(g){const T=SAY[g]+': ',b=await launch(g,'help');
  try{await b.tile('Review');await b.settle(900);const m0=await look(b);await b.page.locator('button[aria-label="How to get a PGN"]').click({timeout:6000});await b.settle(600);
    const h=await b.page.evaluate(async()=>{const e=[...document.querySelectorAll('div')].filter(x=>/PGN/.test(x.innerText||'')&&/Share/.test(x.innerText||'')&&!x.querySelector('textarea,div')).pop();if(!e)return null;const root=document.getElementById('root');const q=e.getBoundingClientRect(),bar=document.querySelector('[data-ct="tabbar"]'),f=bar?bar.getBoundingClientRect().top:innerHeight;if(q.bottom>f)root.scrollTop+=q.bottom-f+8;await new Promise(r=>setTimeout(r,150));const z=e.getBoundingClientRect();const p=[0.05,0.95].map(k=>{const x=document.elementFromPoint(z.left+20,z.top+z.height*k);return !!x&&(x===e||e.contains(x));});root.scrollTop=0;
      return {t:(e.innerText||'').replace(/\s+/g,' ').trim(),cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1,ends:p,fit:z.top>=0&&z.bottom<=f+0.5};});const m=await look(b);await b.shot('557-rv78-help-'+g);
    L.say(!!h&&PGNSAY.test(h.t)&&/Chess\.com/.test(h.t)&&/Lichess/.test(h.t)&&!h.cut&&h.fit&&h.ends.every(Boolean),T+'TC-RV78d the ? says "'+(h?h.t.slice(0,96):'nothing')+'...", whole',h);
    L.say(m0.got.every(Boolean)&&m.got.every(x=>x&&!x.cut)&&m.got[0].t>m0.got[0].t,T+'TC-RV78d the three lines give way under it and are still there ('+m.got.map(x=>x?x.t:'none').join(', ')+' of '+m.floor+')',{before:m0.got,after:m.got,over:m.over});
  }catch(e){arm(T+'TC-RV78d ',e);}
  L.say(b.errs.length===0,T+'TC-RV78g the ?: zero app errors',b.errs.slice(0,3));await b.close();}
const cards=(b)=>b.page.evaluate(()=>document.querySelectorAll('[data-ct="game-row"]').length);
async function first(){const g='kunal761',T=SAY[g]+': ',b=await launch(g,'first');
  try{await b.tile('Review');await b.settle(900);const m0=await look(b);await R.importPgn(b,SHORT,60000);await R.toList(b);await b.settle(700);const m1=await look(b),n1=await cards(b);await b.shot('557-rv78-one-game');await b.open();await b.settle(500);await b.tile('Review');await b.settle(900);const m2=await look(b),n2=await cards(b);
    L.say(m0.got.every(Boolean)&&n1===1&&m1.got.every(x=>!x)&&n2===1&&m2.got.every(x=>!x),T+'TC-RV78e the first game takes their place: with none the three lines ('+m0.got.filter(Boolean).length+'), with one pasted '+n1+' card and '+m1.got.filter(Boolean).length+' lines, opened again '+n2+' card and '+m2.got.filter(Boolean).length,{n1,n2});
  }catch(e){arm(T+'TC-RV78e ',e);}
  L.say(b.errs.length===0,T+'TC-RV78g the first game: zero app errors',b.errs.slice(0,3));await b.close();}
// a watch on every frame, from before the tap on Review
const WATCH=(w)=>{window.__g554={n:0,seen:0};const f=()=>{window.__g554.n++;if([...document.querySelectorAll('div,span')].some(e=>e.children.length===0&&(e.textContent||'').trim()===w&&e.getBoundingClientRect().height>1))window.__g554.seen++;requestAnimationFrame(f);};requestAnimationFrame(f);};
async function never(){const g='kunal761',T=SAY[g]+': ';
  const MV='e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5',HERE={src:'pg',id:'g554',pgn:'[White "You"]\n[Black "Pip"]\n[Result "1-0"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 1-0',white:'You',black:'Pip',res:'1-0',day:'2026.12.24',at:Date.now()-3600000,mv:MV,here:'c',uc:'w'};
  for(const [say,store] of [['two accounts with games',R.SEED],['one game played here',{ct_pasted:[HERE]}]]){const b=await launch(g,'never-'+say.split(' ')[0],store);
    try{await b.page.evaluate(WATCH,LINES[0]);await b.tile('Review');await b.settle(1800);const n=await cards(b),w=await b.page.evaluate(()=>window.__g554),m=await look(b);
      L.say(n>=1&&w.n>=20&&w.seen===0&&m.got.every(x=>!x),T+'TC-RV78f (must not) '+say+': '+n+' on the list, and in '+w.n+' frames from the tap on the lines were there in '+w.seen,{n,w});
    }catch(e){arm(T+'TC-RV78f '+say+': ',e);}
    L.say(b.errs.length===0,T+'TC-RV78g '+say+': zero app errors',b.errs.slice(0,3));await b.close();}}

L.run(async()=>{if(on('lines'))for(const g of GEOS)await lines(g);if(on('help'))for(const g of ['kunal761','se'])if(GEOS.includes(g))await help(g);if(on('first')&&GEOS.includes('kunal761'))await first();if(on('never')&&GEOS.includes('kunal761'))await never();},'554-the-first-visit-to-review-says-what-it-does');
