#!/usr/bin/env node
// ios/check.js - THE IPHONE PROJECT AGAINST THE RULES OF CAPACITOR, XCODE AND THE APP STORE, with no network and nothing installed.
// [WB7, batch 18 #557, builder seat B16; jobs/iphone-app-shell-ready-to-build-2026-12-23]
//
//   node ios/check.js                every rule, one line each; exit 1 when one fails; what is still Kunal's to fill in comes last and is no failure
//   node ios/check.js --root <dir>   the same for another copy of the repository (the tests)
//
// WHERE THE RULES COME FROM, all read 23 Dec 2026. Capacitor 9.2.1's own source, github.com/ionic-team/capacitor: the project it makes for an iPhone app
// (@capacitor/ios), what "cap sync" writes (cli: util/spm.ts, util/capacitor-package.ts, cordova.ts, config.ts), the settings it reads
// (CAPInstanceDescriptor.swift), how a plugin is made known (CAPBridgeViewController.swift, SystemBars.swift). developer.apple.com: the App Review Guidelines of
// 16 Oct 2026, the property list keys, the privacy file, the Human Interface Guidelines for icons and for the start screen, the coming requirements. GitHub's
// documentation of its Mac machines. What is not here: that it builds. That needs a Mac; the workflow iphone-test-build.yml does it on GitHub's.
'use strict';
const fs=require('fs'),path=require('path');
const a=process.argv.indexOf('--root');const ROOT=a>0?path.resolve(process.argv[a+1]):path.resolve(__dirname,'..');
const at=(f)=>path.join(ROOT,f),has=(f)=>fs.existsSync(at(f)),read=(f)=>{try{return fs.readFileSync(at(f),'utf8');}catch(e){return '';}};
let bad=0,n=0;const say=(ok,what,detail)=>{n++;if(!ok)bad++;console.log((ok?'ok   ':'NO   ')+what+(ok||detail===undefined?'':'  ['+detail+']'));};
const none=(l)=>l.length?l.join(', '):'none',json=(f)=>{try{return JSON.parse(read(f));}catch(e){return null;}};
const APP='ios/App/App/',STAND_IN='com.example.app';

// ── READERS ──────────────────────────────────────────────────────────────────────────────────────────────────────
// Xcode's project file: {k = v; ...}, (a, b,), "text" or a bare word, /* remarks */
function project(t){let i=0;const skip=()=>{for(;;){while(/\s/.test(t[i]||''))i++;if(t.startsWith('/*',i)){i=t.indexOf('*/',i)+2;continue;}if(t.startsWith('//',i)){i=t.indexOf('\n',i);continue;}return;}};
  const word=()=>{skip();if(t[i]==='"'){let o='';i++;while(t[i]!=='"'){if(t[i]==='\\')i++;o+=t[i++];if(i>=t.length)throw new Error('a text that is not closed');}i++;return o;}const m=/^[\w./$-]+/.exec(t.slice(i,i+400));if(!m)throw new Error('line '+t.slice(0,i).split('\n').length+': a word was expected');i+=m[0].length;return m[0];};
  const need=(c)=>{skip();if(t[i]!==c)throw new Error('line '+t.slice(0,i).split('\n').length+': '+c+' was expected');i++;};
  const value=()=>{skip();if(t[i]==='{'){i++;const o={};for(;;){skip();if(t[i]==='}'){i++;return o;}const k=word();if(k in o)throw new Error(k+' stands twice');need('=');o[k]=value();need(';');}}
    if(t[i]==='('){i++;const l=[];for(;;){skip();if(t[i]===')'){i++;return l;}l.push(value());skip();if(t[i]===',')i++;}}return word();};
  const v=value();skip();if(i<t.length)throw new Error('more after the end');return v;}
