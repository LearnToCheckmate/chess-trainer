// gates/drive/puzzles.js - drives the Puzzles screen (roadmap, training, free play: solve, fail, hint, show,
// reset, next/previous, back, the Daily 3 card) on the bundle under test. Every state function takes a
// launched+opened `b` from gates/lib.js and puts the app into that state from wherever it is. Each state starts
// from a FRESH puzzle store (the app persists progress in localStorage 'chesstrainer.progress.v1' the moment a
// puzzle is solved, and 'Start training' then lands on the next unsolved puzzle), so the states are deterministic
// and the regression suite can call any one of them on its own.
//
//   const Z=require('./drive/puzzles');  await Z.states['train-solved'](b);  const m=await b.metrics();
//
// THE PUZZLES [batch 18 PZ24, jobs/novice-opens-with-the-simplest-boards-2026-12-23]: Novice opens with the eight basic boards written by hand, so a fresh
// store's Start training opens c2, the two-rook ladder (White, mate in 1: Rb8#) - the state 'train-first'. The other 'train' states want a puzzle of two moves: they go on from
// there to g0 (White, mate in 2: Re8+ Rf8 Rxf8#), which was the first one until PZ24, by the app's own count box (toPz: a tap on the count, its number, Go). WHERE a puzzle
// stands is read from chess.jsx (PACK, place), never typed, so a new order moves every test with it.
// The 'long-*' states are c0 (Qd8#, a hand written hint of two sentences and a verdict of 150 characters): they seed 95 solved Novice puzzles and the two before it, and open
// the Novice node on the roadmap (rank 1 by then, so 'Start training' would open Apprentice; the node opens the tier's first unsolved). 'rankup' seeds g0..g8 as
// solved and solves the first one left, the ladder: the 10th Novice solve = RANK UP.
//
// STATES:
//   roadmap            Puzzles tile, fresh store: the Novice card, ▶ Start training, the road (scrolled to top)
//   roadmap-bottom     the roadmap scrolled to its end: the road's last rank, the Unlock code row
//   roadmap-rank1      seeded: Novice done (95 solved), Apprentice the active tier
//   daily3             Home 'Daily 3' card with today's lesson already done (ct_daily3) - it opens the puzzle roadmap
//   daily3-solved      … then ▶ Start training and a solve (ct_daily3.puz should read 1)
//   train-first        ▶ Start training on a fresh store: Novice's first puzzle, the two-rook ladder (mate in 1), number 1 of the rank
//   first-solved       … and solved (Rb8#); first-fail a wrong move in it (Rb7), first-hint its hint: the count reads number 1 in all of them
//   train              … then on to g0 by the count box: a mate in 2, nothing played
//   train-show         👁 Show (the solution squares highlighted, the 👁 message in the verdict box)
//   train-step1        Re8+ played: '✓ Re8+ — good! Now finish it.' and Black's reply Rf8 auto-played
//   train-solved       Rxf8# played: '🎉 Solved! …'; the row is Previous move, Hint (off), Show move (off), Reset, Next move (off), the count row under it (#554 item 117)
//   train-solved-next  Next › from the solved puzzle
//   train-fail         a wrong legal move (Re7): the ✗ message
//   train-fail-reset   ↺ Reset after the wrong move
//   train-hint         💡 Hint: the hint in the white bubble over the card (batch 18 PZ13; it took the header row before)
//   train-hint-show    … then 👁 Show (the 👁 line in the bubble, in the hint's place)
//   train-next-before  the Next chevron BEFORE solving (A-10)
//   train-prev         the Previous puzzle triangle from the tier's first puzzle (train-first): switched off since #554 item 117 (his Q27), so the tap changes nothing
//   train-back         back to the roadmap from the training puzzle (the corner button 'Back to Roadmap'; '‹ Roadmap' before #550 FMT-A-02)
//   free-play          Free play, any puzzle (from the roadmap; header 'Free play · ✓ 0')
//   free-play-next     … then the Next chevron (PZ[1], White to move since PZ24; it was one with Black to move and the board flipped)
//   long-hint          c0 with 💡 Hint: a hand written hint of two sentences, in the bubble
//   long-solved        c0 solved with Qd8#: the 150-char verdict in the one-line box
//   long-fail          c0 with a wrong move (Qd7)
//   rankup             the 10th Novice solve: the RANK UP overlay
//   rankup-continue    … 'Stay in Novice' pressed (the solved puzzle under it); it was Continue until batch 18 PZ12, and still is on the top rank
//   a06                the gallery card A-06 (puzzle with a hint showing) - the reference numbers
'use strict';
const PZKEY='chesstrainer.progress.v1',PZUKEY='chesstrainer.unlock.v1';
// 95 and 9 solved puzzles of the Novice tier (the generated ones with the lowest ratings; until PZ24 they were the first of the pack in this order)
const FIRST95=Array.from({length:95},(_,i)=>'g'+i);
const FIRST9=Array.from({length:9},(_,i)=>'g'+i);
// THE PACK AS THE APP ORDERS IT, from chess.jsx's own lines PUZZLES to PZ_TIERS (CT_SRC: the source a control's bundle was built from): place(id) = {i its place in the pack, n its
// number in its rank, of how many, p the puzzle}; null when there is no such puzzle
const PACK=(()=>{try{const L=require('fs').readFileSync(process.env.CT_SRC||require('path').join(__dirname,'..','..','chess.jsx'),'utf8').split('\n');const a=L.findIndex(l=>l.startsWith('const PUZZLES=[')),z=L.findIndex(l=>l.startsWith('const PZ_TIERS='));
  return Function(L.slice(a,z+1).join('\n')+';return {PZ,PZ_TIERS};')();}catch(e){return {PZ:[],PZ_TIERS:[]};}})();
