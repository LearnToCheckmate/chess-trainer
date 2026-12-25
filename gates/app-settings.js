#!/usr/bin/env node
// gates/app-settings.js - ONE PLACE HOLDS THE APP'S NAME, ADDRESS AND SELLER: app-settings.json at the root of the repository.
// [WB1, batch 18 #557, builder seat B3; jobs/one-place-holds-the-apps-name-address-and-seller-2026-12-23]
//
// WHY A SCRIPT AND NOT A LOOK-UP: the site is served as plain files, with no build step on the server. So a file that shows one of the six values
// carries a MARK where the value stands, this script writes the value there, and the filled file is the one that is committed and served.
// Change a value in app-settings.json, build, and every place changes. Nobody types the name or the address in a file: gate 516 refuses it.
//
//   node gates/app-settings.js write                           fill every mark in the tree (gates/build.sh does this on every real build)
//   node gates/app-settings.js check                           change nothing; exit 1 and name each file that is out of date; say what is still empty
//   node gates/app-settings.js out <dir> [--settings <file>]   the same files filled from another settings file, written under <dir> (a trial)
//
// THE MARKS
//   .html, every one at the root and under site/ and store/ (not chess-tracker.html, the project's old plan page):
//     data-app="name"                      the element's whole content is that value
//     data-app="Terms of Service · {name}" the same with words around it
//     data-app-href="{address}terms.html"  the value stands in that attribute (href here; content, src and any other work the same way)
//     data-app-in="name=<today's name>"   the value stands somewhere in the element's own words, and is these words today: for a sentence. The script puts
//                                          the new value in their place and into the mark. Unlike a <span> around the name it leaves the sentence one piece of
//                                          text, so its letters stand to the pixel where they stood. Not for a value that may be empty.
//     data-app="seller" data-app-else="{maker}"   what the element says while its value is empty, where something true can be said without it. Then the place is
//                                          no gap: the pages name the maker until the company exists. The day it does, "seller" is filled in and every place says the company.
//   chess.jsx and functions/index.js: the one line   const APP_SET={...};   // app-settings.json
//   manifest.webmanifest: its "name" and its "short_name".
//   og-card.jpg, the picture a shared link shows, cannot be written here: it is drawn from site/share-picture.html, a page with marks, by
//     node gates/draw-share-picture.js, and remembers the page and the picture on it that it was drawn from. write and check say when it is older than either.
//     Google Play's banner carries the name too. BOTH AT ONCE, after a new name and a build: node store/pictures.js --set banner,share
//   <file>.tpl under site/, store/, android/, ios/ or host/, for a file that cannot carry a mark (JSON, XML, Gradle, YAML, text): {{name}}, or
//     {{package|the words to write while it is empty}}. <file>, beside it, is written from it.
//
// THE VALUES: name, shortName, address (whole, ending in /), seller, email, package; formerAddress, which is empty until the app has moved; nextAddress, the address the app will
//   move to (THE THREE ADDRESSES, below); maker, whom the pages name while there is no seller; and the four payment links of Support the app (SUPPORT THE APP, below). Made from them: NAME (capitals), host (the address as people
//   read it: no https://, no last /), domain and path (the same address in its two parts, name.example and /path/, which the store files ask for one
//   by one); formerHost, formerDomain, formerFolder and formerAccount (the address before the move in its parts, and today's while the app has not moved: "name.example/path",
//   "name.example", "path", "name"); nextHost, nextDomain and nextPath (the next address in its parts, and today's where there is no next one); and in .html only: logo (the wordmark in its two colours, its words run together), logoLines (the same with its words apart, for two lines), mailto (the email as a link) and
//   servedBy (the privacy page's sentence on who serves the app at these addresses). And what is there only once the four payment links are: supportHost and supportDoor (for an attribute),
//   stripeWhen, supportPay and supportRefund (words of the pages). data-app-else="" on an element says that it stands empty until then, and that this is no gap.
//
// THE THREE ADDRESSES (his word of 24 Dec 2026, when he had bought the next one). "address" is where the app answers TODAY, and every link the app hands out is made from it: a link a
//   player shares today must open today. "nextAddress" is bought and has no page behind it before the move, so it stands only in what is prepared for the stores, which come after the move:
//   the answers for their forms, the Android project, his pages of steps. The app and the functions do not even get it (NOT_IN_APP), so nothing in them can send a player there. On the day
//   of the move "address" becomes the next one and "formerAddress" today's; read() refuses a file in which two of the three are mixed up, and gate 516 names every door that hands out a link.
//
// SUPPORT THE APP (AC25, batch 18; his question 342 of 24 Dec 2026; story US-R454, gate 638). "support5", "support10", "support25" and "supportAnother" are four Payment Links of his account at
//   Stripe, one for each button of the sheet. THEY ARE THE SWITCH: while they are empty no player sees the row in the menu, the sheet, the line at the foot of the website or a word about it on the
//   privacy and refunds pages; filled in, all four at once, one build turns all of it on, on the website. Never in the two store apps: the iPhone app's copies are made without the links
//   (ios/build-web.js), and the Android app, which is this website, is known by its window (chess.jsx, STORE_APP). There it comes with the stores' own way of paying, together with Pro.
//   IN STRIPE, for each link: paid once and not again each month; 5, 10 and 25 dollars, and for the fourth the customer chooses what to pay; the button says Pay and not Donate (a link of
//   donate.stripe.com is refused here: it is no gift to a charity); and after the payment Stripe sends the customer to the app's address with ?open=thanks behind it, which opens Home with one line
//   of thanks. No key of Stripe's is asked for anywhere, and our server has no part in it: functions/index.js does not even get the links.
//   ON THAT DAY also set the day at the top of privacy.html and refund.html, for their words change with the links. A link of Stripe's test page (test_) works in a trial only (CT_SETTINGS).
//
// AN EMPTY VALUE IS KUNAL'S TO FILL IN, and nobody invents one. Where it should stand the element shows its data-app-else words when it has some, else its data-gap words, or
//   "[to be filled in before the store opens]", and carries class ph, the colour the pages mark a gap with; an attribute that needs it is left out.
//
// MOVING TO A NEW ADDRESS (WB4, seat B12; story US-R327; gate 514). A phone keeps what the app has saved under the address it was saved at, so a new address opens empty. The way over is
// built (chess.jsx, search MOVE) and off: it is on when address is the new one and formerAddress the one before. write refuses a new address that says neither the former one nor "none".
//   On that day "address" = "nextAddress" and "formerAddress" = the address of today, three words in one file; "nextAddress" stays as it is.
//   HIS STEPS, each with its button, are the page host/steps.html; what a landing does on that day is claude/agents/wb15/the-day-it-goes-on.md (WB15).
//   1. The new address must answer on its own, beside the old one. A custom domain on this repository's own GitHub Pages does not do, as far as we know (GitHub's own page about it
//      could not be opened from the build machine): every visit of the old address is then sent on to the new one, no page of ours opens there again, and nobody can reach what was
//      saved there.
//   2. His part, before the switch: the new address in Firebase, Authentication, Settings, Authorized domains (and in the API key's own list of websites, where it has one). Without it
//      nobody can sign in at the new address.
//   3. The new address must not send the header Cross-Origin-Opener-Policy: same-origin: it parts the new page from the one that opened it, and only the way by file is left.
//   4. The same build goes to both addresses, and the old one stays up for as long as people may still come there. The privacy page names the move.
//   An icon on a Home Screen keeps opening the old address for ever. On an iPhone it has a store of its own, so its owner saves a file there, adds the new address from Safari, and
//   picks the file up in the new icon; the app tells him the three steps. Signed in, his account brings lessons, ratings and lists by itself.
'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const KEYS=['name','shortName','address','seller','email','package'],MOVED='formerAddress',NEXT='nextAddress',MAKER='maker',SUPPORT=['support5','support10','support25','supportAnother'],MAY_MISS=[MOVED,NEXT,MAKER,...SUPPORT];   // MAY_MISS: a file without one of them has it empty
const NOT_IN_APP=[NEXT,MAKER];   // what the app's and the functions' own line does not hold: neither has a use for it, and the next address must not be within their reach
const PAY_AT='buy.stripe.com';   // where the four links of Support the app lead
const GAP='[to be filled in before the store opens]';
const PLAN_PAGES=['chess-tracker.html','chess-tracker.template.html'];   // gen_tracker.py's page about the project, not the app
const FOLDERS=['site','store','android','ios','host'];                   // read when they are there
const JS_FILES=['chess.jsx','functions/index.js'];
const JS_LINE=/^(const APP_SET=)\{.*\}(;[ \t]*\/\/ app-settings\.json.*)$/gm;