// a property list, or any XML: elements in order, or an error with its place
function xml(f){const t=read(f).replace(/<!DOCTYPE[^>]*>/,m=>m.replace(/[^\n]/g,' '));if(!t)return {error:'missing'};let i=0;const top={tag:'',at:{},kids:[],text:''},open=[top];const fail=(m)=>({error:m+' (line '+t.slice(0,i).split('\n').length+')'});
  while(i<t.length){const c=t.indexOf('<',i);open[open.length-1].text+=t.slice(i,c<0?t.length:c);if(c<0)break;i=c;
    if(t.startsWith('<!--',i)){const e=t.indexOf('-->',i);if(e<0||t.slice(i+4,e).includes('--'))return fail('a remark that is not closed, or has -- in it');i=e+3;continue;}
    if(t.startsWith('<?',i)){if(i)return fail('<?xml is not the first thing in the file');i=t.indexOf('?>',i)+2;continue;}
    const m=/^<(\/?)([\w:.-]+)((?:\s+[\w:-]+\s*=\s*"[^"<]*")*)\s*(\/?)>/.exec(t.slice(i));if(!m)return fail('not well formed');
    if(m[1]){const e=open.pop();if(e.tag!==m[2])return fail('</'+m[2]+'> closes <'+e.tag+'>');}
    else{const q={};for(const x of m[3].matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g)){if(x[1] in q)return fail(x[1]+' twice');q[x[1]]=x[2];}const e={tag:m[2],at:q,kids:[],text:''};open[open.length-1].kids.push(e);if(!m[4])open.push(e);}
    i+=m[0].length;}
  if(open.length!==1)return fail('<'+open[open.length-1].tag+'> is not closed');return top.kids.length===1?top.kids[0]:fail(top.kids.length+' outer elements');}
const words=(s)=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');
function plist(f){const x=xml(f);if(x.error)return {error:x.error};const v=(e)=>{if(e.tag==='dict'){const o={};for(let i=0;i<e.kids.length;i+=2){if(e.kids[i].tag!=='key'||!e.kids[i+1])throw new Error('a key without its value');const k=words(e.kids[i].text);if(k in o)throw new Error(k+' stands twice');o[k]=v(e.kids[i+1]);}return o;}
    if(e.tag==='array')return e.kids.map(v);if(e.tag==='true')return true;if(e.tag==='false')return false;if(e.tag==='string')return words(e.text);if(e.tag==='integer')return +e.text;throw new Error('<'+e.tag+'> is not expected');};
  try{return v(x.kids[0]);}catch(e){return {error:e.message};}}
const all=(e,tag)=>e&&e.kids?e.kids.flatMap(k=>(k.tag===tag||tag==='*'?[k]:[]).concat(all(k,tag))):[];
// "KEY = value" lines of a settings file
const config=(f)=>Object.fromEntries([...read(f).replace(/\/\/.*/g,'').matchAll(/^([A-Z_]+) = (.*?)\s*$/gm)].map(m=>[m[1],m[2]]));

const A=require(path.join(__dirname,'..','gates','app-settings.js'));let S={},V={};try{S=A.read(at('app-settings.json'));V=A.values(S);}catch(e){say(false,'app-settings.json can be read',e.message);}
const swift=(f)=>read(APP+f).replace(/(^|\s)\/\/.*$/gm,'$1'),page=read('index.html');

// 1. the project file: whole, and saying what is on the disk
let P=null,why='';try{P=project(read('ios/App/App.xcodeproj/project.pbxproj'));}catch(e){why=e.message;}
const O=(P&&P.objects)||{},of=(isa)=>Object.entries(O).filter(([,o])=>o.isa===isa);
say(!!P&&Object.keys(O).length>25,'Xcode\'s project file reads from end to end',why);
{const txt=read('ios/App/App.xcodeproj/project.pbxproj'),lost=[...new Set(txt.match(/\b[0-9A-F]{24}\b/g)||[])].filter(k=>!(k in O));say(!lost.length,'and every number it points at stands in it',none(lost));}
const files=of('PBXFileReference').map(([k,o])=>({k,p:o.path,made:/^(App\.app|config\.xml|capacitor\.config\.json|public)$/.test(o.path)}));
const main=of('PBXGroup').map(([,o])=>o).find(o=>o.path==='App')||{children:[]},inApp=(k)=>main.children.includes(k)||of('PBXVariantGroup').some(([g,o])=>main.children.includes(g)&&o.children.includes(k));
{const gone=files.filter(f=>!f.made&&!has((inApp(f.k)?APP:'ios/App/')+f.p)).map(f=>f.p);say(!gone.length&&files.length>10,'every file it names is there ('+files.filter(f=>!f.made).length+'); App.app, config.xml, capacitor.config.json and public are made on the way',none(gone));}
const built=(isa)=>of(isa).flatMap(([,o])=>o.files).map(k=>O[k]&&O[k].fileRef).map(k=>(O[k]||{}).path||((O[k]||{}).name)).filter(Boolean);
{const here=has(APP)?fs.readdirSync(at(APP)):[],sw=here.filter(f=>/\.swift$/.test(f)),src=built('PBXSourcesBuildPhase'),res=built('PBXResourcesBuildPhase');
  say(sw.length>=5&&sw.every(f=>src.includes(f))&&src.every(f=>sw.includes(f)),'every Swift file is built, and no other ('+sw.length+')',JSON.stringify([sw,src]));
  const want=['LaunchScreen.storyboard','public','Assets.xcassets','PrivacyInfo.xcprivacy','capacitor.config.json','config.xml'];say(want.every(f=>res.includes(f)),'the web part, the settings, the pictures, the start screen and the privacy file go into the app',none(want.filter(f=>!res.includes(f))));}
