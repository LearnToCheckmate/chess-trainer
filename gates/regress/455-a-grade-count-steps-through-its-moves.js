'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch here passes ct_pool 3 (the pooled Stockfish path) and shares one analysis of the
// reference game (drive/review shareAnalysis); the subject is what a count's tap does with the graded moves, not which engine graded them.
// gates/regress/455-a-grade-count-steps-through-its-moves.js - A GRADE COUNT ON THE REVIEW SUMMARY STEPS THROUGH ITS MOVES. TC-RV56a..i.
//
// WHY [#557 RV56, batch 18 B13; jobs/a-grade-count-steps-through-its-moves-2026-12-23, his idea 4 of 7, Wed 23 Dec 2026]: "A tap on a count (White's 3
// Brilliants) opens the first of them and shows Brilliant 1 of 3 beside the move, with a next arrow that stays inside that grade and that player. It works
// for every grade." The app audit's finding A3-15: the tap opened 10.Nxb5, the first of the three, every time, and nothing on the screen said there were
// two more; the star beside it walks all eleven key moments of both players. The lead's part (Wed 23 Dec): on the last one the arrow is switched off, any
// other step ends the walk, the arrow is neither the star nor a step triangle, and no row and no board moves, upright or sideways. The same job carries
// the sideways summary's Skills line, which ended in three dots: whole names, then 'and 3 more'.
//
// WHAT IT READS: the bundle under test (CT_APP) over the reference game (the Opera Game, drive/review PGN_OPERA). The counts are found BY WHERE THEY STAND
// - a button whose text is a number, the grade word in its own row or over its own column, the player's name over its column or beside its row - never by a
// hook this job added. THE MOVES A COUNT OWES are worked out here from the review's own answer (window.__ctReview): the mover from the move's number, Book
// for the opening's plies, the label for the rest; the count painted on the summary must be the number of them, so the two hold each other.
// WHAT IT ASSERTS, each line prefixed with its geometry:
//  TC-RV56a DENOMINATOR twenty counts are read, ten grades for two players, and each count is the number of that player's moves of that grade.
//  TC-RV56b a tap on a count opens the first of its moves and says '<grade> 1 of N' beside it.
//  TC-RV56c the arrow goes through exactly those moves in the order they were played, 'k of N' each time, and on the last one it is off: a tap there
//           changes nothing. At his phone every count that is not zero (eleven of them, both players); elsewhere White's Brilliant, Black's Inaccuracy (the
//           longest word) and Black's one Blunder ('1 of 1', the arrow off from the start).
//  TC-RV56d any other step ends it: a step forward, a tap on another move, the graph, the star, the keyboard. And it stays ended: stepping on to another
//           move of the same grade does not bring it back, nor does stepping back to the move it stood on.
//  TC-RV56e nothing moves for it: the board, the eval bar, both player bars, the graph, the moves row, 'why' and the button row stand exactly where they
//           stand on the same move reached through the moves list. Only the list's own box is narrower.
//           WHERE A GRAPH HAS TO BE IS WRITTEN DOWN [#557 B36, 24 Dec 2026]: a row that is not drawn at all was no row that moved, so a graph that was gone passed. GRAPH below says it for
//           every size, on the move as it stands and during the walk: at 320x568 Review has no room for one (FB-07), at 568x320 it steps aside for the walk and is back after it (WB6).
//  TC-RV56f it stands in the moves row beside the current move, whole: its words on one line each and not cut, 12 points or more, the arrow a 44 point tap
//           that owns its centre, over no neighbour.
//  TC-RV56g the arrow is drawn as the app's next-item symbol, a hollow triangle and a bar - not the star, not a solid triangle (gate 227 holds the rule).
//  TC-RV56h (sideways sizes) the Skills line cuts no name: every name shown is whole, 'and N more' makes up the full number, and one name more would not
//           have fitted; where not even one fits (568x320) it says only how many there are, 'Skills: 7 in this game'. The tap opens the full panel as before.
//  TC-RV56i zero app errors.
// Geometries: kunal761 (his phone), se (320x568), w812h375r (his phone sideways with his real insets, L.launch realInsets 0,21,47,47), w568h320 (one slot
// for the graph and the list, RV42) and the laptop w1280h800 (the list of every move: the chip stands in the head of the list, beside All moves and Key moments) and an iPad on its
// side w1180h820 (a column of 340: the chip has that head to itself while a grade is walked). CT_G455_GEOS narrows a run (a subset is never the whole gate).
// CT_G455_SHOT=<folder> also saves a picture of the first count's first move and, sideways, of the summary.
// CONTROLS: gates/pairs/jobs/a-grade-count-steps-through-its-moves-2026-12-23.json.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=57 red=40 scope=trial:0703b77537ad how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-grade-count-steps-through-its-moves-2026-12-23.json, break the-tap-opens-the-first-and-says-nothing: the tree before: a tap on White's 3 Brilliants opens the first of them every time, and nothing on the screen says there are two more or takes him to them - red: TC-RV56b, TC-RV56c, TC-RV56f, TC-RV56g, TC-RV56d, TC-RV56e; the real code (bundle 55eeaa550b58) 57 of 57 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=57 red=10 scope=trial:e31b4323da9a how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-grade-count-steps-through-its-moves-2026-12-23.json, break the-arrow-follows-the-key-moments: the arrow goes to the next key moment of either player, as the star beside it does, so 'Brilliant 1 of 3' leads to a move that is not a Brilliant - red: TC-RV56c; the real code (bundle 55eeaa550b58) 57 of 57 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=57 red=3 scope=trial:8fb2334fcc12 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-grade-count-steps-through-its-moves-2026-12-23.json, break the-count-forgets-the-player: a tap on White's Best moves walks through Black's as well: 1 of 9 for a count that says 5 - red: TC-RV56b, TC-RV56c; the real code (bundle 55eeaa550b58) 57 of 57 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=57 red=10 scope=trial:d0e9512a812c how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-grade-count-steps-through-its-moves-2026-12-23.json, break the-walk-outlives-another-step: after another step the walk is only hidden: back on the move it stood on, 'Brilliant 1 of 3' is there again though he left it - red: TC-RV56d, TC-RV56e; the real code (bundle 55eeaa550b58) 57 of 57 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=57 red=2 scope=trial:20af431b13f5 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-grade-count-steps-through-its-moves-2026-12-23.json, break the-chip-pushes-the-rows: upright the chip makes the moves row 8 points taller, so the rows and the board move when a count is tapped and move back at the next step - red: TC-RV56e; the real code (bundle 55eeaa550b58) 57 of 57 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=57 red=3 scope=trial:c9dc787c5976 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/a-grade-count-steps-through-its-moves-2026-12-23.json, break the-skills-line-ends-in-dots: the sideways summary's Skills line lists every skill again and ends in three dots where the room runs out, cutting a name - red: TC-RV56h; the real code (bundle 55eeaa550b58) 57 of 57 in the same run
const L=require('../lib');const R=require('../drive/review');
const GEOS=(process.env.CT_G455_GEOS||'kunal761,se,w812h375r,w568h320,w1280h800,w1180h820').split(',');
const SHOT=process.env.CT_G455_SHOT||process.env.CT_SHOTS||'';   // where its pictures go: this gate's own folder (then drawn at twice the size), else the run's
const ALL={kunal761:1};
const SOME=[['White','Brilliant'],['Black','Inaccuracy'],['Black','Blunder']];
const GR=['Brilliant','Great','Best','Excellent','Good','Book','Inaccuracy','Miss','Mistake','Blunder'];
const GRAPH={kunal761:[1,1],se:[0,0],w812h375r:[1,1],w568h320:[1,0],w1280h800:[1,1],w1180h820:[1,1]};   // [on the move as it stands, while the walk is on]
const ROWS=['board','eval','pbar-top','pbar-bottom','eval-graph','rev-side-slot','rev-side-slot-switch','strip-row','rev-why-chip','rev-row1','rev-list','rev-move-line'];
// the counts of the summary, by where they stand
function counts(GR){
  const sum=document.querySelector('[data-ct="rev-summary"]');if(!sum)return null;const tx=(e)=>(e.innerText||'').trim();const R0=(e)=>e.getBoundingClientRect();const mid=(r)=>[(r.left+r.right)/2,(r.top+r.bottom)/2];
  const own=(e)=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue).join('').trim();
  const all=[...sum.querySelectorAll('*')].filter(e=>{const r=R0(e);return r.width>0&&r.height>0&&!e.closest('[data-ct="rev-skills"]');});
  const words=all.filter(e=>GR.includes(own(e))),sides=all.filter(e=>/^(White|Black)$/.test(own(e)));const out=[];
  for(const b of sum.querySelectorAll('button')){if(!/^\d+$/.test(tx(b))||b.closest('[data-ct="rev-skills"]'))continue;const q=R0(b);if(q.width<1)continue;const [x,y]=mid(q);
    // upright: the grade at the left of its own row, the player over its own column. Sideways: the grade over its column, the player at the left of its row.
    const inRow=words.find(e=>{const r=R0(e);return Math.abs(mid(r)[1]-y)<14&&r.right<=q.left+2;});
    const over=words.filter(e=>{const r=R0(e);return r.bottom<=q.top+1&&Math.abs(mid(r)[0]-x)<16;}).sort((a,c)=>R0(c).bottom-R0(a).bottom)[0];
    const g=inRow?own(inRow):over?own(over):null;
    const s=inRow?sides.filter(e=>{const r=R0(e);return r.bottom<=q.top+1&&Math.abs(mid(r)[0]-x)<30;}).sort((a,c)=>R0(c).bottom-R0(a).bottom)[0]:sides.find(e=>{const r=R0(e);return Math.abs(mid(r)[1]-y)<14&&r.right<=q.left+2;});
    b.setAttribute('data-g455',(s?own(s):'?')+' '+g);out.push({side:s?own(s):null,grade:g,n:+tx(b)});}
  return out;
}
// the plies each count owes, from the review's answer
function owed(GR){const rv=window.__ctReview;if(!rv||!rv.analysis)return null;const S=rv.summary||{},base=rv.plyBase||0,out={};
  for(const s of ['White','Black'])for(const g of GR)out[s+' '+g]=[];
  rv.analysis.forEach((a,i)=>{const s=((i+base)%2)===0?'White':'Black';const g=i<(S.book||0)?'Book':(a&&a.cls&&a.cls.label);if(out[s+' '+g])out[s+' '+g].push(i+1);});return out;}
