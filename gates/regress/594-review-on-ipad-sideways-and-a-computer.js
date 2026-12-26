'use strict';
// GEOMETRY [batch 18 B7, LY40]: the four windows his answer is closed on - 1180x820 (an iPad held sideways), 1366x1024 (the largest iPad sideways), 1440x900 and 1920x1080 (computers) - the first
// of them also from its Home Screen icon (real insets 24 and 20); an iPad held upright (820x1180) for the summary; his phone both ways (375x761 with ct_safe 51,31, R19, and 761x375) and the
// narrowest both ways (320x568, 568x320), which must not change.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: a review of the recorded game (33 half moves, 11 key moments) as his own win with White and as his own loss with Black, so the board stands both ways; its summary; every move of it, by
//   the list; the bubble closed and opened again. NEVER VISITS: the analysis board, a best move's own line in the bubble (gate 501), a review that is still running, a game with no key moment, a
//   game set up from a position, larger system text, the split view of two apps, iOS Safari's own fonts.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; the review is recorded (gates/fixtures/opera-review-cache.json). The three best moves are asked live at each move; no line reads what they say,
// only where they stand.
// gates/regress/594-review-on-ipad-sideways-and-a-computer.js - LY40. TC-LY40a..o. US-R409.
//
// WHY [batch 18, jobs/review-on-ipad-sideways-and-computer-2026-12-23; Kunal's answer A on question 285, 4:18pm ET Wed 23 Dec 2026, 'yes, the graph and the key moments fill the summary, and the
// bubble gets its own place', on the picture the Desk holds for that question]: on an iPad held sideways and a computer more than half of a review's summary was empty; on the moves the white
// bubble covered the opponent's name and the three best moves, a loose line ran beside the board, and the moves stood on the page twice, in a strip and in the list.
//   a  DENOMINATOR the summary, and then the moves, are up
//   b  THE SUMMARY has the game's graph and at least three key moments under the table - a move, its grade, one short sentence - every word whole and 14 points or more, every row 44 tall
//   c  as many of them as the page has room for, the last one whole, and the page does not scroll
//   d  the count over them ("11 in all") is the number the table above gives for those grades, and a tap on it opens the list of them, that many rows long;
//      upright, where the page scrolls and the moves have no list, it opens the rest of the rows in place [RE-KEYED 24 Dec 2026, B46: the second reader's finding 14 - it opened the first one's move,
//      and the six that had no row were named nowhere]
//   e  a tap on a key moment opens that move, whichever row it is
//   f  a tap on the graph opens the move under the finger
//   g  THE MOVES: at every move of the game the white bubble stands under the opponent's bar and over the three best moves and touches neither, nor the graph
//   h  its words are 14 points or more; a sentence too long for its place scrolls inside it and shows that it goes on
//   i  its tail is one short point at the bubble's own left edge, at the height of the square the move went to where the bubble reaches it: no line runs beside the board
//   j  the moves are written once: the list, and no strip
//   k  as he steps through the whole game nothing in the column moves: the best moves, the graph, the list and the buttons stand where they stood, and the board
//   l  the last row ends 12 points over the edge
//   m  its x folds the bubble to one line with the move, which opens it again; the board does not move
//   n  on a phone nothing of it is on the page: the summary has no graph and no key moments, and held sideways the bubble opens over the three best moves (his pick on question 231), the strip there
//   o  zero app errors
//   p  THE ARROW KEYS (finding 9, at 1440x900): on the moves they are Previous and Next; on the analysis board, with two moves tried, they leave the board as it is (the left one threw it, and the tried
//      moves, away with no question); with the menu open they do not step the game behind it (Ask why's box, which this screen has not: gate
//      501 TC-RV64k)
// THE INSTRUMENT. A key moment is a button of the summary with a move number and a grade in it; the count is the words "N in all"; the table's numbers are read by where they stand, under (or
// beside) their grade's name; the bubble is the dialog named "About ..."; the move a row opens is worked out from its own number, not from a mark this job added.
// CT_G594_GEOS narrows a run, CT_G594_BLOCKS=sum,moves too (a part, never the suite); CT_G594_KEEP=<folder> keeps a picture and the readings.
// CONTROL-RECORD: 0b642105 2026-12-26 total=8 red=5 scope=env:CT_G594_GEOS=w1180h820,CT_G594_BLOCKS=sum,trial:39132deb5e49 how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/review-on-ipad-sideways-and-computer-2026-12-23.json, break the-summary-keeps-its-empty-half: the tree before: under the summary's table there is nothing, no graph and no key moments - red: TC-LY40b, TC-LY40c, TC-LY40d, TC-LY40f; each of them passes on the code as it stands (135 of 135 in the checks' own run, k1)
const fs=require('fs'),path=require('path');
const L=require('../lib'),R=require('../drive/review');
const WIDE=['w1180h820','w1366h1024','w1440h900','w1920h1080','w1180h820r'],UP=['w820h1180'],PHONES=['kunal761','w761h375','se','w568h320'],INS={w1180h820r:'24,20'};
const GEOS=(process.env.CT_G594_GEOS||WIDE.concat(UP,PHONES).join(',')).split(',').filter(Boolean),BLOCKS=(process.env.CT_G594_BLOCKS||'sum,moves').split(','),KEEP=process.env.CT_G594_KEEP||'',TAG=process.env.CT_G594_TAG||'';
const KEYS=['Brilliant','Great','Inaccuracy','Miss','Mistake','Blunder'],LEAST=14,FOOT=12;const r1=(v)=>v==null?null:Math.round(v*10)/10;
const VIS="const f=(v)=>Math.round(v*10)/10,cs=(e)=>getComputedStyle(e);const vis=(e)=>{const r=e.getBoundingClientRect();if(!(r.width>=1&&r.height>=1))return false;for(let n=e;n&&n.nodeType===1;n=n.parentElement){const c=cs(n);if(c.display==='none'||c.visibility==='hidden'||c.opacity==='0'||/inset\\(50%\\)/.test(c.clipPath||''))return false;}return true;};const box=(e)=>{const r=e.getBoundingClientRect();return {l:f(r.left),t:f(r.top),r:f(r.right),b:f(r.bottom),w:f(r.width),h:f(r.height)};};const zoomOf=(e)=>{let z=1;for(let n=e;n&&n.nodeType===1;n=n.parentElement){const v=parseFloat(cs(n).zoom);if(v>0)z*=v;}return z;};const env=(side)=>{const e=document.createElement('div');e.style.cssText='position:fixed;left:0;top:0;width:1px;height:env(safe-area-inset-'+side+',0px);visibility:hidden';document.body.appendChild(e);const h=f(e.getBoundingClientRect().height);e.remove();return h;};";
// the summary, in one look: the graph, the key moments, the count over them, the table's numbers, what scrolls
const SUM=new Function(VIS+`
  const pg=[...document.querySelectorAll('div')].filter(e=>cs(e).position==='fixed'&&e.getBoundingClientRect().width>=innerWidth-2&&e.getBoundingClientRect().height>=innerHeight-2&&vis(e)&&/Coach.s take|Accuracy/i.test(e.innerText||''))[0];if(!pg)return null;
  const o={vw:innerWidth,vh:innerHeight,ins:{t:env('top'),b:env('bottom')},rows:[],txt:[]};
  const words=[];{const w=document.createTreeWalker(pg,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=(n.nodeValue||'').replace(/\\s+/g,' ').trim();if(!t||!n.parentElement||n.parentElement.closest('style,script')||!vis(n.parentElement))continue;const g=document.createRange();g.selectNodeContents(n);const r=g.getBoundingClientRect();if(r.width<1)continue;words.push({t,e:n.parentElement,l:r.left,t0:r.top,r:r.right,b:r.bottom,n:[...g.getClientRects()].length});}}
  const all=words.find(x=>/^\\d+ in all/.test(x.t));o.all=all?{n:+/^\\d+/.exec(all.t)[0],...box(all.e.closest('button')||all.e)}:null;
  for(const e of pg.querySelectorAll('button')){if(!vis(e))continue;const t=(e.innerText||'').replace(/\\s+/g,' ').trim(),m=/(\\d+)(\\.\\.\\.|\\u2026|\\.)/.exec(t),g=/\\b(Brilliant|Great|Inaccuracy|Miss|Mistake|Blunder)\\b/.exec(t);if(!m||!g)continue;
    const W=words.filter(x=>e.contains(x.e)),q=e.getBoundingClientRect(),z=zoomOf(e);const say=W.filter(x=>x.t.length>=10||/\\s/.test(x.t)).sort((a,b)=>b.t.length-a.t.length)[0];
    o.rows.push({tx:t,no:+m[1],black:m[2]!=='.',grade:g[1],...box(e),fs:Math.min(...W.filter(x=>/[\\p{L}\\p{N}]/u.test(x.t)).map(x=>parseFloat(cs(x.e).fontSize)*zoomOf(x.e))),say:say?say.t:'',out:W.filter(x=>x.r>q.right+0.6||x.l<q.left-0.6||x.b>q.bottom+0.6||x.t0<q.top-0.6||(x.e.scrollWidth>x.e.clientWidth+1&&cs(x.e).overflowX!=='visible')).map(x=>x.t),over:e.scrollHeight-e.clientHeight,z:Math.round(z*1000)/1000});}
  {const e=[...pg.querySelectorAll('[role="img"]')].find(x=>/^Evaluation graph/.test(x.getAttribute('aria-label')||'')&&vis(x));o.graph=e?box(e):null;}
  o.scr=[pg,...pg.querySelectorAll('*')].filter(e=>e.clientHeight>60&&(e===pg||/auto|scroll/.test(cs(e).overflowY))).map(e=>e.scrollHeight-e.clientHeight).filter(v=>v>1);
  // the table: a grade's name, and the numbers in line with it - under it where the table is wide, beside it where it is a list
  const nums=words.filter(x=>/^\\d+$/.test(x.t)&&!o.rows.some(k=>k.t<=x.t0+0.5&&x.b<=k.b+0.5));o.table={};
  const lab=(k)=>words.filter(x=>x.t===k&&!x.e.closest('button[aria-label*="Open this move"]')&&!(x.e.closest('button')&&/\\d+(\\.|\\u2026)/.test(x.e.closest('button').innerText||''))).sort((a,b)=>a.t0-b.t0)[0];
  const A=lab('Brilliant'),B=lab('Great'),flat=!!A&&!!B&&Math.abs(A.t0-B.t0)<4;for(const k of ['Brilliant','Great','Inaccuracy','Miss','Mistake','Blunder']){const x=lab(k);if(!x)continue;const c=(x.l+x.r)/2,y=(x.t0+x.b)/2;const z=nums.filter(v=>flat?(Math.abs((v.l+v.r)/2-c)<=16&&v.t0>x.t0&&v.t0<x.t0+170):(Math.abs((v.t0+v.b)/2-y)<=9&&v.l>x.r));o.table[k]=z.map(v=>+v.t);}
  o.start=(()=>{const e=[...pg.querySelectorAll('button')].find(x=>/^Start review/.test((x.innerText||'').trim())&&vis(x));return e?box(e):null;})();
  return o;`);
