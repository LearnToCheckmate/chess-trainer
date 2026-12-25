'use strict';
// gates/regress/572-the-store-apps-read-the-age-the-store-sends.js - WHERE A STATE ASKS FOR IT, THE STORE APPS READ THE AGE GROUP THE STORE SENDS, USE IT FOR TWO THINGS, AND KEEP IT NOWHERE. TC-WB13a..l, US-R387.
//
// WHY [batch 18 #557 B5, WB13; jobs/the-store-apps-read-the-age-the-store-sends-2026-12-23; question 301, his answer of Wed 23 Dec 2026: the United States first]: some US states make the app stores tell an
// app the age group of its user, and make the app read it (claude/agents/wb13/NOTES.md names each rule with its source and its date). Under 13, a parent's yes that is missing and an age that has to be known
// and is not close the account and all that needs one; under 18 closes Ask why; nothing else changes, and where no such rule holds nothing is asked.
//
// SEVEN PARTS, CT_G572_ONLY=words,android,iphone,quiet,paper,doors,signed picks some (default all). No store is ever asked: both are stand-ins.
//  words (plain Node): the app's own AGE block, cut out of chess.jsx and run in a page made here.
//    TC-WB13a  each answer of a store is the one word it should be: 0 to 12, 13 to 15, 16 to 17, 18 and over, a parent who has not answered, a parent who said no, not shared, not known, an age group that
//              runs across 13, nothing at all. And only the browser's channel in this page's own name is heard: another page's message, one without a channel and one that is no answer change nothing.
//    TC-WB13l  EACH APP SAYS ITS OWN STORE'S NAME AND NO OTHER [batch 18, B5, after gate 520's TC-WB7d and TC-WB7m]: what to do is said in the store by the name its app sent with the word (the Android app: Google
//              Play), and where none was sent, as from the iPhone app, on the iPhone or in its Settings; the web app's own words name no store, since the iPhone app has the same file (Apple's rule 2.3.10).
//  android (plain Node, and Java where it is): android/.../Age.java and LauncherActivity.java themselves, compiled with stand-ins for Google Play and the browser (gates/drive/play-store.js).
//    TC-WB13b  WHERE NO RULE HOLDS GOOGLE PLAY IS ASKED ONE QUESTION AND NOTHING IS SAID; where one does, each of its answers reaches the page, once for every page load, only once the page has loaded,
//              only to the app's own address, and comes out as the right word of TC-WB13a. With no network, or an answer that fails half way, nothing is said. Switched off, Google Play is not asked at all and
//              the app opens as it did before.
//  iphone (plain Node): ios/shell/shell.js itself with a stand-in for the phone; ShellPlugin.swift is read, for there is no Swift here.
//    TC-WB13c  switched off the phone is not asked; on, what it answers reaches the page by the same message as from any store's app, once the page has loaded, and is the right word. The Swift asks Apple whether the rule holds before it asks for the age, with the three ages
//              13, 16 and 18, and an iPhone that is too old, no network and an unknown answer say nothing.
//  quiet (plain Node, and the browser part 'signed'):
//    TC-WB13d  THE AGE GROUP IS IN NO STORAGE, NO REQUEST AND NO LOG: none of the four pieces of code that hold it stores, sends or prints anything, and the word is read in chess.jsx at the places that close the
//              account, that close Ask why and that say so, at the one that keeps Support the app out of a store's app (AC25, B61: any word at all, not which one), and at no other.
//  paper (plain Node):
//    TC-WB13e  both parts are switched off until the apps are made for the stores; what the Android app needs for the browser's channel is there; the notes name each rule with its source and its date, the
//              privacy page says what is done with the age group, and the forms of both stores name the answer that changes on the day.
//  doors (a browser: his phone kunal761, se, and sideways w812h375; the page's REAL bridge on gates/drive/cloud.js's stand-in for Google, nobody signed in):
//    TC-WB13f  each of the five words that close the account says so in every place that offers to sign in: the menu, the Account sheet, the small window (Friends, Tournaments) and Play online. No button to
//              sign in is left, each text stands whole, 12 or larger, on the screen, and the menu is no taller than it was.
//    TC-WB13g  what goes on without an account goes on: a puzzle, a lesson and a game against the computer open.
//    TC-WB13h  with 'teen' and 'adult' and with no word at all the places that offer to sign in are the ones of today.
//  signed (a browser, kunal761, a player who is signed in; Ask why switched on for the test):
//    TC-WB13i  the word comes while he is signed in: he is signed out at once, his progress stays on the phone, he is told where the reason stands, and no word of it is in localStorage, sessionStorage, the
//              stand-in database, any request the page made or its console. After the page is loaded again nothing is left of it.
//    TC-WB13j  UNDER 18 ASK WHY IS GONE, account and all else as before: no switch under More settings, and the window before the first question closes if it was open. 18 and over: both are there.
//    TC-WB13k  zero app errors, every launch.
// KNOW ITS LIMIT: Google's and Apple's own tools are not in this container. That the Android app builds is android-test-build.yml's to say, that the iPhone app does is iphone-test-build.yml's; what the real
// stores answer is tried with their own test tools before the switches go on (claude/agents/wb13/NOTES.md, "Before the switches go on").
// CONTROL-RECORD: 47fe228e 2026-12-24 total=63 red=1 scope=blocks:words,android,iphone,quiet,paper how=the break 572-google-play-is-asked-where-no-rule-holds on 47fe228e's tree (Age.java no longer looks which rules hold): TC-WB13b's line on a user no rule holds for, who is asked three questions and whose age group is told
// CONTROL-RECORD: 47fe228e 2026-12-24 total=63 red=2 scope=blocks:words,android,iphone,quiet,paper how=the break 572-the-age-group-is-kept-on-the-phone on 47fe228e's tree (the app's reader writes the word into localStorage): both lines of TC-WB13d that watch the reader, run and read
// CONTROL-RECORD: 47fe228e 2026-12-24 total=63 red=12 scope=blocks:words,android,iphone,quiet,paper how=the break 572-the-answer-goes-to-whatever-page-is-open on 47fe228e's tree (the channel is opened to any website). The other five breaks of the node parts were seen red too, one line each; the two of the browser parts have not run
// NO CONTROL HAS RUN YET for the parts doors and signed (batch 18 builds first and runs the browser gates afterwards), nor for TC-WB13l and the iphone part's new way in (24 Dec 2026: the node parts read 68 pass, 0 fail with them, and gate 520's node part 54 pass, 0 fail, its TC-WB7d and TC-WB7m green again).
const fs=require('fs'),path=require('path'),vm=require('vm');const L=require('../lib');
const ROOT=path.join(__dirname,'..','..'),APP=process.env.CT_SRC||path.join(ROOT,'chess.jsx'),IOS=process.env.CT_IOS_SRC||path.join(ROOT,'ios');
const ONLY=(process.env.CT_G572_ONLY||'words,android,iphone,quiet,paper,doors,signed').split(',');
const read=f=>fs.readFileSync(path.isAbsolute(f)?f:path.join(ROOT,f),'utf8');const J=v=>JSON.stringify(v);
const src=read(APP);
// ── the app's own reader of the answer ──
function block(){const i=src.indexOf('\nconst AGE='),k=src.indexOf('\nconst AGE_SHUT='),j=src.indexOf('})();',i);if(i<0||k<0||j<0)return null;return src.slice(k,src.indexOf('\n',k+1))+src.slice(i,j+5);}
// what each word says to do, cut out of chess.jsx too: how(word, the store's name or '')
function sayings(){const i=src.indexOf('\nconst AGE_SAYS='),j=src.indexOf('\nfunction AgeSays(',i);if(i<0||j<0)return null;const box={};vm.createContext(box);vm.runInContext(src.slice(i,j)+'\n;this.T=AGE_SAYS;this.how=ageHow;',box);return {how:(w,at)=>box.how(box.T[w],at),text:src.slice(i,j)};}
// a page of the app's, with nothing in it but that block. tell(answer, how) is what the browser does: the page gets a message that carries the end of a channel, and then the answer over the channel
function page(){const hear=[],kept=[];const no=n=>new Proxy({},{get:(o,k)=>typeof k==='symbol'?undefined:(...a)=>{kept.push(n+'.'+k);}});
  const window={location:{origin:'https://app.example'},addEventListener:(t,f)=>{if(t==='message')hear.push(f);}};const box={window,localStorage:no('localStorage'),sessionStorage:no('sessionStorage'),console:no('console'),fetch:()=>kept.push('fetch'),JSON,setTimeout};
  vm.createContext(box);vm.runInContext(block()+'\n;this.AGE=AGE;this.SHUT=AGE_SHUT;',box);
  return {AGE:box.AGE,shut:box.SHUT,kept,heard:hear.length,hears:e=>{for(const f of hear)f(e);},tell(answer,how){const h=Object.assign({origin:'https://app.example',port:true},how||{}),port={};for(const f of hear)f({origin:h.origin,ports:h.port?[port]:[],data:h.port?'':answer});if(port.onmessage)port.onmessage({data:answer});return box.AGE.now();}};}
