'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; no line here reads an engine number.
// gates/regress/479-lessons-keep-your-place.js - LESSONS KEEP YOUR PLACE: CLOSING ONE BRINGS THE LIST BACK WHERE IT WAS, ITS ROW MARKED FOR A MOMENT, AND
// A LESSON OPENED AGAIN - FROM ITS ROW, FROM HOME'S CONTINUE, AFTER THE APP WAS CLOSED - OPENS AT THE MOVE WHERE IT WAS LEFT. TC-LS18a..p.
//
// WHY [#557 batch 18 B5; jobs/lessons-keep-your-place-2026-12-23, his B on question 267, Wed 23 Dec 2026; the app audit's A5-06 and A5-07]. Closing the 41st
// lesson of the Openings put the list back at its top, 3,125 points away. Two moves into practice the note read 3 of 5; after a restart Home's Continue
// opened the intro card with the demo at its start behind it, and all that was left of the lesson was its name. What closes it: from row 19 and row 41
// that row is back on screen, at 375 and 320; Continue from Home and Continue after a restart both come back at 3 of 5 with no intro card.
//
// HOW IT READS. A lesson's row is a button with a king badge; a marked row is one drawn unlike every other row (its background and its box-shadow),
// so nothing here leans on a hook the change added. A position is the 64 squares' own pictures, compared before and after. The app is closed by loading
// the page again with the same storage. The bulb's squares are the ones painted in its colour (as gates 48 and 84 read them).
// NODE (block rule), over every lesson, every line of it and every move of the line, with the app's own functions taken out of chess.jsx by name:
//  TC-LS18a a place kept in the demo or in practice leads back to that line, that move and that position; where the close cut off the book's answer it is
//           played; a run where the king answers for himself is played again move by move, and where the close cut his answer off the move is taken back with
//           its note; a finished one, or a value of any other kind, leads to the start
// THE LIST (375x761 with his insets, 320x568, 812x375 with the real insets, 1280x800):
//  TC-LS18b PRECONDITION the Openings with every section open hold row 19 and row 41, further down than one screen
//  TC-LS18c from row 41, and from row 19 with only its own section open: the lesson closed, the row is on the screen, whole, where it was tapped
//  TC-LS18d and it is drawn unlike the others at once, and like them again within 3 seconds
//  TC-LS18e the sections are open and closed as they were
//  TC-LS18f with a word typed in the filter: the word and its rows are still there, and the row
//  TC-LS18g two lessons further on with Next: the row of the lesson he left is on the screen, marked
// THE PLACE (375x761 with his insets):
//  TC-LS18h a first visit opens with the intro card; the second does not, and its demo plays from the start
//  TC-LS18i two moves into practice: the note says 3 of 5; the lesson closed, from its row, from Home's Continue, and from Continue after the app was
//           closed: the same note, the same position, no intro card
//  TC-LS18j four moves into the demo: the same three ways, the demo at move 4, standing still
//  TC-LS18k in one of the other lines (the Two Knights Defense of the Italian Game): Continue after a restart comes back to that line, and the next
//           right move is praised with that line's own words
//  TC-LS18l a lesson where the king answers for himself (Queen Mate: the Box Method), one move in: Continue after a restart has the same position and
//           note, and the move the bulb lights is taken; closed in the moment before the king answers, it comes back at his own turn with no note that the
//           king is moving
//  TC-LS18q [batch 18, B9, the final read's lessons-6] the same close, off the demo's line, in a lesson on the exact table (King & Queen Mate) and in one judged on the board (Queen Mate: the Box Method): opened
//           again it is his turn, and the bulb lights a move, which is taken. Until then it lit nothing until his next move had been answered
//  TC-LS18m practice before its first move: Continue after a restart is practice at its first move
//  TC-LS18n a finished lesson opens at its demo, with no intro card
//  TC-LS18o a phone from before: with progress in a lesson and no kept places, Continue opens it with no intro card
//  TC-LS18p a kept value of any other kind opens the lesson at its start, and nothing breaks
// NOT COVERED: a real iPhone closing the app; the kept place on another device (it stays on this one, and the privacy page's list is as it was).
// CELLS: CT_G479_CELLS=rule,list,list320,listside,listdesk,place,lines,odd picks cells (all by default).
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=72 red=29 scope=trial:db84f230ad25 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/lessons-keep-your-place-2026-12-23.json, break list-back-at-its-top: closing a lesson puts the list back at its top, as before this job, and marks no row - red: TC-LS18c, TC-LS18d, TC-LS18g, TC-LS18q; the real code (bundle 39506f5e5230) 72 of 72 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=72 red=9 scope=trial:9e84941053bf how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/lessons-keep-your-place-2026-12-23.json, break place-kept-for-the-sitting-only: the place is kept while the app is open and is gone once it is closed, so Continue after a restart opens the demo at its start - red: TC-LS18j, TC-LS18i, TC-LS18k, TC-LS18l, TC-LS18q, TC-LS18m; the real code (bundle 39506f5e5230) 72 of 72 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=72 red=2 scope=trial:0f7645f2c1c7 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/lessons-keep-your-place-2026-12-23.json, break other-line-with-the-lessons-own-words: one of a lesson's other lines comes back with the main line's notes, so the next right move is praised for something it does not do - red: TC-LS18k, TC-LS18q; the real code (bundle 39506f5e5230) 72 of 72 in the same run
const fs=require('fs'),path=require('path');const L=require('../lib');const D=require('../drive/lesson');const E=require('../engine-extract');
const CELLS=(process.env.CT_G479_CELLS||'rule,list,list320,listside,listdesk,place,lines,odd').split(',').map(s=>s.trim()).filter(Boolean);
// THIS GATE'S CHECKS GO THROUGH `say`, ITS OWN NAME FOR L.say [batch 18, QA49]: gates/control-audit.js counts `L.say(` lines, and with none in the file no control record of this gate could be read.
// CONTROL-ASSERT-CALL: say
const say=L.say;const short=(e)=>String(e&&e.message||e).split('\n')[0].slice(0,200);const KEY='ct_lessonplace';
const library=()=>{const w={};new Function('window',fs.readFileSync(process.env.CT_LESSONS||path.join(__dirname,'..','..','lessons.js'),'utf8'))(w);const C=w.CTLESSONS||{};return [].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]);};

