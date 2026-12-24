'use strict';
// GEOMETRY [LS26, batch 18 B11]: the title and the count box stand in other places at each size, so the side line runs at his phone (kunal761, 375x761 with
// insets, R19), the small phone (se, 320x568, where the count box is the first row of the lesson's More sheet), his phone held sideways (812x375 with its real
// insets, 47 at each side and 21 at the foot) and a computer window (1280x800). CT_G510_GEOS picks the sizes, CT_G510_ONLY the blocks.
// THE ENGINE BRANCH, STATED: no launch names ct_pool; no line here reads an engine number (King & Queen Mate answers from its own table).
// gates/regress/510-the-learned-card-goes-and-a-side-line-says-its-name.js - THE LEARNED CARD SHOWS FOR 3 SECONDS AND GOES; A SIDE LINE SAYS ITS NAME, AND THE COUNT
// BOX TAKES HIM BACK TO THE MAIN LINE; STEPPING BACK THROUGH A FINISHED RUN, THE NOTE IS ABOUT THE MOVE ON THE BOARD. TC-LS26-01..06.
//
// WHY [LS26, batch 18; jobs/the-learned-card-fades-and-a-side-line-says-its-name-2026-12-23, his go-ahead of 23 Dec 2026; the app audit's A5-16 and A5-17]: at the end
// of a one-line lesson the LEARNED card lay over the finish card, and over Next lesson, until Keep going was tapped (still there after 12 seconds). While the
// Two Knights Defense played, the title still said Italian Game, and there was no way back to the main line but leaving the lesson. And (the final read of the
// same day) in a finished run stepped back through, the note went on saying 'Complete! ...' over every position.
//
// THE LINES
//  TC-LS26-01  LEARNED: King & Queen Mate, its last move played (from the place where the lesson was left): the card is up within the second, still whole after two,
//              gone 3.5 seconds after the move with no tap at all, fading at the end; then one tap is the next lesson. Upright and sideways.
//  TC-LS26-02  MASTERED, his tenth flawless day of the same lesson, stays: still up after 6 seconds, and Keep going closes it.
//  TC-LS26-03  A SIDE LINE from the lesson's More sheet (the Two Knights Defense of the Italian Game), at every size: the title says both names, whole; the count
//              box says Main line over the lesson's number, 44 tall and under the finger; the board, the title row and the box are where they were.
//  TC-LS26-04  MAIN LINE goes back to the lesson's own line at its start: the title is the lesson's name again, the box the count, the board has not moved.
//  TC-LS26-05  practising the side line the title still says it; a line that shows what goes wrong says its name too; and the longest name of all (the Evans
//              Gambit's Compromised Defense) at 320 wide is two lines that end in dots, in the row it had.
//  TC-LS26-06  THE NOTE OF A FINISHED RUN, stepped back: each position has its move's number, name and the lesson's own words, as the walkthrough has; the start says it
//              is the start; the last position is Complete! again; the board does not move. A move after the line (the mate the app plays out after the Traxler
//              Counterattack) has its name alone.
//  TC-LS33-01  THE FINISH THAT PLAYS ITSELF OUT [batch 18, B11, from B9's reading of 23 Dec 2026] after a clean run of the Traxler Counterattack ("Watch how it finishes"): while the message of the run is
//              up - the day it banked, over the middle of the board; LEARNED over the whole screen when it was the lesson's last line; MASTERED, which stays until it is tapped - no man moves; it has gone
//              before the first move of the finish, and the finish goes on to the mate. (The two moves came 1.4 and 2.2 seconds after his last one, under a note that lay there until 3.2.)
//
// LIMITS: the reduced-motion setting (the card goes without a fade) is not driven. His own phone.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=63 red=8 scope=trial:17306aabde19 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-learned-card-fades-and-a-side-line-says-its-name-2026-12-23.json, break the-learned-card-stays: the tree before: Learned stays over Next lesson until Keep going is tapped - red: TC-LS26-01; the real code (bundle fe7712a0f7ff) 63 of 63 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=63 red=2 scope=trial:ea5fdf474f2d how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-learned-card-fades-and-a-side-line-says-its-name-2026-12-23.json, break mastered-goes-too: MASTERED goes by itself as Learned does - red: TC-LS26-02; the real code (bundle fe7712a0f7ff) 63 of 63 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=63 red=7 scope=trial:67993aa489e6 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-learned-card-fades-and-a-side-line-says-its-name-2026-12-23.json, break the-title-keeps-the-lessons-name: the tree before: the title says Italian Game while the Two Knights Defense plays - red: TC-LS26-03, TC-LS26-05; the real code (bundle fe7712a0f7ff) 63 of 63 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=63 red=4 scope=trial:7315d368645f how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-learned-card-fades-and-a-side-line-says-its-name-2026-12-23.json, break main-line-starts-the-side-line: Main line goes to the start and stays on the side line - red: TC-LS26-04; the real code (bundle fe7712a0f7ff) 63 of 63 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=63 red=4 scope=trial:7fd1e2fcfefa how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-learned-card-fades-and-a-side-line-says-its-name-2026-12-23.json, break the-note-stays-complete: the tree before: in a finished run stepped back the note says Complete! over every position - red: TC-LS26-06; the real code (bundle fe7712a0f7ff) 63 of 63 in the same run
const L=require('../lib');
const D=require('../drive/lesson');
const K=require('../drive/kept');
const fs=require('fs'),path=require('path');
const E=require('../engine-extract');
const SIZE={kunal761:{geo:'kunal761',n:'375x761'},se:{geo:'se',n:'320x568'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47',n:'812x375 sideways'},w1280h800:{geo:'w1280h800',n:'1280x800'}};
const GEOS=(process.env.CT_G510_GEOS||'kunal761,se,w812h375,w1280h800').split(',').filter(Boolean);
const ONLY=(process.env.CT_G510_ONLY||'').split(',').filter(Boolean);const runs=(x)=>!ONLY.length||ONLY.includes(x);
const FULL='kunal761';const SHOTS=process.env.CT_SHOTDIR||null;
const start=async(geo,name,o)=>{const z=SIZE[geo];const b=await L.launch(Object.assign({geo:z.geo,name:'ls26-'+name},z.realInsets?{realInsets:z.realInsets}:{},o||{}));await b.open();return b;};
const arm=(T,e)=>L.say(false,T+'the arm stopped: '+String(e&&e.message||e).slice(0,220));
const errs=(b,T)=>L.say(b.errs.length===0,T+'zero app errors',b.errs.slice(0,3));
const shot=async(b,n)=>{if(SHOTS)await b.page.screenshot({path:path.join(SHOTS,n+'.png')}).catch(()=>{});};
const LIB=(()=>{const w={};new Function('window',fs.readFileSync(process.env.CT_LESSONS||path.join(__dirname,'..','..','lessons.js'),'utf8'))(w);const C=w.CTLESSONS;return [].concat(C.OPENINGS||[],C.ENDGAMES||[],C.MORE||[]);})();
const op=(n)=>LIB.find(o=>o.name===n);
// the squares of move k (from 1) of a lesson's line
const sqOf=(o,line,k)=>{let g=o.fen?E.fromFEN(o.fen):E.initGame(),m=null;for(const s of line.slice(0,k)){m=E.findMoveBySAN(g,s);g=E.makeMove(g,m);}const at=(f,r)=>'abcdefgh'[f]+(8-r);return [at(m.fc,m.fr),at(m.tc,m.tr)];};
const place=(o,k,extra)=>JSON.stringify({[o.name]:Object.assign({p:'p',v:'',k,s:o.line.slice(0,k),msg:'',h:0,m:0,b:o.side==='b'?1:0,f:{K:1,hint:null,stage:o.stages&&o.stages.length>1?1:0}},extra||{})});

// ── readings ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// the title and the box of the count row, as painted: words, box, whether anything of them is cut, and whether a finger on the middle lands on it
const see=(b)=>b.page.evaluate(()=>{const vis=(s)=>[...document.querySelectorAll(s)].find(e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(e).visibility!=='hidden';})||null;const tx=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null;
  const bx=(e)=>{if(!e)return null;const r=e.getBoundingClientRect();return {x:Math.round(r.left*10)/10,y:Math.round(r.top*10)/10,w:Math.round(r.width*10)/10,h:Math.round(r.height*10)/10};};
  const nm=vis('[data-ct="lesson-name"]');let cut=null;if(nm){const rg=document.createRange();rg.selectNodeContents(nm);const t=[...rg.getClientRects()].filter(q=>q.height>0),r=nm.getBoundingClientRect();cut=nm.scrollHeight>nm.clientHeight+1||t.some(q=>q.right>r.right+1);}
  const c=[...document.querySelectorAll('button,[data-ct="lesson-count"]')].find(e=>{const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&(/Main line/.test(e.innerText||'')&&/Lesson \d+ of \d+/.test(e.innerText||'')||/^(Lesson )?\d+ of \d+/.test((e.innerText||'').trim()));})||null;let hit=null,inks=null;
  if(c){const r=c.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);hit=!!h&&(h===c||c.contains(h));inks=[...c.querySelectorAll('span')].every(e=>{const q=e.getBoundingClientRect();return q.width===0||(q.left>=r.left-0.5&&q.right<=r.right+0.5&&e.scrollWidth<=e.clientWidth+1||getComputedStyle(e).display==='inline');});}
  return {name:tx(nm),nameBox:bx(nm),cut,row:bx(vis('[data-ct="lesson-top"]')),box:tx(c),boxAt:bx(c),hit,inks};});
