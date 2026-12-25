'use strict';
// gates/regress/627-a-player-reports-a-problem.js - REPORT A PROBLEM: A BUTTON IN EVERY MENU AND ON HOME, A SHEET, AND A NOTE THAT CARRIES THE SCREEN AND THE POSITION. US-R443, TC-HM26a..m.
//
// WHY [HM26, batch 18 #557, seat B47; jobs/a-player-reports-a-problem-2026-12-24; question 327 on the Desk, Kunal's answer A of Thu 24 Dec 2026, 6:23pm ET: 'As drawn: in the menu of every screen and at the foot
// of Home'. His question: 'should we have a way for users to give us feedback conveniently if they find an issue?']. Most of it stood since #554 and showed on his account only, and nothing of it was ever sent.
// WHAT IT ASSERTS. The page is the bundle under test with index.html; the server is a stand-in in the page (window.CTCloud.feedbackSend and feedbackOn), which keeps what arrives over a reload of the tab.
//  a  from Home, a review, a lesson, a puzzle, a game against the computer, the page Your openings and a game a friend sent, by the menu's button: the picture that arrives is the screen as it was before the menu opened - compared point by point with a
//     photograph of the page taken before, and against one of the page with the menu open, which it must not be - and drawn at twice the screen's points; his carved icons are files, which a page inside a
//     picture may not load, so the app puts them in: on Home they are a tenth of the screen, and without them the comparison is red (the break his-carved-icons-are-holes-in-the-picture);
//  b  the position that arrives is the one on the board, read piece by piece from the pictures on its squares ('' from Home, where there is no board, and from a friend's game, which goes to nobody); the line says the screen, and in its place the lesson, the
//     puzzle's number, the move, its grade and the sentence; and no name of a player stands in it;
//  c  with the picture's tick out no picture leaves, with the email tick out no address; ticked, the account's own address goes, or signed out the one typed in; what is no address is asked for again and
//     nothing is sent; the last line of the sheet names what goes along, and changes with the ticks;
//  d  with no connection the note waits and the sheet says so; it is there after a restart, with its picture; it goes once the line is back, once and never again; and a note whose answer was lost on its way is sent
//     again under the same id, so it is one note;
//  e  the sixth note of a day is refused with a kind line, and nothing is sent; ten that wait are the most;
//  f  the menu's row and Home's foot fit at every size asked for, at 100, 125 and 150 percent text: nothing under 44 points to tap, no word cut and none under 12 points, no button over another or over the edge;
//     and the sheet fits its screen, or scrolls to its Send; Home stands as it stays from its first frame on (the button's words once started Home's own fitting again and again, and it stood too tall for a second);
//  g  while sending is not on a player sees no button and nothing is sent; his own account sees both, is told so, and shares or copies the note; the function's yes brings the buttons for everybody, is asked
//     for once a day at most, holds without a connection, and goes after three days that had a connection and no yes;
//  h  the error page has the button: one tap sends the error's text, where he was, the position that was on the board and a picture of the page;
//  i  the menu does not wait for the picture: the page is copied after the menu's first frame, and thrown away when the menu closes without a report;
//  j  signing out takes the waiting notes and their pictures off the device; the count of the day stays;
//  k  (no browser) the app's line NOTE and index.html's hand-over agree with functions/note-shape.json, the one shape the function is held to as well; index.html runs as it is, on a stand-in for the SDK;
//  m  zero app errors.
// HOW IT IS RUN IN PIECES: CT_G627_PART=node,places,ticks,line,fit,switch,his,error (any of them), CT_G627_GEO=kunal761,se,w667h375,w820h1180, CT_G627_PLACE='a review' (one place alone). What does not change
// with the size of the screen - the count of the day, an answer that is lost, the sign-out, four of the seven places - is read at his phone only. With neither: everything that a suite run needs (places, ticks and line at
// his phone and 320x568, fit at all four, switch, his and error at his phone).
// CT_G627_KEEP=<folder> keeps the three pictures of every place: the page before the menu, with the menu open, and the one that was sent.
// WHAT IT CANNOT SAY: that Safari draws the picture as Chromium does (a page drawn into a picture is each browser's own); and nothing about the service itself: the function, the rules and his list are gate 628's.
// CONTROL-RECORD: 63c649d9 2026-12-24 total=6 red=1 scope=trial:2e0297c21d2d how=#557 HM26 (batch 18, B47), the break the-menu-is-in-the-picture, CT_G627_PART=places CT_G627_GEO=kunal761 CT_G627_PLACE='a review': 28.6 percent of the points as on the page before the menu, 99.1 as with it open - TC-HM26a red, nothing else
// CONTROL-RECORD: 63c649d9 2026-12-24 total=6 red=1 scope=trial:d02f736ac901 how=#557 HM26 (batch 18, B47), the break the-position-is-the-start-of-the-game, the same part: the note says the first position, the squares rn1qkbnr/ppp2ppp/8/4p3/... - TC-HM26b red, nothing else
// CONTROL-RECORD: d8604dd6 2026-12-24 total=12 red=1 scope=trial:033ba3e74ff5 how=#557 HM26 (batch 18, B47), the break the-pictures-tick-takes-nothing-out, CT_G627_PART=ticks CT_G627_GEO=kunal761: with the tick out a picture of 1218101 bytes went - TC-HM26c red, nothing else
// CONTROL-RECORD: d8604dd6 2026-12-24 total=10 red=4 scope=trial:45477998c8f6 how=#557 HM26 (batch 18, B47), the break a-note-goes-again-after-a-restart, CT_G627_PART=line CT_G627_GEO=kunal761: the note waits on after it has arrived and went three times, its picture stays on the device - the four TC-HM26d lines red that say it goes once and waits no more
// CONTROL-RECORD: d8604dd6 2026-12-24 total=7 red=3 scope=trial:d8b4265ee2a3 how=#557 HM26 (batch 18, B47), the break a-player-sees-the-button-before-sending-is-on, CT_G627_PART=switch CT_G627_GEO=kunal761: the button on Home and in the menu, a picture taken at every menu, and still there after three days without a yes - three TC-HM26g lines red
// CONTROL-RECORD: 90e81335 2026-12-24 total=6 red=1 scope=trial:3345eb98bdea how=#557 HM26 (batch 18, B47), the break his-carved-icons-are-holes-in-the-picture, CT_G627_PART=places CT_G627_GEO=kunal761 CT_G627_PLACE=Home: 92.4 percent of the points as on the page where 98.9 are with his icons in it - TC-HM26a red, nothing else
const L=require('../lib');const fs=require('fs'),path=require('path');
const R=require('../drive/review'),D=require('../drive/lesson'),Z=require('../drive/puzzles'),P=require('../drive/play'),M=require('../drive/map-games');
const SHAPE=JSON.parse(fs.readFileSync(path.join(L.ROOT,'functions','note-shape.json'),'utf8'));
const src=fs.readFileSync(path.join(L.ROOT,'chess.jsx'),'utf8');
const only=(v)=>String(process.env[v]||'').split(',').map(x=>x.trim()).filter(Boolean);
const PARTS=only('CT_G627_PART'),GEO=only('CT_G627_GEO'),PLACE=only('CT_G627_PLACE'),FULL='kunal761';const part=(p)=>!PARTS.length||PARTS.includes(p);const geos=(d)=>GEO.length?d.filter(g=>GEO.includes(g)):d;
const PIECES={};{const m=src.match(/const PIECE_IMG = \{([\s\S]*?)\n\};/);for(const x of (m?m[1]:'').matchAll(/"([wb])([kqrbnp])": "([^"]+)"/g))PIECES[x[3]]=x[1]==='w'?x[2].toUpperCase():x[2];}
const MAIL='sam.rivers@example.com';
/* the stand-in server. ct-test-line: 'up', 'dead' (no answer), 'lost' (the note arrives, the answer does not), 'day' (it takes no more today). What arrived is kept for the tab, its pictures by size and kind; the
   last picture itself is window.__pic. a.on: what the function says to 'is it on?' (null: it is not there); a.user: who is signed in */
const SRV=(a)=>{const K='ct-test-notes',S=()=>JSON.parse(sessionStorage.getItem(K)||'{"notes":{},"tries":0,"asks":0}'),put=(s)=>sessionStorage.setItem(K,JSON.stringify(s));window.__srv=S;window.__pic=null;
  const err=(c)=>Object.assign(new Error(c),{code:c});let real=null;const on=()=>{const C=real;if(!C||C.__n627)return;C.__n627=true;
    C.feedbackOn=async()=>{const s=S();s.asks++;put(s);const v=sessionStorage.getItem('ct-test-on');if(!(v?v==='yes':a.on))throw err('functions/not-found');return true;};
    C.feedbackSend=async(d,f,uid)=>{const line=sessionStorage.getItem('ct-test-line')||'up';let s=S();s.tries++;put(s);if(line==='dead'||!navigator.onLine)throw err('unavailable');if(line==='day')throw err('day');
      if(f){const b=new Uint8Array(await f.arrayBuffer());let t='';for(let i=0;i<b.length;i+=8192)t+=String.fromCharCode.apply(null,b.subarray(i,i+8192));window.__pic=btoa(t);}
      s=S();const was=s.notes[d.id];s.notes[d.id]={d,uid:uid||'',pic:f?{type:f.type,size:f.size}:null,times:((was&&was.times)||0)+1};put(s);if(line==='lost')throw err('unavailable');return {ok:true,out:!uid};};
    if(a.user){C.onAuth=(cb)=>{setTimeout(()=>cb(sessionStorage.getItem('ct-test-out')?null:a.user),50);return()=>{};};C.load=async()=>({ctProgress:{}});/* an account with a document: one without is taken for deleted at the next start (AC19) */C.save=async()=>true;C.signOut=async()=>{sessionStorage.setItem('ct-test-out','1');};}};
  Object.defineProperty(window,'CTCloud',{configurable:true,get:()=>real,set:(v)=>{real=v;on();}});};   // index.html makes its bridge before the app's file runs, and the app asks it who is signed in as it starts
/* the two halves of question i: when the page is copied, and whether the menu stood in it by then */
const WATCH=()=>{window.__copies=[];const o=Node.prototype.cloneNode;Node.prototype.cloneNode=function(d){if(d&&this.id==='root')window.__copies.push({menu:!!document.querySelector('[data-ct="menu-sheet"]'),frames:window.__menuFrames||0});return o.call(this,d);};
  const f=()=>{if(document.querySelector('[data-ct="menu-sheet"]'))window.__menuFrames=(window.__menuFrames||0)+1;else window.__menuFrames=0;requestAnimationFrame(f);};requestAnimationFrame(f);};
/* where Home's foot stands, frame by frame from the first one that shows it, for 3.5 seconds: one place and one set of words, or something jumped */
const FOOT=()=>{window.__foot=[];const T=performance.now();let t0=0;const f=()=>{const e=document.querySelector('[data-ct="home-footrow"]'),now=performance.now();if(e&&!document.getElementById('boot')){t0=t0||now;const q=e.getBoundingClientRect(),v=[Math.round(q.top*10)/10,Math.round(q.height*10)/10,[...e.querySelectorAll('button')].map(x=>(x.innerText||'').trim()||'(flag)').join(' | ')].join(' '),l=window.__foot[window.__foot.length-1];
    if(!l||l.v!==v)window.__foot.push({v,ms:Math.round(now-t0)});}if(!t0||now-t0<3500)if(now-T<20000)requestAnimationFrame(f);};requestAnimationFrame(f);};
const launch=async(o)=>{const b=await L.launch(L.geoOpts({geo:o.geo,name:'627-'+o.name,dev:!!o.dev,dpr:2,store:{ct_pool:'1',...(o.live===false?{}:{ct_fblive:'1'}),...(o.store||{})}}));await b.ctx.addInitScript(SRV,{on:o.on!==false,user:o.user||null});await b.ctx.addInitScript(WATCH);if(o.foot)await b.ctx.addInitScript(FOOT);await b.open();await b.settle(500);return b;};
const SAM={uid:'u-sam',name:'Sam Rivers',email:MAIL,photo:'',ways:['google.com']};
const srv=(b)=>b.page.evaluate(()=>window.__srv());const notes=async(b)=>Object.values((await srv(b)).notes);
const waiting=(b)=>b.page.evaluate(()=>JSON.parse(localStorage.getItem('ct_notes')||'[]'));
const line=(b,v)=>b.page.evaluate((v)=>sessionStorage.setItem('ct-test-line',v),v);
const until=async(b,f,ms,arg)=>{const t=Date.now();while(Date.now()-t<(ms||6000)){if(await b.page.evaluate(f,arg))return true;await b.page.waitForTimeout(80);}return false;};
const txt=(b,ct)=>b.page.evaluate((ct)=>{const e=document.querySelector('[data-ct="'+ct+'"]');return e?(e.textContent||'').replace(/\s+/g,' ').trim():null;},ct);
/* the menu, from whatever screen: its button where one is drawn, else the row 'Menu and settings' of the sheet behind the dots */
const menuBtn=(b)=>b.page.evaluate(()=>{for(const e of document.querySelectorAll('button[aria-label="Menu and settings"]')){const q=e.getBoundingClientRect();if(q.width<2)continue;const x=q.left+q.width/2,y=q.top+q.height/2,h=document.elementFromPoint(x,y);if(h&&(h===e||e.contains(h)))return {x,y};}return null;});
const openMenu=async(b)=>{let p=await menuBtn(b);if(!p){const q=await b.page.evaluate(()=>{for(const e of document.querySelectorAll('button')){if(!/^More/.test(e.getAttribute('aria-label')||''))continue;const q=e.getBoundingClientRect();if(q.width<2)continue;const x=q.left+q.width/2,y=q.top+q.height/2,h=document.elementFromPoint(x,y);if(h&&e.contains(h))return {x,y};}return null;});
    if(!q)throw new Error('no way to the menu on this screen');await b.page.mouse.click(q.x,q.y);await b.settle(500);p=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].filter(x=>/^Menu and settings$/.test((x.innerText||'').trim())).pop();if(!e)return null;e.scrollIntoView({block:'center'});const q=e.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};});if(!p)throw new Error('no row Menu and settings');}
  await b.page.mouse.click(p.x,p.y);if(!await until(b,()=>!!document.querySelector('[data-ct="menu-sheet"]'),4000))throw new Error('the menu did not open');await b.settle(350);};
