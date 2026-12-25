'use strict';
// GEOMETRY: every screen is reached once, on his phone (kunal761, 375x761, R19), and read there and then turned to 320x568, a phone held sideways (667x375), an iPad upright (820x1180) and a computer (1440x900).
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: the screens of gates/drive/android.js (the ones every page of the app is walked on) and the ones of MORE below: signed out and signed in, a puzzle right, wrong and shown, a lesson from its card to its end, a
//     game against the computer, on one phone and online from the invite to the rematch. The words that no screen here shows are read in the finished program (TC-HM31c): a sign without a picture is red there.
//   NEVER VISITS: Safari and Apple's own emoji (their room in a line is another; the room is the character's own on every phone, which is why nothing can move there either), a real screen's colors, the developer's
//     tools (his own buttons keep their signs: the walk is a player's), and the text of a notification or a copied game, which leave the app as plain text.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing asserted reads an engine number.
// gates/regress/639-his-small-signs.js - HIS SMALL SIGNS TAKE THE PLACE OF THE LAST EMOJI. HM31, TC-HM31a.., story US-R455.
//
// WHY [batch 18, jobs/his-small-signs-in-place-of-the-last-emoji-2026-12-24; his answer to question 343, 9:24pm ET on Thu 24 Dec 2026: "The new set from ChatGPT"]: every phone drew the last 45 kinds of emoji in its own way.
// He has a picture for each, 48 small ones, and wherever a text of the app has such a sign his picture is drawn over the room of the character (chess.jsx, SIGNS and smEl). A test reads such a text as the text it is
// (gates/drive/signs.js); this one reads the page as it is.
//  TC-HM31a (node) the program's table, the worker's list, the host's list and the folder name the same small files; each is a square picture of 96 pixels with clear corners, and none is in the program.
//  TC-HM31b (node) the worker keeps each behind the app and before the engine.
//  TC-HM31c (node) every kind of emoji the finished program holds has its picture, or stands on the list WITHOUT with the reason why it needs none.
//  TC-HM31d (node) each sign's picture is the one his sheet names for it.
//  TC-HM31e on every screen (must not): no character of the emoji range is painted.
//  TC-HM31f each sign shows the picture of the sheet for its character: in, with three pixels a point (two on an iPad and a computer), as wide as 1.3 of its letters, never over 32 points and never wider than its character's room and a fifth of a letter, in the middle of the character's
//           room, whole, the character unseen under it.
//  TC-HM31g nothing moves: every element and every word stands where it stands with the plain characters.
//  TC-HM31h the buttons have the names for a screen reader they had, and the pictures say nothing.
//  TC-HM31i a sentence that names a button (Tap Hint) shows that button's own white sign, and no colored one.
//  TC-HM31j what a player types in the chat stays as he typed it.
//  TC-HM31k a picture that does not come leaves the character, and takes its place when it comes after all.
//  TC-HM31l with the line cut after the first start all 48 show.
//  TC-HM31m the rain when a rank is done: his popper, spark, star and medal.
//  TC-HM31n a text that is marked and copied has its character as before.
//  TC-HM31z zero app errors.
// CT_G639_ONLY=<blocks> runs some (node, off, named, line, walk, online); CT_G639_SCREENS=<names, | between them, or #from-to of the list> some screens; CT_G639_GEOS=<names> some sizes (parts of a run).
const fs=require('fs'),path=require('path');
const L=require('../lib');const A=require('../drive/android'),SWD=require('../drive/worker'),PL=require('../drive/play'),PZ=require('../drive/puzzles'),RV=require('../drive/review'),H=require('../drive/home'),D=require('../drive/lesson'),MD=require('../drive/menu');
const ONLY=process.env.CT_G639_ONLY||'',on=(k)=>!ONLY||ONLY.split(',').includes(k),J=JSON.stringify,some=(l)=>l.length?l.slice(0,6).join('; '):'none';
const ROOT=path.join(__dirname,'..','..'),APP=process.env.CT_APP||path.join(ROOT,'app.js'),SW=process.env.CT_SW||path.join(ROOT,'sw.js'),read=(f)=>fs.readFileSync(path.join(ROOT,f),'utf8');
const GEOS=(process.env.CT_G639_GEOS||'kunal761,se,w667h375,w820h1180,w1440h900').split(','),wide=(g)=>L.GEOS[g].w>=700,dpr=(g)=>wide(g)?2:3;

/* HIS SHEET, as table.json came with it (docs/icons-small): the sign and the picture's name. The stand-ins the job names: thanks for the feedback, the check; what to look at, the eye; the lily of Pro, his crown. The ones
   under them have no picture of their own on the sheet and take the one that says the same: a video call the camera, resigning the flag, a note and a puzzle pack the clipboard, "about" the glasses, a warning the hand. */
const SHEET={'\u{1F3E0}':'house','\u{1F464}':'person','\u{1F525}':'flame','\u2b50':'star','\u{1F4C5}':'calendar','\u26a1':'bolt','\u{1F517}':'link','\u{1F504}':'refresh','\u{1F4AC}':'bubble','\u{1F91D}':'handshake','\u{1F6A9}':'flag','\u2795':'plus','\u{1F4CD}':'pin','\u{1F4F7}':'camera','\u{1F5BC}':'picture','\u23f1':'stopwatch','\u2b06':'pawn-up','\u{1F453}':'glasses','\u{1F4A1}':'bulb','\u{1F441}':'eye','\u{1F4D6}':'book','\u{1F4FA}':'screen','\u270b':'hand','\u{1F44D}':'thumb-up','\u{1F44E}':'thumb-down','\u2728':'spark','\u{1F3B2}':'die','\u2705':'check','\u{1F3C5}':'medal','\u{1F512}':'lock','\u{1F513}':'unlock','\u{1F3A8}':'palette','\u{1F3AD}':'masks','\u2699':'gear','\u2601':'cloud-check','\u{1F4CB}':'clipboard','\u{1F50D}':'magnifier','\u{1F511}':'key','\u{1F3C6}':'trophy','\u{1F389}':'party-popper','\u{1F451}':'crown','\u{1F44B}':'wave','\u{1F465}':'two-people','\u{1F310}':'globe','\u23f3':'hourglass','\u{1F4DA}':'books',
  '\u{1F64F}':'check','\u{1F440}':'eye','\u269c':'crown','\u{1F38A}':'party-popper','\u{1F50E}':'magnifier','\u{1F4F9}':'camera','\u{1F3F3}':'flag','\u{1F4DD}':'clipboard','\u{1F4E6}':'clipboard','\u2139':'glasses','\u26a0':'hand','\u25ab':'=box'};
