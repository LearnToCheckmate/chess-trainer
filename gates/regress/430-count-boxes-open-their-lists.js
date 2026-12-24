'use strict';
// gates/regress/430-count-boxes-open-their-lists.js - THE COUNT BOX IN THE ROW UNDER THE BUTTONS IS A BUTTON THAT OPENS ITS LIST: 'LESSON N OF M'
// ON AN UPRIGHT LESSON OPENS THE LESSON LIST, 'IDEA N OF 18' ON STRATEGY (UPRIGHT AND SIDEWAYS) OPENS THE IDEA LIST. TC-LY21h..q.
//
// WHY [batch 18 #557 B8; jobs/the-navigation-row-under-the-buttons-on-lessons-tactics-strategy-and-the-drill-2026-12-19, its field
// auditGap_2026_12_23]: the app audit of Wed 23 Dec 2026 found two misses against picks he had already made. (1) Upright, in a lesson, the count
// box 'Lesson 1 of 92 / Openings' (163 by 44) was a plain DIV with cursor auto and a tap did nothing, where sideways the same box has the small
// arrow and opens the lesson list (his picture 5b) and his picture C2 draws the upright box with the arrow. (2) Strategy's count box 'Idea 1 of
// 18 / Control the center' was a DIV in the same place at the same size as Tactics' box (163.1 by 44), and a tap opened nothing, where Tactics'
// box is a button with the small arrow that opens the motif list. Gate 406 holds the row's SHAPE (three boxes, the words, the face) and never
// asked what the count box IS or what a tap on it opens; this gate asks that.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing asserted depends on the engine.
// WHAT IT READS: the bundle under test (CT_APP). The lesson by drive/lesson 'demo-m4' (the Italian Game, lesson 1 of the openings); Strategy by
// drive/lesson 'tactics' and a tap on its chip. THE COUNT IS FOUND BY ITS WORDS ('Lesson N of M', 'Idea N of M', or 'N of M' where the word is
// dropped), the box as the button those words sit in (or, where there is none, the nearest box with a face), THE LIST AS A DIALOG THAT WAS NOT
// ON THE SCREEN BEFORE THE TAP, its rows as its buttons that read a number and a name - never by a hook this change added (CLAUDE.md, #432:
// a check that reads only what the fix added cannot see the defect the fix removes). Every tap is a real pointer tap at the centre of the
// count's own words.
// SIZES. Lessons: kunal761 (his phone), w320h600 (the narrowest phone that has the row under the buttons), w820h1180 (an iPad held upright)
// and se (320x568, where the Lesson row is the More sheet's first row). Strategy: kunal761, se, w820h1180, and sideways w812h375 WITH THE REAL
// INSETS 0,21,47,47 (his phone held sideways: Chromium reports them to env(), so the page pads as the phone does; the line says w812h375i),
// the same size bare (w812h375) and w568h320. A sideways size run only bare is how gate 398 missed the lesson footer over the board.
//  TC-LY21h LESSON: the count box is a BUTTON (not a plain box): its name says the count and 'choose a lesson', it is 44 tall and takes a 43
//           tap through the count's words, its pointer is the hand, it shows the small arrow, and the point under the words belongs to it.
//  TC-LY21i LESSON: a tap on the count opens the lesson list - a list that was not on screen before, with as many rows as the count's M (at
//           least 10) numbered in order, each 44 tall or more, EXACTLY ONE row marked, the lesson on the board, inside the list's window.
//  TC-LY21j LESSON: choosing row 2 closes the list and opens lesson 2: the count reads 'Lesson 2 of M' and the screen above the board
//           reads row 2's name.
//  TC-LY21k LESSON: the count's words and the arrow are whole inside the box (and the box inside its row, clear of Previous and Next) at
//           lesson 1, at lesson 2 and at the LAST lesson of the group (the longest count, 'Lesson M of M'), reached through the list.
//  TC-LY21l LESSON: the board is the same rectangle before the tap, with the list open and after each lesson chosen (it never moves or shrinks).
//  TC-LY21m STRATEGY: the count box is a BUTTON with the small arrow, its name says the count and 'choose an idea', and it is at the place
//           and size of Tactics' count box on the same screen (within 0.5).
//  TC-LY21n STRATEGY: a tap on the count opens the idea list - 18 rows numbered 1 to 18, each with its own name, each 44 tall or more and no
//           name cut, EXACTLY ONE row marked (idea 1, the idea on the board) and inside the list's window.
//  TC-LY21o STRATEGY: choosing row 8 closes the list and shows idea 8 ('Idea 8 of 18' over row 8's name); the list opened again marks row 8,
//           inside its window; choosing row 18 closes it and shows idea 18 over row 18's name.
//  TC-LY21p STRATEGY: the board is the same rectangle on Tactics, on Strategy, with the list open and after each choice; the count's words
//           and the arrow are whole in the box at ideas 1, 8 and 18.
//  TC-LY21q zero app errors.
//  TC-LY21r BOTH, and Tactics' own list [24 Dec 2026, the lead: 'title and x always in sight']: a list opens with the row he is on in its middle, so from about the eighth idea its title and its x were
//           scrolled off its top. Opened at the last idea and at the last lesson, and Tactics' list scrolled to its foot: the title is whole on the glass, the x is 44 by 44 under its own centre, no row shows
//           over them, the last row is whole under them, no name of the list is cut with dots (a long one takes a second line), and a tap on the x closes the list. (On an upright iPad the idea list opened at its top, idea 18 out of sight: the sheet is drawn larger there after
//           its rows stand. The line was red there on 5389a452, 24 Dec 2026, and the row is brought to the middle after that now.)
// KNOW ITS LIMIT. The lesson list's own rows are LS12's (gate 398 holds them sideways). The drill's and Puzzles' count boxes are not read here (gates 194 and 337 hold them). Headless DejaVu, not his fonts:
// the count's fit is measured in a face wider than his phone's. The Home Screen app's own insets (51 above, 31 below) are not run here.
// CT_G430_GEOS=<a,b> and CT_G430_PAGES=lesson,strategy narrow the run (a scoped run is never the whole gate).
// CONTROL-RECORD: 8cd23e92 2026-12-23 total=65 red=44 scope=trial:32bdcdfefcff how=batch 18 B8, THE TREE BEFORE (b6eb08c4's chess.jsx, the run head the audit read): TC-LY21h, i, j, k and l red on lessons at kunal761, w320h600, w820h1180 and se (20 lines: the count box is a DIV with the arrow pointer off and no small arrow, a tap on it opens no list) and TC-LY21m, n, o and p red on Strategy at kunal761, se, w820h1180, w812h375 with the real insets, w812h375 bare and w568h320 (24 lines: a DIV where Tactics has a button, a tap opens nothing); the precondition, the board's own lines on Tactics, zero errors and the font pin stay green; 21/44. The fixed tree (trial c171533aba7e) 65/0.
const L=require('../lib');const D=require('../drive/lesson');
const INS={w812h375i:'0,21,47,47'};
const PLAN={lesson:['kunal761','w320h600','w820h1180','se'],strategy:['kunal761','se','w820h1180','w812h375i','w812h375','w568h320']};
// ---- reads (in the page) ----
// the count, by its words; `kind` is 'Lesson', 'Idea' or 'Motif'
const COUNT=(kind)=>{const r1=v=>Math.round(v*10)/10;const R=q=>({l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)});
  const vis=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
  const re=new RegExp('^(?:'+kind+' )?(\\d+) of (\\d+)\\s*\\u25be?$');const area=e=>{const q=e.getBoundingClientRect();return q.width*q.height;};
  // the count line: the LARGEST visible element that reads exactly the count (with its arrow, when it has one)
  const line=[...document.querySelectorAll('span,div')].filter(e=>vis(e)&&re.test((e.textContent||'').trim())).sort((p,q)=>area(q)-area(p))[0];
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];
  const board=g?R(g.getBoundingClientRect()):null;
  if(!line)return {found:false,board,vw:innerWidth,vh:innerHeight};
  const m=re.exec((line.textContent||'').trim());
  // its ink: every line box of every text node under it (a Range), so a cut is read off the glyphs and not off the element's own box
  let il=1e9,it=1e9,ir=-1e9,ib=-1e9,n=0;const w=document.createTreeWalker(line,NodeFilter.SHOW_TEXT);let tn;while((tn=w.nextNode())){if(!tn.nodeValue.trim())continue;const rg=document.createRange();rg.selectNodeContents(tn);for(const q of rg.getClientRects()){if(q.width<0.01&&q.height<0.01)continue;il=Math.min(il,q.left);it=Math.min(it,q.top);ir=Math.max(ir,q.right);ib=Math.max(ib,q.bottom);n++;}}
  const btn=line.closest('button,[role=button],a');
  let box=btn;if(!box){for(let x=line;x&&x!==document.body;x=x.parentElement){const c=getComputedStyle(x).backgroundColor;const mm=c.match(/rgba?\(([^)]+)\)/);if(mm){const a=mm[1].split(',').map(Number);if(a.length<4||a[3]>0.01){box=x;break;}}}}
  const bq=box?box.getBoundingClientRect():null;const bcs=box?getComputedStyle(box):null;
  const cx=(il+ir)/2,cy=(it+ib)/2;const hit=document.elementFromPoint(cx,cy);
  // what the box reads, the count line and the line under it (the group, the idea's title)
  const all=box?(box.innerText||'').replace(/\s+/g,' ').trim():'';
  // the tap area through the centre of the words, in 1px steps (what a finger reaches of the button, not what its box claims)
  let up=0,dn=0;if(btn){const inb=y=>{const h=document.elementFromPoint(cx,y);return !!h&&(h===btn||btn.contains(h));};while(up<40&&inb(cy-up-0.5))up++;while(dn<40&&inb(cy+dn+0.5))dn++;}
  // the box in its row: inside the row, and clear of the buttons beside it
  const par=box&&box.parentElement?box.parentElement.getBoundingClientRect():null;
  const over=box&&box.parentElement?[...box.parentElement.children].filter(k=>k!==box&&k.tagName==='BUTTON').some(k=>{const q=k.getBoundingClientRect();return q.width>1&&q.left<bq.right-0.5&&bq.left<q.right-0.5&&q.top<bq.bottom-0.5&&bq.top<q.bottom-0.5;}):false;
  return {found:true,n:+m[1],m:+m[2],txt:(line.textContent||'').trim(),arrow:/\u25be/.test(line.textContent||''),ink:n?{l:r1(il),t:r1(it),r:r1(ir),b:r1(ib),w:r1(ir-il)}:null,cx,cy,
    isBtn:!!btn,tag:box?box.tagName:null,aria:box?box.getAttribute('aria-label'):null,cursor:bcs?bcs.cursor:null,all,
    box:bq?R(bq):null,room:bq?{l:r1(bq.left+(parseFloat(bcs.borderLeftWidth)||0)+(parseFloat(bcs.paddingLeft)||0)),r:r1(bq.right-(parseFloat(bcs.borderRightWidth)||0)-(parseFloat(bcs.paddingRight)||0))}:null,
    inRow:!!par&&!!bq&&bq.left>=par.left-0.5&&bq.right<=par.right+0.5&&!over,hitIn:!!hit&&!!box&&(hit===box||box.contains(hit)),tapH:up+dn,board,vw:innerWidth,vh:innerHeight};};