// the moves screen: the ply, the walk's chip, its neighbours and every row
function read(ROWS){
  const f=(x)=>Math.round(x*100)/100;const vis=(e)=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0;};const q=(s)=>[...document.querySelectorAll(s)].find(vis)||null;
  const box=(e)=>{const r=e.getBoundingClientRect();return [f(r.left),f(r.top),f(r.width),f(r.height)];};
  const rows={};for(const k of ROWS){const e=k==='board'?[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&vis(d)).sort((a,b)=>b.getBoundingClientRect().width-a.getBoundingClientRect().width)[0]:k==='eval'?q('[data-ct="eval-bar-h"],[data-ct="eval-bar-v"]'):q('[data-ct="'+k+'"]');rows[k]=e?box(e):null;}
  const rc=document.querySelector('[data-ct="rev-compact"]');const cur=q('[data-mstrip] [data-cur="1"]');const lcur=q('[data-ct="rev-list-row"][data-cur="1"]');
  // the chip BY ITS WORDS: the smallest visible box whose words read '<a grade> k of N'
  const chips=[...document.querySelectorAll('div,span')].filter(e=>vis(e)&&/^(Brilliant|Great|Best|Excellent|Good|Book|Inaccuracy|Miss|Mistake|Blunder)\s+\d+ of \d+$/.test((e.innerText||'').replace(/\s+/g,' ').trim())&&!e.closest('[data-ct="rev-summary"]'));
  const chip=chips.sort((a,b)=>b.contains(a)?1:a.contains(b)?-1:0)[0]||null;let w=null;
  if(chip){let host=chip;while(host&&!host.querySelector('button'))host=host.parentElement;const nb=host&&host.querySelector('button');const hb=host.getBoundingClientRect();
    const tn=[];const tw=document.createTreeWalker(chip,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode())){if(!n.nodeValue.trim())continue;const r=document.createRange();r.selectNodeContents(n);const b=r.getBoundingClientRect();const p=n.parentElement;const ys=[];for(const c of r.getClientRects())if(c.width>0&&!ys.some(y=>Math.abs(y-c.top)<2))ys.push(c.top);tn.push({t:n.nodeValue.trim(),w:f(b.width),l:b.left,r:b.right,tp:b.top,bt:b.bottom,lines:ys.length,fs:parseFloat(getComputedStyle(p).fontSize)});}
    const nr=nb?nb.getBoundingClientRect():null;const h=nr&&document.elementFromPoint((nr.left+nr.right)/2,(nr.top+nr.bottom)/2);
    const shapes=nb?[...nb.querySelectorAll('svg polygon,svg path,svg rect,svg polyline,svg circle')].map(e=>{const s=getComputedStyle(e);return {tag:e.tagName.toLowerCase(),fill:s.fill,stroke:s.stroke,pts:(e.getAttribute('points')||'').trim().split(/\s+/).length};}):[];
    const near=['strip-wrap','rev-why-chip','rev-side-slot-switch','eval-graph'].map(k=>[k,q('[data-ct="'+k+'"]')]).filter(([k,e])=>e&&!e.contains(host)).map(([k,e])=>{const r=e.getBoundingClientRect();return {k,x:Math.min(r.right,hb.right)-Math.max(r.left,hb.left),y:Math.min(r.bottom,hb.bottom)-Math.max(r.top,hb.top)};});
    const rowOf=host.closest('[data-ct="strip-row"],[data-ct="rev-side-slot"],[data-ct="rev-move-line"],[data-ct="rev-list"]');const rb=rowOf&&rowOf.getBoundingClientRect();
    w={txt:(chip.innerText||'').replace(/\s+/g,' ').trim(),texts:tn.map(o=>({t:o.t,w:o.w,lines:o.lines,fs:o.fs,in:o.l>=hb.left-0.5&&o.r<=hb.right+0.5&&(!nr||o.r<=nr.left+0.5)&&o.tp>=hb.top-0.5&&o.bt<=hb.bottom+0.5})),
      box:[f(hb.left),f(hb.top),f(hb.width),f(hb.height)],next:nb?{w:f(nr.width),h:f(nr.height),off:nb.disabled,owns:!!h&&(h===nb||nb.contains(h)),name:nb.getAttribute('aria-label')||''}:null,shapes,over:near.filter(o=>o.x>0.5&&o.y>0.5).map(o=>o.k),
      inRow:!!rb&&hb.left>=rb.left-0.5&&hb.right<=rb.right+0.5,row:rowOf?rowOf.getAttribute('data-ct'):null,onScreen:hb.left>=-0.5&&hb.right<=innerWidth+0.5&&hb.top>=-0.5&&hb.bottom<=innerHeight+0.5};}
  return {summary:!!q('[data-ct="rev-summary"]'),ply:rc?+rc.getAttribute('data-ply'):null,cur:cur?(cur.textContent||'').trim():lcur?(lcur.getAttribute('data-ply')||''):null,walk:w,rows};
}
// the sideways Skills line, as painted
function skills(){const b=[...document.querySelectorAll('[data-ct="rev-summary"] button')].find(e=>/^Skills/.test((e.innerText||'').trim())&&e.getBoundingClientRect().width>0);if(!b)return null;
  let leaf=null;const tw=document.createTreeWalker(b,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode()))if(/^Skills/.test(n.nodeValue.trim())&&getComputedStyle(n.parentElement).visibility!=='hidden'){leaf=n;break;}if(!leaf)return {txt:null};
  const p=leaf.parentElement,r=document.createRange();r.selectNodeContents(leaf);const cs=getComputedStyle(p);
  const wide=(t)=>{const s=document.createElement('span');s.textContent=t;s.style.cssText='position:fixed;left:0;top:0;visibility:hidden;white-space:nowrap;display:inline-block;font:'+cs.font+';letter-spacing:'+cs.letterSpacing;document.body.appendChild(s);const w=s.getBoundingClientRect().width;s.remove();return w;};
  const K=(window.__ctReview&&window.__ctReview.skills)||{};const has=(f)=>['w','b'].some(s=>{try{return !!f(K[s]);}catch(e){return false;}});
  const names=[['developing',k=>k.develop.n>0],['castling',k=>k.castled!=null],['checks faced',k=>k.checksFaced>0],['weak pawns',k=>k.weakPawns>0],['book moves',k=>k.book>0],['forks',k=>k.forks.length||k.forksMissed.length],['hanging pieces',k=>k.hanging.length],['open files',k=>k.rookFiles.length]].filter(([,f])=>has(f)).map(([x])=>x);
  return {txt:leaf.nodeValue.trim(),w:r.getBoundingClientRect().width,box:p.getBoundingClientRect().width,fs:parseFloat(cs.fontSize),names,wideOf:names.map((x,k)=>wide('Skills: '+names.slice(0,k+1).join(', ')+(k+1<names.length?' and '+(names.length-k-1)+' more':'')))};}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