// ── node: every place of every line leads back to it ──
function rule(){const src=fs.readFileSync(process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx'),'utf8').split('\n');const WANT=['lessonIsFree','lessonLineKey','lessonPlaceAt'],at={},starts=[];
  src.forEach((l,i)=>{if(/^(async\s+function|function|const|let|var)\s/.test(l))starts.push(i);});starts.forEach((s,n)=>{const m=/^(?:function|const)\s+([A-Za-z_$][\w$]*)/.exec(src[s]);if(m&&WANT.includes(m[1]))at[m[1]]=src.slice(s,starts[n+1]).join('\n');});
  const miss=WANT.filter(n=>!at[n]);if(miss.length){say(false,'node: TC-LS18a PRECONDITION chess.jsx has the functions that keep a lesson\'s place (missing: '+miss.join(', ')+')',null);return;}
  const F=new Function('fromFEN','initGame','findMoveBySAN','makeMove','cleanSAN',WANT.map(n=>at[n]).join('\n')+'\nreturn {'+WANT.join(',')+'};')(E.fromFEN,E.initGame,E.findMoveBySAN,E.makeMove,E.cleanSAN);
  const str=(g)=>g.board.map(r=>r.map(p=>p?(p.c==='w'?p.t.toUpperCase():p.t):'.').join('')).join('/')+' '+g.turn;
  const LIB=library();const bad=[];let demo=0,prac=0,cut=0,free=0,lines=0;const no=(o,v,w)=>{if(bad.length<6)bad.push(o.name+(v?' / '+v:'')+': '+w);else bad.push('');};
  for(const op of LIB){const all=[['',op]].concat((op.vars||[]).map(v=>[v.name,v]),(op.fails||[]).map(f=>['f:'+f.name,f]));
    for(const [v,o] of all){if(!o||!Array.isArray(o.line))continue;lines++;const n=o.line.length;const key=F.lessonLineKey(op,o.line);if(key!==v){no(op,v,'its line is kept as '+key);continue;}
      for(let k=1;k<=n;k++){const a=F.lessonPlaceAt(op,{p:'d',v,k});demo++;if(!a||a.p!=='d'||a.k!==k||a.line!==o.line)no(op,v,'the demo at move '+k+' does not come back');}
      if(v.slice(0,2)==='f:'){if(F.lessonPlaceAt(op,{p:'p',v,k:1}))no(op,v,'a line that shows what goes wrong came back as practice');continue;}
      let g=op.fen?E.fromFEN(op.fen):E.initGame();const G=[g];for(const s of o.line){const m=E.findMoveBySAN(g,s);if(!m){no(op,v,'no move '+s);break;}g=E.makeMove(g,m);G.push(g);}if(G.length!==n+1)continue;
      const isFree=F.lessonIsFree(op,o.line);
      for(let k=0;k<n;k++){const mine=G[k].turn===op.side;if(isFree){free++;const a=F.lessonPlaceAt(op,{p:'p',v,k,msg:'x',s:o.line.slice(0,k),f:{hint:'a1a2',stage:0}}),to=mine?k:k-1;if(!a||!a.free||str(a.g)!==str(G[Math.max(0,to)])||a.free.hist.length!==Math.max(0,to)+1||a.free.off||a.free.moves!==Math.floor((Math.max(0,to)+1)/2)||(a.free.hint==='a1a2')!==mine||a.msg!==(mine?'x':''))no(op,v,'the run at move '+k+' does not come back');continue;}
        const a=F.lessonPlaceAt(op,{p:'p',v,k,msg:'x',m:1}),to=mine?k:k+1;prac++;if(!mine)cut++;
        if(to>=n){if(a)no(op,v,'a run whose last answer was cut off came back at move '+k);continue;}
        if(!a||a.p!=='p'||a.k!==to||str(a.g)!==str(G[to])||a.msg!=='x'||a.rep.miss!==true||a.rep.hints!==false||a.key!==(v?op.name+'\u00A7'+v:op.name))no(op,v,'practice at move '+k+' does not come back');}
      if(F.lessonPlaceAt(op,{p:'p',v,k:n,s:o.line}))no(op,v,'a finished run came back');}}
  say(LIB.length>=100&&lines>LIB.length&&demo>1500&&prac>1000&&cut>300&&free>20&&!bad.length,'node: TC-LS18a every place kept leads back to its line, its move and its position: '+LIB.length+' lessons, '+lines+' lines, '+demo+' moves of a demo, '+prac+' of practice ('+cut+' where the book\'s answer was cut off) and '+free+' of runs where the king answers for himself'+(bad.length?' - WRONG at '+bad.length+': '+bad.filter(Boolean).join('; '):''),{bad:bad.slice(0,6)});
  const op=LIB.find(o=>o.name==='Italian Game');const odd=[null,undefined,1,'x',true,[],{},{p:'d'},{p:'d',v:1,k:2},{p:'d',v:'',k:'2'},{p:'d',v:'',k:-1},{p:'d',v:'',k:99},{p:'d',v:'gone',k:2},{p:'d',v:'f:gone',k:2},{p:'z',v:'',k:2},{p:'p',v:'',k:2.5},{p:'p',v:'',k:99}];
  const kept=[];for(const x of odd){let a='threw';try{a=F.lessonPlaceAt(op,x);}catch(e){}if(a!==null)kept.push(JSON.stringify(x));}const box=LIB.find(o=>o.name==='Queen Mate: the Box Method');
  for(const x of [{p:'p',v:'',k:2},{p:'p',v:'',k:2,s:'Qd4'},{p:'p',v:'',k:2,s:[1,2]},{p:'p',v:'',k:2,s:['Zz9']}]){let a='threw';try{a=F.lessonPlaceAt(box,x);}catch(e){}if(a!==null)kept.push('box '+JSON.stringify(x));}
  say(!kept.length,'node: TC-LS18a a value of any other kind leads to the lesson\'s start: '+(odd.length+4)+' tried'+(kept.length?', NOT '+kept.join(' '):''),{kept});}

// ── readers ──
// every lesson's row in the list, whether it is on the screen and free to be tapped, and how it is drawn
const ROWS=(b)=>b.page.evaluate(()=>{const tb=[...document.querySelectorAll('[data-ct="tabbar"]')].find(e=>e.getBoundingClientRect().width>0),q=tb&&tb.getBoundingClientRect(),foot=(q&&q.top>innerHeight/2)?q.top:innerHeight;
  const rows=[...document.querySelectorAll('button')].filter(x=>/^\s*[\u2654\u265A]/.test(x.innerText||'')&&x.getBoundingClientRect().width>200);const look=(e)=>{const s=getComputedStyle(e);return s.backgroundColor+'|'+s.backgroundImage+'|'+s.boxShadow+'|'+s.borderTopColor;};
  const all=rows.map(e=>{const r=e.getBoundingClientRect(),n=e.querySelector('span[style*="block"]'),x=r.left+r.width/2,y=r.top+r.height/2,h=(y>0&&y<innerHeight)?document.elementFromPoint(x,y):null;return {name:((n||e).innerText||'').split('\n')[0].replace(/\s*(\u2713.*|\u2605)$/,'').trim(),t:Math.round(r.top*10)/10,b:Math.round(r.bottom*10)/10,on:r.top>=-0.5&&r.bottom<=foot+0.5&&!!h&&(h===e||e.contains(h)),look:look(e)};});
  const c={};all.forEach(r=>{c[r.look]=(c[r.look]||0)+1;});const usual=Object.keys(c).sort((a,d)=>c[d]-c[a])[0];return {foot:Math.round(foot),n:all.length,rows:all.map(r=>({name:r.name,t:r.t,b:r.b,on:r.on,odd:r.look!==usual}))};});
const SECS=(b)=>b.page.evaluate(()=>({open:[...document.querySelectorAll('[aria-expanded]')].filter(e=>e.getAttribute('role')==='button').map(e=>e.getAttribute('aria-expanded')==='true'?1:0).join(''),words:((document.querySelector('input[type="search"]')||{}).value)||''}));
const CARD=(b)=>D.hasBtn(b,/^Watch the moves/);
const SIG=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;const h=(s)=>{let x=5381;for(let i=0;i<s.length;i++)x=((x*33)^s.charCodeAt(i))>>>0;return x.toString(36);};
  const a=[...g.children].slice(0,64).map(k=>{const im=k.querySelector('img');return im?h(im.getAttribute('src')||''):'.';});return {men:a.filter(x=>x!=='.').length,sig:h(a.join(','))};});