const wordOf=t=>page().tell(t);
const CASES=[['0 to 12',{lower:0,upper:12},'under13'],['0 to 12, its lower end not named',{lower:null,upper:12},'under13'],['13 to 15',{lower:13,upper:15,change:''},'teen'],['16 to 17',{lower:16,upper:17},'teen'],['18 and over',{lower:18,upper:null},'adult'],
  ['13 to 15, a parent has not answered yet',{lower:13,upper:15,change:'pending'},'wait'],['16 to 17, a parent said no',{lower:16,upper:17,change:'declined'},'no'],['0 to 12, a parent has not answered yet',{lower:0,upper:12,change:'pending'},'under13'],['not shared',{say:'hidden'},'hidden'],
  ['the store has not checked it',{say:'unknown'},'unknown'],['shared, with no age group in it',{lower:null,upper:null},'unknown'],['an age group that runs across 13',{lower:11,upper:14},'unknown'],['an age group from 15 up',{lower:15},'teen'],['an empty answer',{},''],['nothing',null,'']];
function words(){
  const b=block();L.say(!!b&&b.length>400&&b.length<4000,'node TC-WB13a the app\'s own reader stands in chess.jsx ('+(b||'').length+' letters)');if(!b)return;
  for(const [nm,m,want] of CASES){const got=wordOf(J(m));L.say(got===want,'node TC-WB13a '+nm+': '+(want===''?'no word, the app as it is':'"'+want+'"'),{got});}
  const p=page();L.say(J([...p.shut].sort())===J(['hidden','no','under13','unknown','wait']),'node TC-WB13a five words close the account: '+[...p.shut].join(', '),[...p.shut]);
  L.say(p.heard===1&&p.tell(J({lower:0,upper:12}),{origin:'https://other.example'})==='','node TC-WB13a another website that says "0 to 12" is not heard');
  L.say(page().tell(J({lower:0,upper:12}),{port:false})==='','node TC-WB13a a message of this page that brings no channel is not taken for an answer');
  const q=page();let threw='';try{q.tell('{not an answer');q.tell('7');q.tell('"under13"');}catch(e){threw=String(e.message);}L.say(!threw&&q.AGE.now()==='','node TC-WB13a words that are no answer change nothing and break nothing',threw||q.AGE.now());
  const r=page(),told=[];r.AGE.on(w=>told.push(w));r.tell(J({lower:13,upper:15}));r.tell(J({lower:13,upper:15}));r.tell(J({lower:18,upper:null}));L.say(told.join()==='teen,adult','node TC-WB13a the app is told when the word changes, and only then ('+told.join(', ')+')',told);
  L.say(r.kept.length===0&&q.kept.length===0,'node TC-WB13d the reader itself, run, touches no storage, no console and no address',r.kept);
  const Y=sayings(),shut=['wait','no','hidden','unknown'];L.say(!!Y&&shut.every(w=>/Google Play/.test(Y.how(w,'Google Play'))&&!/iPhone|Settings|[{}]/.test(Y.how(w,'Google Play'))),'node TC-WB13l the store\'s app sent its name: what to do is in Google Play, in all four ("'+(Y&&Y.how('hidden','Google Play'))+'")',Y&&shut.map(w=>Y.how(w,'Google Play')));
  L.say(!!Y&&shut.every(w=>/iPhone|Settings/.test(Y.how(w,''))&&!/Google|Play|[{}]/.test(Y.how(w,'')))&&!/[{}]|Google/.test(Y.how('under13','')),'node TC-WB13l it sent none, as the iPhone app does: what to do is on the iPhone or in its Settings, in all four ("'+(Y&&Y.how('hidden',''))+'")',Y&&shut.map(w=>Y.how(w,'')));
  L.say(!!Y&&!/Google Play|Play Store|App Store|\bAndroid\b/.test(bare(Y.text)+bare(b)),'node TC-WB13l (must not) the app\'s own words name no store: the name comes from outside');
  const s=page();s.tell(J({lower:0,upper:12,store:'Google Play'}));const n1=s.AGE.store();s.tell(J({say:'hidden',store:'<b>x</b>'}));const n2=s.AGE.store();s.tell(J({say:'hidden',store:7}));L.say(n1==='Google Play'&&n2===''&&s.AGE.store()==='','node TC-WB13l a name is letters and spaces, 24 at most; anything else is no name',[n1,n2,s.AGE.store()]);}