const boardAt=async(b)=>{const g=await b.board();return g?[Math.round(g.x*10)/10,Math.round(g.y*10)/10,Math.round(g.w*10)/10]:null;};
const same=(x,y)=>!!x&&!!y&&x.every((v,i)=>Math.abs(v-y[i])<=0.5);
const moreSheet=async(b)=>{await D.tapBtn(b,/^More for this lesson$/,600);};
// a line of the lesson from its More sheet (not a lesson of the same name elsewhere)
const pick=async(b,re)=>{await moreSheet(b);const e=b.page.locator('[data-ct="lesson-sheet-lines"] button,[data-ct="lesson-fail"]',{hasText:re}).first();await e.scrollIntoViewIfNeeded().catch(()=>{});await e.click({timeout:6000});await b.settle(500);};
const pause=async(b)=>{if((await D.playBtnLabel(b))==='\u23F8')await D.tapBtn(b,/^Play or pause$/,200);};
const countBox=async(b,geo)=>{if(geo==='se')await moreSheet(b);return see(b);};
const closeSheet=async(b,geo)=>{if(geo==='se'){await b.page.mouse.click(8,8);await b.settle(400);}};

// ── 01 and 02 ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function learned(geo){
  const o=op('King & Queen Mate'),N=o.line.length,T='TC-LS26-01 '+SIZE[geo].n+' '+o.name+' learned: ';const b=await start(geo,'learned-'+geo,{store:{ct_lessonplace:place(o,N-1)}});
  try{
    await D.openLesson(b,'Endgames',/^King & Queen Mate$/,{keep:true});await b.settle(1200);const [f,t]=sqOf(o,o.line,N);const name0=(await see(b)).name;
    // every frame from his last move on: when the card came, when it was gone, and how solid it was
    await b.page.evaluate(()=>{const W=window.__cel={t0:0,from:null,to:null,op:[],kind:null,taps:0};addEventListener('pointerdown',()=>{W.taps++;},true);const f=()=>{const e=document.querySelector('[data-ct="celebrate"]'),n=performance.now();if(e){if(W.from===null){W.from=n;W.kind=e.dataset.kind;}const o=getComputedStyle(e).opacity;W.op.push([Math.round(n-W.from),o===''?1:+o]);}else if(W.from!==null&&W.to===null)W.to=n;requestAnimationFrame(f);};requestAnimationFrame(f);});
    await b.tapSq(f);const c=await b.sqCenter(t);const t0=await b.page.evaluate(()=>{window.__cel.t0=performance.now();return 1;});await b.page.mouse.click(c.x,c.y);await b.settle(500);const taps=await b.page.evaluate(()=>window.__cel.taps);await b.settle(3000);
    const w=await b.page.evaluate(()=>{const W=window.__cel;const at=(ms)=>{let v=null;for(const [t,o] of W.op)if(t<=ms)v=o;return v;};return {kind:W.kind,came:W.from===null?null:Math.round(W.from-W.t0),stayed:W.to===null?null:Math.round(W.to-W.from),gone:W.to===null?null:Math.round(W.to-W.t0),at2s:at(2000),last:W.op.length?W.op[W.op.length-1][1]:null,taps:W.taps};});
    const nx=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].filter(x=>/^Next lesson: /.test(x.getAttribute('aria-label')||'')).map(x=>{const r=x.getBoundingClientRect();if(!(r.width>1&&r.height>1))return null;const cx=r.left+r.width/2,cy=r.top+r.height/2,h=document.elementFromPoint(cx,cy);return {x:cx,y:cy,h:r.height,hit:!!h&&(h===x||x.contains(h)),to:x.getAttribute('aria-label').slice(13)};}).filter(Boolean);return e.find(x=>x.hit)||e[0]||null;});
    L.say(!!t0&&w.kind==='learned'&&w.came!==null&&w.came<1200,T+'DENOMINATOR the mate is given, and the card says LEARNED',w);
    L.say(w.at2s===1&&w.gone!==null&&w.gone<=3500&&w.taps===taps,T+'it is whole after two seconds and gone 3.5 seconds after the move, with no tap',w);
    L.say(w.last!==null&&w.last<0.5,T+'it fades at the end',{last:w.last});
    L.say(!!nx&&nx.hit&&nx.h>=43.5,T+'Next lesson is under the finger',nx);if(geo===FULL)await shot(b,'557-ls26-after-learned-375x761');
    if(nx){await b.page.mouse.click(nx.x,nx.y);await b.settle(900);}const n1=(await see(b)).name;L.say(!!nx&&n1===nx.to&&n1!==name0,T+'and one tap is the next lesson',{from:name0,to:n1});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}