// a piece glides for about half a second and its square is empty meanwhile: read until two readings agree
async function still(b){let a=await SIG(b);for(let i=0;i<12;i++){await b.settle(180);const c=await SIG(b);if(a&&c&&a.sig===c.sig)return c;a=c;}return a;}
const LIT=(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;const kids=[...g.children].slice(0,64);const br=kids[63]?(kids[63].innerText||''):'',bl=kids[56]?(kids[56].innerText||''):'';const flip=/h/.test(bl)&&!/a/.test(bl)?true:(/a/.test(br)&&!/h/.test(br)?true:false);
  const out=[];kids.forEach((k,i)=>{if([...k.children].some(d=>d.style&&d.style.background==='rgba(255, 200, 30, 0.75)')){const c=i%8,w=Math.floor(i/8);out.push({sq:String.fromCharCode(97+(flip?7-c:c))+(flip?w+1:8-w),man:!!k.querySelector('img')});}});return out;});
const PLAYING=(b)=>D.playBtnLabel(b);
const note=async(b)=>(await D.noteText(b))||'';
const click=(b,sel)=>b.page.locator(sel).first().click({timeout:6000});
const closeLesson=async(b)=>{await click(b,'button[aria-label="Close lesson"]');await b.settle(120);};
const gotIt=async(b)=>{if(await CARD(b))await D.tapBtn(b,/^Watch the moves/,250);};
// tap the row a player sees: brought to the middle of the screen first, as a scrolling finger would
async function tapRow(b,name){const at=await b.page.evaluate((nm)=>{const e=[...document.querySelectorAll('button')].filter(x=>/^\s*[\u2654\u265A]/.test(x.innerText||'')).find(x=>((x.querySelector('span[style*="block"]')||x).innerText||'').split('\n')[0].replace(/\s*(\u2713.*|\u2605)$/,'').trim()===nm);if(!e)return null;e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,t:Math.round(r.top*10)/10};},name);
  if(!at)throw new Error('no row called '+name);await b.settle(120);await b.page.mouse.click(at.x,at.y);await b.settle(500);return at.t;}
