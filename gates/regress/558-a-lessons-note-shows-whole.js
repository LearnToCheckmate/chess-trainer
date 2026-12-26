'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; a lesson's note, its bubble and its board use no engine number here.
// gates/regress/558-a-lessons-note-shows-whole.js - LS34. TC-LS34a..m. UPRIGHT, EVERY LESSON NOTE OF UP TO THREE LINES SHOWS WHOLE IN ITS WHITE BUBBLE, A LONGER ONE ENDS
// IN A MORE TAP THAT SHOWS THE REST, AND THE BOARD AND THE MOVES LINE DO NOT MOVE. Read over every note of lessons.js, on the screen, at three sizes.
//
// WHY [batch 18 #557, seat B5; jobs/a-lessons-note-shows-whole-on-his-phone-2026-12-23, P1; US-R373]. The orchestrator's read of LS13 and LS14 at his phone's size (375 by 761,
// insets 51 and 31, the Home Screen app), 23 Dec 2026: the white bubble over an upright lesson was 66 tall and its text had 32, so every note of two lines or more was cut under
// the fade with no more tap, while 21 points stood empty between the top row (to 97) and the bubble (118 to 184; the moves line at 192). He approved the bubble with the whole
// note in it (LS13, picture B). The mend: the bubble may grow up to 4 under the top row; its lines close up, from 19 to 16 at the least, until three show whole; a longer note
// shows three whole lines and ends in a more tap, which opens it over the top row - never over the moves line or the board, neither of which moves.
//
// HOW IT READS. lessons.js is read in Node for what there is to read: every line (a lesson's own, each of its other lines, each line that shows what goes wrong) with its notes,
// and the title the app gives it (the lesson's name, then ': ' and the line's). On the screen every lesson of the three groups is opened the way a player opens it - Discover,
// the group, its first row, then the Next lesson button of the lesson's own row (in its More sheet on a 568-tall phone), each other line from the More sheet - its demo paused at
// its start and stepped forward one move at a time, and at each move the bubble is read where it is drawn: the words (against the note in lessons.js), every line of them by its
// own box, the text's window, the bubble, the top row, the moves line and the board. EVERYTHING IS FOUND BY A HOOK OLDER THAN THIS JOB (LS13's lesson-bubble, lesson-bubble-txt
// and lesson-bubble-move, lesson-top, lesson-name, lesson-moves-line) OR BY WHAT IT SAYS: the more tap is the button in the bubble that draws the word 'more', the less tap the
// one named for it - never the hooks this job adds (#432), so the tree before is read for what it draws.
//   TC-LS34a DENOMINATOR every line of lessons.js was opened under its own title and every one of its notes was on the screen in the bubble, word for word, under its move (at
//            least 222 lines and 2,330 notes: the count of 23 Dec 2026; the number itself is read off the file, so a lesson added later is read too).
//   TC-LS34b EVERY NOTE OF UP TO THREE LINES SHOWS WHOLE: each of its lines inside the text's window, the window inside the bubble, the bubble on the screen, under the top row
//            (3 under it or lower: where LS13 put it; 4 where it has grown into the spacer) and over the moves line and the board; no more tap, no fade and no line clamp on it.
//            Its own line: how many notes of one, two and three lines, and the nearest the bubble came to the top row.
//   TC-LS34c A LONGER NOTE SHOWS THREE WHOLE LINES AND ENDS IN A MORE TAP: at least three lines whole, no line cut by the window's edge, and a button in the bubble that draws
//            'more' on the last line that shows, inside the bubble.
//   TC-LS34d THE MORE TAP TAKES A FINGER: from the middle of its drawn word outwards, half a point at a time, it is the topmost thing over at least 44 by 44 (gate 475's reach),
//            it ends above the moves line, and the bubble's close is still the topmost thing at its own middle.
//   TC-LS34e A TAP ON IT SHOWS THE REST: after a real press on the word every line of the note is whole in the window - or, where the note is longer than the whole room over
//            the top row, the window scrolls and its last line is whole at the scroll's end. How many of each is in the line.
//   TC-LS34f OPENED, IT IS OVER THE TOP ROW AT MOST AND ITS FOOT HAS NOT MOVED: its top at or under the top row's own top (never in the inset above it), its foot where it was,
//            over the moves line and the board; and 'less' (drawn after the note's last word) closes it again to what it was (the first notes of each size).
//   TC-LS34g THE BOARD AND THE MOVES LINE DO NOT MOVE BY A PIXEL: in every reading of a line - each note, opened and closed - the board's box and the moves line's are the ones
//            the line started with (to a tenth of a point), and the board is as wide as the screen.
//   TC-LS34h NOTHING UNDER 12 POINTS: the note's text, its move and the words more and less.
//   TC-LS34i THE READINGS ARE OF A SCREEN AT REST: the last note of every line read again a moment later (60 ms; 300 ms for the first three lines and every eighth) is
//            the same reading (the walk steps faster than a person).
//   TC-LS34j IN PRACTICE THE SAME BUBBLE (no header: the close floats): before the first move, after a wrong one (1.d4) and, after Try again, a right one (1.e4: the confirm
//            line carries the move's note), the words are whole, or whole lines and a more tap that shows the rest; the more tap is left of the close.
//   TC-LS34k THE RECORD of the size: notes read, whole as they stand, with a more tap, opened whole, opened and scrolling; the line heights met; the board's place.
//   TC-LS34m zero app errors.
// SITUATIONS (the first words of every line): '375x761+51,31' his phone in the Home Screen app (L.HOME_SCREEN_APP: the 761 layout viewport on the 812 screen, real insets),
// which is where the fault was read; '375x667' (w375h667) and '320x568' (se), the job's two other sizes.
// CT_G558_GEOS=<app,w375h667,se> and CT_G558_GROUPS=<Openings,Gambits,Endgames> narrow a run (a scoped run is never the whole gate: TC-LS34a is red on it by construction, since
// the denominator is the whole file). CT_SHOTS=<dir> writes pictures of the first note of one, two and three lines and of the first longer note, closed and opened.
// KNOW ITS LIMIT: headless Chromium's font, not his phone's - where a note's lines break is the browser's, so the count of notes by lines is this machine's (the rule read is
// the app's own: up to three whole, more for the rest). The stepping is done by pressing the app's own buttons from inside the page (a click, not a finger); only the more and
// less taps are real presses. Sideways lessons (LS12) and a lesson on a wide screen are not read here: gates 398 and 429. Practice is read on the Italian Game only.
// CONTROL-RECORD: 0b642105 2026-12-25 total=34 red=18 scope=env:CT_G558_GROUPS=Endgames,trial:b692f5e69e90 how=#557 QA49 (batch 18, B17), one narrowed run in the browser: gates/pairs/jobs/a-lessons-note-shows-whole-on-his-phone-2026-12-23.json, break the-more-tap-is-gone: a note longer than the room shows its three whole lines and nothing says there is more: no more tap, so the rest cannot be opened - red: TC-LS34a, TC-LS34c, TC-LS34d, TC-LS34e, TC-LS34f, TC-LS34k; each of them passes on the code as it stands (43 of 43 in the checks' own run, k6)
const L=require('../lib');const D=require('../drive/lesson');const path=require('path');
const pick=(env,all)=>{const w=(process.env[env]||'').split(',').filter(Boolean);return w.length?all.filter(x=>w.includes(x)):all;};
const SIZES={app:{label:'375x761+51,31',go:(name)=>L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name,store:Object.assign({},L.HOME_SCREEN_APP.store,{ct_pool:'3'})})))},
  w375h667:{label:'375x667',go:(name)=>L.launch({geo:'w375h667',name,store:{ct_pool:'3'}})},se:{label:'320x568',go:(name)=>L.launch({geo:'se',name,store:{ct_pool:'3'}})}};
