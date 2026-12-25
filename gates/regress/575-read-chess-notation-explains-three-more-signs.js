'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no engine is used here (Discover, the notation page and a lesson's first card); ct_pool '3' keeps the review's workers off.
// gates/regress/575-read-chess-notation-explains-three-more-signs.js - THE NOTATION PAGE EXPLAINS THE DOTS, THE MARKS AND THE TWO LETTERS; THE BEST KNOWN LESSONS OPEN IN PLAIN WORDS; AND A
// FIRST CARD SAYS WHERE ITS CODES ARE EXPLAINED. TC-LS39a..m, US-R390.
//
// WHY [#557 batch 18 B9, LS39; jobs/read-chess-notation-explains-three-more-signs-2026-12-23; the second app audit's B2-13 and B4-10, each checked by a second agent; Kunal's "Go",
// Wed 23 Dec 2026]: the Symbols tab left out the three dots of a Black move (in 123 lessons), the marks ! and ? on a move, and the letter that says which piece goes (Nbd2). First cards
// are written in move codes, and nothing on them said where to learn those.
// WHAT IT READS: lessons.js in node (CT_LESSONS names another copy, for a control) and the bundle under test (CT_APP) in a browser. The page is read by its words: a row is a sign in the
// fixed-width face with its words beside it; the box that scrolls is the nearest thing round a row that a finger can scroll.
// A MOVE CODE, here: a square (e4), a move (Nf3, exd5, O-O), a move's number (1.e4, 5...), or the three dots before one. "The c-pawn" and "the f-file" are words.
// GEOMETRY: his phone (kunal761, R19), 320x568 (se), an iPad upright (820x1180), and sideways his phone with its real insets (812x375, 0,21,47,47) and 568x320.
//  node, no browser:
//  (a) the test for a move code finds every one of a list of codes and none in a list of plain phrases;
//  (b) DENOMINATOR the 21 best known lessons are found by name; none of their first paragraphs holds a move code;
//  (c) and each keeps its codes in "What we're trying to do" (the plan);
//  at each size, in a browser:
//  (d) PRECONDITION the page opens from its tile and Symbols shows ten signs; the three new ones are among them, each with an example, and their words are whole and 14 points;
//  (e) where the list is taller than the room it scrolls in a box of its own: at rest its foot fades, at its end the fade is gone and the last answer is whole on the screen; where it fits
//      there is no fade. Back, the menu and the tabs do not move while it scrolls, and the page itself does not scroll;
//  (f) at the list's end the quiz stands still: answered, its three answers are where they were and Next is on the screen, whole, under a finger;
//  (g) on a phone that has never opened the page, the Italian Game's first card ends in "New to these codes? Two minutes here": one line, under the card's main button, 44 to a finger, inside
//      the card, no word under 12 points;
//  (h) a tap opens the notation page over the lesson, laid out as it is from Discover: the same board, box for box;
//  (i) its Back leads back to the same card, whose line is gone; the moves have not started; on his phone the browser's Back does the same;
//  (j) no first card shows it again: not another lesson's, and not after a fresh load of the app;
//  (k) nor on a phone where the page was opened from Discover before any lesson;
//  (l) a first card with no code on it (King & Queen Mate) never has it;
//  (m) zero app errors.
// CT_G575_CELLS=<a,b> runs some sizes; CT_G575_ONLY=node runs the node lines alone (a subset is never the whole gate). CT_G575_SHOT=<path prefix> takes pictures.
// CONTROLS: gates/pairs/jobs/read-chess-notation-explains-three-more-signs-2026-12-23.json.
// KNOW ITS LIMIT: whether a sentence is plain, and true, is read by people; this gate reads that no code is in it. The headless face is wider than his phone's, so a line that fits here fits there.
// CONTROL-RECORD: 85130d28 2026-12-24 total=4 red=1 scope=env:CT_G575_ONLY=node how=THE PAIRS BREAK 575-the-italian-games-card-is-in-codes-again applied to the tree, the lines that need no browser: TC-LS39b red; the same lines on the tree as it stands all pass. The browser lines have no record yet: no browser has run them
const fs=require('fs'),path=require('path');const L=require('../lib');const D=require('../drive/lesson');
const TC='TC-LS39',ROOT=path.resolve(__dirname,'..','..'),LES=process.env.CT_LESSONS||path.join(ROOT,'lessons.js');
const CELLS=[{tag:'kunal761',back:true,all:true},{tag:'se',all:true},{tag:'w820h1180'},{tag:'w812h375-insets',geo:'w812h375',ins:'0,21,47,47',all:true},{tag:'w568h320'}];
const ONLY=(process.env.CT_G575_CELLS||'').split(',').filter(Boolean),NODE=process.env.CT_G575_ONLY==='node',SHOT=process.env.CT_G575_SHOT||'';
const BEST=['Italian Game','Ruy López (Spanish)','Scotch Game','Vienna Game','Four Knights Game','Queen\'s Gambit','London System','English Opening','Réti Opening','Sicilian Defense','French Defense','Caro-Kann Defense',
  'Scandinavian Defense','Petroff (Russian) Defense','King\'s Indian Defense','Nimzo-Indian Defense','Queen\'s Gambit Declined','Slav Defense','King\'s Gambit','Scholar\'s Mate','Fried Liver Attack'];