const list=async(b)=>{await b.home();await b.tile('Discover');await b.settle(400);await b.tapText(/^Openings$/,{wait:500});};
// Home by the tab bar, and Continue on the day's card; the marker says the page was not loaded again on the way
async function goHome(b){await b.page.evaluate(()=>{window.__g479=1;});await b.home();await b.settle(300);const ok=await b.page.evaluate(()=>window.__g479===1);if(!ok)throw new Error('the way Home loaded the page again');}
async function cont(b){const t=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="home-today"]');return e?(e.innerText||''):'';});if(!/Continue: /.test(t))throw new Error('Home has no Continue ('+t.slice(0,60)+')');await click(b,'[data-ct="home-today"]');await b.settle(900);}
async function restart(b){await b.open();await b.settle(900);if(await b.page.evaluate(()=>window.__g479===1))throw new Error('the page was not loaded again');}

// ── the list ──
async function lists(at,opt){const T=at+' ';const b=await L.launch({...opt,store:{ct_pool:'3'}});await b.open();
  // one trip: tap the row, close the lesson, read the list as it comes back and again later
  const trip=async(name,go,shot)=>{const s0=await SECS(b),n0=(await ROWS(b)).n;const t0=await tapRow(b,name);const card=await CARD(b);await gotIt(b);if(go)await go();await closeLesson(b);const r1=await ROWS(b);if(shot)await b.shot(shot);await b.settle(2600);const r2=await ROWS(b);const s1=await SECS(b);return {name,t0,card,s0,s1,n0,r1,r2};};
  const row=(r,name)=>r&&r.rows.find(x=>x.name===name);
  const judge=(what,t,name,moved)=>{const a=t&&row(t.r1,name),z=t&&row(t.r2,name);const odd=t?t.r1.rows.filter(x=>x.odd).map(x=>x.name):[],odd2=t?t.r2.rows.filter(x=>x.odd).map(x=>x.name):[];
    say(!!a&&a.on&&(moved||Math.abs(a.t-t.t0)<=1.5),T+'TC-LS18c '+what+': the lesson closed, "'+name+'" is on the screen, whole'+(moved?'':', where it was tapped')+' ('+(a?a.t+' to '+a.b+', tapped at '+t.t0+(a.on?'':' - NOT on the screen, the tab bar at '+t.r1.foot):'NO SUCH ROW')+'); the first row is at '+(t&&t.r1.rows[0]?t.r1.rows[0].t:'?'),{t0:t&&t.t0,a});
    say(!!a&&odd.length===1&&odd[0]===name&&!!z&&odd2.length===0,T+'TC-LS18d '+what+': the row is marked ('+(odd.join(', ')||'NO ROW IS')+' drawn unlike the others) and 3 seconds later it is not ('+(odd2.length?'STILL '+odd2.join(', '):'none')+')',{odd,odd2});
    say(!!t&&t.s1.open===t.s0.open&&t.s1.words===t.s0.words&&t.r1.n===t.n0,T+'TC-LS18e '+what+': the sections are as they were ('+(t?t.s0.open+' and '+t.s1.open:'?')+') and the list has its '+(t?t.n0:'?')+' rows'+(t&&t.s0.words?', the filter still reads "'+t.s1.words+'"':''),t&&{s0:t.s0,s1:t.s1,n:[t.n0,t.r1.n]});};
  let err=null,r0=null,n41='',n19='',one=null,A=null,B=null,C=null,G=null,left='';
  try{await list(b);const heads=()=>b.page.evaluate(()=>[...document.querySelectorAll('[role="button"][aria-expanded]')].length);
    // row 19 with only the first section open, as a player would have it
    await b.page.evaluate(()=>{const e=document.querySelector('[role="button"][aria-expanded="false"]');if(e)e.click();});await b.settle(200);one=await ROWS(b);n19=one.rows[18]?one.rows[18].name:'';if(n19)B=await trip(n19);
    await D.openSections(b);await b.settle(200);r0=await ROWS(b);n41=r0.rows[40]?r0.rows[40].name:'';if(await heads()<3)throw new Error('the list has fewer than three sections');}catch(e){err=short(e);}
  say(!err&&!!r0&&r0.n>=60&&!!n19&&!!n41&&!!one&&one.n<r0.n&&r0.rows[40].t-r0.rows[0].t>1500,T+'TC-LS18b PRECONDITION the Openings: '+(r0?r0.n:'?')+' rows with every section open; row 41 is "'+n41+'", '+(r0&&r0.rows[40]?Math.round(r0.rows[40].t-r0.rows[0].t):'?')+' under the first; row 19 with one section open ('+(one?one.n:'?')+' rows) is "'+n19+'"',{err});
  judge('row 19, one section open',B,n19);
  try{A=await trip(n41,null,'557-ls18-back-from-row-41-'+at.replace(/[+,]/g,'-'));}catch(e){err=short(e);}judge('row 41, every section open',A,n41);
  try{await b.page.locator('input[type="search"]').first().fill('gambit');await b.settle(400);const f=await ROWS(b);const nm=f.rows[Math.min(3,f.n-1)].name;C=await trip(nm);C.nm=nm;C.n=f.n;}catch(e){err=short(e);}
  if(C){judge('row 4 of the '+C.n+' the filter "'+C.s0.words+'" leaves',C,C.nm);say(C.s1.words==='gambit'&&C.r1.n===C.n&&C.n<(r0?r0.n:0),T+'TC-LS18f the filter keeps its word and its '+C.n+' rows of '+(r0?r0.n:'?'),{s:C.s1,n:C.r1.n});}else say(false,T+'TC-LS18f NOT READ ('+err+')',null);
  try{await b.page.locator('input[type="search"]').first().fill('');await b.settle(300);G=await trip(n41,async()=>{for(let i=0;i<2;i++){if(!(await D.hasBtn(b,/^Next lesson: /)))await D.tapBtn(b,/^More for this lesson$/,500);/* under 700 tall the lesson row is the More sheet's first row */await D.tapBtn(b,/^Next lesson: /,700);await gotIt(b);}left=await b.page.evaluate(()=>((document.querySelector('[data-ct="lesson-name"]')||{}).innerText||'').trim());});}catch(e){err=short(e);}
  const g1=G&&row(G.r1,left);say(!!g1&&g1.on&&left!==n41&&G.r1.rows.filter(x=>x.odd).map(x=>x.name).join()===left,T+'TC-LS18g two lessons on from "'+n41+'" with Next: "'+left+'", the lesson he left, is on the screen ('+(g1?g1.t+' to '+g1.b:'NO SUCH ROW')+') and is the row marked',{err,odd:G&&G.r1.rows.filter(x=>x.odd).map(x=>x.name),g1});
  say(b.errs.length===0,T+'TC-LS18 zero app errors',b.errs.slice(0,3));await b.close();}