/* a tap on one of the app's own hooks, scrolled into view; never less than 420 ms after the last one, or the app takes the two for one double tap (HM14) */
const tapCt=async(b,ct)=>{const w=420-(Date.now()-(b.__t627||0));if(w>0)await b.page.waitForTimeout(w);b.__t627=Date.now();await b.page.evaluate((ct)=>{const e=document.querySelector('[data-ct="'+ct+'"]');if(e)e.scrollIntoView({block:'nearest'});},ct);await b.page.locator('[data-ct="'+ct+'"]').first().click({timeout:6000});await b.page.waitForTimeout(120);};
const openSheet=async(b)=>{await openMenu(b);await tapCt(b,'menu-problem');if(!await until(b,()=>!!document.querySelector('[data-ct="problem"]'),4000))throw new Error('the sheet did not open');};
const drawn=(b)=>until(b,()=>{const i=document.querySelector('[data-ct="problem-shot"] img');return !!i&&i.complete&&i.naturalWidth>0;},9000);
const send=async(b)=>{await tapCt(b,'problem-send');return until(b,()=>!!document.querySelector('[data-ct="problem-say"]'),15000);};
/* the pieces on the largest board of the screen, from the pictures on its squares: 'rnbqkbnr/...' as White sees it */
const board=async(b)=>{const g=await b.board();if(!g)return '';const at=await b.page.evaluate(([g,P])=>{const out=[];for(const i of document.querySelectorAll('img')){const p=P[i.getAttribute('src')];if(!p)continue;const q=i.getBoundingClientRect(),x=(q.left+q.width/2-g.x)/g.sq,y=(q.top+q.height/2-g.y)/g.sq;if(q.width<2||x<0||y<0||x>=8||y>=8)continue;out.push([Math.floor(x),Math.floor(y),p]);}return out;},[g,PIECES]);
  const G=Array.from({length:8},()=>Array(8).fill(''));for(const [x,y,p] of at){const c=g.flip?7-x:x,r=g.flip?7-y:y;G[r][c]=p;}return G.map(r=>r.map(p=>p||' ').join('').replace(/ +/g,m=>String(m.length))).join('/');};