// ── the Android app ──
function android(){
  const S=require('../drive/play-store');if(!S.java()){L.say(false,'node TC-WB13b there is no Java here, so the Android app\'s own code did not run');return;}
  const teen={on:1,features:[1],status:1,lower:13,upper:15};let R=null;
  try{R=S.run([{id:'none',on:1,status:1,lower:13,upper:15},{id:'off',features:[1],status:1,lower:0,upper:12},{id:'u13',on:1,features:[1],status:1,lower:0,upper:12},Object.assign({id:'teen'},teen),{id:'t16',on:1,features:[1],status:1,lower:16,upper:17},{id:'adult',on:1,features:[1],status:1,lower:18},
    Object.assign({id:'wait'},teen,{change:2}),Object.assign({id:'no'},teen,{change:3}),Object.assign({id:'yes'},teen,{change:1}),{id:'hidden',on:1,features:[1],status:2},{id:'unknown',on:1,features:[1],status:3},{id:'odd',on:1,features:[1],status:7},{id:'empty',on:1,features:[1]},
    Object.assign({id:'net1'},teen,{fail:'features'}),Object.assign({id:'net2'},teen,{fail:'access'}),Object.assign({id:'net3'},teen,{fail:'check'}),Object.assign({id:'slow'},teen,{slow:1}),Object.assign({id:'loads'},teen,{loads:3}),Object.assign({id:'out'},teen,{out:1,loads:2}),Object.assign({id:'starts'},teen,{starts:2})]);}
  catch(e){L.say(false,'node TC-WB13b the Android app\'s own code compiles and runs',String(e.message).slice(0,900));return;}
  L.say(true,'node TC-WB13b Age.java and LauncherActivity.java compile against the classes Google documents, and run');
  const said=k=>R[k].sent.map(s=>s.text),word=k=>R[k].sent.length?wordOf(R[k].sent[R[k].sent.length-1].text):'(nothing said)';
  L.say(R.none.asked.join()==='features'&&!R.none.sent.length&&!R.none.bound,'node TC-WB13b where no rule holds Google Play is asked whether one does and nothing more, and nothing is said',R.none);
  L.say(!R.off.asked.length&&!R.off.sent.length&&R.off.session===1,'node TC-WB13b switched off, Google Play is not asked at all and the app opens as Google\'s own launcher opens it',R.off);
  for(const [k,nm,want] of [['u13','0 to 12','under13'],['teen','13 to 15','teen'],['t16','16 to 17','teen'],['adult','18 and over','adult'],['wait','a parent has not answered a change yet','wait'],['no','a parent said no to a change','no'],['yes','a parent said yes to a change','teen'],['hidden','not shared','hidden'],['unknown','the age has not been checked','unknown']])
    L.say(R[k].sent.length===1&&word(k)===want&&R[k].sent[0].to==='https://app.example'&&R[k].from==='https://app.example','node TC-WB13b Google Play says '+nm+': the page is told once, and it is "'+want+'"',R[k]);
  L.say(['u13','teen','adult','wait','no','hidden','unknown'].every(k=>JSON.parse(R[k].sent[0].text).store==='Google Play'),'node TC-WB13l each answer of the Android app carries the name of its store',R.hidden.sent);
  for(const [k,nm] of [['net1','with no network'],['net2','when Google Play fails at the second question'],['net3','when it fails at the third'],['odd','an answer Google Play does not have today'],['empty','an answer with nothing in it']])L.say(!R[k].sent.length,'node TC-WB13b '+nm+' nothing is said, and the app is as it always is',R[k]);
  L.say(R.slow.sent.length===1,'node TC-WB13b an answer that comes after the page has loaded reaches it',R.slow);L.say(R.loads.sent.length===3&&new Set(said('loads')).size===1,'node TC-WB13b a page that is loaded again is told again (three loads, '+R.loads.sent.length+' times)',R.loads);
  L.say(R.out.sent.length===1,'node TC-WB13b another website on the screen is told nothing; the app\'s own page after it is',R.out);L.say(R.starts.asked.join()==='features,access,check,features,access,check','node TC-WB13b every start of the app asks again, so a parent\'s yes counts from the next one',R.starts.asked);
  L.say(Object.keys(R).every(k=>R[k].log===0),'node TC-WB13d in none of the '+Object.keys(R).length+' starts is anything printed');}