// the moves page, in one look
const MOV=new Function(VIS+`
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\\(8,/.test(d.style.gridTemplateColumns||'')&&cs(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const q=(s)=>{const e=[...document.querySelectorAll(s)].find(vis);return e||null;},bx=(e)=>e?box(e):null;const X=g?g.getBoundingClientRect().right-1:0;
  const cmp=document.querySelector('[data-ct="rev-compact"]');const o={vw:innerWidth,vh:innerHeight,ins:{t:env('top'),b:env('bottom')},board:bx(g),ply:cmp?+cmp.getAttribute('data-ply'):null,plies:cmp?+cmp.getAttribute('data-plies'):null};
  o.bar=bx(q('[data-ct="pbar-top"]'));const b=[...document.querySelectorAll('[role="dialog"]')].find(e=>/^About /.test(e.getAttribute('aria-label')||'')&&vis(e));
  if(b){const K=[...b.children].filter(e=>e.tagName==='DIV'&&!e.getAttribute('aria-hidden')),t=K[1]||null,tail=b.querySelector('svg[aria-hidden]');const P=tail?[...tail.querySelectorAll('polygon,rect,path')].map(e=>{const r=e.getBoundingClientRect();return {tag:e.tagName.toLowerCase(),l:f(r.left),t:f(r.top),r:f(r.right),b:f(r.bottom)};}):[];
    let tip=null;{const e=tail&&tail.querySelector('polygon');if(e){const pts=(e.getAttribute('points')||'').trim().split(/\\s+/).map(s=>s.split(',').map(Number)).filter(a=>a.length===2);const m=pts.sort((a,c)=>a[0]-c[0])[0],s=tail.getBoundingClientRect();if(m)tip=f(s.top+m[1]);}}
    o.bub=Object.assign(box(b),{head:(K[0]&&K[0].innerText||'').replace(/\\s+/g,' ').trim(),say:t?(t.innerText||'').replace(/\\s+/g,' ').trim():'',fs:t?parseFloat(cs(t).fontSize):0,sh:t?t.scrollHeight:0,ch:t?t.clientHeight:0,scrolls:t?/auto|scroll/.test(cs(t).overflowY):false,fade:[...b.children].some(e=>e.getAttribute('aria-hidden')==='true'&&/gradient/.test(cs(e).backgroundImage)&&vis(e)),tail:P,tip});}
  else o.bub=null;
  {const c=[...document.querySelectorAll('[data-ct="rev-line-card"]')].filter(vis).map(box);o.cards=c.length?{n:c.length,l:Math.min(...c.map(x=>x.l)),t:Math.min(...c.map(x=>x.t)),r:Math.max(...c.map(x=>x.r)),b:Math.max(...c.map(x=>x.b))}:null;}
  {const e=[...document.querySelectorAll('[data-ct="eval-graph"],[role="img"]')].find(x=>(x.getAttribute('data-ct')==='eval-graph'||/^Evaluation/.test(x.getAttribute('aria-label')||''))&&vis(x)&&x.getBoundingClientRect().left>=X-2);o.graph=bx(e);}
  const L=[...document.querySelectorAll('[data-ct="rev-list-row"]')].filter(e=>e.getBoundingClientRect().width>1);if(L.length){let s=L[0].parentElement;while(s&&!/auto|scroll/.test(cs(s).overflowY))s=s.parentElement;const c=L.find(e=>e.getAttribute('data-cur')==='1');o.list={n:L.length,...(s?box(s):{}),cur:c?(c.innerText||'').replace(/\\s+/g,' ').trim().slice(0,60):null};}else o.list=null;
  o.strip=[...document.querySelectorAll('[data-mstrip]')].filter(vis).map(box);
  const B=[...document.querySelectorAll('button')].filter(e=>vis(e)&&!(g&&g.contains(e))&&e.getBoundingClientRect().left>=X-2),low=B.length?Math.max(...B.map(e=>e.getBoundingClientRect().bottom)):0;o.last=B.filter(e=>e.getBoundingClientRect().bottom>=low-2).map(e=>Object.assign(box(e),{n:(e.getAttribute('aria-label')||e.innerText||'').trim().slice(0,30)}));
  {const e=[...document.querySelectorAll('[role="button"]')].find(x=>/^Why /.test(x.getAttribute('aria-label')||'')&&vis(x));o.line=e?Object.assign(box(e),{n:e.getAttribute('aria-label')}):null;}
  const root=document.getElementById('root');o.over=root.scrollHeight-root.clientHeight;return o;`);
