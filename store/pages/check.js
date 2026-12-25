#!/usr/bin/env node
// store/pages/check.js - THE SUPPORT, PRIVACY AND DELETE PAGES SAY WHAT THE CODE DOES AND WHAT BOTH STORES ASK FOR. No browser, about a second.
// [WB3, batch 18 #557, builder seat B15; jobs/support-and-legal-pages-ready-for-both-stores-2026-12-23]
//
//   node store/pages/check.js                 every check, one PASS or FAIL line each; exit 1 when one fails
//   node store/pages/check.js accept <id...>  you have read these sentences and their proofs again: their words are taken as they stand today
//                                             (accept all: every sentence whose words changed). Set the "Last updated" day of the page too.
//   node store/pages/check.js write           write store/pages/index.html, the readable copy of the table and of the stores' list
//
// THE FILES BESIDE IT
//   proof.tsv   what makes each sentence true: a line of the code, a service's own page, or a word that is Kunal's to say
//   said.tsv    the words of each sentence on the day its proof was last read, as a short mark, with that day
//   asks.json   what Apple and Google ask of these pages, where it was read and when, and the sentence that answers it
//
// WHY THE WORDS ARE KEPT: a table of proofs is only as good as the day it was made. Somebody changes a sentence and the proof beside it is about the old one. So
// a changed sentence is red until its proof has been read again. And the other way round: a proof in the code is found by its words, not by a line number,
// so moving the line changes nothing, and changing the line is red until the sentence has been read again.
// WORDS THAT COME WITH A SWITCH [AC25, batch 18]: what the privacy page says of a payment to support the app is there only while its four links are in app-settings.json. Its mark is made of the words
// as they read with the links, so it is the same on both sides of the switch, a change of the words is red today, and their proofs are read today and not on the day the links come.
// Gate 518 runs this file and draws the pages; what a script cannot hold is whether a sentence reads well and whether a proof really proves it.
'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const SET=require('../../gates/app-settings.js');   // which values are his to write is said in one place: the settings' own tool (formerAddress is not one, it is empty until the app has moved)
const PAGES=['privacy.html','delete-account.html','support.html'],HERE='store/pages/';
const KINDS=['code','none','page','gate','his','text'];
const LABELS=['What','Why','Where','How long','To remove it'];
// OTHER PEOPLE'S WORK, on licenses.html [WB3, batch 18, B15]. The mark of each license's own words: the GPL 3 and the Apache 2.0 are the files Stockfish and the Chessnut pieces carry
// themselves (read on 24 Dec 2026, the same as this machine's own copies), the MIT words are those of flags/LICENSE-flag-icons.txt.
const LICENSES={'gpl-3':'8b0cb355ed','apache-2':'1a65b73613','mit':'8c2ae25ecb'};
// what of theirs we pass on: the license it stands under, the words the page must have there, and the line that shows we ship it
const THEIRS=[['gpl-3','Stockfish.js','stockfish-18-lite-single.js',' * License: GPLv3'],['gpl-3','Classic','chess.jsx','const PIECE_SETS={classic:PIECE_IMG,'],
  ['apache-2','Chessnut','chess.jsx',',chessnut:PIECE_CHESSNUT,'],['mit','Copyright (c) Maurizio Monge','chess.jsx',',spatial:PIECE_SPATIAL}'],['mit','Copyright (c) Facebook, Inc. and its affiliates.','chess.jsx','} from "react";'],
  ['mit','Copyright (c) 2013 Panayiotis Lipiridis','flags/LICENSE-flag-icons.txt','Copyright (c) 2013 Panayiotis Lipiridis'],['mit','Copyright (c) 2017-present Drifty Co.','ios/LICENSE-CAPACITOR.txt','Copyright (c) 2017-present Drifty Co.'],
  ['apache-2','Firebase','ios/package.json','"firebase":'],['apache-2','Android Browser Helper','android/app/build.gradle',"'com.google.androidbrowserhelper:androidbrowserhelper:"]];
