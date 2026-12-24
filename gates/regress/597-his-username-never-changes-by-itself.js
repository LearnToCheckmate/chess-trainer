'use strict';
// GEOMETRY [ON9, batch 18 B1]: the Friends sheet's new words are read at his phone (kunal761, 375x761 with insets, R19) and at the small phone (se,
// 320x568), where a line of words has the least room. What the bridge answers and what the app asks do not depend on the screen: block n has no
// screen at all, and block a's other lines run at kunal761.
// THE ENGINE BRANCH: no line here asks an engine for anything (Home, the New game sheet and the Friends sheet); no launch names ct_pool.
// gates/regress/597-his-username-never-changes-by-itself.js - HIS @USERNAME NEVER CHANGES BY ITSELF, AND THE FRIENDS SHEET DOES NOT SAY "NO FRIENDS
// YET" ON AN ANSWER FROM MEMORY. US-R412 / TC-ON9a..x (block n: a to m; block a: p to x).
//
// WHY [batch 18 ON9; jobs/his-username-never-changes-by-itself-2026-12-23; the final read's finding ACCOUNT3-4, tried by the reader in pieces: the
// real SDK on a dead line, and the bridge's own code on a store in memory]. Each time Friends opens the app asks the account which username is his
// (index.html, _handleMine: one query) and, when the answer is none, claims its suggestion for him (chess.jsx, the username effect). On a line that
// has dropped the SDK does not fail that query: it answers it at once from its own memory, which is empty for a query nobody listens to. Read as
// "this account has no username", that answer made the app claim the suggestion, and the claim - a transaction, which is sent to the server as soon
// as the line is back - wrote the suggestion and DELETED the username he had chosen. A friend who typed the old one read "No player has the
// username", and another player could take it. The same kind of answer made the sheet say "No friends yet" and show no requests to a player who
// has both.
// THE RULES NOW:
//  1 (index.html, _fromMem) an answer the SDK marks as coming from its memory (metadata.fromCache) is REFUSED by _handleMine and _handlesOf: the
//    app keeps the username, and the friends' usernames, that it knows, and claims nothing.
//  2 (index.html, _handleClaim; chess.jsx, the username effect) a claim the app makes by itself is marked as its own ({auto:true}) and NEVER frees
//    a username: when the account still holds the username its document names, the claim answers that one and writes nothing. Only his own
//    Change renames him.
//  3 (index.html, _friendsWatch; chess.jsx, the Friends sheet) until the SERVER has answered both of his lists the app is told so (mem: 'wait'
//    while nothing has answered, 'off' once the SDK's memory has), and the sheet then says it is getting them, or that they cannot be reached -
//    never "No friends yet". A list the server confirms exactly as memory had it brings no second word from a listener, so the bridge asks once
//    more every few seconds until the server has answered.
//
// HOW, AND ITS LIMITS. Two blocks, because no one harness holds both halves on this machine:
//  n  THE BRIDGE'S OWN CODE, IN NODE (gates/drive/bridge.js): index.html's two scripts run as they are on a store kept in memory whose LINE can
//     drop - the stand-in the job asks for, since gate 428's always answers from the store. On a line in state 'mem' a query is answered at once
//     from memory and says so, one document is refused, a transaction goes through: what the real SDK (10.12.2) did on a closed port, measured by
//     the final reader on 24 Dec 2026 (the driver's header has the numbers). The app's part of the reader's case - what it asks after each answer -
//     is written out in this block as the app makes it (appOpensFriends below), and block a reads the app itself.
//  a  THE APP, WITH A STAND-IN ACCOUNT in place of the bridge (window.CTCloud): what the app asks the bridge and what the sheet says, on the
//     answers block n shows the bridge gives. The stand-in's claim does what index.html's transaction does. This block runs in the no-browser
//     tool (logic) and in a browser (the same lines, and the fit of the new words).
//  NOT TRIED HERE: the app and the real bridge in one page on a line that drops (gate 428 holds them together on a line that is up, with its own
//  stand-in SDK; no stand-in of the SDK's files answers from memory); and THE TIMING ON A REAL PHONE - how often a phone's SDK is in that state
//  while a transaction gets through. To see it he would, on his own phone and signed in, with a username he chose that is not the suggestion:
//  open the app, switch the phone to aeroplane mode for ten seconds and back, open Play and Friends within the next half minute, and look whether
//  "Your username" still shows the one he chose (before this change it could show the suggestion); and with a friend added, open the app in
//  aeroplane mode and look at Friends: it says the friends cannot be reached, not "No friends yet".
//
// THE LINES
//  n  TC-ON9a DENOMINATOR on a line that is up the bridge answers the username he chose, his friend's username, and one friend and one request;
//     TC-ON9b on a line that answers from memory "which username is mine" is REFUSED, not answered "none" (the SDK was asked, and answered from memory);
//     TC-ON9c THE READER'S CASE: he holds @kunalm, the suggestion is @kunal; the SDK answers from memory; Friends opens (the app's calls, its own
//              claim marked); the line is back. Afterwards @kunalm is still his, the account's document names it, nothing was written, a friend
//              who types @kunalm finds him and another player cannot take it;
//     TC-ON9d the second rule by itself, on a line that is up: the app's own claim of @kunal answers @kunalm and writes nothing - with @kunal
//              free, and with @kunal another player's (no 'taken', no digits);
//     TC-ON9e only his own Change renames him: an unmarked claim of a new username takes it, frees the old one and names it in the account, in
//              one transaction;
//     TC-ON9f a first username is still claimed by the app: an account with none gets the suggestion; taken, the claim says 'taken' and the
//              next one with a digit is his;
//     TC-ON9g an account whose document names a username it no longer holds claims the suggestion (it does not answer a name that is not its own);
//     TC-ON9h the friends' usernames: refused on an answer from memory, answered on a line that is up;
//     TC-ON9i a phone opened on a dead line: every list the app is told before the server has answered carries the mark - 'wait', then 'off' -
//              and none comes bare;
//     TC-ON9j ... and when the line is back the friend and the request arrive without the mark;
//     TC-ON9k ... also when the server confirms there is NOTHING: the listeners say no second word (DENOMINATOR: each spoke once), and the app is
//              still told the empty lists without the mark, because the bridge asked again;
//     TC-ON9l a watch that is stopped asks nothing more;
//     TC-ON9m on a line that is up from the start the lists arrive without the mark and nothing is asked a second time.
//  a  TC-ON9p DENOMINATOR Friends opens signed in on a good line: 'Your username' and '@kunalm'; the bridge was asked once and no claim was made;
//     TC-ON9q the bridge refuses the question (a line that answers from memory): Friends closed and opened again still shows @kunalm, and the
//              app claimed nothing;
//     TC-ON9r the worst case, an empty answer that does reach the app: its own claim is MARKED as its own, so the bridge answers the username he
//              holds - the sheet shows @kunalm again and the directory is as it was;
//     TC-ON9s his own Change is NOT marked: it renames him, and the sheet says so;
//     TC-ON9t the lists from memory: with the mark 'off' the sheet does not say "No friends yet" and says the friends cannot be reached; with
//              'wait' it says it is getting them;
//     TC-ON9u the server's lists take the words away: a friend's row and a request show; and a true empty answer says "No friends yet";
//     TC-ON9v (a browser only) the two new lines fit at kunal761 and se: inside the sheet, whole, not under 14 px;
//     TC-ON9x zero app errors.
// ENV: CT_G597_ONLY=n,a runs one block (a narrowed run says so and is never the whole gate). CT_INDEX=<file> is the index.html block n runs (a
// control of the bridge); block a's control is the bundle (CT_APP).
// THE CONTROLS, 24 Dec 2026. Block n in Node on this file as it stands at 48a2e8c4 but for the names of its lines (TC-ON9-a became TC-ON9a); block a in the
// no-browser tool, which has no layout and is NOT evidence - its records are here so the next reader knows what was tried; the browser's own are added
// when its runs are through. THE READER'S CASE (TC-ON9c) IS HELD BY EITHER RULE ALONE - that is why there are two - so it is red only with both off:
// on the index.html before, and under the break his-username-is-renamed-again.
// CONTROL-RECORD: 48a2e8c4 2026-12-24 total=23 red=11 scope=env:CT_G597_ONLY=n,CT_INDEX=index.html@b687ec13 how=THE INDEX.HTML BEFORE (b687ec13's, md5 161011c9f60a, given as CT_INDEX), block n in Node: TC-ON9b (the question answered null), the four TC-ON9c lines (the reader's case with @kunal free - he is @kunal, @kunalm deleted - and with @kunal another player's - he is @kunal2; afterwards a friend's @kunalm finds nobody and another player takes it), both TC-ON9d, TC-ON9h (answered {}), TC-ON9i (two bare empty lists), TC-ON9k 'still told' (it asked nothing) and TC-ON9l (no mark to stop under) red; green there: the denominators, TC-ON9e, f, g, j, m and 'asks no more'. On this tree (index.html 908b47721866) 23/0
// CONTROL-RECORD: 48a2e8c4 2026-12-24 total=23 red=8 scope=env:CT_G597_ONLY=n,CT_INDEX=break:597-his-username-is-renamed-again how=the pairs break his-username-is-renamed-again applied to index.html (both rules off: _fromMem refuses nothing and the app's own claim frees the username he holds): TC-ON9b, the four TC-ON9c lines, both TC-ON9d and TC-ON9h red
// CONTROL-RECORD: 48a2e8c4 2026-12-24 total=23 red=2 scope=env:CT_G597_ONLY=n,CT_INDEX=break:597-an-answer-from-memory-is-taken-as-none how=the pairs break an-answer-from-memory-is-taken-as-none applied (_fromMem refuses nothing; the second rule still on): TC-ON9b and TC-ON9h red, TC-ON9c green (the app's own claim answers @kunalm)
// CONTROL-RECORD: 48a2e8c4 2026-12-24 total=23 red=2 scope=env:CT_G597_ONLY=n,CT_INDEX=break:597-the-apps-own-claim-frees-his-username how=the pairs break the-apps-own-claim-frees-his-username applied (the claim marked as the app's own is treated as any other; the first rule still on): both TC-ON9d red, TC-ON9c green (the question is refused, so no claim is made)
// CONTROL-RECORD: 48a2e8c4 2026-12-24 total=23 red=1 scope=env:CT_G597_ONLY=n,CT_INDEX=break:597-the-lists-are-never-asked-again how=the pairs break the-lists-are-never-asked-again applied (_frAsk starts no timer): TC-ON9k 'the app is still told the empty lists' red after its 9 seconds (it asked nothing)
// CONTROL-RECORD: 48a2e8c4 2026-12-24 total=23 red=4 scope=env:CT_G597_ONLY=n,CT_INDEX=break:597-the-lists-carry-no-mark how=the pairs break the-lists-carry-no-mark applied (no mem on the lists): TC-ON9i, TC-ON9k 'still told' and 'asks no more' (with no mark the wait ends at once and the question that follows lands in the next window) and TC-ON9l red
// CONTROL-RECORD: 48a2e8c4 2026-12-24 total=20 red=6 scope=env:CT_G597_ONLY=a,trial:81a25c0a83fb how=THE BUNDLE BEFORE (cf4c00ff's chess.jsx), block a IN THE NO-BROWSER TOOL (jsdom, logic only): both TC-ON9r lines (the claim unmarked: handleClaim(kunal), and the sheet shows @kunal with @kunalm gone from the directory) and TC-ON9t twice at each size ("No friends yet" under both marks) red; TC-ON9v is not run there. On the mend (trial de3c4a09a50c) 20/0
// CONTROL-RECORD: 48a2e8c4 2026-12-24 total=20 red=2 scope=env:CT_G597_ONLY=a,trial:efe5cb2803ed how=the pairs break the-apps-claim-is-not-marked, block a in the no-browser tool: both TC-ON9r lines red
// CONTROL-RECORD: 48a2e8c4 2026-12-24 total=20 red=4 scope=env:CT_G597_ONLY=a,trial:0c854c8c55bd how=the pairs break no-friends-yet-on-an-answer-from-memory, block a in the no-browser tool: TC-ON9t twice at kunal761 and twice at se red. The third break of the app's file, the-new-words-cannot-wrap, reddens only TC-ON9v, which needs a browser: applied and built (trial a6d57ad3e756), NOT RUN yet
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: its load never held what the app had saved, which the app takes for a deleted account since AC15 and signs him out a few seconds in.
const L=require('../lib');const {standIn}=require('../drive/stand-in-account');
const B=require('../drive/bridge');
const path=require('path');
const ONLY=(process.env.CT_G597_ONLY||'').split(',').filter(Boolean);const on=(k)=>!ONLY.length||ONLY.indexOf(k)>=0;
const IDX=process.env.CT_INDEX?path.resolve(process.env.CT_INDEX):path.join(__dirname,'..','..','index.html');
// account IDs shaped like Firebase's (28 letters and digits), none of them anybody's
const ME='uidKunal0000000000000000000A',PETER='uidPeter0000000000000000000B',ANNA='uidAnna00000000000000000000C',OTHER='uidOther0000000000000000000D';
const J=(x)=>JSON.stringify(x);
// ── BLOCK n ──
const HIS=()=>({['users/'+ME]:{handle:'kunalm',theme:0},'usernames/kunalm':{uid:ME,at:1000},'usernames/peter_p':{uid:PETER,at:900},
  'friends/F1':{users:[PETER,ME],names:{[PETER]:'Peter',[ME]:'Kunal'},at:5,req:'R0'},'friendReqs/R1':{from:ANNA,fromName:'Anna',to:ME,status:'pending',at:6}});
