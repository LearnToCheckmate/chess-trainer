'use strict';
// GEOMETRY: the iPhone app's own window on his phone, 375x812 with the phone's insets 51 above and 31 below (w375h812, real insets), beside the app on his Home Screen on
// the same phone (w375h761 on a 375x812 screen, the same insets); the two pages at kunal761 (375x761) and 320x568 (se), where their words are widest.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: the whole ios/ folder with today's app-settings.json, and made for another app (another name, another address, all six values) in a trial copy; the iPhone app's web
//   part, made by ios/build-web.js from the bundle under test, in Chromium with a stand-in phone: signing in switched off (as it ships) and on, a first open and a later one;
//   Home, the menu, the account sheet, Play's setup, a game with an answer from the engine, Discover, a lesson and its More sheet, Puzzles, Review's first screen.
//   NEVER VISITS: a Mac, Xcode, Apple's simulator, an iPhone (the workflow iphone-test-build.yml builds and takes pictures); the Swift files run nowhere here - they are read;
//   Google and Apple themselves; the iPad; the app's own screens beyond those named, which the other gates hold for the same bundle.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; one game against the computer is played one move deep.
// gates/regress/520-the-iphone-app-is-ready.js - WB7. TC-WB7a..m.
//
// WHY [batch 18, jobs/iphone-app-shell-ready-to-build-2026-12-23; Kunal's question 217 and his word of 23 Dec 2026: "Is there anything else we can front load for the run to build"]: the
// iPhone app holds the web app inside, so it opens with no network, and the shell round it (ios/shell/, ShellPlugin.swift) takes over what a page inside an app cannot do: open
// a window, sign in with Google. The project's own rules live in ios/check.js, read out of Capacitor 9.2.1's source and Apple's pages; this gate runs them and drives the rest.
//  TC-WB7a every rule of ios/check.js holds, one line each, and there are at least 38 of them.
//  TC-WB7b the web part is the website's: the bundle's own build number, every file the web app keeps byte for byte, the flags its bars draw, index.html changed in its six
//          places and nowhere else, and the number Xcode gets.
//  TC-WB7c the same project for another app: with six other values every rule still holds and no word of today's app is left.
//  TC-WB7d (must not) nothing of the shell is in the website's app: no file of it names Capacitor, the shell's files or the ios folder.
//  TC-WB7e it opens with no network: every address outside is refused from the first byte, and Home, a lesson and an answer from the engine are there; nothing but the three
//          letter styles is even asked for.
//  TC-WB7f its screens stand where the Home Screen app's stand: every button of six screens at the same place and size, to one point.
//  TC-WB7g no word about the Home Screen, installing, a browser or an address bar on any screen it was driven to, a first open and the sign in line included.
//  TC-WB7h the app's own pages (privacy, terms, refunds, delete account) open over the app and close again, by Done and by their own way back; the app is never left.
//  TC-WB7i a link that leads out opens in the phone's browser sheet with that address, and the app stays as it was; so does a lesson's video.
//  TC-WB7j Share and an invite link give the website's address, never the app's inside one.
//  TC-WB7k signing in: switched off the app says so and asks the phone for nothing; on, Google's answer from the phone's own sheet signs in and no web window is asked for; a closed
//          sheet says nothing and the next tap works; no connection is said; it lasts over a restart; signing out and deleting the account go the same way.
//  TC-WB7l the line ios/pictures.js puts in front of the test copy opens the screen it names, past the welcome.
//  TC-WB7m the steps page and the list of Apple's rules fit the phone, say what they must, and every "met" a script can check is so in the bundle under test.
// CT_G520_ONLY=<letters> runs some blocks (probes and pairs only; never the graded run); CT_G520_NODE_ONLY=1 the lines that need no browser.
// CONTROL-RECORD: c870f8df 2026-12-24 total=50 red=1 scope=env:CT_G520_NODE_ONLY=1 how=THE PAIRS BREAK 520-the-app-and-the-website-have-two-numbers applied to the tree (ios/build-web.js always gives number 1): TC-WB7b's line about the number Xcode gives the app went red. The browser lines (TC-WB7e to m) were not part of this control: no core was free.
// CONTROL-RECORD: 79504708 2026-12-24 total=56 red=1 scope=env:CT_G520_NODE_ONLY=1 how=the same control again on the tree with the final name and the three addresses (batch 18 B3, #557): THE PAIRS BREAK 520-the-app-and-the-website-have-two-numbers, TC-WB7b's line about the number Xcode gives the app red. The tree itself 56 of 56. The browser lines (TC-WB7e to m) were not part of it.
const fs=require('fs'),path=require('path'),cp=require('child_process'),os=require('os'),crypto=require('crypto');
const L=require('../lib');const S=require('../drive/iphone-shell'),C=require('../drive/cloud'),P=require('../drive/plain-page'),M=require('../drive/menu'),PL=require('../drive/play'),LS=require('../drive/lesson');
const ROOT=path.join(__dirname,'..','..'),read=(f)=>fs.readFileSync(path.join(ROOT,f),'utf8'),APP=process.env.CT_APP||path.join(ROOT,'app.js'),SET=JSON.parse(read('app-settings.json'));
const ONLY=(process.env.CT_G520_ONLY||'').split(',').filter(Boolean),on=(k)=>!process.env.CT_G520_NODE_ONLY&&(!ONLY.length||ONLY.includes(k));
const check=(root)=>{const r=cp.spawnSync(process.execPath,[path.join(ROOT,'ios/check.js'),'--root',root],{encoding:'utf8'});const l=r.stdout.split('\n');return {code:r.status,rows:l.filter(x=>/^(ok   |NO   )/.test(x)).map(x=>({ok:x.startsWith('ok'),t:x.slice(5)})),last:l.filter(Boolean).pop()||r.stderr.slice(0,200)};};
const md5=(b)=>crypto.createHash('md5').update(b).digest('hex');
const WORDS=/home screen|add to home|\binstall|\bbrowser|\bsafari\b|\bchrome\b|address bar|pop-?ups?\b/i;
const text=(b)=>b.page.evaluate(()=>document.body.innerText||'');
// every button, link and field of the page by its words, its place and its size (the screens under the one in front too: they are drawn the same way)
const PLACES=()=>[...document.querySelectorAll('button,a[href],input,textarea')].map(e=>{const r=e.getBoundingClientRect();return [(e.getAttribute('aria-label')||e.innerText||e.placeholder||'').replace(/\s+/g,' ').trim().slice(0,40),Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)];}).filter(r=>r[3]>2&&r[4]>2);
const TILES=['Discover','Play','Puzzles','Review'];
const base=(more)=>Object.assign({ct_pool:'3'},more||{});
const CLIENT='123456789-abcdef.apps.googleusercontent.com',KAI={provider:'google.com',sub:'g-1',email:'kai@example.test',name:'Kai Test'};
async function shell(o,launch){const b=await L.launch(Object.assign({},L.geoOpts(S.WINDOW),{store:base(o&&o.store),dev:false,name:'g520-'+(o&&o.name||'shell')},launch||{}));const s=await S.start(b,o);return {b,s};}
const openAccount=async(b)=>{await b.page.locator('button[title="Sign in"]:visible,button[title="Account"]:visible').first().click();await b.settle(700);};
const tapGoogle=async(b)=>{await b.page.locator('button:visible',{hasText:/^\s*(G\s*)?Sign in with Google\s*$/}).first().click({timeout:3000});await b.settle(700);};
const legal=async(b,name)=>{await b.page.locator('a[data-ct="menu-legal"]:visible',{hasText:new RegExp('^'+name+'$')}).first().click();await b.settle(500);};
const overPage=(b)=>b.page.evaluate(()=>{const s=document.querySelector('[data-ct="shell-page"]');if(!s)return null;const f=s.querySelector('iframe'),d=s.querySelector('[data-ct="shell-page-done"]').getBoundingClientRect(),q=s.getBoundingClientRect();let t='';try{t=f.contentDocument.body.innerText;}catch(e){}return {name:s.getAttribute('aria-label'),t:t.length,first:t.slice(0,60).replace(/\s+/g,' '),done:[Math.round(d.top),Math.round(d.width),Math.round(d.height)],box:[q.left,q.top,q.width,q.height].map(Math.round),mark:window.__mark};});