async function mastered(){
  const o=op('King & Queen Mate'),N=o.line.length,T='TC-LS26-02 '+SIZE[FULL].n+' '+o.name+', his tenth flawless day: ';const days=[...Array(9)].map((_,i)=>'2026-10-'+String(10+i));
  const b=await start(FULL,'mastered',{store:{ct_lessonplace:place(o,N-1),ct_learnprog:JSON.stringify({[o.name]:{learned:true,days,bseq:1}})}});
  try{
    await D.openLesson(b,'Endgames',/^King & Queen Mate\b/,{keep:true});await b.settle(1200);const [f,t]=sqOf(o,o.line,N);await b.move(f,t,900);const kind=()=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="celebrate"]');return e?e.dataset.kind+' '+(getComputedStyle(e).opacity||1):null;});const k0=await kind();await b.settle(5200);const k1=await kind();
    L.say(k0==='mastered 1'&&k1==='mastered 1',T+'MASTERED is still there after six seconds',{first:k0,later:k1});await b.tapText(/^Keep going$/,{wait:500});const k2=await kind();L.say(k2===null,T+'and Keep going closes it',{after:k2});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();
}

// ── 03, 04 and 05 ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function sideLine(geo){
  const z=SIZE[geo].n,A='TC-LS26-03 '+z+' the Two Knights Defense: ',B='TC-LS26-04 '+z+' Main line: ';const b=await start(geo,'side-'+geo);
  try{
    await D.openLesson(b,'Openings',/^Italian Game$/);await D.startDemoPaused(b);const s0=await see(b),c0=await countBox(b,geo);await closeSheet(b,geo);const g0=await boardAt(b);
    await pick(b,/Two Knights Defense$/);await pause(b);await b.settle(500);const s1=await see(b),g1=await boardAt(b),c1=await countBox(b,geo);if(geo===FULL||geo==='w812h375')await shot(b,'557-ls26-side-line-'+(geo===FULL?'375x761':'812x375'));
    L.say(s0.name==='Italian Game'&&/^(Lesson )?\d+ of \d+/.test(c0.box||''),A+'DENOMINATOR on the main line the title is the lesson\'s name and the box the count',{name:s0.name,box:c0.box});
    L.say(s1.name==='Italian Game: Two Knights Defense'&&s1.cut===false,A+'the title says both names, whole',{name:s1.name,cut:s1.cut,at:s1.nameBox});
    L.say(/Main line/.test(c1.box||'')&&/Lesson \d+ of \d+/.test(c1.box||'')&&!!c1.boxAt&&c1.boxAt.h>=43.5&&c1.boxAt.w>=44&&c1.hit&&c1.inks,A+'the count box says Main line over the lesson\'s number, 44 tall, its words whole, under the finger',{box:c1.box,at:c1.boxAt,hit:c1.hit,whole:c1.inks});
    L.say(same(g0,g1)&&!!s1.row&&Math.abs(s1.row.y-s0.row.y)<=0.5&&Math.abs(s1.row.h-s0.row.h)<=0.5&&!!c0.boxAt&&!!c1.boxAt&&Math.abs(c0.boxAt.y-c1.boxAt.y)<=0.5&&Math.abs(c0.boxAt.h-c1.boxAt.h)<=0.5,A+'the board, the title row and the box are where they were',{board:[g0,g1],row:[s0.row,s1.row],box:[c0.boxAt,c1.boxAt]});
    if(!c1.boxAt||!/Main line/.test(c1.box||''))throw new Error('no Main line in the count box');
    await b.page.mouse.click(c1.boxAt.x+c1.boxAt.w/2,c1.boxAt.y+c1.boxAt.h/2);await b.settle(400);const p=await D.demoPly(b),lab=await D.playBtnLabel(b);await pause(b);await b.settle(400);const s2=await see(b),g2=await boardAt(b),c2=await countBox(b,geo);await closeSheet(b,geo);await D.fwd(b,5);const nt=await D.noteText(b);
    L.say(s2.name==='Italian Game'&&p>=0&&p<=1&&lab!=null&&/^(Lesson )?\d+ of \d+/.test(c2.box||''),B+'it goes back to the lesson\'s own line at its start, and the box is the count again',{name:s2.name,ply:p,box:c2.box});
    L.say(same(g0,g2),B+'the board has not moved',{board:[g0,g2]});L.say(/^3\S* Bc4/.test(nt||''),B+'and its third move is the Italian Game\'s, 3.Bc4',{note:(nt||'').slice(0,60)});
  }catch(e){arm(A,e);}
  errs(b,A);await b.close();
}
async function otherNames(){
  const z=SIZE[FULL].n;{const T='TC-LS26-05 '+z+' ';const b=await start(FULL,'names');
  try{
    await D.openLesson(b,'Openings',/^Italian Game$/);await D.startDemoPaused(b);await pick(b,/Two Knights Defense$/);await pause(b);await D.tapBtn(b,/^(✋ Now I'll try it|Now I'll try it)$/,700);await b.move('e2','e4',1200);const s1=await see(b),n1=await D.noteText(b);
    L.say(s1.name==='Italian Game: Two Knights Defense'&&/Main line/.test(s1.box||'')&&/\u2713 e4/.test(n1||''),T+'practising the Two Knights Defense the title still says it, and the box is Main line',{name:s1.name,box:s1.box,note:(n1||'').slice(0,50)});
    await D.openLesson(b,'Endgames',/^King & Queen Mate$/);await D.startDemoPaused(b);await pick(b,/Stalemate in the corner$/);await pause(b);const s2=await see(b);L.say(s2.name==='King & Queen Mate: Stalemate in the corner'&&/Main line/.test(s2.box||''),T+'a line that shows what goes wrong says its name too',{name:s2.name,box:s2.box});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();}
  {const T='TC-LS26-05 '+SIZE.se.n+' the longest name: ';const b=await start('se','longest');
  try{
    const side=[];for(const o of LIB)for(const v of o.vars||[])side.push([(o.name+': '+v.name).length,o,v]);side.sort((x,y)=>y[0]-x[0]);const [,o,v]=side[0];const grp=/gambit/i.test(o.cat)?'Gambits':/endgame/i.test(o.cat)?'Endgames':'Openings';const esc=(s)=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    await D.openLesson(b,grp,new RegExp('^'+esc(o.name)+'$'));await D.startDemoPaused(b);const s0=await see(b),g0=await boardAt(b);await pick(b,new RegExp(esc(v.name)+'$'));await pause(b);await b.settle(500);const s1=await see(b),g1=await boardAt(b);const dots=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('[data-ct="lesson-name"]')].find(x=>x.getBoundingClientRect().height>1);const cs=getComputedStyle(e);return {clamp:cs.webkitLineClamp,lines:Math.round(e.clientHeight/parseFloat(cs.lineHeight)),more:e.scrollHeight>e.clientHeight+1,title:e.title};});await shot(b,'557-ls26-longest-name-320x568');
    L.say(s1.name.indexOf(o.name+': ')===0&&dots.lines<=2&&dots.clamp==='2'&&dots.title===o.name+': '+v.name&&Math.abs(s1.row.h-s0.row.h)<=0.5&&same(g0,g1),T+'"'+o.name+': '+v.name+'" takes at most two lines, ends in dots when they are full, and moves nothing',Object.assign({row:[s0.row,s1.row],board:[g0,g1]},dots));
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();}
}

