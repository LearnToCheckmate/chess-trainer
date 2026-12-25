'use strict';
// gates/regress/638-support-the-app-one-quiet-line.js - SUPPORT THE APP IS ONE QUIET LINE: NOTHING OF IT WITHOUT ITS FOUR LINKS, AND WITH THEM A ROW, A SHEET, FOUR PAGES OF STRIPE'S AND A THANK YOU. TC-AC25a..o, US-R454.
//
// WHY [batch 18 #557 B61, AC25; jobs/support-the-app-one-quiet-line-2026-12-24; question 342 with its picture, his answer at 8:22pm ET on 24 Dec 2026: "One quiet line in the menu and at the foot of the
// website, switched on when the company can take money."]: money is asked for in one place, at a tap, and never where a store forbids it. The switch is four payment links in app-settings.json. So this gate
// holds two apps at once: the one with no links, where nobody may see a word of it, and the one with four made-up links, which it builds itself from the tree it stands in.
// GEOMETRY: kunal761 (375x761, insets 51/31), se (320x568), w667h375 (a phone held sideways), w820h1180 (an upright iPad), w1440h900 (a computer).
// INPUT SPACE. VISITS: both apps at the five sizes, signed out; the four links; the way back with and without anything of his in the browser; the Android app's window by every way the app knows it; no
//   connection. NEVER VISITS: Stripe (a stand-in answers its address), a real store app, Safari, a payment. THE ENGINE BRANCH: nothing here asks an engine for anything (ct_pool '1').
//
// PARTS, CT_G638_ONLY=node,menu,pay,stores picks some (default all); CT_G638_GEOS picks sizes for menu; CT_G638_KEEP=<dir> keeps pictures; CT_G638_BUILT=<dir> takes on.js and off.js made before
// (a probe's saving, never the suite's).
//  node (plain Node, no browser)
//   TC-AC25a THE SWITCH: app-settings.json takes four links of buy.stripe.com or none; ten mistakes are refused, a link of Stripe's test page is refused by the build and taken by a trial; the bundle under
//            test holds what the file holds, and the server's functions get none of it.
//   TC-AC25b WITHOUT LINKS none of the pages says a word a reader could see: the website's line has no address and is not drawn, the two sentences are empty and take no room.
//   TC-AC25c WITH LINKS the website's line leads to the sheet, the refunds page has one sentence, the privacy page says who sees the payer, and the stores' own check of the pages holds with them too.
//   TC-AC25d NO MONEY THROUGH US: no key and no program of Stripe's anywhere in what we ship, not a word of it on the server, and the app's part of it stores, sends and asks nothing; the sheet is opened
//            at two places, the row and the website's line, and at no other.
//   TC-AC25e THE IPHONE APP is made without the links: its app is the website's but for four empty texts, its two pages have no word of it, every other file is the same.
//   TC-AC25f "no ads" is said as a thing of today: nothing we ship promises that there never will be any (his word at 8:21pm ET on 24 Dec 2026).
//  menu (a browser, each size; the app without links, then the one with them)
//   TC-AC25g THE ROW stands under Share the app, as tall as it, its heart a line and as large as the share arrow, its words whole. Every row above it stands where it stands without the links, every row
//            below exactly one row lower. Without links there is no row, and neither of the two addresses (?open=support, ?open=thanks) shows anything.
//   TC-AC25h THE SHEET has the words of his picture, the app's icon, 5, 10 and 25 dollars and Another amount, each a link of its own; nothing is cut, nothing over the edge, no letter under 12, every button
//            44 or more to a finger. The X, a tap beside it, Escape and Back close it, and the menu is there again.
//   TC-AC25k THE WEBSITE'S LINE stands at the foot, whole, 44 or more, over nothing; a tap opens the sheet over Home, with the menu shut.
//  pay (a browser, kunal761)
//   TC-AC25i each amount opens the page of its own link beside the app, which stays as it was; nothing is stored, and nobody but Stripe is asked for anything.
//   TC-AC25j THE WAY BACK, ?open=thanks (at each size, in the part menu): Home, one line of thanks, whole, and a clean address. Here: the line goes by itself, is not said again after a reload, and nothing
//            of it is stored; in a browser that knows nothing of him no welcome stands in front of it.
//   TC-AC25m with no connection the tap opens nothing and says why; with the connection back it opens the page.
//  stores (a browser, kunal761)
//   TC-AC25l IN THE ANDROID APP nothing of it: the window that app opened, a later page in it, a page of ours before the app in a window of its own, and any age group a store's app sends. A window another
//            app opened, or one of ours in an ordinary tab, has the row.
//   TC-AC25o zero app errors, every launch.
// KNOW ITS LIMIT: that Chrome names the Android app as the page before is Chrome's to say and is tried on a phone with the store app; whether an iPhone brings him back into the app's own window or into the
// sheet of Safari over it is iOS's. That the sheet looks like the picture of question 342 is read by eye.
// CONTROL-RECORD: 54bdebce 2026-12-25 total=15 red=2 scope=env:CT_G638_ONLY=node how=#557 AC25 (batch 18, B61), the break the-iphone-app-keeps-the-links (ios/build-web.js hands the links on): both lines of TC-AC25e red, nothing else
// CONTROL-RECORD: 54bdebce 2026-12-25 total=15 red=1 scope=env:CT_G638_ONLY=node how=#557 AC25 (batch 18, B61), the break the-refund-sentence-stands-without-the-links (gates/app-settings.js): TC-AC25b red, nothing else
// CONTROL-RECORD: 54bdebce 2026-12-25 total=15 red=1 scope=env:CT_G638_ONLY=node how=#557 AC25 (batch 18, B61), the break the-sheet-comes-by-itself (chess.jsx opens it a moment after the start): TC-AC25d red, nothing else
// NOT RUN YET: the four breaks of the parts in a browser (menu, pay, stores): the-row-stands-without-the-links, ten-dollars-open-the-page-of-twenty-five, the-thanks-are-kept, the-android-app-shows-the-row.
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process');const L=require('../lib');const A=require('../app-settings'),known=require('../drive/switch-names');
const ROOT=L.ROOT,APP=path.resolve(process.env.CT_APP||path.join(ROOT,'app.js')),J=JSON.stringify;const read=(f)=>fs.readFileSync(path.isAbsolute(f)?f:path.join(ROOT,f),'utf8');
const PARTS=['node','menu','pay','stores'],ONLY=(process.env.CT_G638_ONLY||PARTS.join(',')).split(',').filter(Boolean),ALL=['kunal761','se','w667h375','w820h1180','w1440h900'],GEOS=(process.env.CT_G638_GEOS||ALL.join(',')).split(',').filter(Boolean);
const S=A.read(path.join(ROOT,'app-settings.json')),NAME=S.name;
const LINKS={support5:'https://buy.stripe.com/example5',support10:'https://buy.stripe.com/example10',support25:'https://buy.stripe.com/example25',supportAnother:'https://buy.stripe.com/exampleAnother'};
const ON=Object.assign({},S,LINKS),OFF=A.noSupport(S);
const WHY='If it helps your chess, you can help pay for it. It changes nothing in the app: this is just a thank you.',FOOT='You pay once, on the page of Stripe. It is not a gift to a charity, so it is not tax deductible.',FREE='Free lessons, and no ads.',
  THANKS='Thank you for supporting '+NAME+'.',AMOUNTS=[['5','$5'],['10','$10'],['25','$25'],['another','Another amount']];