// ── THE SETTINGS FILE ──────────────────────────────────────────────────────────────────────────────────────────
function read(file){
  let S;const name=path.basename(file);
  try{S=JSON.parse(fs.readFileSync(file,'utf8'));}catch(e){throw new Error(name+' cannot be read: '+e.message);}
  const bad=[];
  for(const k of KEYS)if(typeof S[k]!=='string')bad.push('"'+k+'" is missing or is not text');
  for(const k of MAY_MISS)if(S[k]===undefined)S[k]='';
  for(const k of Object.keys(S))if(!KEYS.includes(k)&&!MAY_MISS.includes(k))bad.push('"'+k+'" is not one of its values');
  if(!bad.length){
    for(const k of KEYS.concat(MAY_MISS))if(typeof S[k]!=='string')bad.push('"'+k+'" is not text');else if(S[k]!==S[k].trim()||/[\u0000-\u001f\u2028\u2029]/.test(S[k]))bad.push('"'+k+'" has a space at an end or a line break in it');
    for(const k of ['name','shortName','address'])if(!S[k])bad.push('"'+k+'" is empty: the app cannot do without it');
    for(const k of ['address',MOVED,NEXT])if(S[k]&&!(k===MOVED&&S[k]==='none')&&!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(\/[A-Za-z0-9._~-]+)*\/$/.test(S[k]))bad.push('"'+k+'" is not of the form https://name.example/ or https://name.example/path/, with the / at the end');
    if(S[MOVED]&&S[MOVED]===S.address)bad.push('"'+MOVED+'" is the address itself: it is the one the app had before, or empty, or none');
    // the three addresses, not mixed up (THE THREE ADDRESSES): before the move address and nextAddress differ and formerAddress is empty; after it address is the next one and formerAddress the first
    if(S[NEXT]){if(S[NEXT]===S[MOVED])bad.push('"'+NEXT+'" and "'+MOVED+'" are the same address: the one the app goes to and the one it comes from are mixed up');
      else if(S[NEXT]===S.address&&!S[MOVED])bad.push('"address" is the next address already, and "'+MOVED+'" does not say which one the app had before: every link the app hands out would open there today');
      else if(/^https?:/.test(S[MOVED])&&S.address!==S[NEXT])bad.push('"'+MOVED+'" is filled in, so the app has moved, and "address" is not the next address');}
    if(S.email&&!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(S.email))bad.push('"email" is not an email address');
    if(S.package&&!/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)+$/.test(S.package))bad.push('"package" is not of the form com.example.app (small letters, digits and _)');
    // SUPPORT THE APP: each a link of Stripe's or empty, all four or none, no two the same (a link pasted twice would let the 5 dollar button take 25)
    for(const k of SUPPORT)if(S[k]&&!/^https:\/\/buy\.stripe\.com\/(test_)?[A-Za-z0-9]+$/.test(S[k]))bad.push('"'+k+'" is not a payment link of Stripe, https://'+PAY_AT+'/ and letters and digits');
    {const has=SUPPORT.filter(k=>S[k]),no=SUPPORT.filter(k=>!S[k]);if(has.length&&no.length)bad.push('Support the app needs its four links or none: '+no.map(k=>'"'+k+'"').join(', ')+(no.length>1?' are':' is')+' empty');
      for(const k of has)if(has.find(x=>S[x]===S[k])!==k)bad.push('"'+k+'" is the same link as "'+has.find(x=>S[x]===S[k])+'"');}
  }
  if(bad.length)throw new Error(name+': '+bad.join('; '));
  return S;
}
const appName=()=>read(path.resolve(__dirname,'..','app-settings.json')).name;   // for a gate that reads the name on a screen: it goes on reading right when the name changes
const emptyKeys=(S)=>KEYS.filter(k=>!S[k]);
const supportOn=(S)=>SUPPORT.every(k=>!!S[k]);
const supportTry=(S)=>SUPPORT.filter(k=>/\/test_/.test(S[k]||''));   // links of Stripe's test page, where nobody can pay
const noSupport=(S)=>Object.assign({},S,...SUPPORT.map(k=>({[k]:''})));   // the same settings with Support the app off: what the iPhone app is made with
// the address this tree was last filled with, when the settings file now names another and does not say what becomes of what people have saved at the first
function movedWithoutAWord(root,S){let was='';try{const m=/^const APP_SET=(\{.*\});[ \t]*\/\/ app-settings\.json/m.exec(fs.readFileSync(path.join(root,'chess.jsx'),'utf8'));was=m?JSON.parse(m[1]).address:'';}catch(e){}
  return (was&&was!==S.address&&S[MOVED]!==was&&S[MOVED]!=='none')?was:null;}