L.run(async()=>{
  R.shareAnalysis(true);
  for(const geo of GEOS){const P=geo+' ';const real=/r$/.test(geo);const side=/^w/.test(geo);
    const b=await L.launch(Object.assign(L.geoOpts({geo:real?geo.slice(0,-1):geo,name:'455-'+geo,store:{ct_pool:'3'}}),process.env.CT_G455_SHOT?{dpr:2}:{},real?{realInsets:'0,21,47,47'}:{}));await b.open();
    let up=true;try{await R.ensureReview(b,'opera');await b.settle(1000);}catch(e){up=false;L.note(P+'review: '+String(e).slice(0,140));}
    const look=()=>b.page.evaluate(read,ROWS);
    const tapEl=async(loc,ms)=>{const e=loc.first();if(!(await e.count()))return false;await e.scrollIntoViewIfNeeded().catch(()=>{});const q=await e.boundingBox();if(!q)return false;await b.page.mouse.click(q.x+q.width/2,q.y+q.height/2);await b.settle(ms==null?650:ms);return true;};
    const toSummary=async()=>{await R.ensureReview(b,'opera');await b.settle(350);return b.page.evaluate(counts,GR);};
    const tapCount=async(key)=>{await toSummary();return tapEl(b.page.locator('[data-g455="'+key+'"]'),900);};
    const cs=up?await b.page.evaluate(counts,GR):null,ow=up?await b.page.evaluate(owed,GR):null;
    const bad=cs&&ow?cs.filter(c=>!c.side||!GR.includes(c.grade)||(ow[c.side+' '+c.grade]||[]).length!==c.n).map(c=>c.side+' '+c.grade+' '+c.n+' against '+((ow[c.side+' '+c.grade]||[]).length)):['not read'];
    const keys=cs?[...new Set(cs.map(c=>c.side+' '+c.grade))]:[];
    L.say(!!cs&&cs.length===20&&keys.length===20&&bad.length===0,P+'TC-RV56a DENOMINATOR twenty counts, ten grades for White and Black, each the number of that player\'s moves of that grade: '+(bad.length?bad.join('; '):cs.map(c=>c.n).join(' ')),{n:cs&&cs.length,keys:keys.length,bad});
    if(!cs||!ow||keys.length!==20){L.say(b.errs.length===0,P+'TC-RV56i zero app errors ('+b.errs.length+')',b.errs.slice(0,3));await b.close();continue;}
    if(side){if(SHOT)await b.page.screenshot({path:SHOT+'/455-'+geo+'-summary.png'}).catch(()=>{});const k=await b.page.evaluate(skills);
      const none=k&&k.txt?/^Skills: (\d+) in this game$/.exec(k.txt):null;   // room for no name at all: the line says only how many there are
      const shown=k&&k.txt&&!none?k.txt.replace(/^Skills:?\s*/,'').replace(/ and (\d+) more$/,'').split(', ').filter(Boolean):[];const more=none?none[1]:k&&k.txt&&(/ and (\d+) more$/.exec(k.txt)||[])[1];const nm=k?k.names.length:0;
      const whole=(shown.length>0||!!none)&&shown.every((x,i)=>x===k.names[i]);const sums=shown.length+(+more||0)===nm;const tight=shown.length===nm||(k&&k.wideOf[shown.length]>k.box+0.01);
      L.say(!!k&&!!k.txt&&nm>=3&&k.w<=k.box+0.01&&whole&&sums&&tight&&k.fs>=12,P+'TC-RV56h the Skills line cuts no name: "'+(k&&k.txt)+'" - '+shown.length+' of '+nm+' whole, '+(k?Math.round(k.w*10)/10:'-')+' wide in '+(k?Math.round(k.box*10)/10:'-')+(shown.length<nm?', '+(none?'and one name would need ':'one name more would need ')+Math.round((k.wideOf[shown.length]||0)*10)/10:''),{names:k&&k.names});
      const op=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="rev-summary"] button')].find(x=>/^Skills/.test((x.innerText||'').trim()));if(!e)return null;e.click();return true;});await b.settle(500);
      const pan=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-summary"] [data-ct="rev-skills"]');return !!e&&e.getBoundingClientRect().height>40;});
      L.say(!!op&&pan,P+'TC-RV56h the tap on it still opens the full Skills panel',{op,pan});
      await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="rev-summary"] button')].find(x=>/^Skills/.test((x.innerText||'').trim()));if(e)e.click();});await b.settle(300);}
    const want=ALL[geo]?cs.filter(c=>c.n>0).map(c=>[c.side,c.grade]):SOME;let firstBad=[],walkBad=[],lastBad=[],nWalk=0;const say=[];let shot=null;
    for(const [s,g] of want){const key=s+' '+g,L0=ow[key];if(!L0.length){firstBad.push(key+': no such move in this game');continue;}
      await tapCount(key);let m=await look();const W=(k)=>g+' '+k+' of '+L0.length;
      if(!(m.ply===L0[0]&&!m.summary&&m.walk&&m.walk.txt===W(1)))firstBad.push(key+': on ply '+m.ply+' (wanted '+L0[0]+'), the chip '+(m.walk?'"'+m.walk.txt+'"':'absent')+' (wanted "'+W(1)+'")');
      if(!shot&&m.walk){shot={key,m};if(SHOT)await b.page.screenshot({path:SHOT+'/455-'+geo+'-walk.png'}).catch(()=>{});}const went=[m.ply];
      for(let k=1;k<L0.length;k++){if(!m.walk||!m.walk.next||m.walk.next.off){walkBad.push(key+': no arrow to press at '+k+' of '+L0.length);break;}
        if(!(await tapEl(b.page.locator('button[aria-label="'+m.walk.next.name+'"]:visible'),450))){walkBad.push(key+': the arrow named "'+m.walk.next.name+'" could not be tapped');break;}m=await look();went.push(m.ply);if(!m.walk||m.walk.txt!==W(k+1))walkBad.push(key+': step '+(k+1)+' says '+(m.walk?'"'+m.walk.txt+'"':'nothing')+' (wanted "'+W(k+1)+'")');}
      if(!eq(went,L0))walkBad.push(key+': went '+went.join(', ')+' (wanted '+L0.join(', ')+')');nWalk+=went.length;
      if(!(m.walk&&m.walk.next&&m.walk.next.off===true))lastBad.push(key+': the arrow on the last is '+(m.walk&&m.walk.next?'on':'absent'));
      else{const q=m.walk.box;await b.page.mouse.click(q[0]+q[2]-22,q[1]+q[3]/2);await b.settle(350);const z=await look();if(z.ply!==m.ply||!z.walk||z.walk.txt!==m.walk.txt)lastBad.push(key+': a tap on the switched-off arrow went to ply '+z.ply);}
      say.push(key+' '+L0.length);}
    L.say(want.length>0&&firstBad.length===0,P+'TC-RV56b a tap on a count opens the first of its moves and says so beside it ('+want.length+' counts: '+say.join(', ')+')'+(firstBad.length?': '+firstBad.slice(0,4).join('; '):''),firstBad);
    L.say(nWalk>0&&walkBad.length===0,P+'TC-RV56c the arrow goes through exactly that player\'s moves of that grade, in order, counting them ('+nWalk+' moves)'+(walkBad.length?': '+walkBad.slice(0,4).join('; '):''),walkBad);
    L.say(nWalk>0&&lastBad.length===0,P+'TC-RV56c on the last one the arrow is off and a tap on it changes nothing'+(lastBad.length?': '+lastBad.slice(0,4).join('; '):''),lastBad);
    // f and g: the chip itself, on White's Brilliant's first move or the first count that showed one
    {const m=shot&&shot.m,w=m&&m.walk;
      L.say(!!w&&w.texts.length>=2&&w.texts.every(t=>t.in&&t.lines===1&&t.fs>=12)&&!!w.next&&w.next.w>=44-0.5&&w.next.h>=42-0.5&&w.box[3]>=44-0.5&&w.next.owns&&w.over.length===0&&w.inRow&&w.onScreen,P+'TC-RV56f it stands whole in the moves row: '+(w?'"'+w.txt+'" '+w.box[2]+' x '+w.box[3]+' in '+w.row+', words '+w.texts.map(t=>t.t+' '+t.w+' at '+t.fs+'px').join(' and ')+', the arrow '+w.next.w+' x '+w.next.h+(w.over.length?', OVER '+w.over.join(', '):', over nothing'):'no chip was seen'),{walk:w});
      const solid=(c)=>c&&c!=='none'&&!/rgba\([^)]*,\s*0\)/.test(c);
      const tri=w&&w.shapes.find(x=>x.tag==='polygon'&&x.pts===3),bar=w&&w.shapes.find(x=>x.tag==='rect');
      L.say(!!tri&&!solid(tri.fill)&&solid(tri.stroke)&&!!bar&&solid(bar.fill)&&w.shapes.length===2,P+'TC-RV56g the arrow is the next-item symbol, a hollow triangle and a bar: '+(w?w.shapes.map(x=>x.tag+' '+(solid(x.fill)?'solid':'hollow')).join(', '):'no chip was seen'),{shapes:w&&w.shapes});}
    // d: every other way of stepping
    {const key=geo==='kunal761'?'White Best':'White Brilliant';const ends=[];
      const ways=[['a step forward',async()=>b.page.keyboard.press('ArrowRight')],['a step back',async()=>b.page.keyboard.press('ArrowLeft')],
        ['the Next move button',async()=>tapEl(b.page.locator('button[aria-label="Next move"]:visible'),100)],
        ['a tap on the graph',async()=>{const g=await b.page.locator('[data-ct="eval-graph"]:visible').first().boundingBox().catch(()=>null);if(!g)return false;await b.page.mouse.click(g.x+g.width*0.12,g.y+g.height/2);return true;}],
        ['a tap on another move',async()=>{const e=await b.page.evaluate(()=>{const vis=(x)=>{const r=x.getBoundingClientRect();return r.width>0&&r.right>0&&r.left<innerWidth;};const row=document.querySelector('[data-ct="rev-list-row"]:not([data-cur])');if(row&&vis(row)){row.click();return true;}const s=[...document.querySelectorAll('[data-mstrip] [role="button"]')].find(x=>!x.getAttribute('data-cur'));if(s){s.click();return true;}return false;});return e;}],
        ['the star',async()=>tapEl(b.page.locator('button[aria-label^="Next key moment"]:visible'),100)]];
      for(const [name,go] of ways){await tapCount(key);const a=await look();const did=await go();await b.settle(600);const z=await look();if(did===false){ends.push([name,'none here']);continue;}ends.push([name,!a.walk?'NO WALK TO END':z.ply===a.ply?'DID NOT STEP':z.walk?'STILL "'+z.walk.txt+'" on ply '+z.ply:'ended']);}
      const did=ends.filter(e=>e[1]!=='none here');
      L.say(did.length>=3&&did.every(e=>e[1]==='ended'),P+'TC-RV56d any other step ends it: '+ends.map(e=>e.join(' - ')).join('; '),{key,ends});
      // stepping on by hand to the next move of the same grade: it does not come back
      const bk=ow['White Book'];if(bk.length>1){await tapCount('White Book');const a=await look();for(let i=0;i<bk[1]-bk[0];i++){await b.page.keyboard.press('ArrowRight');await b.settle(250);}await b.settle(500);const z=await look();
        for(let i=0;i<bk[1]-bk[0];i++){await b.page.keyboard.press('ArrowLeft');await b.settle(250);}await b.settle(500);const y=await look();
        L.say(!!a.walk&&z.ply===bk[1]&&!z.walk&&y.ply===bk[0]&&!y.walk,P+'TC-RV56d and it stays ended: from White\'s first Book move two steps forward reach the second ('+z.ply+') with no "2 of '+bk.length+'"'+(z.walk?' - but it says "'+z.walk.txt+'"':'')+', and two back the first ('+y.ply+') with no "1 of '+bk.length+'"'+(y.walk?' - but it says "'+y.walk.txt+'"':''),{a:a.walk&&a.walk.txt,z:z.walk&&z.walk.txt,ply:z.ply,y:y.walk&&y.walk.txt,back:y.ply});}}
    // e: the same move with the walk on and reached through the moves list
    {const key='White Brilliant';await tapCount(key);await b.settle(900);const a=await look();await b.page.keyboard.press('ArrowRight');await b.settle(400);await R.goPly(b,ow[key][0]);await b.settle(1200);const z=await look();
      const gr=[+!!z.rows['eval-graph'],+!!a.rows['eval-graph']],has=(v)=>v?'a graph':'none';
      L.say(!!GRAPH[geo]&&eq(gr,GRAPH[geo]),P+'TC-RV56e the graph is where this size has one: '+has(gr[0])+' on the move as it stands, '+has(gr[1])+' while the walk is on'+(GRAPH[geo]?(eq(gr,GRAPH[geo])?'':' - it should be '+GRAPH[geo].map(has).join(' and ')):' - NOTHING IS WRITTEN FOR THIS SIZE'),{gr,want:GRAPH[geo],graph:[z.rows['eval-graph'],a.rows['eval-graph']]});
      const same=ROWS.filter(k=>a.rows[k]&&z.rows[k]),moved=ROWS.filter(k=>!eq(a.rows[k],z.rows[k])).map(k=>k+' '+JSON.stringify(z.rows[k])+' to '+JSON.stringify(a.rows[k]));
      // where the graph shares the slot (568x320) it gives up the width, as the list does in its own row: its top and height hold
      // RE-KEYED batch 18 WB6 (B5, 24 Dec 2026): the column there is 206 beside the full board and the walk would leave the graph 17 to 39 wide, so it steps aside for the walk and is back after it
      const fine=moved.filter(t=>!(/^eval-graph /.test(t)&&geo==='w568h320'&&!a.rows['eval-graph']&&!!z.rows['eval-graph'])&&!(/^eval-graph /.test(t)&&geo==='w568h320'&&a.rows['eval-graph']&&z.rows['eval-graph']&&a.rows['eval-graph'][0]===z.rows['eval-graph'][0]&&a.rows['eval-graph'][1]===z.rows['eval-graph'][1]&&a.rows['eval-graph'][3]===z.rows['eval-graph'][3]));
      L.say(!!a.walk&&!z.walk&&a.ply===z.ply&&same.length>=5&&!!a.rows.board&&fine.length===0,P+'TC-RV56e nothing moves for it: the board ('+(a.rows.board||[]).join(', ')+') and '+(same.length-1)+' rows stand where they do on the same move without it'+(fine.length?' - MOVED: '+fine.join('; '):''),{same,moved,ply:[a.ply,z.ply],walk:[!!a.walk,!!z.walk]});}
    L.say(b.errs.length===0,P+'TC-RV56i zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
    await b.close();
  }
},'455-a-grade-count-steps-through-its-moves');