const target=(of('PBXNativeTarget')[0]||[])[1]||{},lists=(k)=>((O[k]||{}).buildConfigurations||[]).map(c=>O[c]),tc=lists(target.buildConfigurationList),pc=lists((of('PBXProject')[0]||[{},{}])[1].buildConfigurationList);
{const own=tc.map(c=>O[c.baseConfigurationReference]&&O[c.baseConfigurationReference].path),typed=tc.concat(pc).flatMap(c=>['PRODUCT_BUNDLE_IDENTIFIER','MARKETING_VERSION','CURRENT_PROJECT_VERSION','DEVELOPMENT_TEAM','PROVISIONING_PROFILE_SPECIFIER'].filter(k=>k in c.buildSettings));
  say(tc.length===2&&own.every(p=>p==='App.xcconfig')&&!typed.length,'the app\'s number, name and version come from App.xcconfig alone: the project types none of them, and no team of an Apple account',JSON.stringify([own,typed]));}
{const low=[...tc,...pc].map(c=>c.buildSettings.IPHONEOS_DEPLOYMENT_TARGET),fam=tc.map(c=>c.buildSettings.TARGETED_DEVICE_FAMILY),cap=/platforms: \[\.iOS\(\.v(\d+)\)\]/.exec(read('ios/App/CapApp-SPM/Package.swift'));
  say(low.length===4&&low.every(v=>v==='16.0')&&!!cap&&cap[1]==='16','the oldest iPhone it runs on is iOS 16, the oldest Capacitor 9 takes',none(low));say(fam.every(f=>f==='1,2'),'it is made for iPhone and iPad',none(fam));}
{const x=xml('ios/App/App.xcodeproj/xcshareddata/xcschemes/App.xcscheme'),b=all(x,'BuildableReference'),t=Object.keys(O).find(k=>O[k]===target);say(!x.error&&b.length===3&&b.every(e=>e.at.BlueprintIdentifier===t&&e.at.BlueprintName===target.name&&e.at.ReferencedContainer==='container:App.xcodeproj'),'the build plan the workflow asks for ("App") is shared and names this app',x.error||JSON.stringify(b.map(e=>e.at)));}

