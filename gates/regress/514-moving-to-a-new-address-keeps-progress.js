'use strict';
// GEOMETRY: his phone (kunal761, 375x761, R19) for every hand over; that phone, 320x568 (se) and the phone sideways (w812h375) for the sheet at the old address and the page at the new one,
//   because three steps that run off the screen are no help. What arrives does not depend on the size.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: the app served at two local addresses (two ports: two stores), the bundle under test with nothing changed in it but the two addresses in its settings line; a made-up store of more
//   than 70 values and 1125 games, larger than his; the tap on an empty address, on one that was only opened once, and a second one after both were used; a hand over that is closed before it
//   arrives, one that arrives damaged, one from a stranger's page, one for another account, one with no room; the file from an iPhone's Home Screen app; the app at its real address, answered here.
//   In node (block J) the join alone, on that store, on two stores of a second visit, and on two lists of followed accounts that add up to nine.
//   No page of this test has the app's worker: the two addresses here have no sw.js, on purpose, so that every page is the one served. What a new address must hold for the worker, and the same hand over
//   with the workers there, is gate 614's.
//   NEVER VISITS: Safari, a real Home Screen icon, a real new address, a sign-in at one (Firebase must know it first: gates/app-settings.js, MOVING TO A NEW ADDRESS).
// THE ENGINE BRANCH: nothing here asks an engine for anything.
// gates/regress/514-moving-to-a-new-address-keeps-progress.js - WB4. TC-WB4a..n, story US-R327.
//
// WHY [batch 18, jobs/moving-to-a-new-address-keeps-saved-progress-2026-12-23; his question 217, the website first and the two stores after it]: a phone keeps what the app has saved under the
// address it was saved at, so at a new address everybody who is not signed in starts with nothing. The way over is built and off until app-settings.json names a former address.
//  TC-WB4a [node] the settings: a former address must be an address and not the present one, "none" is allowed, and the tool refuses a new address that says nothing about the old one.
//  TC-WB4b with no former address (today) nothing of it is there: no sheet, no row in the menu, '#move' opens the app, no value of its own in the store; at the app's real address, at a
//          local one, and with a former address set but the app running at neither.
//  TC-WB4c the old address says 'We have a new home' once by itself, on Home; whole on the screen, its buttons 44 or more to tap; not at the next open; the menu, More settings, has it again.
//  TC-WB4d one tap: every value of the old address is at the new one, letter for letter, and every game (counted: 60 values and 1000 games or more). Read before the app there has started.
//  TC-WB4e and the app at the new address shows what the one at the old address shows: Home, the lessons, the review list.
//  TC-WB4f (must not) the old address loses nothing: its values and games are the same after it, and it says that the progress has moved.
//  TC-WB4g a second visit, both addresses used since: what is newer at the new address stays (his level, a card he has solved, an account he took off, his theme, his streak), what is newer
//          at the old one comes (a lesson, a solved puzzle, a new account with its games), and nothing is there twice.
//  TC-WB4h closed before it arrived: the old address has everything, the new one nothing, and the next tap brings it all.
//  TC-WB4i arrived damaged: the new address says so in words and writes nothing; Try again brings it all - every value, the list of followed accounts by name, and every game.
//  TC-WB4j (must not) a page at a third address that opens the new one and sends a store of its own changes nothing there.
//  TC-WB4k the progress of another account is refused in words, and nothing is written.
//  TC-WB4l no room: the small values are all in, only the oldest stored reviews are missing, it says so, and the old address has everything.
//  TC-WB4m the icon on an iPhone's Home Screen: three steps with the file, whole on the screen; the file brings every value and game to a new icon, from its first screen (the welcome); a file
//          that is damaged, or none of ours, is refused in words and changes nothing.
//  TC-WB4n no app errors.
// THE JOIN ITSELF, IN NODE (block J; chess.jsx's own moveRead and moveJoin through gates/engine-extract.js, whose source md5 is printed): which copy stands is a rule, and a rule is read
// where it can be read in a second, with no browser. The blocks above show that the page hands it what the address holds and writes what it answers.
//  TC-WB4o [node] an empty address: what the join writes is every value that is handed over, letter for letter, and every game; nothing else, and nothing is deleted.
//          The same where the app was opened once at the new address and nothing was done there, which is how most people will come to it: nothing a first start writes stands in the way.
//  TC-WB4p [node] a second visit, both addresses used since (block V's two stores): what is newer here stays, what is newer there comes, nothing is there twice; and (must not) the same
//          store handed over once more changes nothing at all.
//  TC-WB4q [node] the progress of another account is refused whole: no value, no game.
//  TC-WB4r [node] what arrives is read only when it is ours and whole: a changed letter, a missing end, a newer kind and another file are each refused by their own reason.
//  TC-WB4s [node] two lists of followed accounts that add up to more than eight: eight stay, his own among them (the cut is told his answers, AC18), the one put out is named for
//          the line under Add games (RV70, ct_acctout), its games do not come and the ones here go; a name that waited at either address is kept unless it is on the list again; and
//          an account he took off himself is not named.
//  TC-WB4t [node] the made-up store is in the form the app keeps (its own storeFit and syncForm, and no card without the type it gives now), so a start of the app changes nothing in it.
//  TC-WB4u [node] (batch 18 B44, the final read's AO-22) the coach plan with more tiers cleared stands with its own openings, whichever address changed last, as in the account (AC15): the join did not
//           ask which plan stands, and the openings of the one came with the tiers of the other.
//  TC-WB4v [node] (batch 18 B44, with AO-19) a hint choice the account does not have yet is known as such at the new address, and never without the choice itself.
// THE FIRST RUN IN A BROWSER [24 Dec 2026, on 1f646492: 23 green, 10 red] found the test behind the app in four places, and the app wrong in none. (1) The cards were made with a version of the type
// rule no app ever had, so the app read all 300 anew while the stores were compared: seven of the ten. (2) The addresses answer 404 for the worker, and the browser writes that down as an error: every block's
// last line. (3) The made-up streak had ended, and since HM20 Home does not show one that has. (4) The step for another account took the owner's mark out of the store of an open page, which since AC15 means
// that the phone was cleared in another tab: that page starts again. And two taps came 300 ms apart at one spot, where HM14's guard drops the second. Since then a step that stops is a red line of its own
// and the ones after it still run.
// THE SECOND [24 Dec 2026, 1:42pm ET, seat B29, on 5fe63393, bundle fb52e4959479, in three slices]: 39 of 40 green. The one red was the app's: held sideways, 375 tall, the page at the new address was 30 points
// taller than the screen and the last of its three buttons lay below it. The chess piece over its words stays away there now (chess.jsx, move-in-mark); that line has not run in a browser since.
// CONTROL-RECORD: 8a4659c9 2026-12-24 total=11 red=3 scope=env:CT_G514_ONLY=J,CT_SRC=chess.jsx@8f58b57c how=WB4's join as it stood before it followed AC18 and RV70 (#557, seat B12; chess.jsx md5 dab0ece7a90d, read through CT_SRC by gates/engine-extract.js): three of TC-WB4s red - his own account put out by the count, the one put out named nowhere, a waiting name lost; o, p, q, r and the fourth s line green there. The pairs file's four breaks that reach the join each redden one line of block J (tried in node, 24 Dec). The browser blocks have no control yet: nothing of them has run
// CONTROL-RECORD: 0325cd26 2026-12-24 total=11 red=3 scope=env:CT_G514_ONLY=J,CT_SRC=chess.jsx@8f58b57c how=the same control again at the gate as its second try now reads it (#557, seat B12): block J on WB4's join before it followed AC18 and RV70 (chess.jsx md5 dab0ece7a90d through CT_SRC) - three of TC-WB4s red: his own account put out, the one put out named nowhere, a waiting name lost. The line of the second try is a browser line and has no control yet: the break the-list-of-accounts-does-not-arrive is cut for it and reddens TC-WB4o in node
// CONTROL-RECORD: b1730bd4 2026-12-25 total=15 red=1 scope=env:CT_G514_ONLY=J how=#557 (batch 18, B44), in node: THE PAIRS BREAK 514-the-plan-comes-with-the-others-openings: the join is not told which coach plan stands - red: TC-WB4u; the tree itself 15 of 15
// CT_G514_ONLY=<letters> runs some blocks: S the settings and J the join (both in node: with only these no page is opened and no bundle read), N today's app, T the tap, V a second
//   visit, B the broken ones, F the file, G the three sizes. CT_SRC=<path> runs block J against another chess.jsx (the control). CT_G514_GEOS names block G's sizes.
const fs=require('fs'),path=require('path'),os=require('os'),http=require('http');const L=require('../lib');const A=require('../app-settings');const E=require('../engine-extract.js');
const ROOT=L.ROOT,APP=path.resolve(process.env.CT_APP||path.join(ROOT,'app.js')),ONLY=(process.env.CT_G514_ONLY||'').split(',').filter(Boolean),GEOS=(process.env.CT_G514_GEOS||'kunal761,se,w812h375').split(',');
const J=JSON.stringify,one=(e)=>String(e&&e.message||e).split('\n')[0].slice(0,160),want=(k)=>!ONLY.length||ONLY.includes(k);

