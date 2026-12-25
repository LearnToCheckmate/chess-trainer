#!/usr/bin/env node
// android/check.js - THE GOOGLE PLAY PROJECT AGAINST BUBBLEWRAP'S OWN RULES, with no network and nothing installed.
// [WB5, batch 18 #557, builder seat B16; jobs/google-play-project-ready-to-build-2026-12-23]
//
//   node android/check.js            every rule, one line each; exit 1 when one fails; what is still Kunal's to fill in comes last and is no failure
//   node android/check.js --root <dir>   the same for another copy of the repository (the tests)
//
// WHERE THE RULES COME FROM, all read 23 Dec 2026. Bubblewrap 1.28.1's own source, github.com/GoogleChromeLabs/bubblewrap: TwaManifest.ts (validate, the
// lists of values, 512 and 96 points), ShortcutInfo.ts, util.ts (validatePackageId, escapeGradleString), cli init.ts and inputHelpers.ts (the lengths and
// forms it asks for), TwaGenerator.ts (the files and sizes it makes), template_project (what each file says). Google's library for this kind of app,
// androidbrowserhelper 2.8.0, LauncherActivityMetadata.java (the settings it reads). developer.android.com: the target level Google Play asks for,
// adaptive icons, shortcuts, the ownership file, the new rules for phones that fold (the blog of November 2026). The one check that is not here: that it builds. That needs Google's tools, which this computer may not
// fetch; the workflow android-test-build.yml does it.
'use strict';
const fs=require('fs'),path=require('path');
const a=process.argv.indexOf('--root');const ROOT=a>0?path.resolve(process.argv[a+1]):path.resolve(__dirname,'..');
const at=(f)=>path.join(ROOT,f),has=(f)=>fs.existsSync(at(f)),read=(f)=>{try{return fs.readFileSync(at(f),'utf8');}catch(e){return '';}};
let bad=0,n=0;const say=(ok,what,detail)=>{n++;if(!ok)bad++;console.log((ok?'ok   ':'NO   ')+what+(ok||detail===undefined?'':'  ['+detail+']'));};
const none=(l)=>l.length?l.join(', '):'none';