// mark the dialogs on screen now, so a list that opens after the tap is told from one that was already up (the lesson's note bubble is a dialog)
const MARK=()=>{document.querySelectorAll('[role=dialog]').forEach(d=>{d.__g430=1;});return true;};
// the list: a dialog that was NOT on screen before the tap and holds rows - buttons that read a number and a name
const LIST=()=>{const r1=v=>Math.round(v*10)/10;const numbered=b=>/^(\d+)\s+(\S.*)$/.exec((b.innerText||'').replace(/\s+/g,' ').trim());
  const d=[...document.querySelectorAll('[role=dialog]')].filter(x=>!x.__g430&&x.getBoundingClientRect().height>1).map(x=>({x,k:[...x.querySelectorAll('button')].filter(numbered).length})).filter(o=>o.k>0).sort((p,q)=>q.k-p.k).map(o=>o.x)[0];if(!d)return null;
  const dr=d.getBoundingClientRect();const top=Math.max(dr.top,0),bot=Math.min(dr.bottom,innerHeight);
  const rows=[...d.querySelectorAll('button')].map(b=>{const m=numbered(b);if(!m)return null;const q=b.getBoundingClientRect();const cs=getComputedStyle(b);
    const cut=b.scrollWidth>b.clientWidth+1||[...b.querySelectorAll('*')].some(s=>{const c=getComputedStyle(s);return (s.scrollWidth>s.clientWidth+1&&c.overflowX!=='visible')||(s.scrollHeight>s.clientHeight+1&&c.overflowY!=='visible')||(c.textOverflow==='ellipsis'&&c.overflowX!=='visible'&&(()=>{const g=document.createRange();g.selectNodeContents(s);return g.getBoundingClientRect().right>s.getBoundingClientRect().right+0.05;})())/* dots stand at the end of a name that is cut by less than a point, too ('Smothered mate' at 320) */;});
    return {n:+m[1],name:m[2],h:r1(q.height),bg:cs.backgroundColor+'|'+cs.borderTopColor,cut,inView:q.top>=top-0.5&&q.bottom<=bot+0.5};}).filter(Boolean);
  const tally={};rows.forEach(r=>{tally[r.bg]=(tally[r.bg]||0)+1;});const common=Object.keys(tally).sort((a,c)=>tally[c]-tally[a])[0];
  return {name:d.getAttribute('aria-label'),head:(d.innerText||'').split('\n')[0].trim(),rows:rows.map(r=>({n:r.n,name:r.name,h:r.h,cut:r.cut,inView:r.inView,marked:r.bg!==common})),box:[r1(dr.top),r1(dr.bottom)],scroll:[d.scrollHeight,d.clientHeight]};};