/* how much of two photographs is the same: a point counts when the average of the 6x6 dots round it differs by less than 26 of 255 in every colour (letters are drawn a hair apart in a picture) */
const same=(b,x,y)=>b.page.evaluate(async([x,y])=>{const im=async(t)=>{const i=new Image();i.src='data:image/png;base64,'+t;await i.decode();const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);return {w:c.width,h:c.height,d:g.getImageData(0,0,c.width,c.height).data};};
    const p=await im(x),q=await im(y),W=Math.min(p.w,q.w),H=Math.min(p.h,q.h);let n=0,k=0;const avg=(o,X,Y,j)=>{let s=0;for(let a=0;a<6;a++)for(let e=0;e<6;e++)s+=o.d[((Y+a)*o.w+X+e)*4+j];return s/36;};
    for(let Y=0;Y+6<=H;Y+=12)for(let X=0;X+6<=W;X+=12){n++;let ok=true;for(let j=0;j<3&&ok;j++)if(Math.abs(avg(p,X,Y,j)-avg(q,X,Y,j))>26)ok=false;if(ok)k++;}return {share:n?k/n:0,n,a:[p.w,p.h],b:[q.w,q.h]};},[x,y]);
const pct=(v)=>(Math.round(v*1000)/10)+'%';
const PLACES=[
  {k:'Home',go:async b=>{await b.home();await b.settle(700);},screen:/screen=Home/,has:[],not:/(lesson|move|moves|said|number)=/,board:false},
  {k:'a review',store:()=>R.ownStore(),go:async b=>{await R.openOwn(b,'wonW',{as:'opera'});await R.startReview(b);await R.goPly(b,10);await b.settle(900);},screen:/screen=Review(?!,)/,has:[/move=5\u2026? ?\S+|move=5\. ?\S+/,/grade=[A-Z][a-z]+/,/moves=\S+( \S+){9}(?! \S)/],board:true},
  {k:'a lesson',short:1,go:async b=>{await D.states['demo-m4'](b);await b.settle(700);},screen:/screen=Lesson(?!,)/,has:[/lesson=[A-Z]/,/phase=demo/,/step=4/,/said=\S/,/number=\d|number=Lesson \d/],board:true},
  {k:'a puzzle',go:async b=>{await Z.states['train'](b);await b.settle(700);},screen:/screen=Puzzle(?!s)/,has:[/number=g0 \(/,/said=\S/],board:true},
  {k:'a game against the computer',short:1,go:async b=>{await P.states['cpu-reply'](b);await b.settle(900);},screen:/screen=Game, against the computer/,has:[/move=1\u2026 \S+/,/moves=e4 \S+$/],board:true},
  /* a drill is named as its page is titled (batch 18 B60, the red of gate 559): Brilliant moves, a trouble spot and Look twice all stood in a note as the mistakes drill */
  {k:'Brilliant moves',short:1,store:()=>({ct_mybrilliancies:[{fen:'6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1',uci:'d1d5',label:'Brilliant',ts:1791000000000,last:null,why:'The rook takes the queen.',no:21}],ct_bril_reset_v1:'1',ct_bril_lib:'0'}),
    go:async b=>{await b.tile('Review');await b.settle(900);await b.tapText(/can you spot them again\?/,{wait:900});await b.settle(700);},screen:/screen=Brilliant moves(?!,)/,has:[/said=\S/],board:true},
  /* DR22's page over the list has a board of its own; its door is the harness's, so it is opened as his account */
  {k:'your openings',short:1,dev:true,store:()=>M.STORE(),go:async b=>{await until(b,()=>!!window.__ctSpots&&!!window.__ctGmap,8000);await b.page.evaluate(()=>window.__ctSpots());await b.page.locator('[data-ct="spots"]').waitFor({state:'visible',timeout:9000});await b.settle(700);
    await b.page.evaluate(()=>window.__ctGmap('spots','w',['d4','Nf6','Nf3','g6']));await b.page.locator('[data-ct="gmap-move"]').first().waitFor({state:'visible',timeout:9000});await b.settle(1500);},screen:/screen=Your openings/,has:[/move=2\u2026 g6/,/moves=d4 Nf6 Nf3 g6$/],board:true},
  /* RV86's promise: a game a friend sent goes to no server. The link is gate 618's long one */
  {k:'a shared game',short:1,go:async b=>{await b.page.evaluate(()=>{location.hash='#g=AGf7_EAQNIJIiOQbRaLYdeGofiCHaVWJIPcgWWOHdMhBaaLJfZXClNRZcEIAIDEZBogbHBFJqifBHSDJAcAKAKCDDKCKENRDiBNFADDPADCQACCJ';});await b.page.locator('[data-ct="link-bubble"]').first().waitFor({state:'visible',timeout:12000});await b.settle(900);},
    screen:/screen=A shared game/,has:[],not:/(move|moves|grade|said|number)=/,board:false,none:'the game is a friend\'s, and it goes to nobody'}];

/* ── k: no browser ── */
async function node(){
  const m=src.match(/const NOTE=(\{[\s\S]*?\});\n/);let N=null;try{N=eval('('+m[1]+')');}catch(e){}
  L.say(!!N&&N.v===SHAPE.v&&JSON.stringify(N.kinds)===JSON.stringify(SHAPE.kinds)&&JSON.stringify(N.max)===JSON.stringify(SHAPE.max)&&N.bytes===SHAPE.picture.bytes&&N.perDay===SHAPE.perDay&&String(N.id)==='/'+SHAPE.id+'/'&&String(N.fen).replace(/\\\//g,'/')==='/'+SHAPE.fen+'/'&&String(N.reply).replace(/\\\//g,'/')==='/'+SHAPE.reply+'/',
    'node TC-HM26k the app\'s own line (NOTE) is the shape the server is held to, functions/note-shape.json: version, kinds, lengths, the picture\'s size, five a day, and the forms of the id, the position and the address',N&&{v:N.v,kinds:N.kinds,max:N.max,bytes:N.bytes,perDay:N.perDay});
  const B=require('../drive/bridge');const calls=[];let answer=async()=>({data:{ok:true,out:false}});
  const mods={functions:{getFunctions:()=>({}),httpsCallable:(f,name,o)=>async(d)=>{calls.push({name,d,o});return answer(name,d);}}};
  class FR{readAsDataURL(f){f.arrayBuffer().then(a=>{this.result='data:'+f.type+';base64,'+Buffer.from(a).toString('base64');this.onload();},()=>this.onerror());}}
  const S=B.store({});const A=await B.phone(S,{uid:'u-sam',name:'Sam Rivers',email:MAIL},{mods,box:{FileReader:FR}});
  const d={id:'abcdefghij0123456789',kind:'chess',note:'It says a rook, but it is a knight.',ctx:'build=#557 \u00b7 screen=Home',fen:'',ts:1798156800000,build:'#557',reply:''};
  const pic=new Blob([Buffer.from('the picture')],{type:'image/png'});
  const r=await A.C.feedbackSend(d,pic,'u-sam').catch(e=>e);const c=calls[0]||{},keys=SHAPE.keys.filter(k=>k!=='uid'&&k!=='status').sort().join(' ');
  L.say(calls.length===1&&c.name==='sendNote'&&Object.keys(c.d||{}).sort().join(' ')===keys&&c.d.v===SHAPE.v&&['id','kind','note','ctx','fen','ts','build','reply'].every(k=>c.d[k]===d[k])&&JSON.stringify(c.d.picture)===JSON.stringify({type:'image/png',data:Buffer.from('the picture').toString('base64')})&&r&&r.ok===true&&r.out===false,
    'node TC-HM26k index.html hands a note to the one function sendNote with every key of the shape but the two the function writes (uid, status), and the picture as its kind and its bytes: '+Object.keys(c.d||{}).sort().join(' '),{calls:calls.length,r});
  const codes=[];for(const [code,det] of [['functions/resource-exhausted',{wait:'hour'}],['functions/resource-exhausted',{wait:'day'}],['functions/resource-exhausted',null],['functions/invalid-argument',null],['functions/not-found',null],['functions/internal',null]]){answer=async()=>{throw Object.assign(new Error(code),{code,details:det});};codes.push(await A.C.feedbackSend(d,null,'u-sam').then(()=>'taken',e=>e.code));}
  answer=async()=>({data:null});codes.push(await A.C.feedbackSend(d,null,'u-sam').then(()=>'taken',e=>e.code));
  L.say(codes.join(' ')==='hour day unavailable bad not-found internal unavailable','node TC-HM26k what the function answers, in the app\'s words: no more this hour, no more today (only where it says so itself: the server\'s own "too many" names no wait and is no answer), never again (a note of the wrong shape), and anything else is no answer, an empty one too ('+codes.join(', ')+')',codes);
  const n0=calls.length;const other=await A.C.feedbackSend(d,null,'u-somebody-else').then(()=>'taken',e=>e.code);
  answer=async()=>({data:{ok:true,out:true}});const Q=await B.phone(S,null,{mods,box:{FileReader:FR}});const out=await Q.C.feedbackSend(d,null,'').catch(e=>e);const n1=calls.length;const away=await Q.C.feedbackSend(d,null,'u-sam').then(()=>'taken',e=>e.code);
  L.say(other==='signed-out'&&n1===n0+1&&out&&out.out===true&&away==='signed-out'&&calls.length===n1,'node TC-HM26k a note goes only while the account that wrote it is signed in ('+other+', '+away+', and nothing was asked of the function), and one written signed out goes without an account ('+JSON.stringify(out)+')',{n0,n1,now:calls.length});
  answer=async(name,x)=>({data:x&&x.ask==='on'?{on:true}:{ok:true}});const y=await Q.C.feedbackOn();answer=async()=>({data:{on:'maybe'}});const z=await Q.C.feedbackOn();answer=async()=>{throw Object.assign(new Error('x'),{code:'functions/not-found'});};const w2=await Q.C.feedbackOn().then(()=>'answered',()=>'no answer');
  L.say(y===true&&z===false&&w2==='no answer'&&JSON.stringify((calls[calls.length-1]||{}).d)==='{"ask":"on"}','node TC-HM26k whether sending is on is asked of the same function, and nothing but a clear yes means on ('+[y,z,w2].join(', ')+')',calls[calls.length-1]);
  const html=fs.readFileSync(path.join(L.ROOT,'index.html'),'utf8');   // the three lines his own list (HM27, gate 628) reads and ticks by are the only ones that may name the notes' place, and they write a note's status and nothing else
  L.say(!/firebase-storage\.js|\(db,'feedback'/.test(html.replace(/[^\n]*C\._note(?:sNew|sPage|Done)=[^\n]*/g,''))&&/C\._noteDone=function\(id,done\)\{ return updateDoc\(doc\(db,'feedback',id\),\{status:done\?'done':'open'\}\); \};/.test(html),'node TC-HM26k the app writes no note and no picture past that function: index.html loads no Storage library, and only his list names the place, to read and to tick one off');}

/* ── a and b ── */
async function place(geo,pl){const Q=geo+' '+pl.k+': ';let b=null;try{
    b=await launch({geo,name:'places',dev:pl.dev,store:pl.store?pl.store():{}});await pl.go(b);const before=(await b.page.screenshot()).toString('base64'),bd=pl.board?await board(b):'';
    await openMenu(b);const menu=(await b.page.screenshot()).toString('base64');await tapCt(b,'menu-problem');await until(b,()=>!!document.querySelector('[data-ct="problem"]'),4000);const got=await drawn(b);await b.settle(200);
    const ok=await send(b),said=await txt(b,'problem-say'),N=await notes(b),x=N[0]||null,d=x?x.d:{};const pic=await b.page.evaluate(()=>window.__pic);
    if(process.env.CT_G627_KEEP)for(const [n,t] of [['before',before],['menu',menu],['sent',pic]])if(t)fs.writeFileSync(path.join(process.env.CT_G627_KEEP,geo+' '+pl.k+' '+n+'.png'),Buffer.from(t,'base64'));
    const S1=pic?await same(b,pic,before):null,S2=pic?await same(b,pic,menu):null,z=await b.page.evaluate(()=>[innerWidth,innerHeight]);
    L.say(got&&!!S1&&S1.share>=0.95&&S2.share<S1.share-0.15&&S1.a[0]===z[0]*2&&S1.a[1]===z[1]*2&&x.pic.type==='image/png'&&x.pic.size<=SHAPE.picture.bytes,Q+'TC-HM26a the picture that arrived is the screen before the menu: '+(S1?pct(S1.share)+' of '+S1.n+' points are the same as on the page before, '+pct(S2.share)+' as on the page with the menu open; '+S1.a.join('x')+' for a screen of '+z.join('x')+', '+x.pic.size+' bytes':'NONE ARRIVED'),{S1,S2,pic:x&&x.pic});
    const fen=String(d.fen||''),form=fen===''||new RegExp(SHAPE.fen).test(fen);
    L.say(ok&&N.length===1&&form&&(pl.board?bd.split('/').length===8&&/[kK]/.test(bd)&&fen.split(' ')[0]===bd:fen===''),Q+'TC-HM26b the position is the one on the board: '+(pl.board?'on its squares '+bd+', in the note '+(fen||'NOTHING'):(pl.none||'there is none')+', and the note has '+(fen?'ONE, '+fen:'none')),{bd,fen,said});
    const c=String(d.ctx||''),miss=pl.has.filter(r=>!r.test(c)).map(String);
    L.say(pl.screen.test(c)&&/^build=#\d+/.test(c)&&c.indexOf('size='+z.join('x'))>0&&miss.length===0&&!(pl.not&&pl.not.test(c))&&!/sam|rivers|carlsen|morphy|karl|isouard/i.test(c),Q+'TC-HM26b the line says where he was'+(miss.length?' BUT NOT '+miss.join(' '):'')+', and names nobody: "'+c.slice(0,260)+(c.length>260?'\u2026':'')+'"',{c});
    L.say(Object.keys(d).sort().join(' ')==='build ctx fen id kind note reply ts'&&new RegExp(SHAPE.id).test(d.id)&&d.kind===''&&d.note===''&&d.reply===''&&d.build==='#'+(c.match(/^build=#(\d+)/)||[])[1]&&Math.abs(Date.now()-d.ts)<120000&&/arrived/.test(said||''),Q+'TC-HM26b none of the four kinds and no word were needed; the note has the keys of the shape, its own id and the time, and the sheet says "'+said+'"',d);
    L.say(b.errs.length===0,Q+'TC-HM26m zero app errors',b.errs.slice(0,3));}
  catch(e){L.say(false,Q+'TC-HM26a the note was sent ('+String(e).slice(0,200)+')');}
  if(b)await b.browser.close();}

/* ── c, e and i ── */
async function ticks(geo){const Q=geo+': ';let b=null;
  try{b=await launch({geo,name:'ticks',user:SAM});await b.home();await b.settle(900);
    // i: the menu does not wait, and what it took is thrown away with it
    await openMenu(b);await b.settle(300);const c1=await b.page.evaluate(()=>({c:window.__copies.slice(),held:!!(window.__ctNote&&window.__ctNote())}));await b.page.keyboard.press('Escape');await until(b,()=>!document.querySelector('[data-ct="menu-sheet"]'),3000);await b.settle(300);const c2=await b.page.evaluate(()=>!!(window.__ctNote&&window.__ctNote()));
    L.say(c1.c.length===1&&c1.c[0].menu===true&&c1.c[0].frames>=1&&c1.held&&!c2,Q+'TC-HM26i the menu does not wait for the picture: the page was copied '+c1.c.length+' time, '+(c1.c[0]&&c1.c[0].frames)+' frame(s) after the menu stood on the screen; closed without a report, the copy is thrown away ('+(c2?'IT IS STILL HELD':'nothing is held')+')',{c1,c2});
    await openSheet(b);await drawn(b);const on=await txt(b,'problem-goes'),own=await txt(b,'problem-addr-own');
    const four=await b.page.evaluate(()=>['broken','chess','hard','idea'].map(k=>{const e=document.querySelector('[data-ct="problem-'+k+'"]');if(!e)return null;const q=e.getBoundingClientRect();return {t:e.textContent,h:Math.round(q.height*10)/10,w:Math.round(q.width*10)/10,on:e.getAttribute('aria-checked')};}));
    L.say(four.every(x=>x&&x.h>=44&&x.w>=44&&x.on==='false')&&four.map(x=>x.t).join('|')==='Something is broken|The chess is wrong|Hard to follow|An idea',Q+'TC-HM26c the four kinds, 44 points or more and none chosen: '+four.map(x=>x&&x.t+' '+x.w+'x'+x.h).join(', '),four);
    await tapCt(b,'problem-hard');await tapCt(b,'problem-idea');const one=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="problem"] [role=radio]')].filter(e=>e.getAttribute('aria-checked')==='true').map(e=>e.textContent));await tapCt(b,'problem-idea');const none=await b.page.evaluate(()=>document.querySelectorAll('[data-ct="problem"] [role=radio][aria-checked="true"]').length);
    L.say(one.join()==='An idea'&&none===0,Q+'TC-HM26c one of them at a time ('+one.join(', ')+'), and a second tap takes it back ('+none+' chosen)');
    // the picture's tick out, the email tick untouched
    await tapCt(b,'problem-pic');const off=await txt(b,'problem-goes');await b.page.locator('[data-ct="problem-text"]').fill('The rook jumps back to where it stood.');await tapCt(b,'problem-chess');await send(b);let N=await notes(b),x=N[N.length-1]||{d:{}};
    L.say(N.length===1&&x.pic===null&&x.d.reply===''&&x.d.kind==='chess'&&x.d.note==='The rook jumps back to where it stood.'&&x.uid==='u-sam',Q+'TC-HM26c with the picture\'s tick out no picture left, and with the email tick out no address: kind "'+x.d.kind+'", words "'+x.d.note+'", picture '+JSON.stringify(x.pic)+', address "'+x.d.reply+'"',x);
    L.say(/^Goes along: this picture, /.test(on||'')&&!/picture/.test(off||'')&&!/address/.test((on||'')+(off||''))&&/Nothing else\.$/.test(off||'')&&/version/.test(off||'')&&/size of your screen/.test(off||''),Q+'TC-HM26c the last line says what goes along and follows the tick: "'+on+'", then "'+off+'"');
    await tapCt(b,'problem-done');await b.settle(500);
    // the account's own address, only when ticked
    await openSheet(b);await drawn(b);const e0=await b.page.evaluate(()=>({text:document.querySelector('[data-ct="problem-text"]').value,mail:document.querySelector('[data-ct="problem-mail"]').getAttribute('aria-checked'),pic:document.querySelector('[data-ct="problem-pic"]').getAttribute('aria-checked')}));await tapCt(b,'problem-mail');const g=await txt(b,'problem-goes');const field=await b.page.evaluate(()=>!!document.querySelector('[data-ct="problem-addr"]'));await send(b);N=await notes(b);x=N[N.length-1]||{d:{}};
    L.say(e0.text===''&&e0.mail==='false'&&e0.pic==='true'&&own===MAIL&&!field&&N.length===2&&x.d.reply===MAIL&&!!x.pic&&/your address/.test(g||''),Q+'TC-HM26c a new note starts empty, with the picture on and the email off; ticked, the account\'s address goes ("'+x.d.reply+'"), the sheet shows it and asks for none, and the line says so',{e0,own,field,g,x});
    await tapCt(b,'problem-done');await b.settle(500);
    // e: the sixth of the day
    if(geo===FULL){for(let i=3;i<=5;i++){await openSheet(b);await tapCt(b,'problem-pic');await b.page.locator('[data-ct="problem-text"]').fill('Note '+i);await send(b);await tapCt(b,'problem-done');await b.settle(450);}
    const five=(await srv(b));await openSheet(b);await b.settle(400);const no=await txt(b,'problem-say'),can=await b.page.evaluate(()=>!!document.querySelector('[data-ct="problem-send"]'));await b.settle(700);const six=(await srv(b));
    L.say(Object.keys(five.notes).length===5&&!!no&&/five notes today/.test(no)&&/tomorrow/.test(no)&&!can&&six.tries===five.tries&&Object.keys(six.notes).length===5,Q+'TC-HM26e five notes went today; the sixth is refused before he writes a word: "'+no+'", and nothing more was sent ('+six.tries+' tries for 5 notes)',{five:Object.keys(five.notes).length,can});}
    L.say(b.errs.length===0,Q+'TC-HM26m zero app errors',b.errs.slice(0,3));}
  catch(e){L.say(false,Q+'TC-HM26c the ticks were tried ('+String(e).slice(0,200)+')');}
  if(b)await b.browser.close();}
async function ticksOut(geo){const Q=geo+': ';let b=null;
  try{b=await launch({geo,name:'ticks-out'});await b.home();await b.settle(700);await openSheet(b);await tapCt(b,'problem-pic');await tapCt(b,'problem-mail');await b.page.locator('[data-ct="problem-addr"]').fill('sam.rivers at example');await tapCt(b,'problem-send');await b.settle(700);const ask=await txt(b,'problem-addr-say'),n0=(await srv(b)).tries;
    await b.page.locator('[data-ct="problem-addr"]').fill(' '+MAIL+' ');await send(b);const N=await notes(b),x=N[0]||{d:{}};const out=await b.page.evaluate(()=>JSON.parse(localStorage.getItem('ct_notes_out')||'[]'));
    L.say(!!ask&&/check the address/.test(ask)&&n0===0,Q+'TC-HM26c signed out he types his address; what is none is asked for again ("'+ask+'") and nothing was sent ('+n0+' tries)');
    L.say(N.length===1&&x.d.reply===MAIL&&x.uid===''&&out.length===1&&out[0]===x.d.id,Q+'TC-HM26c the address he typed goes ("'+x.d.reply+'"), with no account; the note\'s id is kept for Delete account ('+out.length+')',{x,out});
    L.say(b.errs.length===0,Q+'TC-HM26m zero app errors',b.errs.slice(0,3));}
  catch(e){L.say(false,Q+'TC-HM26c the typed address was tried ('+String(e).slice(0,200)+')');}
  if(b)await b.browser.close();}

/* ── d and j ── */
async function waits(geo){const Q=geo+': ';let b=null;const start=(b)=>b.page.reload({waitUntil:'domcontentloaded'}).then(()=>until(b,()=>!document.getElementById('boot'),15000)).then(()=>b.settle(800));
  try{b=await launch({geo,name:'line',user:SAM});await b.home();await b.settle(700);await b.page.evaluate(()=>{window.__off=1;Object.defineProperty(navigator,'onLine',{get:()=>!sessionStorage.getItem('ct-test-off'),configurable:true});sessionStorage.setItem('ct-test-off','1');});
    await openSheet(b);await drawn(b);await b.page.locator('[data-ct="problem-text"]').fill('Written in the train.');await send(b);const say=await txt(b,'problem-say'),w=await waiting(b),t0=(await srv(b)).tries;
    L.say(/no connection/i.test(say||'')&&/waits on this device/.test(say||'')&&w.length===1&&t0===0,Q+'TC-HM26d with no connection the note waits on the device ('+w.length+') and the sheet says so: "'+say+'"',{w:w.map(x=>({id:x.d.id,pic:x.pic})),t0});
    await tapCt(b,'problem-done');await b.ctx.addInitScript(()=>{Object.defineProperty(navigator,'onLine',{get:()=>!sessionStorage.getItem('ct-test-off'),configurable:true});});await start(b);const w2=await waiting(b);
    L.say(w2.length===1&&w2[0].d.id===(w[0]&&w[0].d.id)&&(await srv(b)).tries===0,Q+'TC-HM26d it is there after a restart, and nothing went ('+w2.length+' waiting)');
    await b.page.evaluate(()=>{sessionStorage.removeItem('ct-test-off');window.dispatchEvent(new Event('online'));});await until(b,()=>Object.keys(window.__srv().notes).length>0,9000);await b.settle(700);let s=await srv(b),x=Object.values(s.notes)[0];
    L.say(!!x&&x.d.id===w[0].d.id&&x.d.note==='Written in the train.'&&!!x.pic&&x.pic.type==='image/png'&&x.pic.size>5000&&x.times===1&&(await waiting(b)).length===0,Q+'TC-HM26d the line is back: it goes by itself, with its picture ('+(x&&x.pic&&x.pic.size)+' bytes), and waits no more',{x,tries:s.tries});
    await start(b);await b.page.evaluate(()=>window.dispatchEvent(new Event('online')));await b.settle(4600);s=await srv(b);const pics=await b.page.evaluate(()=>new Promise(ok=>{const r=indexedDB.open('ct-notes');r.onerror=()=>ok('none');r.onsuccess=()=>{const db=r.result;if(!db.objectStoreNames.contains('pics')){db.close();ok(0);return;}const q=db.transaction('pics').objectStore('pics').count();q.onsuccess=()=>{db.close();ok(q.result);};};}));
    L.say(Object.keys(s.notes).length===1&&Object.values(s.notes)[0].times===1&&pics===0,Q+'TC-HM26d after another restart it does not go again ('+Object.values(s.notes).map(n=>n.times).join()+' time), and its picture is off the device ('+pics+' kept)');
    if(geo!==FULL){L.say(b.errs.length===0,Q+'TC-HM26m zero app errors',b.errs.slice(0,3));await b.browser.close();return;}
    // the answer is lost on its way
    await line(b,'lost');await openSheet(b);await tapCt(b,'problem-pic');await b.page.locator('[data-ct="problem-text"]').fill('Did this one arrive?');await send(b);const say2=await txt(b,'problem-say');await line(b,'up');await b.page.evaluate(()=>window.dispatchEvent(new Event('online')));await until(b,()=>JSON.parse(localStorage.getItem('ct_notes')||'[]').length===0,9000);s=await srv(b);const l=Object.values(s.notes).filter(n=>n.d.note==='Did this one arrive?');
    L.say(l.length===1&&l[0].times===2&&/waits on this device/.test(say2||'')&&(await waiting(b)).length===0,Q+'TC-HM26d a note whose answer was lost is sent again under the same id: '+l.length+' note, '+(l[0]&&l[0].times)+' times, and then it waits no more',{say2,l});
    // the function takes no more today
    await line(b,'day');await tapCt(b,'problem-done');await b.settle(450);await openSheet(b);await tapCt(b,'problem-pic');await b.page.locator('[data-ct="problem-text"]').fill('One for tomorrow.');await send(b);await b.settle(300);const t1=(await srv(b)).tries;await b.page.evaluate(()=>window.dispatchEvent(new Event('online')));await b.settle(1500);const t2=(await srv(b)).tries,w3=await waiting(b),mid=new Date();mid.setUTCHours(24,0,0,0);
    L.say(t2===t1&&w3.length===1&&w3[0].not>mid.getTime()&&w3[0].not<mid.getTime()+600000,Q+'TC-HM26d where the function takes no more today the note waits for tomorrow and is not tried before ('+t1+' tries, then '+t2+')',{not:w3[0]&&w3[0].not});
    // e, second half: ten wait at the most
    await tapCt(b,'problem-done');await b.page.evaluate(()=>{const a=JSON.parse(localStorage.getItem('ct_notes'));while(a.length<10)a.push({...a[0],d:{...a[0].d,id:('x'+a.length+'abcdefghijklmnopqrst').slice(0,20)}});localStorage.setItem('ct_notes',JSON.stringify(a));localStorage.removeItem('ct_notesday');});await b.settle(450);await openSheet(b);const full=await txt(b,'problem-say');
    L.say(/Ten notes are waiting/.test(full||'')&&!(await b.page.evaluate(()=>!!document.querySelector('[data-ct="problem-send"]'))),Q+'TC-HM26e ten notes wait at the most: "'+full+'"');
    // j: signing out, with one that waits
    await tapCt(b,'problem-done');await b.page.evaluate(()=>{localStorage.setItem('ct_notes',JSON.stringify(JSON.parse(localStorage.getItem('ct_notes')).slice(0,1)));localStorage.setItem('ct_notesday',JSON.stringify({d:'2026-1-1',n:3}));});await b.settle(450);
    await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].find(x=>/^Account$/.test(x.title||'')&&x.getBoundingClientRect().width>1);if(x)x.click();});await b.settle(700);await tapCt(b,'acct-signout');await b.settle(500);await tapCt(b,'acct-signout-go');
    const says=await until(b,()=>!!document.querySelector('[data-ct="acct-signout-unsent"]'),16000)?await txt(b,'acct-signout-unsent'):null;await b.settle(450);await tapCt(b,'acct-signout-go');await b.page.waitForNavigation({waitUntil:'domcontentloaded',timeout:9000}).catch(()=>{});await until(b,()=>!document.getElementById('boot'),9000);await b.settle(900);
    const out=await b.page.evaluate(async()=>{const dbs=indexedDB.databases?(await indexedDB.databases()).map(d=>d.name):null;return {notes:localStorage.getItem('ct_notes'),day:localStorage.getItem('ct_notesday'),dbs};});
    L.say(/note you wrote still waits/.test(says||'')&&out.notes===null&&!!out.day&&(!out.dbs||!out.dbs.includes('ct-notes')),Q+'TC-HM26j signing out says that a note still waits ("'+says+'"); then it takes the waiting notes and their pictures off the device, and the day\'s count stays: '+JSON.stringify(out),{says,out});
    L.say(b.errs.length===0,Q+'TC-HM26m zero app errors',b.errs.slice(0,3));}
  catch(e){L.say(false,Q+'TC-HM26d the line was tried ('+String(e).slice(0,200)+')');}
  if(b)await b.browser.close();}

/* ── f ── */
const ROW=(sels)=>{const r1=v=>Math.round(v*10)/10,out=[];for(const s of sels){const e=document.querySelector(s);if(!e){out.push({s,none:true});continue;}const q=e.getBoundingClientRect(),h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2),R=window.__ctDrawn?window.__ctDrawn.reach(e):null;
    let px=99,cut=false;const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!/\S/.test(n.data))continue;const p=n.parentElement;px=Math.min(px,window.__ctDrawn?window.__ctDrawn.px(p):parseFloat(getComputedStyle(p).fontSize));const g=document.createRange();g.selectNodeContents(n);for(const c of g.getClientRects())if(c.left<q.left-0.5||c.right>q.right+0.5||c.top<q.top-1||c.bottom>q.bottom+1)cut=true;}
    out.push({s,t:(e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\s+/g,' '),l:r1(q.left),t0:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height),rw:R?R.rw:r1(q.width),rh:R?R.rh:r1(q.height),hit:!!h&&e.contains(h),px:r1(px),cut:cut||e.scrollWidth>e.clientWidth+1});}
  return {vw:innerWidth,vh:innerHeight,out,side:Math.max(document.getElementById('root').scrollWidth-document.getElementById('root').clientWidth,0)};};