// ── 06 ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function stepBack(){
  const o=op('Italian Game'),n=o.line.length,z=SIZE[FULL].n;
  {const T='TC-LS26-06 '+z+' the Italian Game, finished and stepped back: ';const b=await start(FULL,'back');
  try{
    await D.states['practice-complete-closed'](b);const last=await D.noteText(b),g0=await boardAt(b);const got=[],boards=[];
    for(let k=n-1;k>=0;k--){await b.tapCt('lesson-over-back',260);got[k]=(await D.noteText(b)||'').trim();boards.push(await boardAt(b));if(k===n-2)await shot(b,'557-ls26-note-stepped-back-375x761');}
    const want=(k)=>Math.ceil(k/2)+(k%2?'.':'\u2026')+' '+o.line[k-1];const words=(k)=>String(o.notes[k-1]||'').trim();const wrong=[];for(let k=1;k<n;k++){const t=(got[k]||'').replace(/\s+/g,' ');if(t.indexOf(want(k))!==0||!t.includes(words(k).slice(0,30)))wrong.push(k+': "'+t.slice(0,60)+'"');}
    L.say(/Complete!/.test(last||'')&&got.length===n,T+'DENOMINATOR the line is finished, and it has '+(n-1)+' positions before the last and a start',{note:(last||'').slice(0,60),steps:got.length});
    L.say(wrong.length===0,T+'at each of them the note is the move\'s number, its name and the lesson\'s words for it',{wrong:wrong.slice(0,4),first:(got[1]||'').slice(0,60),before:(got[n-1]||'').slice(0,60)});
    L.say(/start of the line/.test(got[0]||''),T+'at the start it says so',{note:got[0]});L.say(boards.every(x=>same(g0,x)),T+'the board does not move',{board:g0,moved:boards.filter(x=>!same(g0,x)).slice(0,2)});
    for(let k=0;k<n;k++)await b.tapCt('lesson-over-forward',140);await b.settle(400);const end=await D.noteText(b);L.say(end===last,T+'and at the last position it is Complete! again',{note:(end||'').slice(0,60)});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();}
  {const x=op('Traxler Counterattack'),N=x.line.length,T='TC-LS26-06 '+z+' the Traxler Counterattack, played on to mate: ';const b=await start(FULL,'back-mate',{store:{ct_lessonplace:place(x,N-1)}});
  try{
    await D.openLesson(b,'Gambits',/^Traxler Counterattack$/,{keep:true});await b.settle(500);const [f,t]=sqOf(x,x.line,N);await b.move(f,t,900);const n0=await D.noteText(b);await b.settle(5200);if(await b.page.evaluate(()=>!!document.querySelector('[data-ct="lesson-finish-close"]')))await b.tapCt('lesson-finish-close',400);
    await b.tapCt('lesson-over-back',500);const n1=(await D.noteText(b)||'').replace(/\s+/g,' ').trim();await b.tapCt('lesson-over-back',500);const n2=(await D.noteText(b)||'').replace(/\s+/g,' ').trim();
    L.say(/Watch how it finishes/.test(n0||''),T+'DENOMINATOR the app plays on after his last move',{note:(n0||'').slice(0,80)});
    L.say(/^8\. \S+$/.test(n1),T+'the move after the line has its name alone',{note:n1});L.say(n2.indexOf('7\u2026 '+x.line[N-1])===0&&n2.includes(String(x.notes[N-1]||'').trim().slice(0,30)),T+'and one further back is his last move, with the lesson\'s words',{note:n2.slice(0,90)});
  }catch(e){arm(T,e);}
  errs(b,T);await b.close();}
}