const tmp=[];const mk=(k)=>{const d=fs.mkdtempSync(path.join(os.tmpdir(),'ct638-'+k+'-'));tmp.push(d);return d;};process.on('exit',()=>{for(const d of tmp)try{fs.rmSync(d,{recursive:true,force:true});}catch(e){}});

// ── TWO APPS FROM ONE TREE ──────────────────────────────────────────────────────────────────────────────────────
// the settings object of a bundle: its one object that holds shortName (gate 516's reader)
function settingsIn(js){const i=js.search(/shortName["']?:/);if(i<0)return null;let a=js.lastIndexOf('{',i),d=0,q=null,b=a;for(;b<js.length;b++){const c=js[b];if(q){if(c==='\\')b++;else if(c===q)q=null;continue;}if(c==='"'||c==="'"||c==='`')q=c;else if(c==='{')d++;else if(c==='}'&&--d===0)break;}
  try{return new Function('return ('+js.slice(a,b+1)+')')();}catch(e){return null;}}
const linksOf=(o)=>A.SUPPORT.map(k=>(o&&o[k])||'').join(' ');
// a bundle and its pages with other settings, from the tree this gate stands in: {js, site, ok, log}
const made={};
function bundle(k){if(made[k])return made[k];const set=k==='on'?ON:OFF;
  if(k==='off'&&linksOf(settingsIn(fs.readFileSync(APP,'utf8')))===linksOf(OFF))return made.off={js:APP,site:null,ok:true,log:'the bundle under test'};   // no links in it: it is the app without links
  if(process.env.CT_G638_BUILT){const js=path.join(process.env.CT_G638_BUILT,k+'.js');L.note('CT_G638_BUILT: '+js+' was made before this run');return made[k]={js,site:js+'.site',ok:fs.existsSync(js),log:'made before'};}
  const dir=mk(k),f=path.join(dir,'settings.json'),js=path.join(dir,k+'.js');fs.writeFileSync(f,J(set));const no=(/#\d{3,4}(?= - 20\d\d-)/.exec(fs.readFileSync(APP,'utf8'))||['#999'])[0];
  const env=Object.assign({},process.env,{CT_OUT:js,CT_SETTINGS:f,CT_RUNID:'gate-638-trial'});for(const x of ['CT_APP','CT_STAMP_TIME','CT_SRC'])delete env[x];
  const r=cp.spawnSync('bash',[path.join(ROOT,'gates','build.sh'),no],{cwd:ROOT,env,encoding:'utf8',timeout:110000});return made[k]={js,site:js+'.site',ok:r.status===0&&/BUILD OK/.test(r.stdout||'')&&fs.existsSync(js),log:((r.stdout||'')+(r.stderr||'')).slice(-300)};}

// ── NODE ────────────────────────────────────────────────────────────────────────────────────────────────────────
const strip=(h)=>h.replace(/<!--[\s\S]*?-->|<(script|style|title)\b[\s\S]*?<\/\1\s*>/g,' ');
// what a reader can see of a page: without the line that has no address, which the page's own rule does not draw
const seen=(h)=>strip(h).replace(/<a class="give"(?![^>]*\shref=)[^>]*>[\s\S]*?<\/a>/g,' ').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ');
const el=(h,mark)=>{const m=new RegExp('<([a-z]+)\\b[^>]*'+mark.replace(/[[\]"$^.*+?()|{}]/g,'\\$&')+'[^>]*>').exec(h);if(!m)return null;const z=h.indexOf('</'+m[1]+'>',m.index);return {tag:m[0],in:h.slice(m.index+m[0].length,z),at:m.index};};
// the whole tree with other settings, as a commit with them would be: every file that carries a value written anew, the rest as it is
function tree(set){const T=mk('tree'),rows=A.compute(ROOT,set),dirs=['site','store','android','ios','host','functions','gates'];
  for(const f of fs.readdirSync(ROOT)){if(/^\.(git|claude|github)/.test(f)||dirs.includes(f)||f==='app-settings.json'||rows.some(r=>r.file===f))continue;fs.symlinkSync(path.join(ROOT,f),path.join(T,f));}
  for(const d of dirs.filter(d=>d!=='gates'))if(fs.existsSync(path.join(ROOT,d)))fs.cpSync(path.join(ROOT,d),path.join(T,d),{recursive:true,filter:(f)=>!/\/(node_modules|www)$/.test(f)});
  fs.mkdirSync(path.join(T,'gates'));for(const f of fs.readdirSync(path.join(ROOT,'gates'))){if(f==='app-settings.js')fs.copyFileSync(path.join(ROOT,'gates',f),path.join(T,'gates',f));else if(!/^\.|^logs$|^shots$/.test(f))fs.symlinkSync(path.join(ROOT,'gates',f),path.join(T,'gates',f));}
  for(const r of rows)fs.writeFileSync(path.join(T,r.file),r.text);fs.writeFileSync(path.join(T,'app-settings.json'),J(set,null,2)+'\n');return T;}
const TEXT=/\.(html|js|jsx|json|webmanifest|rules|css|txt|xml|svg|gradle|java|swift|plist|yml|toml|tpl)$/;
function shipped(){const out=[];for(const f of fs.readdirSync(ROOT))if(TEXT.test(f)&&!A.PLAN_PAGES.includes(f)&&!/^(app\.js|stockfish)/.test(f))out.push(f);for(const d of ['functions',...A.FOLDERS])for(const f of A.walk(ROOT,d,[]))if(TEXT.test(f)&&!/\.gen\.js$/.test(f))out.push(f);return out.sort();}
const bareJs=(t)=>t.replace(/\/\*[\s\S]*?\*\//g,' ').replace(/(^|[^:'"`\\])\/\/[^\n]*/g,'$1');

function node(){
  // a. the switch
  const dir=mk('set'),f=path.join(dir,'s.json');const takes=(o)=>{fs.writeFileSync(f,J(o));try{A.read(f);return true;}catch(e){return false;}};const wt=(o)=>Object.assign({},ON,o);
  const WRONG={'three of the four':wt({support25:''}),'one alone':Object.assign({},OFF,{support5:LINKS.support5}),'one link twice':wt({support25:LINKS.support5}),'a link that says Donate':wt({support5:'https://donate.stripe.com/abc'}),'another website':wt({support5:'https://buy.example.test/abc'}),
    'a website that only begins like it':wt({support5:'https://buy.stripe.com.example.test/abc'}),'no https':wt({support5:'http://buy.stripe.com/abc'}),'more behind the link':wt({support5:'https://buy.stripe.com/abc?prefilled_email=x'}),'a number':wt({support5:5}),'a fifth amount':wt({support50:'https://buy.stripe.com/fifty'})};
  const let_=Object.keys(WRONG).filter(k=>takes(WRONG[k]));const none=Object.assign({},S);for(const k of A.SUPPORT)delete none[k];
  L.say(!let_.length&&takes(OFF)&&takes(ON)&&takes(none),'node TC-AC25a app-settings.json takes the four links, none, or a file that does not name them, and refuses '+Object.keys(WRONG).length+' mistakes'+(let_.length?' - BUT IT TOOK '+let_.join(', '):''),{let_});
  const T=tree(ON),TEST=wt({support10:'https://buy.stripe.com/test_abc123'});fs.writeFileSync(path.join(T,'app-settings.json'),J(TEST));const run=(...a)=>{const r=cp.spawnSync(process.execPath,[path.join(T,'gates','app-settings.js'),...a],{encoding:'utf8'});return {code:r.status,out:(r.stdout||'')+(r.stderr||'')};};
  const w=run('write'),c=run('check'),o=run('out',path.join(dir,'trial'),'--only','refund.html');fs.writeFileSync(path.join(T,'app-settings.json'),J(ON,null,2)+'\n');const good=run('check');
  L.say(w.code!==0&&c.code!==0&&/test page/.test(w.out)&&/"support10"/.test(w.out)&&o.code===0&&good.code===0&&/Support the app is on/.test(good.out),'node TC-AC25a a link of Stripe\'s test page, where nobody can pay, stops a build and is taken by a trial; four real ones are taken ("'+(/Support the app is on[^\n]*/.exec(good.out)||['nothing said'])[0]+'")',{w:w.out.slice(0,200),o:o.out.slice(0,120),good:good.out.slice(0,200)});
  const own=settingsIn(fs.readFileSync(APP,'utf8')),fn=read('functions/index.js'),on=bundle('on');
  L.say(!!own&&linksOf(own)===linksOf(S)&&!A.SUPPORT.some(k=>fn.includes(k)),'node TC-AC25a the bundle under test holds the links of app-settings.json ('+(A.supportOn(S)?'four':'none')+'), and the server\'s functions do not get them',{own:linksOf(own),set:linksOf(S)});
  L.say(on.ok&&linksOf(settingsIn(fs.readFileSync(on.js,'utf8')))===linksOf(ON),'node TC-AC25a DENOMINATOR the app with four made-up links was built from this tree, and holds them',on.log);

  // b. and c. the pages, without and with
  const P=(set)=>Object.fromEntries(A.compute(ROOT,set).filter(r=>/\.html$/.test(r.file)).map(r=>[r.file,r.text])),a=P(OFF),z=P(ON),NAMES=/Support the app|support the app with|paid to support|pay for the support/i;
  const says=Object.keys(a).filter(k=>!/^(store|android|ios|host)\//.test(k)&&NAMES.test(seen(a[k]))),give=/<a class="give"[^>]*>/.exec(a['site/index.html'])||[''];
  const pv=el(a['privacy.html'],'data-app="supportPay"'),rf=el(a['refund.html'],'data-app="supportRefund"');
  L.say(Object.keys(a).length>=8&&!says.length&&!!give[0]&&!/\shref=/.test(give[0])&&/\.give:not\(\[href\]\)\{display:none\}/.test(a['site/index.html'])&&!!pv&&pv.in===''&&/p:empty\{display:none\}/.test(a['privacy.html'])&&!!rf&&rf.in===''&&/li:empty\{display:none\}/.test(a['refund.html']),
    'node TC-AC25b without the links no page of the website or the app says a word of it that a reader could see'+(says.length?' - BUT '+says.join(', ')+' does':'')+'; the website\'s line has no address and is not drawn, the two sentences are empty and take no room',{says,give:give[0].slice(0,120)});
  const line=/<a class="give"[^>]*\shref="([^"]*)"/.exec(z['site/index.html']),rz=el(z['refund.html'],'data-app="supportRefund"'),pz=el(z['privacy.html'],'data-app="supportPay"'),st=el(z['privacy.html'],'data-app="stripeWhen"'),plain=(x)=>x?x.in.replace(/<[^>]*>/g,''):'';
  L.say(!!line&&line[1]==='../?open=support'&&/@media\(display-mode:standalone\)[^{]*\{\.give\{display:none\}\}/.test(z['site/index.html']),'node TC-AC25c with the links the website\'s line leads to the sheet ('+(line?line[1]:'NOWHERE')+'), and it is not drawn in a window of the app\'s own, which on Android is the store\'s app',line);
  const one=plain(rz);L.say(!!rz&&(one.match(/[.!?](\s|$)/g)||[]).length===1&&/within 14 days of that payment/.test(one)&&/support the app/.test(one)&&z['refund.html'].lastIndexOf('<h2>Refunds</h2>',rz.at)>0,'node TC-AC25c the refunds page has one sentence of it, among the refunds, with his 14 days: "'+one+'"',rz);
  L.say(/page of Stripe/.test(plain(pz))&&/never your card number/.test(plain(pz))&&/Neither the app nor our database keeps anything about it/.test(plain(pz))&&/Support the app/.test(plain(st))&&/data-host="buy\.stripe\.com"/.test(z['privacy.html'])&&!/\sdata-host="buy\.stripe\.com"/.test(a['privacy.html']),
    'node TC-AC25c the privacy page says that Stripe sees who pays, what we see of it, and that neither the app nor our database keeps anything; and it names Stripe\'s address among those the app leads to',{pay:plain(pz),stripe:plain(st)});
  const W=require(path.join(ROOT,'store/pages/check.js')),q=W.run(T),bad=q.results.filter(x=>!x.ok).map(x=>x.id+' '+x.msg.slice(0,160));
  L.say(q.results.length>=15&&!bad.length,'node TC-AC25c the stores\' own check of the pages holds with the links too: '+q.results.length+' lines, each sentence with its proof, each address named'+(bad.length?' - BUT '+bad.join(' | '):''),bad);

  // d. no money through us
  const files=shipped(),keys=[],programs=[];for(const x of files){const t=read(x);const k=/\b(?:sk|rk|pk)_(?:live|test)_\w+|\bwhsec_\w+/.exec(t);if(k)keys.push(x+': '+k[0].slice(0,12));if(/js\.stripe\.com|api\.stripe\.com|checkout\.stripe\.com/.test(t))programs.push(x);}
  const server=files.filter(x=>/^functions\//.test(x)&&/support(?:5|10|25|Another)\b|buy\.stripe|open=thanks/.test(read(x)));
  L.say(files.length>60&&!keys.length&&!programs.length&&!server.length,'node TC-AC25d in the '+files.length+' files we ship there is no key of Stripe\'s and no program of its, and the server has not a word of Support the app'+(keys.concat(programs,server).length?' - BUT '+keys.concat(programs,server).join(', '):''),{keys,programs,server});
  const src=read('chess.jsx'),i=src.indexOf('\nconst SUPPORT_PAY='),e=src.indexOf('\n/* `on` (#555',i),part=i>0&&e>i?bareJs(src.slice(i,e)):'';const does=part.match(/localStorage|indexedDB|cookie|fetch\(|XMLHttp|sendBeacon|CTCloud|postMessage|console\.|window\.open|location\.(?:assign|replace)/g)||[];
  const keeps=[...part.matchAll(/sessionStorage\.(\w+)\(([^)]*)\)/g)].map(m=>m[1]+' '+m[2]);
  L.say(part.length>1500&&!does.length&&J(keeps)===J(['setItem K,\'1\'','getItem K'])&&/const K='ct_storeapp'/.test(part),'node TC-AC25d the app\'s own part of it ('+part.length+' letters) stores, sends and asks nothing; it keeps one mark while the window lives, that this is the store app\'s window'+(does.length?' - BUT '+does.join(', '):''),{does,keeps});
  const code=bareJs(src),opens=[...code.matchAll(/setSupportOpen\(true\)/g)].map(m=>code.slice(Math.max(0,m.index-70),m.index+22).replace(/\s+/g,' '));
  L.say(opens.length===2&&opens.some(x=>/onClick=\{\(\)=>setSupportOpen\(true\)/.test(x))&&opens.some(x=>/w==='support'\)setSupportOpen\(true\)/.test(x)),'node TC-AC25d the sheet is opened at two places, a tap on the row and the website\'s own line, and never by itself ('+opens.length+' found)',opens);

  // e. the iPhone app
  const B=require(path.join(T,'ios/build-web.js')),out=path.join(dir,'www');let r=null,err='';try{r=B.build({out,app:on.js});}catch(x){err=String(x.message);}
  const txt=r?Object.keys(r.files).filter(x=>/\.(js|html|json|webmanifest)$/.test(x)):[],with_=txt.filter(x=>/buy\.stripe\.com|example(?:5|10|25|Another)\b/.test(fs.readFileSync(path.join(out,x),'utf8')));
  L.say(!!r&&r.build.length>10&&txt.length>10&&!with_.length,'node TC-AC25e the iPhone app made from the same tree holds no link to a page where one pays ('+txt.length+' files of text read)'+(with_.length?' - BUT '+with_.join(', ')+' does':'')+err,{with_,err});
  if(r){const app=fs.readFileSync(path.join(out,'app.js'),'utf8');let back=fs.readFileSync(on.js,'utf8');for(const k of A.SUPPORT)back=back.split(J(LINKS[k])).join('""');const at=['privacy.html','refund.html'].filter(x=>fs.readFileSync(path.join(out,x),'utf8')!==a[x]);
    const others=B.kept(path.join(T,'sw.js')).filter(x=>!['index.html','app.js','privacy.html','refund.html'].includes(x)&&!fs.readFileSync(path.join(out,x)).equals(fs.readFileSync(path.join(T,x))));
    L.say(app===back&&linksOf(settingsIn(app)).trim()===''&&!at.length&&!others.length,'node TC-AC25e its app is the website\'s but for four empty texts, its privacy and refunds pages are the ones without the links, and every other file is the website\'s, byte for byte'+(at.concat(others).length?' - NOT: '+at.concat(others).slice(0,4).join(', '):''),{same:app===back,at,others:others.slice(0,4)});}

  // f. today, and no promise
  const PROMISE=/\bno ads,? (?:ever|for ?ever|at any time|now or later)\b|\b(?:never|not ever|no longer ever) (?:[a-z]+ ){0,3}?ads?\b|\bads? (?:will |are |is )?never\b|\bad[- ]?free,? (?:for ?ever|always)\b|\b(?:always|for ?ever) (?:[a-z]+ ){0,2}?(?:ad[- ]?free|without ads|no ads)\b|\bwithout ads,? (?:for ?ever|always)\b/i;
  const where=files.filter(x=>/\.html$/.test(x)||/^store\/(texts\/texts|words|forms\/answers)\.json$/.test(x)).map(x=>[x,/\.html$/.test(x)?seen(z[x]||read(x)):read(x)]).concat([['the bundle',(fs.readFileSync(on.js,'utf8').match(/"(?:[^"\\\n]|\\.){6,400}"/g)||[]).join('\n')]]),sworn=where.map(([k,t])=>[k,PROMISE.exec(t)]).filter(x=>x[1]).map(([k,m])=>k+': "'+m[0]+'"');
  const probe=['No ads, ever','There will never be ads here','You will never see an ad','Ads will never come','ad-free forever','It will always stay ad-free','without ads forever'].filter(t=>!PROMISE.test(t)),honest=[FREE,'There are no ads and no trackers','The app shows no ads.','No ads'].filter(t=>PROMISE.test(t));
  L.say(where.length>=15&&!sworn.length&&!probe.length&&!honest.length&&bareJs(src).split(FREE).length===2,'node TC-AC25f the sheet says "'+FREE+'", and in '+where.length+' files of words nothing promises that there never will be any (seven such promises would be found, four honest lines are not taken for one)'+(sworn.length?' - BUT '+sworn.slice(0,3).join(' | '):''),{sworn:sworn.slice(0,5),probe,honest});
}

// ── IN THE BROWSER ──────────────────────────────────────────────────────────────────────────────────────────────
const KEEP=process.env.CT_G638_KEEP||'';const pic=async(p,name)=>{if(!KEEP)return;try{fs.mkdirSync(KEEP,{recursive:true});await p.screenshot({path:path.join(KEEP,name+'.png')});}catch(e){}};
const errs=[];const shut=async(b,k)=>{for(const e of b.errs)errs.push(k+': '+e);await b.close();};
// a launch of one of the two apps. Its pages are the ones of its settings; Stripe is a page of ours at its address
async function open(k,geo,o){const m=bundle(k),b=await L.launch(Object.assign({app:m.js,geo,dev:false,store:{ct_pool:'1'},name:'g638-'+k+'-'+geo},o||{}));
  const pages=new Map(A.compute(ROOT,k==='on'?ON:OFF).filter(r=>/^(site\/index|privacy|refund)\.html$/.test(r.file)).map(r=>[r.file,r.text]));
  await b.ctx.route(u=>/^127\.0\.0\.1$/.test(u.hostname)&&/\/(?:site\/(?:index\.html)?|privacy\.html|refund\.html)$/.test(u.pathname),r=>r.fulfill({contentType:'text/html; charset=utf-8',body:pages.get(new URL(r.request().url()).pathname.replace(/^\//,'').replace(/^site\/$/,'site/index.html'))}));
  await b.ctx.route(u=>/(^|\.)stripe\.com$/.test(u.hostname),r=>r.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><title>A stand-in for Stripe</title><p>'+r.request().url()}));return b;}
const goto=async(p,url,ms)=>{await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length&&!document.getElementById('boot');},null,{timeout:30000});await p.waitForTimeout(ms);};
const openMenu=async(b)=>{await b.tapCt('home-menu',600);};
// the menu's rows, by their names, where they stand in it, and the whole menu's height
const MENU=()=>{const m=document.querySelector('[data-ct="menu-sheet"]');if(!m)return null;const B=m.getBoundingClientRect(),z=B.width/m.offsetWidth||1,r1=v=>Math.round(v*10)/10;const at=e=>{const q=e.getBoundingClientRect();return [r1(q.left-B.left),r1(q.top-B.top+m.scrollTop*z),r1(q.width),r1(q.height)];};
  const rows=[...m.querySelectorAll('button,a,[data-ct="menu-evalbar"],[data-ct="menu-support-row"]')].filter(e=>e.getBoundingClientRect().height>1).map(e=>[(e.getAttribute('data-ct')||'')+'|'+(e.getAttribute('aria-label')||e.innerText||'').replace(/\s+/g,' ').trim().slice(0,30),at(e)]);
  const g=(ct)=>{const e=m.querySelector('[data-ct="'+ct+'"]');if(!e)return null;const c=getComputedStyle(e),s=e.querySelector('svg'),w=[...e.querySelectorAll('span')].pop(),p=s&&s.querySelector('path'),k=s&&s.getBoundingClientRect();let ink=null;if(p&&s){try{const q=s.getBBox(),f=k.width/s.viewBox.baseVal.width,sw=parseFloat(getComputedStyle(p).strokeWidth)||0;ink=[r1((q.width+sw)*f),r1((q.height+sw)*f)];}catch(x){}}   /* the whole picture's ink: the share arrow is of more than one line */
    return {at:at(e),face:c.backgroundColor+' '+c.borderTopLeftRadius+' '+c.borderTopWidth,words:(e.innerText||'').replace(/\s+/g,' ').trim(),fs:__ctDrawn.px(w),cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1,icon:s?s.getAttribute('data-icon'):null,line:p?getComputedStyle(p).fill+' '+(parseFloat(getComputedStyle(p).strokeWidth)||0):null,ink,reach:(()=>{const y=m.scrollTop;e.scrollIntoView({block:'center'});const k=__ctDrawn.reach(e);m.scrollTop=y;return {met:k.met,rw:k.rw,rh:k.rh};})() /* in a low window the menu scrolls */};};
  return {rows,h:r1(B.height),top:r1(B.top),bottom:r1(B.bottom),sh:r1(m.scrollHeight*z),ch:r1(m.clientHeight*z),vh:innerHeight,share:g('menu-share'),support:g('menu-support')};};
// the sheet as he sees it: its words, what is cut or over an edge, its letters and its buttons
const SHEET=()=>{const s=document.querySelector('[data-ct="support"]');if(!s)return null;const B=s.getBoundingClientRect(),r1=v=>Math.round(v*10)/10,t=(ct)=>{const e=s.querySelector('[data-ct="'+ct+'"]');return e?(e.textContent||'').trim():null;};
  const out=[],cut=[];let fs=99;const w=document.createTreeWalker(s,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!n.data.trim())continue;const e=n.parentElement;fs=Math.min(fs,__ctDrawn.px(e));const r=document.createRange();r.selectNodeContents(n);for(const q of r.getClientRects()){if(q.left<B.left-0.5||q.right>B.right+0.5||q.left<-0.5||q.right>innerWidth+0.5||q.bottom>innerHeight+0.5||q.bottom>B.bottom+0.5)out.push(n.data.trim().slice(0,30));}
    if(e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline')cut.push(n.data.trim().slice(0,30));}
  const boxes=[...s.querySelectorAll('a,button')].map(e=>{const q=e.getBoundingClientRect(),m=__ctDrawn.reach(e);return {ct:e.getAttribute('data-ct'),t:(e.textContent||'').trim(),href:e.getAttribute('href'),target:e.getAttribute('target'),rel:e.getAttribute('rel'),name:e.getAttribute('aria-label')||'',l:q.left,r:q.right,y:q.top,b:q.bottom,w:r1(q.width),h:r1(q.height),met:m.met,rw:m.rw,rh:m.rh,bg:getComputedStyle(e).backgroundColor};});
  const over=[];for(let i=0;i<boxes.length;i++)for(let k=i+1;k<boxes.length;k++){const a=boxes[i],c=boxes[k];if(Math.min(a.r,c.r)-Math.max(a.l,c.l)>1&&Math.min(a.b,c.b)-Math.max(a.y,c.y)>1)over.push(a.ct+' and '+c.ct);}
  const i=s.querySelector('img');return {title:t('support-title'),free:t('support-free'),why:t('support-why'),foot:t('support-foot'),out,cut,fs:r1(fs),boxes,over,img:i?{ok:i.complete&&i.naturalWidth>0,src:i.getAttribute('src'),w:r1(i.getBoundingClientRect().width),h:r1(i.getBoundingClientRect().height)}:null,box:[B.left,B.top,B.width,B.height].map(r1),scrolls:s.scrollHeight>s.clientHeight+1,vw:innerWidth,vh:innerHeight,menu:!!document.querySelector('[data-ct="menu-sheet"]')};};
const isUp=(p)=>p.evaluate(()=>!!document.querySelector('[data-ct="support"]')),menuUp=(p)=>p.evaluate(()=>!!document.querySelector('[data-ct="menu-sheet"]'));
const toast=(p,t)=>p.evaluate(t=>{const e=[...document.querySelectorAll('div')].filter(d=>!d.children.length&&(d.textContent||'').trim()===t).pop();if(!e)return null;const q=e.getBoundingClientRect(),k=document.createRange();k.selectNodeContents(e);return {l:q.left,r:q.right,t:q.top,b:q.bottom,lines:new Set([...k.getClientRects()].map(x=>Math.round(x.top))).size,cut:e.scrollWidth>e.clientWidth+1,fs:__ctDrawn.px(e),vw:innerWidth,vh:innerHeight};},t);
// ?open=thanks, as Stripe sends him back: the line, Home behind it, nothing else open, a clean address
const wayBack=async(b,name)=>{await goto(b.page,b.url+'?open=thanks',700);const t=await toast(b.page,THANKS),st=await b.page.evaluate(()=>({q:location.search+location.hash,home:!!document.querySelector('[data-ct="tile-ic-play"]'),up:!!document.querySelector('[data-ct="support"],[data-ct="menu-sheet"],[data-ct="welcome"]')}));await pic(b.page,name);
  return {ok:!!t&&t.l>=0&&t.r<=t.vw&&t.t>=0&&t.b<=t.vh&&!t.cut&&t.fs>=12&&st.home&&!st.up&&st.q==='',t,st};};
const rowTap=async(b)=>{const r=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="menu-support"]');if(!e)return null;e.scrollIntoView({block:'nearest'});const q=e.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};});if(!r)return false;await b.page.mouse.click(r.x,r.y);await b.settle(480);return isUp(b.page);};

const read0={};   // the menu without the links at each size
async function size(geo){const T=geo+' ';
  // the app without the links
  const f=await open('off',geo),paths=[];for(const w of ['support','thanks']){await goto(f.page,f.url+'?open='+w,900);
    paths.push([w,await isUp(f.page),!!(await toast(f.page,THANKS)),await f.page.evaluate(()=>location.search)]);}
  await openMenu(f);const a=read0[geo]=await f.page.evaluate(MENU);await pic(f.page,geo+'-off-menu');
  L.say(!!a&&a.rows.length>=8&&!a.support&&!a.rows.some(r=>/support/i.test(r[0]))&&paths.every(p=>!p[1]&&!p[2]&&p[3]===''),T+'TC-AC25g without the links the menu ('+(a?a.rows.length:0)+' buttons and links) has no row for it, and neither address shows anything',{paths,rows:a&&a.rows.map(r=>r[0]).filter(x=>/support/i.test(x))});await shut(f,geo+' off');
  // the app with them
  const b=await open('on',geo);await b.open();L.say(!(await isUp(b.page)),T+'TC-AC25h the app opens on Home with no sheet in front of it');await openMenu(b);const z=await b.page.evaluate(MENU);await pic(b.page,geo+'-on-menu');
  if(!z||!z.support||!z.share){L.say(false,T+'TC-AC25g the menu has the row Support the app',z&&z.rows.map(r=>r[0]));await shut(b,geo+' on');return;}
  const s=z.support,h=z.share,rowAt=z.rows.find(r=>/^menu-support-row\|/.test(r[0]));
  L.say(s.words==='Support the app'&&s.at[1]>=h.at[1]+h.at[3]&&Math.abs(s.at[3]-h.at[3])<=0.6&&s.face===h.face&&Math.abs(s.fs-h.fs)<=0.2&&!s.cut&&s.reach.met&&s.reach.rh>=43.5,T+'TC-AC25g the row "'+s.words+'" stands under Share the app, '+s.at[3]+' tall as it is ('+h.at[3]+'), with the same face and letters ('+s.fs+'), its words whole',{s,h});
  L.say(s.icon==='heart'&&/^none [12]/.test(s.line||'')&&!!s.ink&&!!h.ink&&Math.abs(Math.max(...s.ink)-Math.max(...h.ink))<=2.5,T+'TC-AC25g its heart is drawn as a line, '+(s.ink||[]).join(' by ')+', beside the share arrow\'s '+(h.ink||[]).join(' by '),{s:s.line,h:h.line});
  const mine=z.rows.filter(r=>!/^menu-support/.test(r[0])),names=!!a&&J(mine.map(r=>r[0]))===J(a.rows.map(r=>r[0])),last=(l)=>l[l.length-1][1][1],step=names?Math.round((last(mine)-last(a.rows))*10)/10:0,off=[];const cutAt=z.rows.indexOf(rowAt);if(names&&rowAt)mine.forEach((r,i)=>{const q=a.rows[i][1],low=i>=cutAt;/* by their order: on a small phone the links under it stand a little higher than the row itself does, without it */if(Math.abs(r[1][0]-q[0])>0.6||Math.abs(r[1][2]-q[2])>0.6||Math.abs(r[1][3]-q[3])>0.6||Math.abs(r[1][1]-q[1]-(low?step:0))>0.8)off.push(r[0]+' '+q.join()+' -> '+r[1].join());});
  L.say(names&&!!rowAt&&!off.length&&step>=rowAt[1][3]&&step<=rowAt[1][3]*1.25&&Math.abs(z.sh-a.sh-step)<=2,T+'TC-AC25g every row above it stands where it stands without the links, every row below exactly one row lower: the menu is '+z.sh+' tall with it and '+a.sh+' without (one row, '+step+'), on a screen of '+z.vh+(z.sh>z.ch+1?', and scrolls ('+z.ch+' of it show)':', whole on the screen'),{off:off.slice(0,4),names});
  // the sheet
  const up=await rowTap(b),v=await b.page.evaluate(SHEET);await pic(b.page,geo+'-on-sheet');
  if(!up||!v){L.say(false,T+'TC-AC25h a tap on the row opens the sheet',{up});await shut(b,geo+' on');return;}
  L.say(v.title==='Support '+NAME&&v.free===FREE&&v.why===WHY&&v.foot===FOOT&&!!v.img&&v.img.ok&&/icon-192\.png/.test(v.img.src)&&v.img.w>=40&&Math.abs(v.img.w-v.img.h)<0.6,T+'TC-AC25h the sheet has the app\'s icon and the words of his picture, "'+v.title+'", "'+v.free+'", and that it is no gift to a charity and not tax deductible',{title:v.title,free:v.free,why:v.why,foot:v.foot,img:v.img});
  const am=AMOUNTS.map(([k,t])=>[k,t,v.boxes.find(x=>x.ct==='support-'+k)]);
  L.say(am.every(([k,t,x])=>x&&x.t===t&&x.href===LINKS['support'+(k==='another'?'Another':k)]&&x.target==='_blank'&&/noopener/.test(x.rel||'')&&x.name.startsWith(t)&&/once/.test(x.name))&&new Set(am.map(x=>x[2]&&x[2].href)).size===4,T+'TC-AC25h $5, $10, $25 and Another amount, paid once, each with the link of its own',am.map(x=>[x[1],x[2]&&x[2].href,x[2]&&x[2].name]));
  const tight=v.boxes.filter(x=>x.h<43.5||x.w<43.5||!x.met||x.rh<43.5||x.rw<43.5).map(x=>x.ct+' '+x.w+'x'+x.h+', to a finger '+x.rw+'x'+x.rh);
  L.say(!v.out.length&&!v.cut.length&&!v.over.length&&!tight.length&&v.fs>=12&&!v.scrolls&&v.boxes.length===5&&v.box[0]>=0&&v.box[0]+v.box[2]<=v.vw&&v.box[1]>=0&&v.box[1]+v.box[3]<=v.vh,T+'TC-AC25h it stands whole on the screen ('+v.box.join(', ')+' of '+v.vw+'x'+v.vh+'), nothing cut, no letter under '+v.fs+', its '+v.boxes.length+' buttons 44 or more to a finger, none over another',{out:v.out,cut:v.cut,over:v.over,tight,scrolls:v.scrolls});
  const ways=[];const tapIn=async(sel)=>{const q=await b.page.evaluate(s=>{const e=document.querySelector(s);const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];},sel);await b.page.mouse.click(q[0],q[1]);await b.settle(480);};
  const beside=async()=>{const q=v.box,y=q[1]+q[3]+12<v.vh-2?q[1]+q[3]+12:q[1]+q[3]/2,x=q[1]+q[3]+12<v.vh-2?q[0]+q[2]/2:Math.max(3,q[0]/2);await b.page.mouse.click(x,y);await b.settle(480);};
  for(const [k,go] of [['the X',()=>tapIn('[data-ct="support-close"]')],['a tap beside it',beside],['Escape',async()=>{await b.page.keyboard.press('Escape');await b.settle(480);}],['Back',async()=>{await b.page.goBack({waitUntil:'commit',timeout:4000}).catch(()=>{});await b.settle(600);}]]){if(!(await isUp(b.page))&&!(await rowTap(b))){ways.push(k+': the sheet did not open again');continue;}await go();const st=[await isUp(b.page),await menuUp(b.page).catch(()=>false)];if(st[0]||!st[1])ways.push(k+(st[0]?' does not close it':' takes the menu away too'));}
  L.say(!ways.length,T+'TC-AC25h the X, a tap beside it, Escape and Back each close it, and the menu is there again'+(ways.length?' - BUT '+ways.join('; '):''),ways);
  // the website's line
  const p=await b.ctx.newPage();await p.goto(b.url+'site/index.html',{waitUntil:'load'});await p.evaluate(()=>{for(const i of document.images)i.loading='eager';window.scrollTo(0,document.documentElement.scrollHeight);});await p.waitForTimeout(500);await p.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));await p.waitForTimeout(150);
  const g=await p.evaluate(()=>{const f=document.querySelector('footer'),e=f&&f.querySelector('.give');if(!e)return null;const r1=v=>Math.round(v*10)/10,q=e.getBoundingClientRect(),F=f.getBoundingClientRect(),m=__ctDrawn.reach(e),o=[...f.querySelectorAll('a,p')].filter(x=>x!==e&&x.getBoundingClientRect().height>0).map(x=>[x.textContent.trim(),x.getBoundingClientRect()]).filter(([,r])=>Math.min(r.right,q.right)-Math.max(r.left,q.left)>1&&Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top)>1).map(x=>x[0]);
    return {t:e.textContent.trim(),box:[q.left,q.top,q.width,q.height].map(r1),foot:[F.top,F.bottom].map(r1),in:q.top>=F.top&&q.bottom<=F.bottom&&q.left>=0&&q.right<=innerWidth,cut:e.scrollWidth>e.clientWidth+1,rh:m.rh,met:m.met,fs:__ctDrawn.px(e),over:o,sw:document.documentElement.scrollWidth-innerWidth};});await pic(p,geo+'-on-site');
  L.say(!!g&&g.t==='Support the app'&&g.in&&!g.cut&&g.met&&g.rh>=43.5&&g.fs>=12&&!g.over.length&&g.sw<=0,T+'TC-AC25k the website\'s line "'+(g&&g.t)+'" stands at the foot of the page, whole, '+(g&&g.rh)+' to a finger, over nothing',g);
  if(g){await p.mouse.click(g.box[0]+g.box[2]/2,g.box[1]+g.box[3]/2);const ok=await p.waitForFunction(()=>!!document.querySelector('[data-ct="support"]'),null,{timeout:20000}).then(()=>true).catch(()=>false);await p.waitForTimeout(300);const st=await p.evaluate(()=>({menu:!!document.querySelector('[data-ct="menu-sheet"]'),home:!!document.querySelector('[data-ct="tile-ic-play"]'),q:location.search}));await pic(p,geo+'-on-from-site');
    L.say(ok&&!st.menu&&st.home&&st.q==='',T+'TC-AC25k a tap on it opens the app on Home with the sheet in front, and the address is clean again',{ok,st});}
  await p.close();
  // the way back at this size: the line of thanks over Home
  const w=await wayBack(b,geo+'-thanks');L.say(w.ok&&(geo==='se'?w.t.lines<=2:w.t.lines===1),T+'TC-AC25j Stripe brings him to Home, with one line, "'+THANKS+'", whole, on '+(w.t&&w.t.lines)+' line'+(w.t&&w.t.lines===1?'':'s')+' in letters of '+(w.t&&w.t.fs)+', and the address is clean',w);await shut(b,geo+' on');}

async function pay(){const T='kunal761 ',b=await open('on','kunal761');await b.open();await b.settle(2600);
  const keep=()=>b.page.evaluate(async()=>{const o={};for(const [n,s] of [['local',localStorage],['session',sessionStorage]])for(let i=0;i<s.length;i++)o[n+' '+s.key(i)]=s.getItem(s.key(i));let d=[];try{d=(await indexedDB.databases()).map(x=>x.name).sort();}catch(e){}return {o,d,c:document.cookie};});
  const asked=[];b.ctx.on('request',r=>{const u=new URL(r.url());if(u.hostname!=='127.0.0.1'&&!/^(data|blob):$/.test(u.protocol))asked.push(u.hostname);});
  await openMenu(b);await b.settle(600);const k0=await keep();asked.length=0;await rowTap(b);const got=[];
  for(const [k,t] of AMOUNTS){const wait=b.ctx.waitForEvent('page',{timeout:6000}).catch(()=>null);await b.tapCt('support-'+k,0);const q=await wait;if(!q){got.push([t,null]);continue;}await q.waitForLoadState('domcontentloaded').catch(()=>{});got.push([t,q.url(),await q.evaluate(()=>window.opener===null&&document.referrer==='').catch(()=>null)]);await q.close();await b.settle(480);}
  const still=await b.page.evaluate(SHEET),k1=await keep();
  L.say(got.length===4&&got.every(([,u,f],i)=>u===LINKS['support'+['5','10','25','Another'][i]]&&f===true)&&!!still&&still.menu&&still.foot===FOOT,T+'TC-AC25i each amount opens the page of its own link beside the app, which stays as it was: '+got.map(x=>x[0]+' '+(x[1]||'NOTHING').replace('https://','')).join(', '),got);
  const news=Object.keys(k1.o).filter(k=>!(k in k0.o)),named=Object.entries(k1.o).filter(([k,v])=>/stripe|thank|support/i.test(k+' '+v)).map(x=>x[0]);
  L.say(Object.keys(k0.o).length>2&&!news.length&&!named.length&&J(k0.d)===J(k1.d)&&k0.c===k1.c,T+'TC-AC25i nothing is stored: the same '+Object.keys(k1.o).length+' names in the browser\'s store as before the first tap, none of them with a word of it, no new database, no cookie',{news,named});
  const else_=[...new Set(asked.filter(h=>h!=='buy.stripe.com'))];L.say(asked.length>=4&&!else_.length,T+'TC-AC25i nobody but Stripe is asked for anything while he does it'+(else_.length?' - BUT '+else_.join(', '):''),{asked:asked.length,else_});
  // no connection
  await b.ctx.setOffline(true);const wait=b.ctx.waitForEvent('page',{timeout:1500}).catch(()=>null);await b.tapCt('support-10',300);const none=await wait,off=await b.page.evaluate(SHEET);await b.ctx.setOffline(false);await b.settle(480);const w2=b.ctx.waitForEvent('page',{timeout:6000}).catch(()=>null);await b.tapCt('support-10',0);const back=await w2;const u2=back?back.url():null;if(back)await back.close();await b.settle(300);const on=await b.page.evaluate(SHEET);
  L.say(none===null&&!!off&&off.foot==='You are offline. The page of Stripe needs a connection.'&&!off.out.length&&u2===LINKS.support10&&on.foot===FOOT,T+'TC-AC25m with no connection the tap opens nothing and the sheet says "'+(off&&off.foot)+'"; with it back the same tap opens the page',{none:!!none,off:off&&off.foot,u2,on:on&&on.foot});
  // the way back
  const k2=await keep(),tk=await wayBack(b,'thanks');
  let gone=false;for(let i=0;i<24&&!gone;i++){await b.settle(500);gone=!(await toast(b.page,THANKS));}const k3=await keep(),n3=Object.keys(k3.o).filter(k=>!(k in k2.o)&&!(k in k1.o)),m3=Object.entries(k3.o).filter(([k,v])=>/stripe|thank|support/i.test(k+' '+v)).map(x=>x[0]);await b.page.reload({waitUntil:'domcontentloaded'});await b.page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length&&!document.getElementById('boot');},null,{timeout:30000});await b.settle(700);
  L.say(tk.ok&&gone&&!(await toast(b.page,THANKS))&&!m3.length&&!n3.length,T+'TC-AC25j the line goes by itself, is not said again after a reload, and nothing of it is stored',{gone,m3,n3});await shut(b,'pay');
  const w=await open('on','kunal761',{welcome:true,name:'g638-first'});await goto(w.page,w.url+'?open=thanks',700);
  const f=[!!(await toast(w.page,THANKS)),await w.page.evaluate(()=>!!document.querySelector('[data-ct="welcome"]'))];await goto(w.page,w.url,700);const n=await w.page.evaluate(()=>!!document.querySelector('[data-ct="welcome"]'));
  L.say(f[0]&&!f[1]&&n,T+'TC-AC25j in a browser that knows nothing of him the line stands on Home with no welcome in front of it, and his next visit has the welcome',{f,n});await shut(w,'first');}

async function stores(){const T='kunal761 ',b=await open('on','kunal761');await b.open();const PK='android-app://'+S.package;
  // a page of the app as another browser would show it: who opened the window, whose phone it is, and whether it stands in a window of its own
  const page=async(o,path_)=>{const p=o.p||await b.ctx.newPage();if(!o.p)await p.addInitScript(o=>{try{const once=sessionStorage.getItem('t638');Object.defineProperty(Document.prototype,'referrer',{configurable:true,get:()=>once?(o.then||''):o.ref});sessionStorage.setItem('t638','1');
      if(o.droid)Object.defineProperty(Navigator.prototype,'userAgent',{configurable:true,get:()=>'Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36'});
      const m0=window.matchMedia.bind(window);window.matchMedia=q=>/display-mode: *standalone/.test(q)?{matches:!!o.own,media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}}:m0(q);}catch(e){}},{ref:o.ref,then:o.then,droid:!!o.droid,own:!!o.own});
    p.on('pageerror',e=>errs.push('stores: '+String(e.message||e).slice(0,160)));await goto(p,b.url+(path_||''),700);return p;};
  const look=async(p)=>{const sheet=await isUp(p);if(sheet){await p.keyboard.press('Escape');await p.waitForTimeout(350);}await p.evaluate(()=>document.querySelector('[data-ct="home-menu"]').click());await p.waitForTimeout(450);const r=await p.evaluate(()=>({menu:!!document.querySelector('[data-ct="menu-share"]'),row:!!document.querySelector('[data-ct="menu-support"]')}));return Object.assign(r,{sheet});};
  const R={};{const p=await page({ref:PK+'/'},'?open=support');R.app=await look(p);await page({p},'?open=support');R.later=await look(p);await p.close();}
  {const p=await page({ref:b.url+'site/',droid:true,own:true},'?open=support');R.front=await look(p);await p.close();}
  L.say([R.app,R.later,R.front].every(r=>r.menu&&!r.row&&!r.sheet),T+'TC-AC25l in the window the Android app opened there is no row, and the website\'s own address opens no sheet; so on the next page of that window, and where that app opened our front page first',R);
  const Y={};{const p=await page({ref:'android-app://com.example.reader/',droid:true},'');Y.other=await look(p);await p.close();}{const p=await page({ref:b.url+'site/',droid:true,own:false},'');Y.tab=await look(p);await p.close();}{const p=await page({ref:'',droid:true,own:true},'');Y.icon=await look(p);await p.close();}
  {const p=await page({ref:PK+'.other/',droid:true},'');Y.near=await look(p);await p.close();}
  L.say(Object.values(Y).every(r=>r.menu&&r.row),T+'TC-AC25l the row is there where it is the website: opened from another app, from our front page in a tab, from an icon on the Home Screen, from an app whose name only begins like ours',Y);
  // the word a store's app sends about an age, whatever it says
  const said=[];for(const [nm,m] of [['13 to 15',{lower:13,upper:15,change:''}],['0 to 12',{lower:0,upper:12}],['18 and over',{lower:18,upper:null}],['not shared',{say:'hidden'}]]){const p=await page({ref:''},'?open=support');const before=await isUp(p);await p.evaluate(m=>{const c=new MessageChannel();window.postMessage('',window.location.origin,[c.port2]);c.port1.postMessage(JSON.stringify(m));},m);await p.waitForTimeout(500);const after=await isUp(p),r=await look(p);said.push([nm,before,after,r.row,r.menu]);await p.close();}
  L.say(said.every(x=>x[1]===true&&x[2]===false&&x[3]===false&&x[4]===true),T+'TC-AC25l an age group comes from a store\'s app alone, so with any word of one the row is gone and an open sheet closes: nobody the app knows to be under 18 is asked for money ('+said.map(x=>x[0]).join(', ')+')',said);
  await shut(b,'stores');}

L.run(async()=>{
  if(!known(L,'CT_G638_ONLY',PARTS)||!known(L,'CT_G638_GEOS',ALL))return;
  if(ONLY.length<PARTS.length||GEOS.length<ALL.length)L.note('638 NARROWED ('+ONLY.join(',')+(ONLY.includes('menu')?'; '+GEOS.join(','):'')+'): a part of this gate ran');
  if(ONLY.includes('node'))node();
  if(ONLY.some(k=>k!=='node')){const a=bundle('on'),z=bundle('off');if(!a.ok||!z.ok){L.say(false,'TC-AC25a the two apps could not be built from this tree',{on:a.log,off:z.log});return;}
    if(ONLY.includes('menu'))for(const g of GEOS)await size(g);
    if(ONLY.includes('pay'))await pay();
    if(ONLY.includes('stores'))await stores();
    L.say(!errs.length,'TC-AC25o zero app errors in every page that was opened',errs.slice(0,4));}
},'638-support-the-app-one-quiet-line');