const fits=(m)=>{const a=m.out,bad=[];for(const x of a){if(x.none){bad.push(x.s+' is not there');continue;}if(!x.hit)bad.push(x.t+' is covered');if(x.rw<43.5||x.rh<43.5)bad.push(x.t+' takes a tap over '+x.rw+'x'+x.rh);if(x.px<11.9)bad.push(x.t+' has words of '+x.px);if(x.cut)bad.push(x.t+' is cut');if(x.l<-0.5||x.r>m.vw+0.5)bad.push(x.t+' stands over the edge ('+x.l+'..'+x.r+' of '+m.vw+')');}
  for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const p=a[i],q=a[j];if(!p.none&&!q.none&&p.l<q.r-0.5&&q.l<p.r-0.5&&p.t0<q.b-0.5&&q.t0<p.b-0.5)bad.push(p.t+' lies over '+q.t);}if(m.side>1)bad.push('the page scrolls sideways by '+m.side);return bad;};
const SIZES={kunal761:[[375,761,'100'],[300,609,'125'],[250,507,'150']],se:[[320,568,'100'],[256,454,'125'],[213,379,'150']],w667h375:[[667,375,'100'],[534,300,'125'],[568,320,'the smallest phone']],w820h1180:[[820,1180,'100'],[1180,820,'sideways'],[656,944,'125']]};
async function fit(geo,dev){let b=null;const who=dev?'his account':'a player';
    try{b=await launch({geo,name:'fit',dev,user:dev?SAM:null,foot:!dev});
      if(!dev){await until(b,()=>window.__foot.length>0&&performance.now()>4500,9000);const F=await b.page.evaluate(()=>window.__foot);L.say(F.length===1,geo+': TC-HM26f Home stands as it stays from its first frame on, its foot at '+F.map(x=>x.v+' after '+x.ms+' ms').join('; then '),F);}
      for(const [w,h,say] of (dev?SIZES[geo].slice(0,2):SIZES[geo])){const Q=geo+' '+w+'x'+h+' ('+say+(/^\d+$/.test(say)?' percent text':'')+'), '+who+': ';await b.page.setViewportSize({width:w,height:h});await b.settle(700);if(!await b.onHome())await b.home();await b.settle(1200);
        const see=(s)=>b.page.evaluate((s)=>{const e=document.querySelector(s);if(e)e.scrollIntoView({block:'nearest'});},s);
        const film=dev&&geo!=='w820h1180';/* on an iPad his gallery button has a row of its own and is 34, as before; nobody else has it */await see(film?'[data-ct="home-preview"]':'[data-ct="home-problem"]');await b.settle(250);const m=await b.page.evaluate(ROW,['[data-ct="home-look"]','[data-ct="home-problem"]',...(film?['[data-ct="home-preview"]']:[])]),bad=fits(m);
        L.say(bad.length===0&&m.out.length>=2,Q+'TC-HM26f Home\'s foot: '+m.out.map(x=>x.none?x.s+' NOT THERE':x.t+' '+x.w+'x'+x.h+' at '+x.l+','+x.t0).join('; ')+(bad.length?' - '+bad.join('; '):''),m);
        await openMenu(b);await see('[data-ct="menu-problem"]');await b.settle(250);const n=await b.page.evaluate(ROW,['[data-ct="menu-share"]','[data-ct="menu-problem"]']),bad2=fits(n);const sh=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="menu-sheet"]');return [e.scrollHeight,e.clientHeight,e.scrollWidth-e.clientWidth];});
        L.say(bad2.length===0&&sh[2]<=1,Q+'TC-HM26f the menu\'s row: '+n.out.map(x=>x.none?x.s+' NOT THERE':x.t+' '+x.w+'x'+x.h).join('; ')+', the menu '+sh[0]+' in '+sh[1]+(bad2.length?' - '+bad2.join('; '):''),{n,sh});
        await tapCt(b,'menu-problem');await until(b,()=>!!document.querySelector('[data-ct="problem"]'),4000);await b.settle(300);
        const s=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="problem"]'),q=e.getBoundingClientRect(),r1=v=>Math.round(v*10)/10;const bad=[];for(const x of e.querySelectorAll('button,textarea,input')){const p=x.getBoundingClientRect(),g=window.__ctDrawn?window.__ctDrawn.px(x):99;if(p.width<43.5||p.height<(x.getAttribute('data-ct')==='problem-close'?0:43.5))bad.push((x.textContent||x.getAttribute('aria-label')).slice(0,24)+' '+r1(p.width)+'x'+r1(p.height));if(p.left<q.left-0.5||p.right>q.right+0.5)bad.push((x.textContent||'').slice(0,24)+' out of the sheet');if(g<11.9)bad.push('words of '+r1(g));}
          const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!/\S/.test(n.data))continue;const g=document.createRange();g.selectNodeContents(n);for(const c of g.getClientRects())if(c.right>q.right+0.5||c.left<q.left-0.5)bad.push('"'+n.data.slice(0,20)+'" over the edge');if(window.__ctDrawn&&window.__ctDrawn.px(n.parentElement)<11.9)bad.push('"'+n.data.slice(0,20)+'" under 12');}
          e.scrollTop=e.scrollHeight;const f=e.querySelector('[data-ct="problem-send"]'),z=f&&f.getBoundingClientRect(),h=z&&document.elementFromPoint(z.left+z.width/2,z.top+z.height/2);return {q:[r1(q.left),r1(q.top),r1(q.right),r1(q.bottom)],sh:[e.scrollHeight,e.clientHeight,e.scrollWidth-e.clientWidth],bad,send:!!h&&f.contains(h),vw:innerWidth,vh:innerHeight};});
        L.say(s.bad.length===0&&s.send&&s.sh[2]<=1&&s.q[0]>=-0.5&&s.q[1]>=-0.5&&s.q[2]<=s.vw+0.5&&s.q[3]<=s.vh+0.5,Q+'TC-HM26f the sheet stands inside the screen ('+s.q.join(',')+' of '+s.vw+'x'+s.vh+'), '+(s.sh[0]<=s.sh[1]+1?'whole':'scrolls '+(s.sh[0]-s.sh[1])+' to its Send')+', and Send is there to be tapped'+(s.bad.length?' - '+s.bad.join('; '):''),s);
        await tapCt(b,'problem-close');await b.settle(450);}
      L.say(b.errs.length===0,geo+', '+who+': TC-HM26m zero app errors',b.errs.slice(0,3));}
    catch(e){L.say(false,geo+', '+who+': TC-HM26f every size was seen ('+String(e).slice(0,200)+')');}
    if(b)await b.browser.close();}