// bring row n of the open list into its window and say where its centre is
const ROWAT=(n)=>{const tx=b=>(b.innerText||'').replace(/\s+/g,' ').trim();const d=[...document.querySelectorAll('[role=dialog]')].filter(x=>!x.__g430&&x.getBoundingClientRect().height>1).find(x=>[...x.querySelectorAll('button')].some(b=>/^\d+\s+\S/.test(tx(b))));if(!d)return null;
  const b=[...d.querySelectorAll('button')].find(x=>new RegExp('^'+n+'\\s+\\S').test(tx(x)));if(!b)return null;
  try{b.scrollIntoView({block:'center'});}catch(e){}const q=b.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2,name:tx(b).replace(/^\d+\s+/,'')};};
// the head of the open list - its title and its x - where it stands on the glass; end: with the list scrolled to its foot, as a finger does; n: the row that must be whole and clear of the head
const HEAD=(a)=>{const r1=v=>Math.round(v*10)/10;const tx=e=>(e.innerText||'').replace(/\s+/g,' ').trim();const d=[...document.querySelectorAll('[role=dialog]')].filter(x=>!x.__g430&&x.getBoundingClientRect().height>1).find(x=>[...x.querySelectorAll('button')].some(b=>/^\d+\s+\S/.test(tx(b))));if(!d)return null;
  if(a.end)d.scrollTop=d.scrollHeight;const dr=d.getBoundingClientRect();const own=(e,x,y)=>{const h=(x>=0&&y>=0&&x<innerWidth&&y<innerHeight)?document.elementFromPoint(x,y):null;return !!h&&(h===e||e.contains(h));};
  const x=[...d.querySelectorAll('button')].find(b=>/^Close$/.test(b.getAttribute('aria-label')||''))||null,q=x&&x.getBoundingClientRect();
  // the title: the first words of the list, by the box of the words themselves
  const w=document.createTreeWalker(d,NodeFilter.SHOW_TEXT);let t=null,n;while((n=w.nextNode())){if(/\S/.test(n.data)&&!(x&&x.contains(n))){t=n.parentElement;break;}}
  let title=null;if(t){const g=document.createRange();g.selectNodeContents(t);const z=g.getBoundingClientRect(),y=z.top+z.height/2;title={says:tx(t),t:r1(z.top),b:r1(z.bottom),on:own(t,z.left+2,y)&&own(t,z.right-2,y)};}
  const o=document.elementFromPoint(dr.left+dr.width/2,Math.max(0,dr.top)+6),ob=o&&o.closest('button');const row=[...d.querySelectorAll('button')].find(b=>new RegExp('^'+a.n+'\\s+\\S').test(tx(b)))||null,rq=row&&row.getBoundingClientRect();
  return {x:q?{l:r1(q.left),t:r1(q.top),w:r1(q.width),h:r1(q.height),on:own(x,q.left+q.width/2,q.top+q.height/2)&&own(x,q.left+q.width*0.1,q.top+q.height*0.1)&&own(x,q.right-q.width*0.1,q.bottom-q.height*0.1)}:null,title,over:ob&&ob!==x&&d.contains(ob)?tx(ob).slice(0,24):'',
    row:rq?{t:r1(rq.top),b:r1(rq.bottom),whole:rq.top>=(q?q.bottom:dr.top)-0.5&&rq.bottom<=Math.min(dr.bottom,innerHeight)+0.5&&own(row,rq.left+rq.width/2,rq.top+3)&&own(row,rq.left+rq.width/2,rq.bottom-3)}:null,box:[r1(dr.top),r1(dr.bottom)],mid:innerWidth/2,scroll:[Math.round(d.scrollTop),d.scrollHeight-d.clientHeight]};};
