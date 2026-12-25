#!/usr/bin/env node
// store/forms/check.js - THE ANSWERS FOR BOTH STORES' FORMS ARE WHAT THE CODE DOES, AND WHAT OUR OWN PRIVACY PAGE SAYS. No browser, under a second.
// [WB9, batch 18 #557, builder seat B15; jobs/the-answers-for-both-stores-forms-2026-12-23]
//
//   node store/forms/check.js          every check, one PASS or FAIL line each; exit 1 when one fails
//   node store/forms/check.js write    write store/forms/index.html, the page to copy the answers from
//
// answers.json holds the answers. An answer takes its proof from sentences of the privacy, delete or support page (store/pages/proof.tsv holds the line of
// code for each of them), or brings its own. So a change in the code turns the sentence red first, and then the answer that rests on it.
// The values of app-settings.json stand in the answers as {nextAddress}, {email} and {seller}; gates/app-settings.js writes them into the page. The
// address is the NEXT one: the forms are filled in after the app has moved (gates/app-settings.js, THE THREE ADDRESSES), and an answer that names today's is refused.
// Gate 522 runs this file and draws the page. What a script cannot hold: whether the forms still ask these questions on the day he fills them in.
'use strict';
const fs=require('fs'),path=require('path');const W=require('../pages/check.js');const A=require('../../gates/app-settings.js');
const HERE='store/forms/';const {esc}=W;
const read=(root,f)=>{try{return fs.readFileSync(path.join(root,f),'utf8');}catch(e){return null;}};
const flatOf=(root)=>((read(root,'chess.jsx')||'')+(read(root,'index.html')||'')).replace(/\\u2019/g,'\u2019').replace(/&amp;/g,'&');
const own=(a)=>(a.proof||[]).map(([kind,where,proof,why])=>({id:a.id,kind,where,proof:String(proof).replace(/\\n/g,'\n'),why}));
const yes=(a)=>/^Yes\b/.test(a.a),no=(a)=>/^No\b/.test(a.a);
const DATA={google:'google-data',apple:'apple-privacy'};
// kinds of data on the privacy page that do not leave the device or are not there yet: a "No" that names them says why
const NOT_KEPT={device:'it stays on the device',calls:'nothing of it is kept or readable by us',payments:'nothing is on sale'};
// SC7 (batch 18): Ask why is built and not open to players. While the app's own switch says so, the forms name no question of theirs; the day it is on, the answers need a yes for it.
const askShut=(root)=>/\bconst ASK_LIVE_DEFAULT=false;/.test(read(root,'chess.jsx')||'');
const notKept=(root)=>askShut(root)?Object.assign({ask:'Ask why is not open to players yet'},NOT_KEPT):NOT_KEPT;
const GAPS={email:'[to be added: contact email]',seller:'[to be added: your name or company]'};
function jpegSize(b){if(b[0]!==0xff||b[1]!==0xd8)return null;let i=2;while(i<b.length-9){if(b[i]!==0xff){i++;continue;}const m=b[i+1];if(m>=0xc0&&m<=0xcf&&m!==0xc4&&m!==0xc8&&m!==0xcc)return {h:b.readUInt16BE(i+5),w:b.readUInt16BE(i+7)};if(m===0xd8||m===0x01||(m>=0xd0&&m<=0xd9)){i+=2;continue;}i+=2+b.readUInt16BE(i+2);}return null;}
function load(root){let F=null;try{F=JSON.parse(read(root,HERE+'answers.json'));}catch(e){}const D=W.load(root);
  const by={};D.S.forEach(s=>{by[s.id]=s;});const rows={};D.proof.forEach(r=>{(rows[r.id]=rows[r.id]||[]).push(r);});
  // which sentences stand in the block of which kind of data
  const kindOf={},kinds=[];const pv=W.bare(D.P['privacy.html']||'');const re=/<div class="kind" data-kind="([^"]+)"[^>]*>([\s\S]*?)<\/div>/g;let m;while((m=re.exec(pv))){kinds.push(m[1]);for(const x of m[2].matchAll(/data-s="([^"]+)"/g))kindOf[x[1]]=m[1];}
  return {F,D,by,rows,kindOf,kinds,all:F?F.sections.flatMap(s=>s.answers.map(a=>Object.assign({sec:s.id},a))):[]};}