// ── TWO ADDRESSES ──────────────────────────────────────────────────────────────────────────────────────────────
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.wasm':'application/wasm'};
const file=(p)=>{const f=path.join(ROOT,p);return p.includes('..')||!fs.existsSync(f)||!fs.statSync(f).isFile()?null:f;};
// an address of ours: the tree's files, app.js as given (no service worker, so every page is the one served, and launch() takes the browser's own away so that no page asks for one). hold: from its second document on it answers an empty page, so that what has
// arrived can be read before the app starts on it; late: app.js takes that long; head: put into index.html
function address(){return new Promise(ok=>{const t={js:'',docs:0,hold:false,late:0,head:''};
  const s=http.createServer((q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/,'')||'index.html';const put=(b,x)=>{r.writeHead(200,{'content-type':TYPES[x]||'application/octet-stream','cache-control':'no-store'});r.end(b);};
    if(p==='empty.html')return put('<!doctype html><title>empty</title>','.html');
    if(p==='sw.js'){r.writeHead(404);return r.end();}
    if(p==='index.html'){if(++t.docs>1&&t.hold)return put('<!doctype html><title>empty</title>','.html');return put(fs.readFileSync(path.join(ROOT,'index.html'),'utf8').replace('<head>','<head>'+t.head),'.html');}
    if(p==='app.js')return void setTimeout(()=>put(t.js,'.js'),t.late);
    const f=file(p);if(!f){r.writeHead(404);return r.end();}put(fs.readFileSync(f),path.extname(f));});
  s.listen(0,'127.0.0.1',()=>{t.url='http://127.0.0.1:'+s.address().port+'/';t.close=()=>s.close();ok(t);});});}

// ── A STORE LARGER THAN HIS, made up, and what a page's address holds: gates/drive/moved-store.js, which gate 614 reads too ──
const {dayHere,moved,made,first,dump,fill,strip,diff,lost,show,up,until}=require('../drive/moved-store');
// the sheet or page ct as a person sees it: its words, whether it is whole on the screen, its buttons
const see=(p,ct)=>p.evaluate((ct)=>{const e=document.querySelector('[data-ct="'+ct+'"]');if(!e)return null;const r=e.getBoundingClientRect();const B=[...e.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width>0).map(x=>{const q=x.getBoundingClientRect(),h=document.elementFromPoint(q.left+q.width/2,Math.min(q.top+q.height/2,innerHeight-1));return {ct:x.getAttribute('data-ct'),t:x.innerText.trim(),h:Math.round(q.height),in:q.top>=0&&q.bottom<=innerHeight+.5&&q.left>=0&&q.right<=innerWidth+.5,on:!!h&&x.contains(h),cut:x.scrollWidth>x.clientWidth+1};});
  return {st:e.getAttribute('data-st'),t:e.innerText.replace(/\s+/g,' ').trim(),box:[r.left,r.top,r.right,r.bottom].map(Math.round),whole:r.left>=0&&r.top>=0&&r.right<=innerWidth+.5&&r.bottom<=innerHeight+.5&&e.scrollHeight<=e.clientHeight+1&&e.scrollWidth<=e.clientWidth+1,scroll:e.scrollHeight-e.clientHeight,B};},ct);
const words=(p)=>p.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').trim());

// ── A SECOND VISIT: the made-up store at both addresses, and both used since. N is the new address, O the old one ──
// a copy of the store with its change marks: o.t a value's time, o.s a card's or an account's [added, removed], o.j a value rewritten
const mk=(M,f)=>{const P=JSON.parse,o={keys:{...M.keys},games:P(J(M.games))},m=P(o.keys.ct_syncmeta);o.t=(k,t)=>{m.t[k]=t;};o.s=(k,id,p)=>{(m.s[k]=m.s[k]||{})[id]=p;};o.j=(k,g)=>{const v=P(o.keys[k]);o.keys[k]=J(g(v)||v);};f(o);o.keys.ct_syncmeta=J(m);return {keys:o.keys,games:o.games};};
function twice(M){const P=JSON.parse,D=M.day,X=Date.now()-D,cards=P(M.keys.ct_mymistakes),gone=cards[3].fen,fresh='8/8/8/4k3/8/8/4K3/7R w - - 0 1';
  const N=mk(M,o=>{o.keys.ct_movedin=J({at:M.T});o.keys.ct_elo='1300';o.t('ct_elo',X);o.keys.ct_theme='1';o.j('ct_mymistakes',v=>v.filter(c=>c.fen!==gone));o.t('ct_mymistakes',X);o.s('ct_mymistakes',gone,[cards[3].ts,X]);
    o.j('ct_accts',v=>v.filter(x=>x!=='cc:followed-two'));o.t('ct_accts',X);o.s('ct_accts','cc:followed-two',[M.T,X]);delete o.games['cc:followed-two'];o.j('chesstrainer.progress.v1',v=>{v.streak=2;v.streakAt=X;v.solved.p700=1;v.xp=19000;});o.j('ct_daily',v=>{v.date=dayHere(Date.now());v.streak=43;});});
  const O=mk(M,o=>{o.keys.ct_moved=J({said:1,at:M.T});o.keys.ct_elo='1260';o.t('ct_elo',X-D/2);o.keys.ct_theme='3';o.j('ct_mymistakes',v=>[{...v[0],fen:fresh,ts:X},...v.slice(0,-1)]);o.t('ct_mymistakes',X-1000);o.s('ct_mymistakes',fresh,[X,0]);
    o.j('ct_learnprog',v=>{v['A lesson learned there']={learned:true,days:['2026-12-21'],bseq:1};});o.t('ct_learnprog',X);o.j('chesstrainer.progress.v1',v=>{v.solved.p701=1;v.streak=33;v.streakAt=X-D/2;v.best=33;});
    o.j('ct_accts',v=>v.concat('li:new-one'));o.t('ct_accts',X-1000);o.s('ct_accts','li:new-one',[X,0]);o.games['li:new-one']=[{...o.games['li:example_li'][0],acct:'new-one',white:'new-one'}];o.games['cc:example-player'].unshift({...o.games['cc:example-player'][0],date:X});});
  return {N,O,gone,fresh,X};}