// ── the place ──
const A='375x761+51,31 ';
const see=async(b)=>({card:await CARD(b),note:(await note(b)).trim(),pos:await still(b),play:await PLAYING(b)});
const sameSee=(x,y)=>!!x&&!!y&&!!x.pos&&!!y.pos&&x.pos.men>=2&&!y.card&&y.note===x.note&&y.pos.sig===x.pos.sig;const tell=(x)=>x?('"'+x.note.slice(0,64)+'"'+(x.card?' WITH THE INTRO CARD':'')):'NOT READ';
async function place(){const T=A+'Italian Game: ';const b=await L.launch({geo:'kunal761',name:'g479-place',store:{ct_pool:'3'}});await b.open();let err=null,first=null,again=null,s=null,s1=null,s2=null,s3=null,d=null,d1=null,d2=null,d3=null;
  // h: the first visit and the second
  try{await list(b);await D.openSections(b);await tapRow(b,'Italian Game');first=await see(b);await gotIt(b);await D.tapBtn(b,/^Play or pause$/,150);for(let i=0;i<20&&(await D.demoPly(b))>0;i++)await D.tapBtn(b,/^Back a move$/,90);await closeLesson(b);await tapRow(b,'Italian Game');const c=await CARD(b);await b.settle(3000);again={card:c,ply:await D.demoPly(b),play:await PLAYING(b)};}catch(e){err=short(e);}
  say(!err&&!!first&&first.card&&!!again&&!again.card&&again.ply>=1,T+'TC-LS18h the first visit opens with the intro card ('+(first&&first.card)+'); the second has none ('+(again?!again.card:'?')+') and its demo plays from the start (at move '+(again&&again.ply)+' after 3.5 seconds)',{err,again});
  // j: the demo at move 4
  err=null;try{if(await PLAYING(b)!=='\u25B6')await D.tapBtn(b,/^Play or pause$/,150);for(let i=0;i<20&&(await D.demoPly(b))>4;i++)await D.tapBtn(b,/^Back a move$/,90);for(let i=0;i<20&&(await D.demoPly(b))<4;i++)await D.tapBtn(b,/^Forward a move$/,140);await b.settle(300);d=await see(b);
    await closeLesson(b);await tapRow(b,'Italian Game');await b.settle(2500);d1=await see(b);await closeLesson(b);await goHome(b);await cont(b);await b.settle(2500);d2=await see(b);await restart(b);await cont(b);await b.settle(2500);d3=await see(b);}catch(e){err=short(e);}
  say(!err&&!!d&&/^2\S* Nc6/.test(d.note)&&[d1,d2,d3].every(x=>sameSee(d,x)&&x.play==='\u25B6'),T+'TC-LS18j four moves into the demo, '+tell(d)+': from its row '+tell(d1)+'; Home\'s Continue '+tell(d2)+'; Continue after a restart '+tell(d3)+'; standing still ('+[d1,d2,d3].map(x=>x?x.play:'?').join(' ')+')',{err,want:d&&d.note,got:[d1,d2,d3].map(x=>x&&x.note)});
  // i: two moves into practice
  err=null;try{await D.toEnd(b);await D.tapBtn(b,/^(\u270B Now I'll try it|Now I'll try it)$/,700);await b.move('e2','e4',1200);await b.settle(400);await b.move('g1','f3',1200);await b.settle(600);s=await see(b);
    await closeLesson(b);await list(b);await D.openSections(b);await tapRow(b,'Italian Game');await b.settle(600);s1=await see(b);   // opened from Home, so closing it shows Discover, as before: the list again, and its row
    await closeLesson(b);await goHome(b);await cont(b);s2=await see(b);await restart(b);await cont(b);s3=await see(b);await b.shot('557-ls18-continue-after-a-restart-375x761');}catch(e){err=short(e);}
  say(!err&&!!s&&/^3 of 5 \u00b7 \u2713 Nf3, correct/.test(s.note)&&[s1,s2,s3].every(x=>sameSee(s,x)),T+'TC-LS18i two moves into practice, '+tell(s)+': from its row '+tell(s1)+'; Home\'s Continue '+tell(s2)+'; Continue after a restart '+tell(s3)+'; the same position each time, no intro card',{err,want:s&&s.note,got:[s1,s2,s3].map(x=>x&&[x.card,x.note,x.pos&&x.pos.sig===(s&&s.pos&&s.pos.sig)])});
  // and the run goes on from there to its end: the wrong try is still on the record, the day is kept as before
  let fin='',days=-1;err=null;try{for(const [f,t] of [['f1','c4'],['c2','c3'],['d2','d3']]){await b.move(f,t,1200);if(/Complete!/.test(await note(b)))break;}await b.settle(900);fin=await note(b);days=await b.page.evaluate(()=>{try{const p=JSON.parse(localStorage.getItem('ct_learnprog')||'{}')['Italian Game'];return p&&p.days?p.days.length:0;}catch(e){return -1;}});}catch(e){err=short(e);}
  say(!err&&/Complete!/.test(fin)&&/No mistakes/.test(fin)&&days===1,T+'TC-LS18i played on from there to the end it is one clean run: "'+fin.slice(0,80)+'", days kept '+days,{err});
  // n: finished
  let f=null;err=null;try{const x=b.page.locator('[data-ct="lesson-finish-close"]');if(await x.count())await x.first().click({timeout:4000});await b.settle(400);await closeLesson(b);await b.settle(300);await list(b);await D.openSections(b);await tapRow(b,'Italian Game');const c=await CARD(b);f={card:c,play:await PLAYING(b),note:await note(b)};}catch(e){err=short(e);}
  say(!err&&!!f&&!f.card&&f.play!=null&&!/Complete!/.test(f.note),T+'TC-LS18n finished and opened again: the demo ("'+(f&&f.note.slice(0,40))+'"), no intro card ('+(f?!f.card:'?')+')',{err,f});
  say(b.errs.length===0,A+'TC-LS18 zero app errors',b.errs.slice(0,3));await b.close();}

