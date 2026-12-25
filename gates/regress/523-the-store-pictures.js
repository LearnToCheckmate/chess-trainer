'use strict';
// gates/regress/523-the-store-pictures.js - ONE COMMAND MAKES EVERY PICTURE THE TWO STORES ASK FOR, AT THEIR SIZES, WITH NO REAL PERSON IN ONE. TC-WB10a..m.
//
// WHY [batch 18 #557 B3, WB10; jobs/store-pictures-made-by-script-2026-12-23; his question 217 (the website, then Google Play, then the App Store); his answer 298 A: the
// pictures take the front page's dark look and its headline; US-R336]: a store page is pictures first, and they are made again after every change to a screen, a new name
// or a new icon. So they are not drawn by hand: node store/pictures.js makes them from the app itself, and this gate runs that command for a part of them on every run.
//
// THE FILES, in plain Node (CT_G523_ONLY=files runs these alone):
//  TC-WB10a store/sizes.json: every set's picture is its screen times its fineness, every Google picture is inside the sides and the shape the list says Google takes, the
//           banner is 1024 by 500 and the two icons 512 and 1024. The sizes were read on the stores' own pages; the list names the pages and the day.
//  TC-WB10b the lines over the pictures (store/words.json, job WB11's, the list "pictures"): one for each of the seven screens, 34 letters at most.
//  TC-WB10c the share picture's page says the front page's headline, so a shared link, the stores and the front page say one thing; and the command reads that headline from
//           the front page and the name from app-settings.json: neither is typed in store/pictures.js.
//  TC-WB10k the command draws with the machine's own letters (gates/drive/drawing.js takes the harness's pinned ones off), and no gate requires that file: a gate that did
//           would measure in the wrong letters and not say so.
//  TC-WB10l a picture that does not come stops the command with the picture's name and the exit code 1: store/pictures.js, site/pictures.js and store/forms/draw.js, each run
//           here with a page that answers nothing in place of the browser's (that is what a screen which never comes to rest does), after one second in place of the minute.
//  TC-WB10m the minute is each picture's own: three pictures that together take longer than the limit are not stopped, and nothing is stopped after the last one.
//  TC-WB10d pictures kept in store/pictures/: each is the file the list names, as large as its set says, with no see-through, light enough, made for today's name, and no real
//           person's name stood on its screen. NONE KEPT IS A CHECK, NOT A NOTE [#557 B36, 24 Dec 2026]: it was said in a note, so a store page with no pictures at all was green. The
//           day they are due is the day "seller", the company, is filled in app-settings.json, and not "package", which stands since 8:17pm ET on 24 Dec 2026: nothing goes to a store
//           before the company exists, and the pictures are never committed (.gitignore), so until then a checkout without them is right. While "seller" is empty none are due, and a file
//           that lies there without the list is a red; from the day it is filled, none kept is a red. Those this run makes are checked by j.
// THE COMMAND ITSELF, run here into a folder of its own (a real browser; CT_G523_WORDS=<file> gives other lines than WB11's store/words.json; without any, e and f are red with
// the reason and the icons and the banner, which need no line, are made and read all the same). In parts for a short run: CT_G523_ONLY=files,phone,ipad,icons,banner,review, one or more; j reads
// whatever the parts have made:
//  TC-WB10e DENOMINATOR an Android phone's puzzle and lesson: the command ends with 0 and writes two pictures of 1080 by 1920, JPEG, each with its line, the words of its
//           screen, today's name and the build in the list.
//  TC-WB10f an iPad's puzzle: 2064 by 2752.
//  TC-WB10g the icons: 512 by 512 with four numbers a point (Google's 32-bit) and under 1,024 KB; 1024 by 1024 with three (Apple takes no see-through); each the same
//           picture, point by point, as the icon the store app itself has (android/store_icon.png, ios/.../AppIcon-512@2x.png), so a store page and its app show one icon.
//  TC-WB10h the banner: 1024 by 500, JPEG, and its line is today's name and the front page's headline; since WB17 (batch 18, B58) it is his own picture of question 335 and these are the only
//           words on it (gate 636 holds that nothing of it is cut and that the words read).
//  TC-WB10i no real person's name stood on any screen that was drawn (an opening's name is a word of chess, not a person: showcase.js, realIn), the example players stand
//           on the review picture, and where the line over it says a move was brilliant, that move is marked Brilliant on the screen. (Until WB17 the banner showed that screen and was read
//           for it; an Android phone's review picture is drawn for it now, which is the picture the line stands over.)
//  TC-WB10j every picture this run made is the file its list names, as large as its set says, of the right kind and made for today's name.
// THE ENGINE BRANCH: the review picture shows a reviewed game, so its run reviews the example game once (the review driver's kept analysis is used when there is one).
// KNOW ITS LIMIT: it reads sizes, kinds and the words the command saw on each screen; whether a picture LOOKS right is his to say (the examples under claude/agents/shots/).
// The five sets not made here (the large iPhone, the two tablets, the folding phones) are made by the same lines of the same command with other numbers. What a store
// decides when it looks at a picture is the store's.
// CONTROL-RECORD: 126a6279 2026-12-24 total=4 red=1 scope=env:CT_G523_ONLY=files how=the break 523-the-banner-has-a-headline-of-its-own (the command types a headline in place of reading the front page's): TC-WB10c red, the other three green; and the break 523-a-set-says-the-wrong-size: TC-WB10a red, the other three green. The lines that run the command, and the third break, are the pairs run's.
// CONTROL-RECORD: 722a2356 2026-12-24 total=6 red=2 scope=env:CT_G523_ONLY=files how=the break 523-one-minute-for-the-whole-command (the minute is begun once and never again): TC-WB10l names "ipad, opening the app" in place of the puzzle and TC-WB10m stops at the first of three pictures that all come; the other four green.
// CONTROL-RECORD: 5ec97794 2026-12-24 total=7 red=1 scope=env:CT_G523_ONLY=files how=#557 B36 (batch 18), after the final reading of the tests: gates/pairs/jobs/store-pictures-made-by-script-2026-12-23.json, break the-company-is-there-and-no-pictures-are-kept: app-settings.json names the company and store/pictures/ holds nothing - red: TC-WB10d; the tree as it stands 7 of 7 in the same scope
// CONTROL-RECORD: 7a98bf13 2026-12-25 total=6 red=1 scope=env:CT_G523_ONLY=files how=the break 523-the-banner-has-a-headline-of-its-own, again since the banner is his own picture (WB17): TC-WB10c red, the other five green; and 523-a-set-says-the-wrong-size: TC-WB10a red, the other five green.
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),crypto=require('crypto');const L=require('../lib');const A=require('../app-settings'),W=require('../drive/showcase'),I=require('../../store/icon');
const ROOT=L.ROOT,STORE=path.join(ROOT,'store'),ONLY=process.env.CT_G523_ONLY||'',PARTS=['files','phone','ipad','icons','banner','review'],on=(k)=>!ONLY||ONLY.split(',').includes(k),WORDS=path.resolve(process.env.CT_G523_WORDS||path.join(STORE,'words.json'));
const SCREENS=['review','summary','mistakes','lesson','puzzle','play','road'];
const read=(f)=>{try{return fs.readFileSync(f,'utf8');}catch(e){return '';}};
const plain=(h)=>h.replace(/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1\s*>/g,' ').replace(/<br\s*\/?>/g,' ').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
// what a picture file is: its kind, how wide and tall, and for a PNG how many numbers a point has
function kind(b){try{if(b[0]===0x89&&b.toString('latin1',1,4)==='PNG')return {k:'png',w:b.readUInt32BE(16),h:b.readUInt32BE(20),ct:b[25]};
  if(b[0]===0xff&&b[1]===0xd8){for(let i=2;i+9<b.length;){if(b[i]!==0xff)return null;const m=b[i+1],n=b.readUInt16BE(i+2);if(m>=0xc0&&m<=0xcf&&m!==0xc4&&m!==0xc8&&m!==0xcc)return {k:'jpg',h:b.readUInt16BE(i+5),w:b.readUInt16BE(i+7)};i+=2+n;}}}catch(e){}return null;}