const place=(id)=>{const i=PACK.PZ.findIndex(p=>p.id===id),t=PACK.PZ_TIERS.findIndex(x=>i>=x.start&&i<x.end);return t<0?null:{i,t,n:i-PACK.PZ_TIERS[t].start+1,of:PACK.PZ_TIERS[t].count,p:PACK.PZ[i]};};
// batch 18 PZ12 (his question 254 A): the Rank up card's way to go on where he is - 'Stay in Novice' (the tier he is training in, or free play), Continue on the top rank and on an older bundle
const RANK_STAY=/^(Stay in (Novice|Apprentice|Student|Adept|Skilled|Expert|Master|Grandmaster|free play)|Continue)$/;
// batch 18 PZ25 (his yes to question 312, 24 Dec 2026): the small tiles under Start training are three - 'Free play', 'Online' and '3 minutes' - and the two older ones gave up their pictures and
// their longer words. The test's own names for them (a button's innerText, or its bare text, where the two lines run together)
const FREE=/^Free play/,ONLINE=/^Online/;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};

// the puzzle store: seed / clear and reload so the app reads it on mount. Every state calls fresh() first.
async function setStore(b,obj){await b.page.evaluate((o)=>{for(const k in o){if(o[k]==null)localStorage.removeItem(k);else localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]));}},obj);await b.open();}
async function fresh(b){const dirty=await b.page.evaluate((ks)=>ks.some(k=>localStorage.getItem(k)!=null),[PZKEY,PZUKEY,'ct_daily3','ct_daily']);if(dirty)await setStore(b,{[PZKEY]:null,[PZUKEY]:null,ct_daily3:null,ct_daily:null});await b.home();}
async function seedSolved(b,ids){await setStore(b,{[PZKEY]:{solved:Object.fromEntries(ids.map(id=>[id,1])),streak:0,best:0,xp:0,online:0,onlineIds:{}},[PZUKEY]:null,ct_daily3:null,ct_daily:null});await b.home();}