// and the other way round: a package that comes in later is red until the page names it (or until somebody has read that its license asks for nothing, and says so here)
const PACKAGES={react:1,'@capacitor/core':1,'@capacitor/ios':1,firebase:1,'com.google.androidbrowserhelper:androidbrowserhelper':1,
  /* WB13: Google's own library, under Google's terms for this API (developer.android.com/google/play/age-signals/overview, "Terms of service", October 2025, read 24 Dec 2026). They say what its
     answer may be used for and ask for no words of theirs on a page. The library's own entry at Google's Maven could not be opened from here. */
  'com.google.android.play:age-signals':1};
// addresses that stand in the code and are never asked for: the name of a picture format, and links inside example games
const NOT_ASKED={'www.w3.org':'the name of a picture format','www.chess.com':'a link written in the text of an example game','api.github.com':'the feedback relay, which the app never calls (chess.jsx LOG_ENDPOINT is empty)','youtu.be':null};
const read=(root,f)=>{try{return fs.readFileSync(path.join(root,f),'utf8');}catch(e){return null;}};
const bare=(h)=>h.replace(/<!--[\s\S]*?-->/g,'').replace(/<(script|style)\b[\s\S]*?<\/\1>/g,'');
const dec=(s)=>s.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&rsaquo;/g,'>');
const words=(h)=>dec(h.replace(/<br\s*\/?>/g,' ').replace(/<[^>]*>/g,'')).replace(/\s+/g,' ').trim();
const mark=(s)=>crypto.createHash('sha1').update(s).digest('hex').slice(0,10);
// every element with a data-s, with its own words; a value of app-settings.json reads as its key, so filling the settings changes no sentence
function sentences(html){const out=[];const h=bare(html);const re=/<([a-z][a-z0-9]*)\b([^>]*\sdata-s="([^"]+)"[^>]*)>/g;let m;
  while((m=re.exec(h))){const same=new RegExp('<(/?)'+m[1]+'\\b[^>]*>','g');same.lastIndex=re.lastIndex;let d=1,c;while(d&&(c=same.exec(h)))d+=c[1]?-1:1;
    const inner=h.slice(re.lastIndex,c?c.index:h.length);const said=words(inner.replace(/<([a-z]+)\b[^>]*\sdata-app="([^"]+)"[^>]*>[\s\S]*?<\/\1>/g,'{$2}'));
    const own=/\sdata-app="([a-zA-Z]+)"/.exec(m[2]);   // the element is one value whole (AC25): it reads as that value's key too, also while it is empty
    out.push({id:m[3],tag:m[1],attrs:m[2],html:inner,words:words(inner),said:own?'{'+own[1]+'}':said});}
  return out;}
// what the mark of a sentence is made from: its words, and for a value whose words come with the links the words themselves (SET.COMES)
const toMark=(s)=>s.said+SET.COMES.filter(k=>s.said.includes('{'+k+'}')).map(k=>'|'+words(SET.comes(k,{}))).join('');
function tsv(t,cols){return (t||'').split('\n').filter(l=>l&&l[0]!=='#').map(l=>{const c=l.split('\t');const o={};cols.forEach((k,i)=>{o[k]=c[i]===undefined?'':c[i];});return o;});}
const lineOf=(src,i)=>src.slice(0,i).split('\n').length;
function load(root){const P={};for(const f of PAGES)P[f]=read(root,f);const proof=tsv(read(root,HERE+'proof.tsv'),['id','kind','where','proof','why']);proof.forEach(r=>{r.proof=r.proof.replace(/\\n/g,'\n').replace(/\\\\/g,'\\');});
  const said=tsv(read(root,HERE+'said.tsv'),['id','mark','day']);let asks=null;try{asks=JSON.parse(read(root,HERE+'asks.json'));}catch(e){}
  const S=[];for(const f of PAGES)if(P[f])for(const s of sentences(P[f]))S.push(Object.assign({page:f},s));return {P,proof,said,asks,S};}