function run(root){const NOT=notKept(root);const R=[];const say=(ok,id,msg,detail)=>R.push({ok:!!ok,id,msg,detail});const L=load(root),{F,by,rows,kindOf,kinds,all,D}=L,cache={};
  if(!F){say(false,'TC-WB9a','store/forms/answers.json cannot be read');return {results:R};}
  const list=(x)=>x.length?'; '+x.join('; '):'';
  // a. the answers are there, whole, each with its own name, and each part says where it was read and when
  const bad=[];const ids=all.map(a=>a.id);for(const a of all)for(const k of ['id','q','a','why'])if(!a[k])bad.push((a.id||'?')+' has no '+k);ids.filter((x,i)=>ids.indexOf(x)!==i).forEach(x=>bad.push(x+' stands twice'));
  for(const s of F.sections)if(!/^https:\/\//.test(s.url||'')||!/^\d{4}-\d\d-\d\d$/.test(s.read||'')||!s.how||!s.where||!s.intro)bad.push(s.id+' does not say where it was read, when and how');
  say(all.length>=70&&F.sections.length>=6&&!bad.length,'TC-WB9a','DENOMINATOR '+all.length+' answers in '+F.sections.length+' parts, each with a question, an answer and a reason, each part with its page and its day'+list(bad));
  // b. every answer names what makes it true, and it holds
  const nothing=[],broken=[];let code=0;for(const a of all){const p=own(a);for(const i of a.privacy||[]){if(!by[i]){broken.push(a.id+': no sentence "'+i+'" on our pages');continue;}p.push(...(rows[i]||[]));}
    if(!p.some(r=>['code','none','page','gate'].includes(r.kind)))nothing.push(a.id);code+=p.filter(r=>r.kind==='code').length;
    for(const r of own(a)){if(r.kind==='code'){const q=W.find(root,cache,r.where,r.proof);if(q.n!==1)broken.push(a.id+': '+(q.n<0?r.where+' is not there':'stands '+q.n+' times in '+r.where+': '+JSON.stringify(r.proof.slice(0,60))));}
      else if(r.kind==='none'){for(const f of r.where.split(' ')){const src=read(root,f);if(src===null){broken.push(a.id+': '+f+' is not there');continue;}for(const w of r.proof.split('|'))if(src.includes(w))broken.push(a.id+': "'+w+'" stands in '+f);}}
      else if(r.kind==='page'){if(!/^https:\/\/\S+$/.test(r.where)||!/\d{1,2} [A-Z][a-z]{2} \d{4}/.test(r.why))broken.push(a.id+': a page needs its address and the day it was read');}
      else broken.push(a.id+': a proof of no kind');if(!r.why)broken.push(a.id+': a proof that does not say what it proves');}}
  say(!nothing.length&&code>=100,'TC-WB9b','every answer names what makes it true ('+code+' lines of code in all)'+(nothing.length?'; without: '+nothing.join(', '):''));
  say(!broken.length,'TC-WB9c','each of these proofs holds today'+list(broken),broken);
  // d. every kind of data on the two stores' lists is answered, once, with a plain yes or no
  const T={};for(const st of ['google','apple']){const got=all.filter(a=>a.sec===DATA[st]&&a.types),names=got.flatMap(a=>a.types),want=(F.types||{})[st]||[];const w=[];want.filter(t=>!names.includes(t)).forEach(t=>w.push('not answered: '+t));names.filter(t=>!want.includes(t)).forEach(t=>w.push('not on the list: '+t));names.filter((t,i)=>names.indexOf(t)!==i).forEach(t=>w.push('answered twice: '+t));got.filter(a=>!yes(a)&&!no(a)).forEach(a=>w.push(a.id+' is neither yes nor no'));
    T[st]={got,of:{}};got.forEach(a=>a.types.forEach(t=>{T[st].of[t]=a;}));say(want.length>=30&&!w.length,'TC-WB9d',(st==='google'?'Google':'Apple')+': each of the '+want.length+' kinds of data on its list has one answer, '+got.filter(yes).length+' lines with yes'+list(w));}
  // e. the answers and the privacy page say the same, both ways
  const e=[];for(const st of ['google','apple']){const got=T[st].got;
    for(const a of got.filter(yes)){if(!(a.kinds||[]).length)e.push(a.id+' says yes and names no part of the privacy page');for(const k of a.kinds||[]){if(!kinds.includes(k))e.push(a.id+': no part "'+k+'" on the privacy page');if(NOT[k])e.push(a.id+' says yes, and the privacy page says of '+k+' that '+NOT[k]);if(!(a.privacy||[]).some(i=>kindOf[i]===k))e.push(a.id+' names '+k+' and points at no sentence of it');}
      for(const i of a.privacy||[])if(kindOf[i]&&!(a.kinds||[]).includes(kindOf[i]))e.push(a.id+' points at "'+i+'", which is about '+kindOf[i]);}
    for(const k of kinds){const y=got.some(a=>yes(a)&&(a.kinds||[]).includes(k)),n=got.some(a=>no(a)&&(a.kinds||[]).includes(k));const told=n||(k==='ask'&&got.some(a=>(a.privacy||[]).includes('ask-shut')));/* a question would be text a player writes, and that answer is a yes for other reasons: it says in its words that no question is among them */if(NOT[k]?(y||(k!=='device'&&!told)):!y)e.push((st==='google'?'Google':'Apple')+': the privacy page has '+k+', the answers '+(NOT[k]?(y?'say yes to it':'do not speak of it'):'have no yes for it'));}}
  say(kinds.length>=10&&!e.length,'TC-WB9e','the answers and the privacy page agree, both ways: each of its '+kinds.length+' kinds of data has its yes in both stores, or its no with the reason ('+Object.keys(NOT).filter(k=>kinds.includes(k)).map(k=>k+': '+NOT[k]).join(', ')+')'+list(e),e);
  // f. both stores get the same answer about the same data
  const f=[];for(const [g,a] of F.same||[]){const x=T.google.of[g],y=T.apple.of[a];if(!x||!y)f.push(g+' and '+a+': one is not answered');else if(yes(x)!==yes(y))f.push(g+': '+x.a+' for Google, '+y.a+' for Apple ('+a+')');}
  say((F.same||[]).length>=20&&!f.length,'TC-WB9f','both stores get the same answer about the same data, in '+(F.same||[]).length+' kinds that both ask for'+list(f));
  // g. what needs his word is one line each, in a short list, and nothing that needs it is missing from it
  const g=[];const H=F.his||[],hid=H.map(h=>h.id);for(const h of H){if(!h.ask||/\n/.test(h.ask)||h.ask.length>110)g.push('"'+h.id+'" is not one short line ('+(h.ask||'').length+' letters)');if(!h.where)g.push('"'+h.id+'" does not say where it goes');}
  // what he HAS said (his answers of 23 Dec 2026 on) is kept beside the list, each with its day: an answer that rests on it names it, and a sentence of our pages
  // that rests on his word is covered by a line he still owes or by one he has said, never by both
  const SD=F.said||[],sid=SD.map(h=>h.id);for(const h of SD){if(!h.said||/\n/.test(h.said)||h.said.length>130)g.push('"'+h.id+'" is not one short line of what he said ('+(h.said||'').length+' letters)');if(!/\b\d{3} [A-Z]\b.*\d{4}$/.test(h.when||''))g.push('"'+h.id+'" does not say which answer of his it is, and of which day');if(!h.so)g.push('"'+h.id+'" does not say what follows from it');if(hid.includes(h.id))g.push('"'+h.id+'" is both owed and said');}
  all.forEach(a=>(a.his||[]).filter(x=>!hid.includes(x)).forEach(x=>g.push(a.id+' waits for "'+x+'", which is not on the list')));all.forEach(a=>(a.said||[]).filter(x=>!sid.includes(x)).forEach(x=>g.push(a.id+' rests on "'+x+'", which he has not said')));
  const cover={};H.concat(SD).forEach(h=>(h.covers||[]).forEach(i=>{if(cover[i])g.push(i+' is covered twice');cover[i]=h.id;}));
  const hisRows=[...new Set(D.proof.filter(r=>r.kind==='his').map(r=>r.id))];hisRows.filter(i=>!cover[i]).forEach(i=>g.push('the sentence "'+i+'" on our pages rests on his word and is not on the list'));Object.keys(cover).filter(i=>!hisRows.includes(i)).forEach(i=>g.push('"'+i+'" is on the list and needs no word of his'));
  all.filter(a=>a.pick&&!/^(gc-cat|i-cat)$/.test(a.id)&&!(a.his||[]).length).forEach(a=>{if(!/^r-over$/.test(a.id))g.push(a.id+' is my pick and does not say what it waits for');});
  say(H.length>0&&H.length<=10&&!g.length,'TC-WB9g','what needs his word: '+H.length+' lines at the top, one each; with the '+SD.length+' things he has said they cover the '+hisRows.length+' sentences of our pages that rest on his word, and '+all.filter(a=>(a.his||[]).length).length+' answers wait for a line, '+all.filter(a=>(a.said||[]).length).length+' rest on what he said'+list(g));
  // h. what he pastes: the addresses are ours and lead to a page, the notes fit, and name the app's buttons by their own words
  const h=[];const flat=flatOf(root);let urls=0;for(const a of all){for(const m of (a.a+' '+(a.detail||'')).matchAll(/\{nextAddress\}([\w./-]*)/g)){urls++;const file=m[1].replace(/\.$/,'');if(file&&read(root,file)===null)h.push(a.id+': there is no '+file);}for(const m of a.a.matchAll(/https?:\/\/\S+/g))h.push(a.id+' has an address typed in: '+m[0]);for(const m of a.a.matchAll(/\{(\w+)\}/g))if(!['nextAddress','email','seller','name'].includes(m[1]))h.push(a.id+(m[1]==='address'?': it names today\'s address, and the stores are given the next one ({nextAddress})':': no value "'+m[1]+'"'));
    for(const b of a.buttons||[]){if(!a.a.includes(b))h.push(a.id+' does not say "'+b+'"');if(!flat.includes(b))h.push(a.id+': the app has no "'+b+'"');}}
  const notes=(all.find(a=>a.id==='n-notes')||{}).a||'',S=(()=>{try{return A.read(path.join(root,'app-settings.json'));}catch(x){return {address:''};}})();const long=Buffer.byteLength(notes.replace(/\{nextAddress\}/g,S.nextAddress||S.address||'').replace(/\{email\}/g,S.email||GAPS.email));
  say(urls>=5&&notes.length>500&&long<=4000&&!h.length,'TC-WB9h','what he pastes: '+urls+' addresses, all ours and all there; the notes for the reviewers have '+long+' of the 4,000 bytes Apple allows, and name '+((all.find(a=>a.id==='n-notes')||{}).buttons||[]).length+' buttons by the app\'s own words'+list(h));
  // k. the way to see every part without signing in: the page the notes point at has each part that needs an account, with its picture from the app
  const k=[];const rp=read(root,HERE+'reviewers.html')||'',secs=[...rp.matchAll(/<section class="part" data-need="([^"]+)">([\s\S]*?)<\/section>/g)].map(m=>({id:m[1],t:W.words(m[2]).toLowerCase(),pics:[...m[2].matchAll(/<img src="([^"]+)" width="(\d+)" height="(\d+)"/g)].map(x=>x.slice(1)),alt:/ alt="[^"]{20,}"/.test(m[2])}));
  const asks=((/const SIGN_ASK=\{([^}]*)\}/.exec(read(root,'chess.jsx')||'')||[])[1]||'').match(/\b\w+(?=:')/g)||[];
  // batch 18 SC4 (jobs/gemini-serves-the-owners-account-only-2026-12-23): what the app draws for the developer's own account alone is no part a reviewer can see, with an
  // account or without. It is read from the app (Ask why is not open while ASK_LIVE_DEFAULT is false): such a part must NOT be among those that need an account, must have no
  // picture on the reviewers' page, and the notes say in words whose it is. The day it opens (SC7) this turns red until the notes offer it.
  // SC5: scanning a board is everybody's and asks for no account, so it is neither: the notes tell a reviewer to try it signed out (n-notes, its buttons)
  const ownOnly=[];if(askShut(root))ownOnly.push({key:'ask',words:'Ask why',sec:'ask-why'});   // SC7: until its switch in the app is on
  for(const x of asks){const own=ownOnly.some(o=>o.key===x),named=(F.needs||[]).some(q=>q[2]===x);if(!own&&!named)k.push('the app asks for a sign-in for "'+x+'", and the notes do not say so');}
  for(const o of ownOnly){if((F.needs||[]).some(q=>(o.key&&q[2]===o.key)||q[0].toLowerCase()===o.words.toLowerCase()||q[1]===o.sec))k.push(o.words+' is drawn for the developer\'s own account alone, and stands among the parts that need an account');
    if(secs.some(q=>q.id===o.sec))k.push('reviewers.html shows '+o.words+', which no reviewer can reach');if(!/developer's own account/.test(notes))k.push('the notes do not say that '+o.words+' is on the developer\'s own account only');}
  for(const [n,sec] of F.needs||[]){if(!notes.toLowerCase().includes(n.toLowerCase()))k.push('the notes do not name '+n);if(!secs.some(q=>q.id===sec&&q.t.includes(n.toLowerCase())))k.push('reviewers.html has no part on '+n);}
  for(const q of secs){if(q.pics.length!==1||!q.alt)k.push(q.id+' needs one picture, described in words');for(const [src,w,ht] of q.pics){let b=null;try{b=fs.readFileSync(path.join(root,HERE,src));}catch(x){}const z=b&&jpegSize(b);if(!z)k.push(q.id+': '+src+' is not there');else if(z.w!==+w||z.h!==+ht)k.push(q.id+': '+src+' is '+z.w+'x'+z.h);}}
  if(!/data-app="logo"/.test(rp)||/<(?:script|link|iframe)\b/.test(rp)||/(?:src|href)="(?:https?:)?\/\//.test(rp))k.push('reviewers.html loads something from elsewhere, or does not carry the name');
  say(asks.length>=4&&(F.needs||[]).length>=5&&!k.length,'TC-WB9k','a reviewer can see each of the '+(F.needs||[]).length+' parts that need an account without signing in: '+secs.length+' parts with their picture on reviewers.html, which the notes name'+(ownOnly.length?'; '+ownOnly.map(o=>o.words).join(' and ')+(ownOnly.length>1?' are':' is')+' the developer\'s own account\'s alone and offered to no reviewer':'')+list(k),k);   // seven parts until SC4 took scanning a board and Ask why out of every player's app
  // i. nothing secret may stand here: whoever has the folder reads it
  const secret=/password\s*[:=]?\s*(?!\[)[A-Za-z0-9!@#$%^&*]{6,}|AIza[0-9A-Za-z_-]{20,}|sk_live|-----BEGIN/;const raw=JSON.stringify(F);const mails=(raw.match(/[\w.+-]+@[\w-]+\.[\w.]+/g)||[]);
  say(!secret.test(raw.replace(/"password[^"]*"/g,''))&&!mails.length,'TC-WB9i','no password, no key and no address of a person stands in the answers'+(mails.length?'; '+mails.join(', '):''));
  // j. the page he copies from is the one these files make
  const want=(()=>{try{return render(root);}catch(x){return 'x'+x.message;}})(),have=read(root,HERE+'index.html'),bare=(t)=>String(t).replace(/<span class="ln">[^<]*<\/span>/g,'');
  say(have!==null&&bare(have)===bare(want),'TC-WB9j','the page to copy from, store/forms/index.html, says what answers.json says'+(have===null?'; it is not there':bare(have)===bare(want)?'':'; run "node store/forms/check.js write"'));
  return {results:R,answers:all,his:H};}
// ── THE PAGE ──
// {nextAddress}, {email} and {seller} become marks of gates/app-settings.js, an address with what follows it as one mark
function put(t){return esc(t).replace(/\{nextAddress\}[\w./-]*[\w/]|\{nextAddress\}|\{(email|seller|name)\}/g,(m,k)=>k?'<span data-app="'+k+'"'+(GAPS[k]?' data-gap="'+GAPS[k]+'"':'')+'></span>':'<span data-app="'+m+'"></span>');}
const STORE_SAY={'Google Play':'Google','Apple':'Apple','Both stores':'Both'};
function render(root){const {F,by,rows,D}=load(root),cache={};const num={};F.his.forEach((h,i)=>{num[h.id]=i+1;});
  const proofs=(a)=>{const li=own(a).map(r=>W.proofHtml(root,cache,r));for(const i of a.privacy||[])if(by[i])li.push('<li><span class="q2">'+W.marked(by[i])+'</span> <span class="w">'+esc(W.PAGE_SAY[by[i].page])+'</span><ul>'+(rows[i]||[]).map(r=>W.proofHtml(root,cache,r)).join('')+'</ul></li>');return li.join('');};
  const card=(a)=>{const cls=yes(a)?' y':no(a)?' n':'';const wait=(a.his||[]).map(x=>num[x]);const long=/\n/.test(a.a);
    const from=(a.said||[]).map(x=>(F.said||[]).find(h=>h.id===x)).filter(Boolean);
    return '<div class="a" data-a="'+a.id+'"><p class="ask">'+esc(a.q)+'</p>'+(long?'<pre class="ans" id="t-'+a.id+'">'+put(a.a)+'</pre>':'<p class="ans'+cls+'" id="t-'+a.id+'">'+put(a.a)+'</p>')+(a.copy?'<button type="button" class="copy" data-copy="t-'+a.id+'">Copy</button>':'')
      +'<p class="why">'+put(a.why)+(a.detail?' '+put(a.detail):'')+'</p>'+(a.pick?'<p class="pick">My pick. Yours to change.</p>':'')+(wait.length?'<p class="wait">Waits for you: '+(wait.length>1?'lines ':'line ')+wait.map(n=>'<a href="#yours">'+n+'</a>').join(' and ')+' at the top.</p>':'')+from.map(h=>'<p class="from">You said: '+esc(h.said)+' <span class="w">('+esc(h.when)+')</span></p>').join('')
      +'<details><summary>What makes it true</summary><ul>'+proofs(a)+'</ul></details></div>';};
  const parts=F.sections.map(s=>'<h2 id="'+s.id+'"><span class="st">'+esc(STORE_SAY[s.store]||s.store)+'</span> '+esc(s.title)+'</h2>\n<p>'+esc(s.intro)+'</p>\n<p class="w">Where: '+esc(s.where)+'. Rules: <a href="'+esc(s.url)+'">'+esc(s.url.replace(/^https:\/\//,'').split('/')[0])+'</a>, '+esc(s.how)+', '+esc(s.read)+'.</p>\n'+s.answers.map(card).join('\n')).join('\n');
  const css=':root{--bg:#0f1217;--ac:#8db9ff;--tx:#e7ecf3;--mut:#a7b2c1;--bd:rgba(255,255,255,.13)}*{box-sizing:border-box}html{-webkit-text-size-adjust:100%;text-size-adjust:100%}body{margin:0;background:var(--bg);color:var(--tx);font:16px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif}\n'
    +'.wrap{max-width:760px;margin:0 auto;padding:24px 16px 64px}h1{font-size:24px;line-height:1.25;margin:0 0 .3em}h2{font-size:20px;line-height:1.3;margin:2.2em 0 .3em;scroll-margin-top:12px}.st{display:inline-block;font-size:13px;font-weight:700;color:#0f1217;background:var(--ac);border-radius:7px;padding:1px 8px;margin-right:4px;vertical-align:2px}\n'
    +'a{color:var(--ac);overflow-wrap:anywhere}p{margin:.5em 0}.w{color:var(--mut);font-size:14px}.a{border:1px solid var(--bd);border-radius:12px;padding:10px 13px 2px;margin:10px 0}.a>p{margin:.3em 0}.ask{color:var(--mut);font-size:15px}.ans{font-weight:700;font-size:18px;line-height:1.4;overflow-wrap:anywhere}.ans.y{color:#8fe0ad}.ans.n{color:#fff}\n'
    +'pre.ans{font-family:inherit;font-weight:400;font-size:15px;line-height:1.5;white-space:pre-wrap;background:rgba(255,255,255,.06);border-radius:10px;padding:10px 12px;margin:.5em 0}.why{font-size:15px}.pick{font-size:14px;color:var(--mut)}.wait{color:#ffd27a;font-weight:700;font-size:15px}.wait a{color:inherit;display:inline-block;padding:0 4px}\n'
    +'.copy{min-height:44px;min-width:110px;padding:8px 18px;margin:4px 0 6px;border-radius:12px;border:0;background:#2b65a8;color:#fff;font-family:inherit;font-weight:700;font-size:16px;line-height:1.2;cursor:pointer}details{margin:4px 0 0}summary{min-height:44px;display:flex;align-items:center;cursor:pointer;color:var(--ac);font-size:15px;list-style:none}summary::-webkit-details-marker{display:none}summary::before{content:"\\25B8";margin-right:8px}details[open] summary::before{content:"\\25BE"}\n'
    +'ul{padding-left:1.1em;margin:.3em 0 .8em}li{margin:.45em 0}.q2{font-style:italic}code{font:13px/1.45 ui-monospace,Menlo,Consolas,monospace}.c{display:block;white-space:pre-wrap;overflow-wrap:anywhere;background:rgba(255,255,255,.06);border-radius:8px;padding:6px 8px;margin:4px 0}.f{overflow-wrap:anywhere}.ln{color:var(--mut);font-size:13px}.ph{color:#ffd27a}\n'
    +'.yours{border:1px solid #ffd27a;border-radius:14px;padding:6px 14px 8px;margin:18px 0;scroll-margin-top:12px}.yours h2{margin:.5em 0 .2em;color:#ffd27a}.yours ol{padding-left:1.4em;margin:.4em 0}.yours li b{color:#fff}.saidl{border:1px solid var(--bd);border-radius:14px;padding:6px 14px 8px;margin:18px 0}.saidl h2{margin:.5em 0 .2em}.saidl ul{padding-left:1.2em;margin:.4em 0}.saidl li b{color:#fff}.from{font-size:15px;border-left:3px solid #8fe0ad;padding-left:10px}nav{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}nav a{display:inline-flex;align-items:center;min-height:44px;padding:6px 14px;border-radius:12px;border:1px solid var(--bd);text-decoration:none;font-weight:700;font-size:15px}';
  const js='document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-copy]");if(!b)return;var t=document.getElementById(b.getAttribute("data-copy")).textContent;function said(s){b.textContent=s;setTimeout(function(){b.textContent="Copy";},1600);}function byHand(){var r=document.createRange();r.selectNodeContents(document.getElementById(b.getAttribute("data-copy")));var s=getSelection();s.removeAllRanges();s.addRange(r);var ok=false;try{ok=document.execCommand("copy");}catch(x){}said(ok?"Copied":"Selected: now copy it");}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){said("Copied");},byHand);else byHand();});';
  const html='<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="robots" content="noindex, nofollow">\n<title>Answers for the store forms</title>\n<style>\n'+css+'\n</style>\n</head>\n<body>\n'
    +'<!-- Written by "node store/forms/check.js write" from answers.json. Do not change it by hand. The line numbers are those of the day it was written. -->\n<div class="wrap">\n<h1>Answers for the store forms</h1>\n<p>What to answer in the forms of Google Play and the App Store, for the app as it is today. Go through a form from top to bottom and copy. Under each answer is what makes it true.</p>\n<p>The addresses in the answers begin with <b data-app="nextHost"></b>. They open from the day the app moves there: the page of steps for that stands in the folder host.</p>\n'
    +'<div class="yours" id="yours"><h2>Yours to say</h2><ol>'+F.his.map(h=>'<li><b>'+esc(h.ask)+'</b>'+(h.pick?' My pick: '+esc(h.pick)+'.':'')+' <span class="w">Goes to: '+esc(h.where)+'.</span></li>').join('')+'</ol></div>\n'
    +((F.said||[]).length?'<div class="saidl" id="said"><h2>What you have said</h2><ul>'+F.said.map(h=>'<li><b>'+esc(h.said)+'</b> <span class="w">'+esc(h.when)+'.</span> '+esc(h.so)+'</li>').join('')+'</ul></div>\n':'')
    +'<nav aria-label="Parts">'+F.sections.map(s=>'<a href="#'+s.id+'">'+esc((STORE_SAY[s.store]||s.store)+': '+s.title)+'</a>').join('')+'<a href="#later">When something changes</a></nav>\n'+parts+'\n<h2 id="later">When something changes</h2>\n<ul>'+F.later.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>\n</div>\n<script>'+js+'</script>\n</body>\n</html>\n';
  const S=A.read(path.join(root,'app-settings.json'));return A.fillHtml(html,S,HERE+'index.html').text;}
module.exports={run,load,render,yes,no,GAPS,put};
if(require.main===module){const root=path.resolve(__dirname,'..','..');
  if(process.argv[2]==='write'){fs.writeFileSync(path.join(root,HERE+'index.html'),render(root));console.log(HERE+'index.html written');}
  else{const r=run(root);for(const x of r.results)console.log((x.ok?'PASS ':'FAIL ')+x.id+' '+x.msg);process.exitCode=r.results.every(x=>x.ok)?0:1;}}
