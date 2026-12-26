'use strict';
// gates/regress/516-one-place-holds-the-apps-name.js - THE APP'S NAME, ADDRESS AND SELLER STAND IN ONE FILE, AND EVERY PLACE THAT SHOWS ONE TAKES IT FROM THERE. TC-WB1a..u (r is gate 161's).
//
// WHY [batch 18 #557 B3, WB1; jobs/one-place-holds-the-apps-name-address-and-seller-2026-12-23; his question 217 (the website, then Google Play, then the App Store) and
// question 219, the name; he picked it on 24 Dec 2026, question 321; US-R329]: the name stood in ten places of chess.jsx and in six pages, the address in three files, so a new name would have
// been a search for old words. app-settings.json at the root holds the values now; gates/app-settings.js writes them at the marks; gates/build.sh runs it. The name comes from that file alone:
// written out anywhere else in what we ship, it is refused here.
//
// THE FILES, in plain Node, in a second (CT_G516_ONLY=files runs these alone, for a seat that has just written a page):
//  TC-WB1a app-settings.json holds its values, each of the right form, and a copy with any of thirteen mistakes is refused, the four ways to mix up its three addresses among them.
//  TC-WB1b DENOMINATOR the marks are there: index.html 10 or more, each page of the app its title, wordmark and foot, the manifest, the app, the functions, the share picture's page.
//  TC-WB1c every marked file says what app-settings.json says (they are committed filled in, because the site is served as plain files).
//  TC-WB1d og-card.jpg, the picture a shared link shows: 1200 by 630, drawn from site/share-picture.html as it is now, and that page says the name. A test cannot read a picture,
//          so the page it is drawn from is read instead; the picture carries the md5 of that page and of the picture on it. RE-KEYED by WB17 (batch 18, B58; the-front-page-gets-his-
//          elephant-at-the-top-2026-12-24): it is his own picture with the name and one line now, a JPEG because it is a photo, and it says NO address (the first one had an
//          address that belonged to somebody else; a message app writes the right one under the picture by itself).
//  TC-WB1e the bundle under test was built with the values of app-settings.json.
//  TC-WB1f the name and the address are typed nowhere else in what the site, the app and the functions are made of (and, once filled in, seller, email and package): the marks are
//          filled with six other values, the settings line of the bundle is taken out, and what then still says the first name, today's name or the address was typed. Names that only
//          look like it stay (TECH below, each with its reason): what his phone has stored under them, and the Firebase project, cannot be renamed. The names the app had before (GONE) are
//          looked for in the same files.
//  TC-WB1u THE THREE ADDRESSES are what they are today: "address" is the one the app answers at, "nextAddress" the one he bought on 24 Dec 2026, and "formerAddress" is empty; from the day of the
//          move on "address" is the next one and "formerAddress" today's. No other pair passes, so the two cannot swap by accident. And neither the app nor the functions hold the next one.
//  TC-WB1s EVERY DOOR THAT HANDS OUT A LINK makes it from "address", so a link a player shares today opens today: Share the app, the invite to an online game, the link of a shared move or review
//          (shareUrl), three minutes of puzzles against a friend (PZ27, added on 24 Dec 2026 when this line had gone red for it), the link of an alert. DOORS names them; a use of the address that is on no
//          list is red until its door is named there.
//  TC-WB1t NO PAGE IS A DRAFT ANY MORE (his answer 345 A of 24 Dec 2026): none of the six pages calls itself one or has a gap typed by hand (a value of app-settings.json that is still empty is
//          marked by the element that waits for it), the terms name the law of New Jersey, United States, the refunds page its 14 days, and the menu says nothing about drafts.
// WHAT A PERSON SEES TODAY:
//  TC-WB1g a value that is still empty is a marked gap on each page that waits for it: its own words, class ph, the gap's yellow, and nothing made up. A place that has
//          something true to say without its value (data-app-else: the maker, until the company exists) says that, in the page's own colour.
//  TC-WB1q (in the files) no sentence of a page names the app twice: a page that names its makers must not say that the app is made by itself.
// A TRIAL WITH SIX OTHER VALUES: a copy of the tree, the six values changed in its app-settings.json and nothing else, and gates/build.sh run there as a real build. In that trial:
//  TC-WB1h DENOMINATOR the trial was built, and its bundle and pages hold the other values;
//  TC-WB1i nothing in it says the first name or the address any more;
//  TC-WB1j Home's title on an iPad (820x1180) and on a computer (1440x900) is the other name, on one line, whole on the screen, a longer name than today's. A phone and a window as
//          low as 1280x800 have no such title;
//  TC-WB1k the menu's Share gives the other name and the other address, and the invite link of an online game starts with it;
//  TC-WB1l the Account sheet offers the other name's Pro;
//  TC-WB1m each legal page and the support page: title, wordmark, text and foot with the other name, the seller where the operator stands, the email a link that can be tapped, and
//          no gap left for them;
//  TC-WB1n what a browser and a shared link read: the page's title, its canonical address, the share title, address and picture, the word an iPhone puts under the icon
//          (the short name: the whole one does not fit there), the manifest's two names;
//  TC-WB1o the share picture's page shows the other name, whole and left of the elephant, and neither address (WB17);
//  TC-WB1p zero app errors.
// THE ENGINE BRANCH: nothing here asks an engine for anything.
// KNOW ITS LIMIT: a short name that is an ordinary word ("Chess", the first one) cannot be searched for, so then only its places are read (c, n; the store projects have checks of their own); a name that is an ordinary chess word (a "Zugzwang")
// would be found in lessons and puzzles, so such a name is not searched for either and the run says so - the first name and the address always are. The trial is built from the tree this gate
// stands in, not from CT_APP; the bundle under test is held by (e) and (f). The stores' own project files carry their values by <file>.tpl and are read by (c) and (f) when they are there.
// The look with TODAY's values against the tree before the job is not a line of this gate: it was compared once, claude/agents/shots/557-wb1-same-before-and-after.txt.
// CONTROL-RECORD: ec3d60d5 2026-12-24 total=7 red=3 scope=env:CT_G516_ONLY=files how=the break 516-the-address-is-changed-and-nobody-builds (a new address in app-settings.json and nothing else) on this tree, with the bundle built before it (05ab46e9f4c7): TC-WB1c, TC-WB1d and TC-WB1e red (four files, the picture's page and the bundle still say the old address), the other four lines green. The lines that need a browser and the two other breaks are the pairs run's.
// CONTROL-RECORD: 0460b3f5 2026-12-24 total=8 red=1 scope=env:CT_G516_ONLY=files how=the break 516-the-app-is-made-by-itself (the support page says '<name> is run by <seller>' again, and with no company the seller reads as the name): TC-WB1q red, the other seven green.
// CONTROL-RECORD: 7a98bf13 2026-12-25 total=10 red=3 scope=env:CT_G516_ONLY=files how=the break 516-the-address-is-changed-and-nobody-builds, again after WB17 took the address off the shared picture: TC-WB1c, TC-WB1e and TC-WB1r red (the picture no longer says an address, so TC-WB1d stays green), the other seven green.
// CONTROL-RECORD: f4899402 2026-12-24 total=11 red=1 scope=env:CT_G516_ONLY=files how=the break 516-a-page-is-a-draft-again (the refunds page calls itself a draft and has its gap again): TC-WB1t red; the break 516-the-invite-names-the-next-address: TC-WB1s red; 516-the-name-is-typed-by-hand-again: TC-WB1f red; each time the other ten green. And 516-the-two-addresses-are-swapped (the app would answer at the next address today): total=11 red=3, TC-WB1u red and with it TC-WB1c and TC-WB1e, the same after node gates/app-settings.js write, which refuses the pair too. The day of the move as README.md says it (two lines) leaves TC-WB1u green.
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: it answered every load with nothing, which the app takes for a deleted account since AC15, and he was signed out a few seconds in.
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),http=require('http');const L=require('../lib');const {standIn}=require('../drive/stand-in-account');const A=require('../app-settings'),HIS=require('../drive/his-picture');
const ROOT=L.ROOT,APP=path.resolve(process.env.CT_APP||path.join(ROOT,'app.js')),ONLY=process.env.CT_G516_ONLY||'';
const FIRST={name:'Chess Trainer',address:'https://learntocheckmate.github.io/chess-trainer/'};
const OTHER={name:'Zugzwang & Kiosk Club',shortName:'Kiosk',address:'https://play.example.test/',seller:'Example Seller <Test>',email:'help@example.test',package:'test.example.kiosk',formerAddress:'none',nextAddress:'https://stores.example.test/',maker:'Example Maker',support5:'',support10:'',support25:'',supportAnother:''/* AC25: the four links of Support the app, empty as here */};   // none: WB4's word for an address that changes with nothing carried over (a write refuses one that says nothing)
const PAGES=['privacy.html','terms.html','refund.html','delete-account.html'];
const TECH=[[/chesstrainer(\\?)\.(progress\.v1|unlock\.v1|\/|\[a-z0-9\.\]\+)/g,'the puzzle progress and its key, as his phone has stored them since June, and the pattern that finds those two keys (moveKey, WB4): under another name they would be lost'],
  [/chess-trainer-d3664/g,'the Firebase project, which cannot be renamed'],[/'chess-trainer-v\d+'/g,'the name of the browser cache in sw.js'],
  [/LearnToCheckmate\/chess-trainer/g,'the repository of the code'],[/"chess-trainer-functions"/g,'the npm name of the functions folder']];