L.run(async()=>{
  if(ONLY.length||process.env.CT_G520_NODE_ONLY)L.note('520 NARROWED ('+(ONLY.join(',')||'node lines only')+'): a part of this gate ran');
  // ── THE PROJECT ──
  const c=check(ROOT);if(!ONLY.length){for(const r of c.rows)L.say(r.ok,'node TC-WB7a '+r.t);
    L.say(c.rows.length>=38&&c.code===0,'node TC-WB7a ios/check.js ran its rules and ends well ('+c.rows.length+' rules)',c.last);
    const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'g520-'));try{
      // the web part
      const B=require('../../ios/build-web.js'),out=path.join(tmp,'www'),r=B.build({out,app:APP,firebase:C.folder(path.join(tmp,'fb'))}),bundle=fs.readFileSync(APP,'utf8'),stamp=(/#\d{3,4} - \d{4}-\d\d-\d\d \d\d:\d\d ET/.exec(bundle)||[''])[0];
      const kept=B.kept(path.join(ROOT,'sw.js')).filter(f=>f!=='index.html'),not=kept.filter(f=>!fs.existsSync(path.join(out,f))||md5(fs.readFileSync(path.join(out,f)))!==md5(fs.readFileSync(f==='app.js'?APP:path.join(ROOT,f)))),more=Object.keys(r.files).filter(f=>!kept.includes(f)&&f!=='index.html'&&!/^shell\/(shell|auth|firebase\/firebase-[a-z]+)\.js$/.test(f));
      L.say(!!stamp&&r.build.startsWith(stamp)&&kept.length>=12&&!not.length&&!more.length,'node TC-WB7b the web part is the website\'s: build '+stamp+', '+kept.length+' files byte for byte the same (not the same: '+(not.join(', ')||'none')+'), nothing else inside but the shell and Google\'s files ('+(more.join(', ')||'none')+')',{not,more});
      // WB15 (batch 18, B29): the folder flags/ was left out, so the bars of the iPhone app had no flag. The codes are read here from chess.jsx's own table, not through build-web.js
      const codes=(/const FLAG_KEYS=new Set\('([a-z ]+)'/.exec(read('chess.jsx'))||['',''])[1].split(' ').filter(Boolean).concat(['gb-eng','gb-sct','gb-wls']),noFlag=codes.filter(k=>!fs.existsSync(path.join(out,'flags',k+'.png')));
      L.say(codes.length>200&&!noFlag.length,'node TC-WB7b the folder flags/ is inside, a picture for each of the '+codes.length+' flags the app can draw beside a player\'s name (missing: '+(noFlag.slice(0,6).join(', ')||'none')+')',noFlag);
      const was=read('index.html').split('\n'),now=fs.readFileSync(path.join(out,'index.html'),'utf8').split('\n'),gone=was.filter(l=>!now.includes(l)),come=now.filter(l=>!was.includes(l));
      const worker=((/\n  <script>\s*if \('serviceWorker' in navigator\)[\s\S]*?<\/script>/.exec(read('index.html'))||[''])[0]).split('\n');   // the one script that starts the service worker, whole
      L.say(come.length>=7&&come.every(l=>/\.\/shell\/|CTShell|Content-Security-Policy/.test(l))&&gone.length>=8&&gone.every(l=>/gstatic\.com|Content-Security-Policy/.test(l)||worker.includes(l)),'node TC-WB7b index.html is changed where the shell needs it and nowhere else ('+come.length+' lines came, all of them the shell\'s, the rule for programs or Google\'s files as files of the app; '+gone.length+' went, each of them that rule, an address of Google\'s or the service worker\'s own script)',{gone:gone.map(l=>l.trim().slice(0,90)),come:come.map(l=>l.trim().slice(0,90))});
      const html=now.join('\n'),outside=[...html.matchAll(/(?:src|from|import)\s*(?:=|\()?\s*["'](https?:\/\/[^"']+)/g)].map(m=>m[1]).concat(fs.readdirSync(path.join(out,'shell')).filter(f=>/\.js$/.test(f)).flatMap(f=>[...fs.readFileSync(path.join(out,'shell',f),'utf8').matchAll(/(?:from|import)\s*\(?\s*["'](https?:[^"']+)/g)].map(m=>m[1])));
      L.say(!outside.length&&/script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval';/.test(html),'node TC-WB7b no program can come from outside the app (would: '+(outside.join(', ')||'none')+')',outside);
      const v=cp.spawnSync(process.execPath,[path.join(ROOT,'ios/build-web.js'),'--no-firebase','--app',APP,'--out',path.join(tmp,'w2')],{encoding:'utf8'});L.say(v.status===0&&v.stdout.includes(stamp)&&r.number===+/#(\d+)/.exec(stamp)[1],'node TC-WB7b the number Xcode gives the app is the website\'s: '+r.number,v.stdout+v.stderr);
      // for another app
      const other={name:"Rook's Corner",shortName:"Rook's",address:'https://play.example.org/',seller:'Example Seller',email:'help@example.org',package:'org.example.rooks'},t2=path.join(tmp,'other');fs.mkdirSync(t2);
      for(const f of fs.readdirSync(ROOT))if(!/^(\.git|\.github|\.claude|gates|claude|android|store|ios|node_modules|app-settings\.json)$/.test(f))fs.symlinkSync(path.join(ROOT,f),path.join(t2,f));fs.cpSync(path.join(ROOT,'ios'),path.join(t2,'ios'),{recursive:true,filter:(f)=>!/node_modules|\/www$/.test(f)});fs.writeFileSync(path.join(t2,'app-settings.json'),JSON.stringify(other));
      const A=require('../app-settings');for(const x of A.compute(t2,other).filter(x=>/^ios\//.test(x.file)))fs.writeFileSync(path.join(t2,x.file),x.text);
      const o=check(t2),no=o.rows.filter(x=>!x.ok).map(x=>x.t);L.say(o.code===0&&o.rows.length===c.rows.length,'node TC-WB7c with six other values, a name with a \' in it, every rule holds as well (fail: '+(no.join('; ').slice(0,200)||'none')+')',o.last);
      const left=[];const walk=(d)=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const f=path.join(d,e.name);if(e.isDirectory())walk(f);else if(!/\.(tpl|png|js|md)$|LICENSE|package-lock/.test(e.name)){const t=fs.readFileSync(f,'utf8');if(t.includes(SET.name)||t.includes(new URL(SET.address).hostname)||(SET.nextAddress&&t.includes(new URL(SET.nextAddress).hostname))||t.includes('com.example.app'))left.push(path.relative(t2,f));}}};walk(path.join(t2,'ios'));
      L.say(!left.length,'node TC-WB7c and no file of the project still says today\'s name or address, or the stand-in for the package name (says it: '+(left.join(', ')||'none')+')',left);
    }finally{fs.rmSync(tmp,{recursive:true,force:true});}
    const word=/capacitor|\bios\/|shell\/(shell|auth)\.js|shell-page|CTShell/i,plain=(t)=>t.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm,'');
    const says=[['the bundle',fs.readFileSync(APP,'utf8')],...['index.html','sw.js','manifest.webmanifest','lessons.js'].map(f=>[f,plain(read(f))])].filter(([,t])=>word.test(t)).map(([f,t])=>f+': '+word.exec(t)[0]);
    L.say(!says.length,'node TC-WB7d (must not) nothing of the shell is in the website\'s app (names it: '+(says.join(', ')||'none')+')',says);
    // what the list of rules calls met, as far as a script can see it
    const b0=fs.readFileSync(APP,'utf8'),src=read('chess.jsx'),facts=[['2.3.10 no other phone maker is named',!/\bAndroid\b|Google Play|Play Store|Samsung/.test(b0)],['2.5.5 no address is a number',!/https?:\/\/\d+\.\d+\.\d+\.\d+|stun:\d+\.\d+/.test(b0)],['3.1.1 nothing is for sale',/const PRO_ON_SALE=false;/.test(src)],['4.5.6 no emoji is stored as a picture',!/data:image\/(png|gif|webp|jpeg)/.test(b0)],['5.1.1 (iv) a postcode does instead of the place',/enter your ZIP or postcode/i.test(b0)],['5.1.1 (v) the account can be deleted in the app',/Delete account/.test(b0)],
      // 4.8 is under Missing either way; what the page says of Sign in with Apple is what the bundle under test has (WB8 builds it, switched off)
      ['4.8 the page says "built" of Sign in with Apple exactly when the bundle has it',(()=>{const page=read('ios/apple-rules.html'),has=/Sign in with Apple/.test(b0);return has?/Sign in with Apple does that\. It is built and switched off until your account at Apple exists\./.test(page):/Sign in with Apple does that\. It is not built yet\./.test(page);})()]],no=facts.filter(f=>!f[1]).map(f=>f[0]);
    L.say(!no.length,'node TC-WB7m what the list of Apple\'s rules calls met is so in the bundle under test, '+facts.length+' of them read here (not so: '+(no.join('; ')||'none')+')',no);}
  if(process.env.CT_G520_NODE_ONLY)return;

  // ── THE SAME PLACES AS ON THE HOME SCREEN ──
  if(on('f')){const seen={};const SCREENS=['Home','menu',...TILES];
    const go=async(b,reopen,name)=>{await reopen();if(name==='menu')await b.tapCt('home-menu',600);else if(name!=='Home'){await b.tile(name);await b.settle(700);}return b.page.evaluate(PLACES);};
    const h=await L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{store:base(L.HOME_SCREEN_APP.store),dev:false,name:'g520-home-screen-app'})));for(const n of SCREENS)seen[n]=[await go(h,()=>h.open(),n)];await h.close();
    const {b,s}=await shell({name:'places',switches:{googleClientId:CLIENT,appleSignIn:false},cloud:C.server(),go:false});for(const n of SCREENS)seen[n].push(await go(b,()=>s.open(),n));
    const full=await b.page.evaluate(()=>[innerHeight,document.documentElement.className,navigator.standalone]);L.say(full[0]===812&&!/ct-fullh/.test(full[1])&&full[2]===true,'TC-WB7f the app has the whole 812 of his screen itself, so the page\'s repair for the Home Screen app has nothing to do, and it takes itself for the installed app',full);
    for(const n of SCREENS){const [a,z]=seen[n],far=[];for(let i=0;i<Math.max(a.length,z.length);i++){const x=a[i],y=z[i];if(!x||!y||x[0]!==y[0]||x.slice(1).some((v,k)=>Math.abs(v-y[k+1])>1))far.push((x||['nothing']).join(' ')+' / '+(y||['nothing']).join(' '));}
      L.say(a.length>=5&&!far.length,'TC-WB7f '+n+': '+a.length+' buttons, links and fields stand where they stand in the Home Screen app, to one point ('+(far.length?far.length+' do not: '+far.slice(0,2).join('; '):'all')+')',far.slice(0,6));}
    L.say(!b.errs.length,'TC-WB7f zero app errors in both',b.errs.slice(0,3));await b.close();await s.close();}

  // ── NO NETWORK, NO WORDS OF A BROWSER, THE APP'S OWN PAGES, LINKS OUT ──
  if(on('e')||on('h')||on('i')){const {b,s}=await shell({name:'offline'});const said=[],look=async(where)=>{const t=await text(b),m=WORDS.exec(t);if(t.length<40)said.push(where+': only '+t.length+' letters');if(m)said.push(where+': "'+t.slice(Math.max(0,m.index-30),m.index+40).replace(/\s+/g,' ')+'"');return t;};let n=0;const see=async(w)=>{n++;return look(w);};
    const home=await see('Home');L.say(TILES.every(t=>new RegExp('(^|\\n)'+t+'\\n').test(home)),'TC-WB7e with every address outside refused, Home opens with its four tiles');
    await b.page.evaluate(()=>{window.__mark='same page';});
    // the menu and the four pages of its foot
    await b.tapCt('home-menu',600);const menu=await see('the menu');await M.openMore(b).catch(()=>{});await b.settle(200);await see('the rest of the menu');
    if(on('h')){const rows=[];for(const [name,sign] of [['Privacy',/Privacy Policy/],['Terms',/Terms/],['Refunds',/Refund/],['Delete account',/Delet/]]){await legal(b,name);const o=await overPage(b);rows.push([name,o]);await see('the page '+name);if(o){if(name==='Terms')await b.page.frameLocator('[data-ct="shell-page"] iframe').locator('a',{hasText:/Back to app/}).first().click().catch(()=>{});else await b.page.locator('[data-ct="shell-page-done"]').click();await b.settle(300);}const shut=!(await overPage(b)),still=/Privacy/.test(await text(b));
        L.say(!!o&&o.t>200&&sign.test(o.name+' '+o.first)&&o.mark==='same page'&&o.box[2]===375&&o.box[3]===812,'TC-WB7h '+name+' opens over the app, whole and from inside ("'+(o&&o.name)+'", '+(o&&o.t)+' letters)',o);
        L.say(!!o&&o.done[0]>=51&&o.done[1]>=44&&o.done[2]>=44&&shut&&still,'TC-WB7h '+name+': '+(name==='Terms'?'its own way back to the app':'Done')+' closes it and the menu is there again; Done is '+(o&&o.done.slice(1).join(' by '))+', below the clock',{o,shut,still});}
      L.say(b.ctx.pages().length===1&&await b.page.evaluate(()=>window.__mark==='same page'),'TC-WB7h no second window was opened and the app was never left');}
    // a lesson, its links and its video
    await s.open();await LS.states['demo-more'](b);const more=await see('a lesson\'s More sheet');
    if(on('i')){await b.tapText(/Watch it explained/,{wait:400});await b.tapText(/^open on YouTube/,{wait:300});await b.tapText(/^GothamChess$/,{wait:300});await b.tapText(/^Watch in app$/,{wait:700});const box=b.page.frameLocator('iframe[src*="youtube"]').locator('button');const word=await box.innerText().catch(()=>'');await box.click().catch(()=>{});await b.settle(200);const a=(await s.asked()).map(x=>x[0]+' '+(x[1]&&x[1].url));
      L.say(a[0]==='open https://youtu.be/qUews8fEGkc'&&/^open https:\/\/www\.youtube\.com\/results\?search_query=.*GothamChess$/.test(a[1]||''),'TC-WB7i a link that leads out opens in the phone\'s browser sheet, with its own address (asked: '+a.slice(0,2).join(', ')+')',a);
      L.say(word==='Play on YouTube'&&a[2]==='open https://www.youtube.com/watch?v=qUews8fEGkc'&&a.length===3,'TC-WB7i the lesson\'s video, which YouTube shows on websites only, is one button that plays it in that sheet ("'+word+'" -> '+a[2]+')',a);
      L.say(b.ctx.pages().length===1&&/Watch it explained/.test(await text(b)),'TC-WB7i and the lesson is still there as it was');}
    // the engine, from inside the app
    await s.open();await PL.states['cpu-reply'](b);const game=await see('a game against the computer');const plies=await b.page.evaluate(()=>(document.body.innerText.match(/\b1\.\s*e4\s*\S+/)||[''])[0]);
    L.say(!!plies,'TC-WB7e a lesson and a game open too, and the engine answers a move ("'+plies.replace(/\s+/g,' ')+'")',game.slice(0,200));
    await s.open();await openAccount(b).catch(()=>{});await see('the account sheet');for(const t of ['Puzzles','Review','Discover']){await s.open();await b.tile(t);await b.settle(500);await see(t);}
    L.say(!said.length&&n>=9,'TC-WB7g no word about the Home Screen, installing, a browser or an address bar on '+n+' screens (says one: '+(said.join('; ')||'none')+')',said);
    // THE LIST MUST NOT BE EMPTY BEFORE "NOTHING ELSE IS IN IT" MEANS ANYTHING [found by B17, 24 Dec 2026: the line below filters the refused addresses and asks that none is left, so it
    // was green when the recorder had seen no request at all]. The app asks for its three letter styles in one address, from a style of its own; that request must be among the refused.
    const letters=s.outside.filter(u=>/^https:\/\/fonts\.googleapis\.com\/css2\?/.test(u)),styles=letters.length?(decodeURIComponent(letters[0]).match(/family=[^&]+/g)||[]).length:0;
    L.say(letters.length>=1&&styles===3,'TC-WB7e PRECONDITION the recorder saw the page ask outside: the three letter styles were asked for and refused, so the list is not empty ('+letters.length+' of the '+s.outside.length+' refused requests, '+styles+' styles named)',s.outside.slice(0,4));
    const odd=s.outside.filter(u=>!/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u));L.say(!odd.length,'TC-WB7e nothing outside is even asked for but the three letter styles ('+s.outside.length+' refused; others: '+([...new Set(odd)].join(', ')||'none')+')',odd.slice(0,6));
    L.say(!b.errs.length,'TC-WB7e zero app errors',b.errs.slice(0,3));await b.close();await s.close();}

  // ── A FIRST OPEN, AND THE LINE FOR THE PICTURES ──
  if(on('l')){const PIC=require('../../ios/pictures.js');const {b,s}=await shell({name:'first'},{welcome:true});const first=await text(b),w=WORDS.exec(first);L.say(/strong player/i.test(first)&&!w,'TC-WB7g a first open shows the welcome, and no such word there either ('+(w?w[0]:'none')+')',first.slice(0,160));
    const html=fs.readFileSync(path.join(s.dir,'index.html'),'utf8'),SIGN={Home:/Discover\n[\s\S]*Play\n[\s\S]*Puzzles\n/,Discover:/Openings[\s\S]*Endgames/,Play:/Start game/,Puzzles:/Puzzles/,Review:/Chess\.com/},got=[];
    for(const t of PIC.SCREENS){fs.writeFileSync(path.join(s.dir,'at-'+t+'.html'),PIC.start(html,t));await b.page.evaluate(()=>{localStorage.removeItem('ct_welcome');});await s.open('at-'+t+'.html');await b.settle(900);const x=await text(b),onHome=await b.onHome();got.push([t,!/strong player/i.test(x)&&SIGN[t].test(x)&&(t==='Home')===onHome]);}
    const no=got.filter(g=>!g[1]).map(g=>g[0]);L.say(!no.length&&got.length===5,'TC-WB7l the line for the simulator\'s pictures passes the welcome and opens '+PIC.SCREENS.join(', ')+' (does not: '+(no.join(', ')||'none')+')',got);
    L.say(!b.errs.length,'TC-WB7l zero app errors',b.errs.slice(0,3));await b.close();await s.close();}

  // ── ADDRESSES THE APP GIVES OUT, AND SIGNING IN SWITCHED OFF ──
  if(on('j')){const b=await L.launch(Object.assign({},L.geoOpts(S.WINDOW),{store:base(),dev:false,name:'g520-share'}));await b.ctx.addInitScript(()=>{try{Object.defineProperty(navigator,'share',{configurable:true,writable:true,value:(d)=>{window.__shared=d;return Promise.resolve();}});navigator.clipboard.writeText=(t)=>{window.__copied=t;return Promise.resolve();};}catch(e){}});
    const s=await S.start(b,{phone:{google:{idToken:C.token(KAI)}}});await b.tapCt('home-menu',600);await b.page.locator('[data-ct="menu-share"]:visible').first().click();await b.settle(300);const g=await b.page.evaluate(async()=>{await navigator.clipboard.writeText(window.location.origin+window.location.pathname+'?g=ABC123');return [window.__shared&&window.__shared.url,window.__copied];});
    L.say(g[0]===SET.address&&g[1]===SET.address+'?g=ABC123','TC-WB7j Share gives the website\'s address, and so does an invite link made the way the app makes it ('+g.join(', ')+')',g);
    const off=await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].filter(e=>/Sign-in unavailable here|Sign in with Google/.test(e.innerText||'')&&e.getBoundingClientRect().width>0).map(e=>[e.innerText.replace(/\s+/g,' ').trim(),e.disabled]);return [x,typeof window.CTCloud];});await b.page.locator('button:visible',{hasText:/Sign-in unavailable here/}).first().click({force:true,timeout:2000}).catch(()=>{});await b.settle(200);
    L.say(off[0].length>=1&&off[0].every(x=>/Sign-in unavailable here/.test(x[0])&&x[1])&&off[1]==='undefined'&&!(await s.asked()).length,'TC-WB7k signing in switched off, as it ships: the app says it is not available here and the phone is asked for nothing ('+off[0].map(x=>x[0]).join(', ')+')',off);
    L.say(!b.errs.length,'TC-WB7j zero app errors',b.errs.slice(0,3));await b.close();await s.close();}

  // ── SIGNING IN SWITCHED ON ──
  if(on('k')){const cloud=C.server();const {b,s}=await shell({name:'sign-in',switches:{googleClientId:CLIENT,appleSignIn:false},cloud,phone:{google:{code:'cancelled'}}});const line=async()=>((await text(b)).match(/You are offline[^\n]*|Sign-?in did not[^\n]*|[^\n]*blocked[^\n]*/)||[''])[0];
    await openAccount(b);await tapGoogle(b);const shut=await line(),a1=await s.asked();L.say(!shut&&a1.length===1&&a1[0][0]==='google'&&a1[0][1].clientId===CLIENT,'TC-WB7k the phone\'s own sheet is asked for, with the app\'s number; closed before the end nothing is said ("'+shut+'")',{a1,shut});
    await s.answer('google',{code:'offline'});await tapGoogle(b);const none=await line();L.say(/You are offline\. Signing in needs a connection/.test(none),'TC-WB7k no connection is said in the app\'s own words ("'+none.slice(0,80)+'")',none);
    await s.answer('google',{idToken:C.token(KAI),accessToken:'from-the-phone'});await tapGoogle(b);await b.settle(500);const inn=await b.page.evaluate(()=>({t:document.body.innerText.includes('Kai Test'),windows:window.__fbWindows||[],made:window.__fbMade||[],mark:localStorage.getItem('ct_signin_redirect')}));
    L.say(inn.t&&cloud.count(/^signIn/)===1&&!inn.windows.length&&inn.made.length===1&&inn.made[0]==='initializeAuth'&&inn.mark===null,'TC-WB7k Google\'s answer signs in: the name is there, no web window was asked for, Google\'s helper for web windows was never loaded, and no mark is left that the next start would trip over',inn);
    await s.open();await openAccount(b);const kept=(await text(b)).includes('Kai Test');L.say(kept,'TC-WB7k after a restart he is still signed in');
    // the account deleted: Google wants a fresh sign in first, and that is the phone's sheet again
    cloud.oldLogin=true;await b.tapCt('acct-delete',500);await b.page.locator('[data-ct="acct-delete-go"]:visible').first().click();await b.settle(1500);const a2=await s.asked(),left=Object.keys(cloud.users).length,win=await b.page.evaluate(()=>(window.__fbWindows||[]).length).catch(()=>0);
    L.say(left===0&&a2.filter(x=>x[0]==='google').length===1&&!win,'TC-WB7k deleting the account asks for a fresh sign in through the phone\'s sheet and then deletes it (accounts left: '+left+')',{a2,left,win,msg:(await text(b)).match(/[^\n]*delet[^\n]*/i)});
    L.say(!b.errs.length,'TC-WB7k zero app errors',b.errs.slice(0,3));await b.close();await s.close();}

  // ── THE TWO PAGES ──
  if(on('m'))for(const geo of ['kunal761','se']){const G=geo+' ';const b=await L.launch({geo,store:base(),name:'g520-pages-'+geo});for(const [file,nick] of [['ios/steps.html','the steps'],['ios/apple-rules.html','the list of rules']]){const p=await P.open(b,file),r=await P.read(p),t=r.text.replace(/\s+/g,' ');
      await p.screenshot({path:path.join(process.env.CT_SHOTS||path.join(__dirname,'..','shots'),'520-'+path.basename(file,'.html')+'-'+geo+'.png'),fullPage:true}).catch(()=>{});
      L.say(r.words>300&&r.title.includes(SET.name)&&r.sw<=r.vw&&!r.out.length&&!r.cut.length&&!r.small.length&&!r.marks.length,G+'TC-WB7m '+nick+' fits: no sideways scroll, nothing cut or past an edge, no word under 14 points, no mark left unfilled ('+r.words+' words, '+r.sw+' of '+r.vw+' wide; '+([...r.out,...r.cut,...r.small,...r.marks].join('; ')||'nothing')+')',r.out.concat(r.cut,r.small,r.marks));
      if(geo==='kunal761'&&/steps/.test(file)){const want=[['the cost and from when',/99 US dollars a year, from step 5 on/],['how long Apple looks',/half of all apps within 24 hours and at nine of ten within 48 hours/],['what to have ready',/Have this ready/],['the pictures of the test build',/iphone-pictures\.html/],['Google\'s number',/CLIENT_ID/],['the folding iPhone from April 2027',/April 2027/],['that signing in is off',/Signing in is switched off inside the iPhone app until steps 4, 6 and 7 are done/],['Apple\'s sign in for the website too (WB8)',/Let Apple's sign in work on the website too[\s\S]*Services IDs[\s\S]*__\/auth\/handler[\s\S]*Never put the key in a file of the project/],['the logo file that is his to download, and where it goes (WB8; run-answers-4, 23 Dec 2026, 11:16pm ET)',/Download Apple's own logo for its button[\s\S]*It goes beside the app's icons under the name siwa-logo-black\.svg\.[\s\S]*the switch stays off until it is there\./],['the test build and the signing keys are his to switch on and to set, at the store sitting (run-answers-4, 11:16pm ET)',/The test build is not switched on yet: that is yours to do, at the store sitting\.[\s\S]*ios\/iphone-test-build\.yml[\s\S]*You set the signing keys yourself, at the store sitting\./],['what is not finished',/Not finished yet/]].filter(([,q])=>!q.test(t)).map(([k])=>k),gap=(t.match(/Now: not filled in/g)||[]).length;
        L.say(!want.length&&gap===['email','package'].filter(k=>!SET[k]).length,G+'TC-WB7m the steps say the cost, the times, what to have ready, how to see the test build, what Google needs, the date of 2027 and what is not finished (missing: '+(want.join(', ')||'none')+'; '+gap+' values still empty)',{want,gap});
        // his answers of 23 Dec 2026 (run-answers-4): a company's account (296 A), the United States first (301 A), the word under the icon (321, 24 Dec)
        const firm=[['an account for a company',/Choose the company\. Your answer: a company sells the app\./],['the D-U-N-S number, in what to have ready and in the step',/The company's D-U-N-S number[\s\S]*Give the company's legal name and its D-U-N-S number\./],['the seller is the company\'s legal name',/People see that legal name as the seller\. Apple takes no trade name\./],['the United States first',/Countries: United States only at first\. Your answer\./],['the trader line waits for a country of the European Union',/Not needed until a country there is added\./],['the word under the icon',/The word under the icon is picked too: \S/]].filter(([,q])=>!q.test(t)).map(([k])=>k);
        L.say(!firm.length,G+'TC-WB7m the steps are written for a company\'s account, the United States first and the word under the icon he picked (missing: '+(firm.join(', ')||'none')+')',firm);
        const odd=r.links.filter(([h,,y])=>!/^https:\/\/(developer\.apple\.com|docs\.github\.com|firebase\.google\.com)\/|^apple-rules\.html$/.test(h)||(y<44&&!/^apple-rules/.test(h)));L.say(r.links.length>=12&&!odd.length&&/Read on 23 and 24 December 2026\./.test(t)&&/Google's pages, could not be opened from here, so their words were read through a web search\./.test(t),G+'TC-WB7m its sources are pages of Apple\'s, Google\'s and GitHub\'s, 44 tall or more, with the days they were read and which of them could not be opened here (odd: '+(odd.map(x=>x[0]+' '+x[2]).join(', ')||'none')+')',odd);}
      {const tel=t.match(/(?:\+?\d[\s().-]?){9,}/g)||[];L.say(!tel.length&&!/read in full/i.test(t),G+'TC-WB7m (must not) '+nick+': no phone number stands on the page, and nothing is called read in full (stands there: '+(tel.join(', ')||'none')+')',tel);}
      if(geo==='kunal761'&&/rules/.test(file)){const n=(cls)=>p.evaluate((c)=>[...document.querySelectorAll('h2')].filter(h=>h.textContent===c).map(h=>{let k=0,e=h.nextElementSibling;while(e&&e.classList.contains('rule')){k++;e=e.nextElementSibling;}return k;})[0]||0,cls);const k=[await n('Missing'),await n('Yours'),await n('Met')],told=(t.match(/Missing (\d+)\.[\s\S]*?Yours (\d+)\.[\s\S]*?Met (\d+)\./)||[]).slice(1).map(Number);
        const RULES=['1.2','1.5','2.1','2.3.7','2.5.2','3.1.1','4.2','4.8','5.1.1 (i)','5.1.1 (v)','5.1.2 (i)','5.1.5','5.2'],lost=RULES.filter(q=>!t.includes(q+' '));L.say(k.join()===told.join()&&k.reduce((a,b)=>a+b,0)>=28&&!lost.length,G+'TC-WB7m the list counts right ('+k.join(' missing, ')+') and has every rule that matters here (lost: '+(lost.join(', ')||'none')+')',{k,told,lost});}
      await p.close();}await b.close();}
},'520-the-iphone-app-is-ready');