/* ── g ── */
const both=(b)=>b.page.evaluate(()=>({home:!!document.querySelector('[data-ct="home-problem"]'),menu:!!document.querySelector('[data-ct="menu-problem"]'),any:/Report a problem|Send feedback/i.test(document.body.innerText||'')}));
const look=async(b)=>{await b.home();await b.settle(500);const h=await both(b);await openMenu(b);const m=await both(b);await b.page.keyboard.press('Escape');await b.settle(500);return {home:h.home,menu:m.menu,any:h.any||m.any};};
async function onoff(geo){const Q=geo+': ';let b=null;
  const asked=async(b,n)=>{await until(b,(n)=>window.__srv().asks>=n,7000,n);await b.settle(300);};
  try{b=await launch({geo,name:'off',live:false,on:false});const p=await look(b);await asked(b,1);const s=await srv(b),p2=await look(b);
    L.say(!p.home&&!p.menu&&!p.any&&!p2.home&&!p2.menu&&s.tries===0&&s.asks===1,Q+'TC-HM26g while sending is not on a player sees no button, on Home or in the menu ('+JSON.stringify(p)+'); the function was asked once ('+s.asks+') and sent nothing ('+s.tries+')',{p,p2,s});
    const g=await b.page.evaluate(()=>window.__copies.length);L.say(g===0,Q+'TC-HM26g and the menu took no picture for him ('+g+')');
    await b.page.reload({waitUntil:'domcontentloaded'});await b.settle(5200);const s2=await srv(b);L.say(s2.asks===1,Q+'TC-HM26g it is asked once a day at most: after a restart still '+s2.asks);
    // the function is there: the next day's question brings the buttons, and they hold without a connection
    await b.page.evaluate(()=>{sessionStorage.setItem('ct-test-on','yes');const v=JSON.parse(localStorage.getItem('ct_noteson'));v.d='2026-1-1';localStorage.setItem('ct_noteson',JSON.stringify(v));});await b.page.reload({waitUntil:'domcontentloaded'});await asked(b,2);const y=await look(b),k=await b.page.evaluate(()=>JSON.parse(localStorage.getItem('ct_noteson')));
    L.say(y.home&&y.menu&&k.on===true,Q+'TC-HM26g the function says yes: Home and the menu have the button for everybody ('+JSON.stringify(k)+')',y);
    const later=async(no)=>{await b.page.evaluate((no)=>{sessionStorage.setItem('ct-test-on','no');const v=JSON.parse(localStorage.getItem('ct_noteson'));v.d='2026-1-'+no;localStorage.setItem('ct_noteson',JSON.stringify(v));},no);const n=(await srv(b)).asks;await b.page.reload({waitUntil:'domcontentloaded'});await asked(b,n+1);return b.page.evaluate(()=>!!document.querySelector('[data-ct="home-problem"]'));};
    const d1=await later(1),d2=await later(2),d3=await later(3);L.say(d1&&d2&&!d3,Q+'TC-HM26g he takes the function away: one bad day and a second one leave the button ('+d1+', '+d2+'), the third takes it off ('+(d3?'IT IS STILL THERE':'gone')+')');
    L.say(b.errs.length===0,Q+'TC-HM26m zero app errors',b.errs.slice(0,3));}
  catch(e){L.say(false,Q+'TC-HM26g the switch was tried ('+String(e).slice(0,200)+')');}
  if(b)await b.browser.close();}