// the smallest visible BUTTON whose text matches (lib's tapText matches any element; the roadmap is long, so scroll it into view)
async function tapBtn(b,re,wait){
  const h=await b.page.evaluateHandle((src)=>{const re=new RegExp(src[0],src[1]);let best=null,ba=1e12;for(const el of document.querySelectorAll('button')){const t=(el.innerText||'').trim();/* batch 13 (icons-only rows): a wordless button also answers to its aria-label */if(!re.test(t)&&!(!/[A-Za-z0-9]/.test(t)&&re.test(el.getAttribute('aria-label')||'')))continue;const r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;const a=r.width*r.height;if(a<ba){ba=a;best=el;}}if(best)best.scrollIntoView({block:'center',inline:'center'});return best;},[re.source,re.flags]);
  const el=h.asElement();if(!el)throw new Error('tapBtn: no button matches '+re);
  await b.page.waitForTimeout(150);const box=await el.boundingBox();
  await b.page.mouse.click(box.x+box.width/2,box.y+box.height/2);await b.page.waitForTimeout(wait==null?500:wait);return box;
}
async function tapAria(b,label,wait){const el=b.page.locator('[aria-label="'+label+'"]').first();await el.waitFor({state:'visible',timeout:8000});const box=await el.boundingBox();await b.page.mouse.click(box.x+box.width/2,box.y+box.height/2);await b.page.waitForTimeout(wait==null?500:wait);return box;}
// the puzzle text: the verdict/message line (✓ ✗ 👁 🎉 💡) wherever it is, the hint header, the goal, the header counters
// RE-KEYED [batch 18 LY26, his 'Yes, as drawn' on picture H]: what the app says after a move is in the white bubble over the board's top edge (a dialog, outside pz-top); while it is
// open it is the message - its whole text, read off its scroller; a hint too since PZ13 (his pick A on question 258). Closed, or on an older bundle, the old reading holds.
async function msg(b){return b.page.evaluate(()=>{const top=document.querySelector('[data-ct="pz-top"]');if(!top)return null;
  const bub=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^(✗|✓|👁|💡|🎉)/.test((e.textContent||'').trim()));
  if(bub){const sc=[bub,...bub.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY))||bub;const r=bub.getBoundingClientRect();const st=getComputedStyle(sc);return {text:(bub.textContent||'').replace(/\s+/g,' ').trim(),w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,top:Math.round(r.top*10)/10,cw:sc.clientWidth,sw:sc.scrollWidth,ch:sc.clientHeight,sh:sc.scrollHeight,fs:st.fontSize,lh:st.lineHeight,ws:st.whiteSpace,ct:bub.getAttribute('data-ct')||'',bubble:true};}
  const leaf=[...top.querySelectorAll('div,span')].filter(d=>(typeof __ctLeaf==='function'?__ctLeaf(d):d.children.length===0)&&/^(✗|✓|👁|💡|🎉)/.test((d.innerText||'').trim()));const e=leaf[leaf.length-1];if(!e)return null;const r=e.getBoundingClientRect();const st=getComputedStyle(e);return {text:(e.innerText||'').trim(),w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10,top:Math.round(r.top*10)/10,cw:e.clientWidth,sw:e.scrollWidth,ch:e.clientHeight,sh:e.scrollHeight,fs:st.fontSize,lh:st.lineHeight,ws:st.whiteSpace,ct:e.getAttribute('data-ct')||''};});}