// ── the other lines, the king who answers for himself, practice before its first move ──
async function lines(){const b=await L.launch({geo:'kunal761',name:'g479-lines',store:{ct_pool:'3'}});await b.open();let err=null,s=null,r=null,after='',own='';const it=library().find(o=>o.name==='Italian Game'),v=(it.vars||[]).find(x=>x.name==='Two Knights Defense');
  const T=A+'Italian Game, Two Knights Defense: ';
  try{await D.openLesson(b,'Openings',/^Italian Game$/);await D.startDemoPaused(b);await D.toEnd(b);await D.pickLine(b,/Two Knights Defense$/,{after:100});/* LS37: its first card is closed by its button */if(await PLAYING(b)==='\u23F8')await D.tapBtn(b,/^Play or pause$/,150);
    await D.toEnd(b);await D.tapBtn(b,/^(\u270B Now I'll try it|Now I'll try it)$/,700);for(const [f,t] of [['e2','e4'],['g1','f3'],['f1','c4']]){await b.move(f,t,1200);await b.settle(400);}s=await see(b);await restart(b);await cont(b);r=await see(b);await b.move('f3','g5',1200);await b.settle(500);after=await note(b);own=String(v.notes[6]||'').trim();}catch(e){err=short(e);}
  const lc=own?(/^(?:Black|White)\b/.test(own)?own:own.charAt(0).toLowerCase()+own.slice(1)).replace(/\.$/,''):'?';   /* RE-KEYED batch 18 B8: after the colon a note goes on in small letters, but Black and White are names and keep their capital (LS33, noteOn) */
  say(!err&&!!s&&/^4 of 6 /.test(s.note)&&sameSee(s,r)&&after.includes(lc)&&/^5 of 6 \u00b7 \u2713 Ng5, correct/.test(after),T+'TC-LS18k three moves into practice, '+tell(s)+'; Continue after a restart '+tell(r)+'; then 4.Ng5 is praised with that line\'s words: "'+after.slice(0,110)+'"',{err,want:lc});
  // l: the king answers for himself
  const Q=A+'Queen Mate: the Box Method: ';err=null;s=r=null;let lit=null,n2='';const box=library().find(o=>o.name==='Queen Mate: the Box Method');
  try{const g=E.fromFEN(box.fen),m=E.findMoveBySAN(g,box.line[0]);const sq=(f,k)=>'abcdefgh'[f]+(8-k);await D.openLesson(b,'Endgames',/^Queen Mate: the Box Method$/);await D.startDemoPaused(b);await D.tapBtn(b,/^(\u270B Now I'll try it|Now I'll try it)$/,700);await b.move(sq(m.fc,m.fr),sq(m.tc,m.tr),1500);await b.settle(700);s=await see(b);
    await restart(b);await cont(b);r=await see(b);await D.tapBtn(b,/^Hints$/,500);lit=await LIT(b);const from=lit.find(x=>x.man),to=lit.find(x=>x!==from);await b.move(from.sq,to.sq,1500);await b.settle(700);n2=await note(b);}catch(e){err=short(e);}
  say(!err&&!!s&&/the king answers/.test(s.note)&&sameSee(s,r)&&/^\S* ?\u2713 \S+: the king answers/.test(n2.replace(/^.*?\u2713/,'\u2713'))&&n2!==s.note,Q+'TC-LS18l one move in, '+tell(s)+'; Continue after a restart '+tell(r)+', the same position; the move the bulb lights ('+(lit?lit.map(x=>x.sq).join(' and '):'NONE')+') is taken: "'+n2.slice(0,60)+'"',{err,lit,n2});
  // l, closed before the king has answered: his own move is taken back, and the note with it
  let c0=null,c1=null;err=null;try{await D.openLesson(b,'Endgames',/^Queen Mate: the Box Method$/);await D.startDemoPaused(b);await D.tapBtn(b,/^(\u270B Now I'll try it|Now I'll try it)$/,700);c0=await see(b);const g=E.fromFEN(box.fen),m=E.findMoveBySAN(g,box.line[0]);await b.tapSq('abcdefgh'[m.fc]+(8-m.fr));const to=await b.sqCenter('abcdefgh'[m.tc]+(8-m.tr));await b.page.mouse.click(to.x,to.y);await b.page.waitForTimeout(60);const mid=await note(b);await restart(b);await cont(b);c1={...await see(b),mid};}catch(e){err=short(e);}
  say(!err&&!!c0&&!!c1&&/king is (moving|thinking)/.test(c1.mid)&&!c1.card&&!!c1.pos&&c1.pos.sig===c0.pos.sig&&!/king is (moving|thinking)|the king answers/.test(c1.note)&&/^(Your move|Stage 1)/.test(c1.note),Q+'TC-LS18l closed while the note read "'+(c1?c1.mid.slice(0,40):'?')+'": Continue after a restart has the position before that move, and '+tell(c1),{err,note:c1&&c1.note});
  // q: the same, off the demo's line: the bulb still has a move. The second move is a step of his own king after which nothing can be taken and there is no stalemate
  for(const [name,first] of [['King & Queen Mate','Qd5+'],['Queen Mate: the Box Method','Qg2']]){const N=A+name+': ',o=library().find(x=>x.name===name),q=(f,k)=>'abcdefgh'[f]+(8-k);err=null;let st=null,mid='',c=null,on=null,n3='',g2=null,step='';
    try{const g=E.fromFEN(o.fen),m=E.findMoveBySAN(g,first);await D.openLesson(b,'Endgames',new RegExp('^'+name.replace(/[&:]/g,'\\$&')+'$'));await D.startDemoPaused(b);await D.tapBtn(b,/^(\u270B Now I'll try it|Now I'll try it)$/,700);await D.ready(b);await b.move(q(m.fc,m.fr),q(m.tc,m.tr),1500);await b.settle(700);st=await see(b);
      const rs=(/the king answers (\S+?)\./.exec(st.note)||[])[1],ng=E.makeMove(g,m),rm=rs&&E.findMoveBySAN(ng,rs);g2=E.makeMove(ng,rm);const k=E.getLegal(g2).find(x=>{if(g2.board[x.fr][x.fc].t!=='k')return false;const z=E.makeMove(g2,x);return !/mate$/.test(E.getStatus(z))&&!E.getLegal(z).some(y=>z.board[y.tr][y.tc]);});step=q(k.fc,k.fr)+' '+q(k.tc,k.tr);
      await b.tapSq(q(k.fc,k.fr));const to=await b.sqCenter(q(k.tc,k.tr));await b.page.mouse.click(to.x,to.y);await b.page.waitForTimeout(60);mid=await note(b);await restart(b);await cont(b);await D.ready(b);await b.settle(400);c=await see(b);
      on=await LIT(b);if(!(on||[]).length){await D.tapBtn(b,/^Hints$/,600);on=await LIT(b);}   // the app keeps the bulb lesson by lesson (ct_hintprefs): step l above left it on in this one, and a tap would put it out
      const from=(on||[]).find(x=>x.man),dest=(on||[]).find(x=>x!==from);if(from&&dest){await b.move(from.sq,dest.sq,1500);await b.settle(700);n3=await note(b);}await D.tapBtn(b,/^Hints$/,300);}catch(e){err=short(e);}
    const lit=on?on.map(x=>x.sq).sort().join(' and '):'NONE',legal=!!g2&&!!on&&on.length===2&&E.getLegal(g2).some(x=>[q(x.fc,x.fr),q(x.tc,x.tr)].sort().join(' and ')===lit);
    say(!err&&!!st&&/the king answers/.test(st.note)&&/king is (moving|thinking)/.test(mid)&&!!c&&!!c.pos&&!!st.pos&&c.pos.sig===st.pos.sig&&legal&&/\u2713 \S+: the king answers/.test(n3),N+'TC-LS18q off the line with '+first+', then closed while the note read "'+mid.slice(0,40)+'" ('+step+'): opened again it is his turn, before that move, and the bulb lights '+lit+(legal?', a legal move':'')+', which is taken: "'+n3.slice(0,60)+'"',{err,note:c&&c.note,on});}
  // m: before the first move
  const M=A+'Ruy L\u00f3pez (Spanish): ';err=null;s=r=null;try{await D.openLesson(b,'Openings',/^Ruy L\u00f3pez \(Spanish\)$/);await D.startDemoPaused(b);await D.tapBtn(b,/^(\u270B Now I'll try it|Now I'll try it)$/,700);s=await see(b);await restart(b);await cont(b);r=await see(b);}catch(e){err=short(e);}
  say(!err&&!!s&&/^Your move/.test(s.note)&&/1 of \d/.test(s.note)&&sameSee(s,r),M+'TC-LS18m practice before its first move, '+tell(s)+'; Continue after a restart '+tell(r),{err});
  say(b.errs.length===0,A+'TC-LS18 zero app errors',b.errs.slice(0,3));await b.close();}