const tmp=[];process.on('exit',()=>{for(const d of tmp)try{fs.rmSync(d,{recursive:true,force:true});}catch(e){}});

function theFiles(NAME){
  let Z=null;try{Z=JSON.parse(read(path.join(STORE,'sizes.json')));}catch(e){}
  const bad=[];if(Z){const g=Z.google.limits||{};
    for(const s of Z.sets){if(s.css[0]*s.dpr!==s.px[0]||s.css[1]*s.dpr!==s.px[1])bad.push(s.id+': '+s.css.join(' by ')+' times '+s.dpr+' is not '+s.px.join(' by '));
      if(s.store==='google'){const lim=s.device==='tablet'?g.tablet:g.phone,lo=Math.min(...s.px),hi=Math.max(...s.px);if(!lim)bad.push(s.id+': the list has no limits for it');else{if(lo<lim.side[0]||hi>lim.side[1])bad.push(s.id+': a side outside '+lim.side.join(' to '));if(lim.ratio&&hi/lo>lim.ratio)bad.push(s.id+': longer than '+lim.ratio+' to 1');}}}
    if(!Z.banner||Z.banner.px.join()!=='1024,500')bad.push('the banner is not 1024 by 500');if((Z.icons||[]).map(i=>i.px.join()).sort().join(' ')!=='1024,1024 512,512')bad.push('the icons are not 512 and 1024');
    if(!/^20\d\d-\d\d-\d\d$/.test(Z.read||'')||!Z.apple.from||!Z.google.from)bad.push('the list does not say where and when the sizes were read');}
  L.say(!!Z&&Z.sets.length>=6&&!bad.length,'TC-WB10a store/sizes.json: '+(Z?Z.sets.length:0)+' sets, each picture its screen times its fineness and inside what its store takes; the banner 1024 by 500; the icons 512 and 1024; read '+(Z?Z.read:'?')+(bad.length?' - BUT: '+bad.slice(0,3).join('; '):''),bad);
  let lines=null;try{lines=JSON.parse(read(WORDS)).pictures;}catch(e){}
  const off=lines?SCREENS.filter(k=>typeof lines[k]!=='string'||!lines[k].trim()||lines[k].length>34):SCREENS;
  L.say(!!lines&&!off.length,'TC-WB10b the lines over the pictures ('+path.relative(ROOT,WORDS)+'): one for each of the seven screens, 34 letters at most'+(lines?(off.length?' - NOT: '+off.join(', '):''):' - THE FILE IS NOT IN THIS TREE (it is job WB11\'s; until it is, only the banner and the icons can be made)'),{off,lines});
  const head=plain((/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(read(path.join(ROOT,'site','index.html')).replace(/<!--[\s\S]*?-->/g,''))||[0,''])[1]),share=plain((/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(read(path.join(ROOT,A.PICTURE.page)).replace(/<!--[\s\S]*?-->/g,''))||[0,''])[1]);
  const src=read(path.join(STORE,'pictures.js')),code=src.split('\n').filter(l=>!/^\s*\/\//.test(l)).join('\n');const typed=[NAME,head].filter(x=>x&&code.includes(x));
  L.say(!!head&&share===head&&/site','index\.html'/.test(code)&&/appName\(\)/.test(code)&&!typed.length,'TC-WB10c the share picture\'s page says the front page\'s headline ("'+share+'"), and the command reads the headline from the front page and the name from app-settings.json'+(typed.length?' - BUT it types: '+typed.join(', '):''),{head,share,typed});
  const own=fs.readdirSync(path.join(ROOT,'gates','regress')).filter(f=>/\.js$/.test(f)&&/require\([^)]*drive\/drawing/.test(read(path.join(ROOT,'gates','regress',f))));
  L.say(!own.length&&/require\('\.\.\/gates\/drive\/drawing'\)/.test(src),'TC-WB10k the command draws with the machine\'s own letters (gates/drive/drawing.js), and no gate does'+(own.length?' - BUT: '+own.join(', '):''),own);
  stuck();
  // what is kept in the tree
  let list=null;try{list=JSON.parse(read(path.join(STORE,'pictures','list.json')));}catch(e){}
  if(!list||!Object.keys(list).length){let S=null;try{S=JSON.parse(read(path.join(ROOT,'app-settings.json')));}catch(e){}const due=!S||S.seller!=='';let left=[];try{left=fs.readdirSync(path.join(STORE,'pictures'));}catch(e){}
    L.say(!due&&!left.length,'TC-WB10d no pictures are kept in store/pictures/, and '+(due?'THEY ARE DUE: '+(S?'"seller" in app-settings.json is filled ('+S.seller+'), so the app can go to the stores':'app-settings.json does not say who sells the app')+' - run node store/pictures.js':'none are due: nothing goes to a store before the company exists ("seller" in app-settings.json is empty)')+(left.length?' - BUT '+left.length+' files lie there with no list: '+left.slice(0,3).join(', '):''),{seller:S&&S.seller,left:left.slice(0,8)});return {Z,lines,head};}
  L.say(...checkList(path.join(STORE,'pictures'),list,Z,NAME,'TC-WB10d the '+Object.keys(list).length+' pictures kept in store/pictures/'));
  return {Z,lines,head};
}
// a picture that never comes, without a browser: the harness's launch is replaced, in the command's own process, by one whose page takes an address and a size and answers nothing else
function stuck(){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ct523-')),pre=path.join(dir,'stuck.js'),IN=path.join(ROOT,'gates','drive','in-time');tmp.push(dir);
  fs.writeFileSync(pre,'const L=require('+JSON.stringify(path.join(ROOT,'gates','lib'))+'),never=()=>new Promise(()=>{}),soon=async()=>{},only=(o)=>new Proxy(o,{get:(t,k)=>k in t?t[k]:k==="then"?undefined:never}),page=async()=>only({goto:soon,setViewportSize:soon});'+
    'L.launch=async()=>{setInterval(()=>{},1000);return only({errs:[],open:soon,settle:soon,page:await page(),ctx:only({newPage:page,addInitScript:soon}),browser:{newContext:async()=>only({newPage:page})}});};');
  const go=(secs,args)=>{const t=Date.now(),r=cp.spawnSync(process.execPath,args,{cwd:ROOT,env:Object.assign({},process.env,{CT_DRAW_SECS:secs,CT_DRAW_OUT:dir}),encoding:'utf8',timeout:30000});return {rc:r.status,at:(/^STOPPED at (.*?): no picture /m.exec(r.stdout||'')||[0,null])[1],secs:Math.round((Date.now()-t)/100)/10,said:((r.stdout||'')+(r.stderr||'')).trim().slice(-300)};};
  const S=[['store/pictures.js','ipad/5-puzzle.jpg',['--out',dir,'--words',WORDS,'--set','ipad','--screen','puzzle']],['site/pictures.js','puzzle.webp',['puzzle']],['store/forms/draw.js','friends.jpg',['friends']]].map(([f,want,a])=>Object.assign({f,want},go('1',['-r',pre,f,...a])));
  const off=S.filter(x=>x.rc!==1||x.at!==x.want),most=require(IN).SECS;
  L.say(S.length===3&&!off.length&&(most===60||!!process.env.CT_DRAW_SECS),'TC-WB10l a picture that does not come stops the command with its name and the exit code 1, after '+most+' seconds (one here): '+S.map(x=>x.f+' at '+(x.at||'NOTHING')+', '+x.rc).join('; '),off);
  const own=go('.5',['-e','const t=require('+JSON.stringify(IN)+'),w=()=>new Promise(r=>setTimeout(r,300));(async()=>{for(const p of ["one","two","three"]){t(p);await w();}t();await w();await w();console.log("all three came");})()']);
  L.say(own.rc===0&&own.at===null&&/all three came/.test(own.said),'TC-WB10m the time is each picture\'s own: three pictures of 0.3 seconds under a limit of 0.5 all came, and nothing was stopped after the last'+(own.at?' - BUT it stopped at "'+own.at+'"':''),own);
}
// each picture of a list against the file, its set's size, its kind, its weight, the name and the words: [ok, text, detail]
function checkList(dir,list,Z,NAME,what){const bad=[];
  for(const f of Object.keys(list)){const e=list[f];let b=null;try{b=fs.readFileSync(path.join(dir,f));}catch(x){bad.push(f+' is not there');continue;}const k=kind(b);const s=e.set?Z.sets.find(x=>x.id===e.set):null;
    const ic=/^icon-(\d+)\.png$/.exec(f);const px=s?s.px:f==='banner.jpg'?Z.banner.px:ic?[+ic[1],+ic[1]]:null;
    if(!k||!px||k.w!==px[0]||k.h!==px[1])bad.push(f+' is '+(k?k.w+' by '+k.h:'no picture')+', not '+(px?px.join(' by '):'a size of the list'));
    if(crypto.createHash('md5').update(b).digest('hex')!==e.md5)bad.push(f+' is not the file the command wrote');
    if(k&&k.k==='png'&&/^icon-1024/.test(f)&&k.ct!==2)bad.push(f+' has see-through in it (colour type '+k.ct+')');if(k&&k.k==='png'&&/^icon-512/.test(f)&&k.ct!==6)bad.push(f+' is not the 32-bit kind (colour type '+k.ct+')');
    if(k&&k.k!=='jpg'&&!/^icon-/.test(f))bad.push(f+' is not a JPEG');if(b.length>(Z.google.mostBytes||8388608))bad.push(f+' weighs '+b.length);
    if(e.name!==NAME)bad.push(f+' was made for "'+e.name+'", and the name is "'+NAME+'": make the pictures again');
    if(!/^icon-/.test(f)){const m=W.realIn(e.words);if(m)bad.push(f+' shows "'+m[0]+'"');if(!(e.words||'').trim())bad.push(f+' has no words in the list');if(!(e.line||'').trim())bad.push(f+' has no line');}}
  return [!bad.length,what+': each is the file the list names, as large as its set says, of the right kind, made for "'+NAME+'", with no real person on its screen'+(bad.length?' - BUT: '+bad.slice(0,4).join('; '):''),bad];}
function run(out,args){const env=Object.assign({},process.env);delete env.CT_G523_ONLY;const r=cp.spawnSync(process.execPath,[path.join(STORE,'pictures.js'),'--out',out,'--words',WORDS,...args],{cwd:ROOT,env,encoding:'utf8',timeout:240000});
  return {rc:r.status,out:((r.stdout||'')+(r.stderr||'')).trim()};}

L.run(async()=>{
  const odd=ONLY.split(',').filter(k=>k&&!PARTS.includes(k));if(odd.length){L.say(false,'TC-WB10 PRECONDITION this test does not know '+odd.join(', ')+' (parts: '+PARTS.join(', ')+')');return;}
  const NAME=A.appName();const F=theFiles(NAME);if(ONLY==='files')return;
  if(!F.Z){L.say(false,'TC-WB10e DENOMINATOR the command could not be run: store/sizes.json cannot be read',null);return;}
  const out=fs.mkdtempSync(path.join(os.tmpdir(),'ct523-'));tmp.push(out);const list=()=>{try{return JSON.parse(read(path.join(out,'list.json')));}catch(e){return {};}};
  const get=(f)=>{try{return kind(fs.readFileSync(path.join(out,f)));}catch(e){return null;}};const tail=(r)=>r.out.split('\n').slice(-3).join(' | ').slice(0,300);
  const LN=F.lines||{},none=F.lines?'':' - THE LINES ARE NOT IN THIS TREE (TC-WB10b)';
  let r,l;
  if(on('phone')){r=run(out,['--set','android','--screen','puzzle,lesson']);l=list();const a1=get('android/5-puzzle.jpg'),a2=get('android/4-lesson.jpg'),e1=l['android/5-puzzle.jpg']||{},e2=l['android/4-lesson.jpg']||{};
  const full=(e,k)=>!!LN[k]&&e.line===LN[k]&&!!(e.words||'').trim()&&e.name===NAME&&/^#\d{3,4}$/.test(e.build||'')&&e.px&&e.px.join()==='1080,1920';
  L.say(r.rc===0&&!!a1&&!!a2&&a1.k==='jpg'&&a2.k==='jpg'&&a1.w===1080&&a1.h===1920&&a2.w===1080&&a2.h===1920&&full(e1,'puzzle')&&full(e2,'lesson'),'TC-WB10e DENOMINATOR an Android phone\'s puzzle and lesson: the command ended with '+r.rc+' and wrote '+(a1?a1.w+' by '+a1.h+' '+a1.k:'nothing')+' and '+(a2?a2.w+' by '+a2.h+' '+a2.k:'nothing')+', each with its line ("'+(e1.line||'')+'", "'+(e2.line||'')+'"), its words, the name and the build'+(none||(r.rc?' - '+tail(r):'')),{rc:r.rc,a1,a2,e1:{line:e1.line,name:e1.name,build:e1.build},tail:tail(r)});}
  if(on('ipad')){r=run(out,['--set','ipad','--screen','puzzle']);const p1=get('ipad/5-puzzle.jpg');
  L.say(r.rc===0&&!!p1&&p1.k==='jpg'&&p1.w===2064&&p1.h===2752,'TC-WB10f an iPad\'s puzzle: '+(p1?p1.w+' by '+p1.h+' '+p1.k:'nothing')+' (2064 by 2752)'+(none||(r.rc?' - the command ended with '+r.rc+': '+tail(r):'')),{rc:r.rc,p1,tail:tail(r)});}
  if(on('icons')){r=run(out,['--set','icons']);const i5=get('icon-512.png'),i10=get('icon-1024.png');let w5=0;try{w5=fs.statSync(path.join(out,'icon-512.png')).size;}catch(e){}
  const twin=[['icon-512.png','android/store_icon.png'],['icon-1024.png','ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png']].filter(([a,b])=>{try{const p=I.readPng(fs.readFileSync(path.join(out,a))),q=I.readPng(fs.readFileSync(path.join(ROOT,b)));return !(p.w===q.w&&p.h===q.h&&p.n===q.n&&p.px.equals(q.px));}catch(e){return true;}}).map(x=>x[1]);
  L.say(r.rc===0&&!!i5&&!!i10&&i5.k==='png'&&i5.w===512&&i5.h===512&&i5.ct===6&&w5>0&&w5<=1048576&&i10.k==='png'&&i10.w===1024&&i10.h===1024&&i10.ct===2&&!twin.length,'TC-WB10g the icons: '+(i5?i5.w+' by '+i5.h+', colour type '+i5.ct+', '+Math.round(w5/1024)+' KB':'no 512')+' (Google: 32-bit, under 1,024 KB) and '+(i10?i10.w+' by '+i10.h+', colour type '+i10.ct:'no 1024')+' (Apple: no see-through), each the icon the store app itself has'+(twin.length?' - BUT NOT '+twin.join(', '):'')+(r.rc?' - the command ended with '+r.rc+': '+tail(r):''),{rc:r.rc,i5,i10,w5,twin});}
  if(on('banner')){r=run(out,['--set','banner']);l=list();const bn=get('banner.jpg'),eb=l['banner.jpg']||{};
  L.say(r.rc===0&&!!bn&&bn.k==='jpg'&&bn.w===1024&&bn.h===500&&eb.line===NAME+' / '+F.head&&eb.words===NAME+' '+F.head,'TC-WB10h the banner: '+(bn?bn.w+' by '+bn.h+' '+bn.k:'nothing')+', and its line is "'+(eb.line||'')+'" (today\'s name and the front page\'s headline), the only words on it'+(eb.words===NAME+' '+F.head?'':' - BUT it says "'+(eb.words||'')+'"')+(r.rc?' - the command ended with '+r.rc+': '+tail(r):''),{rc:r.rc,bn,line:eb.line,tail:tail(r)});}
  if(on('review')){r=run(out,['--set','android','--screen','review']);l=list();const er=l['android/1-review.jpg']||{};
  const made=Object.keys(l).filter(f=>!/^icon-/.test(f)),real=made.filter(f=>W.realIn(l[f].words)),players=!F.lines||(/\bRobin\b/.test(er.words||'')&&/\bSam\b/.test(er.words||''));
  // the line over the review picture says a move was brilliant (WB11), so the word must have stood on that screen
  const says=/brilliant/i.test(LN.review||''),shows=/\bBrilliant\b/.test(er.words||'');
  L.say(made.length>=(ONLY?1:F.lines?5:1)&&!real.length&&players&&(!says||shows),'TC-WB10i no real person\'s name stood on any of the '+made.length+' screens that were drawn'+(real.length?' - BUT on: '+real.join(', '):'')+', and the example players stand on the review picture'+(players?'':' - NOT'+(r.rc?' ('+tail(r)+')':''))+(says?'; the line over the review picture says "'+LN.review+'", and the reviewed move '+(shows?'is':'IS NOT')+' marked Brilliant on that screen':''),{made,real,says,shows});}
  l=list();
  L.say(...checkList(out,l,F.Z,NAME,'TC-WB10j the '+Object.keys(l).length+' pictures this run made'));
});