const bare=(a)=>a.replace(/^https:\/\//,'').replace(/\/$/,'');
const former=(S)=>/^https?:/.test(S[MOVED]||'')?S[MOVED]:S.address;   // the address before the move; while there was none, today's
const next=(S)=>S[NEXT]||S.address;   // the address the stores are given: the one the app moves to, and today's while there is no other
function values(S){const u=new URL(S.address),f=new URL(former(S)),x=new URL(next(S)),on=supportOn(S);return Object.assign({},S,{supportHost:on?PAY_AT:'',supportDoor:on?'support':'',nextAddress:next(S),nextHost:bare(next(S)),nextDomain:x.hostname,nextPath:x.pathname,NAME:S.name.toUpperCase(),host:bare(S.address),domain:u.hostname,path:u.pathname,formerHost:bare(former(S)),formerDomain:f.hostname,formerFolder:f.pathname.replace(/^\/|\/$/g,''),formerAccount:f.hostname.split('.')[0]});}

// ── ONE FILE OF EACH KIND ──────────────────────────────────────────────────────────────────────────────────────
const esc=(s)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const HTML_ONLY={
  logo:(S)=>{const w=S.name.split(/\s+/);return esc(w[0])+'<span>'+esc(w.slice(1).join(''))+'</span>';},        // the first word white, the rest blue
  logoLines:(S)=>{const w=S.name.split(/\s+/);return esc(w[0])+'<span>'+esc(w.slice(1).join(' '))+'</span>';},
  mailto:(S)=>S.email?'<a href="mailto:'+esc(S.email)+'">'+esc(S.email)+'</a>':'',
  /* AC25: said only while the four links are there. Whoever changes these words reads the proofs of svc-stripe and pay-support in store/pages/proof.tsv again; the third is his to read (refund.html) */
  stripeWhen:(S)=>'<strong>Stripe</strong>: only when you open Manage subscription'+(supportOn(S)?' or tap an amount under Support the app':'')+'.',
  supportPay:(S)=>supportOn(S)?'<b>Support the app:</b> You pay on a page of Stripe. Stripe has your payment details and what you type there, such as your email, and keeps the records the law asks it to keep. In our account at Stripe we see your payment and your email, never your card number. Neither the app nor our database keeps anything about it.':'',
  supportRefund:(S)=>supportOn(S)?'If you paid to support the app and did not mean to, contact us within 14 days of that payment, and we will review a refund request in good faith.':'',
  /* WB15: GitHub serves an address of its own, Cloudflare every other one (host/). Whoever changes these words reads the proofs of svc-github in store/pages/proof.tsv again */
  servedBy:(S)=>{const git=(a)=>/\.github\.io$/.test(new URL(a).hostname),G='<strong>GitHub Pages</strong>',C='<strong>Cloudflare</strong>',one=' serves the app. It logs each visitor\'s internet address, for security.';
    if(git(S.address))return G+one;return git(former(S))?C+' serves the app, and '+G+' does at its former address. Both log each visitor\'s internet address, for security.':C+one;}};
// a mark's words with its values put in; null when a value it needs is empty
function expand(tpl,S,where,inTag){
  const V=values(S);const known=(k)=>Object.prototype.hasOwnProperty.call(V,k)||(!inTag&&Object.prototype.hasOwnProperty.call(HTML_ONLY,k));
  const t=/[{}]/.test(tpl)?tpl:'{'+tpl+'}';let empty=false,n=0;
  const out=t.replace(/\{([^{}]*)\}/g,(m,k)=>{if(!known(k))throw new Error(where+': "'+k+'" is not a value of app-settings.json (in the mark "'+tpl+'")');
    n++;const v=HTML_ONLY[k]?HTML_ONLY[k](S):esc(V[k]);if(!v)empty=true;return v;});
  if(!n||/[{}]/.test(t.replace(/\{[^{}]*\}/g,'')))throw new Error(where+': the mark "'+tpl+'" names no value, or has a brace too many');
  return empty?null:out;
}
// where the element that opens just before `from` closes: the place of its end tag
function closes(text,tag,from,where){const same=new RegExp('<(/?)'+tag+'\\b[^>]*>','gi');same.lastIndex=from;let depth=1,c;while(depth&&(c=same.exec(text)))depth+=c[1]?-1:1;if(depth)throw new Error(where+': the marked element is never closed');return c.index;}
const TOKEN=()=>/<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1\s*>|<([a-zA-Z][\w-]*)((?:\s+[^\s"'<>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'<>=`]+))?)*)(\s*\/?)>/g;
// data-app-in: the words of the mark, in the element's own words, become the value of today, and so do the words of the mark
function fillIn(text,S,file){
  const V=values(S),token=TOKEN();let marks=0,m;
  while((m=token.exec(text))){const a=m[2]&&/\sdata-app-in="([^"]*)"/.exec(m[3]);if(!a)continue;const where=file+' <'+m[2]+'>',from=token.lastIndex;
    const k=a[1].slice(0,Math.max(0,a[1].indexOf('='))),old=a[1].slice(k.length+1);if(!V[k]||!old)throw new Error(where+': data-app-in is written key=words, and "'+(k||a[1])+'" must be a value that is never empty');
    const end=closes(text,m[2],from,where);let n=0;const now=esc(V[k]);
    const inner=text.slice(from,end).split(/(<!--[\s\S]*?-->|<[^>]*>)/).map((x,i)=>i%2?x:x.split(old).reduce((s,y)=>{n++;return s+now+y;})).join('');
    if(!n)throw new Error(where+': its words "'+old+'" are not in it');
    const tag=m[0].replace(' data-app-in="'+a[1]+'"',' data-app-in="'+k+'='+now+'"');text=text.slice(0,m.index)+tag+inner+text.slice(end);token.lastIndex=m.index+tag.length;marks+=n;}
  return {text,marks};
}
function fillHtml(text,S,file){
  const first=fillIn(text,S,file);text=first.text;
  let out='',at=0,marks=first.marks;
  const token=TOKEN();
  let m;while((m=token.exec(text))){
    if(!m[2]||!/\sdata-app(?:[\s=-]|$)/.test(m[3].replace(/\sdata-app-in="[^"]*"/,'')))continue;   // a comment, a script, a style, or an element with no other mark
    const tag=m[2],where=file+' <'+tag+'>',attrs=[];
    for(const a of m[3].matchAll(/(\s+)([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'<>=`]+)))?/g))attrs.push({sp:a[1],k:a[2],v:a[3]!==undefined?a[3]:a[4]!==undefined?a[4]:a[5],raw:a[0]});
    const get=(k)=>attrs.find(a=>a.k===k);
    const put=(k,v,before)=>{const a=get(k);if(a){if(a.v!==v){a.v=v;a.raw=a.sp+k+'="'+v+'"';}}else attrs.splice(before<0?attrs.length:before,0,{sp:' ',k,v,raw:' '+k+'="'+v+'"'});};
    const drop=(k)=>{const i=attrs.findIndex(a=>a.k===k);if(i>=0)attrs.splice(i,1);};
    for(const a of attrs.filter(a=>/^data-app-(?!(?:in|else)$)/.test(a.k))){const k=a.k.slice(9);if(!k||!a.v)throw new Error(where+': the mark '+a.k+' is empty');
      const v=expand(a.v,S,where,true);if(v===null)drop(k);else put(k,v,attrs.indexOf(a));marks++;}
    const whole=get('data-app');let end=token.lastIndex,inner=null;
    if(whole){if(!whole.v)throw new Error(where+': the mark data-app is empty');if(/\//.test(m[4]))throw new Error(where+': an element that closes itself has no content to fill');
      end=closes(text,tag,end,where);const other=get('data-app-else');let v=expand(whole.v,S,where,false);if(v===null&&other)v=other.v===''?'':expand(other.v,S,where,false);const cls=(get('class')||{v:''}).v.split(/\s+/).filter(x=>x&&x!=='ph');
      if(/\sdata-app[\s=-]/.test(text.slice(token.lastIndex,end)))throw new Error(where+': a mark stands inside another mark');
      if(v===null){const g=get('data-gap');inner=g&&g.v?g.v:GAP;put('class',cls.concat('ph').join(' '),0);}
      else{inner=v;if(get('class')){if(cls.length)put('class',cls.join(' '),0);else drop('class');}}
      marks++;}
    out+=text.slice(at,m.index)+'<'+tag+attrs.map(a=>a.raw).join('')+m[4]+'>'+(inner===null?'':inner);
    at=inner===null?token.lastIndex:end;token.lastIndex=at;
  }
  return {text:out+text.slice(at),marks};
}
function fillJs(text,S,file){
  const n=(text.match(JS_LINE)||[]).length;
  if(n!==1)throw Object.assign(new Error(file+': the line "const APP_SET={...};   // app-settings.json" must stand there once; it stands there '+n+' times'),{noLine:n===0});
  const own={},apart=/^functions\//.test(file)?NOT_IN_APP.concat(SUPPORT):NOT_IN_APP;for(const k of Object.keys(S))if(!apart.includes(k))own[k]=S[k];   // the server has no part in Support the app, so it does not get the links
  return {text:text.replace(JS_LINE,(m,a,b)=>a+JSON.stringify(own)+b),marks:1};
}
function fillManifest(text,S,file){
  let d;try{d=JSON.parse(text);}catch(e){throw new Error(file+' cannot be read: '+e.message);}
  if(d.name===S.name&&d.short_name===S.shortName)return {text,marks:2};
  d.name=S.name;d.short_name=S.shortName;return {text:JSON.stringify(d,null,2)+'\n',marks:2};
}
function fillTpl(text,S,file){
  const V=values(S),to=file.replace(/\.tpl$/,'');let marks=0;
  const put=/\.(json|webmanifest)$/.test(to)?(s)=>JSON.stringify(s).slice(1,-1):/\.(xml|plist|html|svg|storyboard|entitlements)$/.test(to)?esc:(s)=>s;
  const out=text.replace(/\{\{([^{}|]*)(?:\|([^{}]*))?\}\}/g,(m,k,alt)=>{if(!Object.prototype.hasOwnProperty.call(V,k))throw new Error(file+': "'+k+'" is not a value of app-settings.json');
    marks++;return put(V[k]||(alt===undefined?GAP:alt));});
  if(!marks)throw new Error(file+': a template with no {{value}} in it');
  return {text:out,marks};
}

// ── THE FILES ──────────────────────────────────────────────────────────────────────────────────────────────────
function walk(root,dir,out){let es=[];try{es=fs.readdirSync(path.join(root,dir),{withFileTypes:true});}catch(e){return out;}
  for(const e of es){if(e.name==='node_modules'||e.name==='www' /* what a build makes there: ios/build-web.js, host/build.js */||e.name.startsWith('.git'))continue;const r=dir+'/'+e.name;if(e.isDirectory())walk(root,r,out);else if(e.isFile())out.push(r);}return out;}
// every file that carries a value: {file: what is written, from: what it is written from, fill}
function files(root){
  const out=[];const has=(f)=>fs.existsSync(path.join(root,f));
  for(const f of fs.readdirSync(root).sort())if(/\.html$/.test(f)&&!PLAN_PAGES.includes(f))out.push({file:f,from:f,fill:fillHtml});
  if(has('manifest.webmanifest'))out.push({file:'manifest.webmanifest',from:'manifest.webmanifest',fill:fillManifest});
  for(const f of JS_FILES)if(has(f))out.push({file:f,from:f,fill:fillJs});
  for(const d of FOLDERS)for(const f of walk(root,d,[]).sort()){
    if(/\.tpl$/.test(f))out.push({file:f.replace(/\.tpl$/,''),from:f,fill:fillTpl});
    else if(/\.html$/.test(f)&&(d==='site'||d==='store'))out.push({file:f,from:f,fill:fillHtml});}
  return out;
}
// what each of them says today and what it should say
function compute(root,S,only){
  return files(root).filter(f=>!only||only.includes(f.file)).map(f=>{const src=fs.readFileSync(path.join(root,f.from),'utf8');const r=f.fill(src,S,f.from);
    const now=f.from===f.file?src:(()=>{try{return fs.readFileSync(path.join(root,f.file),'utf8');}catch(e){return null;}})();
    return {file:f.file,from:f.from,now,text:r.text,marks:r.marks,ok:now===r.text};});
}
// ── THE PICTURE ────────────────────────────────────────────────────────────────────────────────────────────────
// draw-share-picture.js writes into the picture, as a remark no viewer shows (a JPEG's comment), what it was drawn from: the md5 of the page with every picture the page
// shows (his own picture of question 335 since WB17, site/pics/top-wide.webp), so that a new picture asks for a new drawing as a new name does. A JPEG since WB17: a photo
// as a PNG weighed 500 KB, and a message app shows a heavy picture late or not at all.
const PICTURE={file:'og-card.jpg',page:'site/share-picture.html',key:'drawn-from'};
const md5=(b)=>crypto.createHash('md5').update(b).digest('hex');
// the pieces of a JPEG before its picture: [marker, from, to] of each, the two bytes of length left out
function pieces(b){const out=[];if(!b||b[0]!==0xff||b[1]!==0xd8)return out;for(let i=2;i+4<=b.length&&b[i]===0xff&&b[i+1]!==0xda;){const n=b.readUInt16BE(i+2);out.push([b[i+1],i+4,i+2+n]);i+=2+n;}return out;}
const jpegSize=(b)=>{const f=pieces(b).find(x=>x[0]>=0xc0&&x[0]<=0xcf&&![0xc4,0xc8,0xcc].includes(x[0]));return f?{w:b.readUInt16BE(f[1]+3),h:b.readUInt16BE(f[1]+1)}:null;};
function jpegNote(b,key){for(const [m,a,z] of pieces(b))if(m===0xfe){const t=b.toString('latin1',a,z),k=t.indexOf('=');if(t.slice(0,k)===key)return t.slice(k+1);}return null;}
// the same picture with the remark "key=text" in it, behind the piece every JPEG begins with
function putNote(b,key,text){const p=pieces(b).filter(x=>x[0]>=0xe0&&x[0]<=0xef),at=p.length?p[p.length-1][2]:2,t=Buffer.from(key+'='+text,'latin1'),n=Buffer.alloc(4);n[0]=0xff;n[1]=0xfe;n.writeUInt16BE(t.length+2,2);return Buffer.concat([b.slice(0,at),n,t,b.slice(at)]);}
function pictureFrom(root){const pg=path.join(root,PICTURE.page),src=fs.readFileSync(pg),h=crypto.createHash('md5').update(src);
  for(const m of src.toString('utf8').replace(/<!--[\s\S]*?-->/g,'').matchAll(/<img\b[^>]*\ssrc="([^"#:]+)"/g)){let b=null;try{b=fs.readFileSync(path.resolve(path.dirname(pg),m[1]));}catch(e){}h.update(b||('not there: '+m[1]));}
  return h.digest('hex');}
// null when it is up to date (or this tree has no such page), else what to say
function pictureOld(root){
  const pg=path.join(root,PICTURE.page);if(!fs.existsSync(pg))return null;
  let from=null;try{from=jpegNote(fs.readFileSync(path.join(root,PICTURE.file)),PICTURE.key);}catch(e){}
  return from===pictureFrom(root)?null:PICTURE.file+' was drawn from an older '+PICTURE.page+', or an older picture on it, than the ones here. Draw it again: node gates/draw-share-picture.js';
}
const EMPTY_WORDS={seller:'the seller\'s name',email:'the support email',package:'the package name for the stores'};
function sayEmpty(S){const e=emptyKeys(S);return e.length?'Still his to fill in: '+e.map(k=>EMPTY_WORDS[k]+' ("'+k+'")').join(', ')+'. Pages mark the place; nothing invents it.':'Nothing is empty.';}

// the words of a page that come with the links, as they read once the links are there: for whoever proves them before that day (store/pages/check.js)
const COMES=['stripeWhen','supportPay','supportRefund'];const comes=(k,S)=>HTML_ONLY[k](Object.assign({},S,...SUPPORT.map(x=>({[x]:'x'}))));
const saySupport=(S)=>'Support the app is '+(supportOn(S)?'on: its four payment links are filled in.':'off: its four payment links are empty.');
// a bundle or any other file with the four links taken out of it, for the iPhone app. Each must stand there once: a link that is not found, or found twice, is an error and no silence
function takeOut(text,S,where){for(const k of SUPPORT)if(S[k]){const q=JSON.stringify(S[k]),n=text.split(q).length-1;if(n!==1)throw new Error(where+': the link "'+k+'" stands there '+n+' times, not once');text=text.replace(q,'""');}return text;}

module.exports={appName,SUPPORT,PAY_AT,COMES,comes,supportOn,supportTry,noSupport,saySupport,takeOut,KEYS,MOVED,NEXT,MAKER,NOT_IN_APP,movedWithoutAWord,GAP,FOLDERS,PLAN_PAGES,JS_FILES,read,values,emptyKeys,sayEmpty,files,compute,fillHtml,fillJs,fillManifest,fillTpl,walk,PICTURE,md5,jpegSize,jpegNote,putNote,pictureFrom,pictureOld};

if(require.main===module){
  const root=path.resolve(__dirname,'..'),a=process.argv.slice(2),cmd=a[0];
  const opt=(k)=>{const i=a.indexOf(k);return i<0?null:a[i+1];};
  try{
    if(cmd==='write'||cmd==='check'){
      const S=read(path.join(root,'app-settings.json'));const rows=compute(root,S),old=rows.filter(r=>!r.ok);
      const was=cmd==='write'?movedWithoutAWord(root,S):null,tries=supportTry(S);
      if(tries.length)throw new Error(tries.map(k=>'"'+k+'"').join(', ')+(tries.length>1?' are links':' is a link')+' of Stripe\'s test page (test_), where nobody can pay. Leave the test page in Stripe and copy the link again. A trial may have one: CT_SETTINGS, gates/build.sh');
      if(was)throw new Error('the address changes from '+was+' to '+S.address+'. What people have saved stays at the first one unless the app is told: write "'+MOVED+'": "'+was+'" in app-settings.json (gates/app-settings.js, MOVING TO A NEW ADDRESS), or "none" to leave it behind on purpose');
      if(cmd==='write'){for(const r of old)fs.writeFileSync(path.join(root,r.file),r.text);
        console.log('app-settings: '+(old.length?'wrote '+old.map(r=>r.file).join(', '):'every file already says what app-settings.json says')+' ('+rows.length+' files, '+rows.reduce((s,r)=>s+r.marks,0)+' places)');}
      else if(old.length){console.log('OUT OF DATE: '+old.map(r=>r.file).join(', ')+(old.length>1?' do':' does')+' not say what app-settings.json says. Run: node gates/app-settings.js write');process.exitCode=1;}
      else console.log('app-settings: up to date ('+rows.length+' files, '+rows.reduce((s,r)=>s+r.marks,0)+' places)');
      const pic=pictureOld(root);if(pic){console.log('OUT OF DATE: '+pic);if(cmd==='check')process.exitCode=1;}
      console.log('app-settings: '+sayEmpty(S));console.log('app-settings: '+saySupport(S));
    }else if(cmd==='out'&&a[1]&&!a[1].startsWith('--')){
      const S=read(path.resolve(opt('--settings')||path.join(root,'app-settings.json')));const dir=path.resolve(a[1]);
      if(dir===root)throw new Error('out writes a trial somewhere else; for the tree itself use write');
      const only=opt('--only');const rows=compute(root,S,only?only.split(','):null);if(!rows.length)throw new Error('no such file: '+only);
      for(const r of rows){const p=path.join(dir,r.file);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,r.text);}
      console.log('app-settings: '+rows.length+' files for "'+S.name+'" written under '+dir);
    }else{console.error('usage: node gates/app-settings.js write | check | out <dir> [--settings <file>] [--only <file,file>]');process.exitCode=2;}
  }catch(e){console.error('app-settings: '+e.message);process.exitCode=e.noLine?3:2;}
}