// said(b) [batch 18 LY26; the hint too, PZ13]: WHAT THE APP SAID, AS IT IS DRAWN - the white bubble, found as the dialog of that colour whose words start with a mark (✗ ✓ 👁 💡 🎉),
// never by a hook: its words, its box, its text's own scroller (sh the words' height, ch the room drawn), how many of its characters are painted inside that room at rest and
// how many can be brought into it by scrolling it, whether it is over the board, and which lines of the card under it its edge cuts. null: no bubble is open.
async function said(b){return b.page.evaluate(()=>{
  const bub=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^(✗|✓|👁|💡|🎉)/.test((e.textContent||'').trim()));if(!bub)return null;
  const sc=[bub,...bub.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY))||bub;const r1=v=>Math.round(v*10)/10;const r=bub.getBoundingClientRect(),sr=sc.getBoundingClientRect();
  const boxes=[];const walk=(n)=>{if(n.nodeType===3){let off=0;for(const cp of Array.from(n.nodeValue)){const len=cp.length;if(!/\s/.test(cp)){const g=document.createRange();g.setStart(n,off);g.setEnd(n,off+len);boxes.push(g.getBoundingClientRect());}off+=len;}return;}
    if(n.nodeType===1&&n.hasAttribute('data-san-piece')){boxes.push(n.getBoundingClientRect());return;}if(n.nodeType===1&&n.tagName==='BUTTON')return;for(const c of n.childNodes)walk(c);};walk(bub);
  const st0=sc.scrollTop;const inX=(q)=>q.width>0&&q.left>=r.left-0.5&&q.right<=r.right+0.5;const inSc=(q,d)=>inX(q)&&q.top-d>=sr.top-0.5&&q.bottom-d<=sr.bottom+0.5;const max=Math.max(0,sc.scrollHeight-sc.clientHeight);
  const head=(q)=>q.bottom<=sr.top+0.5&&q.top>=r.top-0.5;   /* the head, in its own row above the text */
  const painted=boxes.filter(q=>inX(q)&&(head(q)||inSc(q,0))).length;const reach=boxes.filter(q=>inX(q)&&(head(q)||(q.height<=sr.height+1&&q.top+st0-sr.top>=-0.5&&q.bottom+st0-sr.top<=max+sr.height+0.5))).length;
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((p,q)=>q.width-p.width)[0];
  const over=!!g&&r.left<g.right-0.5&&g.left<r.right-0.5&&r.top<g.bottom-0.5&&g.top<r.bottom-0.5;
  const top=document.querySelector('[data-ct="pz-top"]');const cut=[];const side=!!g&&r.left>=g.right-1;const edge=side?r.bottom:r.top;
  if(top){const tw=document.createTreeWalker(top,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode())){if(!/\S/.test(n.data)||!n.parentElement)continue;let vis=true;for(let x=n.parentElement;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none')vis=false;}if(!vis)continue;
    const chip=parseFloat(getComputedStyle(n.parentElement).borderTopWidth)>0?n.parentElement:null;let rs;if(chip)rs=[chip.getBoundingClientRect()];else{const q=document.createRange();q.selectNodeContents(n);rs=[...q.getClientRects()];}
    for(const q of rs)if(q.width>0.5&&q.top<edge-1&&q.bottom>edge+1&&q.left<r.right&&q.right>r.left&&(!side||q.bottom>r.top))cut.push(n.data.trim().slice(0,18));}}
  const x=r.left+r.width/2,y=sr.top+Math.min(sr.height,20)/2;const h=document.elementFromPoint(x,y);
  const part=boxes.filter(q=>inX(q)&&!head(q)&&((q.top<sr.bottom-1.5&&q.bottom>sr.bottom+1.5)||(q.top<sr.top-1.5&&q.bottom>sr.top+1.5))).length;   /* characters of a line the text box's own edge runs through, at rest */
  const xe=[...bub.querySelectorAll('button')].find(e=>/^Close/.test(e.getAttribute('aria-label')||''));const xq=xe?(xe.querySelector('svg')||xe).getBoundingClientRect():null;
  const underX=xq?boxes.filter(q=>inX(q)&&(head(q)||(q.bottom>sr.top+0.5&&q.top<sr.bottom-0.5))&&q.left<xq.right-0.5&&q.right>xq.left+0.5&&q.top<xq.bottom-0.5&&q.bottom>xq.top+0.5).length:0;   /* characters under the drawn x of its close */
  return {t:(bub.textContent||'').replace(/\s+/g,' ').trim(),part,underX,l:r1(r.left),top:r1(r.top),r:r1(r.right),bot:r1(r.bottom),w:r1(r.width),h:r1(r.height),sh:sc.scrollHeight,ch:sc.clientHeight,oy:getComputedStyle(sc).overflowY,fs:parseFloat(getComputedStyle(sc).fontSize),
    ws:getComputedStyle(sc).whiteSpace,to:getComputedStyle(sc).textOverflow,outX:boxes.filter(q=>!inX(q)).length,chars:boxes.length,painted,reach,over,cut,fades:[...bub.querySelectorAll('*')].some(e=>/gradient/.test(getComputedStyle(e).backgroundImage)&&getComputedStyle(e).pointerEvents==='none'&&e.getBoundingClientRect().height>4),hit:!!h&&bub.contains(h),op:+getComputedStyle(bub).opacity,z:+getComputedStyle(bub).zIndex||0,vw:innerWidth,vh:innerHeight,close:[...bub.querySelectorAll('button')].some(e=>/^Close/.test(e.getAttribute('aria-label')||''))};});}