// ── a phone from before, and values of another kind ──
async function odd(){const base={ct_pool:'3',ct_lastlesson:'0',ct_lastlessonname:'Italian Game'};
  {const b=await L.launch({geo:'kunal761',name:'g479-old',store:{...base,ct_learnprog:JSON.stringify({'Italian Game':{learned:true,days:['2026-12-01'],bseq:1}})}});await b.open();let err=null,s=null,o=null;try{await b.settle(700);await cont(b);s={card:await CARD(b),play:await PLAYING(b)};await closeLesson(b);await list(b);await D.openSections(b);await tapRow(b,'Scotch Game');o=await CARD(b);}catch(e){err=short(e);}
    say(!err&&!!s&&!s.card&&s.play!=null&&o===true,A+'TC-LS18o a phone from before, with a day in the Italian Game and no kept places: Continue opens its demo with no intro card ('+(s?!s.card:'?')+'); a lesson it has never opened still has one ('+o+')',{err,s});say(b.errs.length===0,A+'TC-LS18o zero app errors',b.errs.slice(0,3));await b.close();}
  const bad=['null','[]','"x"','7','{bad','{"Italian Game":7}','{"Italian Game":{"p":"p","v":"","k":99}}','{"Italian Game":{"p":"d","v":"gone","k":3}}','{"Italian Game":{"p":"p","v":"","k":3,"msg":{"a":1},"h":"x","b":[]}}'];const got=[];let err=null;
  const b=await L.launch({geo:'kunal761',name:'g479-bad',store:base});await b.open();
  for(const v of bad){try{await b.page.evaluate(([k,v])=>localStorage.setItem(k,v),[KEY,v]);await restart(b);await cont(b);const n=(await note(b)).trim();got.push({v,lesson:await D.inLesson(b),n:n.slice(0,30),play:await PLAYING(b)});await gotIt(b);}catch(e){err=short(e);got.push({v,err});}}
  const wrong=got.filter((g,i)=>!g.lesson||(i<bad.length-1?g.play==null:!/^Your move/.test(g.n)));   // the last one is a place (practice, move 4), with a note that is no text
  say(!wrong.length&&got.length===bad.length,A+'TC-LS18p '+bad.length+' kept values of another kind, one at a time, then Continue: the lesson opens each time'+(wrong.length?' - NOT with '+wrong.map(g=>g.v+' ('+(g.err||g.n)+')').join(', '):''),{err,got});
  say(b.errs.length===0,A+'TC-LS18p zero app errors',b.errs.slice(0,3));await b.close();}

L.run(async()=>{for(const c of CELLS){
    if(c==='rule')rule();
    else if(c==='list')await lists('375x761+51,31',{geo:'kunal761',name:'g479-list'});
    else if(c==='list320')await lists('320x568',{geo:'se',name:'g479-list320'});
    else if(c==='listside')await lists('812x375+0,21,47,47',{geo:'w812h375',realInsets:'0,21,47,47',name:'g479-listside'});
    else if(c==='listdesk')await lists('1280x800',{geo:'w1280h800',name:'g479-listdesk'});
    else if(c==='place')await place();else if(c==='lines')await lines();else if(c==='odd')await odd();else throw new Error('CT_G479_CELLS: no cell called '+c);}
},'479-lessons-keep-your-place');