// 2. the name and the numbers
const C=config('ios/App/App.xcconfig'),id=C.PRODUCT_BUNDLE_IDENTIFIER||'',K_NAME=()=>(json('ios/capacitor.config.json')||{}).appName;
say(id===(S.package||STAND_IN)&&/^[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/.test(id),'the bundle ID is the package name of app-settings.json, and one Apple takes (letters, digits, - and points; no _): '+id,id);
// The word under the icon is the short name of app-settings.json, the same value the website's manifest and the Google Play project show there. His answer 321 of 24 Dec 2026:
// a short name of its own, for the whole name does not fit under an icon. The 30 letters are Apple's length for an app's name (rule 2.3.7).
say(C.APP_DISPLAY_NAME===S.shortName&&S.name.length<=30&&K_NAME()===S.name,'the word under the icon is the short name of app-settings.json, and the app\'s name has 30 letters at most: "'+C.APP_DISPLAY_NAME+'", "'+S.name+'"',JSON.stringify([C.APP_DISPLAY_NAME,S.shortName,S.name]));
say(/^\d+(\.\d+){1,2}$/.test(C.MARKETING_VERSION||'')&&/^[1-9]\d*$/.test(C.CURRENT_PROJECT_VERSION||'')&&/\n#include\? "Version\.xcconfig"\s*$/.test(read('ios/App/App.xcconfig')),'the version people see is '+C.MARKETING_VERSION+'; the build number is the website\'s, from the file ios/build-web.js writes',JSON.stringify(C));

// 3. Info.plist
const I=plist(APP+'Info.plist');
{const v={CFBundleDisplayName:'$(APP_DISPLAY_NAME)',CFBundleIdentifier:'$(PRODUCT_BUNDLE_IDENTIFIER)',CFBundleShortVersionString:'$(MARKETING_VERSION)',CFBundleVersion:'$(CURRENT_PROJECT_VERSION)',CFBundleExecutable:'$(EXECUTABLE_NAME)',CFBundleName:'$(PRODUCT_NAME)',CFBundlePackageType:'APPL',UILaunchStoryboardName:'LaunchScreen',LSRequiresIPhoneOS:true};
  const no=Object.keys(v).filter(k=>I[k]!==v[k]);say(!I.error&&!no.length&&tc.every(c=>c.buildSettings.INFOPLIST_FILE==='App/Info.plist'),'Info.plist has every key an app needs and takes name and numbers from the settings',I.error||none(no));}
// what the app may ask the phone for, by what the web app uses: a question with no reason stops the app, a reason with no question is refused in review
{const src=(read('chess.jsx')||read('app.js')).replace(/\/\*[\s\S]*?\*\//g,''),uses={NSCameraUsageDescription:/getUserMedia\(/.test(src),NSMicrophoneUsageDescription:/getUserMedia\([^)]*audio/.test(src),NSLocationWhenInUseUsageDescription:/navigator\.geolocation/.test(src),NSContactsUsageDescription:/navigator\.contacts/.test(src),NSMotionUsageDescription:/DeviceMotionEvent|DeviceOrientationEvent/.test(src),NSBluetoothAlwaysUsageDescription:/navigator\.bluetooth/.test(src)};
  const gives=Object.keys(I).filter(k=>/UsageDescription$/.test(k)),asks=Object.keys(uses).filter(k=>uses[k]);say(asks.length>=3&&asks.slice().sort().join()===gives.slice().sort().join(),'a reason for each thing the app asks the phone for, and no other: camera, microphone, rough place',JSON.stringify([asks,gives]));
  const thin=gives.filter(k=>!(I[k].length>=40&&/\.$/.test(I[k])&&!/[{}$]/.test(I[k])));say(!thin.length,'each reason is a whole sentence that says what for',none(thin.map(k=>k+': '+I[k])));}
{const four=['Portrait','PortraitUpsideDown','LandscapeLeft','LandscapeRight'].map(d=>'UIInterfaceOrientation'+d),web=json('manifest.webmanifest')||{};say(web.orientation==='any'&&four.every(o=>(I['UISupportedInterfaceOrientations~ipad']||[]).includes(o))&&(I.UISupportedInterfaceOrientations||[]).length>=3&&I.UIRequiresFullScreen!==true,'the app turns with the phone and takes any window on an iPad or a folding iPhone, as the web app does',JSON.stringify([web.orientation,I['UISupportedInterfaceOrientations~ipad'],I.UIRequiresFullScreen]));}
say(I.ITSAppUsesNonExemptEncryption===false&&!/CommonCrypto|AES\.|ChaChaPoly/.test(swift('ShellPlugin.swift')),'it says that the only encryption is the phone\'s own (https), so Apple does not ask at each upload',String(I.ITSAppUsesNonExemptEncryption));

// 4. the same first look as the app on the Home Screen
const K=json('ios/capacitor.config.json')||{};
{const ground=(/body\s*\{[^}]*background:\s*(#[0-9a-f]{6})/i.exec(page)||/background:\s*(#[0-9a-f]{6})/i.exec(page)||[])[1]||'',sb=xml(APP+'Base.lproj/LaunchScreen.storyboard'),col=all(sb,'color')[0],hex=col?'#'+['red','green','blue'].map(k=>Math.round(+col.at[k]*255).toString(16).padStart(2,'0')).join(''):'';
  say(!sb.error&&hex===ground.toLowerCase()&&String(K.backgroundColor).toLowerCase()===hex,'the start screen has the colour the page has while it loads: '+ground,sb.error||JSON.stringify([ground,hex,K.backgroundColor]));
  say(!all(sb,'imageView').length&&!all(sb,'label').length&&!!sb.at&&sb.at.launchScreen==='YES','and nothing else on it: Apple asks for no logo and no words there');}
say(I.UIStatusBarStyle==='UIStatusBarStyleLightContent'&&K.plugins&&K.plugins.SystemBars&&K.plugins.SystemBars.style==='DARK'&&/status-bar-style" content="black-translucent"/.test(page)&&/viewport-fit=cover/.test(page)&&K.ios&&K.ios.contentInset==='never','white time and battery over the app, which fills the whole screen and keeps clear of the edges itself',JSON.stringify([I.UIStatusBarStyle,K.plugins,K.ios]));
{const T=require(path.join(__dirname,'..','store','icon.js')),f='Assets.xcassets/AppIcon.appiconset/',c=json(APP+f+'Contents.json')||{images:[]},same=T.isHis(),b=T.compare(ROOT,/^ios\//).filter(r=>!r.ok);
  say(same.ok&&!b.length&&c.images.length===1&&has(APP+f+c.images[0].filename)&&tc.every(q=>q.buildSettings.ASSETCATALOG_COMPILER_APPICON_NAME==='AppIcon'),'the icon is the app\'s own, his picture (store/icon-source.png), at 1024 by 1024, square and not see-through',same.why+' '+b.map(r=>r.file+' '+r.why).join('; '));}

// 5. Capacitor's settings
const KNOWN={appId:1,appName:1,webDir:1,backgroundColor:1,loggingBehavior:1,zoomEnabled:1,ios:1,plugins:1},KIOS=['path','contentInset','allowsLinkPreview'];
{const odd=Object.keys(K).filter(k=>!KNOWN[k]).concat(Object.keys(K.ios||{}).filter(k=>!KIOS.includes(k)).map(k=>'ios.'+k));say(!odd.length&&K.appId===id&&K.appName===S.name&&K.webDir==='www'&&(K.ios||{}).path==='.'&&K.zoomEnabled===false,'capacitor.config.json has the settings Capacitor 9 knows, and the same name and number',odd.length?none(odd):JSON.stringify(K));}
say(!K.server,'the app is inside: no address of a website stands where the app would be loaded from',JSON.stringify(K.server));
{const p=json('ios/package.json')||{},l=json('ios/package-lock.json')||{packages:{}},want=Object.assign({},p.dependencies,p.devDependencies),v=(k)=>(l.packages['node_modules/'+k]||{}).version;
  const loose=Object.keys(want).filter(k=>!/^\d+\.\d+\.\d+$/.test(want[k])||v(k)!==want[k]),open=Object.entries(l.packages).filter(([k,o])=>k&&!(/^https:\/\/registry\.npmjs\.org\//.test(o.resolved||'')&&/^sha512-/.test(o.integrity||''))).map(([k])=>k);
  say(!loose.length&&['@capacitor/core','@capacitor/ios','@capacitor/cli'].every(k=>want[k]==='9.2.1'),'its parts are held to one version each: '+Object.entries(want).map(([k,x])=>k.replace(/^@capacitor\//,'Capacitor ')+' '+x).join(', '),none(loose));
  say(Object.keys(l.packages).length>100&&!open.length,'and every package they bring ('+(Object.keys(l.packages).length-1)+') to its fingerprint',none(open.slice(0,4)));
  const g=[...new Set([...page.matchAll(/firebasejs\/([\d.]+)\//g)].map(m=>m[1]))];say(g.length===1&&g[0]===want.firebase,'Google\'s sign in files are the version the website uses: '+none(g),none(g)+' and '+want.firebase);}
{const sp=read('ios/App/CapApp-SPM/Package.swift');say(/^\/\/ swift-tools-version: 5\.9\n/.test(sp)&&/\.package\(name: "capacitor-ios", path: "symlinks\/capacitor-ios"\)/.test(sp)&&/\.product\(name: "Capacitor", package: "capacitor-ios"\)/.test(sp)&&of('XCLocalSwiftPackageReference').some(([,o])=>o.relativePath==='CapApp-SPM')&&has('ios/App/CapApp-SPM/Sources/CapApp-SPM/CapApp-SPM.swift'),'the package file is the one Capacitor\'s own sync command writes, and the project uses it');}

// 6. our own plugin: the same calls on both sides
{const s=swift('ShellPlugin.swift'),told=[...s.matchAll(/CAPPluginMethod\(name: "(\w+)", returnType: CAPPluginReturnPromise\)/g)].map(m=>m[1]),made=[...s.matchAll(/@objc func (\w+)\(_ call: CAPPluginCall\)/g)].map(m=>m[1]),js=read('ios/shell/shell.js');
  const asked=['open','google','apple','age'].filter(k=>k==='open'?/p\.open\(\{url/.test(js):k==='age'?/p\.age\(\)/.test(js):new RegExp("kind==='"+k+"'").test(js)&&made.includes(k));
  say(told.length>=2&&told.slice().sort().join()===made.slice().sort().join()&&asked.slice().sort().join()===made.slice().sort().join(),'the plugin tells Capacitor each of its calls, and they are the ones the page makes: '+told.join(', '),JSON.stringify([told,made,asked]));
  say(/@objc\(ShellPlugin\)\s*public class ShellPlugin: CAPPlugin, CAPBridgedPlugin/.test(s)&&/let jsName = "Shell"/.test(s)&&/Plugins\.Shell|c\.Plugins&&c\.Plugins\.Shell/.test(js)&&/class ShellViewController: CAPBridgeViewController[\s\S]*capacitorDidLoad\(\)[\s\S]*registerPluginInstance\(ShellPlugin\(\)\)/.test(swift('CapacitorView.swift'))&&/ShellViewController\(\)/.test(swift('CapacitorView.swift')),'and it is made known to the app\'s one screen under the name the page uses');
  const sides=fs.existsSync(at(APP))?fs.readdirSync(at(APP)).filter(f=>/\.swift$/.test(f)).filter(f=>{const q=swift(f).replace(/"(?:[^"\\\n]|\\.)*"/g,'""');return ['{}','()','[]'].some(b=>q.split(b[0]).length!==q.split(b[1]).length);}):['none'];say(!sides.length,'every bracket in the Swift files is closed',none(sides));
  say(/https:\/\/accounts\.google\.com\/o\/oauth2\/v2\/auth\?/.test(s)&&/https:\/\/oauth2\.googleapis\.com\/token"/.test(s)&&/"code_challenge_method": "S256"/.test(s)&&/ASWebAuthenticationSession\(/.test(s)&&/SFSafariViewController\(/.test(s)&&!/WKWebView|client_secret/.test(s),'Google\'s sign in runs in the phone\'s own sheet, by Google\'s steps for a phone, with no secret in the app');}

// 7. the web part
{const B=require(path.join(__dirname,'build-web.js'));let r=null,e='';try{r=B.page(page);}catch(x){e=x.message;}say(!!r,'the website\'s index.html still has the six places ios/build-web.js changes',e);
  let k=[];try{k=B.kept(at('sw.js'));}catch(x){e=x.message;}const must=['index.html','app.js','lessons.js','stockfish-18-lite-single.js','stockfish-18-lite-single.wasm','privacy.html','terms.html','delete-account.html'].filter(f=>!k.includes(f));
  say(k.length>=12&&!must.length,'everything the web app keeps to open and to work without a network is in the app ('+k.length+' files)',e||'not in it: '+none(must));
  const rd=(/\bREADER_FILE='([\w.-]+)'/.exec(read('chess.jsx')||'')||[])[1];say(!!rd&&k.includes(rd),'the board reader, which the web app fetches at the first photo of a board, is in the app too ('+(rd||'chess.jsx names none')+')',e||'not in it');
  // [WB15, batch 18, B29: the flags were left out, so a player's bar had none; the test build on GitHub's Mac takes only the folders its list names]
  const fl=k.filter(f=>/^flags\/[a-z-]+\.png$/.test(f)),fk=B.flags(read('chess.jsx')||''),lost=fk.filter(f=>!fl.includes(f));say(fk.length>200&&!lost.length&&/\n            \/flags\/\n/.test(read('ios/iphone-test-build.yml')||''),'the flags the app draws beside a player\'s name are in the app too ('+fl.length+' of '+fk.length+'), and the test build on GitHub takes their folder along',lost.length?'not in it: '+none(lost.slice(0,6)):'ios/iphone-test-build.yml does not name /flags/');
  // [HM28, batch 18, B53: his carved icons are files of the app too, named in chess.jsx's table CARVED and kept by the worker]
  const cv=[...((/\nconst CARVED=\{(.*)\};\n/.exec(read('chess.jsx')||'')||[])[1]||'').matchAll(/\['([\w-]+)','#/g)].map(m=>'icons/'+m[1]+'.webp'),noCv=cv.filter(f=>!k.includes(f));say(cv.length>=6&&!noCv.length&&/\n            \/icons\/\n/.test(read('ios/iphone-test-build.yml')||''),'his carved icons are in the app too ('+(cv.length-noCv.length)+' of '+cv.length+'), and the test build on GitHub takes their folder along',noCv.length?'not in it: '+none(noCv.slice(0,6)):'ios/iphone-test-build.yml does not name /icons/');
  // [HM29, batch 18, B57: the carved sets are asked for by the app itself, one set at a time, and no list of the worker names them]
  const st=B.sets(read('chess.jsx')||''),noSt=st.filter(f=>!k.includes(f));say(st.length>=52&&!noSt.length&&k.includes('sets/chips-1.webp')&&/\n            \/sets\/\n/.test(read('ios/iphone-test-build.yml')||''),'the carved sets of Look and feel are in the app too ('+(st.length-noSt.length)+' of '+st.length+' pictures, and the chips), and the test build on GitHub takes their folder along',noSt.length?'not in it: '+none(noSt.slice(0,6)):'ios/iphone-test-build.yml does not name /sets/, or the chips are not in it');
  if((k.absent||[]).length)console.log('     the website\'s worker also names '+k.absent.join(', ')+', which this tree does not have yet: it comes in with the page itself');}
// Google's sign in is on when its number for this app stands in ios/switches.json. Apple's has ONE switch for the website and the apps together, in the website's own page
// (index.html, appleSignIn), which ios/build-web.js reads [WB8, batch 18].
const W=json('ios/switches.json')||{};let APPLE_ON=null;try{APPLE_ON=require(path.join(__dirname,'build-web.js')).page(page).apple;}catch(e){}
say(Object.keys(W).sort().join()==='ageRange,googleClientId'&&typeof W.ageRange==='boolean'&&(W.googleClientId===''||/^\d+-[a-z0-9]+\.apps\.googleusercontent\.com$/.test(W.googleClientId))&&typeof APPLE_ON==='boolean','the switches: signing in with Google is '+(W.googleClientId?'on':'off')+' (ios/switches.json), with Apple '+(APPLE_ON?'on':'off')+' (the website\'s one switch), the age group Apple shares '+(W.ageRange?'on':'off'),JSON.stringify([W,APPLE_ON]));
say((!W.googleClientId||APPLE_ON===true)&&(APPLE_ON!==true||!!W.googleClientId),'inside the iPhone app the two ways to sign in are on together or not at all: Google\'s never without Apple\'s beside it (Apple\'s rule 4.8), Apple\'s never while Google\'s button could not work',JSON.stringify([!!W.googleClientId,APPLE_ON]));
// Sign in with Apple: the app may ask for Apple's sheet, asks in Apple's way, and takes the token back when an account goes
{const e=plist(APP+'App.entitlements'),named=tc.map(c=>c.buildSettings.CODE_SIGN_ENTITLEMENTS),s=swift('ShellPlugin.swift'),a=read('ios/shell/auth.js');
  say(!e.error&&JSON.stringify(e['com.apple.developer.applesignin'])==='["Default"]'&&e['com.apple.developer.declared-age-range']===(W.ageRange?true:undefined)&&Object.keys(e).length===(W.ageRange?2:1)&&named.length===2&&named.every(n=>n==='App/App.entitlements'),'the app may ask for Apple\'s sign in sheet, for the age group exactly as long as its switch is on (WB13), and for nothing else that needs Apple\'s leave (App.entitlements)',e.error||JSON.stringify([e,named]));
  say(/ASAuthorizationAppleIDProvider\(\)\.createRequest\(\)/.test(s)&&/requestedScopes = \[\.fullName, \.email\]/.test(s)&&/request\.nonce = Self\.fingerprint\(nonce\)/.test(s)&&/"idToken": token, "nonce": nonce, "code": code, "name": name/.test(s)&&/ASAuthorizationControllerPresentationContextProviding/.test(s),'Apple\'s sign in is Apple\'s own sheet: it asks for name and email, hands Apple the fingerprint of a word made for this one sign in and the service the word itself');
  say(/accounts:revokeToken\?key=/.test(a)&&/providerId:'apple\.com',tokenType:'3',token:code/.test(a)&&/export async function linkWithPopup\(/.test(a)&&/updateProfile\(r\.user,\{displayName:x\.name\}\)/.test(a),'and the page\'s side of it writes the name into the account once, adds Apple to an account, and takes Apple\'s token back with the phone\'s code when an account is deleted');}

// 8. what the app collects, in Apple's own words
{const p=plist(APP+'PrivacyInfo.xcprivacy'),t=(p.NSPrivacyCollectedDataTypes||[]),TYPES=['Name','EmailAddress','PhoneNumber','PhysicalAddress','OtherUserContactInfo','PaymentInfo','PreciseLocation','CoarseLocation','Contacts','EmailsOrTextMessages','PhotosorVideos','AudioData','GameplayContent','CustomerSupport','OtherUserContent','BrowsingHistory','SearchHistory','UserID','DeviceID','PurchaseHistory','ProductInteraction','CrashData','PerformanceData','OtherDiagnosticData','OtherDataTypes'];
  const odd=t.filter(d=>!TYPES.includes(String(d.NSPrivacyCollectedDataType).replace('NSPrivacyCollectedDataType',''))||typeof d.NSPrivacyCollectedDataTypeLinked!=='boolean'||d.NSPrivacyCollectedDataTypeTracking!==false||!(d.NSPrivacyCollectedDataTypePurposes||[]).every(x=>x==='NSPrivacyCollectedDataTypePurposeAppFunctionality'));
  say(!p.error&&p.NSPrivacyTracking===false&&Array.isArray(p.NSPrivacyTrackingDomains)&&!p.NSPrivacyTrackingDomains.length&&t.length>=5&&!odd.length,'the privacy file names what the app collects in Apple\'s words, all of it to make the app work, none of it to follow people: '+t.map(d=>String(d.NSPrivacyCollectedDataType).replace('NSPrivacyCollectedDataType','')).join(', '),p.error||JSON.stringify(odd));
  say(!/UserDefaults|systemUptime|creationDate|volumeAvailableCapacity|activeInputModes/.test(fs.existsSync(at(APP))?fs.readdirSync(at(APP)).filter(f=>/\.swift$/.test(f)).map(swift).join('\n'):'')&&Array.isArray(p.NSPrivacyAccessedAPITypes)&&!p.NSPrivacyAccessedAPITypes.length,'our own code uses none of the calls Apple wants a reason for (Capacitor\'s part brings its own file)');}

// 9. nothing secret, and nothing that can go to Apple by itself
{const list=(function walk(d){return fs.existsSync(at(d))?fs.readdirSync(at(d),{withFileTypes:true}).flatMap(e=>/^(node_modules|www|build|DerivedData|public|symlinks)$/.test(e.name)?[]:e.isDirectory()?walk(d+'/'+e.name):[d+'/'+e.name]):[];})('ios'),key=list.filter(f=>/\.(p8|p12|cer|pem|key|mobileprovision|provisionprofile|certSigningRequest|ipa)$/i.test(f)||/AuthKey_/.test(f)),ig=read('ios/.gitignore').split('\n');
  say(!key.length&&['*.p8','*.p12','*.cer','*.mobileprovision','node_modules/','www/','App/App/public/','App/Version.xcconfig'].every(k=>ig.includes(k)),'no key and no certificate, and git leaves them out if one is made here',none(key));}
{const w=read('ios/iphone-test-build.yml'),gh='.github/workflows/iphone-test-build.yml',on=/\non:\n((?:  .*\n|\n)+)/.exec(w),runs=(/\n    runs-on: (\S+)/.exec(w)||[])[1];
  say(!!on&&on[1].trim()==='workflow_dispatch:'&&/\npermissions:\n  contents: read\n/.test(w)&&!/secrets\.|github\.token|GITHUB_TOKEN|altool|notarytool|fastlane|testflight|deploy|-exportArchive|curl|wget/i.test(w),'the GitHub workflow starts by hand only, may only read, uses no secret and sends nothing out');
  say(/^(xcode|macos)-\d+$/.test(runs||'')&&/CODE_SIGNING_ALLOWED=NO/.test(w)&&/npm ci --ignore-scripts/.test(w)&&/CAP_TELEMETRY_DISABLED: ["']?1/.test(w)&&(w.match(/uses: (\S+)/g)||[]).length>=2&&(w.match(/uses: (\S+)/g)||[]).every(u=>/uses: actions\/(checkout|setup-node|upload-artifact)@v\d+$/.test(u)),'and runs on one of GitHub\'s free Macs ('+runs+'), builds without signing, runs no package\'s own program, with GitHub\'s own steps only');
  if(has(gh))say(read(gh)===w,'the copy GitHub runs is the same file');else console.log('     .github/workflows/iphone-test-build.yml is not here: the copy beside the project is the one to put there');}
{const old=A.compute(ROOT,S).filter(r=>/^ios\//.test(r.file)&&!r.ok).map(r=>r.file);say(!old.length&&['ios/capacitor.config.json','ios/App/App.xcconfig','ios/steps.html','ios/apple-rules.html'].every(has),'the files made from app-settings.json say what it says',none(old)+': node gates/app-settings.js write');}

const his=[];if(!S.package)his.push('the package name (the test build uses '+STAND_IN+' until then)');if(!W.googleClientId)his.push('the Google client ID for the iPhone app');if(!APPLE_ON)his.push('the Apple account, and with it Sign in with Apple');
console.log(bad?'IPHONE PROJECT: '+bad+' of '+n+' rules fail':'IPHONE PROJECT: all '+n+' rules hold.'+(his.length?' Still Kunal\'s: '+his.join('; '):''));process.exitCode=bad?1:0;