const CODE=/\b[a-h][1-8]\b|\b[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|\b[a-h]x[a-h][1-8]|\bO-O\b|\b0-0\b|\b\d{1,2}\s?\.(?:\s?\.\.)?\s?(?=[KQRBNa-hO])|\b\d{1,2}\s?\u2026|(?:\u2026|\.\.\.)\s?(?=[KQRBNO]|[a-h][1-8x])/;
const LINE=/^New to these codes\? Two minutes here$/;
// the three new signs: the sign, and what its words must hold - the meaning in plain words and an example of it
const NEW=[{name:'the three dots',sign:/^(\u2026|\.\.\.)$/,mean:/Black/,ex:/(\u2026|\.\.\.)N[a-h][1-8]/},{name:'the marks on a move',sign:/^! ?\?$/,mean:/good[\s\S]*mistake/,ex:/[a-h][1-8]!(?!\?)[\s\S]*[a-h][1-8]\?/},{name:'which piece goes',sign:/^N[a-h][a-h][1-8]$/,mean:/from the [a-h]-file/,ex:/[a-h][1-8]/}];
const OLD=['x','+','#','O-O','O-O-O','=Q','e.p.'];
const sameBox=(a,b)=>!!a&&!!b&&['x','y','w','h'].every(k=>Math.abs(a[k]-b[k])<=0.5);const r1=x=>Math.round(x*10)/10;const box=a=>a?r1(a.x)+','+r1(a.y)+' '+r1(a.w)+'x'+r1(a.h):'no board';
// ════════ what is on the screen ════════
const PAGE=(b)=>b.page.evaluate(()=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim(),r=x=>Math.round(x*10)/10;const R=e=>{const q=e.getBoundingClientRect();return {l:r(q.left),t:r(q.top),r:r(q.right),b:r(q.bottom),w:r(q.width),h:r(q.height)};};
  const met=e=>{const q=e.getBoundingClientRect();return [q.top+2,q.top+q.height/2,q.bottom-2].every(y=>{const h=document.elementFromPoint(q.left+q.width/2,y);return !!h&&(h===e||e.contains(h));});};
  const vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1;};const last=re=>[...document.querySelectorAll('button')].filter(e=>vis(e)&&re.test(norm(e.innerText)||e.getAttribute('aria-label')||'')).pop();
  const rows=[...document.querySelectorAll('span')].filter(e=>vis(e)&&e.children.length===0&&/monospace/.test(getComputedStyle(e).fontFamily)&&e.nextElementSibling).map(e=>{const d=e.nextElementSibling,q=R(d),p=e.parentElement.getBoundingClientRect();const g=document.createRange();g.selectNodeContents(d);const k=g.getBoundingClientRect();
    return {sign:norm(e.textContent),words:norm(d.textContent),fs:parseFloat(getComputedStyle(d).fontSize),sfs:parseFloat(getComputedStyle(e).fontSize),box:q,ink:{l:r(k.left),r:r(k.right),t:r(k.top),b:r(k.bottom)},signIn:e.scrollWidth<=e.clientWidth+1||e.getBoundingClientRect().right<=d.getBoundingClientRect().left+0.5,inRow:k.top>=p.top-0.5&&k.bottom<=p.bottom+0.5};});
  let sc=null;if(rows.length){const f=[...document.querySelectorAll('span')].find(e=>vis(e)&&e.children.length===0&&/monospace/.test(getComputedStyle(e).fontFamily)&&e.nextElementSibling);for(let p=f.parentElement;p&&p.id!=='root';p=p.parentElement)if(/auto|scroll/.test(getComputedStyle(p).overflowY)){sc=p;break;}}
  const st=sc?getComputedStyle(sc):null,mask=st?(st.webkitMaskImage||st.maskImage||'none'):'none';const root=document.getElementById('root');
  const q=[...document.querySelectorAll('div')].filter(e=>vis(e)&&/^What does \S+ mean\?$/.test(norm(e.innerText))).pop();const ans=q?[...q.parentElement.querySelectorAll('button')].map(e=>({x:norm(e.innerText),...R(e),met:met(e)})):[];
  const title=[...document.querySelectorAll('div')].filter(e=>vis(e)&&e.children.length===0&&/^Notation$/.test(norm(e.textContent))).length;
  const top=['Back','Menu and settings','Squares','Pieces','Symbols'].map(k=>{const e=last(new RegExp('^(\\u2039 )?'+k+'$|'+(k==='Menu and settings'?'^\\u2630$':'^$x')));return e?{k,...R(e),met:met(e)}:null;});
  return {rows,scroller:sc?{...R(sc),sh:sc.scrollHeight,ch:sc.clientHeight,st:r(sc.scrollTop),faded:/gradient/.test(mask)}:null,root:root?[root.scrollHeight,root.clientHeight,r(root.scrollTop)]:null,q:q?norm(q.innerText):null,ans,title,top,vw:innerWidth,vh:innerHeight};});