const BY_NAME={laurel:'\u2713','mountain-flag':''};   // two pictures that stand by their own name: the laurel over the tick of a lesson learned, the mountain with a flag before a goal, where no character stood
/* WITHOUT: the kinds the program holds that are never painted as a character, or that he keeps. */
const WITHOUT={
  'a chess piece in a text, or an arrow of the letters: they stay (the job)':'\u265f\u2197\u2194\u25b6',
  'the developer\'s own buttons stay (the job)':'\u{1F3AC}\u{1FA7A}\u261e',
  'under one of his carved pictures, whose room it keeps (HM28, gate 632)':'\u{1F9E9}\u2694\u{1F52D}\u{1F9E0}\u{1F916}\u{1F4CA}\u{1F4E5}\u{1F393}\u{1F680}\u{1F331}\u{1F4C8}\u{1F4DC}\u{1F5DD}\u{1F6E1}\u{1F48E}\u{1F9D7}\u{1F5E1}\u{1F463}\u{1F524}',
  'a mark inside the program, never painted: the words of a puzzle\'s label begin with it':'\u{1F3F7}'};

/* ── in the page: his signs, what is still painted of the emoji range, and what stands elsewhere than with the plain characters ── */
const READ=(o)=>{const r2=(n)=>Math.round(n*100)/100,TEXT=/[\u2654-\u265f\u2194\u2197\u25b6\u2713\u2714\u2715\u2716\u2717]/,TOK=/(?:\p{Extended_Pictographic}\ufe0f?)|[^\s\p{Extended_Pictographic}\ufe0f]+/gu,root=document.getElementById('root');
  const vis=(e)=>{for(let x=e;x&&x!==document;x=x.parentElement){const s=getComputedStyle(x);if(s.display==='none'||s.visibility==='hidden')return false;}return true;},ink=(e)=>{let a=1;for(let x=e;x&&x!==document;x=x.parentElement)a*=parseFloat(getComputedStyle(x).opacity);return a;};
  const own=(e)=>(e.textContent||'').replace(/\s+/g,' ').trim(),where=(e)=>{const c=e.closest('[data-ct]');return (c?c.getAttribute('data-ct')+' ':'')+'"'+own(e.closest('button')||e.closest('sm-tx')||e.parentElement||e).slice(0,44)+'"';};
  const painted=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  for(let n=w.nextNode();n;n=w.nextNode()){const p=n.parentElement;if(!p||/^(SCRIPT|STYLE)$/.test(p.tagName)||p.closest('[data-ct="chat-words"]')||!/\p{Extended_Pictographic}|[\u20e3\ufe0f]/u.test(n.data)||!vis(p)||ink(p)<.02)continue;
    for(const m of n.data.matchAll(/\p{Extended_Pictographic}\ufe0f?/gu)){if(TEXT.test(m[0][0]))continue;const g=document.createRange();g.setStart(n,m.index);g.setEnd(n,m.index+m[0].length);if(g.getBoundingClientRect().width>0)painted.push(m[0]+' '+where(p));}}
  for(const e of document.querySelectorAll('input,textarea'))if(/\p{Extended_Pictographic}/u.test(e.placeholder||'')&&vis(e)&&e.getBoundingClientRect().width>0)painted.push('in the empty box "'+e.placeholder+'"');
  const signs=[],bad=[];
  // THE PICTURE IS PAINT, not an element (chess.jsx, SM_CSS): where it stands is read from the rule that paints it, sm-sg::after, over the box of the sign
  for(const e of root.querySelectorAll('[data-sm]')){if(!vis(e)||ink(e)<.02)continue;const c=e.querySelector('sm-ch'),a=getComputedStyle(e,'::after'),er=e.getBoundingClientRect(),z=e.currentCSSZoom||1,f=(k)=>parseFloat(a[k])*z;if(!er.width)continue;
    let turned=false;for(let x=e;x&&x!==root;x=x.parentElement){const m=getComputedStyle(x).transform;if(m!=='none'&&!/^matrix\(1, 0, 0, 1,/.test(m)){turned=true;break;}}   // it falls or turns as it is read (the rain)
    const cr=c?c.getBoundingClientRect():er,r={left:er.left+f('left'),top:er.top+f('top'),width:f('width'),height:f('height')};r.right=r.left+r.width;r.bottom=r.top+r.height;
    const fs=parseFloat(getComputedStyle(e).fontSize),name=e.dataset.sm,ch=c?own(c):'',why=[],px=r.width/z,file=(/url\("?([^")]+)"?\)/.exec(getComputedStyle(e).getPropertyValue('--sm'))||[])[1]||'',mine='own' in e.dataset,paint=mine?(a.maskImage&&a.maskImage!=='none'?a.maskImage:a.webkitMaskImage||''):a.backgroundImage;
    if(a.content==='none'||a.position!=='absolute'||a.display==='none')why.push('nothing is painted for it');if(!mine&&!new RegExp('icons/small-'+name+'-\\d+\\.webp$').test(file))why.push('its file is '+file.slice(0,60));if(!paint.includes(mine?'data:image/svg':file.replace(/^\.\//,'')))why.push('it paints '+(paint||'nothing').slice(0,60));if(mine&&a.backgroundColor==='rgba(0, 0, 0, 0)')why.push('it has no color');
    if(!mine){const w=o.pics[file]||0;if(!w)why.push('it is not in');else if(w<r.width*o.dpr-1)why.push(w+' pixels on '+r2(r.width)+' points');}
    const room=cr.width/z;if(!turned&&(Math.abs(px-Math.min(1.3*fs,32,room+.2*fs))>.6||Math.abs(r.height/z-Math.min(1.3*fs,32))>.6))why.push('it is '+r2(px)+' for letters of '+r2(fs)+' and a room of '+r2(room));if(c&&ink(c)>.02)why.push('the character shines through');
    const up=c?0:.36*fs*z,mx=(r.left+r.right-cr.left-cr.right)/2,my=(r.top+r.bottom-cr.top-cr.bottom)/2+up;
    if(!turned&&(Math.abs(mx)>.7||Math.abs(my)>.7))why.push('it stands '+r2(mx)+', '+r2(my)+' beside the middle');
    const sq=Math.min(r.width,r.height),k=sq*4/96,cy=(r.top+r.bottom)/2,R={l:r.left+k,t:cy-sq/2+k,r:r.right-k,b:cy+sq/2-k};let down=false,side=false;   // the drawing itself takes 88 of its 96; a list that scrolls brings it on the screen
    for(let x=e.parentElement;x&&x!==document.documentElement;x=x.parentElement){const y=getComputedStyle(x),v=x.getBoundingClientRect();if(/auto|scroll/.test(y.overflowY)&&x.scrollHeight>x.clientHeight+1)down=true;if(/auto|scroll/.test(y.overflowX)&&x.scrollWidth>x.clientWidth+1)side=true;
      if(y.overflowX!=='visible'||y.overflowY!=='visible'){const h=Math.max(v.left-R.l,R.r-v.right),u=Math.max(v.top-R.t,R.b-v.bottom);if(!turned&&((!side&&h>.8)||(!down&&u>.8))){why.push(r2(Math.max(h,u))+' of it are cut off by '+(x.getAttribute('data-ct')||x.tagName));break;}}if(y.position==='fixed')break;}
    const before=(()=>{const t=e.closest('sm-tx');if(!t)return '';const g=document.createRange();g.setStart(t,0);g.setEndBefore(e);return g.toString();})();
    signs.push({n:name,c:ch.replace(/\ufe0f/g,''),ink:r2(ink(e)),px:r2(px),named:/(?:^|[^a-z])(?:taps?|turn) $/i.test(before),at:where(e)});if(why.length)bad.push(name+' at '+where(e)+': '+why.join(', '));}
  const skip=new Set();for(const e of root.querySelectorAll('sm-sg,sm-tx')){skip.add(e);for(const x of e.querySelectorAll('*'))skip.add(x);}const els=[...root.querySelectorAll('*')].filter(e=>!skip.has(e)),rolls=els.map(e=>{const y=getComputedStyle(e);return y.overflowX!=='visible'||y.overflowY!=='visible';});   // how far a list scrolls counts too
  const stand=()=>{const at=els.map((e,i)=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].concat(rolls[i]?[e.scrollWidth,e.scrollHeight]:[]);}),words=[],t=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);for(let n=t.nextNode();n;n=t.nextNode())for(const m of n.data.matchAll(TOK)){const g=document.createRange();g.setStart(n,m.index);g.setEnd(n,m.index+m[0].length);const r=g.getBoundingClientRect();words.push([m[0],r.left,r.top,r.width,r.height]);}
    return {at,words,names:[...root.querySelectorAll('button')].filter(vis).map(e=>(e.getAttribute('aria-label')||own(e))+' / '+(e.innerText||'').trim())};};   // the name a screen reader says, and the words as the page gives them
  // THE PAGE OF BEFORE: every text with a sign is put back as the plain characters, read, and his signs come back, all before the next frame
  const is=stand(),back=[];for(const e of [...root.querySelectorAll('sm-tx,sm-sg')]){if(!e.isConnected||e.parentElement.closest('sm-tx')||!e.textContent)continue;const own2=e.querySelector&&[...e.querySelectorAll('[data-sm]')].some(x=>!x.textContent);if(own2)continue;const t=document.createTextNode(e.textContent);e.replaceWith(t);back.push([t,e]);}
  const was=stand();for(const [t,e] of back)t.replaceWith(e);const moved=[];
  is.at.forEach((a,i)=>{const b=was.at[i],d=Math.max(...a.map((v,j)=>Math.abs(v-b[j])));if(d>.05)moved.push([r2(d),els[i].tagName+' '+where(els[i]),a.map(r2).join(' '),b.map(r2).join(' ')]);});
  if(is.words.length!==was.words.length)moved.push([999,is.words.length+' words, and '+was.words.length+' before']);else is.words.forEach((a,i)=>{const b=was.words[i],d=a[0]!==b[0]?998:Math.max(...[1,2,3,4].map(j=>Math.abs(a[j]-b[j])));if(d>.05)moved.push([r2(d),'the word '+a[0],a.slice(1).map(r2).join(' '),b.slice(1).map(r2).join(' ')]);});
  moved.sort((a,b)=>b[0]-a[0]);
  return {painted,signs,bad,moved:moved.slice(0,6),n:{moved:moved.length,texts:back.length,words:is.words.length,els:els.length},names:is.names.length,named:is.names.join('|')===was.names.join('|')};};