// every line of words above the board (the top row's name is among them)
const ABOVE=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];const bt=g?g.getBoundingClientRect().top:0;
  return [...document.querySelectorAll('div,span')].filter(e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&q.bottom<=bt+0.5&&getComputedStyle(e).visibility!=='hidden'&&[...e.childNodes].some(x=>x.nodeType===3&&x.textContent.trim());}).map(e=>(e.textContent||'').trim());};
const same=(a,c)=>!!a&&!!c&&Math.abs(a.l-c.l)<=0.5&&Math.abs(a.t-c.t)<=0.5&&Math.abs(a.w-c.w)<=0.5&&Math.abs(a.h-c.h)<=0.5;
const whole=(c)=>!!c&&c.found&&!!c.ink&&!!c.room&&!!c.box&&c.arrow&&c.inRow&&c.ink.l>=c.room.l-0.5&&c.ink.r<=c.room.r+0.5&&c.ink.t>=c.box.t-0.5&&c.ink.b<=c.box.b+0.5;
const fit=(c)=>c&&c.found&&c.ink&&c.room?('"'+c.txt+'" '+c.ink.w+' wide in '+Math.round((c.room.r-c.room.l)*10)/10+(c.inRow?'':', the box NOT clear in its row')):'not read';
const tapAt=async(b,x,y,w)=>{await b.page.mouse.click(x,y);await b.settle(w==null?600:w);};
// a lesson chosen from the list opens with its intro card up: 'Got it' puts it away, as he would
const gotIt=async(b)=>{for(let i=0;i<3;i++){const at=await b.page.evaluate(()=>{const g=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim())&&x.getBoundingClientRect().width>1);if(!g)return null;const q=g.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};});if(!at)return;await b.page.mouse.click(at.x,at.y);await b.settle(700);}};
// TC-LY21r: the list opened from the count c, read at row n, and closed by a tap on its own x
async function headSay(b,tag,what,c,n,end){let h=null,gone=false,why='',names=null;
  try{await b.page.evaluate(MARK);await tapAt(b,c.cx,c.cy,700);const l=await b.page.evaluate(LIST);names=l&&l.rows;h=await b.page.evaluate(HEAD,{n,end});if(h&&h.x&&h.x.on){await tapAt(b,h.x.l+h.x.w/2,h.x.t+h.x.h/2,500);gone=!(await b.page.evaluate(LIST));}
    if(h&&!gone)await tapAt(b,h.mid,Math.max(3,h.box[0]/2),400);/* its x is out of reach or does nothing: a tap beside the list closes it, so the lines after this one are still read */}catch(e){why=first(e);}
  const cut=(names||[]).filter(r=>r.cut);const x=h&&h.x,at=x?(x.w+'x'+x.h+' at '+x.l+','+x.t):'';
  L.say(!!x&&x.on&&x.w>=43.5&&x.h>=43.5&&!!h.title&&h.title.on&&h.over===''&&!!h.row&&h.row.whole&&!!names&&names.length===n&&cut.length===0&&gone,
    'TC-LY21r '+tag+' '+what+(h?', '+h.scroll[0]+' of '+h.scroll[1]+' down, keeps its head: "'+(h.title&&h.title.says)+'" '+(h.title&&h.title.on?'whole on the glass':'NOT ON THE GLASS ('+(h.title&&h.title.t)+')')+', its x '+(x?at+(x.on?' under its own centre':', NOT UNDER ITS OWN CENTRE'):'MISSING')+(h.over?', A ROW SHOWS OVER THEM ("'+h.over+'")':', no row over them')+'; row '+n+' '+(h.row?(h.row.whole?'whole under it':'NOT WHOLE UNDER IT ('+h.row.t+' to '+h.row.b+')'):'MISSING')+'; of its '+(names?names.length:0)+' names '+(cut.length?cut.length+' ARE CUT WITH DOTS ('+cut.map(r=>r.name).join(', ')+')':'none is cut')+'; a tap on the x '+(gone?'closes the list':x&&x.on?'DOES NOT CLOSE IT':'WAS NOT TRIED'):' DID NOT OPEN'+(why?' - '+why:'')),h);}