async function his(geo){const Q=geo+': ';let b=null;
  try{b=await launch({geo,name:'his',live:false,on:false,dev:true,user:SAM});await b.page.evaluate(()=>{window.__shared=[];Object.defineProperty(Navigator.prototype,'share',{value:(o)=>{window.__shared.push({text:o.text,files:(o.files||[]).map(f=>f.type+' '+f.size)});return Promise.resolve();},configurable:true,writable:true});Object.defineProperty(Navigator.prototype,'canShare',{value:(o)=>!!(o&&o.files&&o.files.length),configurable:true,writable:true});});
    const p=await look(b);await openSheet(b);await drawn(b);await b.settle(300);const off=await txt(b,'problem-off'),words=await b.page.evaluate(()=>document.querySelector('[data-ct="problem"]').innerText);await b.page.locator('[data-ct="problem-text"]').fill('His own note.');await tapCt(b,'problem-broken');await tapCt(b,'problem-share');await b.settle(600);const sh=await b.page.evaluate(()=>window.__shared),say=await txt(b,'problem-say'),s=await srv(b);
    L.say(p.home&&p.menu&&/not on yet/.test(off||'')&&!(await b.page.evaluate(()=>!!document.querySelector('[data-ct="problem-send"]'))),Q+'TC-HM26g his own account sees both buttons and is told: "'+off+'"',{p,off});
    L.say(sh.length===1&&sh[0].files.length===1&&/^image\/png \d{4,}$/.test(sh[0].files[0])&&/note: His own note\./.test(sh[0].text)&&/screen=Home/.test(sh[0].text)&&/kind: Something is broken/.test(sh[0].text)&&s.tries===0,Q+'TC-HM26g Share hands the note and its picture to the phone ('+JSON.stringify(sh[0]&&sh[0].files)+'), and nothing was sent ('+s.tries+'); the sheet says "'+say+'"',{sh,s});
    L.say(!/claude|chat/i.test(words),Q+'TC-HM26g nothing in the sheet speaks of a chat or of Claude');
    L.say(b.errs.length===0,Q+'TC-HM26m his account: zero app errors',b.errs.slice(0,3));}
  catch(e){L.say(false,Q+'TC-HM26g his own account was tried ('+String(e).slice(0,200)+')');}
  if(b)await b.browser.close();}