/* ── the screens: those of gates/drive/android.js, and the ones below, each reached by a player's own taps ── */
const day=(n)=>{const d=new Date(Date.now()+n*86400000);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const put=(b,o)=>b.page.evaluate((o)=>{for(const k in o){if(o[k]==null)localStorage.removeItem(k);else localStorage.setItem(k,typeof o[k]==='string'?o[k]:JSON.stringify(o[k]));}},o);
const tap=(b,re,ms)=>PL.tapBtn(b,re,ms==null?700:ms),press=(b,sel)=>b.page.evaluate((s)=>{const e=document.querySelector(s);if(e)e.click();return !!e;},sel);
const coach=async(b)=>{await b.open();await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="home-coach-door"]')||[...document.querySelectorAll('button')].find(x=>/Your coach: today.s plan/.test(x.innerText||''));if(e)e.click();});await b.settle(800);};
const puzzles=async(b,ct,ms)=>{await b.open();await b.tile('Puzzles');await b.settle(700);if(ct)await b.tapCt(ct,ms||900);};
const DAILY={game:{pgn:'e4 e5 Nf3 d6 Bc4 Bg4 Nc3 g6 Nxe5 Bxd1'},puzzle:{id:'AAAAA',rating:1500,initialPly:9,solution:['c4f7','e8e7','c3d5'],themes:['mate','short']}};
const lichess=async(b)=>{if(!b.__li){b.__li=1;await b.ctx.route(/lichess\.org\/api\/puzzle/,r=>r.fulfill({status:200,contentType:'application/json',body:J(DAILY)}));}await puzzles(b,'pz-online',2000);};
const SOLVED={'chesstrainer.progress.v1':{solved:Object.fromEntries(PZ.FIRST95.slice(0,30).map(x=>[x,1])),streak:5,streakAt:Date.now(),best:9,xp:240,online:0,onlineIds:{}}};
const lesson=(name)=>{const o=D.LIB?D.LIB.find(x=>x.name===name):null;return o;};
const S=(k,go)=>({k,go});
const MORE=[
  S('the coach',coach),S('the coach\'s plan',async b=>{await coach(b);await tap(b,/Mastery plan/i);}),S('the coach, a level done',async b=>{await put(b,{ct_coachtier:{cleared:0,slate:[0,1,2,3,4]}});await coach(b);await put(b,{ct_coachtier:null});}),
  S('Home, a streak at risk',async b=>{await put(b,{ct_daily:{date:day(-1),count:1,streak:4},ct_daily3:null});await b.open();await b.settle(400);await put(b,{ct_daily:null});}),
  S('Your week',async b=>{await b.open();await b.tile('Review');await b.settle(800);await b.tapCt('prog-toggle',900);}),S('Achievements',async b=>{await b.open();await b.tile('Review');await b.settle(900);if(!await press(b,'[data-ct="prog-toggle"]'))throw new Error('no door to Your week');await b.settle(900);if(!await press(b,'[data-ct="week-badges"]'))throw new Error('no door to Achievements');await b.settle(800);}),
  S('Style',async b=>{await H.states['home-look'](b);await tap(b,/^Style/i);}),
  S('a rank reached',b=>PZ.states['rankup'](b)),S('a puzzle shown',b=>PZ.states['train-show'](b)),S('a puzzle, wrong twice',async b=>{await PZ.states['train-fail'](b);await b.settle(500);await b.move('e1','e7',900).catch(()=>{});}),S('a long hint',b=>PZ.states['long-hint'](b)),S('Free play',b=>PZ.states['free-play'](b)),
  S('Lichess\'s puzzle',lichess),S('Lichess\'s puzzle, its hint',async b=>{await lichess(b);await tap(b,/Hint$/);}),S('Lichess\'s puzzle, shown',async b=>{await lichess(b);await tap(b,/Show/);}),
  S('Three minutes',b=>puzzles(b,'pz-three')),S('In your head',async b=>{await put(b,SOLVED);await puzzles(b,'pz-head');}),S('Look twice',async b=>{await puzzles(b,'twice-door');}),
  S('Gambits',b=>H.states['discover-gambits'](b)),S('Endgames',b=>H.states['discover-endgames'](b)),
  S('a lesson\'s other lines',b=>D.states['demo-end-lines'](b)),S('a lesson analyzed',b=>D.states['demo-analyze'](b)),S('a lesson closed at its end',b=>D.states['practice-complete-closed'](b)),
  S('a hint in a game',b=>PL.states['cpu-hint'](b)),S('More after a mate',b=>PL.states['pp-mate-more'](b)),S('the menu of a game with the computer',async b=>{await PL.states['cpu-4ply'](b);await b.tapCt('play-menu',700);}),
  S('New game with a clock',b=>PL.states['setup-clock'](b)),S('New game, two players',b=>PL.states['setup-passplay'](b)),S('the graph in Review',b=>RV.states['evalgraph'](b))];
const LIST=A.SCREENS.map(s=>({k:s.k,go:s.go,at:1})).concat(MORE);
/* THE ONLINE GAME, signed in, from the invite to the rematch: the stand-in of gates/drive/android.js, with a name for the game he makes and a chat */
const ONLINE=[
  S('Play online',async b=>{await b.open();await PL.states['setup-online'](b);await tap(b,/^Continue/,1000);}),S('Quick match, finding',async b=>{await tap(b,/Quick match/,900);}),
  S('an invite waits',async b=>{await tap(b,/Cancel/,600).catch(()=>{});await b.page.evaluate(()=>{window.__other({status:'waiting',moves:[],b:null});});await tap(b,/As White/,1200);}),
  S('an online game, his move',async b=>{await b.page.evaluate(()=>window.__other({status:'active',moves:['e4','e5'],b:{uid:'u-them',name:'example_player',rating:1185}}));await b.open('index.html?g=ABCDE');await b.page.waitForSelector('[data-ct="online-actions"]',{timeout:15000});await b.settle(700);}),
  S('he offers a draw',async b=>{await tap(b,/^Offer a draw$/,600);}),S('a draw is offered',async b=>{await b.page.evaluate(()=>window.__other({drawBy:null}));await b.settle(300);await b.page.evaluate(()=>window.__other({drawBy:'b'}));await b.settle(600);}),
  S('the chat, empty',async b=>{await b.page.evaluate(()=>window.__other({drawBy:null}));await b.settle(300);await b.tapCt('online-talk-open',700);}),
  S('the chat, with words',async b=>{await b.page.evaluate(()=>window.__other({chat:[{uid:'u-them',name:'example_player',text:'hello \u{1F525}\u{1F44B}',t:Date.now()},{uid:'u-me',name:'Sam Rivers',text:'\u{1F389} good luck',t:Date.now()}]}));await b.settle(600);}),
  S('won',async b=>{await b.tapCt('online-talk-close',400).catch(()=>{});await b.page.evaluate(()=>window.__other({result:'1-0',status:'over',endBy:'resign',resignedBy:'b'}));await b.settle(900);}),
  S('a rematch is asked for',async b=>{await b.page.evaluate(()=>window.__other({rematchBy:'b',updatedAt:Date.now()}));await b.settle(600);}),
  S('Friends',async b=>{await b.open();await PL.states['setup'](b);await tap(b,/Friends$/,800);}),S('Play nearby',async b=>{await b.open();await PL.states['setup'](b);await tap(b,/Play nearby$/,800);}),S('Tournaments',async b=>{await b.open();await PL.states['setup'](b);await tap(b,/Tournaments$/,800);}),
  S('the account, signed in',async b=>{await b.open();await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.title==='Account'||x.title==='Sign in');if(e)e.click();});await b.settle(800);}),S('the menu, signed in',b=>MD.states['menu-discover'](b))];