const toEnd=(b)=>b.page.evaluate(()=>{const f=[...document.querySelectorAll('span')].find(e=>e.getBoundingClientRect().width>1&&e.children.length===0&&/monospace/.test(getComputedStyle(e).fontFamily)&&e.nextElementSibling);const out=[];const go=(p)=>{for(;p&&p.id!=='root';p=p.parentElement)if(/auto|scroll/.test(getComputedStyle(p).overflowY)&&p.scrollHeight>p.clientHeight+1){p.scrollTop=p.scrollHeight;out.push(p.scrollTop);return;}};if(f)go(f.parentElement);
  const q=[...document.querySelectorAll('div')].filter(e=>e.getBoundingClientRect().width>1&&/^What does \S+ mean\?$/.test((e.innerText||'').replace(/\s+/g,' ').trim())).pop();if(q)go(q.parentElement);return out;});
const press=(b,re)=>b.page.evaluate((src)=>{const re=new RegExp(src);const e=[...document.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();return r.width>1&&r.height>1&&re.test((x.innerText||'').replace(/\s+/g,' ').trim()||x.getAttribute('aria-label')||'');}).pop();if(!e)return null;const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};},re.source).then(async p=>{if(!p)return false;await b.page.mouse.click(p.x,p.y);await b.settle(550);return true;});
// a lesson's first card: the panel of the layer over the lesson that carries its close and its main button, and in it the line
const CARD=(b)=>b.page.evaluate(()=>{const norm=s=>(s||'').replace(/\s+/g,' ').trim(),r=x=>Math.round(x*10)/10;const o=[...document.querySelectorAll('div')].filter(d=>{const s=getComputedStyle(d);return s.position==='fixed'&&s.zIndex==='472'&&d.getBoundingClientRect().width>1;}).pop();if(!o)return null;
  const p=o.firstElementChild,q=p.getBoundingClientRect(),bs=[...p.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().height>1);const e=bs.find(x=>/codes/i.test(norm(x.innerText)));let line=null;
  if(e){e.scrollIntoView({block:'nearest'});const k=e.getBoundingClientRect(),g=document.createRange();g.selectNodeContents(e);const w=[...g.getClientRects()].filter(z=>z.width>0.5);const c=getComputedStyle(e);const at=document.elementFromPoint(k.left+k.width/2,k.top+k.height/2);const prev=bs[bs.indexOf(e)-1],pk=prev?prev.getBoundingClientRect():null;const z=p.getBoundingClientRect();
    line={x:norm(e.innerText),h:r(k.height),rows:(()=>{let n=0,low=-1e9;for(const q of w.slice().sort((p,q)=>p.top-q.top)){if(q.top>=low-2)n++;low=Math.max(low,q.bottom);}return n;})(),/* lines that stand under one another; the middles of the two parts of one line differ by a point, and rounded to sixes that read as two lines at 320 */inkL:r(Math.min(...w.map(z2=>z2.left))),inkR:r(Math.max(...w.map(z2=>z2.right))),cardL:r(z.left),cardR:r(z.right),cardB:r(z.bottom),b:r(k.bottom),fs:Math.min(parseFloat(c.fontSize),...[...e.querySelectorAll('span')].map(s=>parseFloat(getComputedStyle(s).fontSize))),met:!!at&&(at===e||e.contains(at)),
      after:pk?{x:norm(prev.innerText),w:r(pk.width),under:pk.bottom<=k.top+0.5}:null,cx:k.left+k.width/2,cy:k.top+k.height/2};}
  const ml=document.querySelector('[data-ct="lesson-moves-line"]');return {title:norm(p.innerText).slice(0,60),main:bs.length?norm(bs[0].innerText):null,line,played:ml?ml.querySelectorAll('[data-lm-state="cur"],[data-lm-state="past"]').length:null,start:(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((x,y)=>y.getBoundingClientRect().width-x.getBoundingClientRect().width)[0];if(!g)return null;const k=[...g.children].slice(0,64).map(s=>!!s.querySelector('img'));return k.length===64&&k.every((m,i)=>m===(i<16||i>47));})(),panel:[r(q.top),r(q.bottom)],vh:innerHeight};});