const GEOS=pick('CT_G558_GEOS',Object.keys(SIZES));const GROUPS=pick('CT_G558_GROUPS',['Openings','Gambits','Endgames']);
const norm=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();
// ── what there is to read: every line of lessons.js, by the title the app gives it
const FILE=(()=>{const had=global.window;global.window={};const f=path.join(__dirname,'../../lessons.js');delete require.cache[require.resolve(f)];require(f);const C=global.window.CTLESSONS;if(had===undefined)delete global.window;else global.window=had;
  const groupOf=(cat)=>/gambit/i.test(cat)?'Gambits':/endgame/i.test(cat)?'Endgames':'Openings';   /* chess.jsx groupOf */
  const lessons=[];for(const k of ['OPENINGS','ENDGAMES','MORE'])for(const o of (C[k]||[])){if(!o||!Array.isArray(o.line))continue;
    lessons.push({name:o.name,group:groupOf(o.cat||''),notes:(o.notes||[]).map(norm),vars:(o.vars||[]).map(v=>({title:o.name+': '+v.name,notes:(v.notes||[]).map(norm)})),fails:(o.fails||[]).map(v=>({title:o.name+': '+v.name,notes:(v.notes||[]).map(norm)}))});}
  const by={};let lines=0,notes=0;for(const o of lessons){by[o.name]=o;lines+=1+o.vars.length+o.fails.length;notes+=o.notes.length+o.vars.reduce((s,v)=>s+v.notes.length,0)+o.fails.reduce((s,v)=>s+v.notes.length,0);}
  return {lessons,by,lines,notes};})();