// ── [node] THE JOIN: chess.jsx's own functions, with no page ─────────────────────────────────────────────────
function join(M){const T='node J: ',P=JSON.parse,D=M.day,own=(o)=>Object.fromEntries(Object.entries(o).filter(([k])=>E.moveKey(k)));
  L.note(T+'chess.jsx '+E.SOURCE_MD5+' read through gates/engine-extract.js');
  const after=(h,j)=>{const keys={...h.keys,...j.puts},games={...h.games,...j.games};(j.dels||[]).forEach(id=>{delete games[id];});return {keys,games};};   // the address once it has written what the join answers
  // the store itself: a start of the app must leave it as it is, or the two addresses go on changing while they are compared
  {const cards=P(M.keys.ct_mymistakes),odd=Object.keys(M.keys).filter(k=>E.storeFit(k,M.keys[k])!==M.keys[k]||E.syncForm(k,M.keys[k])!==M.keys[k]),old=cards.filter(E.mistakeUntyped).length,day=P(M.keys.ct_daily).date;
    L.say(!odd.length&&cards.length===300&&!old&&day===dayHere(Date.now()),T+'TC-WB4t the made-up store is in the form the app keeps: '+(odd.length?'not '+odd.join(', '):'all '+Object.keys(M.keys).length+' values')+'; '+old+' of '+cards.length+' cards would be read anew after a start (the rule\'s version is '+E.MISTAKE_TYPES_V+'); the streak\'s last day is '+day,{odd});}
  // an empty address
  {const j=E.moveJoin({keys:{},games:{}},{keys:M.keys,games:M.games},true),sent=own(M.keys),d=diff(sent,j.puts||{}),dg=diff(Object.fromEntries(Object.entries(M.games).map(([k,v])=>[k,J(v)])),Object.fromEntries(Object.entries(j.games||{}).map(([k,v])=>[k,J(v)]))),n=Object.values(j.games||{}).reduce((s,a)=>s+a.length,0);
    L.say(!j.other&&Object.keys(sent).length>=60&&n>=1000&&!d.length&&!dg.length&&!(j.dels||[]).length,T+'TC-WB4o an empty address: the join writes '+Object.keys(j.puts||{}).length+' values and '+n+' games, each as it was handed over, and deletes nothing',{d:show(d,sent,j.puts||{}),dg,dels:j.dels});}
  // an address where the app was opened once
  {const h=first(),j=E.moveJoin({keys:h,games:{}},{keys:M.keys,games:M.games},true),r=after({keys:h,games:{}},j),sent=own(M.keys),d=lost(sent,r.keys),g=Object.keys(M.games).filter(k=>J(r.games[k])!==J(M.games[k]));
    L.say(!j.other&&Object.keys(sent).length>=60&&!d.length&&!g.length&&!(j.dels||[]).length,T+'TC-WB4o an address where the app was opened once and nothing was done ('+Object.keys(h).length+' values of its first start): all '+Object.keys(sent).length+' values that are handed over are there with their meaning, and every game',{d:show(d,sent,r.keys),g,dels:j.dels});}
  // a second visit
  {const {N,O,gone,fresh}=twice(M),here={keys:own(N.keys),games:N.games},j=E.moveJoin(here,{keys:own(O.keys),games:O.games},false),r=after(here,j),g=(k)=>{try{return P(r.keys[k]);}catch(e){return null;}};
    const acc=g('ct_accts')||[],mis=(g('ct_mymistakes')||[]).map(x=>x.fen),pz=g('chesstrainer.progress.v1')||{solved:{}},ex=r.games['cc:example-player']||[];
    L.say(!j.other&&r.keys.ct_elo==='1300'&&r.keys.ct_theme==='1'&&!mis.includes(gone)&&!acc.includes('cc:followed-two')&&!r.games['cc:followed-two']&&pz.streak===2&&pz.solved.p700===1&&pz.xp===19000&&(g('ct_daily')||{}).streak===43,T+'TC-WB4p a second visit leaves what is newer here: level '+r.keys.ct_elo+', theme '+r.keys.ct_theme+', the solved card '+(mis.includes(gone)?'back':'still solved')+', the account taken off '+(acc.includes('cc:followed-two')?'back':'still off')+', the streak '+pz.streak,{acc});
    L.say(!j.other&&mis.includes(fresh)&&!!(g('ct_learnprog')||{})['A lesson learned there']&&pz.solved.p701===1&&pz.best===33&&acc.includes('li:new-one')&&!!r.games['li:new-one'],T+'TC-WB4p and brings what is newer there: a card, a lesson, a puzzle, an account with its games',{mis:mis.length,acc,games:Object.keys(r.games)});
    L.say(ex.length===466&&new Set(ex.map(x=>x.date+x.white+x.black)).size===466&&mis.length>0&&mis.length===new Set(mis).size&&acc.length===new Set(acc).size,T+'TC-WB4p nothing is there twice ('+ex.length+' games of the first account, '+mis.length+' cards, '+acc.length+' accounts)',ex.length);
    const k=E.moveJoin(r,{keys:own(O.keys),games:O.games},false),again=Object.keys(k.puts||{}).filter(x=>x!=='ct_syncmeta');
    L.say(!k.other&&!again.length&&!Object.keys(k.games||{}).length&&!(k.dels||[]).length,T+'TC-WB4p (must not) the same store handed over once more changes nothing ('+(again.join(', ')||'no value')+', '+Object.keys(k.games||{}).length+' accounts\' games, '+(k.dels||[]).length+' deleted)',{again,games:Object.keys(k.games||{}),dels:k.dels});}
  // another account's
  {const j=E.moveJoin({keys:{ct_owner:'u-here',ct_elo:'900'},games:{}},{keys:{...M.keys,ct_owner:'u-there'},games:M.games},false),same=E.moveJoin({keys:{ct_owner:'u-one',ct_elo:'900'},games:{}},{keys:{ct_owner:'u-one',ct_elo:'1250',ct_syncmeta:J({t:{ct_elo:M.T},s:{}})},games:{}},false);
    L.say(j.other===1&&!j.puts&&!j.games&&!same.other&&(same.puts||{}).ct_elo==='1250',T+'TC-WB4q the progress of another account is refused whole (no value, no game); one account\'s own is joined',{j:Object.keys(j),same:same.puts});}
  // what arrives is read only when it is ours and whole
  {const body=J({at:M.T,keys:M.keys,games:M.games}),pack=(b,h)=>J({progress:1,app:'x',sum:E.moveSum(b),...h})+'\n'+b,text=pack(body),why=(t)=>{const r=E.moveRead(t);return r.b?'read':r.why;};
    const got=E.moveRead(text),r=[why(text),why(text+'\n'),why(text.replace('Rxa2','Rxa3')),why(text.slice(0,-1)),why(pack(body,{progress:2})),why('a shopping list\nmilk'),why(''),why(pack(J({at:1,keys:[],games:{}})))];
    L.say(text.length>1e6&&!!got.b&&J(got.b.keys)===J(M.keys)&&J(r)===J(['read','read','cut','cut','newer','kind','kind','cut']),T+'TC-WB4r a store of '+Math.round(text.length/1000)+' thousand letters is read when it is whole, also with a line break after it; a changed letter and a missing end are "cut", a newer kind "newer", another file and nothing "kind", values that are no record "cut" ('+r.join(', ')+')',r);}
  // the followed accounts: five here and five there, his own on both, more than the app keeps
  {const me='cc:example-player',t0=M.T-30*D,list=(pre)=>[me].concat([1,2,3,4].map(i=>'cc:'+pre+i)),meta=(ids,at)=>J({t:{ct_accts:at},s:{ct_accts:Object.fromEntries(ids.map((id,i)=>[id,[id===me?t0:t0+(i+1)*D,0]]))}});
    const rows=(id,n)=>Array.from({length:n},(_,i)=>({src:'cc',acct:id.slice(3),pgn:'1. e4 e5',white:id.slice(3),black:'o'+i,wr:'win',tc:'rapid',date:t0+i*3600000}));
    const hereL=list('here'),thereL=list('there'),asked={[me]:t0},side=(ids,at,x)=>({keys:{ct_accts:J(ids),ct_syncmeta:meta(ids,at),ct_acctasked:J(asked),ct_ccuser:'A-Friend',...x},games:Object.fromEntries(ids.map(id=>[id,rows(id,3)]))});
    const here=side(hereL,M.T,{ct_acctout:J(['cc:left-here','cc:there2'])}),there=side(thereL,M.T-D,{ct_acctout:J(['cc:left-there'])}),j=E.moveJoin(here,there,false),r=after(here,j),P2=(k)=>{try{return P(r.keys[k])||[];}catch(e){return [];}};
    const acc=P2('ct_accts'),out=P2('ct_acctout'),all=[...new Set(hereL.concat(thereL))],put=all.filter(id=>!acc.includes(id)),S=(P(r.keys.ct_syncmeta||'{}').s||{}).ct_accts||{},mark=put.every(id=>S[id]&&S[id][1]===S[id][0]+1);
    L.say(all.length===9&&acc.length===8&&acc.includes(me)&&put.length===1&&put[0]!==me&&mark,T+'TC-WB4s nine followed accounts between the two addresses: eight stay, his own among them though it was followed first and his name is in no box (put out: '+(put.join(', ')||'none')+', marked as the count marks it: '+mark+')',{acc,put,S});
    L.say(put.length===1&&out.includes(put[0])&&!r.games[put[0]]&&acc.every(id=>(r.games[id]||[]).length===3),T+'TC-WB4s the one put out is named for the line under Add games and has no games here; every account on the list has its games ('+out.join(', ')+')',{out,games:Object.keys(r.games)});
    L.say(out.includes('cc:left-here')&&out.includes('cc:left-there')&&!out.includes('cc:there2')&&acc.includes('cc:there2'),T+'TC-WB4s a name that waited at either address is kept, and one that is on the list again is not named ('+out.join(', ')+')',out);
    // an account he took off himself at the new address stays off, and is not named
    const off='cc:here4',h2=side(hereL.filter(x=>x!==off),M.T,{}),m2=P(h2.keys.ct_syncmeta);m2.s.ct_accts[off]=[t0+4*D,M.T];h2.keys.ct_syncmeta=J(m2);const t2=side([me,off],M.T-D,{}),j2=E.moveJoin(h2,t2,false),r2=after(h2,j2),a2=(()=>{try{return P(r2.keys.ct_accts);}catch(e){return [];}})(),o2=(()=>{try{return P(r2.keys.ct_acctout||'[]');}catch(e){return ['unreadable'];}})();
    L.say(!a2.includes(off)&&!o2.includes(off)&&!r2.games[off]&&a2.includes(me),T+'TC-WB4s (must not) an account he took off himself stays off, without its games, and is not named as one the count took ('+(o2.join(', ')||'nobody named')+')',{a2,o2});}
  // the coach plan and its openings (batch 18 B44, the final read's AO-22), and the hint choices the account lacks (AO-19)
  {const A=['Italian Game'],B=['Ruy Lopez: Closed','Scotch Game'],side=(c,l,t)=>({keys:{ct_coachtier:J({cleared:c,swapsLeft:2,swapAt:M.T-9*D}),ct_coachtargets:J(l),ct_syncmeta:J({t:{ct_coachtier:t,ct_coachtargets:t},s:{}})},games:{}}),
      R=[['one tier here, changed later; three there',side(1,A,M.T),side(3,B,M.T-D),3,B],['three here; one there, changed later',side(3,A,M.T-D),side(1,B,M.T),3,A],['two on both, changed later there',side(2,A,M.T-D),side(2,B,M.T),2,B],['two on both, changed later here',side(2,A,M.T),side(2,B,M.T-D),2,A]]
      .map(([n,h,t,c,l])=>{const r=after(h,E.moveJoin(h,t,false)).keys,got=[(P(r.ct_coachtier)||{}).cleared,P(r.ct_coachtargets)];return {n,got,ok:got[0]===c&&J(got[1])===J(l)};});
    L.say(R.length===4&&R.every(x=>x.ok),T+'TC-WB4u the coach plan with more tiers cleared stands with its own openings, whichever address changed last; with the same number the later one does ('+R.map(x=>x.n+': '+x.got[0]+' with '+x.got[1].join(' and ')+(x.ok?'':' WRONG')).join('; ')+')',R.filter(x=>!x.ok));}
  {const old={ct_hintprefs:J({'Scotch Game':false,'Vienna Game':true}),ct_hintdue:J({'Scotch Game':1})},a=after({keys:{},games:{}},E.moveJoin({keys:{},games:{}},{keys:own(old),games:{}},true)).keys,h={ct_hintprefs:J({'Scotch Game':true})},b=after({keys:h,games:{}},E.moveJoin({keys:h,games:{}},{keys:own(old),games:{}},false)).keys;
    L.say(a.ct_hintprefs===old.ct_hintprefs&&a.ct_hintdue===old.ct_hintdue&&b.ct_hintprefs===h.ct_hintprefs&&b.ct_hintdue===undefined,T+'TC-WB4v a hint choice that the account does not have yet is known as such at the new address too, and never without the choice itself ('+(a.ct_hintdue||'not there')+'; where the choices here stay: '+(b.ct_hintdue||'nothing')+')',{a,b});}}