const over=(b)=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('div')].filter(x=>x.children.length===0&&/^Notation$/.test((x.textContent||'').trim())&&x.getBoundingClientRect().width>1).pop();if(!e)return false;const q=e.getBoundingClientRect(),h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||h.contains(e)||e.contains(h));});
// the board a finger meets: over a lesson there are two, the page's and the lesson's behind it
const BOARD=(b)=>b.page.evaluate(()=>{for(const d of document.querySelectorAll('div')){if(!/repeat\(8,/.test(d.style.gridTemplateColumns||''))continue;const q=d.getBoundingClientRect();if(q.width<100)continue;const h=document.elementFromPoint(q.left+q.width/2+3,q.top+q.height/2+3);if(h&&d.contains(h))return {x:q.left,y:q.top,w:q.width,h:q.height};}return null;});
const openPage=async(b)=>{await b.home();await b.tile('Discover');await b.settle(600);return press(b,/^(?:\S+ )?Read chess notation\b/);};
function node(){
  const codes=['f7','c3 and d3','1.e4','1. e4','1\u2026f5','5\u2026Nxd5','\u2026e6','...d6','2...Nf6','Qf3+','exd5','O-O','0-0','e8=Q','Nbd2','Rfe1','the d4 break'],plain=['the c-pawn','blast open the f-file','the open c- and d-files','a four-move mate','on move one','the queen\'s pawn','at every level for centuries','a 1500 player','keep it simple... then attack','from BOTH sides'];
  const miss=codes.filter(t=>!CODE.test(t)),wrong=plain.filter(t=>CODE.test(t));
  L.say(miss.length===0&&wrong.length===0,TC+'a (node) the test for a move code finds all '+codes.length+' of a list of codes and none in '+plain.length+' plain phrases',{miss,wrong});
  const w={};let err=null;try{new Function('window',fs.readFileSync(LES,'utf8'))(w);}catch(e){err=String(e).slice(0,120);}const C=w.CTLESSONS||{};const all=[].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]);
  const got=BEST.map(n=>all.find(o=>o.name===n)),lost=BEST.filter((n,i)=>!got[i]);
  L.say(all.length>=150 /* LS42 (batch 18, B9): 159 lessons, where there were 173 */&&lost.length===0,TC+'b (node) DENOMINATOR the '+BEST.length+' best known lessons are found by name among the '+all.length+' of '+path.relative(ROOT,LES),{lost,err});
  const have=got.filter(Boolean),bad=have.map(o=>({n:o.name,c:(String(o.idea||'').match(new RegExp(CODE.source,'g'))||[])})).filter(x=>x.c.length),empty=have.filter(o=>String(o.idea||'').length<60).map(o=>o.name);
  L.say(have.length===BEST.length&&empty.length===0&&bad.length===0,TC+'b (node) no first paragraph of the '+BEST.length+' holds a move code'+(bad.length?': '+bad.map(x=>x.n+' ('+x.c.join(' ')+')').join('; '):''),{bad,empty});
  const none=have.filter(o=>!CODE.test(String(o.plans||''))).map(o=>o.name);
  L.say(have.length===BEST.length&&none.length===0,TC+'c (node) and each keeps its codes in What we\'re trying to do',{none});}
