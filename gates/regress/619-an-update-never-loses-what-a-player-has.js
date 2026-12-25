'use strict';
// A KEY THAT MOVES ON PURPOSE IS NAMED IN MOVED, BELOW, IN ONE LINE:   'its_name':'where its content stands now, and the job that moves it',
// and a number on a screen that a landing changes on purpose in SAYS, the same way, under the name this test prints for it.
//
// GEOMETRY: his phone (kunal761, 375x761, R19). What an update leaves of a player's things does not depend on the screen.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: the app of the last landing, its files read out of git, played in a clean browser by that landing's own drivers (its gates/drive): another board and other pieces, a lesson to its end, two games reviewed,
//   a mistake answered wrong and one right, ten puzzles to a new rank, a game against the computer resigned and one left standing. Then this tree's files and the bundle under test at the same address, over the same
//   storage. The way the files come: that landing's worker and this tree's, in a Chromium that keeps files for ten minutes, as GitHub tells it; a later build right after; each of its three files missing in turn.
//   NEVER VISITS: an account and what it brings, Safari, an icon on a Home Screen, a store of years (gate 514's is larger), a phone that missed several landings, his own games (the orchestrator reads those by hand).
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3' and the harness's repeatable engine; the kept review is opened with every Stockfish worker refused.
// gates/regress/619-an-update-never-loses-what-a-player-has.js - QA53. TC-QA53a..m, story US-R436.
//
// WHY [batch 18, jobs/an-update-never-loses-what-a-player-has-2026-12-24]: every landing changes the app under people who have used it for months, and what they have stands in their browser only. The orchestrator tried it
// by hand on 24 Dec 2026, with two scripts of its own, over his games: nothing was lost, and the way the files come had a fault (WB12's mend, sw.js fresh). This is that trial, before every landing, with invented games.
//  BLOCK store:
//  TC-QA53a PRECONDITION the last landing's app is found and played: every step went through, and its screens say what was done - a streak, puzzles, a rank, reviews, mistakes, a theme and a set of pieces.
//  TC-QA53b with the new files at the same address the app opens, sets nothing aside (window.__ctAside) and has no app error.
//  TC-QA53c every key that was in the store is there, in localStorage and in IndexedDB, or it is named in MOVED.
//  TC-QA53d the screens say what they said: the streak, the count of today; the puzzles solved, the points, the ranks and the rank worked on; the games reviewed, the mistakes, the brilliant moves, each game's own numbers.
//  TC-QA53e the board and the men on it are the ones he chose, by their colours and their pictures.
//  TC-QA53f what the store holds says the same: every puzzle, lesson, mistake, brilliant move and review that was there is there, and nothing counts less.
//  TC-QA53g a review that was kept opens within 3 seconds with no engine to be had, and says the same of the game.
//  TC-QA53h the game left standing goes on: Home gives it back as it stood, a move is made and the computer answers. Where the last landing's app keeps no such game there is nothing to go on with, and a note says so.
//  TC-QA53i opened once more, everything is still so.
//  BLOCK way:
//  TC-QA53j the last landing's worker in charge, then the new files: at every opening the page, the app and the lessons are of one version, and the new one shows.
//  TC-QA53k this tree's worker in charge and a later build right after, in the same tab, its files just downloaded: at every opening one version, the later one at the first.
//  TC-QA53l one of the later build's three files does not come: the version before stays, whole; and when it comes, the later one shows.
//  TC-QA53m zero app errors.
//  TC-QA53n [SS1 of batch 18's final read, B43] the privacy page was opened under the last landing; after the update, with the connection cut, it is this tree's page and not that one.
//  TC-QA53o [SS4, B43] the short name a phone takes for its Home Screen (the manifest) is the later build's behind an opening of it, on a phone that had the app before.
// CT_G619_ONLY=store,way runs one block. CT_G619_OLD=<commit>: another landing before; CT_G619_OLDAPP=<bundle>: its app.js. CT_SW=<path>: another worker for this tree's files (the control).
// CONTROL-RECORD: 8e804b28 2026-12-24 total=9 red=2 scope=env:CT_G619_ONLY=store,CT_APP=042b2d8e0468 how=the break a-key-is-renamed-and-nothing-moves-it (the puzzles' key gets another name): TC-QA53d and i - puzzles 10 -> 0, points 600 -> 0, ranks 1 -> 0, read off the screens
// CONTROL-RECORD: 8e804b28 2026-12-24 total=9 red=2 scope=env:CT_G619_ONLY=store,CT_APP=cbb5e66fca75 how=the break a-kept-review-is-not-read-any-more (the name a review is kept under changes): TC-QA53g - with no engine it is made anew by the rough one, other grades - and i
// CONTROL-RECORD: 8e804b28 2026-12-24 total=9 red=4 scope=env:CT_G619_ONLY=store,CT_APP=08b40ea3dee6 how=the break a-store-is-set-aside (another shape of the solved puzzles is expected, and nothing is moved into it): TC-QA53b, d, f and i
// CONTROL-RECORD: 8e804b28 2026-12-24 total=4 red=2 scope=env:CT_G619_ONLY=way,CT_SW=c76546f27e1c how=the break the-worker-before-the-mend (sw.js without fresh): TC-QA53k - page later, app after, three times, out of the browser's own memory - and l
// CONTROL-RECORD: 41c181a0 2026-12-25 total=6 red=1 scope=env:CT_G619_ONLY=way,trial:5a06bd2d472e how=#557 batch 18, B43, in a browser: the break the-old-pages-stay-beside-the-new-app: TC-QA53n red
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),vm=require('vm');
const L=require('../lib'),H=require('../drive/place'),E=require('../engine-extract');
const MOVED={
  '__ctPatched':'nowhere: a mark that #556 and older left in the store by mistake (their patch on localStorage); taken out as a stray since batch 18 (chess.jsx STORE_STRAYS)',
};
const SAYS={
  'the accuracy':'a kept review is read by the new rule of RV66 (jobs/game-accuracy-reads-closer-to-chesscoms-2026-12-23), out of the same kept numbers',
};
const LIVE='135b2e43';   // the landing before, for a clone that has no origin/main: #556, 20 Dec 2026. With one this line is not read
const ROOT=L.ROOT,APP=path.resolve(process.env.CT_APP||path.join(ROOT,'app.js')),SW=path.resolve(process.env.CT_SW||path.join(ROOT,'sw.js')),ONLY=(process.env.CT_G619_ONLY||'').split(',').filter(Boolean),want=(k)=>!ONLY.length||ONLY.includes(k);
const TMP=fs.mkdtempSync(path.join(os.tmpdir(),'ct619-'));process.on('exit',()=>{try{fs.rmSync(TMP,{recursive:true,force:true});}catch(e){}});
const J=JSON.stringify,one=(e)=>String(e&&(e.stderr&&String(e.stderr).trim()||e.message)||e).split('\n').filter(Boolean)[0].slice(0,200),some=(l,n)=>l.slice(0,n||4).join(', ')+(l.length>(n||4)?' and '+(l.length-(n||4))+' more':'')||'none',until=async(ms,f)=>{const t=Date.now();for(;;){let r=null;try{r=await f();}catch(e){}if(r||Date.now()-t>ms)return r;await new Promise(k=>setTimeout(k,60));}};
const sq=(r,c)=>'abcdefgh'[c]+(8-r),stamp=(t)=>(/#\d{3,} - \d{4}-\d\d-\d\d \d\d:\d\d ET/.exec(t)||['no stamp'])[0];

// ── THE TWO APPS, each in a folder of its own ──
// the last landing: the files a phone loads, and the drivers its own tests used, so that the app is played as its own time played it
function before(){const git=(...a)=>cp.execFileSync('git',a,{cwd:ROOT,maxBuffer:1<<30,stdio:['ignore','pipe','pipe']}),tried=[];
  for(const from of process.env.CT_G619_OLD?[process.env.CT_G619_OLD]:['origin/main',LIVE])try{const sha=git('rev-parse','--verify',from+'^{commit}').toString().trim(),names=git('ls-tree','-r','--name-only',sha).toString().split('\n').filter(f=>/^[\w.-]+\.(html|js|jsx|png|webmanifest|wasm)$|^(flags|site)\/|^gates\/(lib\.js|fonts\.conf|drive\/)/.test(f));
      if(!names.includes('app.js'))throw new Error('no app.js in it');const dir=path.join(TMP,'before'),tar=path.join(TMP,'before.tar');fs.mkdirSync(dir,{recursive:true});git('archive','-o',tar,sha,...names);cp.execFileSync('tar',['-xf',tar,'-C',dir]);fs.rmSync(tar);if(process.env.CT_G619_OLDAPP)fs.copyFileSync(process.env.CT_G619_OLDAPP,path.join(dir,'app.js'));
      return {dir,from,sha:sha.slice(0,8),stamp:stamp(fs.readFileSync(path.join(dir,'app.js'),'utf8')),drive:(f)=>require(path.join(dir,'gates/drive',f))};}catch(e){tried.push(from+' ('+one(e)+')');}
  throw new Error('git has no landing to start from: '+tried.join('; '));}
function after(){const dir=path.join(TMP,'after');for(const f of fs.readFileSync(path.join(ROOT,'host/files.tsv'),'utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>l.split('\t')[0]).filter(f=>fs.existsSync(path.join(ROOT,f)))){const p=path.join(dir,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.copyFileSync(f==='app.js'?APP:f==='sw.js'?SW:path.join(ROOT,f),p);}
  return {dir,stamp:stamp(fs.readFileSync(APP,'utf8'))};}
// a list out of an older chess.jsx: its own declaration and whatever it leans on, found by name
function pick(file,name){const ls=fs.readFileSync(file,'utf8').split('\n'),at=ls.map((l,i)=>/^(async\s+function|function|const|let|var)\s/.test(l)?i:-1).filter(i=>i>=0),bl=new Map();
  at.forEach((a,k)=>{const m=/^(?:async\s+function|function|const|let|var)\s+([\w$]+)/.exec(ls[a]);if(m&&!bl.has(m[1]))bl.set(m[1],{a,t:ls.slice(a,at[k+1]===undefined?ls.length:at[k+1]).join('\n')});});const use=new Set([name]),of=(x)=>bl.get(x)||[...bl.values()].find(v=>new RegExp('^(?:const|let|var)\\s[^;]*[\\s,{\\[]'+x+'\\s*[=,}\\]]').test(v.t.split('\n')[0]));   // a name of its own, or the second one of a line
  for(let n=0;n<80;n++){const miss=[...use].find(x=>!of(x));if(miss)throw new Error('no '+miss+' in it');const c={window:{},navigator:{},localStorage:{getItem:()=>null,setItem(){}},console};try{vm.runInNewContext([...new Set([...use].map(of))].sort((x,y)=>x.a-y.a).map(x=>x.t).join('\n')+'\n;this.out='+name+';',c);return c.out;}catch(e){const m=/([\w$]+) is not defined/.exec(e.message);if(!m)throw e;use.add(m[1]);}}
  throw new Error(name+' leans on too much');}

// ── WHAT THE SCREENS SAY, in the words of either app. A reading that finds nothing is null; new words for an old thing get a second form here ──
const num=(t,re)=>{const m=re.exec(t);return m?+m.slice(1).find(x=>x!==undefined).replace(/,/g,''):null;};
const READ={
  Home:(t)=>({'the streak':num(t,/(\d+)-day streak/),'done today':num(t,/Today (\d) of \d/)}),
  Puzzles:(t)=>({'puzzles solved':num(t,/([\d,]+) solved/),'points':num(t,/⭐ ([\d,]+) (?:XP|points)/),'ranks reached':num(t,/Rank (\d+) \/ \d|(\d+) of \d+ ranks? reached/),'the rank worked on':((m)=>m?m[1]+' '+m[2]:null)(/([A-Z][a-z]+) puzzles (?:· )?(\d+ of \d+)/.exec(t)),'the best run':num(t,/🔥 \d+ best (\d+)/)}),
  Review:(t)=>({'games reviewed':num(t,/(\d+) reviewed/),'puzzles solved, on Review':num(t,/reviewed · (\d+) solved/),'mistakes to practise':num(t,/(\d+) positions? from your reviewed games/),'brilliant moves':num(t,/(\d+) brilliant moves? you found/)}),
  // a review's summary: the grades stand there as a name and two numbers, his side's and the other's
  Summary:(t)=>({'the game':(/sam_rivers vs Opponent_\d · [\d½]-[\d½]/.exec(t)||[null])[0],'the opening':((m)=>m?m[1]:null)(/📖 (.+?) (?:Coach|White|Black|The )/.exec(t)),'the accuracy':((m)=>m?m[1]+' and '+m[2]:null)(/([\d.]+)% ACCURACY .*? ([\d.]+)% ACCURACY/i.exec(t)),
    'the grades':((l)=>l.length>=6?l.map(m=>m[1]+' '+m[2]+'-'+m[3]).join(', '):null)([...t.matchAll(/\b(Brilliant|Great|Best|Excellent|Good|Book|Inaccuracy|Miss|Mistake|Blunder) (\d+) (\d+)\b/g)])}),
};

// ── BLOCK way: HOW THE FILES COME. The real workers in a Chromium whose own caches are on: the harness cuts other hosts off with a route, and a route switches those caches off, so this block has a browser of its own ──
const pw=()=>{for(const m of ['/opt/node22/lib/node_modules/playwright','playwright'])try{return require(m);}catch(e){}const c=require('playwright-core'),d=process.env.PLAYWRIGHT_BROWSERS_PATH||'/opt/pw-browsers',x=fs.readdirSync(d).find(f=>/^chromium-\d+$/.test(f));c._ctExec=x?path.join(d,x,'chrome-linux','chrome'):undefined;return c;};
// one build at GitHub's address, by GitHub's rules (gates/drive/place.js: kept for ten minutes): its page, its app and its lessons say which build they are of, and its worker, when it is asked, whose it is (who). back: ms since they were downloaded; gone: the one that does not come
function served(dir,name,o){o=o||{};const at=H.github({'chess-trainer':dir}),made=new Map();return (u,q)=>{const f=new URL(u,'http://x.invalid').pathname.split('/').pop()||'index.html',r=at(u,{...q,headers:{}}),h={...r.headers,date:new Date(Date.now()-(o.back||0)).toUTCString()};
  if(o.gone===f)return {status:503,headers:{'content-type':'text/plain'},body:Buffer.from('it does not come')};if(r.status!==200)return {...r,headers:h};
  if(/^(index\.html|app\.js|lessons\.js)$/.test(f)){if(!made.has(f))made.set(f,Buffer.from(f==='index.html'?String(r.body).replace('<head>','<head><meta name="build" content="'+name+'">'):String(r.body)+'\n;window.__build'+(f==='app.js'?'':'Lessons')+'="'+name+'";'));h.etag='"'+name+'-'+f+'"';r.body=made.get(f);}
  if(f==='manifest.webmanifest'){r.body=Buffer.from(String(r.body).replace('"short_name": "','"short_name": "'+name+' '));h.etag='"'+name+'-'+f+'"';}
  if(f==='sw.js')r.body=Buffer.from(String(r.body)+'\n;self.addEventListener("message",(e)=>{if(e.data&&e.data.g619)e.source.postMessage({g619:'+J(o.who||'')+'});});');
  return (q.headers||{})['if-none-match']===h.etag?{status:304,headers:h,body:null}:{status:200,headers:h,body:r.body};};}
async function way(B,A){const T='way: ',DAY=864e5,own=/const young = /.test(fs.readFileSync(path.join(B.dir,'sw.js'),'utf8')),MINE={who:'this tree'},srv=await H.serve(served(B.dir,'before',{back:own?0:DAY,who:'the last landing'})),url=srv.url+'/chess-trainer/',P=pw(),errs=[];
  const ctx=await P.chromium.launchPersistentContext(path.join(TMP,'profile'),{headless:true,executablePath:P._ctExec,viewport:{width:375,height:761},isMobile:true,hasTouch:true,args:['--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1']});
  await ctx.addInitScript(()=>{try{localStorage.setItem('ct_welcome','harness');localStorage.setItem('ct_pool','3');}catch(e){}});const tab=(q)=>{q.on('pageerror',e=>errs.push(String(e).slice(0,200)));return q;};let p=tab(ctx.pages()[0]||await ctx.newPage());
  // the app is opened in the same tab: which build its page, its app and its lessons are of
  const open=async(n)=>{const l=[];for(let i=0;i<n;i++){await p.goto(url,{waitUntil:'load',timeout:30000}).catch(()=>{});l.push(await until(15000,()=>p.evaluate(()=>{const m=document.querySelector('meta[name="build"]');const f=performance.getEntriesByType('resource').find(x=>/\/app\.js/.test(x.name))||{};return /Discover/.test(document.body.innerText||'')&&window.__build&&window.__buildLessons?[m?m.content:'none',window.__build,window.__buildLessons,f.workerStart>0?'':'app.js out of the browser\'s own memory']:null;}))||['it does not open']);await p.waitForTimeout(250);}return l;};
  const kept=(name,who)=>until(30000,()=>p.evaluate(async([name,who])=>{const w=navigator.serviceWorker,c=w.controller;if(!c)return false;const is=await new Promise(ok=>{const on=(e)=>{if(e.data&&e.data.g619!==undefined)ok(e.data.g619);};w.addEventListener('message',on);setTimeout(()=>{w.removeEventListener('message',on);ok('');},700);c.postMessage({g619:1});});if(is!==who)return false;for(const k of await caches.keys()){const r=await (await caches.open(k)).match('./app.js');if(r&&(await r.text()).slice(-60).includes('"'+name+'"'))return true;}return false;},[name,who]));   // whose worker is in charge, and it has this build
  const whole=(l)=>l.every(x=>x.length===4&&x[1]===x[0]&&x[2]===x[0]),is=(l,name)=>l.every(x=>x[0]===name),said=(l)=>l.map(x=>x.length<4||whole([x])?x[0]:'page '+x[0]+', app '+x[1]+', lessons '+x[2]+(x[3]?' ('+x[3]+')':'')).join(' | ');
  const page=async(cut)=>{if(cut)await ctx.setOffline(true);const q=tab(await ctx.newPage());let t='';try{await q.goto(url+'privacy.html',{waitUntil:'domcontentloaded',timeout:9000});t=await q.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').trim());}catch(e){t=one(e);}await q.close();if(cut)await ctx.setOffline(false);return t;};
  try{const b0=await open(1),in0=await kept('before','the last landing'),b1=await open(2),was0=await page(false);srv.at=served(A.dir,'after',MINE);const n1=await open(2),in1=await kept('after','this tree');
    const pg=await until(8000,async()=>{const t=await page(true);return t.length>2000&&t!==was0?t:null;})||await page(true),now=await page(false),cut=(t)=>t.length+' letters, "'+t.slice(0,90)+'..."';if(was0===now)L.note('TC-QA53n did not run: the privacy page is the same in both landings');else L.say(was0.length>2000&&pg===now,T+'TC-QA53n the privacy page, opened under the last landing ('+cut(was0)+'), is this tree\'s after the update, with no connection ('+cut(pg)+')',{same:pg===now,old:pg===was0});
    L.note('the last landing\'s worker '+(own?'asks for the app at every opening, so its files count as just downloaded':'leaves the browser its ten minutes, and it cannot be mended any more: its own files count as a day old, and this tree\'s worker begins in a new tab, for what that one handed out stays in a tab\'s memory for ten minutes'));
    L.say(!!in0&&is(b0.concat(b1),'before')&&whole(n1)&&is(n1.slice(1),'after')&&!!in1,T+'TC-QA53j the last landing\'s worker in charge ('+said(b0.concat(b1))+'), then the new files: every opening is of one version, and the new one shows ('+said(n1)+')',{in0,in1});
    if(!own){const old=p;p=tab(await ctx.newPage());await old.close();}const n2=await open(2),label=()=>p.evaluate(()=>fetch('./manifest.webmanifest').then(r=>r.json()).then(j=>j.short_name)).catch(e=>one(e)),m0=await label();srv.at=served(A.dir,'later',MINE);const l1=await open(3),m1=await until(8000,async()=>{const t=await label();return /^later /.test(t)?t:null;})||await label();
    L.say(/^after /.test(m0)&&/^later /.test(m1),T+'TC-QA53o the short name for the Home Screen is the later build\'s on a phone that had the app before ("'+m0+'", then "'+m1+'")',{m0,m1});
    L.say(whole(n2.concat(l1))&&is(n2,'after')&&is(l1,'later'),T+'TC-QA53k this tree\'s worker in charge ('+said(n2)+'), and a later build right after, in the same tab, the files just downloaded: every opening is of one version, the later one at once ('+said(l1)+')',l1);
    let was='later';const bad=[],seen=[];for(const f of ['app.js','lessons.js','index.html']){await kept(was,'this tree');const name='without-'+f.split('.')[0];srv.at=served(A.dir,name,{...MINE,gone:f});const m=await open(1);srv.at=served(A.dir,name,MINE);const c=await open(1);seen.push(f+': '+said(m)+', then '+said(c));if(!whole(m)||!is(m,was)||!whole(c)||!is(c,name))bad.push(f);was=name;}
    L.say(!bad.length,T+'TC-QA53l one of a later build\'s files does not come: the version before stays, whole, and once it comes the later one shows ('+seen.join('; ')+')',bad);
  }catch(e){L.say(false,T+'TC-QA53k this block stopped: '+one(e));}
  L.say(!errs.length,T+'TC-QA53m zero app errors on the way',errs.slice(0,3));await ctx.close();await srv.close();}

// ── BLOCK store: WHAT A PLAYER HAS ──
// nobody's games: three traps every primer prints, given to a made-up player and dated the last three days
const GAMES=[['1. e4 e5 2. Nf3 Nc6 3. Bc4 Nd4 4. Nxe5 Qg5 5. Nxf7 Qxg2 6. Rf1 Qxe4+ 7. Be2 Nf3#','0-1'],['1. e4 e5 2. Nf3 d6 3. Bc4 Bg4 4. Nc3 g6 5. Nxe5 Bxd1 6. Bxf7+ Ke7 7. Nd5#','1-0'],['1. e4 e5 2. Bc4 Nc6 3. Qh5 g6 4. Qf3 Nd4 5. Qxf7#','1-0']].map(([m,r],i)=>{const when=new Date(Date.now()-(i+1)*864e5),to='Opponent_'+(i+1);
  return {src:'cc',acct:'sam_rivers',white:'sam_rivers',black:to,wr:r==='1-0'?'win':'checkmated',tc:'rapid',date:+when,pgn:'[Event "Live Chess"]\n[Site "Chess.com"]\n[Date "'+when.toISOString().slice(0,10).replace(/-/g,'.')+'"]\n[White "sam_rivers"]\n[Black "'+to+'"]\n[Result "'+r+'"]\n[WhiteElo "900"]\n[BlackElo "900"]\n[TimeControl "600"]\n\n'+m+' '+r};});
// what of the store is his, and what of it counts: ids that must all be there afterwards, numbers that must not be smaller
const keys=(v)=>Object.keys(v||{}),fens=(v)=>({ids:v.map(x=>x.fen)}),HIS={'chesstrainer.progress.v1':(v)=>({ids:keys(v.solved),n:[v.xp,v.best,v.streak]}),ct_learnprog:(v)=>({ids:keys(v).filter(k=>v[k].learned)}),ct_lessonfin:(v)=>({ids:keys(v.by),n:[v.n]}),ct_train:(v)=>({ids:keys(v)}),
  ct_daily:(v)=>({ids:[v.date],n:[v.count,v.streak]}),ct_mymistakes:fens,ct_mybrilliancies:fens,ct_evalcache:(v)=>({ids:keys(v)}),ct_gamestats:(v)=>({ids:keys(v)}),ct_achv:(v)=>({ids:v}),ct_accts:(v)=>({ids:v}),ct_rating:(v)=>({n:[v.r,v.n]}),ct_firststeps:(v)=>({n:[v.l]}),ct_greatgames:(v)=>({ids:keys(v)}),ct_pasted:(v)=>({ids:v.map(x=>x.id)})};
const his=(ls)=>{const o={};for(const k in HIS)if(ls[k])try{o[k]=HIS[k](JSON.parse(ls[k]));}catch(e){o[k]={ids:['it cannot be read']};}return o;};
const less=(a,b)=>keys(a).flatMap(k=>MOVED[k]?[]:!b[k]?[k+' is gone']:(a[k].ids||[]).filter(x=>!(b[k].ids||[]).includes(x)).map(x=>k+' without '+String(x).slice(0,40)).concat((a[k].n||[]).filter((x,i)=>+x>+((b[k].n||[])[i]||0)).map(x=>k+' counts less than '+x)));
const parted=(a,b)=>keys(a).filter(k=>J(a[k])!==J(b[k])),told=(a,b,l)=>l.map(k=>k+': '+J(a[k])+' -> '+J(b[k])),diff=(a,b)=>told(a,b,parted(a,b).filter(k=>!SAYS[k])),meant=(a,b)=>{const l=told(a,b,parted(a,b).filter(k=>SAYS[k]));return l.length?' (changed on purpose: '+l.join('; ')+')':'';};
async function store(B,A){const T='store: ',srv=await H.serve(H.github({'chess-trainer':B.dir})),b=await L.launch({geo:'kunal761',name:'g619',dev:false,store:{ct_pool:'3',ct_accts:['cc:sam_rivers'],ct_acctgames:{'cc:sam_rivers':GAMES}}}),D=B.drive;
  b.page.on('dialog',d=>d.dismiss().catch(()=>{}));await b.ctx.addInitScript(()=>{try{delete Navigator.prototype.serviceWorker;/* the way the files come is block way's */if(sessionStorage.getItem('g619_no_engine')){const W=window.Worker;window.Worker=function(u,o){if(/stockfish/i.test(String(u))){window.__refused=(window.__refused||0)+1;throw new Error('no engine here');}return new W(u,o);};}}catch(e){}});
  b.url=srv.url+'/chess-trainer/';b.open=async()=>{await b.page.goto(b.url,{waitUntil:'domcontentloaded'});await b.page.waitForFunction(()=>/Discover/.test(document.body.innerText||''),null,{timeout:20000});await b.settle(600);return b;};
  const words=(sel)=>b.page.evaluate((sel)=>((sel?document.querySelector(sel):document.body)||{innerText:''}).innerText.replace(/\s+/g,' '),sel||''),press=(re)=>b.page.evaluate((s)=>{const e=[...document.querySelectorAll('button')].find(x=>new RegExp(s).test((x.innerText||'')+' '+(x.getAttribute('aria-label')||''))&&x.getBoundingClientRect().height>0);if(e)e.click();return !!e;},re.source);
  // the board on the screen: its two colours, and the picture of each man that stands on it
  const board=()=>b.page.evaluate(()=>{const h=(s)=>{let x=0;for(let i=0;i<s.length;i+=7)x=(x*31+s.charCodeAt(i))|0;return s.length+'.'+x;},g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((x,y)=>y.getBoundingClientRect().width-x.getBoundingClientRect().width)[0];if(!g)return null;const k=[...g.children].slice(0,64);
    return {colours:getComputedStyle(k[62]).backgroundColor+' and '+getComputedStyle(k[63]).backgroundColor,men:[...new Set(k.map(x=>x.querySelector('img')).filter(Boolean).map(i=>h(i.src)))]};});
  const summary=async(who)=>{await b.tile('Review');await b.settle(900);const row=b.page.locator('[data-ct="game-row"]').filter({hasText:who}).first(),t0=Date.now();await row.locator('[data-ct="game-opp"]').first().click();await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:90000});const ms=Date.now()-t0;await b.settle(500);return {ms,t:await words('[data-ct="rev-summary"]')};};
  const screens=async(train)=>{const o={};await b.open();Object.assign(o,READ.Home(await words()));await b.tile('Puzzles');await b.settle(700);Object.assign(o,READ.Puzzles(await words()));await b.open();await b.tile('Review');await b.settle(1000);Object.assign(o,READ.Review(await words()));
    o['each game']=(await b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="game-row"]')].map(x=>x.innerText.replace(/\s+/g,' ').trim()))).map(t=>[(/Opponent_\d/.exec(t)||[t])[0],(/\b(WON|LOST|DREW|DRAW)\b/i.exec(t)||['no result'])[0],...[...t.matchAll(/(!!|★|\?\?|!)\s*(\d+)/g)].map(m=>m[1]+m[2])].join(' '));return o;};
  const dump=()=>b.page.evaluate(async()=>{const ls={},idb={},end=(r)=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);ls[k]=localStorage.getItem(k);}
    for(const d of await indexedDB.databases()){const db=await end(indexedDB.open(d.name));for(const s of db.objectStoreNames)for(const k of await end(db.transaction(s).objectStore(s).getAllKeys()))idb[d.name+' / '+s+' / '+k]=1;db.close();}return {ls,idb};});
  // ── the last landing's app, played by its own drivers ──
  const did=[],stopped=[],step=async(n,f)=>{const t0=Date.now();try{await f();did.push(n+' '+Math.round((Date.now()-t0)/1000)+' s');}catch(e){stopped.push(n+': '+one(e));}await b.open().catch(()=>{});};
  let sum0=null,men0=[],left0=null,board0=null;await b.open();
  await step('another board and other pieces',async()=>{await D('menu').states['menu-look'](b);for(const s of ['look-pc-chessnut','look-th-3']){await b.page.evaluate((s)=>document.querySelector('[data-ct="'+s+'"]').click(),s);await b.settle(350);}});
  await step('a lesson to its end',()=>D('lesson').states['practice-complete'](b));
  await step('two games reviewed',async()=>{await b.tile('Review');await b.settle(900);if(await press(/Yes, it.s mine/))await b.settle(500);/* asked since batch 18: only his own games leave mistakes */await b.open();sum0=await summary('Opponent_1');await b.open();await summary('Opponent_2');});
  await step('a mistake answered wrong and one right',async()=>{const l=await b.page.evaluate(()=>JSON.parse(localStorage.getItem('ct_mymistakes')||'[]'));if(l.length<2)throw new Error('the two games left '+l.length+' mistakes');await b.tile('Review');await b.settle(900);if(!await press(/Practice (your )?mistakes/))throw new Error('no way into the mistakes');await b.settle(1200);
    const g=E.fromFEN(l[0].fen),m=E.findMoveBySAN(g,l[0].played);await b.move(sq(m.fr,m.fc),sq(m.tr,m.tc),1100);if(!await press(/Next card/))throw new Error('no next card');await b.settle(800);await b.move(l[1].uci.slice(0,2),l[1].uci.slice(2,4),1500);});
  await step('ten puzzles to a new rank',async()=>{const Z=D('puzzles');let PZ=null;try{PZ=pick(path.join(B.dir,'chess.jsx'),'PZ');}catch(e){L.note('the last landing\'s puzzles could not be read ('+one(e)+'): nine are put into its store by its own driver, and the tenth is solved');await Z.states['rankup'](b);return;}
    await Z.startTraining(b);for(let i=0;i<10;i++){const z=PZ[i];let g=E.fromFEN(z.fen);for(let k=0;k<z.sol.length;k++){const m=E.findMoveBySAN(g,z.sol[k]);await b.move(sq(m.fr,m.fc),sq(m.tr,m.tc),0);const end=k===z.sol.length-1,said=await Z.waitMsg(b,end?/^🎉/:/^✓/,4000);if(!said||!(end?/^🎉/:/^✓/).test(said.text))throw new Error('puzzle '+(i+1)+', '+z.sol[k]+': '+(said&&said.text||'no word').slice(0,60));if(end)break;await b.settle(800);g=E.makeMove(g,m);g=E.makeMove(g,E.findMoveBySAN(g,z.reply[k]));}
      if(i<9){await b.settle(300);await Z.tapBtn(b,/^(Next ›|Next puzzle)$/,600).catch(()=>Z.tapAria(b,'Next puzzle',600));/* its words, or since batch 18 its name alone */}}await b.settle(1200);});
  await step('a game against the computer resigned',()=>D('play').states['cpu-resigned'](b));
  await step('a game left standing',async()=>{await D('play').states['cpu-4ply'](b);men0=(await board()).men;const f=path.join(B.dir,'gates/drive/kept.js');if(!fs.existsSync(f))return;const K=require(f),at=await K.seen(b);await b.open();const row=await K.row(b);if(row)left0={at,say:row.say};});
  let S0={};await step('its screens read',async()=>{S0=await screens();await b.open();await D('puzzles').startTraining(b);board0=await board();});const D0=await dump(),n0=(k)=>S0[k]||0;
  L.note('the last landing: '+B.stamp+', '+B.sha+' ('+B.from+'), played: '+did.join(', '));
  L.say(!stopped.length&&n0('the streak')>=1&&n0('done today')>=2&&n0('puzzles solved')>=10&&n0('points')>0&&n0('ranks reached')>=1&&!!S0['the rank worked on']&&n0('games reviewed')===2&&n0('mistakes to practise')>=1&&n0('brilliant moves')>=1&&(S0['each game']||[]).length===3&&men0.length===12&&!!board0,
    T+'TC-QA53a PRECONDITION the app of the last landing was played to the end, and its screens say so: '+keys(S0).filter(k=>k!=='each game').map(k=>k+' '+S0[k]).join(', ')+(stopped.length?' - stopped: '+stopped.join('; '):''),stopped.length?S0:null);
  // ── the new files at the same address, over the same storage ──
  srv.at=H.github({'chess-trainer':A.dir});b.errs.length=0;
  try{await b.open();await b.settle(1200);const aside=await b.page.evaluate(()=>window.__ctAside);
    L.say(Array.isArray(aside)&&!aside.length,T+'TC-QA53b the new app opens and sets nothing aside'+(Array.isArray(aside)&&aside.length?': '+aside.join(', '):''),aside);
    const S1=await screens(),d=diff(S0,S1);L.say(keys(S0).length>=10&&!d.length,T+'TC-QA53d the screens say what they said, '+keys(S0).length+' readings: '+keys(S1).filter(k=>k!=='each game').map(k=>k+' '+S1[k]).join(', ')+meant(S0,S1)+(d.length?' - not: '+d.join('; '):''),d);
    await b.open();await require('../drive/puzzles').startTraining(b);const now=await board(),strange=((now||{}).men||[]).filter(x=>!men0.includes(x));
    L.say(!!now&&!!board0&&now.colours===board0.colours&&now.men.length>=3&&!strange.length,T+'TC-QA53e the board has the colours he chose ('+(now||{}).colours+') and the men on it are of the set he chose ('+((now||{}).men||[]).length+' pictures, '+strange.length+' of them not of it)',strange);
    const D1=await dump(),gone=keys(D0.ls).filter(k=>!(k in D1.ls)&&!MOVED[k]).concat(keys(D0.idb).filter(k=>!(k in D1.idb)&&!MOVED[k])),h=his(D0.ls),miss=less(h,his(D1.ls));
    L.say(keys(D0.ls).length>=40&&keys(D0.idb).length>=1&&!gone.length,T+'TC-QA53c every key of the store is there: '+keys(D0.ls).length+' and '+keys(D0.idb).length+' in the games\' own store'+(gone.length?' - gone, and not named in MOVED: '+gone.join(', '):'')+' (moved on purpose: '+some(keys(MOVED).filter(k=>k in D0.ls||k in D0.idb))+')',gone);
    L.say(keys(h).length>=9&&!miss.length,T+'TC-QA53f and nothing in it is missing or counts less: '+keys(h).map(k=>k.replace(/^ct_|^chesstrainer\./,'')+' '+((h[k].ids||h[k].n||[]).length)).join(', ')+(miss.length?' - not: '+some(miss):''),miss);
    const stale=keys(MOVED).filter(k=>!(k in D0.ls)&&!(k in D0.idb));
    // a kept review, with every engine refused
    await b.page.evaluate(()=>sessionStorage.setItem('g619_no_engine','1'));await b.open();const s1=await summary('Opponent_1'),refused=await b.page.evaluate(()=>window.__refused||0),say=(t)=>READ.Summary(t);await b.page.evaluate(()=>sessionStorage.removeItem('g619_no_engine'));const sd=diff(say(sum0.t),say(s1.t));
    L.say(s1.ms<=3000&&refused>0&&keys(say(sum0.t)).length>=3&&keys(say(sum0.t)).every(k=>say(sum0.t)[k]!==null)&&!sd.length,T+'TC-QA53g a review that was kept opens in '+s1.ms+' ms with no engine to be had ('+refused+' refused), and says the same: '+keys(say(s1.t)).map(k=>k+' '+say(s1.t)[k]).join(', ')+meant(say(sum0.t),say(s1.t))+(sd.length?' - not: '+sd.join('; '):''),sd);
    for(const k of keys(SAYS))if(!parted({...S0,...say(sum0.t)},{...S1,...say(s1.t)}).includes(k))stale.push(k);if(stale.length)L.note('named at the head as changed on purpose, and nothing about it changes in this landing, so its line can go: '+stale.join(', '));
    await b.open();if(!left0)L.note('TC-QA53h did not run: the last landing\'s app keeps no game that was left standing, so there is none to go on with');
    else{const K=require('../drive/kept'),P=require('../drive/play'),row=await K.row(b);let at=null,n=0;if(row){await K.tapRow(b);at=await K.seen(b);await b.move('a2','a3',0);n=await P.waitPlies(b,6,20000).then(()=>6,()=>0);}L.say(!!row&&row.say===left0.say&&K.same(left0.at,at)&&n===6,T+'TC-QA53h the game left standing: Home gives it back ('+(row?row.say:'no row')+'), it stands as it stood, a move is made and the computer answers',{was:left0.say,row,d:K.diff(left0.at,at)});}
    const d2=diff(S0,await screens());L.say(!d2.length,T+'TC-QA53i opened once more, the screens still say so'+(d2.length?' - not: '+d2.join('; '):''),d2);
  }catch(e){L.say(false,T+'TC-QA53b the new app over the old store: this block stopped: '+one(e));}
  const errs=b.errs.slice();L.say(!errs.length,T+'TC-QA53b and zero app errors',errs.slice(0,3));await b.close();await srv.close();}

L.run(async()=>{if(!require('../drive/switch-names')(L,'CT_G619_ONLY',['store','way']))return;if(ONLY.length)L.note('619 NARROWED by CT_G619_ONLY='+ONLY.join(',')+': the other block did not run');
  const t0=Date.now();let B=null;try{B=before();}catch(e){L.say(false,'TC-QA53a PRECONDITION the app of the last landing is read out of git: '+one(e));return;}const A=after();L.note('chess.jsx '+E.SOURCE_MD5+'; the update: '+B.stamp+' -> '+A.stamp+(A.stamp===B.stamp?' (THE SAME BUILD: nothing changes in this run)':''));
  if(want('store'))await store(B,A);if(want('way'))await way(B,A);L.note('took '+Math.round((Date.now()-t0)/1000)+' s; four minutes is its limit');
},'619-an-update-never-loses-what-a-player-has');