// crosses(b) [batch 18 QA49, the final read's T4]: EVERY painted line that starts with the cross, wherever it is: the bubble's own (said(b)) first, then every element outside it whose own words start with
// it ({t, l, top, r, bot, w, h, out:true}). said() returns one bubble or nothing, so a gate that asks for ONE line through it could not see a second one left in the card, or drawn over it, beside the bubble.
async function crosses(b){const x=await said(b);const more=await b.page.evaluate(()=>{const r1=v=>Math.round(v*10)/10;
  const bub=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^\u2717/.test((e.textContent||'').trim()))||null;
  const shown=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1&&q.bottom>0&&q.top<innerHeight))return false;for(let y=e;y&&y.nodeType===1;y=y.parentElement){const cs=getComputedStyle(y);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
  return [...document.querySelectorAll('div,span,b,p')].filter(e=>!(bub&&bub.contains(e))&&/^\s*\u2717/.test([...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.data).join(''))&&shown(e))
    .map(e=>{const q=e.getBoundingClientRect();return {t:(e.textContent||'').replace(/\s+/g,' ').trim(),l:r1(q.left),top:r1(q.top),r:r1(q.right),bot:r1(q.bottom),w:r1(q.width),h:r1(q.height),out:true};});});
  return (x&&/^\u2717/.test(x.t)?[x]:[]).concat(more);}
// saidEnd(b) [batch 18 LY26]: the bubble's words REALLY scrolled to their end and the last character read again there (below the fold is not unreachable - scroll it and look),
// then put back: {lh one line of its type, atRest, atBottom: the last character painted inside the text box and the screen, moved: how far it scrolled}. null: no bubble is open.
async function saidEnd(b){return b.page.evaluate(async()=>{
  const el=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)'&&/^(✗|✓|👁|💡|🎉)/.test((e.textContent||'').trim()));if(!el)return null;
  const box=[el,...el.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY))||el;
  const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);let n=null,k;while((k=w.nextNode()))if((k.nodeValue||'').trim())n=k;if(!n)return null;
  const lastRect=()=>{const v=n.nodeValue.replace(/\s+$/,'');const ic=n.parentElement&&n.parentElement.closest('[data-san-piece]');if(ic)return ic.getBoundingClientRect();const g=document.createRange();g.setStart(n,v.length-1);g.setEnd(n,v.length);return g.getBoundingClientRect();};
  const inside=(q)=>{const o=box.getBoundingClientRect();return !!q&&q.height>0&&q.top>=o.top-0.5&&q.bottom<=o.bottom+0.5&&q.top>=-0.5&&q.bottom<=innerHeight+0.5;};
  const st=getComputedStyle(n.parentElement);const lh=parseFloat(st.lineHeight)||parseFloat(st.fontSize)*1.5;const at0=box.scrollTop;
  const atRest=inside(lastRect());box.scrollTop=box.scrollHeight;await new Promise(f=>setTimeout(f,120));const atBottom=inside(lastRect()),moved=Math.round(box.scrollTop-at0);box.scrollTop=at0;await new Promise(f=>setTimeout(f,60));
  return {lh,atRest,atBottom,moved};});}