// ── [node] THE SETTINGS ────────────────────────────────────────────────────────────────────────────────────────
function settings(){const d=fs.mkdtempSync(path.join(os.tmpdir(),'ct514-'));process.on('exit',()=>{try{fs.rmSync(d,{recursive:true,force:true});}catch(e){}});
  const now=JSON.parse(fs.readFileSync(path.join(ROOT,'app-settings.json'),'utf8')),to='https://play.example.test/',f=path.join(d,'app-settings.json');
  const reads=(o)=>{fs.writeFileSync(f,J({...now,...o}));try{A.read(f);return true;}catch(e){return false;}};fs.copyFileSync(path.join(ROOT,'chess.jsx'),path.join(d,'chess.jsx'));
  const nx=now.nextAddress||to,good=[{formerAddress:''},{address:to,nextAddress:to,formerAddress:now.address},{address:to,formerAddress:'none'}].map(reads),bad=[{formerAddress:now.address},{nextAddress:nx,address:nx},{nextAddress:nx,formerAddress:nx},{nextAddress:nx,address:to+'x/',formerAddress:now.address},{address:to,formerAddress:'http://play.example.test/'},{address:to,formerAddress:'https://play.example.test'},{address:to,formerAddress:5}].map(reads);
  L.say(good.every(Boolean)&&!bad.some(Boolean),'node: TC-WB4a app-settings.json takes a former address, none, or the word none, and refuses one that is the present one, is not https, has no / at its end or is a number; and a file that mixes up today\'s address, the former one and the next one (WB1, THE THREE ADDRESSES)',{good,bad});
  const w=(o)=>A.movedWithoutAWord?A.movedWithoutAWord(d,{...now,formerAddress:'',...o}):'no such check';
  const r=[w({}),w({address:to}),w({address:to,formerAddress:now.address}),w({address:to,formerAddress:'none'})];
  L.say(r[0]===null&&r[1]===now.address&&r[2]===null&&r[3]===null,'node: TC-WB4a a new address that says nothing about the old one is refused, naming it ('+r[1]+'); one that names it, or says none, is not',r);
  L.note('today: address '+now.address+', former address '+(now.formerAddress||'none yet: nobody is asked to move'));}