/* ── h ── */
async function broken(geo){const Q=geo+': ';let b=null;
  try{b=await launch({geo,name:'error'});await P.states['cpu-reply'](b);await b.settle(900);const bd=await board(b);
    await b.page.evaluate(()=>{const om=Array.prototype.map;Array.prototype.map=function(...a){if(window.__boom&&this.length===8&&Array.isArray(this[0])&&this[0].length===8)throw new Error('gate 627 breaks the board');return om.apply(this,a);};window.__boom=1;});
    await b.page.evaluate(()=>window.dispatchEvent(new Event('resize')));await openMenu(b).catch(()=>{});const up=await until(b,()=>!!document.querySelector('[data-ct="app-error"]'),6000);await b.settle(300);
    const m=await b.page.evaluate(ROW,['[data-ct="err-problem"]']),bad=fits(m),goes=await txt(b,'err-goes');const page=(await b.page.screenshot()).toString('base64');
    L.say(up&&bad.length===0&&m.out[0].t==='Report a problem'&&/Nothing else\.$/.test(goes||''),Q+'TC-HM26h the page Something went wrong has the button, '+(m.out[0]&&m.out[0].w)+'x'+(m.out[0]&&m.out[0].h)+(bad.length?' - '+bad.join('; '):'')+', and says what it sends',{m,goes});
    await tapCt(b,'err-problem');const ok=await until(b,()=>!!document.querySelector('[data-ct="err-say"]'),15000),say=await txt(b,'err-say'),N=await notes(b),x=N[0]||{d:{}},pic=await b.page.evaluate(()=>window.__pic),S1=pic?await same(b,pic,page):null;
    L.say(ok&&N.length===1&&x.d.kind==='error'&&/gate 627 breaks the board/.test(x.d.ctx)&&/screen=Something went wrong/.test(x.d.ctx)&&/before: screen=Game, against the computer/.test(x.d.ctx)&&/moves=e4 \S+$/.test(x.d.ctx)&&/arrived/.test(say||''),Q+'TC-HM26h one tap sends the error\'s text and where he was: "'+String(x.d.ctx).slice(0,330)+'"; the page says "'+say+'"',x.d);
    L.say(String(x.d.fen||'').split(' ')[0]===bd&&/k/.test(bd),Q+'TC-HM26h and the position that was on the board: '+x.d.fen,{bd});
    L.say(!!S1&&S1.share>=0.95,Q+'TC-HM26h and a picture of the page ('+(S1?pct(S1.share)+' of it the same':'NONE')+')',S1);}
  catch(e){L.say(false,Q+'TC-HM26h the error page was tried ('+String(e).slice(0,200)+')');}
  if(b)await b.browser.close();}