// ── A SMALL XML READER: elements with their attributes, or an error with its place ─────────────────────────────
function xml(f){const t=read(f);if(!t)return {error:'missing'};let i=0;const top={tag:'',at:{},kids:[],text:''},open=[top];const fail=(m)=>({error:m+' (line '+t.slice(0,i).split('\n').length+')'});
  while(i<t.length){const c=t.indexOf('<',i);const words=t.slice(i,c<0?t.length:c);open[open.length-1].text+=words;if(c<0)break;i=c;
    if(t.startsWith('<!--',i)){const e=t.indexOf('-->',i);if(e<0||t.slice(i+4,e).includes('--'))return fail('a comment that is not closed, or has -- in it');i=e+3;continue;}
    if(t.startsWith('<?',i)){if(i!==0)return fail('<?xml is not the first thing in the file');i=t.indexOf('?>',i)+2;continue;}
    const m=/^<(\/?)([\w:-]+)((?:\s+[\w:-]+="[^"<]*")*)\s*(\/?)>/.exec(t.slice(i));if(!m)return fail('not well formed');
    if(m[1]){const e=open.pop();if(e.tag!==m[2])return fail('</'+m[2]+'> closes <'+e.tag+'>');}
    else{const at={};for(const x of m[3].matchAll(/([\w:-]+)="([^"]*)"/g)){if(x[1] in at)return fail(x[1]+' twice');if(/&(?!amp;|lt;|gt;|quot;|apos;|#)/.test(x[2]))return fail('a bare &');at[x[1]]=x[2];}
      const e={tag:m[2],at,kids:[],text:''};open[open.length-1].kids.push(e);if(!m[4])open.push(e);}
    i+=m[0].length;}
  if(open.length!==1)return fail('<'+open[open.length-1].tag+'> is not closed');return top.kids.length===1?top.kids[0]:fail(top.kids.length+' outer elements');}
const all=(e,tag)=>e&&e.kids?e.kids.flatMap(k=>(k.tag===tag||tag==='*'?[k]:[]).concat(all(k,tag))):[];

// ── THE VALUES ─────────────────────────────────────────────────────────────────────────────────────────────────
const RES='android/app/src/main/res/';
let m={};try{m=JSON.parse(read('android/twa-manifest.json'));}catch(e){}
const A=require(path.join(__dirname,'..','gates','app-settings.js'));let S={},V={};try{S=A.read(at('app-settings.json'));V=A.values(S);}catch(e){say(false,'app-settings.json can be read',e.message);}
const web=(()=>{try{return JSON.parse(read('manifest.webmanifest'));}catch(e){return {};}})();
const gradle=read('android/app/build.gradle');
const STAND_IN='com.example.app';

// 1. twa-manifest.json, by the rules Bubblewrap puts to it
const JAVA=('abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new '
  +'package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while').split(' ');
const packageOk=(p)=>typeof p==='string'&&p.split('.').length>=2&&p.split('.').every(s=>/^[a-zA-Z][A-Za-z0-9_]*$/.test(s)&&!JAVA.includes(s));
const words=(s,min,max)=>typeof s==='string'&&s.trim().length>=min&&s.trim().length<=max;
const whole=(u)=>{try{const x=new URL(u);return x.protocol==='https:'?x:null;}catch(e){return null;}};
const DISPLAY=['standalone','minimal-ui','fullscreen','fullscreen-sticky','browser'],TURN=['default','any','natural','landscape','portrait','portrait-primary','portrait-secondary','landscape-primary','landscape-secondary'];
const missing=['host','name','startUrl','iconUrl'].filter(k=>!words(m[k],1,1e9));
say(!missing.length,'Bubblewrap accepts the file: host, name, startUrl and iconUrl are there','empty: '+none(missing));
say(packageOk(m.packageId),'the package name is one Android takes (two parts or more, letters, digits and _, no word of Java): '+m.packageId,m.packageId);
// The word under the icon: Bubblewrap's own question takes 12 letters at most (cli init.ts, createValidateString(1, 12)) and cuts a name to 12 when it makes one up (TwaManifest.ts,
// SHORT_NAME_MAX_SIZE). Its build reads no length, and Android has no limit of its own, so a longer word builds; a phone's Home screen may cut it. His answer 321 of 24 Dec 2026:
// the word under the icon is a short name of its own, for the whole name does not fit there. So 12 is said here and stops nothing; 50, Bubblewrap's length for a name, does.
say(words(m.name,1,50)&&words(m.launcherName,1,50),'the name and the word under the icon fit Bubblewrap\'s 50 letters: "'+m.name+'", "'+m.launcherName+'"',[m.name,m.launcherName].map(x=>String(x).length).join(' and '));
if(words(m.launcherName,13,50))console.log('     the word under the icon has '+m.launcherName.trim().length+' letters: Bubblewrap\'s own question takes 12 at most, and a phone may cut a longer one');
say(Number.isInteger(m.appVersionCode)&&m.appVersionCode>=1&&words(m.appVersion,1,50),'the version is a whole number, and a text people see: '+m.appVersionCode+', "'+m.appVersion+'"');
say(DISPLAY.includes(m.display)&&TURN.includes(m.orientation)&&['customtabs','webview'].includes(m.fallbackType)&&m.minSdkVersion>=24,'display, orientation, fallback and oldest Android are ones it knows: '+[m.display,m.orientation,m.fallbackType,'level '+m.minSdkVersion].join(', '));
const COLOURS=['themeColor','themeColorDark','navigationColor','navigationColorDark','navigationDividerColor','navigationDividerColorDark','backgroundColor'];
say(COLOURS.every(k=>/^#[0-9A-F]{6}$/.test(m[k])),'its seven colours are colours',COLOURS.filter(k=>!/^#[0-9A-F]{6}$/.test(m[k])).join(', '));
const s4=Array.isArray(m.shortcuts)?m.shortcuts:[];
say(s4.length>0&&s4.length<=4&&s4.every(s=>words(s.name,1,25)&&words(s.shortName,1,10)&&whole(s.url)&&(s.chosenIconUrl||s.chosenMonochromeIconUrl)),'the entries of a long press: four at most, a name of 25 letters at most and a short one of 10, an address and a picture each: '+s4.map(s=>s.shortName).join(', '),JSON.stringify(s4.map(s=>[s.name,s.shortName])));
const prints=(l)=>Array.isArray(l)&&l.every(f=>/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test((f&&f.value)||''));
say(prints(m.fingerprints)&&m.signingKey&&words(m.signingKey.path,6,200)&&words(m.signingKey.alias,1,50),'the two fields about signing have the form it asks for, and hold no key and no password');

// 2. the same values as everywhere else
const scope=whole(m.fullScopeUrl);
// the address is the NEXT one: the app comes into the store after the website has moved (gates/app-settings.js, THE THREE ADDRESSES)
say(m.host===V.nextDomain&&m.startUrl===V.nextPath&&m.fullScopeUrl===V.nextAddress&&m.webManifestUrl===V.nextAddress+'manifest.webmanifest'&&m.name===S.name&&m.launcherName===S.shortName&&m.packageId===(S.package||STAND_IN),
  'name, address and package name are the ones of app-settings.json',JSON.stringify([m.host,m.startUrl,m.name,m.launcherName,m.packageId]));
say(m.themeColor===String(web.theme_color).toUpperCase()&&m.backgroundColor===String(web.background_color).toUpperCase()&&m.display===web.display&&m.orientation===web.orientation,'colours, display and orientation are the ones of the app\'s own manifest.webmanifest',JSON.stringify([web.theme_color,web.background_color,web.display,web.orientation]));
say(s4.every(s=>scope&&s.url.startsWith(m.fullScopeUrl)),'every entry opens a place inside the app\'s own address',s4.map(s=>s.url).join(', '));

// 3. the files Bubblewrap makes, and the ones left out on purpose
const D=['mdpi','hdpi','xhdpi','xxhdpi','xxxhdpi'];
const FILES=['settings.gradle','gradle.properties','build.gradle','gradle/wrapper/gradle-wrapper.properties','app/build.gradle','app/src/main/AndroidManifest.xml','app/src/main/java/app/twa/LauncherActivity.java','app/src/main/java/app/twa/Application.java','app/src/main/java/app/twa/DelegationService.java',
  ...['values/colors.xml','values/strings.xml','xml/filepaths.xml','xml/shortcuts.xml','mipmap-anydpi-v26/ic_launcher.xml','drawable-anydpi/shortcut_legacy_background.xml',...D.map(d=>'mipmap-'+d+'/ic_launcher.png'),...D.map(d=>'drawable-'+d+'/splash.png'),
    ...s4.flatMap((s,i)=>['drawable-anydpi/shortcut_'+i+'.xml','drawable-anydpi-v26/shortcut_'+i+'.xml','drawable/shortcut_'+i+'_monochrome.xml'])].map(f=>'app/src/main/res/'+f),'store_icon.png'];
const gone=FILES.filter(f=>!has('android/'+f));
say(!gone.length,'every file Bubblewrap makes for these values is there ('+FILES.length+')',none(gone));
console.log('     left out on purpose: gradlew, gradlew.bat and gradle-wrapper.jar (a program from the network; the workflow and Android Studio fetch Gradle themselves from the version named in gradle-wrapper.properties); ic_maskable (the icon is in layers instead); the notification icon (the app sends none)');
const I=require(path.join(__dirname,'..','store','icon.js'));const same=I.isHis(),drawn=I.compare(ROOT,/^android\//).filter(r=>!r.ok);
say(same.ok,'the pictures are made from the app\'s own icon, his picture (store/icon-source.png)',same.why);
say(!drawn.length,'every picture is at its size and as store/icon.js draws it',drawn.map(r=>r.file+' '+r.why).join('; '));
// how far the piece reaches from the middle of a picture, and how tall it is, read off the picture's own points. In the layer the shade under the foot is black and never quite solid; on the red
// the piece is whatever has green in it (the red has 2 of 255)
const reach=(f)=>{const p=I.readPng(fs.readFileSync(at(f))),m=p.w/2;let far=0,top=p.h,foot=0;for(let y=0;y<p.h;y++)for(let x=0;x<p.w;x++){const i=(y*p.w+x)*p.n;if(p.n===4?!(p.px[i+3]>127&&(p.px[i+3]>240||p.px[i]>12)):p.px[i+1]<=24)continue;
    far=Math.max(far,Math.hypot(Math.max(Math.abs(x-m),Math.abs(x+1-m)),Math.max(Math.abs(y-m),Math.abs(y+1-m))));top=Math.min(top,y);foot=y+1;}return {w:p.w,far,tall:foot-top};};
{const r=reach(RES+'drawable-xxxhdpi/ic_launcher_foreground.png'),k=108/r.w;
  say(r.far*k<=33&&r.tall*k>=48,'the icon\'s piece is 48 tall or more and inside the middle circle of 66 that no phone cuts (it is '+(r.tall*k).toFixed(1)+' tall and reaches '+(r.far*k).toFixed(1)+' of 33)');
  const f='icon-maskable-512.png',w=has(f)?reach(f):{far:1e9,tall:0};say(w.far<=512*0.4&&w.tall>=300,'the icon for a phone that cuts its own shape ("maskable") can be cut to any: its piece reaches '+w.far.toFixed(0)+' of the 205 points that are never cut, and is '+w.tall+' tall');}
{const file=(u)=>u&&String(u).startsWith(V.nextAddress)?String(u).slice(V.nextAddress.length):null,wide=(f)=>{const p=I.readPng(fs.readFileSync(at(f)));return p.w>=512&&p.h>=512;};
  const icons=[m.iconUrl,m.maskableIconUrl].map(file);say(icons.every(f=>f&&has(f)&&wide(f))&&icons[0]==='icon-512.png'&&icons[1]==='icon-maskable-512.png','the two icon addresses are files of the app, 512 points or more: the icon whole, and the one that can be cut to any shape',JSON.stringify([m.iconUrl,m.maskableIconUrl]));
  const pics=s4.map(s=>file(s.chosenMonochromeIconUrl||s.chosenIconUrl));say(pics.every(f=>f&&has(f)&&I.readPng(fs.readFileSync(at(f))).w>=96),'the four entries\' pictures are files here, 96 points or more',none(pics.filter(f=>!f||!has(f))));}

// 4. what the files say
const X={};for(const f of FILES.filter(f=>/\.xml$/.test(f)).concat(['background','monochrome'].map(k=>'app/src/main/res/drawable/ic_launcher_'+k+'.xml')))X[f]=xml('android/'+f);
const broken=Object.keys(X).filter(f=>X[f].error).map(f=>f+': '+X[f].error);
say(!broken.length,'every XML file is well formed ('+Object.keys(X).length+')',broken.join('; '));
// every @thing/name used is made somewhere: a file, a line of a values file, or a resValue line of build.gradle
{const made=new Set();for(const f of (function walk(d){return fs.existsSync(at(d))?fs.readdirSync(at(d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d+'/'+e.name):[d+'/'+e.name]):[];})('android/app/src/main/res')){const q=/\/res\/(\w+)[^/]*\/([\w]+)\.(xml|png)$/.exec(f);if(q&&q[1]!=='values')made.add(q[1]+'/'+q[2]);}
  for(const f of ['values/colors.xml','values/strings.xml'])for(const e of (X['app/src/main/res/'+f]||{}).kids||[])made.add(e.tag+'/'+e.at.name);
  for(const r of gradle.matchAll(/resValue '(\w+)', '(\w+)'(?: \+ (i))?/g)){if(r[3])s4.forEach((s,i)=>made.add(r[1]+'/'+r[2]+i));else made.add(r[1]+'/'+r[2]);}
  const used=new Set();const look=(e)=>{for(const v of Object.values(e.at||{})){const q=/^@(\w+)\/(\w+)$/.exec(v);if(q)used.add(q[1]+'/'+q[2]);}for(const k of e.kids||[])look(k);};for(const f in X)look(X[f]);
  const lost=[...used].filter(u=>!made.has(u)),idle=[...made].filter(u=>!used.has(u));
  say(!lost.length&&used.size>20,'everything a file points at is made somewhere ('+used.size+' names)',none(lost));
  say(!idle.length,'and nothing is made that no file uses',none(idle));}
// the Android manifest: each entry Bubblewrap's template writes for these values, by its place and its attributes
{const app=(X['app/src/main/AndroidManifest.xml'].kids||[])[0]||{at:{},kids:[]};const N='android:name',T='android.support.customtabs.trusted.';const find=(e,tag,name)=>(e.kids||[]).find(k=>k.tag===tag&&k.at[N]===name);
  const meta=(e,name,key,val)=>{const k=find(e||{},'meta-data',name);return !!k&&k.at['android:'+key]===val;};
  const act=find(app,'activity','.LauncherActivity'),clear=find(app,'activity','com.google.androidbrowserhelper.trusted.ManageDataLauncherActivity'),svc=find(app,'service','.DelegationService'),files=find(app,'provider','androidx.core.content.FileProvider');
  const WANT=[['the app\'s name, icon and theme',app.at[N]==='.Application'&&app.at['android:icon']==='@mipmap/ic_launcher'&&app.at['android:label']==='@string/appName'&&app.at['android:theme']==='@android:style/Theme.Translucent.NoTitleBar'],
    ['the promise to the website',meta(app,'asset_statements','resource','@string/assetStatements')],['the web manifest',meta(app,'web_manifest_url','value','@string/webManifestUrl')],['who made it',meta(app,'twa_generator','value','@string/generatorApp')],
    ['the start address',meta(act,T+'DEFAULT_URL','value','@string/launchUrl')],['the colours',meta(act,T+'STATUS_BAR_COLOR','resource','@color/colorPrimary')&&meta(act,T+'STATUS_BAR_COLOR_DARK','resource','@color/colorPrimaryDark')&&meta(act,T+'NAVIGATION_BAR_COLOR','resource','@color/navigationColor')&&meta(act,T+'NAVIGATION_BAR_COLOR_DARK','resource','@color/navigationColorDark')&&meta(act,'androix.browser.trusted.NAVIGATION_BAR_DIVIDER_COLOR','resource','@color/navigationDividerColor')&&meta(act,'androix.browser.trusted.NAVIGATION_BAR_DIVIDER_COLOR_DARK','resource','@color/navigationDividerColorDark')],
    ['the start screen',meta(act,T+'SPLASH_IMAGE_DRAWABLE','resource','@drawable/splash')&&meta(act,T+'SPLASH_SCREEN_BACKGROUND_COLOR','resource','@color/backgroundColor')&&meta(act,T+'SPLASH_SCREEN_FADE_OUT_DURATION','value','@integer/splashScreenFadeOutDuration')&&meta(act,T+'FILE_PROVIDER_AUTHORITY','value','@string/providerAuthority')],
    ['the entries of a long press',meta(act,'android.app.shortcuts','resource','@xml/shortcuts')],['the fallback and the direction',meta(act,T+'FALLBACK_STRATEGY','value','@string/fallbackType')&&meta(act,T+'SCREEN_ORIENTATION','value','@string/orientation')],
    ['the icon that starts it',!!act&&act.at['android:exported']==='true'&&act.kids.some(k=>k.tag==='intent-filter'&&find(k,'action','android.intent.action.MAIN')&&find(k,'category','android.intent.category.LAUNCHER'))],
    ['links to the app open it',!!act&&act.kids.some(k=>k.tag==='intent-filter'&&k.at['android:autoVerify']==='true'&&find(k,'action','android.intent.action.VIEW')&&find(k,'category','android.intent.category.BROWSABLE')&&find(k,'category','android.intent.category.DEFAULT')&&all(k,'data').some(d=>d.at['android:host']==='@string/hostName'&&d.at['android:scheme']==='https'&&d.at['android:pathPrefix']==='${scopePath}'))],
    ['clearing its storage',m.enableSiteSettingsShortcut===!!clear&&(!clear||app.at['android:manageSpaceActivity']===clear.at[N]&&clear.at['android:exported']==='false'&&meta(clear,T+'MANAGE_SPACE_URL','value','@string/launchUrl'))],
    ['the two helper screens',!!find(app,'activity','com.google.androidbrowserhelper.trusted.FocusActivity')&&!!find(app,'activity','com.google.androidbrowserhelper.trusted.WebViewFallbackActivity')],
    ['the start screen\'s file',!!files&&files.at['android:authorities']==='@string/providerAuthority'&&files.at['android:exported']==='false'&&files.at['android:grantUriPermissions']==='true'&&meta(files,'android.support.FILE_PROVIDER_PATHS','resource','@xml/filepaths')],
    ['the notifications part, off with them',!!svc&&svc.at['android:enabled']==='@bool/enableNotification'&&svc.at['android:exported']==='@bool/enableNotification'&&!m.enableNotifications]];
  const no=WANT.filter(w=>!w[1]).map(w=>w[0]);say(!no.length,'the Android manifest has every entry Bubblewrap\'s template writes for these values ('+WANT.length+' groups)',none(no));
  const lock=all(X['app/src/main/AndroidManifest.xml'],'*').flatMap(e=>Object.keys(e.at).filter(k=>/screenOrientation|AspectRatio/.test(k)||(k==='android:resizeableActivity'&&e.at[k]!=='true')).map(k=>e.tag+' '+k));
  say(!lock.length&&m.orientation==='any'&&/setRequestedOrientation\(ActivityInfo\.SCREEN_ORIENTATION_UNSPECIFIED\)/.test(read('android/app/src/main/java/app/twa/LauncherActivity.java')),'the app turns and changes its size with the screen: nothing locks it, as Google Play asks from April 2027 for phones that fold',none(lock)+', '+m.orientation);
  const ask=all(X['app/src/main/AndroidManifest.xml'],'uses-permission').map(e=>e.at[N]);say(!ask.length,'the app asks the phone for no permission of its own',none(ask));
  const KNOWN=['DEFAULT_URL','STATUS_BAR_COLOR','STATUS_BAR_COLOR_DARK','NAVIGATION_BAR_COLOR','NAVIGATION_BAR_COLOR_DARK','SPLASH_IMAGE_DRAWABLE','SPLASH_SCREEN_BACKGROUND_COLOR','SPLASH_SCREEN_FADE_OUT_DURATION','FILE_PROVIDER_AUTHORITY','METADATA_SHARE_TARGET','ADDITIONAL_TRUSTED_ORIGINS','FALLBACK_STRATEGY','DISPLAY_MODE','DISPLAY_OVERRIDE','SCREEN_ORIENTATION','FILE_HANDLING_ACTION_URL','LAUNCH_HANDLER_CLIENT_MODE'].map(k=>T+k).concat(['androix.browser.trusted.NAVIGATION_BAR_DIVIDER_COLOR','androix.browser.trusted.NAVIGATION_BAR_DIVIDER_COLOR_DARK','android.app.shortcuts']);
  const odd=((act||{}).kids||[]).filter(k=>k.tag==='meta-data'&&!KNOWN.includes(k.at[N])).map(k=>k.at[N]);say(!odd.length,'every setting of the start screen is one Google\'s library reads',none(odd));}
{const st=all(X['app/src/main/res/values/strings.xml'],'string').find(e=>e.at.name==='assetStatements');let d=null;try{d=JSON.parse(st.text.replace(/\\"/g,'"'));}catch(e){}
  say(!!d&&d.length===1&&d[0].relation[0]==='delegate_permission/common.handle_all_urls'&&d[0].target.namespace==='web'&&d[0].target.site==='https://'+m.host,'the app\'s half of the ownership promise names the website',st&&st.text.replace(/\s+/g,' '));}
{const e=X['app/src/main/res/xml/shortcuts.xml'],l=e.kids||[];
  say(l.length===s4.length&&l.every((k,i)=>{const t=(k.kids||[]).find(x=>x.tag==='intent');return k.at['android:icon']==='@drawable/shortcut_'+i&&k.at['android:shortcutShortLabel']==='@string/shortcut_short_name_'+i&&k.at['android:shortcutLongLabel']==='@string/shortcut_name_'+i&&t&&t.at['android:data']===s4[i].url&&t.at['android:targetPackage']===m.packageId&&t.at['android:targetClass']==='app.twa.LauncherActivity'&&t.at['android:action'];}),
    'the entries of a long press are the ones of twa-manifest.json, each opening its own address',l.map(k=>JSON.stringify((k.kids[0]||{at:{}}).at)).join(' '));}
{const own=/namespace '([\w.]+)'/.exec(gradle)||[],no=['LauncherActivity','Application','DelegationService'].filter(c=>{const j=read('android/app/src/main/java/app/twa/'+c+'.java').replace(/\/\*[\s\S]*?\*\/|\/\/.*/g,'');return !(new RegExp('^\\s*package '+own[1]+';')).test(j)||!(new RegExp('public class '+c+' extends (android\\.app\\.|com\\.google\\.androidbrowserhelper\\.trusted\\.)'+c+' \\{')).test(j)||(j.match(/\{/g)||[]).length!==(j.match(/\}/g)||[]).length;});
  say(own[1]==='app.twa'&&!no.length,'the three classes stand in the project\'s own package and extend Google\'s',none(no));}
{const num=(k)=>+(new RegExp('\\b'+k+' (\\d+)').exec(gradle)||[])[1],lib=/androidbrowserhelper:androidbrowserhelper:([\d.]+)'/.exec(gradle),tool=/com\.android\.tools\.build:gradle:([\d.]+)'/.exec(read('android/build.gradle')),g=/gradle-([\d.]+)-bin\.zip/.exec(read('android/gradle/wrapper/gradle-wrapper.properties'));
  say(num('targetSdk')>=36&&num('compileSdk')>=num('targetSdk')&&m.minSdkVersion<num('targetSdk'),'it is made for Android 16, level 36, which Google Play has asked of every new app since 31 Aug 2026',num('compileSdk')+'/'+num('targetSdk'));
  say(!!lib&&lib[1]==='2.8.0'&&!!tool&&tool[1]==='8.9.1'&&!!g&&g[1]==='8.11.1','Google\'s library and the two build tools are the versions Bubblewrap 1.28.1 uses',[lib&&lib[1],tool&&tool[1],g&&g[1]].join(', '));
  say(/new JsonSlurper\(\)\.parse\(rootProject\.file\('twa-manifest\.json'\)\)/.test(gradle)&&/applicationId twa\.packageId/.test(gradle)&&!/https:\/\/|com\.example/.test(gradle.replace(/\/\/.*/g,'').replace(/'https:\/\/' \+ twa\.host/,'')),'build.gradle takes every value from twa-manifest.json and types none itself');}

// 5. nothing secret, and nothing that can go to a store by itself
{const list=(function walk(d){return fs.readdirSync(at(d),{withFileTypes:true}).flatMap(e=>/^(build|\.gradle|\.idea)$/.test(e.name)?[]:e.isDirectory()?walk(d+'/'+e.name):[d+'/'+e.name]);})('android'),key=list.filter(f=>/\.(keystore|jks|p12|pem|key|aab|apk)$/i.test(f)||/service-account/i.test(f));
  const ig=read('android/.gitignore');say(!key.length&&['*.keystore','*.jks','*.p12'].every(k=>ig.split('\n').includes(k))&&!/signingConfig|storePassword|keyPassword/.test(gradle+read('android/build.gradle')),'no key, no password, and git leaves a key out if one is made here',none(key));}
{let j=null;try{j=JSON.parse(read('android/assetlinks.json'));}catch(e){}const t=j&&j.length===1&&j[0].target,c=t&&t.sha256_cert_fingerprints;const open=c&&c.length===1&&/^\[the code from the Play Console/.test(c[0]);
  say(!!t&&j[0].relation[0]==='delegate_permission/common.handle_all_urls'&&t.namespace==='android_app'&&t.package_name===m.packageId&&(open||(c.length&&prints(c.map(value=>({value}))))),'the ownership file for the website has the form Google asks for',read('android/assetlinks.json').replace(/\s+/g,' '));
  const w=read('android/android-test-build.yml'),gh='.github/workflows/android-test-build.yml';const on=/\non:\n((?:  .*\n|\n)+)/.exec(w);
  say(!!on&&on[1].trim()==='workflow_dispatch:'&&/\npermissions:\n  contents: read\n/.test(w)&&!/secrets\.|github\.token|GITHUB_TOKEN|bubblewrap play|fastlane|gcloud|curl|wget/.test(w),'the GitHub workflow starts by hand only, may only read, uses no secret and sends nothing out');
  say(new RegExp("gradle-version: '"+((/gradle-([\d.]+)-bin/.exec(read('android/gradle/wrapper/gradle-wrapper.properties'))||[])[1]||'?').replace(/\./g,'\\.')+"'").test(w)&&/bundleRelease assembleDebug/.test(w)&&(w.match(/uses: (\S+)/g)||[]).every(u=>/uses: (actions\/(checkout|setup-java|upload-artifact)|gradle\/actions\/setup-gradle)@v\d+$/.test(u)),'and builds with the project\'s own Gradle version, with GitHub\'s and Gradle\'s own steps only');
  if(has(gh))say(read(gh)===w,'the copy GitHub runs is the same file');else console.log('     .github/workflows/android-test-build.yml is not here: the copy beside the project is the one to put there');}
{const old=A.compute(ROOT,S).filter(r=>/^android\//.test(r.file)&&!r.ok).map(r=>r.file);say(!old.length,'the files made from app-settings.json say what it says',none(old)+': node gates/app-settings.js write');}

const his=[];if(!S.package)his.push('the package name (the test build uses '+STAND_IN+' until then)');if(/"\[the code from the Play Console/.test(read('android/assetlinks.json')))his.push('the code of the signing key, which the Play Console shows after the first upload');
console.log(bad?'ANDROID PROJECT: '+bad+' of '+n+' rules fail':'ANDROID PROJECT: all '+n+' rules hold'+(his.length?'. Still Kunal\'s: '+his.join('; '):''));
if(bad)process.exitCode=1;