// sayClose(b): a tap on the bubble's own close, at its centre
async function sayClose(b){const q=await b.page.evaluate(()=>{const el=[...document.querySelectorAll('[role=dialog]')].find(e=>e.getBoundingClientRect().height>1&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)');const c=el&&[...el.querySelectorAll('button')].find(e=>/^Close/.test(e.getAttribute('aria-label')||''));if(!c)return null;const r=c.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};});if(!q)return false;await b.page.mouse.click(q.x,q.y);await b.settle(400);return true;}
// the board's piece signature (img srcs per cell) - a changed signature means a different position on screen
async function sig(b){return b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].find(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||''));if(!g)return '';return [...g.children].slice(0,64).map(c=>{const im=c.querySelector('img');return im?(im.getAttribute('src')||'').slice(-10):'';}).join('|');});}
// the roadmap scroll box (the app scrolls the document or a container): {sh,ch,top}
async function scrollBox(b){return b.page.evaluate(()=>{const de=document.scrollingElement||document.documentElement;const boxes=[...document.querySelectorAll('div')].filter(el=>{const st=getComputedStyle(el);return (st.overflowY==='auto'||st.overflowY==='scroll')&&el.scrollHeight>el.clientHeight+1;}).map(el=>{const r=el.getBoundingClientRect();return {sh:el.scrollHeight,ch:el.clientHeight,top:Math.round(r.top),h:Math.round(r.height),st:el.scrollTop,pos:getComputedStyle(el).position};});return {doc:{sh:de.scrollHeight,ch:de.clientHeight,st:de.scrollTop},boxes};});}
async function scrollTo(b,where){await b.page.evaluate((w)=>{const de=document.scrollingElement||document.documentElement;const boxes=[...document.querySelectorAll('div')].filter(el=>{const st=getComputedStyle(el);return (st.overflowY==='auto'||st.overflowY==='scroll')&&el.scrollHeight>el.clientHeight+1;});for(const el of boxes)el.scrollTop=w==='end'?el.scrollHeight:0;de.scrollTop=w==='end'?de.scrollHeight:0;window.scrollTo(0,w==='end'?1e6:0);},where);await b.page.waitForTimeout(300);}
async function btnRects(b){return b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight;}).map(x=>{const r=x.getBoundingClientRect();return {t:(x.innerText||x.getAttribute('aria-label')||x.title||'').replace(/\s+/g,' ').trim().slice(0,40),x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height),dis:x.disabled};}));}
async function waitMsg(b,re,ms){const t0=Date.now();while(Date.now()-t0<(ms||4000)){const m=await msg(b);if(m&&re.test(m.text))return m;await b.page.waitForTimeout(60);}return msg(b);}

async function startTraining(b){await b.home();await b.tile('Puzzles');await b.settle(400);await tapBtn(b,/^(Start training|Solve the next puzzle)$/ /* HM21: it read Train next puzzle */,900);}
// is puzzle p on the board: a piece on every square where its position has one and nowhere else, whichever way the board faces
async function isUp(b,p){const on=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>1).sort((x,y)=>y.getBoundingClientRect().width-x.getBoundingClientRect().width)[0];
  return g?[...g.children].slice(0,64).map(c=>(c.querySelector('img')||/[\u2654-\u265F]/.test(c.textContent||''))?'1':'0').join(''):'';});
  const want=p.fen.split(' ')[0].split('/').map(r=>r.replace(/\d/g,d=>'0'.repeat(+d)).replace(/[a-zA-Z]/g,'1')).join('');return on===want||on===[...want].reverse().join('');}
// toPz(b,id) [PZ24]: from a puzzle of its rank (or Free play) to the puzzle with this id, as a player goes: a tap on the count, the number, Go. An older bundle has it at another number:
// number 1 is tried too, and a puzzle that is not on the board after that is an error, never another puzzle taken for it
/* WHERE A PHONE HELD SIDEWAYS HAS NO COUNT BOX (batch 18 WB6: the board has the whole height, so beside it at 667 by 375 and 568 by 320 the second row holds the four triangles and the number stands in the
   line over the task), he turns the phone upright, picks the number there and turns it back. */
async function toPz(b,id,wait){const q=place(id);if(!q)throw new Error('toPz: the pack has no '+id);
  const vp=b.page.viewportSize();if(vp&&vp.width>vp.height&&vp.height<500&&!(await isUp(b,q.p))&&!(await b.page.locator('[data-ct="pz-count"]').first().isVisible().catch(()=>false))){
    await b.page.setViewportSize({width:vp.height,height:vp.width});await b.page.waitForTimeout(700);try{return await toPz(b,id,wait);}finally{await b.page.setViewportSize(vp);await b.page.waitForTimeout(700);}}
  for(const k of [0,1]){if(await isUp(b,q.p))return q;await b.page.locator('[data-ct="pz-count"]').first().click({timeout:8000});await b.page.waitForTimeout(250);
    const all=await b.page.getAttribute('[data-ct="pz-go-num"]','placeholder');await b.page.fill('[data-ct="pz-go-num"]',String(k?1:new RegExp(' '+PACK.PZ.length+'$').test(all||'')?q.i+1:q.n));await b.page.click('[data-ct="pz-go-btn"]');await b.page.waitForTimeout(wait==null?500:wait);}
  if(!await isUp(b,q.p))throw new Error('toPz: '+id+' is not on the board');return q;}