const open=(S,u,o)=>B.phone(S,u,Object.assign({index:IDX},o||{}));
const ask=async(f)=>{try{return {ok:await f()};}catch(e){return {no:String((e&&e.message)||e),code:(e&&e.code)||null};}};
const said=(r)=>r.no!==undefined?'refused ('+r.no+')':'answered '+J(r.ok);
// WHAT THE APP DOES WHEN FRIENDS OPENS (chess.jsx, the username effect), as calls on the bridge: the question; on a refusal nothing more; on a
// name, that name; on "none" its own claim of the suggestion, marked as its own, and of the same name with a digit while the answer is 'taken'.
// Block a reads the effect itself (TC-ON9q, -r).
const appOpensFriends=async(P,sugg)=>{const m=await ask(()=>P.C.handleMine());if(m.no!==undefined)return {mine:'refused',claims:[]};if(typeof m.ok==='string'&&m.ok)return {mine:m.ok,claims:[]};
  const claims=[];for(const cand of [sugg,sugg+'2',sugg+'3']){const r=await ask(()=>P.C.handleClaim(cand,{auto:true}));claims.push(cand+': '+said(r));if(r.no==='taken')continue;break;}return {mine:null,claims};};
const writes=(S,from)=>S.log.slice(from).map(x=>x.op+' '+x.path);
const lists=(d)=>d?((d.friends||[]).length+' friend(s), '+(d.incoming||[]).length+' request(s)'+(d.mem?', mark '+d.mem:', no mark')):'(nothing)';
async function blockN(){
  L.note('block n: index.html '+B.md5(IDX)+' ('+path.relative(L.ROOT,IDX)+'), its two scripts run in Node by gates/drive/bridge.js');
  // a: the denominator
  { const S=B.store(HIS());const P=await open(S,{uid:ME,name:'Kunal'});const mine=await ask(()=>P.C.handleMine()),of=await ask(()=>P.C.handlesOf([PETER]));
    let last=null;const off=P.C.friendsWatch(d=>{last=d;});await B.settle(10);off();
    L.say(mine.ok==='kunalm'&&of.ok&&of.ok[PETER]==='peter_p'&&!!last&&(last.friends||[]).length===1&&(last.incoming||[]).length===1&&!last.mem,
      'TC-ON9a DENOMINATOR on a line that is up the bridge answers the username he chose ('+said(mine)+'), his friend\'s ('+said(of)+') and his lists ('+lists(last)+')',{mine,of,last}); }
  // b: the question on a line that answers from memory
  { const S=B.store(HIS());const P=await open(S,{uid:ME,name:'Kunal'});P.line('mem');const n0=P.asked.length;const mine=await ask(()=>P.C.handleMine());const q=P.asked.slice(n0);
    L.say(q.length===1&&/^getDocs usernames \(from memory\)$/.test(q[0]),'TC-ON9b DENOMINATOR the SDK was asked the question and answered it from its memory ('+q.join(', ')+')',q);
    L.say(mine.no!==undefined,'TC-ON9b on a line that answers from memory "which username is mine" is refused, not answered "none": '+said(mine),mine); }
  // c: the reader's case, with the suggestion free and with it another player's
  for(const taken of [false,true]){const S=B.store(Object.assign(HIS(),taken?{'usernames/kunal':{uid:OTHER,at:800}}:{}));const P=await open(S,{uid:ME,name:'Kunal'});
    const good=await appOpensFriends(P,'kunal');P.line('mem');const n0=S.log.length;const did=await appOpensFriends(P,'kunal');P.line('up');await B.settle(10);
    const w=writes(S,n0),acct=(S.docs.get('users/'+ME)||{}).handle,his=(S.docs.get('usernames/kunalm')||{}).uid===ME;
    const F=await open(S,{uid:PETER,name:'Peter'}),O=await open(S,{uid:OTHER,name:'Somebody'});const found=await ask(()=>F.C.handleResolve('kunalm')),take=await ask(()=>O.C.handleClaim('kunalm'));
    const T=taken?'@kunal another player\'s':'@kunal free';
    L.say(good.mine==='kunalm'&&!good.claims.length,'TC-ON9c DENOMINATOR ('+T+') on the good line Friends opens on @kunalm and claims nothing',good);
    L.say(his&&acct==='kunalm'&&w.length===0,'TC-ON9c THE READER\'S CASE ('+T+'): the SDK answers from memory, Friends opens, the line is back - @kunalm is still his, the account names '+acct+
      ', and nothing was written ('+(w.join(', ')||'no write')+'). The app\'s calls: the question '+(did.mine===null?'answered none':did.mine)+(did.claims.length?', then '+did.claims.join('; '):', no claim')+'. Usernames: '+S.names(),{did,w,acct});
    L.say(!!found.ok&&found.ok.uid===ME&&take.no==='taken','TC-ON9c ('+T+') afterwards a friend who types @kunalm finds him ('+said(found)+') and another player cannot take it ('+said(take)+')',{found,take}); }
  // d: the second rule by itself, the line up
  for(const taken of [false,true]){const S=B.store(Object.assign(HIS(),taken?{'usernames/kunal':{uid:OTHER,at:800}}:{}));const P=await open(S,{uid:ME,name:'Kunal'});const n0=S.log.length;
    const r=await ask(()=>P.C.handleClaim('kunal',{auto:true}));const w=writes(S,n0);
    L.say(r.ok==='kunalm'&&w.length===0&&(S.docs.get('usernames/kunalm')||{}).uid===ME,'TC-ON9d the app\'s own claim of @kunal ('+(taken?'another player\'s':'free')+'), while the account holds @kunalm, answers the one he holds and writes nothing: '+said(r)+'; '+(w.join(', ')||'no write')+'; usernames: '+S.names(),{r,w}); }
  // e: his own Change
  { const S=B.store(HIS());const P=await open(S,{uid:ME,name:'Kunal'});const n0=S.log.length;const r=await ask(()=>P.C.handleClaim('kunal_new'));const w=S.log.slice(n0);
    L.say(r.ok==='kunal_new'&&(S.docs.get('usernames/kunal_new')||{}).uid===ME&&!S.docs.has('usernames/kunalm')&&(S.docs.get('users/'+ME)||{}).handle==='kunal_new'&&w.length===3&&w.every(x=>x.tx&&x.tx===w[0].tx),
      'TC-ON9e only his own Change renames him: an unmarked claim of @kunal_new takes it, frees @kunalm and names it in the account, in one transaction ('+w.map(x=>x.op+' '+x.path).join(', ')+')',{r,w}); }
  // f: a first username
  { const S=B.store({['users/'+ME]:{theme:0},'usernames/kunal':{uid:OTHER,at:800}});const P=await open(S,{uid:ME,name:'Kunal'});const did=await appOpensFriends(P,'kunal');
    L.say(did.mine===null&&did.claims.length===2&&/^kunal: refused \(taken\)$/.test(did.claims[0])&&/^kunal2: answered "kunal2"$/.test(did.claims[1])&&(S.docs.get('usernames/kunal2')||{}).uid===ME&&(S.docs.get('users/'+ME)||{}).handle==='kunal2'&&(S.docs.get('usernames/kunal')||{}).uid===OTHER,
      'TC-ON9f a first username is still claimed by the app: with @kunal another player\'s the claim says taken and @kunal2 is his ('+did.claims.join('; ')+'); usernames: '+S.names(),did);
    const S2=B.store({});const P2=await open(S2,{uid:ME,name:'Kunal'});const d2=await appOpensFriends(P2,'kunal');
    L.say(d2.mine===null&&d2.claims.length===1&&(S2.docs.get('usernames/kunal')||{}).uid===ME&&(S2.docs.get('users/'+ME)||{}).handle==='kunal','TC-ON9f ... and an account with no document at all gets the suggestion ('+d2.claims.join('; ')+')',d2); }
  // g: the account's document names a username it no longer holds
  { const S=B.store({['users/'+ME]:{handle:'kunalm'},'usernames/kunalm':{uid:OTHER,at:800}});const P=await open(S,{uid:ME,name:'Kunal'});const r=await ask(()=>P.C.handleClaim('kunal',{auto:true}));
    const S2=B.store({['users/'+ME]:{handle:'kunalm'}});const P2=await open(S2,{uid:ME,name:'Kunal'});const r2=await ask(()=>P2.C.handleClaim('kunal',{auto:true}));
    L.say(r.ok==='kunal'&&(S.docs.get('usernames/kunal')||{}).uid===ME&&(S.docs.get('usernames/kunalm')||{}).uid===OTHER&&r2.ok==='kunal'&&(S2.docs.get('users/'+ME)||{}).handle==='kunal',
      'TC-ON9g an account whose document names a username it no longer holds claims the suggestion: another player\'s now ('+said(r)+', usernames: '+S.names()+'), or nobody\'s ('+said(r2)+')',{r,r2}); }
  // h: the friends' usernames
  { const S=B.store(HIS());const P=await open(S,{uid:ME,name:'Kunal'});const up=await ask(()=>P.C.handlesOf([PETER]));P.line('mem');const mem=await ask(()=>P.C.handlesOf([PETER]));
    L.say(up.ok&&up.ok[PETER]==='peter_p'&&mem.no!==undefined,'TC-ON9h the friends\' usernames are answered on a line that is up ('+said(up)+') and refused on an answer from memory ('+said(mem)+'), so the app keeps the ones it knows',{up,mem}); }
  // i, j: a phone opened on a dead line, a player with a friend and a request
  { const S=B.store(HIS());const P=await open(S,{uid:ME,name:'Kunal'});P.line('mem');const got=[];const off=P.C.friendsWatch(d=>got.push(d));await B.settle(10);const before=got.slice();
    const marks=before.map(d=>d.mem||'BARE');
    L.say(before.length>=2&&marks.every(m=>m==='wait'||m==='off')&&marks[0]==='wait'&&marks[marks.length-1]==='off'&&before.every(d=>!(d.friends||[]).length&&!(d.incoming||[]).length),
      'TC-ON9i a phone opened on a line that answers from memory: every list the app is told before the server has answered carries the mark, first wait and last off, and none comes bare ('+before.map(lists).join(' | ')+')',before);
    P.line('up');await B.settle(10);const last=got[got.length-1];
    L.say(got.length>before.length&&!last.mem&&(last.friends||[]).length===1&&last.friends[0].name==='Peter'&&(last.incoming||[]).length===1&&last.incoming[0].fromName==='Anna',
      'TC-ON9j when the line is back the friend and the request arrive without the mark ('+lists(last)+')',got.slice(before.length));off(); }
  // k: the same for a player with nothing - the listeners say no second word, the bridge asks again
  { const S=B.store({['users/'+ME]:{handle:'kunalm'},'usernames/kunalm':{uid:ME,at:1000}});const P=await open(S,{uid:ME,name:'Kunal'});P.line('mem');const got=[];const off=P.C.friendsWatch(d=>got.push(d));await B.settle(10);
    const n0=got.length,a0=P.asked.length;P.line('up');await B.settle(10);const told=[...P.subs].map(s=>s.told);
    L.say(told.length===2&&told.every(n=>n===1),'TC-ON9k DENOMINATOR a player with no friends and no requests: when the line is back each of the two listeners has spoken once and says no second word ('+J(told)+'), as the SDK\'s default listener does when the server confirms what memory had',told);
    const t0=Date.now();while(Date.now()-t0<9000&&(!got.length||got[got.length-1].mem))await B.sleep(200);const last=got[got.length-1],again=P.asked.slice(a0).filter(x=>/^getDocs (friends|friendReqs)$/.test(x));
    L.say(!!last&&!last.mem&&!(last.friends||[]).length&&!(last.incoming||[]).length&&again.length>=2,'TC-ON9k ... and the app is still told the empty lists without the mark, '+((Date.now()-t0)/1000).toFixed(1)+' s after the line came back, because the bridge asked again ('+(again.join(', ')||'it asked nothing')+'): '+got.slice(n0).map(lists).join(' | '),{got:got.slice(n0),again});
    const a1=P.asked.length;await B.sleep(4500);const more=P.asked.slice(a1).filter(x=>/^getDocs/.test(x));
    L.say(more.length===0,'TC-ON9k ... and once the server has answered it asks no more ('+(more.join(', ')||'nothing in 4.5 s')+')',more);off(); }
  // l: a watch that is stopped
  { const S=B.store({['users/'+ME]:{handle:'kunalm'}});const P=await open(S,{uid:ME,name:'Kunal'});P.line('mem');const got=[];const off=P.C.friendsWatch(d=>got.push(d));await B.settle(10);const marked=got.length&&got[got.length-1].mem==='off';off();
    const a0=P.asked.length,g0=got.length;await B.sleep(4500);const more=P.asked.slice(a0);
    L.say(marked&&more.length===0&&got.length===g0,'TC-ON9l a watch that is stopped while its lists were still from memory asks nothing more and tells nothing more ('+(more.join(', ')||'nothing in 4.5 s')+')',{marked,more}); }
  // m: the line up from the start
  { const S=B.store(HIS());const P=await open(S,{uid:ME,name:'Kunal'});const got=[];const a0=P.asked.length;const off=P.C.friendsWatch(d=>got.push(d));await B.settle(10);await B.sleep(4500);const last=got[got.length-1],again=P.asked.slice(a0).filter(x=>/^getDocs/.test(x));
    L.say(!!last&&!last.mem&&last.friends.length===1&&last.incoming.length===1&&again.length===0&&got.filter(d=>d.mem==='off').length===0,
      'TC-ON9m on a line that is up from the start the lists arrive without the mark ('+got.map(lists).join(' | ')+') and nothing is asked a second time ('+(again.join(', ')||'no query in 4.5 s')+')',{got,again});off(); }
}
// ── BLOCK a ──
// THE STAND-IN ACCOUNT (window.CTCloud). Its directory is names {username: account ID} and acct.handle, the username the account's document names.
// handleMine: the directory's answer; with __on9.dead it REFUSES ('offline'), as the bridge does on an answer from memory (TC-ON9b); with
// __on9.none it answers "none" although he holds one - the empty answer that must not rename him. handleClaim is index.html's transaction: a
// claim marked as the app's own answers the username the account still holds and writes nothing (TC-ON9d holds the bridge to that); any other
// claim takes a free name, frees the old one and names the new one. friendsWatch keeps the app's listener (__on9.tell) so the gate can hand it lists.
const STUB=(cfg)=>{const me={uid:cfg.uid,name:cfg.name,email:'test.player@example.test',photo:''};const names=Object.assign({},cfg.names),acct={handle:cfg.handle||null},calls=[];
  const X=window.__on9={names,acct,calls,dead:false,none:false,tell:null,first:cfg.first||{incoming:[],friends:[]}};
  const mine=()=>{const n=Object.keys(names).filter(k=>names[k]===me.uid);return n.length?n[n.length-1]:null;};
  const base={ready:true,user:me,onAuth(cb){setTimeout(()=>{try{cb(me);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(false);}catch(e){}},50);return ()=>{};},load:async()=>null,save:async()=>{},
    handleMine:async()=>{calls.push('handleMine'+(X.none?' (answered none)':X.dead?' (refused)':''));if(X.none)return null;if(X.dead){const e=new Error('offline');e.code='unavailable';throw e;}return mine();},
    handleClaim:async(h,how)=>{const auto=!!(how&&how.auto);calls.push('handleClaim('+h+(auto?', marked as the app\'s own':'')+')');const old=acct.handle;
      if(auto&&old&&old!==h&&names[old]===me.uid)return old;if(names[h]&&names[h]!==me.uid)throw new Error('taken');
      names[h]=me.uid;if(old&&old!==h&&names[old]===me.uid)delete names[old];acct.handle=h;return h;},
    handleResolve:async(h)=>{calls.push('handleResolve('+h+')');return names[h]?{uid:names[h],handle:h}:null;},
    handlesOf:async(uids)=>{calls.push('handlesOf'+(X.dead?' (refused)':''));if(X.dead)throw new Error('offline');const o={};Object.keys(names).forEach(k=>{if((uids||[]).indexOf(names[k])>=0)o[names[k]]=k;});return o;},
    friendsWatch(cb){X.tell=cb;setTimeout(()=>{try{cb(X.first);}catch(e){}},30);return ()=>{};},friendId(){return me.uid;},
    signIn(){return Promise.reject(new Error('closed'));},signOut:async()=>{},gameList:async()=>[],gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then'||k==='_late'||k==='_when'||k==='_signIn')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const STORE=()=>({ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_welcome:'skip',ct_demodone:'1',ct_lastlesson:'3',ct_owner:ME,ct_ccuser:'kunal'});
// the Friends sheet: the fixed layer whose title says Friends; its own words (every element's direct text), where each stands and how large it is
const SHEET=(b)=>b.page.evaluate(()=>{const norm=(s)=>(s||'').replace(/\s+/g,' ').trim();const vis=(e)=>{const r=e.getBoundingClientRect();return r.width>0.5&&r.height>0.5;};
  const title=[...document.querySelectorAll('div')].find(e=>e.children.length===0&&/^(\u{1F465} )?Friends$/u.test(norm(e.textContent)));if(!title)return {open:false,texts:[],btns:[]};
  let sh=title;while(sh&&getComputedStyle(sh).position!=='fixed')sh=sh.parentElement;if(!sh)return {open:false,texts:[],btns:[]};const W=innerWidth,layout=!/jsdom/i.test(navigator.userAgent)&&sh.getBoundingClientRect().width>1;const texts=[];   /* the no-browser tool has no layout: its boxes are made up, and nothing is measured there */
  for(const e of [sh,...sh.querySelectorAll('*')]){const tn=[...e.childNodes].filter(c=>c.nodeType===3&&c.textContent.trim());if(!tn.length)continue;if(layout&&!vis(e))continue;const cs=getComputedStyle(e);
    let l=1e9,r=-1e9;if(layout)for(const c of tn){const rg=document.createRange();rg.selectNodeContents(c);for(const q of rg.getClientRects()){if(q.width>0&&q.height>0){l=Math.min(l,q.left);r=Math.max(r,q.right);}}}
    let clip=null;for(let x=e;x&&x!==sh;x=x.parentElement){const s=getComputedStyle(x);if(s.overflowX!=='visible'||s.overflowY!=='visible'){clip=x.getBoundingClientRect();break;}}
    texts.push({t:norm(tn.map(c=>c.textContent).join('')),l:+l.toFixed(1),r:+r.toFixed(1),fs:parseFloat(cs.fontSize),cut:layout&&!!clip&&(l<clip.left-0.5||r>clip.right+0.5),ell:layout&&cs.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+0.5});}
  return {open:true,W,layout,texts,btns:[...sh.querySelectorAll('button')].map(e=>norm(e.innerText||e.textContent)),sw:sh.scrollWidth,cw:sh.clientWidth};});
const has=(s,t)=>s.open&&s.texts.some(x=>x.t===t);const hasRe=(s,re)=>s.open&&s.texts.some(x=>re.test(x.t));const words=(s)=>s.open?s.texts.map(x=>x.t).join(' | '):'(no Friends sheet)';
const until=async(b,pred,ms)=>{const t0=Date.now();let s=await SHEET(b);while(!pred(s)&&Date.now()-t0<(ms||8000)){await b.settle(250);s=await SHEET(b);}return s;};
const press=(b,re)=>b.page.evaluate((src)=>{const re=new RegExp(src,'u');const norm=(s)=>(s||'').replace(/\s+/g,' ').trim();const e=[...document.querySelectorAll('button')].filter(x=>re.test(norm(x.innerText||x.textContent))).pop();if(!e)return false;e.click();return true;},re.source);
const openFriends=async(b)=>{let ok=true;try{await b.home();await b.tile('Play');await b.settle(700);}catch(e){ok=false;L.note('route to the New game sheet: '+String(e.message||e).slice(0,140));}const t=ok&&await press(b,/^\u{1F465} Friends$/);await b.settle(600);return !!t;};
const closeFriends=async(b)=>{const c=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="friends-back"]');if(!e)return false;e.click();return true;});await b.settle(500);return c;};
const again=async(b)=>{const c=await closeFriends(b);const gone=!(await SHEET(b)).open;const o=await press(b,/^\u{1F465} Friends$/);await b.settle(600);return c&&gone&&o;};
const ST=(b)=>b.page.evaluate(()=>({calls:window.__on9.calls.slice(),names:Object.assign({},window.__on9.names),handle:window.__on9.acct.handle}));
const SET=(b,o)=>b.page.evaluate((o)=>{Object.assign(window.__on9,o);window.__on9.calls.length=0;},o);
const TELL=(b,d)=>b.page.evaluate((d)=>{const X=window.__on9;if(!X.tell)return false;X.tell(d);return true;},d);
const typeIn=(b,text)=>b.page.evaluate((text)=>{const title=[...document.querySelectorAll('div')].find(e=>e.children.length===0&&/^(\u{1F465} )?Friends$/u.test((e.textContent||'').trim()));let sh=title;while(sh&&getComputedStyle(sh).position!=='fixed')sh=sh.parentElement;
  const f=sh&&[...sh.querySelectorAll('input')].find(e=>/username/i.test(e.getAttribute('aria-label')||'')&&!/friend/i.test(e.getAttribute('aria-label')||''))||(sh&&[...sh.querySelectorAll('input')].find(e=>e.getAttribute('placeholder')!=='@username'));
  if(!f)return false;const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;set.call(f,text);f.dispatchEvent(new Event('input',{bubbles:true}));return true;},text);
const WAITS='Getting your friends and requests\u2026',OFF='Your friends and requests cannot be reached right now. They show here when the connection is back.';
const NONE_YET=/^No friends yet\./;
async function blockA(){
  const launch=async(geo,name,cfg)=>{const b=await L.launch({geo,name,store:STORE()});await standIn(b.ctx,STUB,Object.assign({uid:ME,name:'Kunal Test',names:{kunalm:ME,peter_p:PETER},handle:'kunalm'},cfg||{}));await b.open();await b.settle(2500);return b;};
  { const b=await launch('kunal761','g597a');const G='kunal761 ';
    const o=await openFriends(b);let s=await until(b,x=>hasRe(x,/^@/));let st=await ST(b);
    L.say(o&&has(s,'Your username')&&has(s,'@kunalm')&&st.calls.filter(c=>/^handleMine/.test(c)).length===1&&!st.calls.some(c=>/^handleClaim/.test(c)),
      G+'TC-ON9p DENOMINATOR Friends opens signed in on a good line with Your username @kunalm; the bridge was asked once and no claim was made ('+st.calls.join(', ')+')',{o,say:words(s).slice(0,300),st});
    // q: the bridge refuses the question
    await SET(b,{dead:true});let re=await again(b);await b.settle(2500);s=await SHEET(b);st=await ST(b);
    L.say(re&&st.calls.some(c=>/^handleMine \(refused\)$/.test(c)),G+'TC-ON9q DENOMINATOR Friends was closed and opened again and the question was asked and refused ('+st.calls.join(', ')+')',{re,st});
    L.say(has(s,'@kunalm')&&!st.calls.some(c=>/^handleClaim/.test(c))&&st.names.kunalm===ME&&st.handle==='kunalm',G+'TC-ON9q on a refused question the sheet still shows @kunalm and the app claimed nothing (usernames '+J(st.names)+')',{say:words(s).slice(0,200),st});
    // r: the empty answer reaches the app
    await SET(b,{dead:false,none:true});re=await again(b);s=await until(b,x=>hasRe(x,/^@/)&&!hasRe(x,/^Getting your username/),9000);await b.settle(400);s=await SHEET(b);st=await ST(b);const claims=st.calls.filter(c=>/^handleClaim/.test(c));
    L.say(re&&st.calls.some(c=>/^handleMine \(answered none\)$/.test(c))&&claims.length>=1,G+'TC-ON9r DENOMINATOR Friends was opened again, the question was answered "none" and the app made a claim ('+st.calls.join(', ')+')',{re,st});
    L.say(claims.length>=1&&claims.every(c=>/marked as the app's own\)$/.test(c)),G+'TC-ON9r the claim the app makes by itself is marked as its own: '+(claims.join(', ')||'no claim'),claims);
    L.say(has(s,'@kunalm')&&st.names.kunalm===ME&&!st.names.kunal&&st.handle==='kunalm',G+'TC-ON9r ... so the sheet shows @kunalm again and the directory is as it was: usernames '+J(st.names)+', the account names '+st.handle+'; the sheet: '+(s.texts.filter(x=>/^@/.test(x.t)).map(x=>x.t).join(' ')||'no username'),{say:words(s).slice(0,200),st});
    // s: his own Change
    await SET(b,{none:false});const c1=await press(b,/^Change$/);await b.settle(400);const ty=await typeIn(b,'kunal_new');await b.settle(200);const c2=await press(b,/^Save$/);s=await until(b,x=>has(x,'@kunal_new'),6000);st=await ST(b);const cl=st.calls.filter(c=>/^handleClaim/.test(c));
    L.say(c1&&ty&&c2&&cl.length===1&&cl[0]==='handleClaim(kunal_new)',G+'TC-ON9s DENOMINATOR Change, a new username typed and Save: one claim, and it is NOT marked as the app\'s own ('+(cl.join(', ')||'no claim')+')',{c1,ty,c2,cl});
    L.say(has(s,'@kunal_new')&&has(s,'Your username is now @kunal_new.')&&st.names.kunal_new===ME&&!st.names.kunalm&&st.handle==='kunal_new',G+'TC-ON9s only his own Change renames him: the sheet shows @kunal_new and says so, and the old one is free (usernames '+J(st.names)+')',{say:words(s).slice(0,260),st});
    L.say(!b.errs.length,G+'TC-ON9x zero app errors',b.errs.slice(0,3));await b.close(); }
  // t, u, v: the lists, at both sizes
  for(const geo of ['kunal761','se']){const G=geo+' ';const b=await launch(geo,'g597t-'+geo,{first:{incoming:[],friends:[],mem:'wait'}});const o=await openFriends(b);let s=await until(b,x=>hasRe(x,/^@/));
    const lay=s.layout;const fitOf=(s,t)=>{const x=s.texts.find(y=>y.t===t);return x?{l:x.l,r:x.r,fs:x.fs,ok:x.l>=-0.5&&x.r<=s.W+0.5&&!x.cut&&!x.ell&&x.fs>=14-0.01&&s.sw<=s.cw+0.5}:null;};
    L.say(o&&has(s,WAITS)&&!hasRe(s,NONE_YET),G+'TC-ON9t before any list has answered the sheet says it is getting them, not "No friends yet": '+(s.texts.filter(x=>/friends/i.test(x.t)).map(x=>x.t).join(' | ')||words(s).slice(0,200)),words(s).slice(0,300));
    const f1=fitOf(s,WAITS);const t1=await TELL(b,{incoming:[],friends:[],mem:'off'});await b.settle(400);s=await SHEET(b);
    L.say(t1&&has(s,OFF)&&!hasRe(s,NONE_YET)&&!has(s,WAITS),G+'TC-ON9t with the lists answered from memory only the sheet says they cannot be reached, not "No friends yet": '+(s.texts.filter(x=>/friends/i.test(x.t)).map(x=>x.t).join(' | ')||words(s).slice(0,200)),words(s).slice(0,300));
    const f2=fitOf(s,OFF);
    if(lay)L.say(!!f1&&f1.ok&&!!f2&&f2.ok,G+'TC-ON9v the two new lines fit: inside the '+s.W+' wide sheet, whole, not under 14 px ('+J(f1)+' and '+J(f2)+')',{f1,f2});
    else L.note(G+'TC-ON9v NOT RUN: this harness has no layout, so the fit of the two new lines was not measured here (a browser run measures it)');
    const t2=await TELL(b,{incoming:[{id:'R1',from:ANNA,fromName:'Anna',at:6}],friends:[{id:'F1',uid:PETER,name:'Peter',at:5}]});s=await until(b,x=>has(x,'Peter'),4000);await b.settle(600);s=await SHEET(b);
    L.say(t2&&has(s,'Peter')&&has(s,'Anna')&&s.btns.indexOf('Accept')>=0&&s.btns.indexOf('Challenge')>=0&&!has(s,OFF)&&!has(s,WAITS)&&!hasRe(s,NONE_YET),G+'TC-ON9u the server\'s lists take the words away: Peter\'s row with Challenge and Anna\'s request with Accept show'+(has(s,'@peter_p')?', his username under his name':''),words(s).slice(0,400));
    const t3=await TELL(b,{incoming:[],friends:[]});await b.settle(400);s=await SHEET(b);
    L.say(t3&&hasRe(s,NONE_YET)&&!has(s,OFF)&&!has(s,WAITS)&&!has(s,'Peter'),G+'TC-ON9u and a true empty answer says: '+(s.texts.filter(x=>NONE_YET.test(x.t)).map(x=>x.t).join(' ')||'(no such line)'),words(s).slice(0,300));
    L.say(!b.errs.length,G+'TC-ON9x zero app errors',b.errs.slice(0,3));await b.close(); }
}
L.run(async()=>{
  if(ONLY.length)L.note('*** NARROWED by CT_G597_ONLY='+ONLY.join(',')+' - NOT the whole gate ***');
  if(on('n'))await blockN();
  if(on('a'))await blockA();
},'597-his-username-never-changes-by-itself');