L.run(async()=>{
  node();if(NODE){L.note('CT_G575_ONLY=node: the browser lines were not run');return;}
  for(const cell of CELLS){if(ONLY.length&&!ONLY.includes(cell.tag))continue;const T=cell.tag+' ',ins=(cell.ins||'0,0,0,0').split(',').map(Number);const base=Object.assign({geo:cell.geo||cell.tag},cell.ins?{realInsets:cell.ins}:{});
    // ════════ a phone that has never opened the page: the line on the first card, and the page over the lesson ════════
    const b=await L.launch(Object.assign({},base,{name:'g575-'+cell.tag,store:{ct_pool:'3'}}));await b.open();await b.settle(500);const pic=(n)=>SHOT?b.page.screenshot({path:SHOT+'-'+cell.tag+'-'+n+'.png'}):null;
    let ok=true;try{await D.openLesson(b,'Openings',/^Italian Game/);await b.settle(300);}catch(e){ok=false;L.note('the Italian Game: '+String(e&&e.message||e).split('\n')[0]);}
    const c0=await CARD(b);await pic('first-card');const ln=c0&&c0.line;
    L.say(ok&&!!c0&&/^Italian Game/.test(c0.title)&&!!ln&&LINE.test(ln.x)&&ln.rows===1&&ln.h>=44-0.05&&ln.met&&ln.fs>=12&&ln.inkL>=ln.cardL+8&&ln.inkR<=ln.cardR-8&&!!ln.after&&ln.after.under&&ln.after.x===c0.main,TC+'g '+T+'the Italian Game\'s first card ends in "'+(ln?ln.x:'nothing')+'"'+(ln?': one line'+(ln.rows>1?' ('+ln.rows+')':'')+' of '+ln.fs+' points, '+ln.h+' tall to a finger, inside the card ('+ln.inkL+' to '+ln.inkR+' in '+ln.cardL+' to '+ln.cardR+'), under "'+(ln.after?ln.after.x:'?')+'"':''),{c0});
    let layer=null,back=null;if(ln){await b.page.mouse.click(ln.cx,ln.cy);await b.settle(700);const up=await over(b);layer=up?await BOARD(b):null;await pic('page-over-the-lesson');
      L.say(up,TC+'h '+T+'a tap on it opens the notation page over the lesson',{up});
      if(up){await press(b,/^(\u2039 )?Back$/);back=await CARD(b);const still=await over(b);
        L.say(!still&&!!back&&back.title===c0.title&&!back.line&&(back.played===0||back.played===null&&back.start===true)/* sideways the lesson draws no line of moves until they run: there the board behind the card says it, every man on its first square */,TC+'i '+T+'its Back leads back to the same first card ("'+(back?back.title.slice(0,24):'none')+'"), the line is gone, and the moves have not started',{back,still});}}
    else L.say(false,TC+'h '+T+'the line is not there, so the page could not be opened from it');
    // ════════ the page from Discover: the same page, and its Symbols ════════
    const p0=await openPage(b);const own=await BOARD(b);L.say(p0&&!!own&&sameBox(own,layer),TC+'h '+T+'opened over a lesson its board is the page\'s own, box for box ('+box(layer)+', from Discover '+box(own)+')',{own,layer});
    await press(b,/^Symbols$/);let y=await PAGE(b);await pic('symbols');const S=y.rows,find=(s)=>S.find(x=>x.sign===s);
    const three=NEW.map(n=>({n:n.name,row:S.find(x=>n.sign.test(x.sign)&&n.mean.test(x.words)&&n.ex.test(x.words+' '+x.sign))}));
    L.say(p0&&y.title===1&&S.length===OLD.length+NEW.length&&OLD.every(find)&&three.every(x=>x.row&&x.row.fs>=14&&x.row.signIn&&x.row.inRow&&x.row.ink.l>=ins[2]-0.5&&x.row.ink.r<=y.vw-ins[3]+0.5),TC+'d '+T+'Symbols shows '+S.length+' signs, the seven it had and '+three.filter(x=>x.row).length+' new ones: '+three.map(x=>x.row?x.row.sign+' "'+x.row.words+'"':x.n+' MISSING').join('; '),{signs:S.map(x=>x.sign),three});
    const long=!!y.scroller&&y.scroller.sh>y.scroller.ch+1,rest=y;await toEnd(b);await b.settle(250);const e=await PAGE(b);await pic('symbols-end');const lastA=e.ans[2];const still=rest.top.every((t,i)=>t&&e.top[i]&&['l','t','w','h'].every(k=>Math.abs(t[k]-e.top[i][k])<=0.5));
    L.say(!!y.scroller&&(long?y.scroller.faded:!y.scroller.faded)&&!e.scroller.faded&&(!long||e.scroller.st>0)&&still&&rest.root[0]<=rest.root[1]+1&&e.root[2]===rest.root[2]&&!!lastA&&lastA.met&&lastA.b<=e.vh-ins[1]+0.5,TC+'e '+T+(long?'the list is taller than its room ('+y.scroller.sh+' in '+y.scroller.ch+'): it fades at its foot, scrolls in its own box, and at the end':'everything fits ('+(y.scroller?y.scroller.sh+' in '+y.scroller.ch:'?')+'): no fade, and')+' the last answer is whole; Back, the menu and the tabs stay where they are',{rest:y.scroller,end:e.scroller,root:[rest.root,e.root],lastA,still});
    const ansBox=e.ans.slice(0,3);let q2=null;if(ansBox.length===3){await b.page.mouse.click(ansBox[0].l+ansBox[0].w/2,ansBox[0].t+ansBox[0].h/2);await b.settle(300);if(cell.geo||/^w568/.test(cell.tag))await toEnd(b);q2=await PAGE(b);await pic('answered');}
    const nx=q2&&q2.ans.find(x=>/^Next/.test(x.x)),kept=q2&&ansBox.every((a,i)=>q2.ans[i]&&Math.abs(a.t-q2.ans[i].t)<=0.5),side=!!cell.geo||/^w568/.test(cell.tag);
    L.say(!!q2&&!!nx&&nx.met&&nx.h>=44-0.05&&nx.b<=q2.vh-ins[1]+0.5&&(side||kept),TC+'f '+T+(side?'the quiz stands in the column beside the list: answered, Next is whole and under a finger at its end':'answered at the list\'s end, the three answers stand where they were and Next is on the screen, whole, under a finger'),{before:ansBox.map(a=>a.t),after:q2&&q2.ans.map(a=>a.t),nx});
    // ════════ seen once, it is not said again ════════
    let c1=null,c2=null,c3=null;try{await D.openLesson(b,'Openings',/^Scotch Game/);await b.settle(300);c1=await CARD(b);}catch(x){L.note('the Scotch Game: '+String(x&&x.message||x).split('\n')[0]);}
    if(cell.all){await b.page.reload({waitUntil:'load'}).catch(()=>{});await b.settle(1200);try{await D.openLesson(b,'Openings',/^Vienna Game/);await b.settle(300);c2=await CARD(b);}catch(x){L.note('the Vienna Game: '+String(x&&x.message||x).split('\n')[0]);}}
    L.say(!!c1&&/^Scotch Game/.test(c1.title)&&!c1.line&&(!cell.all||(!!c2&&/^Vienna Game/.test(c2.title)&&!c2.line)),TC+'j '+T+'the page seen once, no first card says it again: not the Scotch Game\'s'+(cell.all?', and not the Vienna Game\'s after a fresh load':''),{c1,c2});
    L.say(b.errs.length===0,TC+'m '+T+'zero app errors',b.errs.slice(0,3));await b.close();
    if(!cell.back)continue;
    // ════════ his phone: the browser's Back; the page opened from Discover first; a card with no code ════════
    const b2=await L.launch(Object.assign({},base,{name:'g575b-'+cell.tag,store:{ct_pool:'3'}}));await b2.open();await b2.settle(500);
    try{await D.openLesson(b2,'Endgames',/^King & Queen Mate/);await b2.settle(300);c3=await CARD(b2);}catch(x){L.note('King & Queen Mate: '+String(x&&x.message||x).split('\n')[0]);}
    L.say(!!c3&&/^King & Queen Mate/.test(c3.title)&&!c3.line,TC+'l '+T+'a first card with no code on it (King & Queen Mate) does not speak of codes, on a phone that has never opened the page',{c3});
    let g0=null,g1=null,up2=false,still2=true;try{await D.openLesson(b2,'Openings',/^Ruy L/);await b2.settle(300);g0=await CARD(b2);if(g0&&g0.line){await b2.page.mouse.click(g0.line.cx,g0.line.cy);await b2.settle(700);up2=await over(b2);await b2.page.goBack({timeout:4000}).catch(()=>{});await b2.settle(700);still2=await over(b2);g1=await CARD(b2);}}catch(x){L.note('the Ruy Lopez: '+String(x&&x.message||x).split('\n')[0]);}
    L.say(!!g0&&!!g0.line&&up2&&!still2&&!!g1&&g1.title===g0.title&&!g1.line,TC+'i '+T+'the browser\'s Back puts the page away too: the same first card is there ("'+(g1?g1.title.slice(0,20):'none')+'"), its line gone',{up2,still2,g1});
    L.say(b2.errs.length===0,TC+'m '+T+'zero app errors, second launch',b2.errs.slice(0,3));await b2.close();
    const b3=await L.launch(Object.assign({},base,{name:'g575c-'+cell.tag,store:{ct_pool:'3'}}));await b3.open();await b3.settle(500);const o3=await openPage(b3);const seen=await over(b3);let c4=null;try{await D.openLesson(b3,'Openings',/^Italian Game/);await b3.settle(300);c4=await CARD(b3);}catch(x){L.note('the Italian Game: '+String(x&&x.message||x).split('\n')[0]);}
    L.say(o3&&seen&&!!c4&&/^Italian Game/.test(c4.title)&&!c4.line,TC+'k '+T+'where the page was opened from Discover before any lesson, the first card of the Italian Game has no such line',{o3,seen,c4});
    L.say(b3.errs.length===0,TC+'m '+T+'zero app errors, third launch',b3.errs.slice(0,3));await b3.close();
  }
},'575-read-chess-notation-explains-three-more-signs');