const S={};
S['roadmap']=async(b)=>{await fresh(b);await b.tile('Puzzles');await b.settle(500);await scrollTo(b,'top');};
S['roadmap-bottom']=async(b)=>{await S['roadmap'](b);await scrollTo(b,'end');};
S['roadmap-rank1']=async(b)=>{await seedSolved(b,FIRST95);await b.tile('Puzzles');await b.settle(500);await scrollTo(b,'top');};
S['daily3']=async(b)=>{await setStore(b,{[PZKEY]:null,[PZUKEY]:null,ct_daily:null,ct_daily3:{date:today(),lesson:1,puz:0}});await b.home();await b.tapText(/Today [0-3] of 3/,{wait:800});/* #550: the Daily 3 card is the one Today card now */};
// the Daily 3 card lands on the roadmap (setMode('puzzle')); Start training + a solve should bump ct_daily3.puz to 1
S['daily3-solved']=async(b)=>{await S['daily3'](b);await tapBtn(b,/^(Start training|Solve the next puzzle)$/ /* HM21: it read Train next puzzle */,900);await toPz(b,'g0');await b.move('e1','e8',0);await waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('e8','f8',0);await waitMsg(b,/^🎉/,3000);await b.settle(1400);};
S['train-first']=async(b)=>{await fresh(b);await startTraining(b);};
S['train']=async(b)=>{await S['train-first'](b);await toPz(b,'g0');};
S['train-show']=async(b)=>{await S['train'](b);await tapBtn(b,/^(👁 Show|Show move)$/,600);};
S['train-step1']=async(b)=>{await S['train'](b);await b.move('e1','e8',0);await waitMsg(b,/^✓/,3000);await b.settle(900);};   // the reply Rf8 comes 450 ms later
S['train-solved']=async(b)=>{await S['train-step1'](b);await b.move('e8','f8',0);await waitMsg(b,/^🎉/,3000);await b.settle(1400);};  // pzBurst confetti 1.2 s
S['train-solved-next']=async(b)=>{await S['train-solved'](b);await tapBtn(b,/^(Next ›|Next puzzle)$/,700);};
S['train-fail']=async(b)=>{await S['train'](b);await b.move('e1','e7',0);await waitMsg(b,/^✗/,3000);await b.settle(400);};
S['train-fail-reset']=async(b)=>{await S['train-fail'](b);await tapBtn(b,/^(↺ Reset|Reset)$/,600);};
S['train-hint']=async(b)=>{await S['train'](b);await tapBtn(b,/^(💡 Hint|Hint)$/,600);};
S['train-hint-show']=async(b)=>{await S['train-hint'](b);await tapBtn(b,/^(👁 Show|Show move)$/,600);};
S['train-next-before']=async(b)=>{await S['train'](b);await tapAria(b,'Next puzzle',600);};
// the first puzzle itself (number 1 of its rank), for a test that reads the count or its first place
S['first-solved']=async(b)=>{await S['train-first'](b);await b.move('b6','b8',0);await waitMsg(b,/^🎉/,3000);await b.settle(1400);};
S['first-fail']=async(b)=>{await S['train-first'](b);await b.move('b6','b7',0);await waitMsg(b,/^✗/,3000);await b.settle(400);};
S['first-hint']=async(b)=>{await S['train-first'](b);await tapBtn(b,/^(💡 Hint|Hint)$/,600);};
S['train-prev']=async(b)=>{await S['train-first'](b);await tapAria(b,'Previous puzzle',600);};
S['train-back']=async(b)=>{await S['train'](b);await tapAria(b,'Back to Journey',600).catch(()=>tapAria(b,'Back to Roadmap',600)).catch(()=>tapBtn(b,/^‹ Roadmap$/,600));await scrollTo(b,'top');};   // #550 FMT-A-02: the back is the 44x44 corner button, its words in its accessible name (the old '‹ Roadmap' text kept as the fallback for an older bundle)
S['free-play']=async(b)=>{await S['roadmap'](b);await tapBtn(b,FREE,800);};
S['free-play-next']=async(b)=>{await S['free-play'](b);await tapAria(b,'Next puzzle',600);};
// c0 through the Novice node with 95 solved and the two that stand before it
// the Novice node reads '✓ Novice' once the tier's 10 are solved (rank 1), '🌱 Novice n/10' before that
async function openC0(b){await seedSolved(b,FIRST95.concat(['c2','c3']));await b.tile('Puzzles');await b.settle(500);await tapBtn(b,/^(✓|🌱)\s*Novice/,900);
  const goal=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="pz-top"]');return t?(t.innerText||''):'';});
  if(!/mate in 1/.test(goal))throw new Error('openC0: expected c0 (White to play — mate in 1), got: '+goal.replace(/\s+/g,' ').slice(0,120));}