const reEsc=(s)=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const nameRe=(n)=>new RegExp(n.trim().split(/[\s-]+/).map(reEsc).join('[\\s\\u00a0_-]*').replace(/&/g,'&(?:amp;)?'),'i');
const addrRe=(a)=>new RegExp(reEsc(a.replace(/^https?:\/\//,'').split('/')[0]),'i');   // the host, however the rest is written
// what a text still says of the words looked for; a page is read twice, as it stands and with its tags out ("Chess<span>Trainer</span>")
function finds(text,words,html){let t=text;for(const [re] of TECH)t=t.replace(re,'');const out=[];
  for(const [what,re] of words)for(const s of html?[t,t.replace(/<!--[\s\S]*?-->/g,' ').replace(/<[^>]*>/g,'')]:[t]){const m=re.exec(s);if(m){const ln=s.slice(0,m.index).split('\n').length;out.push((s===t?'line '+ln+' ':'')+what+': "'+s.slice(Math.max(0,m.index-26),m.index+m[0].length+18).replace(/\s+/g,' ').trim()+'"');break;}}
  return out;}
const GONE=['Chess Mahal','Chess Understood'];   // the names of 24 Dec 2026 that he took back, beside the first one
// the doors: what each is called, its file, and the words by which it takes the address; USES: the places that read the address and hand out nothing
const DOORS=[['Share the app, in the menu','chess.jsx',/ct="menu-share"[^\n]*?const url=APP_SET\.address;/g],['the invite to an online game','chess.jsx',/const link=APP_SET\.address\+'\?g='/g],
  ['the link of a shared move or review','chess.jsx',/const shareUrl=(?:(?!\n  const )[\s\S])*?return APP_SET\.address\+\(t\?'#g='\+t:''\);/g],['the link of three minutes against a friend (PZ27)','chess.jsx',/url=APP_SET\.address\+'#g='\+c\.t,no=/g],['the link of an alert','functions/index.js',/link: APP_SET\.address \+ "\?review="/g]];
const USES=[['how many puzzles fit in that link','chess.jsx',/RUN_ROOM=Math\.floor\(\(399-APP_SET\.address\.length-3-10\)\/3\)/g],['the way over to a new address','chess.jsx',/const to=APP_SET\.address,from=APP_SET\.formerAddress;/g],['its remark','chess.jsx',/and APP_SET\.address, which ends in a slash/g],['who may call the functions','functions/index.js',/const ORIGINS = \[APP_SET\.address, APP_SET\.formerAddress\]/g]];
function wordsFor(S){const w=[['the first name',nameRe(FIRST.name)],['the first address',addrRe(FIRST.address)]];const notes=[];
  const lessons=fs.readFileSync(path.join(ROOT,'lessons.js'),'utf8');
  if(S.name!==FIRST.name){if(nameRe(S.name).test(lessons))notes.push('the name "'+S.name+'" is an ordinary word of the lessons, so it is not searched for; the first name and the address are');else w.push(['the name',nameRe(S.name)]);}
  if(S.shortName!==S.name&&!nameRe(S.shortName).test(lessons))w.push(['the short name',nameRe(S.shortName)]);   // a word of its own under the icon; "Chess", the first one, stands in the lessons
  if(S.address!==FIRST.address)w.push(['the address',addrRe(S.address)]);
  if(S.nextAddress&&S.nextAddress!==S.address)w.push(['the next address',addrRe(S.nextAddress)]);
  for(const n of GONE)w.push(['a name he took back',nameRe(n)]);
  for(const k of ['seller','maker','email','package'])if(S[k])w.push(['the '+k,new RegExp(reEsc(S[k]),'i')]);return {w,notes};}
// everything the site serves, the app and the functions are made of, as text; not the project's own records and tools, not the engine, not pictures
const TEXT=/\.(html|js|jsx|json|webmanifest|rules|css|txt|xml|svg|gradle|kts|kt|java|swift|plist|yml|yaml|properties|toml|md|tpl|firebaserc|pbxproj|entitlements|storyboard)$/;
function shipped(root){const out=[];for(const f of fs.readdirSync(root))if(TEXT.test(f)&&!/\.(md|py)$/.test(f)&&!A.PLAN_PAGES.includes(f)&&!/^(app-settings\.json|app\.js|chess\.jsx|stockfish)/.test(f))out.push(f);
  for(const d of ['functions',...A.FOLDERS])for(const f of A.walk(root,d,[]))if(TEXT.test(f)&&!/(^functions\/README\.md|\.gen\.js)$/.test(f))out.push(f);return out.sort();}
function typed(root,words,S){ // S: the values the marks are filled with first; null = the files as they stand
  const filled=S?new Map(A.compute(root,S).map(r=>[r.file,r.text])):new Map();const out=[];
  for(const f of shipped(root)){let t=filled.has(f)?filled.get(f):fs.readFileSync(path.join(root,f),'utf8');if(/\.tpl$/.test(f))continue;for(const x of finds(t,words,/\.html$/.test(f)))out.push(f+' '+x);}
  return out;}
// the one settings object of a bundle: its text and its values
function settingsIn(js){const i=js.search(/shortName:/);if(i<0||js.indexOf('shortName:',i+1)>=0)return null;let a=js.lastIndexOf('{',i),d=0,q=null,b=a;for(;b<js.length;b++){const c=js[b];if(q){if(c==='\\')b++;else if(c===q)q=null;continue;}if(c==='"'||c==="'"||c==='`')q=c;else if(c==='{')d++;else if(c==='}'&&--d===0)break;}
  const text=js.slice(a,b+1);try{return {text,S:new Function('return ('+text+')')()};}catch(e){return null;}}
const same=(a,b)=>!!a&&!!b&&A.KEYS.every(k=>a[k]===b[k]);
// the sentences of a page as a visitor reads them: a line break, a block and the point between two facts end one, as a full stop does
const sentences=(h)=>h.replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1\s*>/g,' ').replace(/<br\s*\/?>|<\/?(?:p|li|ul|ol|div|h[1-6]|title|footer|nav|section|td|tr|pre|button)\b[^>]*>/g,'\n').replace(/<[^>]*>/g,'').replace(/&quot;/g,'"').replace(/&amp;/g,'&').split(/\n|\u00b7|(?<=[.!?])\s+/).map(s=>s.replace(/\s+/g,' ').trim()).filter(Boolean);
const tmp=[];process.on('exit',()=>{for(const d of tmp)try{fs.rmSync(d,{recursive:true,force:true});}catch(e){}});

// ── THE FILES ──────────────────────────────────────────────────────────────────────────────────────────────────
function theFiles(){
  let S=null,why='';try{S=A.read(path.join(ROOT,'app-settings.json'));}catch(e){why=e.message;}
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ct516s-'));tmp.push(dir);const good=Object.assign({},OTHER);
  const wrong={'a value missing':(o)=>{delete o.email;},'a seventh value':(o)=>{o.motto='x';},'an empty name':(o)=>{o.name='';},'no slash at the end of the address':(o)=>{o.address='https://play.example.test';},'an address without https':(o)=>{o.address='http://play.example.test/';},
    'a number for a value':(o)=>{o.seller=5;},'an email that is none':(o)=>{o.email='help at example';},'a package with a capital':(o)=>{o.package='test.Example';},'a line break in the name':(o)=>{o.name='Two\nlines';},
    'the next address already, and nothing about the one before':(o)=>{o.address=o.nextAddress;o.formerAddress='';},'the next address and the former one the same':(o)=>{o.formerAddress=o.nextAddress;},'moved, but not to the next address':(o)=>{o.formerAddress='https://was.example.test/';},'a next address that is none':(o)=>{o.nextAddress='stores.example.test';}};
  const taken=[];for(const k of Object.keys(wrong)){const o=Object.assign({},good);wrong[k](o);fs.writeFileSync(path.join(dir,'s.json'),JSON.stringify(o));try{A.read(path.join(dir,'s.json'));taken.push(k);}catch(e){}}
  fs.writeFileSync(path.join(dir,'s.json'),JSON.stringify(good));let ok=true;try{A.read(path.join(dir,'s.json'));}catch(e){ok=false;}
  L.say(!!S&&!taken.length&&ok,'TC-WB1a app-settings.json holds its values, each of the right form'+(why?' - '+why:'')+'; a copy with a mistake is refused ('+(Object.keys(wrong).length-taken.length)+' of '+Object.keys(wrong).length+' mistakes) and a good one is not',{taken,ok});
  if(!S)return null;
  let rows=[],err='';try{rows=A.compute(ROOT,S);}catch(e){err=e.message;}
  const n=(f)=>(rows.find(r=>r.file===f)||{marks:0}).marks;const want=[['index.html',10],['manifest.webmanifest',2],['chess.jsx',1],['functions/index.js',1],['site/share-picture.html',2/* WB17: the title and the name; its address is gone */],...PAGES.map(p=>[p,4])];const few=want.filter(([f,k])=>n(f)<k);
  L.say(!err&&!few.length,'TC-WB1b DENOMINATOR the marks are there: '+want.map(([f])=>f+' '+n(f)).join(', ')+' ('+rows.length+' files, '+rows.reduce((s,r)=>s+r.marks,0)+' places)'+(err?' - '+err:''),{few,err});
  const old=rows.filter(r=>!r.ok).map(r=>r.file);
  L.say(rows.length>0&&!old.length,'TC-WB1c every marked file says what app-settings.json says'+(old.length?'; out of date: '+old.join(', ')+' (run node gates/app-settings.js write, commit what it writes)':' ('+rows.length+' files)'),old);
  let pic='it cannot be read',wh='?';try{const b=fs.readFileSync(path.join(ROOT,A.PICTURE.file));const z=A.jpegSize(b);wh=z?z.w+' by '+z.h:'no JPEG';pic=A.pictureOld(ROOT);}catch(e){}
  const pg=(()=>{try{return fs.readFileSync(path.join(ROOT,A.PICTURE.page),'utf8').replace(/<!--[\s\S]*?-->|<(style|script|title)\b[\s\S]*?<\/\1>/g,'').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ');}catch(e){return '';}})();
  L.say(pic===null&&wh==='1200 by 630'&&pg.includes(S.name)&&!pg.includes(A.values(S).domain),'TC-WB1d '+A.PICTURE.file+' is '+wh+' and was drawn from the page as it is now, which says "'+S.name+'" and no address'+(pic?' - '+pic:''),{pic,wh,name:pg.includes(S.name),address:pg.includes(A.values(S).domain)});
  const js=fs.readFileSync(APP,'utf8'),own=settingsIn(js);
  L.say(!!own&&same(own.S,S),'TC-WB1e the bundle under test was built with the values of app-settings.json'+(own?same(own.S,S)?'':': it says "'+own.S.name+'", '+own.S.address+' - build again':': it has no settings line of its own'),own&&own.S);
  const {w,notes}=wordsFor(S);notes.forEach(x=>L.note(x));
  const f=err?['not read: '+err]:typed(ROOT,w,OTHER);L.say(!f.length,'TC-WB1f the name and the address are typed in none of the '+shipped(ROOT).length+' files of the site and the functions'+(f.length?': '+f.slice(0,4).join(' | '):''),f.slice(0,20));
  {const twice=[];let n=0;for(const r of rows.filter(r=>/\.html$/.test(r.file)))for(const s of sentences(r.text)){n++;if(s.split(S.name).length>2)twice.push(r.file+': "'+s.slice(0,120)+'"');}
   L.say(n>300&&!twice.length,'TC-WB1q none of the '+n+' sentences of the pages names the app twice ("'+S.name+' is made by '+S.name+'")'+(twice.length?': '+twice.slice(0,3).join(' | '):''),twice);}
  {const before=S.formerAddress===''&&S.address===FIRST.address&&!!S.nextAddress&&S.nextAddress!==S.address,after=S.address===S.nextAddress&&S.formerAddress===FIRST.address;
   const lines=['chess.jsx','functions/index.js'].map(f=>[f,(/^const APP_SET=(\{.*\});/m.exec(fs.readFileSync(path.join(ROOT,f),'utf8'))||[])[1]||'']),holds=lines.filter(([,t])=>!t||A.NOT_IN_APP.some(k=>t.includes('"'+k+'"'))||(before&&t.split(S.email||'\n').join('').includes(A.values(S).nextDomain))).map(x=>x[0]);
   L.say((before||after)&&!holds.length,'TC-WB1u the three addresses are not mixed up: '+(after?'the app has moved to '+S.address+' from '+S.formerAddress:'the app answers at '+S.address+' today, and goes to '+(S.nextAddress||'NOWHERE')+' later')+(before||after?'':' - THAT IS NEITHER TODAY NOR THE DAY AFTER THE MOVE')+'; the app and the functions do not hold the next one'+(holds.length?' - BUT '+holds.join(', ')+' does':''),{address:S.address,former:S.formerAddress,next:S.nextAddress,holds});}
  {const src={},off=[];for(const f of ['chess.jsx','functions/index.js'])src[f]=fs.readFileSync(path.join(ROOT,f),'utf8');
   for(const [k,f,re] of [...DOORS,...USES]){const n=(src[f].match(re)||[]).length;if(n!==1)off.push(k+' stands '+n+' times in '+f);src[f]=src[f].replace(re,'');}
   for(const f in src)for(const m of src[f].matchAll(/APP_SET\.address\b/g))off.push(f+' line '+(src[f].slice(0,m.index).split('\n').length)+' uses the address and is on no list: "'+src[f].slice(Math.max(0,m.index-50),m.index+40).replace(/\s+/g,' ')+'"');
   L.say(!off.length,'TC-WB1s each of the '+DOORS.length+' doors that hand out a link makes it from the address the app answers at today ('+DOORS.map(d=>d[0]).join('; ')+')'+(off.length?' - BUT: '+off.join(' | '):''),off);}
  {const six=[...PAGES,'support.html','licenses.html'],bad=[];let read=0;
   for(const f of six){let h='';try{h=fs.readFileSync(path.join(ROOT,f),'utf8');}catch(e){}const body=h.replace(/<!--[\s\S]*?-->|<(style|script)\b[\s\S]*?<\/\1\s*>/g,' ').replace(/<(\w+)\b[^>]*\bdata-app="[^"]*"[^>]*>[\s\S]*?<\/\1>/g,'\u00b7'),t=body.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ');
     if(t.length>600)read++;const d=/.{0,40}\bdrafts?\b.{0,20}/i.exec(t),gap=/\[(?:to be|in brackets)[^\]]*\]?/i.exec(t);if(d)bad.push(f+' calls itself a draft: "'+d[0].trim()+'"');if(gap||/<\w+\b[^>]*\bclass="[^"]*\bph\b/.test(body))bad.push(f+' has a gap typed by hand'+(gap?': '+gap[0]:''));
     const fact={'terms.html':/governed by the laws of New Jersey, United States, without regard/,'refund.html':/contact us within 14 days of that charge, we will review/}[f];if(fact&&!fact.test(t))bad.push(f+' does not say his answer');}
   if(/legal pages[^"'`<]{0,30}draft/i.test(js))bad.push('the menu calls the pages drafts');
   L.say(read===six.length&&!bad.length,'TC-WB1t none of the '+read+' pages is a draft any more or has a gap typed by hand, the terms name the law of New Jersey, United States, the refunds page its 14 days, and the menu says nothing about drafts'+(bad.length?' - BUT: '+bad.join(' | '):''),{read,bad});}
  const g=own?finds(js.replace(own.text,''),w,false):finds(js,w,false);L.say(!g.length,'TC-WB1f nor in the bundle, once its settings line is out'+(g.length?': '+g.join(' | '):''),g);
  L.note(A.sayEmpty(S));return S;
}

// ── THE TRIAL ──────────────────────────────────────────────────────────────────────────────────────────────────
function trialTree(){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ct516-'));tmp.push(dir);const put=(f)=>{const s=path.join(ROOT,f);if(!fs.existsSync(s))return;fs.mkdirSync(path.dirname(path.join(dir,f)),{recursive:true});fs.cpSync(s,path.join(dir,f),{recursive:true,dereference:true});};
  for(const f of [...shipped(ROOT).filter(f=>!/^(functions|site|store|android|ios)\//.test(f)),'chess.jsx',A.PICTURE.file,'icon-192.png','icon-512.png','apple-touch-icon.png','functions',...A.FOLDERS])put(f);
  for(const f of ['build.sh','app-settings.js','buildnum.sh','entry.jsx'])put('gates/'+f);fs.symlinkSync(fs.realpathSync(path.join(ROOT,'gates','node_modules')),path.join(dir,'gates','node_modules'));
  fs.writeFileSync(path.join(dir,'app-settings.json'),JSON.stringify(OTHER,null,2)+'\n');   // the one thing changed
  const no=(/#\d{3,4}(?= - 20\d\d-)/.exec(fs.readFileSync(APP,'utf8'))||['#999'])[0];
  // the trial's own list of build numbers, one row: ours is a record that every build writes to, and a test that read it could change its answer with it (gates.sh, obs_records) [batch 18, B35]
  fs.writeFileSync(path.join(dir,'gates')+'/build-numbers.tsv' /* the trial tree's own, written and never the repository's read: gates/fastgate.sh takes a path.join of that name for a read of the register */,'# the trial tree of gate 516\n'+no.slice(1)+'\tminted\t-\t-\t-\t2026-12-24T00:00Z\tgate-516-trial\tminted\tthe trial\n');
  const env=Object.assign({},process.env,{CT_RENUM:'1',CT_RUNID:'gate-516-trial',CT_SKIP_SWEEP:'1'});for(const k of ['CT_OUT','CT_APP','CT_SETTINGS','CT_STAMP_TIME'])delete env[k];
  const r=cp.spawnSync('bash',[path.join(dir,'gates','build.sh'),no],{cwd:dir,env,encoding:'utf8',timeout:110000});return {dir,out:(r.stdout||'')+(r.stderr||''),ok:r.status===0&&/BUILD OK/.test(r.stdout||'')&&fs.existsSync(path.join(dir,'app.js'))};
}
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.wasm':'application/wasm'};
// the trial's own files first, the tree's for what it did not copy (the engine); no service worker, so every page comes from the trial
const serve=(dir)=>new Promise(ok=>{const s=http.createServer((q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/,'')||'index.html';const f=p==='sw.js'||p.includes('..')?null:[path.join(dir,p),path.join(ROOT,p)].find(x=>fs.existsSync(x)&&fs.statSync(x).isFile());
  if(!f){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':TYPES[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});s.listen(0,'127.0.0.1',()=>ok({url:'http://127.0.0.1:'+s.address().port+'/',close:()=>s.close()}));});
const CLOUD=()=>{window.__shared=null;window.__copied=null;try{Object.defineProperty(navigator,'share',{configurable:true,value:(d)=>{window.__shared=d;return Promise.resolve();}});Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:(t)=>{window.__copied=String(t);return Promise.resolve();}}});}catch(e){}
  if(!/[?&]g=/.test(location.search))return;const me={uid:'u-me',name:'Example Player'};const doc={id:'g1',code:'ABCDE',status:'waiting',moves:[],chat:[],tc:null,w:{uid:me.uid,name:me.name},b:null};
  const base={ready:true,user:me,onAuth(cb){setTimeout(()=>cb(me),40);return ()=>{};},gameJoin:async()=>({id:'g1',color:'w'}),gameWatch(id,cb){setTimeout(()=>cb(JSON.parse(JSON.stringify(doc))),40);return ()=>{};}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
// the trial's server answers 404 for sw.js on purpose (every page must come from the trial), and the browser writes this one line for it when the app registers its worker; nothing else is left out
const errsOf=(c)=>c.errs.filter(e=>!/^A bad HTTP response code \(404\) was received when fetching the script\.$/.test(String(e)));
const up=(b)=>b.page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length&&!document.getElementById('boot');},null,{timeout:30000});
const SEE=(want)=>{const e=[...document.querySelectorAll('div,span')].filter(x=>x.children.length===0&&(x.textContent||'').trim()===want&&x.getBoundingClientRect().width>0)[0];if(!e)return null;const g=document.createRange();g.selectNodeContents(e);const q=g.getClientRects();let l=1e9,r=-1e9;for(const k of q){l=Math.min(l,k.left);r=Math.max(r,k.right);}
  return {l:Math.round(l),r:Math.round(r),lines:q.length,fs:parseFloat(getComputedStyle(e).fontSize),vw:innerWidth};};
const LEGAL=()=>{const t=(s)=>{const e=document.querySelector(s);return e?e.textContent.replace(/\s+/g,' ').trim():'';};return {title:document.title,logo:(()=>{const e=document.querySelector('.logo');return e?[e.firstChild&&e.firstChild.nodeType===3?e.firstChild.textContent:'',e.querySelector('span')?e.querySelector('span').textContent:'']:[];})(),foot:t('footer'),body:document.body.innerText,
  gaps:[...document.querySelectorAll('[data-app]')].filter(e=>/^(seller|email|mailto)$|\{(seller|email|mailto)\}/.test(e.getAttribute('data-app'))).map(e=>{const c=getComputedStyle(e),q=e.getBoundingClientRect(),a=e.querySelector('a[href]');return {key:e.getAttribute('data-app'),txt:e.textContent,gap:e.getAttribute('data-gap'),els:e.getAttribute('data-app-else'),ph:e.classList.contains('ph'),color:c.color,seen:q.width>1&&q.height>1&&c.visibility!=='hidden',href:a?a.getAttribute('href'):null};})};};

L.run(async()=>{
  const S=theFiles();if(!S||ONLY==='files')return;
  // ── what a person sees today: the gaps ──
  const b=await L.launch({geo:'kunal761',name:'g516-today',dev:false});
  {const bad=[],says=[];let n=0;const pages=A.files(ROOT).map(f=>f.file).filter(f=>/\.html$/.test(f)&&f!=='index.html'&&f!==A.PICTURE.page);
   for(const p of pages){await b.page.goto(b.url+p,{waitUntil:'domcontentloaded'});const m=await b.page.evaluate(LEGAL);
     for(const g of m.gaps){const need=/mailto|email/.test(g.key)?'email':'seller';if(S[need]){if(g.ph)bad.push(p+' '+g.key+' is filled in and still marked a gap');continue;}
       if(g.els){const w=g.els.replace(/\{(\w+)\}/g,(m,k)=>S[k]||m);says.push(w);if(g.ph||!g.seen||g.txt!==w||g.color==='rgb(255, 210, 122)')bad.push(p+' '+g.key+': "'+g.txt+'", not "'+w+'" '+g.color+(g.ph?' marked a gap':''));continue;}n++;
       if(!(g.ph&&g.seen&&g.txt===(g.gap||A.GAP)&&/^\[.*\]$/.test(g.txt)&&!g.href&&g.color==='rgb(255, 210, 122)'))bad.push(p+' '+g.key+': "'+g.txt+'" '+g.color+(g.ph?'':' no class ph'));}}
   const empty=['seller','email'].filter(k=>!S[k]);
   L.say(!bad.length&&(n+says.length>=empty.length*3||!empty.length),'TC-WB1g each value still empty is a marked gap on the pages that wait for it ('+n+' places on '+pages.length+' pages; empty: '+(empty.join(', ')||'none')+'), or says what is true without it ('+says.length+' places: '+([...new Set(says)].map(x=>'"'+x+'"').join(', ')||'none')+')'+(bad.length?': '+bad.slice(0,3).join(' | '):''),bad);}
  await b.close();
  // ── the trial ──
  const T=trialTree();const js=T.ok?fs.readFileSync(path.join(T.dir,'app.js'),'utf8'):'',own=settingsIn(js);const rows=T.ok?A.compute(T.dir,OTHER):[];const old=rows.filter(r=>!r.ok).map(r=>r.file);
  const ahead=[OTHER.nextAddress,OTHER.maker].filter(x=>js.includes(x.replace(/^https:\/\/|\/$/g,''))),twa=T.ok?fs.readFileSync(path.join(T.dir,'android/twa-manifest.json'),'utf8'):'';   // the next address is the stores', never the app's
  L.say(T.ok&&!!own&&same(own.S,OTHER)&&rows.length>8&&!old.length&&!ahead.length&&twa.includes(OTHER.nextAddress)&&!twa.includes(OTHER.address),'TC-WB1h DENOMINATOR the values were changed in one file and the tree was built: the bundle and '+rows.length+' files hold the other values, the next address stands in the Android project and not in the app'+(ahead.length?' - BUT IT DOES: '+ahead.join(', '):'')+(old.length?'; not: '+old.join(', '):''),T.ok?old:T.out.split('\n').slice(-6));
  if(!T.ok)return;
  {const w=wordsFor(S).w;const f=[...typed(T.dir,w,null),...finds(js.replace(own?own.text:'',''),w,false).map(x=>'app.js '+x)];
   L.say(!f.length,'TC-WB1i nothing in the trial says the first name or the first address any more'+(f.length?': '+f.slice(0,4).join(' | '):''),f.slice(0,20));}
  const srv=await serve(T.dir);const app=path.join(T.dir,'app.js');const NAME=OTHER.name.toUpperCase();
  try{
    for(const geo of ['w820h1180','w1440h900']){const c=await L.launch({geo,name:'g516-'+geo,dev:false,app});await c.page.goto(srv.url,{waitUntil:'domcontentloaded'});await up(c);await c.settle(1200);const m=await c.page.evaluate(SEE,NAME);await c.shot('557-wb1-trial-home-'+geo);
      L.say(!!m&&m.lines===1&&m.l>=8&&m.r<=m.vw-8&&m.fs>=20,'TC-WB1j '+geo+' Home\'s title is "'+NAME+'", on one line and whole on the screen'+(m?' (from '+m.l+' to '+m.r+' of '+m.vw+', '+m.fs+' tall)':''),m);
      L.say(errsOf(c).length===0,'TC-WB1p '+geo+' no app errors',errsOf(c).slice(0,3));await c.close();}
    const c=await L.launch({geo:'kunal761',name:'g516-trial',dev:false,app});await standIn(c.ctx,CLOUD);await c.page.goto(srv.url,{waitUntil:'domcontentloaded'});await up(c);await c.settle(900);
    const head=await c.page.evaluate(async()=>{const g=(s,a)=>{const e=document.querySelector(s);return e?e.getAttribute(a):null;};let m={};try{m=await(await fetch(g('link[rel=manifest]','href'))).json();}catch(e){}
      return {title:document.title,canonical:g('link[rel=canonical]','href'),site:g('meta[property="og:site_name"]','content'),og:g('meta[property="og:title"]','content'),url:g('meta[property="og:url"]','content'),img:g('meta[property="og:image"]','content'),tw:g('meta[name="twitter:title"]','content'),twi:g('meta[name="twitter:image"]','content'),apple:g('meta[name="apple-mobile-web-app-title"]','content'),name:m.name,short:m.short_name};});
    const O=OTHER,exp={title:O.name,canonical:O.address,site:O.name,og:O.name+': learn, solve, review, play',url:O.address,img:O.address+A.PICTURE.file,tw:O.name+': learn, solve, review, play',twi:O.address+A.PICTURE.file,apple:O.shortName,name:O.name,short:O.shortName};
    const off=Object.keys(exp).filter(k=>head[k]!==exp[k]);L.say(!off.length,'TC-WB1n the page\'s title, its address, what a shared link shows, the Home Screen name and the manifest\'s two names are the other ones ('+(Object.keys(exp).length-off.length)+' of '+Object.keys(exp).length+')'+(off.length?': not '+off.map(k=>k+' "'+head[k]+'"').join(', '):''),head);
    let sh=null,label=null;try{await c.tapCt('home-menu',700);label=await c.page.evaluate(()=>{const e=document.querySelector('[data-ct="menu-share"]');return e?e.getAttribute('aria-label'):null;});await c.page.evaluate(()=>{const e=document.querySelector('[data-ct="menu-share"]');if(e)e.scrollIntoView({block:'center'});});await c.tapCt('menu-share',400);sh=await c.page.evaluate(()=>window.__shared);}catch(e){L.note('share: '+String(e).slice(0,140));}
    L.say(!!sh&&sh.title===O.name&&sh.url===O.address&&label==='Share the app' /* RE-KEYED batch 18 B8: the row says Share the app, so no name stands in it; what is shared carries the name */,'TC-WB1k the menu\'s Share gives the other name and address ("'+label+'"; '+(sh?'"'+sh.title+'", '+sh.url:'nothing shared')+')',sh);
    await c.page.goto(srv.url,{waitUntil:'domcontentloaded'});await up(c);await c.settle(900);let pro=null;try{await c.page.locator('button[title="Sign in"]').first().click();await c.settle(700);
      pro=await c.page.evaluate((n)=>{const e=[...document.querySelectorAll('span,div')].filter(x=>x.children.length===0&&(x.textContent||'').trim()===n&&x.getBoundingClientRect().width>0)[0];if(!e)return null;const q=e.getBoundingClientRect();return {l:q.left,r:q.right,vw:innerWidth};},O.name+' Pro');}catch(e){L.note('account: '+String(e).slice(0,140));}
    L.say(!!pro&&pro.l>=0&&pro.r<=pro.vw,'TC-WB1l the Account sheet offers "'+O.name+' Pro", inside the screen',pro);
    for(const p of [...PAGES,'support.html']){await c.page.goto(srv.url+p,{waitUntil:'domcontentloaded'});const m=await c.page.evaluate(LEGAL);const word=O.name.split(' ');const waits=m.gaps.filter(g=>g.ph),mails=m.gaps.filter(g=>/mailto/.test(g.key)),sell=m.gaps.filter(g=>/seller/.test(g.key));
      const fine={title:m.title.endsWith(' · '+O.name),logo:m.logo[0]===word[0]&&m.logo[1]===word.slice(1).join(''),foot:m.foot.includes(O.name),text:p==='support.html'||m.body.replace(m.foot,'').includes(O.name),gap:!waits.length,mail:mails.length>0&&mails.every(g=>g.href==='mailto:'+O.email&&g.txt===O.email),seller:(sell.length>0||!/^(privacy|terms|support)/.test(p))&&sell.every(g=>g.txt===O.seller),old:!nameRe(FIRST.name).test(m.body+m.title)};const no=Object.keys(fine).filter(k=>!fine[k]);
      L.say(!no.length,'TC-WB1m '+p+' carries the other name in its title, wordmark, text and foot, the email as a link'+(sell.length?', the seller as the operator':'')+(no.length?'; wrong: '+no.join(', '):''),{no,title:m.title,logo:m.logo,foot:m.foot,gaps:m.gaps});}
    // WB17 (batch 18, B58) put his own picture there in place of the app in its phone: the name stands at the left and must end left of the elephant, over the headline, and no address
    // stands on it. (Until then: left of the phone, and the address under it, WB10.)
    {await c.page.setViewportSize({width:1200,height:630});await c.page.goto(srv.url+A.PICTURE.page,{waitUntil:'load'});const el=await c.page.evaluate(HIS.AT,['.art',HIS.ELEPHANT]),m=await c.page.evaluate(()=>{const n=document.querySelector('.name'),h=document.querySelector('h1');const g=(e)=>{const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect();};
       return {name:n.innerText.replace(/\s+/g,' ').trim(),all:document.getElementById('card').innerText.replace(/\s+/g,' '),nl:g(n).left,nr:g(n).right,nt:g(n).top,nb:g(n).bottom,ht:h?g(h).top:-1};});m.edge=el&&el.whole?Math.round(el.at.l)-18:-1;
     const said=[O,S].map(x=>A.values(x).domain).filter(x=>m.all.includes(x));L.say(m.name===O.name&&!said.length&&m.edge>0&&m.nl>=0&&m.nt>=0&&m.nr<=m.edge&&m.nb<=m.ht,'TC-WB1o the share picture\'s page shows "'+m.name+'" whole, left of the elephant (the name ends at '+Math.round(m.nr)+', the elephant starts at '+(m.edge+18)+'), and no address'+(said.length?' - BUT '+said.join(', '):''),m);}
    await c.page.setViewportSize({width:375,height:761});await c.page.goto(srv.url+'index.html?g=ABCDE',{waitUntil:'domcontentloaded'});await up(c);let inv=null;try{await c.page.locator('button',{hasText:/Copy invite link/}).first().waitFor({state:'visible',timeout:15000});await c.tapText(/Copy invite link/,{wait:300});inv=await c.page.evaluate(()=>window.__copied);}catch(e){L.note('invite: '+String(e).slice(0,140));}
    L.say(inv===O.address+'?g=ABCDE','TC-WB1k the invite link of an online game starts with the other address ('+inv+')',{inv});
    L.say(errsOf(c).length===0,'TC-WB1p kunal761 no app errors',errsOf(c).slice(0,3));await c.close();
  }finally{srv.close();}
});