// where a proof stands in the code: {n: how often, line}
function find(root,cache,file,text){const src=cache[file]===undefined?(cache[file]=read(root,file)):cache[file];if(src===null)return {n:-1};let n=0,at=-1,i=-1;while((i=src.indexOf(text,i+1))>=0){n++;if(n===1)at=i;}return {n,line:at<0?0:lineOf(src,at)};}
function run(root){
  const R=[];const say=(ok,id,msg,detail)=>R.push({ok:!!ok,id,msg,detail});const D=load(root),cache={};
  // a. the three pages are there, one title, one h1 each, no address from another site is loaded, and every text on them is a sentence with a name
  for(const f of PAGES){const h=D.P[f];if(!h){say(false,'TC-WB3a',f+' is not there');continue;}
    const b=bare(h),h1=(b.match(/<h1\b/g)||[]).length,loads=(b.match(/<(?:script|link|img|iframe|video|audio|source)\b[^>]*>/g)||[]).filter(t=>/(?:src|href)="(?:https?:)?\/\//.test(t)&&!/rel="canonical"/.test(t)),imp=/@import|url\((?!["']?data:)/.test(h);
    const main=b.replace(/<header[\s\S]*?<\/header>/g,'').replace(/<nav[\s\S]*?<\/nav>/g,'').replace(/<footer[\s\S]*?<\/footer>/g,'');
    const loose=[];const re=/<(p|li|dd|dt|td|div)\b([^>]*)>/g;let m;while((m=re.exec(main))){if(/\sdata-s=/.test(m[2]))continue;const rest=main.slice(re.lastIndex);const own=words(rest.slice(0,(rest.search(/<(?:p|li|ul|ol|div|h[1-6]|table|a class="go")\b|<\/(?:p|li|ul|ol|div)>/)+1||1)-1));if(own)loose.push(own.slice(0,60));}
    say(h1===1&&!loads.length&&!imp,'TC-WB3a',f+' has one h1 and loads nothing from anywhere ('+h1+' h1'+(loads.length?', loads '+loads.join(' '):'')+')');
    say(!loose.length,'TC-WB3b',f+': every text on it is a sentence with a name of its own (data-s)'+(loose.length?'; without one: "'+loose.join('", "')+'"':''));}
  const ids=D.S.map(s=>s.id),twice=ids.filter((x,i)=>ids.indexOf(x)!==i);
  // b. the table and the pages name the same sentences
  const pid=new Set(D.proof.map(r=>r.id)),none=ids.filter(i=>!pid.has(i)),stray=[...pid].filter(i=>!ids.includes(i)),badKind=D.proof.filter(r=>!KINDS.includes(r.kind)||!r.why).map(r=>r.id);
  say(D.S.length>=100&&D.proof.length>=D.S.length,'TC-WB3c','DENOMINATOR '+D.S.length+' sentences on the three pages, '+D.proof.length+' proofs in the table');
  say(!none.length&&!stray.length&&!twice.length&&!badKind.length&&D.S.length>0,'TC-WB3d','every sentence has its proof, and every proof its sentence'+(none.length?'; no proof: '+none.join(', '):'')+(stray.length?'; no such sentence: '+stray.join(', '):'')+(twice.length?'; named twice: '+twice.join(', '):'')+(badKind.length?'; a proof of no kind: '+badKind.join(', '):''));
  // c. each proof holds
  const bad=[];let code=0;for(const r of D.proof){if(r.kind==='code'){code++;const q=find(root,cache,r.where,r.proof);if(q.n!==1)bad.push(r.id+': '+(q.n<0?r.where+' is not there':q.n===0?'not in '+r.where+' any more: ':'stands '+q.n+' times in '+r.where+': ')+JSON.stringify(r.proof.slice(0,70)));}
    else if(r.kind==='none'){for(const f of r.where.split(' ')){const src=read(root,f);if(src===null){bad.push(r.id+': '+f+' is not there');continue;}for(const w of r.proof.split('|'))if(src.includes(w))bad.push(r.id+': "'+w+'" stands in '+f);}}
    else if(r.kind==='gate'){const src=read(root,r.where);if(src===null||!src.includes(r.proof))bad.push(r.id+': '+r.where+' has no '+r.proof);}
    else if(r.kind==='page'){if(!/^https:\/\/\S+$/.test(r.where)||!/\d{1,2} [A-Z][a-z]{2} \d{4}/.test(r.why))bad.push(r.id+': a page needs its address and the day it was read');}}
  say(!bad.length&&code>100,'TC-WB3e','each proof still holds: '+code+' lines of code stand where the table says, once each'+(bad.length?'; not: '+bad.join(' | '):''),bad);
  // d. the words are the ones the proof was read for, and the day on the page is not older than they are
  const by={};D.said.forEach(r=>{by[r.id]=r;});const changed=D.S.filter(s=>!by[s.id]||by[s.id].mark!==mark(toMark(s))).map(s=>s.id),gone=D.said.filter(r=>!ids.includes(r.id)).map(r=>r.id);
  say(!changed.length&&!gone.length&&D.said.length>0,'TC-WB3f','no sentence has changed since its proof was read'+(changed.length?'; read the proof again, then "node store/pages/check.js accept <id>": '+changed.join(', '):'')+(gone.length?'; no longer on a page: '+gone.join(', '):''));
  const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];const iso=(t)=>{const m=/(\d{1,2}) ([A-Z][a-z]+) (\d{4})/.exec(t||'');const k=m?MON.indexOf(m[2]):-1;return k<0?'':m[3]+'-'+String(k+1).padStart(2,'0')+'-'+m[1].padStart(2,'0');};
  const old=[];for(const f of PAGES){const d=iso((D.S.find(s=>s.page===f&&/updated$/.test(s.id))||{}).words),last=D.S.filter(s=>s.page===f&&by[s.id]).map(s=>by[s.id].day).sort().pop()||'9999';if(!d||d<last)old.push(f+' says '+(d||'no day')+', its words are of '+last);}
  say(!old.length,'TC-WB3g','the day at the top of each page is not older than its words'+(old.length?'; '+old.join('; '):''));
  // e. every address the app and its server talk to is named on the privacy page, and none that they do not; all of them https
  const codeFiles=['chess.jsx','index.html','sw.js'].concat(fs.existsSync(path.join(root,'functions'))?fs.readdirSync(path.join(root,'functions')).filter(f=>/\.js$/.test(f)&&!/\.gen\.js$/.test(f)).map(f=>'functions/'+f):[]);
  let self='';try{self=new URL(JSON.parse(read(root,'app-settings.json')).address).host;}catch(e){}
  const hosts={},plain=[];for(const f of codeFiles){const src=(read(root,f)||'').replace(/data:[a-z]+\/[a-z+.-]+;base64,[A-Za-z0-9+/=]+/g,'');let m;const re=/(?:(https?|wss?):\/\/|(stun):)([a-z0-9][a-z0-9.-]*\.[a-z]{2,})/gi;while((m=re.exec(src))){const h=m[3].toLowerCase();(hosts[h]=hosts[h]||new Set()).add(f);if(/^http$|^ws$/i.test(m[1]||'')&&h!=='www.w3.org')plain.push(h+' in '+f);}
    const g=/["'`\\]([a-z0-9-]+\.(?:firebaseapp\.com|firebasestorage\.app))["'`]/g;while((m=g.exec(src)))(hosts[m[1]]=hosts[m[1]]||new Set()).add(f);if(/googleusercontent\\\.com/.test(src))(hosts['lh3.googleusercontent.com']=hosts['lh3.googleusercontent.com']||new Set()).add(f);}
  const named=[...(D.P['privacy.html']||'').matchAll(/\sdata-host="([^"]*)"/g)].flatMap(m=>m[1].split(/\s+/)).filter(Boolean);   // \s before it: data-app-data-host is the mark that writes one (AC25)
  const fits=(n,h)=>n==='self'?h===self:n.startsWith('*.')?h.endsWith(n.slice(1)):n===h;
  const unsaid=Object.keys(hosts).filter(h=>!NOT_ASKED[h]&&!named.some(n=>fits(n,h))),idle=named.filter(n=>!Object.keys(hosts).some(h=>fits(n,h))&&n!=='self');
  say(Object.keys(hosts).length>=8&&!unsaid.length&&!idle.length&&!plain.length,'TC-WB3h','every address the app and its server talk to is named on the privacy page ('+Object.keys(hosts).filter(h=>!NOT_ASKED[h]).length+' addresses), all by https'+(unsaid.length?'; not named: '+unsaid.map(h=>h+' ('+[...hosts[h]].join(', ')+')').join(', '):'')+(idle.length?'; named and not used: '+idle.join(', '):'')+(plain.length?'; without https: '+plain.join(', '):''));
  // f. for each kind of data the same five answers
  const kinds=[];const short=[];const kr=/<div class="kind" data-kind="([^"]+)"[^>]*>([\s\S]*?)<\/div>/g;let km;const pv=bare(D.P['privacy.html']||'');while((km=kr.exec(pv))){kinds.push(km[1]);const has=(km[2].match(/<b>[^<:]+:<\/b>/g)||[]).map(x=>words(x).replace(/:$/,''));const no=LABELS.filter(l=>!has.includes(l));if(no.length)short.push(km[1]+' has no '+no.join(' and no '));}
  say(kinds.length>=10&&!short.length&&new Set(kinds).size===kinds.length,'TC-WB3i','each of the '+kinds.length+' kinds of data says what, why, where, for how long and how to remove it ('+kinds.join(', ')+')'+(short.length?'; '+short.join('; '):''));
  // g. a button or a sentence of the app is named by the app's own words
  const app=(read(root,'chess.jsx')||'')+(read(root,'index.html')||'');const flat=dec(app).replace(/\\u2019/g,'’');const no=[];let named2=0;for(const s of D.S.filter(s=>s.page!=='privacy.html'||/^(dev-remove|call-remove|del-how|game-remove)$/.test(s.id))){
    const L=[...s.html.matchAll(/<strong>([^<]+)<\/strong>/g)].map(m=>dec(m[1])).concat([...words(s.html).matchAll(/"([^"]+)"/g)].map(m=>m[1]));for(const l of L){if(/^the app$|^We$/.test(l))continue;named2++;const t=l.replace(/\d+$/,'').trim();if(!flat.includes(t)&&!flat.includes(t.replace(/\.$/,'')))no.push(s.id+' "'+l+'"');}}
  say(named2>=15&&!no.length,'TC-WB3j','each of the '+named2+' buttons and sentences of the app that the pages name is written so in the app'+(no.length?'; not found: '+no.join(', '):''));
  // h. what the stores ask of these pages, each with the sentence that answers it
  const A=(D.asks&&D.asks.asks)||[];const badA=[];for(const a of A){if(!a.store||!a.asks||!/^https:\/\//.test(a.url||'')||!/^\d{4}-\d\d-\d\d$/.test(a.read||'')||!a.how)badA.push((a.id||'?')+': needs store, words, address, day and how it was read');
    if(!(a.answer||[]).length&&!a.missing)badA.push(a.id+': no sentence answers it');for(const i of a.answer||[])if(!ids.includes(i))badA.push(a.id+': no sentence "'+i+'"');if(a.app&&find(root,cache,a.app.file,a.app.has).n!==1)badA.push(a.id+': the app\'s own line is not there');}
  say(A.length>=15&&['Apple','Google'].every(s=>A.some(a=>a.store===s))&&!badA.length,'TC-WB3k','the list of what the stores ask: '+A.length+' points ('+A.filter(a=>a.store==='Apple').length+' Apple, '+A.filter(a=>a.store==='Google').length+' Google), each with its page, its day and the sentence that answers it'+(badA.length?'; '+badA.join('; '):''));
  // i. other people's work: each license word for word, everything of theirs that we pass on beside its license, and nothing that nobody has looked at
  {const h=read(root,'licenses.html')||'',b=bare(h),part={};for(const m of b.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>([\s\S]*?)(?=<h2 |<nav |$)/g))part[m[1]]=m[3];const wrong=[];
    for(const id of Object.keys(LICENSES)){const t=(/<div data-license="[^"]*">([\s\S]*?)<\/div>/.exec(part[id]||'')||[])[1];if(!t)wrong.push('no text of '+id);else if(mark(words(t))!==LICENSES[id])wrong.push('the text of '+id+' is not the license\'s own, word for word');}
    for(const [id,name,file,line] of THEIRS){const over=words((part[id]||'').replace(/<details[\s\S]*?<\/details>/g,''));if(!over.includes(name))wrong.push('"'+name+'" does not stand under '+id);if(!(read(root,file)||'').includes(line))wrong.push(file+' no longer has the line that shows we ship '+name);}
    const pk=[...(read(root,'chess.jsx')||'').matchAll(/^import [^\n]*? from "([^"]+)";/gm)].map(m=>m[1]);try{pk.push(...Object.keys(JSON.parse(read(root,'ios/package.json')).dependencies));}catch(e){wrong.push('ios/package.json cannot be read');}
    pk.push(...[...(read(root,'android/app/build.gradle')||'').matchAll(/^\s*implementation\s*\(?\s*['"]([^'":]+:[^'":]+):/gm)].map(m=>m[1]));const newer=[...new Set(pk)].filter(p=>!PACKAGES[p]);if(pk.length<5)wrong.push('only '+pk.length+' packages found');
    if(newer.length)wrong.push('nobody has read the license of '+newer.join(', ')+' yet: name it on licenses.html, or say in store/pages/check.js that it asks for nothing');
    if((b.match(/<h1\b/g)||[]).length!==1||/<(?:script|link|img|iframe)\b/.test(b.replace(/<link rel="icon" type="image\/png" href="\.\/icon-48\.png\?v=[0-9a-f]{8}">/,'')))wrong.push('it needs one title, and loads nothing but the icon of its tab (WB14)');
    if(!/href="\.\/licenses\.html"/.test(D.P['privacy.html']||''))wrong.push('the privacy page does not lead there');if(!/^const PAGES = \[[^\]]*'\.\/licenses\.html'/m.test(read(root,'sw.js')||''))wrong.push('sw.js does not keep it for a phone with no connection');
    say(!wrong.length,'TC-WB3s','the licenses page has '+Object.keys(LICENSES).length+' licenses word for word, names each of the '+THEIRS.length+' works of other people that we pass on beside its own, is kept for no connection, and the app and the two store projects bring no package nobody has looked at ('+[...new Set(pk)].length+' packages)'+(wrong.length?'; not: '+wrong.join('; '):''),wrong);}
  // j. the readable copy is the one these files make
  const want=(()=>{try{return render(root);}catch(e){return 'x'+e.message;}})(),have=read(root,HERE+'index.html');const noLines=(t)=>String(t).replace(/<span class="ln">[^<]*<\/span>/g,'');
  say(have!==null&&noLines(have)===noLines(want),'TC-WB3l','the readable copy, store/pages/index.html, says what the table and the list say'+(have===null?'; it is not there':noLines(have)===noLines(want)?'':'; run "node store/pages/check.js write"'));
  return {results:R,sentences:D.S,kinds,hosts:Object.keys(hosts),asks:A,his:D.proof.filter(r=>r.kind==='his')};}
// what is still Kunal's: the empty values, and the marked gaps on the pages
function open(root){const S=(()=>{try{return JSON.parse(read(root,'app-settings.json'));}catch(e){return {};}})();const D=load(root);const gaps=[...new Set(D.S.flatMap(s=>[...s.words.matchAll(/\[to be (?:added|confirmed)[^\]]*\]/g)].map(m=>m[0])))];return {empty:SET.emptyKeys(S),gaps};}
// ── THE READABLE COPY ──
const esc=(s)=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
// a sentence with the values of app-settings.json as marks, not as words: the settings' own tool fills them (gate 516: the name and the address are typed nowhere)
const GAP={seller:'[to be added: operator name or company]',mailto:'[to be added: contact email]',email:'[to be added: contact email]'};
// while a value is empty the page may have words of its own for the place (data-app-else): the copy says what the page says
const elseOf=(s,k)=>(new RegExp('\\sdata-app="'+k+'"[^>]*?\\sdata-app-else="([^"]*)"').exec(s.html+' <'+s.tag+s.attrs+'>')||[])[1];
const marked=(s)=>esc(s.said).replace(/\{([a-zA-Z]+)\}/g,(m,k)=>{const e=elseOf(s,k);return '<span data-app="'+k+'"'+(e!==undefined?' data-app-else="'+e+'"':GAP[k]?' data-gap="'+GAP[k]+'"':'')+'></span>';});
const KIND_SAY={code:'The code',none:'Not in the code',page:'The service\'s own page',gate:'A check of ours',his:'Yours to say',text:'Nothing to prove'};
const PAGE_SAY={'privacy.html':'Privacy page','delete-account.html':'Delete page','support.html':'Support page'};
function proofHtml(root,cache,r){let at='';if(r.kind==='code'){const q=find(root,cache,r.where,r.proof);at='<code class="f">'+esc(r.where)+'</code> <span class="ln">line '+(q.line||'?')+'</span><code class="c">'+esc(r.proof.length>150?r.proof.slice(0,147)+'...':r.proof)+'</code>';}
    else if(r.kind==='none')at='None of these words stands in '+esc(r.where.split(' ').join(', '))+':<code class="c">'+esc(r.proof.split('|').join('   '))+'</code>';
    else if(r.kind==='page')at='<a href="'+esc(r.where)+'">'+esc(r.where.replace(/^https:\/\//,'').split('/')[0])+'</a>: '+esc(r.proof);else if(r.kind==='gate')at='<code class="f">'+esc(r.where)+'</code> '+esc(r.proof);else if(r.kind==='his')at=esc(r.proof);
    return '<li><b>'+KIND_SAY[r.kind]+'.</b> '+(at?at+'<br>':'')+'<span class="w">'+esc(r.why)+'</span></li>';}
function render(root){const D=load(root),cache={};const by={};D.S.forEach(s=>{by[s.id]=s;});const rows={};D.proof.forEach(r=>{(rows[r.id]=rows[r.id]||[]).push(r);});
  const A=(D.asks&&D.asks.asks)||[],o=open(root);
  const asksHtml=['Google','Apple'].map(st=>'<h3>'+st+(st==='Google'?' Play':'\'s App Store')+'</h3>'+A.filter(a=>a.store===st).map(a=>'<div class="q"><p class="ask">'+esc(a.asks)+'</p><p class="w"><a href="'+esc(a.url)+'">'+esc(a.where)+'</a>, '+esc(a.how)+', '+esc(a.read)+'</p>'
      +(a.answer||[]).map(i=>'<p class="ans">'+(by[i]?marked(by[i]):esc(i))+'<span class="w"> '+PAGE_SAY[(by[i]||{}).page]+'</span></p>').join('')+(a.app?'<p class="ans">In the app: '+esc(a.app.say)+'</p>':'')+(a.fact?'<p class="ans">'+esc(a.fact)+'</p>':'')+(a.waits?'<p class="miss">Waits for you: '+esc(a.waits)+'.</p>':'')+(a.missing?'<p class="miss">Missing: '+esc(a.missing)+'</p>':'')+'</div>').join('')).join('');
  const html='<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="robots" content="noindex, nofollow">\n<title>Proofs for the store pages</title>\n<style>\n'
    +':root{--bg:#0f1217;--ac:#8db9ff;--tx:#e7ecf3;--mut:#a7b2c1;--bd:rgba(255,255,255,.13)}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--tx);font:16px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;-webkit-text-size-adjust:100%}\n'
    +'.wrap{max-width:820px;margin:0 auto;padding:24px 16px 64px}h1{font-size:24px;margin:0 0 .3em}h2{font-size:20px;margin:2em 0 .4em;color:var(--ac)}h3{font-size:17px;margin:1.4em 0 .3em}a{color:var(--ac)}.w{color:var(--mut);font-size:14px}\n'
    +'.q,.s{border:1px solid var(--bd);border-radius:12px;padding:10px 13px;margin:10px 0}.q p,.s p{margin:.35em 0}.ask,.say{font-weight:700}.ans{border-left:3px solid var(--ac);padding-left:10px}.miss{color:#ffd27a;font-weight:700}.ph{color:#ffd27a}\n'
    +'ul{padding-left:1.1em;margin:.4em 0}li{margin:.4em 0}code{font:13px/1.45 ui-monospace,Menlo,Consolas,monospace}.c{display:block;white-space:pre-wrap;overflow-wrap:anywhere;background:rgba(255,255,255,.06);border-radius:8px;padding:6px 8px;margin:4px 0}.f{overflow-wrap:anywhere}.ln{color:var(--mut);font-size:13px}\n</style>\n</head>\n<body>\n'
    +'<!-- Written by "node store/pages/check.js write" from proof.tsv, asks.json and the pages. Do not change it by hand. The line numbers are those of the day it was written. -->\n<div class="wrap">\n<h1>Proofs for the store pages</h1>\n<p>What makes each sentence of the support, privacy and delete pages true, and what both stores ask of these pages.</p>\n'
    +'<h2>Yours to fill in</h2>\n<p>These three come from app-settings.json. What is still open stands in brackets.</p>\n<ul>\n'+[['The operator\'s name','seller',GAP.seller],['The support email','email',GAP.email],['The package name for Google Play (not on these pages)','package','[to be added: package name]']].map(([t,k,g])=>'<li>'+t+': <span data-app="'+k+'" data-gap="'+g+'"></span></li>')
      .concat(o.gaps.filter(g=>!/contact email|operator name/.test(g)).map(g=>'<li>'+esc(g)+'</li>')).join('\n')+'\n</ul>\n'
    +'<h2>What the stores ask, and the sentence that answers it</h2>\n'+asksHtml+'\n'
    +PAGES.map(f=>'<h2>'+PAGE_SAY[f]+', sentence by sentence</h2>\n'+D.S.filter(s=>s.page===f).map(s=>'<div class="s"><p class="say">'+marked(s)+'</p>'+(SET.COMES.some(k=>s.said.includes('{'+k+'}'))?'<p class="w">With the links of Support the app in app-settings.json it says: '+esc(words(SET.comes(SET.COMES.find(k=>s.said.includes('{'+k+'}')),{})))+'</p>':'')+'<ul>'+(rows[s.id]||[]).map(r=>proofHtml(root,cache,r)).join('')+'</ul></div>').join('\n')).join('\n')+'\n</div>\n</body>\n</html>\n';
  return SET.fillHtml(html,SET.read(path.join(root,'app-settings.json')),HERE+'index.html').text;}
module.exports={PAGES,PAGE_SAY,run,open,sentences,words,bare,load,find,mark,marked,render,proofHtml,esc};
if(require.main===module){const root=path.resolve(__dirname,'..','..'),a=process.argv.slice(2);
  if(a[0]==='accept'){const D=load(root),by={};D.said.forEach(r=>{by[r.id]=r;});const day=new Date().toISOString().slice(0,10);let n=0;const all=a[1]==='all';for(const i of all?[]:a.slice(1))if(!D.S.some(s=>s.id===i)){console.error('no sentence "'+i+'"');process.exit(2);}
    const out=D.S.map(s=>{const m=mark(toMark(s)),o=by[s.id];if(o&&o.mark===m)return [s.id,m,o.day];if(all||a.includes(s.id)){n++;return [s.id,m,day];}return o?[s.id,o.mark,o.day]:null;}).filter(Boolean);
    fs.writeFileSync(path.join(root,HERE+'said.tsv'),'# store/pages/said.tsv - the words of each sentence on the day its proof in proof.tsv was last read (check.js accept writes it)\n# id, a mark made from the words, the day\n'+out.map(r=>r.join('\t')).join('\n')+'\n');console.log(n+' sentences taken as they stand on '+day);}
  else if(a[0]==='write'){fs.writeFileSync(path.join(root,HERE+'index.html'),render(root));console.log('store/pages/index.html written');}
  else{const r=run(root);for(const x of r.results)console.log((x.ok?'PASS ':'FAIL ')+x.id+' '+x.msg);const o=open(root);console.log('     still his: '+o.empty.join(', ')+(o.gaps.length?'; gaps on the pages: '+o.gaps.join(' '):''));process.exitCode=r.results.every(x=>x.ok)?0:1;}}