async function brokenOff(geo){const Q=geo+': ';let b=null;
  try{b=await launch({geo,name:'error-off',live:false,on:false});await b.page.evaluate(()=>{const om=Array.prototype.map;Array.prototype.map=function(...a){if(window.__boom)throw new Error('gate 627');return om.apply(this,a);};window.__boom=1;});await b.page.evaluate(()=>window.dispatchEvent(new Event('resize')));await b.page.setViewportSize({width:374,height:760});await until(b,()=>{if(document.querySelector('[data-ct="app-error"]')){window.__boom=0;return true;}return false;},6000);await b.settle(300);
    const t=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="app-error"]');return e?e.innerText:null;});L.say(!!t&&/Something went wrong/.test(t)&&/Reload/.test(t)&&!/Report a problem/.test(t),Q+'TC-HM26h while sending is not on a player\'s error page is as it was: "'+String(t).replace(/\s+/g,' ').slice(0,120)+'"');}
  catch(e){L.say(false,Q+'TC-HM26h the error page with the switch off was tried ('+String(e).slice(0,200)+')');}
  if(b)await b.browser.close();}

/* two of the parts at a time (gates/drive/stage.js), each in its own browser */
L.run(async()=>{
  if(part('node'))await node();
  const ST=require('../drive/stage')(L,{width:2}),all=Object.keys(SIZES),two=GEO.length?all:['kunal761','se'],one=GEO.length?all:['kunal761'];let n=0;
  const play=(p,d,f)=>{if(part(p))for(const g of geos(d))for(const [say,go] of f(g)){n++;ST.play(p+' '+g+say,go);}};
  play('places',two,g=>PLACES.filter(pl=>PLACE.length?PLACE.includes(pl.k):(g===FULL||!pl.short)).map(pl=>[' '+pl.k,()=>place(g,pl)]));
  play('ticks',two,g=>[['',()=>ticks(g)],[' signed out',()=>ticksOut(g)]]);
  play('line',two,g=>[['',()=>waits(g)]]);
  play('fit',all,g=>[[' a player',()=>fit(g,false)],[' his account',()=>fit(g,true)]]);
  play('switch',one,g=>[['',()=>onoff(g)]]);
  play('his',one,g=>[['',()=>his(g)]]);
  play('error',one,g=>[['',()=>broken(g)],[' off',()=>brokenOff(g)]]);
  if(n){await L.serve();await ST.all();}
});