// every move of the game, tapped in the list one after the other; what stands where after each
const WALK=new Function('src',`const MOV=new Function(src);return (async()=>{const out=[];const fr=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const N=+document.querySelector('[data-ct="rev-compact"]').getAttribute('data-plies');
  for(let p=1;p<=N;p++){const e=document.querySelector('[data-ct="rev-list-row"][data-ply="'+p+'"]');if(!e){out.push(null);continue;}e.click();await fr();await new Promise(r=>setTimeout(r,60));await fr();out.push(MOV());}return out;})();`);
const body=(fn)=>{const s=fn.toString();return s.slice(s.indexOf('{')+1,s.lastIndexOf('}'));};
const sqOf=(row)=>{const t=String(row||'').replace(/^\d+(\.\.\.|\u2026|\.)\s*/,'').split(' ')[0];if(/^O-O-O/.test(t))return 'c';if(/^O-O/.test(t))return 'g';const m=[...t.matchAll(/[a-h][1-8]/g)];return m.length?m[m.length-1][0]:null;};
const same=(L0)=>L0.length?r1(Math.max(...L0)-Math.min(...L0)):null;
const own=(x)=>R.ownStore(Object.assign({ct_evalcache:R.ownCache()},x||{}));
const plyOf=(r)=>2*r.no-(r.black?0:1);
// the lines about the moves, on a game walked from its first move to its last (w: one reading of the page after each)
function walked(TT,w,black){
  if(!L.say(w.length===33&&w.every((x,i)=>x.ply===i+1&&x.bar&&(x.cards||i===w.length-1)&&x.graph&&x.list&&x.board),TT+'a DENOMINATOR the moves are up: '+w.length+' half moves walked by the list, each with the opponent\'s bar, the best moves, the graph and the list',w.find((x,i)=>!(x.ply===i+1&&x.bar&&x.cards&&x.graph&&x.list&&x.board))))return false;   // the game ends in mate: after the last move there is no best move to show, a line of words stands there
  const B=w.filter(x=>x.bub&&x.bub.say),bad=B.filter(x=>!(x.bub.t>=x.bar.b-0.5&&(!x.cards||x.bub.b<=x.cards.t+0.5)&&x.bub.b<=x.graph.t+0.5&&x.bub.l>=x.board.r-0.5&&x.bub.r<=x.vw+0.5));const long=B.filter(x=>x.cards).sort((p,q)=>q.bub.say.length-p.bub.say.length)[0];
  L.say(B.length>=30&&!bad.length,TT+'g on '+B.length+' moves with a sentence the bubble meets neither the opponent\'s bar nor the best moves nor the graph; the longest sentence has '+(long?long.bub.say.length:0)+' letters, its bubble '+(long?long.bub.t+' to '+long.bub.b:'-')+' between '+(long?long.bar.b+' and '+long.cards.t:'-'),bad.slice(0,3).map(x=>({ply:x.ply,bub:[x.bub.t,x.bub.b],bar:x.bar.b,cards:x.cards&&x.cards.t})));
  const cut=B.filter(x=>x.bub.sh>x.bub.ch+1),mute=cut.filter(x=>!x.bub.scrolls||!x.bub.fade||x.bub.ch<44);
  L.say(B.every(x=>x.bub.fs>=LEAST)&&!mute.length,TT+'h its words are '+[...new Set(B.map(x=>x.bub.fs))].join('/')+' points, '+cut.length+' of '+B.length+' sentences are longer than its place and scroll, each showing that it goes on',mute.slice(0,3).map(x=>({ply:x.ply,sh:x.bub.sh,ch:x.bub.ch,fade:x.bub.fade})));
  // i: the square a move went to, from its own words in the list; Black below turns the board round
  const tail=B.map(x=>{const s=sqOf(x.list.cur);if(!s)return null;const rank=s.length===2?+s[1]:(x.ply%2?1:8),row=black?rank-1:8-rank,y=x.board.t+(row+0.5)*(x.board.b-x.board.t)/8,P=x.bub.tail,top=Math.min(...P.map(p=>p.t)),bot=Math.max(...P.map(p=>p.b)),left=Math.min(...P.map(p=>p.l));const inside=y>=x.bub.t+9&&y<=x.bub.b-9;
    return {ply:x.ply,s,y:r1(y),tip:x.bub.tip,short:P.length===1&&bot-top<=46&&top>=x.bub.t-1&&bot<=x.bub.b+1,off:left<x.board.r-1,at:inside?Math.abs(x.bub.tip-y)<=1.5:(y<x.bub.t+9?x.bub.tip<=x.bub.t+12:x.bub.tip>=x.bub.b-12)};}).filter(Boolean),t0=tail.filter(x=>!x.short||x.off||!x.at);
  L.say(tail.length>=28&&!t0.length,TT+'i its tail is one short point at the bubble\'s edge on '+tail.length+' moves, at the square\'s height or at the end nearer to it',t0.slice(0,4));
  L.say(w.every(x=>!x.strip.length&&x.list.n===33),TT+'j the moves are written once: a list of 33, no strip',w.filter(x=>x.strip.length).slice(0,2).map(x=>x.strip));
  const st=['cards','graph','list'].map(k=>[k,same(w.filter(x=>x[k]).map(x=>x[k].t)),same(w.filter(x=>x[k]).map(x=>x[k].b))]).concat([['buttons',same(w.map(x=>Math.min(...x.last.map(y=>y.t)))),same(w.map(x=>Math.max(...x.last.map(y=>y.b))))],['board',same(w.map(x=>x.board.t)),same(w.map(x=>x.board.b-x.board.t))]]);
  L.say(st.every(x=>x[1]<=0.6&&x[2]<=0.6),TT+'k as the game is stepped through nothing moves: '+st.map(x=>x[0]+' '+x[1]+'/'+x[2]).join(', '),st);
  const foot=Math.max(FOOT,w[0].ins.b+4),e0=w[0].vh-Math.max(...w[0].last.map(x=>x.b));L.say(w[0].last.length>=4/* the steps alone where the column is as narrow as at 1366 by 1024, with the other three over them */&&Math.abs(e0-foot)<=1&&w[0].over<=1,TT+'l the last row ends '+r1(e0)+' over the edge ('+foot+'), and nothing scrolls',w[0].last);
  return true;}