// one script, because a browser promises no order between two
const cloud=(ctx)=>ctx.addInitScript({content:'('+A.ONLINE+')(0);window.CTCloud.friendId=()=>"u-me";window.CTCloud.gameCreate=async()=>({id:"g1",code:"ABCDE",color:"w"});window.CTCloud.friendsWatch=(cb)=>{setTimeout(()=>cb({incoming:[{id:"r1",from:"u5",fromName:"Rosa"}],friends:[{id:"f1",uid:"u2",name:"Astrid"}]}),30);return ()=>{};};\n('+require('../drive/stand-in-account').KEEP+')();'});
/* ── without a browser ── */
const APPSRC=read('chess.jsx'),TABLE=(()=>{const m=/\nconst CARVED=\{(.*)\};\n/.exec(APPSRC);return Object.fromEntries([...(m?m[1]:'').matchAll(/'sm-([\w-]+)':\['([\w-]+)'\]/g)].map(x=>[x[1],x[2]]));})();
const SIGNS=(()=>{const m=/\nconst SIGNS=\{(.*?)\};/.exec(APPSRC);return Object.fromEntries([...(m?m[1]:'').matchAll(/'([^']+)':'([^']*)'/g)].map(x=>[x[1],x[2].split(' ').find(n=>/^[*=]/.test(n)||TABLE[n])||'none of '+x[2]]));})();
const webp=(f)=>{const b=fs.readFileSync(path.join(ROOT,'icons',f)),k=b.slice(12,16).toString();if(b.slice(0,4).toString()!=='RIFF'||b.slice(8,12).toString()!=='WEBP')return null;if(k==='VP8X')return {w:b.readUIntLE(24,3)+1,h:b.readUIntLE(27,3)+1,clear:!!(b[20]&16),n:b.length};if(k==='VP8L'){const v=b.readUInt32LE(21);return {w:(v&16383)+1,h:((v>>>14)&16383)+1,clear:!!((v>>>28)&1),n:b.length};}return null;};
async function node(){const T='node: ',small=(l)=>l.filter(f=>/^small-/.test(f)).sort(),names=Object.keys(TABLE),files=small(fs.readdirSync(path.join(ROOT,'icons'))),named=Object.values(TABLE).map(x=>x+'.webp').sort();
  const kept=small(require('../../ios/build-web.js').lists(SW).later.filter(f=>/^icons\//.test(f)).map(f=>f.slice(6))),host=read('host/files.tsv').split('\n').filter(l=>/^icons\/small-/.test(l)).map(l=>l.split('\t')),hosted=small(host.map(l=>l[0].slice(6)));
  L.say(named.length>=48&&J(named)===J(files)&&J(named)===J(kept)&&J(named)===J(hosted)&&host.every(l=>l[2]==='year'),T+'TC-HM31a the program, the worker, the host\'s list and the folder name the same '+named.length+' small signs, kept for a year (folder '+files.length+', worker '+kept.length+', host '+hosted.length+')',{named,files,kept,hosted});
  const bad=files.filter(f=>{const w=webp(f);return !(w&&w.w===w.h&&w.w>=96&&w.w<=192&&w.clear&&w.n<20000&&/^small-[a-z]+(-[a-z]+)*-\d+\.webp$/.test(f));}),app=fs.readFileSync(APP,'utf8');
  L.say(files.length>=48&&!bad.length&&!/UklGR[A-Za-z0-9+/]{40}/.test(app)&&named.every(f=>app.includes(f.replace('.webp',''))),T+'TC-HM31a each is square, 96 pixels wide at least, with clear ground; the program names each of them and holds none (not so: '+some(bad)+')',bad);
  {const good=(a)=>SWD.file(a+' v1',{etag:'"'+a+'"'}),icons=named.map(f=>'./icons/'+f),w=SWD.worker(SW,good,{});await w.install();const early=w.asked.slice();w.asked.length=0;await w.activate();await w.keep();await w.rest();const asked=w.asked.slice(),first=asked.findIndex(x=>/stockfish/.test(x)),have=w.kept();
    L.say(icons.length>=48&&!early.some(x=>/icons\//.test(x))&&icons.every(x=>asked.indexOf(x)>=0&&asked.indexOf(x)<first&&have.includes(x)),T+'TC-HM31b the worker asks for the '+icons.length+' behind the app and before the engine, and keeps them',{early});}
  // ── every kind the finished program holds: it has no remarks any more, only what the app can say ──
  const un=app.replace(/\\u\{([0-9a-fA-F]+)\}/g,(m,h)=>String.fromCodePoint(parseInt(h,16))).replace(/\\u([0-9a-fA-F]{4})/g,(m,h)=>String.fromCharCode(parseInt(h,16))),n={};for(const x of un.matchAll(/\p{Extended_Pictographic}|\p{Emoji_Presentation}|[\u20e3\u{1F1E6}-\u{1F1FF}]/gu))n[x[0]]=(n[x[0]]||0)+1;
  const free=new Set(Object.values(WITHOUT).join('').match(/./gu)),lost=Object.keys(n).filter(c=>!SIGNS[c]&&!free.has(c));
  L.say(Object.keys(n).length>40&&!lost.length,T+'TC-HM31c each of the '+Object.keys(n).length+' kinds of emoji the finished program holds has his picture ('+Object.keys(n).filter(c=>SIGNS[c]).length+'), or stands on the list with the reason why it needs none ('+Object.keys(n).filter(c=>!SIGNS[c]&&free.has(c)).length+'); neither: '+some(lost.map(c=>{const i=un.indexOf(c);return c+' '+n[c]+' times, at '+un.slice(Math.max(0,i-30),i+20).replace(/\s+/g,' ');}))+'. A new one takes a picture in SIGNS (chess.jsx), or a place here',lost);
  const twice=[...free].filter(c=>SIGNS[c]);L.say(!twice.length,T+'TC-HM31c (must not) no kind stands on both lists ('+some(twice)+')',twice);
  const off=Object.keys(Object.assign({},SHEET,SIGNS)).filter(c=>SHEET[c]!==SIGNS[c]).map(c=>c+' draws '+(SIGNS[c]||'nothing')+', his sheet has '+(SHEET[c]||'nothing'));
  L.say(Object.keys(SIGNS).length>=48&&!off.length,T+'TC-HM31d each of the '+Object.keys(SIGNS).length+' signs shows the picture his sheet names for it ('+some(off)+')',off);
  const used=new Set(Object.values(SIGNS).concat(Object.keys(BY_NAME))),idle=names.filter(x=>!used.has(x));L.say(names.length>=48&&!idle.length&&Object.keys(BY_NAME).every(x=>TABLE[x]&&new RegExp('<Sm n="'+x+'"').test(APPSRC)),T+'TC-HM31d none of the '+names.length+' pictures is without a place ('+some(idle)+')',idle);}

/* ── on the screens ── */
const SEEN={};let NMOVED=0;
const launch=(name,opt)=>L.launch(L.geoOpts(Object.assign({geo:'kunal761',name:'g639-'+name,dpr:3,dev:false},opt||{},{store:Object.assign({ct_pool:'3'},(opt&&opt.store)||{})})));
// the pictures the signs of a page name, each in and how many pixels wide
const PICS=()=>Promise.all([...new Set([...document.querySelectorAll('[data-sm]:not([data-own])')].map(e=>(/url\("?([^")]+)"?\)/.exec(getComputedStyle(e).getPropertyValue('--sm'))||[])[1]).filter(Boolean))].map(u=>new Promise(ok=>{const i=new Image();i.onload=()=>ok([u,i.naturalWidth]);i.onerror=()=>ok([u,0]);setTimeout(()=>ok([u,0]),6000);i.src=u;}))).then(Object.fromEntries);
const look=async(b,g)=>{const pics=await b.page.evaluate(PICS);return b.page.evaluate(READ,{dpr:dpr(g),pics});};
const errsOk=(b,T)=>{const e=b.errs.filter(x=>!/ERR_FAILED|ERR_INTERNET_DISCONNECTED|Failed to load resource|Failed to fetch/.test(x));L.say(e.length===0,T+'TC-HM31z zero app errors',e.slice(0,3));};
// one screen at one size: what is true of every screen is said in one line, each finding under its own case
function said(T,r,want){if(r.err){L.say(false,T+'TC-HM31f DENOMINATOR the page can be read ('+r.err+')',r);return;}
  const wrong=r.signs.filter(x=>x.named&&/^(\u{1F4A1}|\u{1F441})$/u.test(x.c)?!/^\*/.test(x.n):BY_NAME[x.n]!==undefined?BY_NAME[x.n]!==x.c:SHEET[x.c]!==x.n&&!(x.n==='flame'&&x.c==='\u26a0')&&!/^\*/.test(x.n));for(const x of r.signs){(SEEN[x.n]=SEEN[x.n]||new Set()).add(x.at);}NMOVED+=r.n.els+r.n.words;
  L.say(!r.painted.length,T+'TC-HM31e (must not) no emoji is painted ('+some([...new Set(r.painted)])+')',r.painted);
  L.say(!r.bad.length&&!wrong.length&&(!want||want.every(n=>r.signs.some(x=>x.n===n))),T+'TC-HM31f its '+r.signs.length+' signs show their pictures, whole and in their place ('+[...new Set(r.signs.map(x=>x.n))].join(' ')+')'+(want?', '+want.join(' and ')+' among them':'')+'; not so: '+some(r.bad.concat(wrong.map(x=>x.c+' shows '+x.n+' at '+x.at))),{bad:r.bad,wrong});
  L.say(r.n.els>20&&r.n.words>0&&!r.n.moved,T+'TC-HM31g nothing stands elsewhere than with the characters of before ('+r.n.els+' elements, '+r.n.words+' words, '+r.n.texts+' texts with a sign): '+some(r.moved.map(x=>x.join(' '))),r.moved);
  L.say(r.names>0&&r.named,T+'TC-HM31h the '+r.names+' buttons have the names for a screen reader and the words they had',null);}
// what a screen must show, so that none is read empty where a sign belongs
const WANT={'New game':['house','camera','picture','stopwatch'],'the account':['wave','crown','spark'],'Puzzles':['star','lock'],'a puzzle':['mountain-flag'],'a puzzle\'s hint':['bulb'],'a puzzle solved':['party-popper'],'a lesson done':['party-popper'],'a rank reached':['party-popper','spark','star','medal'],'Lichess\'s puzzle':['calendar'],'Lichess\'s puzzle, shown':['eye'],
  'the coach\'s plan':['spark','die'],'Style':['masks'],'Home, a streak at risk':['flame'],'Quick match, finding':['magnifier'],'Play online':['bolt'],'an invite waits':['link','clipboard','globe'],'the chat, empty':['wave'],'a draw is offered':['handshake'],'won':['refresh','magnifier','plus'],'the account, signed in':['cloud-check','crown']};
async function walk(b,list,name,then){for(const [i,s] of list.entries()){let err='';
    const to=async()=>{if((b.page.viewportSize()||{}).width!==375){await b.page.setViewportSize({width:375,height:761});await b.settle(450);}if(s.at)await A.store(b,Object.assign({ct_welcome:'harness'},Object.fromEntries(CLEAR.map(x=>[x,null]))));await s.go(b);await b.settle(350);};
    try{await to();}catch(e){if(/ERR_ABORTED/.test(String(e))){await b.settle(900);try{await to();}catch(e2){err=String(e2&&e2.message||e2);}}else err=String(e&&e.message||e);err=err.split('\n')[0].slice(0,160);}   // a page that is still busy with a review gives up the first load
    if(!s.quiet||err)L.say(!err,name+' '+s.k+': TC-HM31e DENOMINATOR the screen is reached'+(err?' ('+err+')':''),err);if(err||s.quiet)continue;
    const sizes=process.env.CT_G639_GEOS?GEOS:['kunal761',GEOS[1+i%(GEOS.length-1)]];   // his phone, and the four others in turn; CT_G639_GEOS names the sizes for every screen
    for(const g of sizes){const v=L.GEOS[g];if(v.w!==375||v.h!==761||sizes.length>1){await b.page.setViewportSize({width:v.w,height:v.h});await b.settle(g==='kunal761'?250:450);}const r=await look(b,g).catch(e=>({err:String(e).slice(0,200)}));said(g+' '+s.k+': ',r,g==='kunal761'?WANT[s.k]:null);}if(then)await then(s,s.k+': ');}}
const CLEAR=['ct_keptgame','ct_mymistakes','ct_lastlesson','ct_daily3','ct_learnprog','ct_tacplace','ct_tacsolved','ct_firststeps','ct_lineintro'];
const part=(l)=>{const w=process.env.CT_G639_SCREENS;if(!w)return l;if(/^#/.test(w)){const [a,z]=w.slice(1).split('-').map(Number);return l.slice(a,z);}const n=w.split('|');return l.filter(s=>n.includes(s.k));};
async function walks(){const l=part(LIST);if(!l.length)return;const b=await launch('walk',{});await b.open();await walk(b,l,'walk',async(s,T)=>{if(s.k!=='a rank reached')return;const n=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="pz-celebrate"] [data-sm]')].map(e=>e.dataset.sm));
    L.say(n.length>=4&&['party-popper','spark','star','medal'].every(x=>n.includes(x))&&n.every(x=>['party-popper','spark','star','medal'].includes(x)),T+'TC-HM31m it rains his popper, spark, star and medal, and nothing else ('+n.join(' ')+')',n);});errsOk(b,'walk: ');await b.close();}
// each online screen is reached from the one before it: a part of them walks up to the last one named and reads the named ones alone
const chain=()=>{const l=part(ONLINE);if(l.length===ONLINE.length||/^#/.test(process.env.CT_G639_SCREENS||''))return ONLINE;const z=l.length?ONLINE.indexOf(l[l.length-1]):-1;return ONLINE.slice(0,z+1).map(s=>l.includes(s)?s:Object.assign({},s,{quiet:1}));};
async function online(){const l=chain();if(!l.length)return;const b=await launch('online',{});await cloud(b.ctx);await b.open();
  await walk(b,l,'online',async(s,T)=>{if(s.k==='the chat, with words'){const c=await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="chat-words"]')].map(e=>({t:e.textContent,signs:e.querySelectorAll('sm-sg').length,ink:+getComputedStyle(e).opacity})));
      L.say(c.length===2&&c[0].t==='hello \u{1F525}\u{1F44B}'&&c[1].t==='\u{1F389} good luck'&&c.every(x=>!x.signs&&x.ink===1),T+'TC-HM31j what the two of them typed stays as they typed it ('+c.map(x=>x.t).join(' / ')+')',c);}});errsOk(b,'online: ');await b.close();}
// a sentence that names a button: the wrong move of a lesson, and of a puzzle on a page tall enough for its longer words. And the words of such a sentence, marked and copied
async function named(){const T='named: ',b=await launch('named',{});await b.open();const out=[],draw={sign:null,button:null};
  for(const [k,go] of [['a lesson\'s wrong move',()=>D.states['practice-wrong'](b)],['a puzzle\'s wrong move',()=>PZ.states['first-fail'](b)]]){let err='';try{await go();await b.settle(500);}catch(e){err=String(e).split('\n')[0].slice(0,120);}const r=await look(b,'kunal761').catch(e=>({signs:[],err:String(e)}));const n=r.signs.filter(x=>x.named);out.push({k,err,n:n.map(x=>x.n+' at '+x.at)});
    if(n.length)L.say(n.every(x=>/^\*(hint|show)$/.test(x.n)),T+'TC-HM31i '+k+': the sentence shows the button\'s own white sign ('+n.map(x=>x.n).join(' ')+')',n);
    const d=await b.page.evaluate(()=>{const g=(s)=>[...s.matchAll(/\bd="([^"]+)"/g)].map(m=>m[1].replace(/\s*([A-Za-z,])\s*/g,'$1').replace(/\s+/g,' ').trim()).join(' | '),e=document.querySelector('[data-sm="*hint"]'),u=e&&decodeURIComponent((/url\("data:image\/svg\+xml,([^"]+)"\)/.exec(getComputedStyle(e).getPropertyValue('--sm'))||[])[1]||''),h=[...document.querySelectorAll('[data-icon="hint"]')].find(x=>x.getBoundingClientRect().width>0);
      const t=e&&e.closest('sm-tx');let copied=null;if(t){const s=getSelection();s.selectAllChildren(t);copied=s.toString();s.removeAllRanges();}return {sign:u?g(u):null,button:h?g(h.outerHTML):null,copied,text:t?t.textContent:null};});
    draw.sign=draw.sign||d.sign;draw.button=draw.button||d.button;if(d.copied!=null)L.say(/\u{1F4A1} Hint/u.test(d.copied)&&d.copied===d.text,T+'TC-HM31n the words of '+k+', marked and copied, have their character ('+d.copied.slice(0,90)+')',d);}
  L.say(out.some(x=>x.n.length),T+'TC-HM31i DENOMINATOR a sentence that names a button is on one of these screens',out);
  L.say(!!draw.sign&&draw.sign===draw.button,T+'TC-HM31i the bulb in the sentence is the drawing of the button Hint',draw);errsOk(b,T);await b.close();}
// a picture that does not come, and one that comes after all
async function off(){const T='off: ',b=await launch('off',{});await b.ctx.route(/\/icons\/small-/,(r)=>r.abort());await b.open();await PL.states['setup'](b);await b.settle(600);
  const see=()=>b.page.evaluate(()=>{const o=[],w=document.createTreeWalker(document.getElementById('root'),NodeFilter.SHOW_TEXT);for(let n=w.nextNode();n;n=w.nextNode()){const p=n.parentElement;if(!/\p{Extended_Pictographic}/u.test(n.data)||!/setup-home|scan-|setup-time/.test((p.closest('[data-ct]')||document.body).getAttribute('data-ct')||''))continue;let a=1;for(let x=p;x;x=x.parentElement)a*=+getComputedStyle(x).opacity;o.push([n.data.trim().slice(0,2),a>.9]);}return {o,signs:document.querySelectorAll('[data-sm]').length,at:[...document.querySelectorAll('button')].map(e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(v=>Math.round(v*100)/100).join(' ');})};});
  const no=await see();L.say(no.o.length>=4&&no.o.every(x=>x[1])&&!no.signs,T+'TC-HM31k with every small picture refused New game paints its '+no.o.length+' characters, as before ('+no.o.map(x=>x[0]).join(' ')+')',no.o);
  await b.ctx.unroute(/\/icons\/small-/);await b.page.evaluate(()=>window.dispatchEvent(new Event('online')));await b.settle(1500);const yes=await see();
  L.say(yes.signs>=4&&yes.o.every(x=>!x[1])&&J(yes.at)===J(no.at),T+'TC-HM31k when the line is back his pictures come by themselves, and no button moves ('+yes.signs+' signs, '+yes.at.length+' buttons)',{o:yes.o,signs:yes.signs});errsOk(b,T);await b.close();}
// the real worker, and the line cut after the first start
async function line(){const T='line: ',b=await launch('line',{}),want=Object.values(TABLE).map(x=>x+'.webp');await b.open();
  const kept=()=>b.page.evaluate(async()=>{const n=[];for(const k of await caches.keys())for(const r of await (await caches.open(k)).keys())n.push(new URL(r.url).pathname.split('/').pop());return {n,ctl:!!(navigator.serviceWorker&&navigator.serviceWorker.controller)};}).catch(()=>({n:[],ctl:false}));
  let k=await kept();for(let i=0;i<160&&!(k.ctl&&want.concat('app.js','index.html').every(f=>k.n.includes(f)));i++){await b.settle(250);k=await kept();}
  await b.ctx.setOffline(true);await b.settle(200);const net=await b.page.evaluate(()=>fetch('./gate-639-not-kept.txt?'+Date.now()).then(()=>'answered',()=>'no answer'));
  L.say(k.ctl&&want.length>=48&&want.every(f=>k.n.includes(f))&&net==='no answer',T+'TC-HM31l PRECONDITION the first start kept all '+want.length+' small signs, and the line is cut ('+net+'; missing: '+some(want.filter(f=>!k.n.includes(f)))+')',{ctl:k.ctl});
  await b.open();await b.settle(500);const all=await b.page.evaluate((l)=>Promise.all(l.map(f=>new Promise(ok=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas'),n=i.naturalWidth;c.width=c.height=n;const g=c.getContext('2d');g.drawImage(i,0,0);const d=g.getImageData(0,0,n,n).data;let x0=n,x1=0,y0=n,y1=0;for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(d[(y*n+x)*4+3]>24){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}ok({f,n,w:x1-x0+1,h:y1-y0+1,mx:(x0+x1+1-n)/2,my:(y0+y1+1-n)/2,corner:Math.max(d[3],d[(n-1)*4+3],d[(n*n-n)*4+3],d[(n*n-1)*4+3])});};i.onerror=()=>ok({f,n:0});i.src='./icons/'+f;}))),want);
  const no=all.filter(x=>!(x.n>=96&&x.corner===0&&Math.max(x.w,x.h)>=.8*x.n&&Math.abs(x.mx)<=1&&Math.abs(x.my)<=1));L.say(all.length>=48&&!no.length,T+'TC-HM31l with no connection each of the '+all.length+' comes out of what the phone kept, a drawing on clear ground in the middle of its square (not so: '+some(no.map(x=>J(x)))+')',no);
  await PL.states['setup'](b);await b.settle(500);const r=await look(b,'kunal761');said('line New game: ',r,WANT['New game']);errsOk(b,T);await b.close();}
module.exports={READ,SHEET,LIST,ONLINE,cloud,put,tap,said,node,look};
if(require.main===module)L.run(async()=>{if(ONLY)L.note('CT_G639_ONLY='+ONLY+' - a part, never the suite');
  if(on('node'))await node();if(on('off'))await off();if(on('named'))await named();if(on('line'))await line();if(on('walk'))await walks();if(on('online'))await online();
  if(!ONLY&&!process.env.CT_G639_SCREENS){const names=Object.keys(TABLE).filter(n=>!SEEN[n]);L.note('    pictures that no screen of this walk shows: '+(names.join(' ')||'none')+' (their words are held by TC-HM31c)');L.say(Object.keys(SEEN).length>=24,'TC-HM31f the walk met '+Object.keys(SEEN).length+' different signs, and read '+NMOVED+' places that stand still',Object.keys(SEEN));}});