async function launch(geo,name){const g=INS[geo]?geo.replace(/i$/,''):geo;return L.launch(Object.assign({geo:g,name:'g430-'+name+'-'+geo,store:{ct_pool:'3'}},INS[geo]?{realInsets:INS[geo]}:{}));}
const first=e=>String(e&&e.message||e).split('\n')[0].slice(0,160);

async function lesson(geo){
  const tag=geo+' lesson';const b=await launch(geo,'lesson');let ok=true,why='';
  try{await b.open();await D.states['demo-m4'](b);await b.settle(900);}catch(e){ok=false;why=first(e);}
  let sheet=false;
  // the count, read where it is: in the row under the buttons, or (under 600 tall) in the More sheet, opened as he would open it
  const readCount=async()=>{let c=await b.page.evaluate(COUNT,'Lesson');if(c&&!c.found){try{await b.page.locator('button[aria-label="More for this lesson"]').first().click({timeout:3000});await b.settle(600);sheet=true;c=await b.page.evaluate(COUNT,'Lesson');}catch(e){why=first(e);}}return c;};
  const c=ok?await readCount():null;
  const up=ok&&!!c&&c.found&&c.n===1&&c.m>=10&&!!c.board;
  L.say(up,'TC-LY21 '+tag+' PRECONDITION the lesson is up with its board ('+(c&&c.board&&(c.board.l+','+c.board.t+' '+c.board.w))+') and its count, found by its words '+(sheet?'in the More sheet':'in the row under the buttons')+': "'+(c&&c.txt)+'" ('+(c&&c.vw)+'x'+(c&&c.vh)+')'+(why?' - '+why:''),c&&{txt:c.txt,board:c.board});
  if(!up){L.say(b.errs.length===0,'TC-LY21q '+tag+' zero app errors',b.errs.slice(0,3));await b.close();return;}
  const M=c.m,board0=c.board;
  L.say(c.isBtn&&c.tag==='BUTTON'&&c.cursor==='pointer'&&new RegExp('^Lesson 1 of '+M+', .+: choose a lesson$').test(c.aria||'')&&c.arrow&&c.hitIn&&c.box.h>=43.5&&c.tapH>=43,
    'TC-LY21h '+tag+' the count box is a '+c.tag+' (pointer '+c.cursor+') named "'+c.aria+'", it reads "'+c.all+'" with'+(c.arrow?'':'OUT')+' the small arrow, '+(c.box&&(c.box.w+'x'+c.box.h))+', its tap area '+c.tapH+' tall through the count\'s words, the point under the words its own: '+c.hitIn,{tag:c.tag,cursor:c.cursor,aria:c.aria,box:c.box,tapH:c.tapH,arrow:c.arrow});
  // (i) the tap
  await b.page.evaluate(MARK);await tapAt(b,c.cx,c.cy,700);
  const s=await b.page.evaluate(LIST);const bOpen=(await b.page.evaluate(COUNT,'Lesson')).board;
  {const marked=s?s.rows.filter(r=>r.marked):[];const seq=!!s&&s.rows.every((r,i)=>r.n===i+1);
    L.say(!!s&&s.rows.length===M&&M>=10&&seq&&s.rows.every(r=>r.h>=44)&&marked.length===1&&marked[0].n===1&&marked[0].inView,
      'TC-LY21i '+tag+' a tap on the count opens '+(s?'a list that was not on screen ("'+s.name+'", "'+s.head+'"): '+s.rows.length+' rows numbered in order '+seq+' (the count\'s '+M+'), the shortest '+Math.min(...s.rows.map(r=>r.h))+' tall, marked: '+(marked.map(r=>r.n+' '+r.name+(r.inView?' in the window':' OUT of the window')).join(' | ')||'none'):'NOTHING (no list on screen after the tap)'),s&&{name:s.name,rows:s.rows.length,marked,box:s.box});}
  // (j) choose row 2
  let c2=null,row2=null,gone2=false,above=null;
  if(s){try{row2=await b.page.evaluate(ROWAT,2);if(row2){await tapAt(b,row2.x,row2.y,900);gone2=!(await b.page.evaluate(LIST));await gotIt(b);await b.settle(500);}}catch(e){why=first(e);}
    sheet=false;c2=await readCount();above=await b.page.evaluate(ABOVE);}
  L.say(!!s&&!!row2&&gone2&&!!c2&&c2.found&&c2.n===2&&c2.m===M&&!!above&&above.includes(row2.name),
    'TC-LY21j '+tag+(s?' choosing row 2 ("'+(row2&&row2.name)+'") closes the list ('+gone2+') and opens lesson 2: the count reads "'+(c2&&c2.txt)+'" and the screen above the board reads its name: '+(!!above&&!!row2&&above.includes(row2.name)):' NO LIST TO CHOOSE FROM, so lesson 2 was not reached through it'),{row2,c2:c2&&c2.txt,above:above&&above.slice(0,4)});
  // (k) the last lesson: the longest count
  let cL=null,rowL=null;
  if(s&&c2&&c2.found){try{await b.page.evaluate(MARK);await tapAt(b,c2.cx,c2.cy,700);rowL=await b.page.evaluate(ROWAT,M);if(rowL){await b.settle(250);rowL=await b.page.evaluate(ROWAT,M);await tapAt(b,rowL.x,rowL.y,900);await gotIt(b);await b.settle(500);}}catch(e){why=first(e);}
    sheet=false;cL=await readCount();}
  L.say(whole(c)&&whole(c2)&&c2.n===2&&whole(cL)&&cL.n===M&&cL.m===M,
    'TC-LY21k '+tag+' the count and its arrow are whole in the box at lesson 1 ('+fit(c)+'), lesson 2 ('+fit(c2)+') and the last lesson, reached through the list ('+fit(cL)+')',{c:{ink:c.ink,room:c.room,arrow:c.arrow},c2:c2&&{txt:c2.txt,ink:c2.ink,room:c2.room},cL:cL&&{txt:cL.txt,ink:cL.ink,room:cL.room}});
  L.say(same(board0,bOpen)&&!!c2&&same(board0,c2.board)&&!!cL&&same(board0,cL.board),
    'TC-LY21l '+tag+' the board is the same rectangle before the tap ('+JSON.stringify(board0)+'), with the list open ('+same(board0,bOpen)+'), at lesson 2 ('+(!!c2&&same(board0,c2.board))+') and at the last lesson ('+(!!cL&&same(board0,cL.board))+')',{board0,bOpen,b2:c2&&c2.board,bLast:cL&&cL.board});
  if(cL&&cL.found&&cL.n===M)await headSay(b,tag,'the lesson list, opened at the last lesson',cL,M,false);else L.say(false,'TC-LY21r '+tag+' the last lesson was not reached, so its list was not read'+(why?' - '+why:''),null);
  L.say(b.errs.length===0,'TC-LY21q '+tag+' zero app errors',b.errs.slice(0,3));
  await b.close();}