module.exports={SUM,MOV,WALK,own,walked};
if(require.main===module)L.run(async()=>{if(GEOS.length<WIDE.length+UP.length+PHONES.length||BLOCKS.length<2)L.note('CT_G594_*: '+GEOS.join(',')+' '+BLOCKS.join(',')+' - a part, never the suite');
  for(const geo of GEOS){const real=/r$/.test(geo),wide=WIDE.includes(geo),up=UP.includes(geo),phone=PHONES.includes(geo),T=geo+': TC-LY40';
    const b=await L.launch(L.geoOpts(Object.assign({geo:real?geo.slice(0,-1):geo,name:'g594-'+geo,dev:false,store:own()},INS[geo]?{realInsets:INS[geo]}:{})));await b.open();
    const keep=async(k,o)=>{if(!KEEP)return;try{fs.mkdirSync(KEEP,{recursive:true});await b.page.screenshot({path:path.join(KEEP,TAG+geo+'-'+k+'.png')});fs.writeFileSync(path.join(KEEP,TAG+geo+'-'+k+'.json'),JSON.stringify(o));}catch(e){}};
    const sum=async(id)=>{b._ctReview=null;await R.openOwn(b,id,{as:'opera'});await b.settle(700);return b.page.evaluate(SUM);};
    const tap=async(q,fx)=>{await b.page.mouse.click(q.l+(q.r-q.l)*(fx==null?0.5:fx),(q.t+q.b)/2);await b.settle(700);return b.page.evaluate(MOV);};
    // upright the key moments come after today's summary: brought into view as a finger would, by the page's own scroller
    const bring=async(re)=>{await b.page.evaluate((src)=>{const re=new RegExp(src);const e=[...document.querySelectorAll('button,[role="img"]')].find(x=>re.test((x.getAttribute('aria-label')||'')+' '+(x.innerText||'').replace(/\s+/g,' '))&&x.getBoundingClientRect().width>1);let s=e&&e.parentElement;while(s&&!(/auto|scroll/.test(getComputedStyle(s).overflowY)&&s.scrollHeight>s.clientHeight+1))s=s.parentElement;if(e&&s)s.scrollTop+=e.getBoundingClientRect().top-innerHeight*0.4;},re.source);await b.settle(250);return b.page.evaluate(SUM);};
    try{
    if(BLOCKS.includes('sum')){let s=await sum('wonW');await keep('summary',s);
      if(phone){L.say(!!s&&!s.all&&!s.graph&&!s.rows.length&&!!s.start,T+'n the summary is the phone\'s: no graph in it, no key moments',s&&{all:s.all,graph:s.graph,rows:s.rows.length});}
      else if(L.say(!!s&&!!s.start&&KEYS.every(k=>s.table[k]&&s.table[k].length===2),T+'a DENOMINATOR the summary is up, its table read: '+(s?KEYS.map(k=>k+' '+(s.table[k]||[]).join('+')).join(', '):'nothing'),s&&s.table)){
        const want=KEYS.reduce((a,k)=>a+s.table[k][0]+s.table[k][1],0);
        L.say(!!s.graph&&s.graph.w>=Math.min(440,s.vw*0.5)&&s.graph.h>=100&&s.rows.length>=3&&s.rows.every(r=>r.say.length>=10&&!/^(?:A|Your opponent.s|White.s|Black.s) (?:small slip|mistake|blunder)\.$/.test(r.say)/* beside its grade that says nothing: 39 of 92 slips of the audit's six games read so (the second reader's finding 6; TC-RV81s reads them all in node) */&&!r.out.length&&r.fs>=LEAST-0.05&&r.h>=43.9&&r.over<=1),T+'b under its table stand the graph ('+(s.graph?s.graph.w+' by '+s.graph.h:'none')+') and '+s.rows.length+' key moments, each a move, its grade and one sentence, whole: '+s.rows.slice(0,3).map(r=>r.tx).join(' / '),s.rows.map(r=>[r.tx,r.h,r.fs,r.out]));
        if(wide){const lastR=s.rows[s.rows.length-1],foot=s.vh-Math.max(8,s.ins.b);const free=lastR?foot-lastR.b:0;L.say(!!lastR&&lastR.b<=foot+0.5&&(s.rows.length===want||free<=s.rows[0].h+30)&&!s.scr.length,T+'c as many as there is room for: '+s.rows.length+' of '+want+', the last ends '+r1(s.vh-(lastR?lastR.b:0))+' over the edge, and the page does not scroll',{scr:s.scr,free});}
        L.say(!!s.all&&s.all.n===want&&want>0,T+'d the count over them says '+(s.all?s.all.n:'nothing')+', and the table has '+want+' moves of those grades',s.table);
        // e: the first, one between and the last row that shows
        const pick=[...new Set([0,Math.floor(s.rows.length/2),s.rows.length-1])].filter(i=>i>=0&&s.rows[i]);
        for(const i of pick){let r=s.rows[i];const key=r.no+(r.black?'(\\.\\.\\.|\u2026)':'\\.')+' ';if(up){const s2=await bring(new RegExp(key+'.*'+r.grade));r=s2.rows.find(x=>x.no===r.no&&x.black===r.black)||r;}
          const m=await tap(r);L.say(!!m&&m.ply===plyOf(r),T+'e a tap on "'+r.tx.slice(0,40)+'" opens that move (half move '+(m&&m.ply)+' of '+(m&&m.plies)+')',m&&{ply:m.ply,want:plyOf(r),cur:m.list&&m.list.cur});s=await sum('wonW');}
        // f: the graph, at a quarter and at three quarters of it
        for(const fx of [0.27,0.74]){if(up)s=await bring(/^Evaluation graph/);const m=s.graph?await tap(s.graph,fx):null,w=m?fx*m.plies:0;L.say(!!m&&Math.abs(m.ply-w)<=1.1,T+'f a tap at '+Math.round(fx*100)+' percent of the graph opens half move '+(m&&m.ply)+' of '+(m&&m.plies),m&&{ply:m.ply,w});s=await sum('wonW');}
        if(up)s=await bring(/ in all/);if(s.all){const m=await tap(s.all),s4=up?await b.page.evaluate(SUM):null;if(wide)L.say(!!m&&!!m.list&&m.list.n===want,T+'d a tap on the count opens the list of them: '+(m&&m.list?m.list.n:'no')+' rows',m&&m.list);else L.say(s.rows.length<want&&!!s4&&s4.rows.length===want&&new Set(s4.rows.map(r=>r.tx)).size===want&&s4.rows.every(r=>!r.out.length&&r.h>=43.9)&&!!s4.all&&s4.all.n===want,T+'d upright a tap on the count opens the rest of them under the '+s.rows.length+' that stood there: '+(s4?s4.rows.length:'no')+' rows of '+want+', the summary still up',s4&&s4.rows.map(r=>r.tx.slice(0,30)));
          await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-list-all"]');if(e)e.click();});await b.settle(300);}}}
    if(BLOCKS.includes('moves')&&wide){for(const id of (geo==='w1180h820'?['wonW','lostB']:['wonW'])){const black=id==='lostB',TT=T+(black?' as Black ':' ');await sum(id);await R.startReview(b);await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-list-all"]');if(e)e.click();});await b.settle(400);
        const w=(await b.page.evaluate(([src,mv])=>new Function('src',src)(mv),[body(WALK),body(MOV)])).filter(Boolean);await keep(id+'-moves',w);
        if(!walked(TT,w,black))continue;
        /* the walk ends on the mate, which has no best moves: m is read at 10.Nxb5, a move in the middle of the game */
        if(!black){await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rev-list-row"][data-ply="19"]');if(e)e.click();});await b.settle(700);const x0=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[role="dialog"]')].find(x=>/^About /.test(x.getAttribute('aria-label')||''));const c=e&&[...e.querySelectorAll('button')].find(x=>/^\u00d7$/.test((x.innerText||'').trim()));if(!c)return null;const q=c.getBoundingClientRect();return {l:q.left,t:q.top,r:q.right,b:q.bottom};});
          const m0=await b.page.evaluate(MOV),m1=x0?await tap(x0):null;await keep('closed',m1);const m2=m1&&m1.line?await tap(m1.line):null;
          L.say(!!m1&&!m1.bub&&!!m1.line&&!!m0.bub&&!!m0.cards&&!!m1.cards&&m1.cards.t<=m0.cards.t+0.5&&m1.board.t===m0.board.t&&m1.board.w===m0.board.w,TT+'m its x folds the bubble to one line ("'+(m1&&m1.line&&m1.line.n)+'") and the board does not move',m1&&{line:m1.line,cards:[m0.cards.t,m1.cards.t]});
          L.say(!!m2&&!!m2.bub&&m2.bub.head===m0.bub.head,TT+'m a tap on that line opens it again',m2&&{bub:m2.bub&&m2.bub.head});}
        if(!black&&geo==='w1440h900'){const key=async(k)=>{await b.page.keyboard.press(k);await b.settle(450);},st=()=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&getComputedStyle(d).visibility!=='hidden').sort((x,y)=>y.getBoundingClientRect().width-x.getBoundingClientRect().width)[0],c=document.querySelector('[data-ct="rev-compact"]');
              return {ply:c?+c.getAttribute('data-ply'):null,ana:[...document.querySelectorAll('button')].some(x=>/Exit analysis$|\u2715 Exit$/.test((x.innerText||'').trim())&&x.getBoundingClientRect().width>1),men:[...g.children].slice(0,64).map(k=>{const i=k.querySelector('img');return i?(i.getAttribute('src')||'').slice(-16):'.';}).join('|')};});
          await R.goPly(b,8);await b.settle(300);const k0=await st();await key('ArrowRight');const k1=await st();await key('ArrowLeft');const k2=await st();
          L.say(k0.ply===8&&k1.ply===9&&k2.ply===8,TT+'p on the moves the arrow keys step: '+[k0,k1,k2].map(x=>x.ply).join(', '),{});
          await b.page.locator('button[aria-label="Analyze this position"]').first().click();await b.settle(400);await b.move('a2','a3',300);await b.move('a7','a6',300);const a0=await st();await key('ArrowLeft');const a1=await st();await key('ArrowRight');const a2=await st();
          L.say(a0.ana&&a0.men!==k0.men&&a1.ana&&a2.ana&&a1.men===a0.men&&a2.men===a0.men,TT+'p on the analysis board, two moves tried: after the left key the board is '+(a1.ana?'':'NOT ')+'the analysis board'+(a1.men===a0.men?' with both moves on it':', the two moves GONE')+', and after the right one',{a1:a1.ana,a2:a2.ana});
          await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].filter(x=>/Exit analysis$|\u2715 Exit$/.test((x.innerText||'').trim())&&x.getBoundingClientRect().width>1).pop();if(e)e.click();});await b.settle(400);const s0=await st();
          await b.page.locator('button[aria-label="Menu and settings"]').last().click();await b.settle(500);await key('ArrowRight');const s1=await st(),mn=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="menu-sheet"]')].some(e=>e.getBoundingClientRect().width>1));await b.page.keyboard.press('Escape');await b.settle(400);await key('ArrowRight');const s2=await st();
          L.say(mn&&s0.ply===8&&s1.ply===8&&s2.ply===9,TT+'p with the menu open the right key does not step the game behind it, and closed it does: '+[s0,s1,s2].map(x=>x.ply).join(', '),{mn});}}}
    if(BLOCKS.includes('moves')&&phone){await sum('wonW');await R.startReview(b);const side=/^w/.test(geo);const seen=[];for(const p of [10,15,24,31]){await R.goPly(b,p);await b.settle(500);seen.push(await b.page.evaluate(MOV));}await keep('moves',seen);
      L.say(seen.every(x=>!x.list)&&seen.some(x=>x.strip.length>0||geo==='w568h320'),T+'n the moves stand in the strip there, and no list',seen.map(x=>[x.ply,x.strip.length,!!x.list]));
      if(side){const ov=seen.filter(x=>x.bub&&x.cards&&x.bub.b>x.cards.t+4);L.say(ov.length>0,T+'n and the bubble opens over the three best moves, as he picked for a phone ('+ov.length+' of the 4 moves read)',seen.map(x=>x.bub&&x.cards?[x.ply,x.bub.t,x.bub.b,x.cards.t]:[x.ply,null]));}}
    }catch(e){L.say(false,T+'a the page could be read to the end ('+String(e&&e.message||e).split('\n')[0].slice(0,200)+')');}
    L.say(b.errs.length===0,T+'o no app error',b.errs.slice(0,3));await b.close();}
},'G594');