L.run(async()=>{const known=require('../drive/switch-names');if(!known(L,'CT_G514_ONLY',['S','J','N','T','V','B','F','G'])||!known(L,'CT_G514_GEOS',Object.keys(L.GEOS)))return;   // a name it does not have ends the test red, in one sentence
  if(want('S'))settings();
  const M=made();if(want('J'))join(M);
  if(ONLY.length&&ONLY.every(k=>k==='S'||k==='J')){L.note('514 NARROWED by CT_G514_ONLY='+ONLY.join(',')+': the node lines only - no page was opened and no bundle read');return;}
  const js=fs.readFileSync(APP,'utf8');const old=await address(),neu=await address(),far=await address();const jsM=moved(js,neu.url,old.url);old.js=neu.js=far.js=jsM||js;
  const size=Object.keys(M.keys).reduce((n,k)=>n+k.length+M.keys[k].length,0),nG=Object.values(M.games).reduce((n,a)=>n+a.length,0);
  L.note('the made-up store: '+Object.keys(M.keys).length+' values, '+Math.round(size/1000)+' thousand letters, and '+nG+' games, '+Math.round(J(M.games).length/1000)+' thousand');
  const errsOk=(b,T)=>L.say(b.errs.length===0,T+'TC-WB4n zero app errors',b.errs.slice(0,3));
  // no page of this test asks for a worker: none of its addresses has one, and the browser writes 'A bad HTTP response code (404) was received when fetching the script' down as an error of the page (the first run in a browser)
  const launch=async(geo,tag,o)=>{const b=await L.launch({geo,name:'g514-'+tag,dev:false,welcome:true,engDet:false,...(o||{})});await b.ctx.addInitScript(()=>{try{delete Navigator.prototype.serviceWorker;}catch(e){}});open.add(b);return b;},open=new Set();
  // one step of a block. Where it stops - a button that is not there, a page that does not open - that is a red line of its own, and the steps after it still run
  const part=async(T,f)=>{try{await f();}catch(e){L.say(false,T+'this step stopped: '+one(e));}};
  const block=async(k,T,f)=>{if(!want(k))return;await part(T,()=>f(T));for(const b of open)await b.close().catch(()=>{});open.clear();};
  const watch=(b,p)=>{p.on('pageerror',e=>b.errs.push('PAGEERROR '+String(e).slice(0,300)));return p;};
  const at=async(b,a,o)=>{const p=watch(b,await b.ctx.newPage());await p.goto(a.url+'empty.html');if(o)await fill(p,o);return p;};   // a page of that address with no app on it
  const read=async(b,a)=>{const p=await at(b,a);const d=await dump(p);await p.close();return d;};
  const openOld=async(b)=>{await b.page.goto(old.url,{waitUntil:'domcontentloaded'});await up(b.page);};
  // the tap: the page it opens. hold: that page is read before the app starts on what arrived
  const tap=async(b,o)=>{neu.docs=0;neu.hold=!!(o&&o.hold);const w=b.ctx.waitForEvent('page',{timeout:9000}).then(p=>p,()=>null);await b.page.locator('[data-ct="move-out-go"]').click({timeout:6000});const p=await w;if(p)return watch(b,p);
    const s=await see(b.page,'move-out').catch(()=>null),ms=await b.page.evaluate(()=>Math.round(performance.now())).catch(()=>-1);throw new Error('the tap opened no page in 9 s; the sheet is '+(s?s.st:'gone')+', this page was opened '+ms+' ms ago');};
  const arrived=async(p)=>!!(await until(20000,async()=>(await p.title())==='empty'));
  const fromMenu=async(b)=>{await b.page.locator('[data-ct="home-menu"]').click({timeout:6000});await b.settle(400);if(!(await b.page.locator('[data-ct="menu-move"]').count()))await b.page.locator('[data-ct="menu-foot"]').click({timeout:6000});await b.page.locator('[data-ct="menu-move"]').click({timeout:6000});await b.settle(600);};   // 600: the sheet's button can lie where the menu's row was, and the app drops a second tap at one spot within 350 ms when what the first one pressed is gone (HM14, TAP_AGAIN_MS). This waited 300
  // a tap on the button that says so and can be pressed: the one on top, whatever lies under it
  const press=async(p,re)=>{const at=await until(6000,()=>p.evaluate((s)=>{const re=new RegExp(s);for(const e of document.querySelectorAll('button')){if(!re.test((e.innerText||'').trim()))continue;const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=document.elementFromPoint(x,y);if(h&&e.contains(h))return {x,y};}return null;},re.source));if(!at)throw new Error('no button '+re+' can be tapped');await p.mouse.click(at.x,at.y);await p.waitForTimeout(600);};
  const apart=(a,c)=>{let i=0;while(i<a.length&&a[i]===c[i])i++;return a.slice(Math.max(0,i-40),i+60)+' | '+c.slice(Math.max(0,i-40),i+60);};   // where two texts part
  const nothing=async(p)=>p.evaluate(()=>[...document.querySelectorAll('[data-ct^="move-"],[data-ct="menu-move"],[data-ct="menu-bring"],[data-ct="welcome-bring"]')].map(e=>e.getAttribute('data-ct')));

  await block('N','kunal761 N: ',async()=>{ // ── TC-WB4b nothing of it while there is no former address ──
    const b=await launch('kunal761','none',{welcome:false});const seen=[];const real=JSON.parse(fs.readFileSync(path.join(ROOT,'app-settings.json'),'utf8')).address;
    await b.ctx.route(u=>u.href.startsWith(real),r=>{const p=new URL(r.request().url()).pathname.slice(new URL(real).pathname.length)||'index.html',f=p==='app.js'?APP:p==='sw.js'?null:file(p);return f?r.fulfill({body:fs.readFileSync(f),contentType:TYPES[path.extname(f)]||'application/octet-stream'}):r.fulfill({status:404,body:''});});
    const stay=async(p,url,who)=>{await p.goto(url,{waitUntil:'domcontentloaded'});await up(p);await p.waitForTimeout(2300);const a=await nothing(p);await p.locator('[data-ct="home-menu"]').click({timeout:6000});await p.waitForTimeout(400);const more=p.locator('[data-ct="menu-foot"]');if(await more.count())await more.click({timeout:6000}).catch(()=>{});await p.waitForTimeout(300);
      const m=await nothing(p),opened=await p.locator('[data-ct="menu-evalgraph"]').count();const s=await p.evaluate(()=>Object.keys(localStorage).filter(k=>/^ct_moved/.test(k)));seen.push({who,a,m,opened,s});};
    await stay(b.page,real,'at its real address');const h=watch(b,await b.ctx.newPage());await h.goto(real+'#move',{waitUntil:'domcontentloaded'});await up(h);await h.waitForTimeout(600);const hash=[await nothing(h),/Discover/.test(await words(h))];await h.close();
    old.js=js;await stay(b.page,old.url,'at a local address');old.js=jsM||js;if(jsM)await stay(b.page,far.url,'moved, at a third address');
    L.say(seen.every(x=>!x.a.length&&!x.m.length&&x.opened&&!x.s.length)&&!hash[0].length&&hash[1],'kunal761 N: TC-WB4b with no new address nothing of it is there: no sheet, no row in the opened menu, nothing stored, and #move opens the app ('+seen.map(x=>x.who).join('; ')+')',{seen,hash});errsOk(b,'kunal761 N: ');});
  if(!jsM){L.say(false,'TC-WB4c PRECONDITION the bundle has a former address in its settings line: it has none, so nothing can be handed over',js.length);for(const a of [old,neu,far])a.close();return;}

  await block('T','kunal761 T: ',async(T)=>{ // ── the tap, on an empty address: said once, closed too early, then everything ──
    const b=await launch('kunal761','tap');const s=await at(b,old,{keys:M.keys,games:M.games});await s.close();
    await openOld(b);const first=await until(6000,()=>see(b.page,'move-out'));const said=await b.page.evaluate(()=>localStorage.getItem('ct_moved'));
    L.say(!!first&&first.st==='offer'&&/We have a new home/.test(first.t)&&first.t.includes(neu.url.slice(7,-1))&&/lessons, streaks, puzzles, games, reviews and settings/.test(first.t)&&/Nothing is deleted here/.test(first.t),T+'TC-WB4c the old address says it by itself on Home, with the new address and what comes along',first&&first.t);
    const before=await dump(b.page);
    // closed before it arrived
    neu.late=1500;const p0=await tap(b);await b.settle(500);await p0.close();neu.late=0;await b.settle(600);const o0=await dump(b.page),n0=await read(b,neu);const d0=diff(strip(before.keys),strip(o0.keys)),g0=diff(before.games,o0.games);
    L.say(!d0.length&&!g0.length&&!Object.keys(strip(n0.keys)).filter(k=>k!=='ct_safe').length&&!Object.keys(n0.games).length,T+'TC-WB4h closed before it arrived: the old address has everything it had, the new one nothing',{d0,g0,n0:Object.keys(n0.keys)});
    await b.page.locator('[data-ct="move-out-no"]').click({timeout:3000}).catch(()=>{});await openOld(b);await b.settle(2300);const again=await see(b.page,'move-out');
    L.say(!!said&&!again,T+'TC-WB4c at the next open it does not say it again',again&&again.t);
    await fromMenu(b);const m=await see(b.page,'move-out');L.say(!!m&&m.st==='offer',T+'TC-WB4c the menu has it under More settings',m&&m.t);
    const was=await dump(b.page),p=await tap(b,{hold:true}),ok=await arrived(p),got=ok?await dump(p):{keys:{},games:{}};const a=strip(was.keys),c=strip(got.keys),dk=diff(a,c),dg=diff(was.games,got.games),ng=Object.values(got.games).reduce((n,x)=>n+JSON.parse(x).length,0);
    L.say(ok&&Object.keys(c).length>=60&&ng>=1000&&!dk.length&&!dg.length,T+'TC-WB4d one tap: '+Object.keys(c).length+' values and '+ng+' games are at the new address, each the same',ok?{dk:show(dk,a,c),dg}:await words(p));
    const o1=await until(5000,async()=>{const x=await see(b.page,'move-out');return x&&x.st==='done'?x:null;}),after=await dump(b.page),d1=diff(a,strip(after.keys)),g1=diff(was.games,after.games);
    L.say(!!o1&&!d1.length&&!g1.length,T+'TC-WB4f the old address still has everything, and says that the progress has moved ("'+(o1?o1.t.slice(0,60):'')+'")',{d1:show(d1,a,strip(after.keys)),g1});await b.shot('557-wb4-moved-kunal761').catch(()=>{});
    /* what the two apps show, read on both at one moment and until they agree: a line that comes and goes (a list being fetched) is not a difference between the addresses. The streak: 41 stands on Home while its
       last day is today or yesterday (HM20); the store's last day was two days ago in the first run in a browser, so Home rightly showed none. */
    await part(T+'TC-WB4e ',async()=>{neu.hold=false;await p.goto(neu.url,{waitUntil:'domcontentloaded'});await up(p);await openOld(b);await b.settle(1500);
      const go={Home:async()=>{},Discover:(q)=>press(q,/(^|\n)Discover(\n|$)/),'the review list':async(q)=>{await q.reload({waitUntil:'domcontentloaded'});await up(q);await press(q,/(^|\n)Review(\n|$)/);await until(8000,()=>q.locator('[data-ct="game-row"]').count());}},W={},odd=[];
      for(const k of Object.keys(go)){await go[k](b.page);await go[k](p);let x=['',''];await until(8000,async()=>{x=[await words(b.page),await words(p)];return x[0]===x[1]&&x[0].length>100;});W[k]=x;if(x[0]!==x[1]||x[0].length<=100)odd.push([k,apart(x[0],x[1])]);}
      const rows=await p.locator('[data-ct="game-row"]').count();
      L.say(!odd.length&&rows>0&&/\b41\b/.test(W.Home[1])&&W.Discover[1]!==W.Home[1],T+'TC-WB4e the app at the new address shows what the old one shows: Home with its streak of 41, Discover and the review list ('+rows+' rows)',{odd,home:W.Home[1].slice(0,240)});});
    await p.bringToFront();await p.screenshot({path:path.join(process.env.CT_SHOTDIR||os.tmpdir(),'557-wb4-new-home-kunal761.png')}).catch(()=>{});errsOk(b,T);});

  await block('V','kunal761 V: ',async(T)=>{ // ── the second visit: both addresses were used since the first ──
    const b=await launch('kunal761','visit');const P=JSON.parse,{N,O,gone,fresh}=twice(M);
    await (await at(b,old,{...O,clear:1})).close();await (await at(b,neu,{...N,clear:1})).close();
    await openOld(b);await b.settle(1500);const auto=await see(b.page,'move-out');await fromMenu(b);const p=await tap(b,{hold:true}),ok=await arrived(p),r=ok?await dump(p):{keys:{},games:{}};const g=(k)=>{try{return P(r.keys[k]);}catch(e){return null;}};
    const acc=g('ct_accts')||[],mis=(g('ct_mymistakes')||[]).map(x=>x.fen),pz=g('chesstrainer.progress.v1')||{solved:{}},ex=P(r.games['cc:example-player']||'[]');
    L.say(ok&&!auto&&r.keys.ct_elo==='1300'&&r.keys.ct_theme==='1'&&!mis.includes(gone)&&!acc.includes('cc:followed-two')&&!r.games['cc:followed-two']&&pz.streak===2&&pz.solved.p700===1&&pz.xp===19000&&(g('ct_daily')||{}).streak===43,T+'TC-WB4g a second visit leaves what is newer at the new address: level '+r.keys.ct_elo+', theme '+r.keys.ct_theme+', the solved card '+(mis.includes(gone)?'back':'still solved')+', the account taken off '+(acc.includes('cc:followed-two')?'back':'still off')+', the streak '+pz.streak,{acc,ok});
    L.say(ok&&mis.includes(fresh)&&!!(g('ct_learnprog')||{})['A lesson learned there']&&pz.solved.p701===1&&pz.best===33&&acc.includes('li:new-one')&&!!r.games['li:new-one'],T+'TC-WB4g and brings what is newer at the old one: a card, a lesson, a puzzle, an account with its games',{mis:mis.length,acc,games:Object.keys(r.games)});
    L.say(ok&&ex.length===466&&new Set(ex.map(x=>x.date+x.white+x.black)).size===466&&mis.length===new Set(mis).size,T+'TC-WB4g nothing is there twice ('+ex.length+' games of the first account, '+mis.length+' cards)',ex.length);
    neu.hold=false;await p.goto(neu.url,{waitUntil:'domcontentloaded'});await up(p);await b.settle(1500);L.say(/43/.test(await words(p)),T+'TC-WB4g and the app opens on it, with the streak of the new address',null);errsOk(b,T);});

  await block('B','kunal761 B: ',async(T)=>{ // ── broken on the way, a stranger, another account, no room ──
    const b=await launch('kunal761','broken');await (await at(b,old,{keys:{...M.keys,ct_moved:J({said:1})},games:M.games})).close();await openOld(b);const was=await dump(b.page);const oldOdd=async(o)=>{const x=await dump(b.page);return diff(strip(o.keys),strip(x.keys)).concat(diff(o.games,x.games));};   // what is not the same any more at the old address
    const clear=async()=>{await (await at(b,neu,{clear:1,keys:{},games:{}})).close();},bare=(d)=>Object.keys(strip(d.keys)).filter(k=>k!=='ct_safe');
    /* WHOSE STORE THE OLD ADDRESS HOLDS is written there while no page of the app is open on it. The first run in a browser set and took away the owner's mark in the open page, and an open page that has seen it
       and finds it gone takes the phone for cleared in another tab and starts again at its next write (AC15), as it should */
    const whose=async(id)=>{await b.page.goto(old.url+'empty.html');await b.page.evaluate((id)=>{if(id)localStorage.setItem('ct_owner',id);else localStorage.removeItem('ct_owner');},id);await openOld(b);await b.settle(800);await fromMenu(b);};
    let text='';
    await part(T+'TC-WB4i ',async()=>{
    neu.head='<script>addEventListener("message",e=>{if(e.data&&e.data.ct==="move"&&!e.data.cut&&!sessionStorage.cut){e.stopImmediatePropagation();sessionStorage.cut=1;window.__sent=e.data.text;dispatchEvent(new MessageEvent("message",{data:{ct:"move",cut:1,text:e.data.text.slice(0,-1)},origin:e.origin,source:e.source}));}},true)</script>';
    await fromMenu(b);const p=await tap(b);const bad=await until(12000,async()=>{const x=await see(p,'move-in');return x&&x.st==='bad'?x:null;});text=await p.evaluate(()=>window.__sent||'');const n1=await dump(p),o1=await oldOdd(was);await p.screenshot({path:path.join(process.env.CT_SHOTDIR||os.tmpdir(),'557-wb4-damaged-kunal761.png')}).catch(()=>{});
    L.say(!!bad&&/Not all of it arrived, so nothing was changed here/.test(bad.t)&&/still at/.test(bad.t)&&!bare(n1).length&&!Object.keys(n1.games).length&&!o1.length,T+'TC-WB4i arrived damaged: it says so, the new address has written nothing and the old one has everything ("'+(bad?bad.t.slice(0,110):'')+'")',{bad,keys:bare(n1),o1});
    /* THE SECOND TRY IS READ AS THE FIRST TAP IS (block T): the app that would start on what arrived is held back, and EVERY value and game is compared. This line used to read the
       store as soon as the address had its mark and then left out every value beginning ct_acct or ct_sync, thirteen of them, the list of followed accounts among them: a list lost on
       the second try would have passed, and no later line of this block reads it [B17's finding, 24 Dec 2026]. The address was empty, so nothing may differ; the list is read by name. */
    neu.docs=0;neu.hold=true;const again=p.locator('[data-ct="move-in-again"]');neu.head='';await again.click({timeout:4000}).catch(()=>{});const came=await arrived(p),fine=came?await dump(p):null;neu.hold=false;
    const accts=(d)=>{try{const a=JSON.parse(d.keys.ct_accts);return Array.isArray(a)?a:null;}catch(e){return null;}},a1=accts(was),a2=fine?accts(fine):null;
    const dk2=fine?diff(strip(was.keys),strip(fine.keys)):['nothing arrived'],dg2=fine?diff(was.games,fine.games):['nothing arrived'];
    L.say(!!fine&&!dk2.length&&!dg2.length&&!!a1&&a1.length>=4&&J(a2)===J(a1)&&Object.keys(fine.games).length>=4,T+'TC-WB4i Try again brings it all: every value, the list of followed accounts among them ('+(a2?a2.length+' accounts':'no list')+'), and every game, each the same ('+(dk2.length+dg2.length)+' differ)',fine?{dk:show(dk2,strip(was.keys),strip(fine.keys)),dg:dg2,a2}:await words(p).catch(()=>'no page'));await p.close();});neu.head='';neu.hold=false;
    // a stranger's page opens the new address and sends a store of its own
    await part(T+'TC-WB4j ',async()=>{await clear();const forged=text||'';const q=watch(b,await b.ctx.newPage());await q.goto(far.url+'empty.html');neu.docs=0;const w=b.ctx.waitForEvent('page',{timeout:9000}).then(p=>p,()=>null);await q.evaluate(([u,t])=>{const w=window.open(u+'#move');window.__asked=0;addEventListener('message',e=>{if(e.source===w)window.__asked++;});setInterval(()=>{try{w.postMessage({ct:'move',text:t},'*');}catch(e){}},150);},[neu.url,forged]);
    const v=await w;if(!v)throw new Error('the stranger\'s page could open no window in 9 s');await until(9000,()=>see(v,'move-in'));await b.settle(2500);const sv=await see(v,'move-in'),nv=await dump(v),asked=await q.evaluate(()=>window.__asked);
    L.say(forged.length>1e6&&!!sv&&sv.st==='ask'&&!bare(nv).length&&!Object.keys(nv.games).length&&asked===0,T+'TC-WB4j (must not) a page at another address sends a store that is whole ('+forged.length+' letters) and nothing is taken; it is not even asked',{sv,asked,keys:bare(nv).slice(0,5)});await v.close();await q.close();});
    // another account's
    await part(T+'TC-WB4k ',async()=>{await (await at(b,neu,{clear:1,keys:{ct_owner:'u-here',ct_elo:'900',ct_movedin:'{}'},games:{}})).close();await whose('u-there');
      const x=await tap(b);const other=await until(12000,async()=>{const s=await see(x,'move-in');return s&&s.st==='other'?s:null;}),nx=await dump(x);
      L.say(!!other&&/another account/.test(other.t)&&nx.keys.ct_elo==='900'&&Object.keys(strip(nx.keys)).length<=3,T+'TC-WB4k the progress of another account is refused in words and nothing is written ("'+(other?other.t.slice(0,90):'')+'")',{other,keys:Object.keys(nx.keys)});await x.close();});
    // no room: the new address has room for the small values and for a part of the stored reviews
    await part(T+'TC-WB4l ',async()=>{await clear();{const s=await at(b,neu);await s.evaluate(()=>{const t='x'.repeat(100000);let n=0;try{for(;;n++)localStorage.setItem('zz'+n,t);}catch(e){}for(let i=0;i<8;i++)localStorage.removeItem('zz'+(n-1-i));});await s.close();}
      await whose(null);const has=await dump(b.page),more=diff(strip(was.keys),strip(has.keys));if(more.length)L.note(T+'between its first opening and now the app at the old address changed '+more.join(', '));
      const y=await tap(b);const full=await until(15000,async()=>{const s=await see(y,'move-in');return s&&s.st==='done'?s:null;}),ny=await dump(y),dy=diff(strip(has.keys),strip(ny.keys)).filter(k=>k!=='ct_safe'),kept=Object.keys(JSON.parse(ny.keys.ct_evalcache||'{}')),o2=await oldOdd(has);
      const newest=Object.entries(JSON.parse(has.keys.ct_evalcache)).sort((a,c)=>c[1].at-a[1].at).map(e=>e[0]);
      L.say(!!full&&/no room for the oldest stored reviews/.test(full.t)&&J(dy)===J(['ct_evalcache'])&&kept.length>=20&&kept.length<newest.length&&kept.every(k=>newest.indexOf(k)<kept.length)&&!o2.length,T+'TC-WB4l no room: every other value is in, of '+newest.length+' stored reviews the newest '+kept.length+', it says so and waits ("'+(full?full.t.slice(0,100):'')+'"), and the old address has everything',{full,dy,o2});});
    errsOk(b,T);});

  await block('F','kunal761 F: ',async(T)=>{ // ── the icon on an iPhone's Home Screen: the file ──
    const icon=()=>{try{Object.defineProperty(Navigator.prototype,'standalone',{configurable:true,get:()=>true});}catch(e){}window.__file=null;navigator.canShare=()=>true;navigator.share=async(d)=>{const f=d.files[0];window.__file={name:f.name,type:f.type,text:await f.text()};};};
    const b=await launch('kunal761','icon');await b.ctx.addInitScript(icon);await (await at(b,old,{keys:M.keys,games:M.games})).close();await openOld(b);const s=await until(6000,()=>see(b.page,'move-out'));
    L.say(!!s&&s.st==='icon'&&/This icon keeps opening the old address/.test(s.t)&&/Save my progress/.test(s.t)&&/in Safari, tap Share, then Add to Home Screen/.test(s.t)&&/Then delete this icon/.test(s.t),T+'TC-WB4m on a Home Screen it says what the icon does and the three steps',s&&s.t);
    const was=await dump(b.page);await b.settle(1200);await b.page.locator('[data-ct="move-out-save"]').click({timeout:6000}).catch(()=>{});const f=await until(8000,()=>b.page.evaluate(()=>window.__file));const said=(await see(b.page,'move-out')||{}).t||'';
    L.say(!!f&&/progress-\d{4}-\d\d-\d\d\.txt$/.test(f.name)&&/Saved/.test(said),T+'TC-WB4m Save my progress hands the phone one file ('+(f?f.name+', '+Math.round(f.text.length/1000)+' thousand letters':'none')+')',said);errsOk(b,T);await b.close();open.delete(b);
    const c=await launch('kunal761','new-icon');neu.docs=0;neu.hold=false;await c.page.goto(neu.url,{waitUntil:'domcontentloaded'});await up(c.page);await c.settle(500);const w=c.page.locator('[data-ct="welcome-bring"]');const has=await w.count();await c.shot('557-wb4-welcome-kunal761').catch(()=>{});
    const give=async(name,text)=>{await c.page.locator('[data-ct="move-in-file"]').setInputFiles({name,mimeType:'text/plain',buffer:Buffer.from(text,'utf8')});};
    if(has)await w.click({timeout:6000});const ask=await until(9000,()=>see(c.page,'move-in'));await c.shot('557-wb4-file-kunal761').catch(()=>{});L.say(!!has&&!!ask&&ask.st==='file'&&/Pick the file/.test(ask.t),T+'TC-WB4m the new icon asks for the file from its first screen',ask&&ask.t);
    /* the first start at the new icon has written its own values there, so what the file brings is compared by what it means (lost): the join writes the change marks in its own order. first() in
       gates/drive/moved-store.js is block J's picture of that start; where the two differ it is said here */
    if(ask&&f){const born=strip((await dump(c.page)).keys),k0=J(born),pic=first(),more=Object.keys(born).filter(k=>k!=='ct_safe'&&!(k in pic)),less=Object.keys(pic).filter(k=>!(k in born));
      L.note(T+'a first start left '+Object.keys(born).length+' values here'+(more.length||less.length?'; first() does not know '+(more.join(', ')||'none more')+', and has '+(less.join(', ')||'none')+' too many':', the ones first() names'));
      await give('notes.txt','a shopping list\nmilk');const r1=await until(6000,async()=>{const x=await see(c.page,'move-in');return x&&x.st==='bad'?x:null;});await give(f.name,f.text.replace('Rxa2','Rxa3'));await c.settle(700);const r2=await see(c.page,'move-in'),k1=J(strip((await dump(c.page)).keys));
      L.say(!!r1&&/not a file of saved progress/.test(r1.t)&&!!r2&&/Not all of it arrived/.test(r2.t)&&k0===k1,T+'TC-WB4m another file and one with a changed letter are refused in words, and nothing is written',{r1:r1&&r1.t,r2:r2&&r2.t});
      neu.docs=1;neu.hold=true;await give(f.name,f.text);const ok=await arrived(c.page),got=ok?await dump(c.page):{keys:{},games:{}};const o=strip(was.keys),n=strip(got.keys),d=lost(o,n),dg=diff(was.games,got.games);neu.hold=false;
      L.say(ok&&!d.length&&!dg.length&&Object.keys(n).length>=60,T+'TC-WB4m the file brings all '+Object.keys(o).length+' values and '+Object.keys(got.games).length+' accounts\' games, each with its meaning, onto what the first start had written',{d:show(d,o,n),dg});}
    errsOk(c,T);});

  for(const geo of GEOS)await block('G',geo+' G: ',async(T)=>{ // ── what a person sees, at three sizes ──
    const b=await launch(geo,'sizes');await (await at(b,old,{keys:{ct_welcome:'club',ct_theme:M.keys.ct_theme},games:{}})).close();await openOld(b);const s=await until(6000,()=>see(b.page,'move-out'));await b.shot('557-wb4-offer-'+geo).catch(()=>{});
    const good=(x)=>!!x&&x.whole&&x.B.length>=2&&x.B.every(q=>q.h>=44&&q.in&&q.on&&!q.cut);L.say(good(s),T+'TC-WB4c the sheet is whole on the screen and its buttons can be tapped',s);
    await b.page.evaluate(()=>{Object.defineProperty(navigator,'standalone',{configurable:true,get:()=>true});});await b.page.locator('[data-ct="move-out-no"]').click({timeout:6000});await b.settle(600);await fromMenu(b).catch(e=>L.note(T+one(e)));const i=await see(b.page,'move-out');await b.shot('557-wb4-icon-'+geo).catch(()=>{});
    L.say(!!i&&i.st==='icon'&&(good(i)||(geo==='w812h375'&&i.scroll>0&&i.box[1]>=0&&i.box[3]<=375)),T+'TC-WB4m the three steps are whole on the screen'+(i&&i.scroll>1?' (sideways the sheet scrolls by '+i.scroll+')':''),i);
    const p=watch(b,await b.ctx.newPage());await p.goto(neu.url+'#move',{waitUntil:'domcontentloaded'});const n=await until(9000,async()=>{const x=await see(p,'move-in');return x&&x.st==='none'?x:null;});await p.screenshot({path:path.join(process.env.CT_SHOTDIR||os.tmpdir(),'557-wb4-no-answer-'+geo+'.png')}).catch(()=>{});
    L.say(!!n&&n.B.length===3&&n.B.every(q=>q.h>=44&&q.in&&q.on&&!q.cut)&&n.box[2]<=b.geo.w,T+'TC-WB4i the new address opened with nobody behind it says that nothing came and what to do, with Try again, Pick the file and Start without it',n);await p.close();errsOk(b,T);});
  for(const a of [old,neu,far])a.close();
},'514-moving-to-a-new-address-keeps-progress');