async function strategy(geo){
  const tag=geo+' strategy';const b=await launch(geo,'strategy');let ok=true,why='';let t=null;
  try{await b.open();await D.states['tactics'](b);await b.settle(900);t=await b.page.evaluate(COUNT,'Motif');if(t&&t.found)await headSay(b,tag,'the tactics\' own list, scrolled to its foot',t,t.m,true);await b.tapText(/^Strategy$/,{wait:700});await b.settle(500);}catch(e){ok=false;why=first(e);}
  const c=ok?await b.page.evaluate(COUNT,'Idea'):null;
  const up=ok&&!!c&&c.found&&c.n===1&&c.m===18&&!!c.board&&!!t&&t.found;
  L.say(up,'TC-LY21 '+tag+' PRECONDITION Strategy is up with its board ('+(c&&c.board&&(c.board.l+','+c.board.t+' '+c.board.w))+') and its count, found by its words: "'+(c&&c.txt)+'"; Tactics\' count was read first: "'+(t&&t.txt)+'" ('+(c&&c.vw)+'x'+(c&&c.vh)+')'+(why?' - '+why:''),c&&{txt:c.txt,board:c.board,tactics:t&&t.txt});
  if(!up){L.say(b.errs.length===0,'TC-LY21q '+tag+' zero app errors',b.errs.slice(0,3));await b.close();return;}
  const board0=c.board;
  L.say(c.isBtn&&c.tag==='BUTTON'&&c.cursor==='pointer'&&/^Idea 1 of 18, .+: choose an idea$/.test(c.aria||'')&&c.arrow&&c.hitIn&&c.box.h>=43.5&&c.tapH>=43&&t.isBtn&&same(c.box,t.box),
    'TC-LY21m '+tag+' the count box is a '+c.tag+' (pointer '+c.cursor+') named "'+c.aria+'", it reads "'+c.all+'" with'+(c.arrow?'':'OUT')+' the small arrow, its tap area '+c.tapH+' tall, at '+(c.box&&[c.box.l,c.box.t,c.box.w+'x'+c.box.h].join(' '))+' - Tactics\' '+t.tag+' at '+(t.box&&[t.box.l,t.box.t,t.box.w+'x'+t.box.h].join(' ')),{tag:c.tag,cursor:c.cursor,aria:c.aria,box:c.box,tbox:t.box,tapH:c.tapH});
  await b.page.evaluate(MARK);await tapAt(b,c.cx,c.cy,700);
  const s=await b.page.evaluate(LIST);const bOpen=(await b.page.evaluate(COUNT,'Idea')).board;
  {const marked=s?s.rows.filter(r=>r.marked):[];const seq=!!s&&s.rows.every((r,i)=>r.n===i+1);const cut=s?s.rows.filter(r=>r.cut):[];const names=s?new Set(s.rows.map(r=>r.name)).size:0;
    L.say(!!s&&s.rows.length===18&&seq&&names===18&&s.rows.every(r=>r.h>=44&&r.name.length>3)&&cut.length===0&&marked.length===1&&marked[0].n===1&&marked[0].inView&&/idea/i.test(s.name||''),
      'TC-LY21n '+tag+' a tap on the count opens '+(s?'a list that was not on screen ("'+s.name+'", "'+s.head+'"): '+s.rows.length+' rows numbered 1 to 18 in order '+seq+', '+names+' different names, the shortest '+Math.min(...s.rows.map(r=>r.h))+' tall, names cut: '+(cut.map(r=>r.n+' '+r.name).join(' | ')||'none')+', marked: '+(marked.map(r=>r.n+' '+r.name+(r.inView?' in the window':' OUT of the window')).join(' | ')||'none'):'NOTHING (no list on screen after the tap)'),s&&{name:s.name,rows:s.rows.map(r=>r.n+' '+r.name+' '+r.h),marked});}
  // (o) choose 8, then 18
  let c8=null,row8=null,s8=null,c18=null,row18=null,gone8=false,gone18=false;
  if(s){try{row8=await b.page.evaluate(ROWAT,8);if(row8){await tapAt(b,row8.x,row8.y,700);gone8=!(await b.page.evaluate(LIST));}}catch(e){why=first(e);}
    c8=await b.page.evaluate(COUNT,'Idea');
    if(c8&&c8.found){try{await b.page.evaluate(MARK);await tapAt(b,c8.cx,c8.cy,700);s8=await b.page.evaluate(LIST);row18=await b.page.evaluate(ROWAT,18);if(row18){await b.settle(250);row18=await b.page.evaluate(ROWAT,18);await tapAt(b,row18.x,row18.y,700);gone18=!(await b.page.evaluate(LIST));}}catch(e){why=first(e);}
      c18=await b.page.evaluate(COUNT,'Idea');}}
  {const m8=s8?s8.rows.filter(r=>r.marked):[];const second=x=>x&&x.all?x.all.replace(/^(?:Idea )?\d+ of \d+\s*\u25be?\s*/,''):'';
    L.say(!!s&&!!row8&&gone8&&!!c8&&c8.found&&c8.n===8&&c8.m===18&&second(c8)===row8.name&&m8.length===1&&m8[0].n===8&&m8[0].inView&&!!row18&&gone18&&!!c18&&c18.found&&c18.n===18&&second(c18)===row18.name,
      'TC-LY21o '+tag+(s?' choosing row 8 ("'+(row8&&row8.name)+'") closes the list ('+gone8+') and shows "'+(c8&&c8.all)+'"; the list opened again marks '+(m8.map(r=>r.n+(r.inView?' in the window':' OUT of the window')).join(',')||'nothing')+'; choosing row 18 ("'+(row18&&row18.name)+'") closes it ('+gone18+') and shows "'+(c18&&c18.all)+'"':' NO LIST TO CHOOSE FROM, so ideas 8 and 18 were not reached through it'),{row8,c8:c8&&c8.all,m8,row18,c18:c18&&c18.all});}
  L.say(same(board0,t.board)&&same(board0,bOpen)&&!!c8&&same(board0,c8.board)&&!!c18&&same(board0,c18.board)&&whole(c)&&whole(c8)&&c8.n===8&&whole(c18)&&c18.n===18,
    'TC-LY21p '+tag+' the board is the same rectangle on Tactics, on Strategy ('+JSON.stringify(board0)+'), with the list open ('+same(board0,bOpen)+') and at ideas 8 and 18 ('+(!!c8&&same(board0,c8.board))+', '+(!!c18&&same(board0,c18.board))+'); the count and its arrow are whole in the box at idea 1 ('+fit(c)+'), 8 ('+fit(c8)+') and 18 ('+fit(c18)+')',{board0,tb:t.board,bOpen,b8:c8&&c8.board,b18:c18&&c18.board});
  if(c18&&c18.found&&c18.n===18)await headSay(b,tag,'the idea list, opened at idea 18',c18,18,false);else L.say(false,'TC-LY21r '+tag+' idea 18 was not reached, so its list was not read'+(why?' - '+why:''),null);
  L.say(b.errs.length===0,'TC-LY21q '+tag+' zero app errors',b.errs.slice(0,3));
  await b.close();}

L.run(async()=>{
  const only=(process.env.CT_G430_GEOS||'').split(',').filter(Boolean);const pages=(process.env.CT_G430_PAGES||'lesson,strategy').split(',');
  if(pages.includes('lesson'))for(const geo of PLAN.lesson){if(only.length&&!only.includes(geo))continue;await lesson(geo);}
  if(pages.includes('strategy'))for(const geo of PLAN.strategy){if(only.length&&!only.includes(geo))continue;await strategy(geo);}
},'430-count-boxes-open-their-lists');