// ── the page's side: one reading of the bubble, and the app's own buttons pressed from inside the page
const SETUP=()=>{const r1=v=>Math.round(v*10)/10;const q=k=>document.querySelector('[data-ct="'+k+'"]');const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  const vis=e=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1;};
  const named=(name)=>[...document.querySelectorAll('button')].find(e=>e.getAttribute('aria-label')===name&&vis(e))||null;
  const box=e=>{if(!e)return null;const r=e.getBoundingClientRect();return [r1(r.left),r1(r.top),r1(r.right),r1(r.bottom)];};
  let _g=null;const grid=()=>{if(_g&&_g.isConnected&&vis(_g))return _g;_g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&vis(d)&&getComputedStyle(d).visibility!=='hidden').sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0]||null;return _g;};
  /* what an element draws: its own words and what it or anything in it draws before or after (::before, ::after) */
  const pseudo=(x)=>{let s='';for(const p of ['::before','::after']){const c=getComputedStyle(x,p).content;if(c&&c!=='none'&&c!=='normal')s+=' '+c.replace(/^["']|["']$/g,'');}return s;};
  const drawn=(e)=>{let s=(e.innerText||'');for(const x of [e,...e.querySelectorAll('*')])s+=pseudo(x);return s.replace(/\s+/g,' ').trim();};
  const wordsOf=(root,re)=>{for(const x of [root,...root.querySelectorAll('*')]){if(!vis(x))continue;for(const p of ['::before','::after']){const cs=getComputedStyle(x,p),c=cs.content;if(c&&c!=='none'&&c!=='normal'&&re.test(c))return {el:x,box:box(x),says:c.replace(/^["']|["']$/g,''),fs:parseFloat(cs.fontSize)};}}
    for(const x of root.querySelectorAll('*')){if(vis(x)&&!x.children.length&&re.test(x.textContent||''))return {el:x,box:box(x),says:(x.textContent||'').trim(),fs:parseFloat(getComputedStyle(x).fontSize)};}return null;};
  const reach=(el,cx,cy)=>{const on=(x,y)=>{if(x<0||y<0||x>=innerWidth||y>=innerHeight)return false;const h=document.elementFromPoint(x,y);return !!h&&(h===el||el.contains(h));};if(!on(cx,cy))return null;
    let l=cx,r=cx,t=cy,b=cy;while(on(l-0.5,cy))l-=0.5;while(on(r+0.5,cy))r+=0.5;while(on(cx,t-0.5))t-=0.5;while(on(cx,b+0.5))b+=0.5;return [r1(l),r1(t),r1(r),r1(b)];};
  const taps=()=>{const bb=q('lesson-bubble');if(!bb)return {};const bs=[...bb.querySelectorAll('button,[role="button"]')].filter(vis);const cl=q('lesson-bubble-close');
    const more=bs.find(e=>e!==cl&&/\bmore\b/i.test(drawn(e)))||null;const less=bs.find(e=>e!==cl&&e!==more&&/\bless\b/i.test((e.getAttribute('aria-label')||'')+' '+drawn(e)))||null;return {bb,cl,more,less};};
  /* one reading. deep: also the more tap's reach and the close's hit (dearer; asked for where a more tap is drawn) */
  const read=(deep)=>{const bb=q('lesson-bubble'),tx=q('lesson-bubble-txt');if(!bb||!tx)return {none:true,line:!!q('lesson-note-line')};
    const wq=tx.getBoundingClientRect(),bq=bb.getBoundingClientRect();const tcs=getComputedStyle(tx);
    const qs=[];const tw=document.createTreeWalker(tx,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode())){if(!/\S/.test(n.data))continue;const rg=document.createRange();rg.selectNodeContents(n);for(const x of rg.getClientRects())if(x.width>0.5&&x.height>2)qs.push(x);}
    qs.sort((a,b)=>a.top-b.top);const ls=[];for(const x of qs){const last=ls[ls.length-1];if(!last||x.top>last.t+6)ls.push({t:x.top,b:x.bottom});else{last.b=Math.max(last.b,x.bottom);}}
    const vt=Math.max(wq.top,bq.top,0),vb=Math.min(wq.bottom,bq.bottom,innerHeight);let vin=0,cut=0;for(const x of ls){if(x.t>=vt-1&&x.b<=vb+1)vin++;else if(x.b>vt+1&&x.t<vb-1)cut++;}
    const clamp=[tx,...tx.querySelectorAll('*')].filter(e=>{const v=getComputedStyle(e).webkitLineClamp;return v&&v!=='none';}).length;
    const mvE=q('lesson-bubble-move'),top=q('lesson-top'),ml=q('lesson-moves-line'),g=grid();const T=taps();
    const o={mv:mvE?(mvE.innerText||'').trim():'',text:(tx.innerText||'').replace(/\s+/g,' ').trim(),n:ls.length,vin,cut,lh:parseFloat(tcs.lineHeight),fs:parseFloat(tcs.fontSize),mfs:mvE&&vis(mvE)?parseFloat(getComputedStyle(mvE).fontSize):null,clamp,oy:tcs.overflowY,sh:tx.scrollHeight,ch:tx.clientHeight,
      bub:box(bb),win:[r1(wq.top),r1(wq.bottom)],top:top?box(top):null,ml:ml&&vis(ml)?box(ml).join(','):null,bd:g?box(g).join(','):null,vw:innerWidth,vh:innerHeight,
      fade:[...bb.querySelectorAll('[data-ct="lesson-bubble-fade"]')].some(vis),more:null,less:null,clHit:null};
    if(T.more){const w=wordsOf(T.more,/\bmore\b/i);o.more={box:box(T.more),words:w&&w.box,says:w&&w.says,fs:w&&w.fs};
      if(deep&&w){const cx=w.box[2]-Math.min(20,(w.box[2]-w.box[0])/2),cy=(w.box[1]+w.box[3])/2;o.more.at=[r1(cx),r1(cy)];o.more.reach=reach(T.more,cx,cy);}}
    if(T.less){const w=wordsOf(bb,/\bless\b/i);o.less={box:box(T.less),words:w&&w.box,says:w&&w.says,fs:w&&w.fs};if(deep&&w){const cx=(w.box[0]+w.box[2])/2,cy=(w.box[1]+w.box[3])/2;o.less.at=[r1(cx),r1(cy)];o.less.reach=reach(T.less,cx,cy);}}
    if(deep&&T.cl){const r=T.cl.getBoundingClientRect();const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);o.clHit=!!h&&(h===T.cl||T.cl.contains(h));o.cl=box(T.cl);}
    return o;};
  const title=()=>{const e=q('lesson-name');return e?(e.getAttribute('title')||e.innerText||'').replace(/\s+/g,' ').trim():null;};
  const playIcon=()=>{const p=named('Play or pause');const ic=p&&p.querySelector('[data-icon]');return ic?ic.getAttribute('data-icon'):null;};
  /* after a lesson or a line was opened: the intro card away, the demo paused, back at its start */
  const start=async()=>{let why='';for(let i=0;i<80;i++){const got=[...document.querySelectorAll('button')].find(x=>/^Watch the moves/.test((x.innerText||'').trim())&&vis(x));if(got){got.click();await sleep(40);continue;}
      const k=playIcon();if(k==null){await sleep(50);why='no play button';continue;}if(k==='line-pause'){named('Play or pause').click();await sleep(30);continue;}why='';break;}
    for(let i=0;i<400;i++){const tx=q('lesson-bubble-txt');if(tx&&/^Tap the round play button to watch/.test((tx.innerText||'').trim()))break;const bk=named('Back a move');if(!bk||bk.disabled)break;bk.click();await sleep(6);}
    await sleep(20);const tx=q('lesson-bubble-txt');return {title:title(),at0:!!tx&&/^Tap the round play button to watch/.test((tx.innerText||'').trim()),icon:playIcon(),why,r:read(false)};};
  /* forward a move at a time from where the demo stands, reading each note; stops at the line's end, or on a note that draws a more tap (read deep, for the press) */
  const walk=async(wantN)=>{const rows=[];let last=null;for(let i=0;i<400;i++){if(playIcon()==='reset')return {rows,stop:'end'};const f=named('Forward a move');if(!f||f.disabled)return {rows,stop:'end'};
      f.click();await sleep(8);let r=read(false);if(r.none){await sleep(60);r=read(false);}if(!r.none&&r.mv===last){await sleep(40);r=read(false);if(r.mv===last)return {rows,stop:'stuck',at:last};}
      if(!r.none&&r.more)r=read(true);rows.push(r);last=r.mv;if(!r.none&&r.more)return {rows,stop:'more'};if(!r.none&&wantN&&wantN.includes(r.n)&&r.vin===r.n)return {rows,stop:'shot'};}
    return {rows,stop:'cap'};};
  /* the More sheet's lines of this lesson: how many of each, or one of them pressed */
  const sheet=async(kind,k)=>{const m=named('More for this lesson');if(!m)return {err:'no More button'};m.click();await sleep(60);
    const vs=[...document.querySelectorAll('[data-ct="lesson-sheet-lines"] button')].filter(vis),fs=[...document.querySelectorAll('[data-ct="lesson-fail"]')].filter(vis);
    const pickd=kind==='var'?vs[k]:kind==='fail'?fs[k]:null;if(pickd){const says=(pickd.innerText||'').trim();pickd.click();await sleep(40);return {vars:vs.length,fails:fs.length,says};}
    const fl=q('lesson-more-flip');let bd=fl;while(bd&&getComputedStyle(bd).position!=='fixed')bd=bd.parentElement;if(bd)bd.click();await sleep(80);return {vars:vs.length,fails:fs.length,closed:!q('lesson-more-flip')};};
  /* the next lesson of the group, by the lesson's own button (in its More sheet where the row is folded into it) */
  const next=async()=>{const find=()=>[...document.querySelectorAll('button')].find(e=>/^Next lesson/.test(e.getAttribute('aria-label')||'')&&vis(e))||null;let nx=find(),opened=false;
    if(!nx){const m=named('More for this lesson');if(!m)return {err:'no Next lesson button and no More button'};m.click();await sleep(60);opened=true;nx=find();}
    if(!nx)return {err:'no Next lesson button, in the row or the sheet'};const lab=nx.getAttribute('aria-label');
    if(nx.disabled||/this is the last/.test(lab)){if(opened){const fl=q('lesson-more-flip');let bd=fl;while(bd&&getComputedStyle(bd).position!=='fixed')bd=bd.parentElement;if(bd)bd.click();await sleep(80);}return {last:true,lab};}
    nx.click();await sleep(50);return {lab};};
  const toEnd=()=>{const tx=q('lesson-bubble-txt');if(!tx)return null;tx.scrollTop=tx.scrollHeight;tx.dispatchEvent(new Event('scroll'));return new Promise(r=>setTimeout(()=>{const o=read(false);const wq=tx.getBoundingClientRect();
      const tw=document.createTreeWalker(tx,NodeFilter.SHOW_TEXT);let n,lastB=null,lastT=null;while((n=tw.nextNode())){if(!/\S/.test(n.data))continue;const rg=document.createRange();rg.selectNodeContents(n);for(const x of rg.getClientRects())if(x.width>0.5&&x.height>2&&(lastB==null||x.bottom>lastB)){lastB=x.bottom;lastT=x.top;}}
      o.lastIn=lastB!=null&&lastT>=wq.top-1&&lastB<=wq.bottom+1;o.atEnd=tx.scrollTop+tx.clientHeight>=tx.scrollHeight-1;tx.scrollTop=0;tx.dispatchEvent(new Event('scroll'));r(o);},200));};
  window.__g558={read,title,start,walk,sheet,next,toEnd};return true;};
const pg=(b,fn,...a)=>b.page.evaluate(([fn,a])=>window.__g558[fn](...a),[fn,a]);
const ply=(mv)=>{const m=/^(\d+)(\.|…)\s/.exec(mv||'');return m?(m[2]==='.'?2*(+m[1])-1:2*(+m[1])):-1;};
const eq=(a,b)=>!!a&&!!b&&a.length===b.length&&a.every((v,i)=>Math.abs(v-b[i])<=0.5);
const ex=(a,n)=>a.slice(0,n==null?3:n);

L.run(async()=>{
  L.note('lessons.js: '+FILE.lessons.length+' lessons, '+FILE.lines+' lines, '+FILE.notes+' notes to read at each size');
  for(const gk of GEOS){const S=SIZES[gk],T=S.label+' ';const b=await S.go('g558-'+gk);
    const rec={near:1e9,lines:0,read:0,seen:new Set(),wrongTitle:[],wrongText:[],wrongPly:[],missing:[],by:{1:0,2:0,3:0,4:0},lhs:{},
      b:{n:0,bad:[]},c:{n:0,bad:[]},d:{n:0,bad:[],minW:1e9,minH:1e9},e:{n:0,whole:0,scroll:0,bad:[]},f:{n:0,bad:[],less:0,lessBad:[]},g:{n:0,bad:[],boards:new Set(),mls:new Set()},h:{bad:[],fs:new Set(),mfs:new Set(),wfs:new Set()},i:{n:0,slow:0,bad:[]},shots:{},errs:[]};
    let lastTap=0,lastAt=[-99,-99],tapN=0;
    /* a real press, at a person's pace where the last one was at this very spot (HM14: a second tap within 350 ms and 24 points is dropped once what the first pressed is gone) */
    const press=async(x,y)=>{const w=450-(Date.now()-lastTap);if(w>0&&Math.abs(x-lastAt[0])<=30&&Math.abs(y-lastAt[1])<=30)await b.page.waitForTimeout(w);await b.page.mouse.click(x,y);lastTap=Date.now();lastAt=[x,y];await b.page.waitForTimeout(90);};
    const wantN=process.env.CT_SHOTS?[1,2,3]:null;
    const shot=async(k)=>{if(!process.env.CT_SHOTS||rec.shots[k])return;rec.shots[k]=1;await b.shot('557-ls34-'+S.label.replace(/[^0-9x]+/g,'-').replace(/-$/,'')+'-'+k);};
    /* one note, judged */
    const judge=(r,where,base,noteWant)=>{rec.read++;const nn=Math.min(4,Math.max(1,r.n));rec.by[nn]++;rec.lhs[r.lh]=(rec.lhs[r.lh]||0)+1;rec.h.fs.add(r.fs);if(r.mfs!=null)rec.h.mfs.add(r.mfs);
      if(noteWant!=null&&norm(r.text)!==noteWant)rec.wrongText.push(where+': "'+norm(r.text).slice(0,50)+'" for "'+noteWant.slice(0,50)+'"');
      const onScreen=r.bub[0]>=-0.5&&r.bub[2]<=r.vw+0.5&&r.bub[1]>=-0.5;const underTop=!r.top||r.bub[1]>=r.top[3]+3-0.5;if(r.top)rec.near=Math.min(rec.near,Math.round((r.bub[1]-r.top[3])*10)/10);const mlT=base.mlBox?base.mlBox[1]:null,bdT=base.bdBox?base.bdBox[1]:null;
      const overFoot=(mlT==null||r.bub[3]<=mlT+0.5)&&(bdT==null||r.bub[3]<=bdT+0.5);const inBub=r.win[0]>=r.bub[1]-0.5&&r.win[1]<=r.bub[3]+0.5;
      if(r.n<=3){rec.b.n++;if(!(r.n>=1&&r.vin===r.n&&r.cut===0&&!r.more&&!r.fade&&r.clamp===0&&inBub&&onScreen&&underTop&&overFoot))rec.b.bad.push(where+' ('+r.n+' line'+(r.n>1?'s':'')+', '+r.vin+' whole, '+r.cut+' cut'+(r.more?', a more tap':'')+(r.fade?', a fade':'')+'; text '+r.win.join('-')+' in bubble '+r.bub[1]+'-'+r.bub[3]+(r.top?', top row to '+r.top[3]:'')+', line height '+r.lh+')');}
      else{rec.c.n++;const m=r.more;const wordsOk=!!m&&!!m.words&&/\bmore\b/i.test(m.says||'')&&m.words[1]>=r.bub[1]-0.5&&m.words[3]<=r.bub[3]+0.5&&m.words[0]>=r.bub[0]-0.5&&m.words[2]<=r.bub[2]+0.5&&m.words[3]<=r.win[1]+1&&m.words[1]>=r.win[1]-r.lh-1;
        if(!(r.vin>=3&&r.cut===0&&wordsOk&&r.clamp===0&&inBub&&onScreen&&underTop&&overFoot))rec.c.bad.push(where+' ('+r.n+' lines, '+r.vin+' whole, '+r.cut+' cut, '+(m?('more "'+m.says+'" at '+(m.words&&m.words.join(','))):'NO MORE TAP')+'; text '+r.win.join('-')+' in bubble '+r.bub[1]+'-'+r.bub[3]+')');
        if(m&&m.fs!=null)rec.h.wfs.add(m.fs);
        if(m){rec.d.n++;const q=m.reach;const w=q?q[2]-q[0]:0,h=q?q[3]-q[1]:0;rec.d.minW=Math.min(rec.d.minW,w);rec.d.minH=Math.min(rec.d.minH,h);
          if(!(q&&w>=43.5&&h>=43.5&&(mlT==null||q[3]<=mlT+0.5)&&(bdT==null||q[3]<=bdT+0.5)&&r.clHit===true))rec.d.bad.push(where+' (reach '+(q?w+' by '+h+', to '+q[3]:'none: the word is not the topmost thing at its middle')+(mlT!=null?', moves line at '+mlT:'')+', close hit '+r.clHit+')');}}
      rec.g.n++;rec.g.boards.add(r.bd);rec.g.mls.add(r.ml);if(r.bd!==base.bd||r.ml!==base.ml)rec.g.bad.push(where+' (board '+r.bd+' for '+base.bd+', moves line '+r.ml+' for '+base.ml+')');
      if(r.fs<12||(r.mfs!=null&&r.mfs<12)||(r.more&&r.more.fs!=null&&r.more.fs<12))rec.h.bad.push(where+' (text '+r.fs+', move '+r.mfs+', more '+(r.more&&r.more.fs)+')');};
    /* a note that draws a more tap: pressed, read open, and (the first of the size) closed again by less */
    /* gives back the note as it stands when it is done with it: opened, or closed again by less */
    const open=async(r,where,base)=>{if(!r.more||!r.more.words)return null;rec.e.n++;const w=r.more.words;const cy=(w[1]+w[3])/2;tapN++;const cx=w[2]-Math.min(20,(w[2]-w[0])/2);   /* on the word 'more' itself. Every other press went 60 or more to the left on the same button, so that two never fell on one spot; since LS43 a chess word under that wide button keeps a 44 of its own there, and the nearer of the two takes the tap. press() waits instead (HM14) */
      await shot('longer-closed');await press(cx,cy);let o=await pg(b,'read',true);if(o.none||(o.more&&!o.less)){await b.page.waitForTimeout(250);o=await pg(b,'read',true);}
      if(o.none){rec.e.bad.push(where+' (no bubble after the press)');return null;}let now=o;await shot('longer-opened');
      let whole=o.vin===o.n&&o.cut===0&&!o.more;let scrolled=false;if(!whole&&!o.more&&/auto|scroll/.test(o.oy)&&o.sh>o.ch+1){const z=await pg(b,'toEnd');scrolled=!!z&&z.lastIn&&z.atEnd&&o.fade&&o.cut===0;}
      if(whole)rec.e.whole++;else if(scrolled)rec.e.scroll++;else rec.e.bad.push(where+' (after the press '+o.vin+' of '+o.n+' lines whole, '+o.cut+' cut'+(o.more?', still a more tap':'')+', text '+o.sh+' in '+o.ch+', '+o.oy+')');
      rec.f.n++;const topOk=!o.top||o.bub[1]>=o.top[1]-0.5;const foot=Math.abs(o.bub[3]-r.bub[3])<=0.1;const mlT=base.mlBox?base.mlBox[1]:null,bdT=base.bdBox?base.bdBox[1]:null;const clear=(mlT==null||o.bub[3]<=mlT+0.5)&&(bdT==null||o.bub[3]<=bdT+0.5)&&o.bub[1]>=-0.5;
      if(!(topOk&&foot&&clear&&o.clHit===true))rec.f.bad.push(where+' (opened '+o.bub[1]+'-'+o.bub[3]+', top row from '+(o.top&&o.top[1])+', foot was '+r.bub[3]+', close hit '+o.clHit+')');
      rec.g.n++;if(o.bd!==base.bd||o.ml!==base.ml)rec.g.bad.push(where+' opened (board '+o.bd+' for '+base.bd+', moves line '+o.ml+' for '+base.ml+')');
      if(o.less&&o.less.fs!=null){rec.h.wfs.add(o.less.fs);if(o.less.fs<12)rec.h.bad.push(where+' (less '+o.less.fs+')');}
      if(rec.f.less<6&&whole){rec.f.less++;const l=o.less;const q=l&&l.reach;const ok0=!!l&&!!l.words&&/\bless\b/i.test(l.says||'')&&!!q&&q[2]-q[0]>=43.5&&q[3]-q[1]>=43.5&&(mlT==null||q[3]<=mlT+0.5);
        let c=null;if(l&&l.at){await press(l.at[0],l.at[1]);c=await pg(b,'read',true);if(c&&!c.none)now=c;}
        const back=!!c&&!c.none&&!!c.more&&!c.less&&eq(c.bub,r.bub)&&c.vin===r.vin&&c.bd===base.bd&&c.ml===base.ml;
        if(!(ok0&&back))rec.f.lessBad.push(where+' (less '+(l?('"'+l.says+'" reach '+(q?(q[2]-q[0])+' by '+(q[3]-q[1]):'none')):'NOT DRAWN')+'; after it '+(c&&!c.none?('bubble '+c.bub[1]+'-'+c.bub[3]+' for '+r.bub[1]+'-'+r.bub[3]+', more '+!!c.more):'no reading')+')');}
      return now;};
    /* one line: its title, its start, every note */
    const line=async(want)=>{const s=await pg(b,'start');rec.lines++;if(s.title!==want.title){rec.wrongTitle.push('"'+s.title+'" for "'+want.title+'"');}
      if(!s.at0||!s.r||s.r.none){rec.missing.push(want.title+' (the demo did not stand at its start: '+JSON.stringify({at0:s.at0,icon:s.icon,why:s.why})+')');return;}
      const B=x=>x?x.split(',').map(Number):null;const base={bd:s.r.bd,ml:s.r.ml,bdBox:B(s.r.bd),mlBox:B(s.r.ml)};rec.g.boards.add(base.bd);rec.g.mls.add(base.ml);let k=0,lastRow=null;
      for(let guard=0;guard<80;guard++){const w=await pg(b,'walk',wantN&&wantN.length?wantN:null);
        for(const r of w.rows){k++;const where=want.title+' '+(r.none?'(move '+k+')':r.mv);if(r.none){rec.missing.push(where+' (no bubble)');continue;}
          if(ply(r.mv)!==k)rec.wrongPly.push(where+' is move '+ply(r.mv)+', expected '+k);const nw=want.notes[k-1];if(nw!=null)rec.seen.add(want.title+'\u0001'+k);
          judge(r,where,base,nw==null?null:nw);lastRow={r,where};}
        if(w.stop==='more'){const r=w.rows[w.rows.length-1];const now=await open(r,want.title+' '+r.mv,base);if(now&&lastRow)lastRow.r=now;continue;}
        if(w.stop==='shot'){const r=w.rows[w.rows.length-1];await shot(r.n+'-line'+(r.n>1?'s':''));wantN.splice(wantN.indexOf(r.n),1);continue;}
        if(w.stop!=='end')rec.missing.push(want.title+' (the walk stopped: '+w.stop+(w.at?' at '+w.at:'')+')');break;}
      if(k!==want.notes.length)rec.missing.push(want.title+' ('+k+' moves stepped for '+want.notes.length+' notes)');
      if(lastRow){rec.i.n++;const slow=rec.lines<=3||rec.lines%8===0;if(slow)rec.i.slow++;await b.page.waitForTimeout(slow?300:60);const z=await pg(b,'read',false);const r=lastRow.r;   /* the last note may stand opened (a longer one, just pressed): it is held to the reading of it opened, taken after the press. Until batch 18 the word less told that it was open and then only the board, the moves line and the words were compared; a note longer than the opened room scrolls and has its less at its end only, so it was held to the closed one */
        const same=!z.none&&z.text===r.text&&z.bd===r.bd&&z.ml===r.ml&&eq(z.bub,r.bub)&&z.n===r.n&&z.vin===r.vin&&z.lh===r.lh&&!!z.more===!!r.more;
        if(!same)rec.i.bad.push(lastRow.where+' (then '+JSON.stringify({bub:r.bub,n:r.n,vin:r.vin,lh:r.lh})+', '+(slow?300:60)+' ms later '+JSON.stringify(z.none?z:{bub:z.bub,n:z.n,vin:z.vin,lh:z.lh,less:!!z.less})+')');}};
    try{await b.open();await b.page.evaluate(SETUP);
      for(const grp of GROUPS){let first=true;
        try{await D.openLesson(b,grp,0);await b.page.evaluate(SETUP);}catch(e){rec.missing.push(grp+' (its first lesson did not open: '+String(e).slice(0,140)+')');continue;}
        for(let n=0;n<200;n++){const t=await pg(b,'title');const o=FILE.by[t];
          if(!o){rec.missing.push(grp+' (a lesson titled "'+t+'" is not in lessons.js)');}
          else{try{await line({title:o.name,notes:o.notes});
              for(const [kind,list] of [['var',o.vars],['fail',o.fails]])for(let k=0;k<list.length;k++){const p=await pg(b,'sheet',kind,k);if(p.err||!p.says){rec.missing.push(list[k].title+' (not in the More sheet: '+JSON.stringify(p)+')');continue;}await line(list[k]);}
            }catch(e){rec.missing.push(t+' ('+String(e).slice(0,160)+')');}}
          const nx=await pg(b,'next');if(nx.err){rec.missing.push(grp+' after "'+t+'" ('+nx.err+')');break;}if(nx.last)break;first=false;}
      }
      // ── practice, on the Italian Game: the same bubble with no header
      const pr=[];if(GROUPS.includes('Openings')){const steps=[['practice-m0',()=>D.states['practice-m0'](b)],['practice-wrong',()=>b.move('d2','d4',900)],['practice-correct',async()=>{await D.tapBtn(b,/^Try again$/,600);await b.move('e2','e4',1200);}]];
        for(const [st,go] of steps){let r=null,o=null,err=null;
          try{await go();await b.settle(700);await b.page.evaluate(SETUP);r=await pg(b,'read',true);
            if(!r.none&&r.more&&r.more.words){const w=r.more.words;await press(w[2]-Math.min(20,(w[2]-w[0])/2),(w[1]+w[3])/2);o=await pg(b,'read',true);if(process.env.CT_SHOTS)await b.shot('557-ls34-'+S.label.replace(/[^0-9x]+/g,'-').replace(/-$/,'')+'-'+st+'-opened');
              if(o&&!o.none&&o.less&&o.less.at){await press(o.less.at[0],o.less.at[1]);}}}catch(e){err=String(e).slice(0,160);}
          pr.push({st,r,o,err});}}
      rec.pr=pr;
    }catch(e){rec.errs.push(String(e&&e.stack||e).slice(0,300));}
    // ── the lines
    const want=FILE.lessons.filter(o=>GROUPS.includes(o.group));let wl=0,wn=0;const miss=[];for(const o of want)for(const x of [{title:o.name,notes:o.notes},...o.vars,...o.fails]){wl++;wn+=x.notes.length;x.notes.forEach((s,i)=>{if(!rec.seen.has(x.title+'\u0001'+(i+1)))miss.push(x.title+' move '+(i+1));});}
    const whole=GROUPS.length===3;
    L.say(whole&&FILE.lines>=222&&FILE.notes>=2330&&rec.lines===FILE.lines&&rec.read===FILE.notes&&!miss.length&&!rec.missing.length&&!rec.wrongTitle.length&&!rec.wrongText.length&&!rec.wrongPly.length&&!rec.errs.length,
      T+'TC-LS34a DENOMINATOR '+rec.lines+' of '+FILE.lines+' lines of lessons.js were opened under their own titles and '+rec.read+' of '+FILE.notes+' notes were on the screen in the bubble, word for word, each under its move'+(whole?'':' (A SCOPED RUN: '+GROUPS.join(', ')+', '+wl+' lines and '+wn+' notes of them)')+(miss.length?'; never read: '+ex(miss).join('; ')+(miss.length>3?' and '+(miss.length-3)+' more':''):''),
      {missing:ex(rec.missing,6),wrongTitle:ex(rec.wrongTitle),wrongText:ex(rec.wrongText),wrongPly:ex(rec.wrongPly),errs:rec.errs});
    L.say(rec.b.n>0&&!rec.b.bad.length,T+'TC-LS34b every note of up to three lines shows whole: '+(rec.b.n-rec.b.bad.length)+' of '+rec.b.n+' ('+rec.by[1]+' of one line, '+rec.by[2]+' of two, '+rec.by[3]+' of three), each line inside the text\'s window, the bubble under the top row (the nearest it came: '+(rec.near<1e9?rec.near:'-')+') and over the moves line, no more tap, fade or clamp on it'+(rec.b.bad.length?': NOT '+ex(rec.b.bad).join('; '):''),ex(rec.b.bad,8));
    L.say(rec.c.n>0&&!rec.c.bad.length,T+'TC-LS34c every longer note shows three whole lines and ends in a more tap: '+(rec.c.n-rec.c.bad.length)+' of '+rec.c.n+' notes of four lines or more'+(rec.c.n?'':' (NONE MET: the line cannot fail)')+(rec.c.bad.length?': NOT '+ex(rec.c.bad).join('; '):''),ex(rec.c.bad,8));
    L.say(rec.d.n>0&&rec.d.n===rec.c.n&&!rec.d.bad.length,T+'TC-LS34d the more tap takes a finger: on '+(rec.d.n-rec.d.bad.length)+' of '+rec.d.n+' it is the topmost thing over 44 by 44 or more round its word (the least met: '+(rec.d.n?rec.d.minW+' by '+rec.d.minH:'-')+'), ends above the moves line, and the close is still hit at its middle'+(rec.d.bad.length?': NOT '+ex(rec.d.bad).join('; '):''),ex(rec.d.bad,8));
    L.say(rec.e.n>0&&rec.e.n===rec.c.n&&!rec.e.bad.length,T+'TC-LS34e a press on more shows the rest: of '+rec.e.n+' notes '+rec.e.whole+' then stand whole and '+rec.e.scroll+' scroll to their last line under the fade'+(rec.e.bad.length?': NOT '+ex(rec.e.bad).join('; '):''),ex(rec.e.bad,8));
    L.say(rec.f.n>0&&!rec.f.bad.length&&rec.f.less>0&&!rec.f.lessBad.length,T+'TC-LS34f opened, the bubble is over the top row at most and its foot has not moved ('+(rec.f.n-rec.f.bad.length)+' of '+rec.f.n+'), and less closes it again to what it was ('+(rec.f.less-rec.f.lessBad.length)+' of the first '+rec.f.less+', its word 44 by 44 to a finger)'+(rec.f.bad.length?': NOT '+ex(rec.f.bad).join('; '):'')+(rec.f.lessBad.length?': LESS '+ex(rec.f.lessBad).join('; '):''),{bad:ex(rec.f.bad,6),less:ex(rec.f.lessBad,6)});
    const bds=[...rec.g.boards],vwOf=gk==='se'?320:375;const full=bds.length>0&&bds.every(x=>{if(!x)return false;const q=x.split(',').map(Number);return Math.abs((q[2]-q[0])-vwOf)<=0.5;});
    L.say(rec.g.n>0&&!rec.g.bad.length&&full,T+'TC-LS34g the board and the moves line do not move by a pixel: in '+(rec.g.n-rec.g.bad.length)+' of '+rec.g.n+' readings (every note, and every longer one opened) they are where the line started; the board '+bds.map(x=>{const q=(x||'').split(',').map(Number);return (q[2]-q[0])+' wide at '+q[1];}).join(' | ')+', the moves line at '+[...rec.g.mls].map(x=>(x||'').split(',')[1]).join(' | ')+(rec.g.bad.length?': MOVED '+ex(rec.g.bad).join('; '):''),ex(rec.g.bad,6));
    L.say(rec.read>0&&!rec.h.bad.length&&[...rec.h.fs].every(v=>v>=12),T+'TC-LS34h nothing under 12 points: the note\'s text '+[...rec.h.fs].join(', ')+', its move '+[...rec.h.mfs].join(', ')+', the words more and less '+([...rec.h.wfs].join(', ')||'-'),ex(rec.h.bad,6));
    L.say(rec.i.n>0&&rec.i.slow>0&&!rec.i.bad.length,T+'TC-LS34i the readings are of a screen at rest: the last note of '+(rec.i.n-rec.i.bad.length)+' of '+rec.i.n+' lines read the same a moment later (60 ms; '+rec.i.slow+' of them 300 ms)'+(rec.i.bad.length?': NOT '+ex(rec.i.bad,2).join('; '):''),ex(rec.i.bad,4));
    if(rec.pr&&rec.pr.length){for(const p of rec.pr){const r=p.r,o=p.o;const have=!!r&&!r.none;const okWhole=have&&r.n>=1&&r.vin===r.n&&r.cut===0&&!r.more&&!r.fade;const okMore=have&&!!r.more&&r.cut===0&&r.vin>=3&&!!r.more.reach&&r.more.reach[2]-r.more.reach[0]>=43.5&&r.more.reach[3]-r.more.reach[1]>=43.5&&r.clHit===true&&!!r.cl&&r.more.reach[2]<=r.cl[0]+0.5&&!!o&&!o.none&&o.vin===o.n&&o.cut===0&&!o.more;
        L.say(have&&!r.mv&&r.clamp===0&&r.fs>=12&&(okWhole||okMore),T+'TC-LS34j '+p.st+': "'+(have?r.text.slice(0,70):'')+'" - '+(have?(okWhole?('whole, '+r.n+' line'+(r.n>1?'s':'')+' at '+r.lh):okMore?(r.vin+' of '+r.n+' lines and a more tap left of the close (reach to '+r.more.reach[2]+', close from '+r.cl[0]+'), opened whole ('+o.n+' lines at '+o.lh+')'):('NOT whole and no working more tap: '+r.vin+' of '+r.n+' lines whole, '+r.cut+' cut, more '+JSON.stringify(r.more)+', opened '+JSON.stringify(o&&!o.none&&{vin:o.vin,n:o.n,cut:o.cut,more:!!o.more}))):'no bubble')+(p.err?' ('+p.err+')':''),have?{bub:r.bub,win:r.win,lh:r.lh}:p.err);}}
    else if(GROUPS.includes('Openings'))L.say(false,T+'TC-LS34j practice was not read');else L.note(T+'TC-LS34j practice was NOT READ: a scoped run without Openings');
    const lhs=Object.keys(rec.lhs).sort((a,b)=>b-a).map(k=>rec.lhs[k]+' at '+k).join(', ');
    L.say(rec.read>0&&rec.b.n+rec.c.n===rec.read&&rec.e.n===rec.c.n,T+'TC-LS34k THE RECORD: '+rec.read+' notes read on the screen; '+(rec.b.n-rec.b.bad.length)+' whole as they stand ('+rec.by[1]+' of one line, '+rec.by[2]+' of two, '+rec.by[3]+' of three), '+rec.c.n+' longer with a more tap ('+rec.e.whole+' whole once opened, '+rec.e.scroll+' scrolling under the fade); the lines '+lhs+' points apart; the board '+bds.map(x=>{const q=(x||'').split(',').map(Number);return (q[2]-q[0])+' wide at '+q[1];}).join(' | '));
    L.say(b.errs.length===0,T+'TC-LS34m zero app errors ('+b.errs.length+')',b.errs.slice(0,3));await b.close();}
},'558-a-lessons-note-shows-whole');