S['long-hint']=async(b)=>{await openC0(b);await tapBtn(b,/^(💡 Hint|Hint)$/,600);};
S['long-solved']=async(b)=>{await openC0(b);await b.move('d1','d8',0);await waitMsg(b,/^🎉/,3000);await b.settle(1400);};
S['long-fail']=async(b)=>{await openC0(b);await b.move('d1','d7',0);await waitMsg(b,/^✗/,3000);await b.settle(400);};
// tenth(b): the 10th Novice solve, on the puzzle Start training opens with FIRST9 solved: the first one left, the ladder (Rb6-b8#); until PZ24 it was g9 (Qd5xd8+, Bf6xd8, Rd1xd8#), which an
// older bundle still opens
async function tenth(b){if(await isUp(b,{fen:'7k/R7/1R6/8/8/8/8/6K1 w'})){await b.move('b6','b8',0);await b.settle(1600);return;}
  const goal=await b.page.evaluate(()=>{const t=document.querySelector('[data-ct="pz-top"]');return t?(t.innerText||''):'';});
  if(!/mate in 2/.test(goal))throw new Error('tenth: expected the ladder or g9 (White to move — mate in 2), got: '+goal.replace(/\s+/g,' ').slice(0,120));
  await b.move('d5','d8',0);await waitMsg(b,/^✓/,3000);await b.settle(900);await b.move('d1','d8',0);await b.settle(1600);}
S['rankup']=async(b)=>{await seedSolved(b,FIRST9);await startTraining(b);await tenth(b);};
S['rankup-continue']=async(b)=>{await S['rankup'](b);await tapBtn(b,RANK_STAY,700);};
S['a06']=async(b)=>{await S['train-hint'](b);await b.settle(1200);};   // #550 jobs/five-gates-enter-their-state-by-tapping-a-dev-gallery-card: was b.card('A-06',7000) - the first puzzle with its hint up, now by the player's route (Puzzles -> Start training -> 💡 Hint), as gate 12 has entered it since #549

module.exports={states:S,RANK_STAY,FREE,ONLINE,fresh,seedSolved,setStore,tapBtn,tapAria,msg,said,crosses,saidEnd,sayClose,waitMsg,sig,scrollBox,scrollTo,btnRects,startTraining,toPz,isUp,tenth,place,PACK,FIRST95,FIRST9,PZKEY,PZUKEY,
  notes:'Home -> Puzzles tile opens the roadmap (pzView roadmap): the Novice card with ▶ Start training, the road with one 96px node per tier (only unlocked nodes are enabled), with Free play, Online and 3 minutes under Start training (PZ25) and the Unlock code row below the fold. Start training / a node / Free play open the browse view (data-ct pz-top: the header row "‹ Roadmap | n / 890 · rating | tier · ✓ solved", the goal card, a one-line verdict box on phones; the board; pz-bottom: ‹ | 💡 Hint | 👁 Show | ↺ Reset | › on one row, ‹ | Next › once solved). A hint replaces the header row (pz-hint-head, 3-line clamp) instead of the verdict box. Moves are piece-tap then target-tap. Progress persists in localStorage chesstrainer.progress.v1 ({solved:{id:1},streak,best,xp,...}) - every state clears or seeds it and reloads first.'};