// ── the iPhone app ──
async function iphone(){
  const js=read(path.join(IOS,'shell/shell.js')),part=ageOf(js);L.say(/function age\(\)\{/.test(part)&&/addEventListener\('load'/.test(part)&&!/\bage:age\b/.test(js),'node TC-WB13c the iPhone app\'s shell tells the page once it has loaded, and hands it nothing to ask with');
  /* the shell's own lines run here: a phone that answers, a page that loads, a channel of two ends and the event that carries one of them to the app's reader */
  const run=async(on,phone)=>{let asked=0;const p=page(),load=[];function Ev(t,o){Object.assign(this,{type:t},o);}function Chan(){const a={},z={};a.postMessage=d=>setTimeout(()=>{if(z.onmessage)z.onmessage({data:d});},0);this.port1=a;this.port2=z;}
    const box={SW:{ageRange:on},phone:()=>phone===null?null:{age:()=>{asked++;return Promise.resolve(phone);}},Promise,JSON,location:{origin:'https://app.example'},MessageChannel:Chan,MessageEvent:Ev,window:{addEventListener:(t,f)=>{if(t==='load')load.push(f);},dispatchEvent:e=>{if(e.type==='message')p.hears(e);}}};
    vm.createContext(box);vm.runInContext(part,box);const before=asked;for(const f of load)f();await new Promise(r=>setTimeout(r,15));return {asked,before,word:p.AGE.now(),store:p.AGE.store()};};
  const off=await run(false,{lower:0,upper:12});L.say(off.asked===0&&off.word==='','node TC-WB13c switched off, the phone is not asked and nothing changes',off);
  for(const [nm,a,want] of [['0 to 12',{upper:12},'under13'],['13 to 15',{lower:13,upper:15},'teen'],['16 to 17',{lower:16,upper:17},'teen'],['18 and over',{lower:18},'adult'],['not shared',{say:'hidden'},'hidden'],['no Apple Account it can ask',{say:'unknown'},'unknown'],['no rule holds, no network or an older iPhone',{},'']]){
    const r=await run(true,a);L.say(r.asked===1&&r.before===0&&r.word===want&&r.store==='','node TC-WB13c the phone answers '+nm+': '+(want?'"'+want+'"':'nothing changes'),r);}
  const s=read(path.join(IOS,'App/App/ShellPlugin.swift')),i=s.indexOf('@objc func age('),f=s.slice(i,s.indexOf('// MARK: - Google',i)).replace(/^\s*\/\/.*$/gm,'');const at=t=>f.indexOf(t);
  L.say(i>0&&/CAPPluginMethod\(name: "age", returnType: CAPPluginReturnPromise\)/.test(s)&&at('#available(iOS 26.4, *)')>0&&at('service.requiredRegulatoryFeatures, rules.contains(.declaredAgeRangeRequired)')>at('#available')&&at('requestAgeRange(ageGates: 13, 16, 18, in: front)')>at('.declaredAgeRangeRequired'),
    'node TC-WB13c the Swift asks Apple if the rule holds for this person, and only then for the age group, by the ages 13, 16 and 18');
  const no=/declaredAgeRangeRequired\)[^\n]*else \{\s*call\.resolve\(\)\s*return/.test(f),old=/#available\(iOS 26\.4, \*\) else \{\s*call\.resolve\(\)\s*return/.test(f);
  L.say(no&&old&&/case \.declinedSharing:\s*call\.resolve\(\["say": "hidden"\]\)/.test(f)&&/Error\.declinedOnboarding \{\s*call\.resolve\(\["say": "hidden"\]\)/.test(f)&&/Error\.invalidAccount \{\s*call\.resolve\(\["say": "unknown"\]\)/.test(f)&&/\} catch \{\s*call\.resolve\(\)/.test(f)&&/#else\s*call\.resolve\(\)\s*#endif/.test(f),
    'node TC-WB13c and says nothing where no rule holds, on an older iPhone and with no network; "not shared" and "no account it can ask" are said',{no,old});}

// ── nothing keeps it ──
const ageOf=js=>js.slice(js.indexOf('  // 6. the age group'),js.indexOf('  window.CTShell={'));   // the shell's own part of it
const bare=t=>t.replace(/\/\*[\s\S]*?\*\//g,' ').replace(/(^|[^:'"`\\])\/\/[^\n]*/g,'$1');
function quiet(){
  const a=bare(read('android/app/src/main/java/app/twa/Age.java')),js=ageOf(read(path.join(IOS,'shell/shell.js'))),sw=read(path.join(IOS,'App/App/ShellPlugin.swift')),i=sw.indexOf('@objc func age('),s=bare(sw.slice(i,sw.indexOf('// MARK: - Google',i)));
  const bad=(t,re)=>(t.match(re)||[]).join(', ');
  const A=bad(a,/\bLog\b|System\.(?:out|err)|printStackTrace|SharedPreferences|SQLite|FileOutput|openFile|HttpURL|URLConnection|Socket|Toast|installId|ageRangeSource|putExtra|startActivity/g),I=bad(s,/\bprint\(|NSLog|os_log|Logger|UserDefaults|URLSession|SecItem|FileManager|\.write\(/g),
    W=bad(bare(block()||''),/localStorage|sessionStorage|indexedDB|caches|cookie|fetch|XMLHttp|sendBeacon|CTCloud|console|location\.(?:href|hash|search)|history/g),H=bad(bare(js),/localStorage|sessionStorage|fetch|XMLHttp|console|cookie/g);
  L.say(!A&&!I&&!W&&!H&&a.length>1500&&s.length>400&&js.length>300,'node TC-WB13d none of the four pieces that hold it stores, sends or prints: Age.java, ShellPlugin.swift\'s part, shell.js\'s part and the app\'s reader',[A,I,W,H]);
  // every place of the app that reads the word, by what stands around it
  const t=bare(src),odd=[];let n=0;const OK=[/useState\(AGE\.now\)/,/AGE\.on\(setAgeWord\);setAgeWord\(AGE\.now\(\)\);return\(\)=>AGE\.on\(null\)/,/AGE_SHUT\.includes\(ageWord\)/,/ageNoAsk=!!ageWord&&ageWord!=='adult'/,/\[ageWord,setAgeWord\]/,/AGE_SAYS\[ageWord\]\[0\]/,/<AgeSays w=\{ageWord\}/,/supportUp=SUPPORT_ON&&!STORE_APP&&!ageWord;/ /* AC25 (batch 18, B61; support-the-app-one-quiet-line-2026-12-24): a word of any age comes from a store's app alone, and there Support the app is not shown */];
  for(const m of t.matchAll(/\bageWord\b|\bsetAgeWord\b|\bAGE\.(?:now|on)\b/g)){n++;const near=t.slice(Math.max(0,m.index-90),m.index+90);const hit=OK.some(re=>{const g=new RegExp(re.source,'g');let x;while((x=g.exec(near)))if(Math.max(0,m.index-90)+x.index<=m.index&&m.index<Math.max(0,m.index-90)+x.index+x[0].length)return true;return false;});if(!hit)odd.push(near.slice(60,130).replace(/\s+/g,' '));}
  L.say(n>=12&&!odd.length,'node TC-WB13d the word is read at '+n+' places of the app, and each closes the account, closes Ask why, says so, or keeps Support the app out of a store\'s app (AC25)',odd.slice(0,5));
  const uses=[...t.matchAll(/\bageShut\b/g)].length,ask=[...t.matchAll(/\bageNoAsk\b/g)].length;L.say(uses>=8&&ask===2&&/const cloudUser=ageShut\?null:cloudSeen;/.test(t)&&/askOn=\(\(devOn&&!GAL\.on\)\|\|ASK_LIVE\)&&!ageNoAsk;/.test(t)&&/\{askAge&&askOn&&cloudUser&&<AskAgeWin/.test(t),
    'node TC-WB13d closed, nobody is signed in for any screen; and under 18 the one line that shows Ask why is off, the window before the first question with it',{uses,ask});}

// ── what is written about it ──
function paper(){
  const an=JSON.parse(read('android/switches.json')),io=JSON.parse(read(path.join(IOS,'switches.json')));L.say(an.ageSignals===false&&io.ageRange===false,'node TC-WB13e both parts are switched off until the apps are made for the stores (android/switches.json, ios/switches.json)',{an,io});
  const g=read('android/app/build.gradle'),m=read('android/app/src/main/AndroidManifest.xml'),l=JSON.parse(read('android/assetlinks.json'))[0];
  L.say(/resValue 'bool', 'ageSignals', switches\.ageSignals\.toString\(\)/.test(g)&&/com\.google\.android\.play:age-signals:0\.0\.6'/.test(g)&&/android:name="androidx\.browser\.customtabs\.PostMessageService"\s+android:enabled="@bool\/ageSignals"/.test(m)&&l.relation.includes('delegate_permission/common.use_as_origin')&&l.relation[0]==='delegate_permission/common.handle_all_urls',
    'node TC-WB13e what the Android app needs for the browser\'s channel is there: Google\'s library, the service behind the same switch, and the website\'s leave to speak in its name (assetlinks.json)');
  const N=read('claude/agents/wb13/NOTES.md');const need=[['Texas','SB 2420'],['California','AB 1043'],['Alabama','HB 161'],['Utah','SB 142'],['Louisiana','HB 977'],['Google Play','developer.android.com/google/play/age-signals'],['Google Play','regional-protections'],['Apple','developer.apple.com/support/age-assurance'],['Apple','DeclaredAgeRange']];
  const gone=need.filter(([a,b])=>!N.split('\n').some(x=>x.includes(a)&&x.includes(b)&&/20\d\d/.test(x))).map(x=>x.join(' '));L.say(!gone.length,'node TC-WB13e the notes name each rule with its source and a date in the same line ('+need.length+')',gone);
  const p=read('privacy.html'),say=k=>((new RegExp('data-s="'+k+'">([^<]+)<')).exec(p)||[])[1]||'';
  L.say(/only where such a law holds/.test(say('kids-store'))&&/two things only/.test(say('kids-use'))&&/Under 13 there is no account/.test(say('kids-use'))&&/Under 18 there is no Ask why/.test(say('kids-use'))&&/not saved/.test(say('kids-kept'))&&/not sent to us/.test(say('kids-kept')),'node TC-WB13e the privacy page says when it is asked for, the two things it is used for, and that it is not kept');
  const F=JSON.parse(read('store/forms/answers.json'));L.say(F.later.some(x=>/WB13/.test(x)&&/Age Assurance becomes Yes/.test(x)),'node TC-WB13e the page with the stores\' answers names what changes on the day the switches go on');}

// ── in the app ──
const tell=(b,o)=>b.page.evaluate(o=>{const c=new MessageChannel();window.postMessage('',window.location.origin,[c.port2]);c.port1.postMessage(JSON.stringify(o));},o);
const ANSWER={under13:{lower:0,upper:12,change:''},wait:{lower:13,upper:15,change:'pending'},no:{lower:13,upper:15,change:'declined'},hidden:{say:'hidden'},unknown:{say:'unknown'},teen:{lower:13,upper:15,change:''},adult:{lower:18,upper:null,change:''}};
const ofStore=(o,at)=>at?Object.assign({},o,{store:at}):o;   // as the Android app sends it, with its store's name; the iPhone app sends none
const HEAD={under13:/^No account under 13/,wait:/^A parent has to say yes first/,no:/^A parent said no/,hidden:/^Your age group is not shared/,unknown:/^Your age is not known yet/};
const GOES=/Lessons, puzzles and games against the computer work without an account\.$/;
// a place that offers to sign in, found by the words he reads: the box, its texts, whether one is cut, its smallest letters, and any button to sign in
const look=(b,sel)=>b.page.evaluate(sel=>{const all=[...document.querySelectorAll(sel)].filter(e=>e.getClientRects().length);const e=all[all.length-1];if(!e)return null;const r=e.getBoundingClientRect();const t=(e.innerText||'').replace(/\s+/g,' ').trim();let cut=0,fs=99;
  for(const x of [e,...e.querySelectorAll('*')]){if(![...x.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;const s=getComputedStyle(x);if(x.scrollWidth>x.clientWidth+1&&s.overflowX!=='visible')cut++;const q=document.createRange();q.selectNodeContents(x);for(const c of q.getClientRects())if(c.width>1&&(c.left<-0.5||c.right>innerWidth+0.5))cut++;fs=Math.min(fs,parseFloat(s.fontSize));}
  const btn=[...e.querySelectorAll('button')].map(x=>({t:(x.innerText||x.getAttribute('aria-label')||'').replace(/\s+/g,' ').trim(),h:Math.round(x.getBoundingClientRect().height)}));return {t,cut,fs,btn,l:r.left,r:r.right,top:r.top,b:r.bottom,h:Math.round(r.height*10)/10,vw:innerWidth,vh:innerHeight};},sel);
const says=b=>look(b,'[data-ct="age-says"]');
const GEO={kunal761:{geo:'kunal761'},se:{geo:'se'},w812h375:{geo:'w812h375',realInsets:'0,21,47,47'}};
async function launch(o){const C=require('../drive/cloud');const cloud=o.cloud||C.server();const b=await L.launch(Object.assign({name:'g572-'+o.name,dev:false,store:Object.assign({},o.store||{})},L.geoOpts?L.geoOpts(o.geo||GEO.kunal761):(o.geo||GEO.kunal761)));await C.route(b.ctx);await C.attach(b.ctx,cloud);await b.open();await b.settle(1200);return {b,cloud};}
const fine=(v,want)=>!!v&&HEAD[want].test(v.t)&&GOES.test(v.t)&&v.cut===0&&v.fs>=12&&v.l>=0&&v.r<=v.vw&&v.top>=0&&v.b<=v.vh+0.5;
// the buttons that would start a sign-in, on the screen now
const signins=b=>b.page.evaluate(()=>[...document.querySelectorAll('button')].filter(x=>{const r=x.getBoundingClientRect();if(r.width<2||r.height<2)return false;const h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return (h===x||x.contains(h))&&/^(G\s*)?Sign in( with|$)|Sign-in unavailable/.test((x.innerText||'').trim());}).map(x=>(x.innerText||'').trim()));
async function doors(){
  const M=require('../drive/menu'),P=require('../drive/play'),LS=require('../drive/lesson');
  for(const g of (process.env.CT_G572_GEOS||'kunal761,se,w812h375').split(',')){const {b}=await launch({name:'doors-'+g,geo:GEO[g]});const at=g==='se'?'Google Play':'';   /* 320x568 is told as by the Android app, the two sizes of his iPhone as by the iPhone app (TC-WB13l) */
    await M.fromTile(b,'Discover');const m0=await look(b,'[data-ct="menu-sheet"]');await M.closeSheet(b);
    L.say(!!m0&&/Sign in with Google/.test(m0.t),g+' TC-WB13h with no word the menu offers to sign in, as today');
    for(const w of ['under13','wait','no','hidden','unknown']){await tell(b,ofStore(ANSWER[w],at));await b.settle(300);
      await M.tapHeaderMenu(b);await b.settle(300);const m=await look(b,'[data-ct="menu-sheet"]'),mb=m&&m.btn.find(x=>HEAD[w].test(x.t));
      L.say(!!mb&&mb.h>=40&&!/Sign in with|Sign-in unavailable/.test(m.t)&&m.h<=m0.h+0.6&&m.cut===0,g+' TC-WB13f '+w+': the menu says "'+(mb&&mb.t)+'" where it offered to sign in, and is no taller ('+(m&&m.h)+', was '+(m0&&m0.h)+')',m&&{h:m.h,cut:m.cut,btn:m.btn.slice(0,4)});
      if(mb){await M.tapRow(b,HEAD[w],500);const a=await says(b);L.say(fine(a,w)&&!(await signins(b)).length,g+' TC-WB13f '+w+': the Account sheet says what to do, whole, and has no button to sign in: "'+(a&&a.t.slice(0,96))+'..."',{a,left:await signins(b)});
        if(w!=='under13')L.say(!!a&&(at?/Google Play/.test(a.t)&&!/iPhone|Settings/.test(a.t):/iPhone|Settings/.test(a.t)&&!/Google Play/.test(a.t)),g+' TC-WB13l '+w+': and sends him to '+(at||'the iPhone\'s own place for it')+', no other store named',a&&a.t);
        if(w==='under13'||w==='unknown')await b.shot('557-wb13-account-'+w+'-'+g);}
      await M.closeOverlays(b);await M.closeSheet(b);}
    // the small window over a door of New game, and Play online
    await tell(b,ANSWER.under13);await P.states['setup-online'](b);await b.tapText(/^🏆\s*Tournaments$/).catch(()=>P.tapBtn(b,/Tournaments$/,300));await b.settle(500);const s=await look(b,'[data-ct="scan-signin"]');
    L.say(!!s&&HEAD.under13.test(s.t)&&/Accounts are for players of 13 and over/.test(s.t)&&s.btn.length===1&&s.btn[0].t==='OK'&&s.btn[0].h>=44&&s.cut===0&&s.top>=0&&s.b<=s.vh,g+' TC-WB13f the small window over Tournaments says so too, with OK as its one button',s);await b.shot('557-wb13-window-'+g);
    if(s){await P.tapBtn(b,/^OK$/,300);L.say(!(await look(b,'[data-ct="scan-signin"]')),g+' TC-WB13f OK closes it');}
    await P.states['online-continue'](b);const o=await says(b);await b.shot('557-wb13-online-'+g);L.say(!!o&&HEAD.under13.test(o.t)&&GOES.test(o.t)&&o.cut===0&&!(await signins(b)).length,g+' TC-WB13f Play online says so in place of its button',{o,left:await signins(b)});
    // what goes on without an account
    let ok=[];try{await P.states['cpu-m0'](b);ok.push(!!(await b.board())&&!/account/i.test((await look(b,'body')).t)?'a game against the computer':'');}catch(e){L.note(g+' the game threw '+String(e.message).slice(0,140));}
    try{await b.home();await b.tile('Puzzles');await b.settle(900);ok.push((await look(b,'body')).t.match(/puzzles/i)?'Puzzles':'');}catch(e){L.note(g+' Puzzles threw '+String(e.message).slice(0,140));}
    try{await LS.openLesson(b,'Openings',0);await b.settle(700);ok.push((await b.board())?'a lesson':'');}catch(e){L.note(g+' the lesson threw '+String(e.message).slice(0,140));}
    L.say(ok.filter(Boolean).length===3,g+' TC-WB13g what goes on without an account opens as ever: '+ok.filter(Boolean).join(', '),ok);
    for(const w of ['teen','adult']){await tell(b,ANSWER[w]);await M.fromTile(b,'Discover');const m=await look(b,'[data-ct="menu-sheet"]');L.say(!!m&&/Sign in with Google/.test(m.t)&&Math.abs(m.h-m0.h)<=0.6,g+' TC-WB13h with "'+w+'" the menu offers to sign in, as today',m&&{h:m.h,was:m0.h});await M.closeSheet(b);}
    L.say(b.errs.length===0,g+' TC-WB13k zero app errors',b.errs.slice(0,3));await b.close();}
}
async function signed(){
  const M=require('../drive/menu'),UID='uid1',C=require('../drive/cloud'),cloud=C.server();cloud.users[UID]={uid:UID,name:'Test Player',email:'test.player@example.test',photo:null,providers:{'google.com':'g1'}};cloud.docs.set('users/'+UID,{ask18:true,updatedAt:1});
  const at=async(name)=>{const x=await launch({name,cloud,store:{__fb_uid:UID,ct_owner:UID,ct_asklive:'1',ct_elo:'1234'}});const reqs=[],log=[];x.b.page.on('request',q=>reqs.push(q.url()+' '+(q.postData()||'')));x.b.page.on('console',m=>log.push(m.text()));return Object.assign(x,{reqs,log});};
  const more=async b=>{await M.fromTile(b,'Discover');await M.openMore(b);const r=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="menu-sheet"]');const t=s?s.innerText:'';return {up:!!s,ask:/I am 18 or older/.test(t),name:/Test Player/.test(t)};});await M.closeSheet(b);return r;};
  {const {b}=await at('teen');const m0=await more(b);await tell(b,ANSWER.teen);await b.settle(400);const m1=await more(b);await tell(b,ANSWER.adult);await b.settle(400);const m2=await more(b);
    L.say(m0.up&&m0.ask&&m0.name,'kunal761 TC-WB13j before a word comes he is signed in and Ask why has its switch',m0);L.say(m1.up&&!m1.ask&&m1.name,'kunal761 TC-WB13j 13 to 15: he is still signed in, and Ask why is gone',m1);L.say(m2.ask&&m2.name,'kunal761 TC-WB13j 18 and over: both are there',m2);L.say(b.errs.length===0,'kunal761 TC-WB13k zero app errors',b.errs.slice(0,3));await b.close();}
  {const {b,reqs,log}=await at('under13');const m0=await more(b);reqs.length=0;log.length=0;const calls=cloud.calls.length;await tell(b,ANSWER.under13);await b.settle(900);const toast=await b.page.evaluate(()=>/You are signed out\. Open Account to see why\./.test(document.body.innerText));await b.shot('557-wb13-signed-out');await b.settle(900);const m1=await more(b);
    const kept=await b.page.evaluate(()=>{const o={};for(const s of [localStorage,sessionStorage])for(let i=0;i<s.length;i++)o[s.key(i)]=s.getItem(s.key(i));return o;});const all=J(kept)+J(reqs)+J(log)+J([...cloud.docs])+J(cloud.calls.slice(calls));
    L.say(m0.name&&m1.up&&!m1.name&&!kept.__fb_uid&&kept.ct_elo==='1234','kunal761 TC-WB13i the word closes his account while he is signed in: he is signed out, and what he did stays on the phone',{was:m0.name,is:m1.name,elo:kept.ct_elo,uid:kept.__fb_uid});L.say(toast,'kunal761 TC-WB13i he is told, and where the reason stands');
    L.say(!/under13|"lower"|"upper"|lower\\"/.test(all),'kunal761 TC-WB13d no word of it is in the phone\'s storage, in the database, in '+reqs.length+' requests or in the console',(all.match(/.{40}(?:under13|"lower"|"upper").{40}/)||[])[0]);
    await b.page.reload();await b.settle(1500);await M.fromTile(b,'Discover');const m2=await look(b,'[data-ct="menu-sheet"]');L.say(!!m2&&/Sign in with Google/.test(m2.t),'kunal761 TC-WB13i loaded again, the page knows nothing of it until it is told again');L.say(b.errs.length===0,'kunal761 TC-WB13k zero app errors',b.errs.slice(0,3));await b.close();}
}
L.run(async()=>{
  if(ONLY.includes('words'))words();
  if(ONLY.includes('android'))android();
  if(ONLY.includes('iphone'))await iphone();
  if(ONLY.includes('quiet'))quiet();
  if(ONLY.includes('paper'))paper();
  if(ONLY.includes('doors'))await doors();
  if(ONLY.includes('signed'))await signed();
},'572-the-store-apps-read-the-age-the-store-sends');