// ── LS33 ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
async function finishSeen(){const x=op('Traxler Counterattack'),N=x.line.length,v=x.vars[0].name,day=(n)=>({learned:true,days:Array.from({length:n},(_,i)=>'2026-11-'+String(i+1).padStart(2,'0')),bseq:1});
  for(const [kind,say,prog] of [['bank','the day banked over the board',{}],['learned','LEARNED over the screen',{[x.name+'\u00A7'+v]:day(1)}],['mastered','MASTERED until it is tapped',{[x.name+'\u00A7'+v]:day(9)}]]){
    const T='TC-LS33-01 '+SIZE[FULL].n+' the Traxler Counterattack, '+say+': ';const b=await start(FULL,'finish-'+kind,{store:{ct_lessonplace:place(x,N-1),ct_learnprog:JSON.stringify(prog)}});
    try{
      await D.openLesson(b,'Gambits',/^Traxler Counterattack$/,{keep:true});await b.settle(600);const [f,t2]=sqOf(x,x.line,N);
      // every 30 milliseconds: is a message up, and which board is it (its men by square)?
      await b.page.evaluate(()=>{const W=window.__fin={log:[],t0:performance.now()};let was='';const sig=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];return g?[...g.children].slice(0,64).map(k=>{const i=k.querySelector('img');return i?i.src.length+i.src.slice(-20):'-';}).join(' '):'';};
        window.__finT=setInterval(()=>{const e=document.querySelector('[data-ct="celebrate"]'),m=((document.querySelector('[data-ct="lesson-moves-line"]')||{}).textContent||'').replace(/\s+/g,''),k=(e?e.dataset.kind:'')+'|'+m+'|'+sig();if(k!==was){was=k;W.log.push({t:Math.round(performance.now()-W.t0),up:e?e.dataset.kind:null,m,n:sig()});}},30);});
      await b.move(f,t2,700);const n0=(await D.noteText(b))||'';let tapped=null;if(kind==='mastered'){await b.settle(4000);tapped=await b.page.evaluate(()=>window.__fin.log.length&&Math.round(performance.now()-window.__fin.t0));await b.tapText(/^Keep going$/,{wait:200});}
      const mate=await K.until(b,14000,async()=>b.page.evaluate(()=>/#/.test(((document.querySelector('[data-ct="lesson-moves-line"]')||{}).textContent||''))));await b.settle(600);
      const log=await b.page.evaluate(()=>{clearInterval(window.__finT);return window.__fin.log;}),up=log.filter(e=>e.up),his=up.length?up[0].m:null,gone=up.length?log.find(e=>e.t>up[up.length-1].t&&!e.up):null;
      const under=up.filter(e=>e.m!==his),after=gone?log.filter(e=>e.t>=gone.t&&e.m!==his):[];
      L.say(/Watch how it finishes/.test(n0)&&up.length>0&&up[0].up===kind,T+'DENOMINATOR his last move ends the run clean, "Watch how it finishes", and the message comes up',{note:n0.slice(0,70),kind:up.length?up[0].up:null});
      L.say(up.length>0&&!under.length&&!!gone,T+'no man moves while it is up, from '+(up.length?up[0].t:'?')+' to '+(gone?gone.t:'?')+' ms'+(under.length?' - '+under.length+' MOVED, the first at '+under[0].t:''),{under:under.map(e=>[e.t,e.m.slice(-18)]).slice(0,3),tapped});
      L.say(!!mate&&!!gone&&after.length>=2&&after[0].t-gone.t>=300&&after[0].t-gone.t<=2500,T+'then the finish plays on to the mate, its first move '+(gone&&after.length?after[0].t-gone.t:'?')+' ms after the message has gone',{mate:!!mate,moves:after.map(e=>[e.t,e.m.slice(-12)]).slice(0,4)});
    }catch(e){arm(T,e);}
    errs(b,T);await b.close();}
}

L.run(async()=>{
  if(runs('learned'))for(const g of GEOS.filter(g=>g===FULL||g==='w812h375'))await learned(g);
  if(runs('mastered'))await mastered();
  if(runs('side'))for(const g of GEOS)await sideLine(g);
  if(runs('names'))await otherNames();
  if(runs('back'))await stepBack();
  if(runs('finish'))await finishSeen();
},'510-the-learned-card-goes-and-a-side-line-says-its-name');
