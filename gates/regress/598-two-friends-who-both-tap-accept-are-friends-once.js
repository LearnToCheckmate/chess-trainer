'use strict';
// GEOMETRY [ON10, batch 18 B1]: block n has no screen. Block a reads one line of the Friends sheet at his phone (kunal761, 375x761 with insets,
// R19); what the bridge writes and what the app says do not depend on the screen.
// THE ENGINE BRANCH: no line here asks an engine for anything; no launch names ct_pool.
// gates/regress/598-two-friends-who-both-tap-accept-are-friends-once.js - TWO FRIENDS WHO BOTH TAP ACCEPT ARE FRIENDS ONCE, AND A REQUEST IS
// NEVER SENT TWICE. US-R414 / TC-ON10a..u (block n: a to m and q to t; block a: n to p and u).
//
// WHY [batch 18 ON10; jobs/two-friends-who-both-tap-accept-are-friends-once-2026-12-23; the final read's finding ACCOUNT3-3, tried by the reader
// with the bridge's own code on a store in memory, and B1's reading while building ON9]. Two players who typed each other's username and tapped
// Add each got the other's request, and when both tapped Accept each was the other's friend TWICE: _friendAccept added a document without
// looking for one, and after the first Accept the other still saw "Accept / Decline" though they were friends already. One Remove then left the
// other row. And a request's two checks (already pending, already friends) were queries, which the SDK answers from its empty memory on a line
// that has dropped (ON9): the request then waited for the line and was sent a second time, or to a friend.
// THE RULES NOW (index.html):
//  1 A PAIR HAS ONE FRIENDSHIP DOCUMENT, named by the two account IDs in order (_frId). An Accept first asks the server for his friendships and
//    writes none where the pair has one; and where two Accepts cross, the second write is an update, which firestore.rules refuses to
//    everybody - the bridge then finds the friendship there and goes on. No rule had to change.
//  2 An Accept clears EVERY pending request between the two, in both directions, so the other no longer sees Accept beside a friend.
//  3 An Add for a player whose request is waiting ACCEPTS it in place of sending a second one across it, and says so ({accepted, name}; the
//    sheet: "<name> had already asked you. You are now friends.").
//  4 A request is one document a pair and a direction (from_to): a second tap, or his other phone, writes nothing more ('pending').
//  5 The three checks of a request, and an Accept's look at his friendships, REFUSE an answer the SDK marks as from its memory (ON9's _fromMem).
//  6 A list that already holds a friend twice shows him once (the document with the smaller name), Remove takes every document of the pair, and
//    the next Accept, Add or Remove leaves each pair one document - the same one on both phones, so two phones tidying at once keep one.
//  7 A request that the old Accept left between two friends is not shown, and Remove takes it with the friendship: it would come up on the other's
//    phone as soon as the friendship is gone. Decline takes every request of that sender, for the sheet shows one row for them.
//  8 Names that can be worked out can be taken: a third player who writes his own request under the pair's name does not stand between the two -
//    the bridge then writes a document with a new name, as it always did.
//
// HOW, AND ITS LIMITS. Block n is index.html's own two scripts in Node on gates/drive/bridge.js (ON9's driver), two or three phones on one store.
// The store asks RULES below before every write and every read of one document: the friendReqs and friends blocks of firestore.rules, written
// out as a function from the file's lines 163 to 183 as they stood on 24 Dec 2026 (create a request only from yourself, pending, the five keys;
// never update one; create a friendship only for a pending request addressed to you, users exactly [its sender, you], the sender's name as the
// request carried it; never update one; delete either only as one of the two). TC-ON10q checks that those lines still say so. Two writes of
// one new document in the same moment are a create and then an update, as the service orders them.
// NOT PROVEN HERE: that Firestore evaluates firestore.rules the way RULES models them (the emulator's job, rules-test/, not on this machine);
// two real phones in the same second. Block a is the app with a stand-in account in the bridge's place, for the one sentence the app adds.
//
// THE LINES
//  n  TC-ON10a DENOMINATOR one request and one Accept: each has the other once, one friendship document, no request left, and a second Add says
//              'already' (the control: this was right before);
//     TC-ON10b THE READER'S CASE: two requests that crossed stand in the store and each phone shows the other's. One taps Accept, then the other
//              taps Accept on the request his screen still showed - in either order: each has the other ONCE, the pair has one document, no
//              request is left in either direction;
//     TC-ON10c both tap Accept in the same moment: the same, and neither is shown an error; and Kunal's own two phones tap Accept in the same
//              moment on Peter's one request: the same;
//     TC-ON10d an Add for a player whose request is waiting accepts it: friends once, no request left, no second request was ever written, and
//              the call says so ({accepted:true, name});
//     TC-ON10e both tap Add in the same moment (two requests cross, which no phone can prevent): after ONE Accept, by either, each has the other
//              once and neither still shows a request;
//     TC-ON10f a second tap on Add while the first is on its way: one request document, one call through and the other 'pending';
//     TC-ON10g on a line that answers from memory an Add is refused ('offline') and nothing lands when the line is back - with a request to him
//              already pending, and with the two already friends;
//     TC-ON10h a list that holds a friend twice (two documents, as the old code made them) shows him once on both phones;
//     TC-ON10i ... Remove takes him off both lists and leaves no document of the pair;
//     TC-ON10j ... and the next Accept of somebody else leaves the doubled pair ONE document, the one with the smaller name;
//     TC-ON10k two pending requests from one sender show as one, and its Accept leaves none and one friendship;
//     TC-ON10l (must still) Decline removes the request and makes no friendship; an Add of himself says 'self', of nobody 'empty', of a player
//              he already asked 'pending';
//     TC-ON10m DENOMINATOR the rules were asked and refused something in this run (the second of two crossing creates), so the stand-in's rules
//              are not a function nobody calls;
//     TC-ON10q the friendReqs and friends blocks of firestore.rules still say what RULES models (update false twice, the request named by the
//              friendship, users == [reqDoc().from, me()]);
//     TC-ON10r the pair's names are held by a third player's documents: the request reaches Peter all the same, its Accept makes them friends once,
//              and the third player's documents are untouched;
//     TC-ON10s a request the old Accept left between two friends is not shown to Peter (DENOMINATOR it stands in the store), and when Kunal removes
//              him neither phone shows a friend or a request, and no document is left between them;
//     TC-ON10t Decline on a sender whose request stands there twice leaves none and makes no friendship.
//  a  TC-ON10n DENOMINATOR the Friends sheet, signed in: a username typed and Add sends one request and says "Request sent to @peter_p. They
//              need to accept it." when the bridge answers nothing;
//     TC-ON10o when the bridge answers that it accepted his waiting request the sheet says "Peter had already asked you. You are now friends."
//              and not "Request sent";
//     TC-ON10u two taps on Add, half a second apart, while the first is on its way: one request goes, and the sheet says "Request sent", not "You
//              already have a pending request to them." (DENOMINATOR: the first was still on its way at the second tap);
//     TC-ON10p zero app errors.
// ENV: CT_G598_ONLY=n,a runs one block (a narrowed run says so and is never the whole gate). CT_INDEX=<file> is the index.html block n runs,
// CT_RULES=<file> the rules file TC-ON10q reads; block a's control is the bundle (CT_APP).
// THE CONTROLS, 24 Dec 2026. Block n in Node, on this file as it stands at 520be6cd. Between them every line of the block but the DENOMINATORs, TC-ON10l
// (must still), TC-ON10q (the rules' text) and TC-ON10r has gone red; TC-ON10r (the pair's names held by somebody else) has nothing to be red on in the
// tree before, whose documents had no such names: its control is the fallback taken away, below.
// CONTROL-RECORD: 520be6cd 2026-12-24 total=24 red=18 scope=env:CT_G598_ONLY=n,CT_INDEX=index.html@57d37e2f how=THE INDEX.HTML BEFORE (b18-int's at 57d37e2f, md5 a458d2a33120, given as CT_INDEX), block n in Node: the two TC-ON10b lines of the reader's case (each has the other twice, two documents, and after the first Accept the other is still asked), both TC-ON10c, d (a second request written across the first), both e, f (two documents), both g (the Add took memory's empty answer and landed when the line was back; "already" said from memory), h, i, j, k, both s, t and m (the rules were never asked to refuse anything)
// CONTROL-RECORD: 520be6cd 2026-12-24 total=24 red=8 scope=env:CT_G598_ONLY=n,CT_INDEX=break:598-an-accept-does-not-look how=the pairs break an-accept-does-not-look applied to index.html (the Accept as it was): both b, both c, both e, j and k red
// CONTROL-RECORD: 520be6cd 2026-12-24 total=24 red=2 scope=env:CT_G598_ONLY=n,CT_INDEX=break:598-a-request-takes-memorys-answer how=the pairs break a-request-takes-memorys-answer applied: both TC-ON10g red (the Add waits for the line and lands)
// CONTROL-RECORD: 520be6cd 2026-12-24 total=24 red=1 scope=env:CT_G598_ONLY=n,CT_INDEX=break:598-a-request-crosses-the-one-that-waits how=the pairs break a-request-crosses-the-one-that-waits applied: TC-ON10d red
// CONTROL-RECORD: 520be6cd 2026-12-24 total=24 red=3 scope=env:CT_G598_ONLY=n,CT_INDEX=break:598-the-list-shows-every-document how=the pairs break the-list-shows-every-document applied: TC-ON10h, k and the first s red
// CONTROL-RECORD: 520be6cd 2026-12-24 total=24 red=2 scope=env:CT_G598_ONLY=n,CT_INDEX=break:598-remove-takes-the-row-alone how=the pairs break remove-takes-the-row-alone applied: TC-ON10i and the second s red
// CONTROL-RECORD: 520be6cd 2026-12-24 total=24 red=1 scope=env:CT_G598_ONLY=n,CT_INDEX=b920499a5c43 how=THE FALLBACK TAKEN AWAY (a write that is refused where nothing of the pair is found is not tried again under a new name; index.html edited by hand): TC-ON10r red (Kunal reads "already pending" and Peter is never asked)
// Block a (the app's sentence and the double tap) ran once, 24 Dec 2026, in the no-browser tool on the job's own bundle (a82ff1aa9d96), 5 of 5: its logic, not evidence for a screen. No control of it is claimed until a
// record stands here.
// THE STAND-IN CLOUD KEEPS WHAT THE APP SAVES [batch 18 B31, 24 Dec 2026; gates/drive/stand-in-account.js]: its load never held what the app had saved, which the app takes for a deleted account since AC15 and signs him out a few seconds in.
const L=require('../lib');const {standIn}=require('../drive/stand-in-account');
const B=require('../drive/bridge');
const fs=require('fs'),path=require('path');
const ONLY=(process.env.CT_G598_ONLY||'').split(',').filter(Boolean);const on=(k)=>!ONLY.length||ONLY.indexOf(k)>=0;
const IDX=process.env.CT_INDEX?path.resolve(process.env.CT_INDEX):path.join(__dirname,'..','..','index.html');
const RULES_FILE=process.env.CT_RULES?path.resolve(process.env.CT_RULES):path.join(__dirname,'..','..','firestore.rules');
const KUNAL='uidKunal0000000000000000000A',PETER='uidPeter0000000000000000000B',ANNA='uidAnna00000000000000000000C',BORIS='uidBoris0000000000000000000D';
const J=(x)=>JSON.stringify(x);
// firestore.rules, lines 163 to 183 (friendReqs and friends), as a function: op, the path, the document as it is, as it would be, who asks, the store
const only=(o,keys)=>Object.keys(o||{}).every(k=>keys.indexOf(k)>=0);
const RULES=(op,p,cur,next,who,docs)=>{const c=p.split('/')[0];
  if(c==='friendReqs'){if(op==='get'||op==='delete')return !!cur&&(cur.from===who||cur.to===who);
    if(op==='create')return next.from===who&&typeof next.to==='string'&&next.to!==who&&next.status==='pending'&&only(next,['from','fromName','to','status','at'])&&String(next.fromName===undefined?'':next.fromName).length<=80;
    return false;}
  if(c==='friends'){if(op==='get'||op==='delete')return !!cur&&Array.isArray(cur.users)&&cur.users.indexOf(who)>=0;
    if(op==='create'){const r=(typeof next.req==='string'&&next.req.length>0)?docs.get('friendReqs/'+next.req):null;
      return !!r&&r.to===who&&r.status==='pending'&&J(next.users)===J([r.from,who])&&((next.names||{})[r.from]===undefined?'':next.names[r.from])===(r.fromName===undefined?'Player':r.fromName)&&String((next.names||{})[who]===undefined?'':next.names[who]).length<=80&&only(next,['users','names','at','req']);}
    return false;}
  return true;};
const req=(id,from,fromName,to,at)=>({['friendReqs/'+id]:{from,fromName,to,status:'pending',at:at||1}});
const fship=(id,a,an,b,bn,at)=>({['friends/'+id]:{users:[a,b],names:{[a]:an,[b]:bn},at:at||1,req:'old'}});
const ask=async(f)=>{try{return {ok:await f()};}catch(e){return {no:String((e&&e.message)||e),code:(e&&e.code)||null};}};
const said=(r)=>r.no!==undefined?'refused ('+r.no+')':'answered '+J(r.ok===undefined?null:r.ok);
// a table: the store with the rules, a phone each, and what each phone's Friends list was last told
const table=async(seed,who)=>{const S=B.store(seed,{rules:RULES});const T={S,see:{}};for(const [k,u] of Object.entries(who)){T[k]=await B.phone(S,u,{index:IDX});T.see[k]=null;T[k].C.friendsWatch(d=>{T.see[k]=d;});}await B.settle(12);return T;};
const KP={K:{uid:KUNAL,name:'Kunal'},P:{uid:PETER,name:'Peter'}};
const names=(d)=>d?(d.friends||[]).map(x=>x.name).join(', ')||'nobody':'(nothing told)';
const asks=(d)=>d?(d.incoming||[]).map(x=>x.fromName).join(', ')||'no request':'(nothing told)';
const pair=(S,a,b)=>[...S.docs.keys()].filter(p=>p.indexOf('friends/')===0&&(S.docs.get(p).users||[]).indexOf(a)>=0&&(S.docs.get(p).users||[]).indexOf(b)>=0).sort();
const reqs=(S,a,b)=>[...S.docs.keys()].filter(p=>p.indexOf('friendReqs/')===0&&((S.docs.get(p).from===a&&S.docs.get(p).to===b)||(S.docs.get(p).from===b&&S.docs.get(p).to===a))).sort();
const once=(T)=>(T.see.K&&T.see.K.friends||[]).length===1&&T.see.K.friends[0].uid===PETER&&(T.see.P&&T.see.P.friends||[]).length===1&&T.see.P.friends[0].uid===KUNAL;
const state=(T)=>'Kunal\'s friends: '+names(T.see.K)+' ('+asks(T.see.K)+'); Peter\'s: '+names(T.see.P)+' ('+asks(T.see.P)+'); friendship documents of the pair: '+pair(T.S,KUNAL,PETER).length+'; requests between them: '+reqs(T.S,KUNAL,PETER).length;
async function blockN(){
  L.note('block n: index.html '+B.md5(IDX)+' ('+path.relative(L.ROOT,IDX)+'), its two scripts run in Node by gates/drive/bridge.js, the store asking the friendReqs and friends rules');
  let refusedByRules=0;
  // a: the control
  { const T=await table({},KP);const r1=await ask(()=>T.K.C.friendRequest(PETER));await B.settle(12);const saw=asks(T.see.P);const r2=await ask(()=>T.P.C.friendAccept(T.see.P.incoming[0]));await B.settle(12);const again=await ask(()=>T.K.C.friendRequest(PETER));
    L.say(r1.no===undefined&&saw==='Kunal'&&r2.no===undefined&&once(T)&&pair(T.S,KUNAL,PETER).length===1&&reqs(T.S,KUNAL,PETER).length===0&&again.no==='already',
      'TC-ON10a DENOMINATOR one request and one Accept: Peter saw the request of '+saw+'; '+state(T)+'; a second Add: '+said(again),{r1,r2,again}); }
  // b: two requests that crossed, Accept by one and then by the other, in either order
  for(const first of ['K','P']){const T=await table(Object.assign(req('R1',KUNAL,'Kunal',PETER,5),req('R2',PETER,'Peter',KUNAL,6)),KP);const second=first==='K'?'P':'K';
    const shown={K:T.see.K&&T.see.K.incoming[0],P:T.see.P&&T.see.P.incoming[0]};
    L.say(!!shown.K&&shown.K.from===PETER&&!!shown.P&&shown.P.from===KUNAL,'TC-ON10b DENOMINATOR two requests that crossed: each phone shows the other\'s ('+asks(T.see.K)+' on Kunal\'s, '+asks(T.see.P)+' on Peter\'s)',shown);
    const a1=await ask(()=>T[first].C.friendAccept(shown[first]));await B.settle(12);const mid=state(T);const a2=await ask(()=>T[second].C.friendAccept(shown[second]));await B.settle(12);
    const N=first==='K'?'Kunal, then Peter':'Peter, then Kunal';
    L.say(a1.no===undefined&&a2.no===undefined&&once(T)&&pair(T.S,KUNAL,PETER).length===1&&reqs(T.S,KUNAL,PETER).length===0,'TC-ON10b THE READER\'S CASE, Accept by '+N+': each has the other once, one document, no request left. '+state(T)+' (after the first Accept: '+mid+')',{a1,a2,docs:pair(T.S,KUNAL,PETER)});
    refusedByRules+=T.S.denied.length; }
  // c: both tap Accept in the same moment; and his own two phones do
  { const T=await table(req('R2',PETER,'Peter',KUNAL,6),Object.assign({K2:{uid:KUNAL,name:'Kunal'}},KP));const s1=T.see.K.incoming[0],s2=T.see.K2.incoming[0];
    const [a,b]=await Promise.all([ask(()=>T.K.C.friendAccept(s1)),ask(()=>T.K2.C.friendAccept(s2))]);await B.settle(16);
    L.say(a.no===undefined&&b.no===undefined&&once(T)&&names(T.see.K2)==='Peter'&&pair(T.S,KUNAL,PETER).length===1&&reqs(T.S,KUNAL,PETER).length===0,'TC-ON10c Kunal\'s own two phones tap Accept in the same moment: neither is shown an error ('+said(a)+', '+said(b)+'). '+state(T)+'; his second phone: '+names(T.see.K2),{a,b,denied:T.S.denied}); }
  { const T=await table(Object.assign(req('R1',KUNAL,'Kunal',PETER,5),req('R2',PETER,'Peter',KUNAL,6)),KP);const sk=T.see.K.incoming[0],sp=T.see.P.incoming[0];
    const [a,b]=await Promise.all([ask(()=>T.K.C.friendAccept(sk)),ask(()=>T.P.C.friendAccept(sp))]);await B.settle(16);
    L.say(a.no===undefined&&b.no===undefined&&once(T)&&pair(T.S,KUNAL,PETER).length===1&&reqs(T.S,KUNAL,PETER).length===0,'TC-ON10c both tap Accept in the same moment: neither is shown an error (Kunal\'s '+said(a)+', Peter\'s '+said(b)+') and each has the other once. '+state(T)+'; the rules refused '+T.S.denied.map(x=>x.op+' '+x.path.split('/')[0]).join(', '),{a,b,denied:T.S.denied});
    refusedByRules+=T.S.denied.filter(x=>x.op==='update'&&/^friends\//.test(x.path)).length; }
  // d: an Add for a player whose request is waiting
  { const T=await table({},KP);await T.K.C.friendRequest(PETER);await B.settle(12);const n0=T.S.log.length;const r=await ask(()=>T.P.C.friendRequest(KUNAL));await B.settle(12);
    const made=T.S.log.slice(n0).filter(x=>x.op==='create'&&/^friendReqs\//.test(x.path));
    L.say(!!r.ok&&r.ok.accepted===true&&r.ok.name==='Kunal'&&once(T)&&pair(T.S,KUNAL,PETER).length===1&&reqs(T.S,KUNAL,PETER).length===0&&made.length===0,'TC-ON10d an Add for a player whose request is waiting accepts it: the call '+said(r)+', no second request was written ('+made.length+'). '+state(T),{r,made}); }
  // e: both tap Add in the same moment, then one Accept
  for(const who of ['K','P']){const T=await table({},KP);const [x,y]=await Promise.all([ask(()=>T.K.C.friendRequest(PETER)),ask(()=>T.P.C.friendRequest(KUNAL))]);await B.settle(12);const crossed=reqs(T.S,KUNAL,PETER).length;
    const shown=T.see[who]&&T.see[who].incoming[0];const a=shown?await ask(()=>T[who].C.friendAccept(shown)):{no:'no request to accept'};await B.settle(12);
    L.say(a.no===undefined&&once(T)&&pair(T.S,KUNAL,PETER).length===1&&reqs(T.S,KUNAL,PETER).length===0&&!(T.see.K.incoming||[]).length&&!(T.see.P.incoming||[]).length,
      'TC-ON10e both tap Add in the same moment ('+crossed+' request(s) then stood between them; '+said(x)+', '+said(y)+'), and '+(who==='K'?'Kunal':'Peter')+' taps Accept once: each has the other once and neither still shows a request. '+state(T),{x,y,a}); }
  // f: a second tap on Add while the first is on its way
  { const T=await table({},KP);const [x,y]=await Promise.all([ask(()=>T.K.C.friendRequest(PETER)),ask(()=>T.K.C.friendRequest(PETER))]);await B.settle(12);const n=reqs(T.S,KUNAL,PETER).length,through=[x,y].filter(r=>r.no===undefined).length,pend=[x,y].filter(r=>r.no==='pending').length;
    L.say(n===1&&through===1&&pend===1&&asks(T.see.P)==='Kunal','TC-ON10f a second tap on Add while the first is on its way: '+n+' request document(s); the two calls: '+said(x)+', '+said(y)+'; Peter is shown '+asks(T.see.P),{x,y});
    refusedByRules+=T.S.denied.filter(x=>x.op==='update'&&/^friendReqs\//.test(x.path)).length; }
  // g: the checks on an answer from memory
  for(const [nick,seed] of [['a request to him already pending',req('R1',KUNAL,'Kunal',PETER,5)],['the two already friends',fship('F1',PETER,'Peter',KUNAL,'Kunal',5)]]){const T=await table(seed,KP);const before=J(T.S.dump());
    T.K.line('mem');let r=null;const pr=ask(()=>T.K.C.friendRequest(PETER)).then(v=>{r=v;});await B.settle(16);const early=r;T.K.line('up');await B.settle(16);await Promise.race([pr,B.sleep(400)]);const after=J(T.S.dump());
    L.say(!!early&&early.no==='offline'&&after===before,'TC-ON10g on a line that answers from memory, with '+nick+': the Add is '+(early?said(early):'still waiting (it took memory\'s empty answer and wrote)')+', and when the line is back the store is '+(after===before?'as it was':'CHANGED: '+reqs(T.S,KUNAL,PETER).length+' request(s) between them, '+pair(T.S,KUNAL,PETER).length+' friendship(s)'),{early,late:r}); }
  // h, i: a friend held twice
  { const T=await table(Object.assign(fship('auto3',PETER,'Peter',KUNAL,'Kunal',5),fship('auto4',KUNAL,'Kunal',PETER,'Peter',6)),KP);
    L.say(pair(T.S,KUNAL,PETER).length===2&&once(T)&&T.see.K.friends[0].id==='auto3'&&T.see.P.friends[0].id==='auto3','TC-ON10h a list that holds a friend twice (two documents) shows him once on both phones, the document with the smaller name: Kunal\'s friends: '+names(T.see.K)+'; Peter\'s: '+names(T.see.P),{K:T.see.K.friends,P:T.see.P.friends});
    const row=T.see.K.friends[0];const r=row?await ask(()=>T.K.C.friendRemove(row.id)):{no:'no row'};await B.settle(12);
    L.say(r.no===undefined&&!(T.see.K.friends||[]).length&&!(T.see.P.friends||[]).length&&pair(T.S,KUNAL,PETER).length===0,'TC-ON10i Remove takes him off both lists and leaves no document of the pair. '+state(T),r); }
  // j: the next write puts a doubled pair right
  { const T=await table(Object.assign(fship('auto3',PETER,'Peter',KUNAL,'Kunal',5),fship('auto4',KUNAL,'Kunal',PETER,'Peter',6),req('R9',ANNA,'Anna',KUNAL,7)),Object.assign({A:{uid:ANNA,name:'Anna'}},KP));
    const shown=T.see.K.incoming[0];const r=shown?await ask(()=>T.K.C.friendAccept(shown)):{no:'no request'};await B.settle(14);const left=pair(T.S,KUNAL,PETER),kf=(T.see.K.friends||[]).map(x=>x.name).sort().join(', ');
    L.say(r.no===undefined&&left.length===1&&left[0]==='friends/auto3'&&kf==='Anna, Peter'&&pair(T.S,KUNAL,ANNA).length===1&&names(T.see.A)==='Kunal'&&names(T.see.P)==='Kunal','TC-ON10j the next Accept, of Anna, leaves the doubled pair one document ('+left.join(', ')+'): Kunal\'s friends '+kf+'; Peter\'s '+names(T.see.P)+'; Anna\'s '+names(T.see.A),{r,left}); }
  // k: two pending requests from one sender
  { const T=await table(Object.assign(req('auto1',PETER,'Peter',KUNAL,5),req('auto2',PETER,'Peter',KUNAL,6)),KP);const one=(T.see.K.incoming||[]).length;const shown=T.see.K.incoming[0];
    const r=shown?await ask(()=>T.K.C.friendAccept(shown)):{no:'no request'};await B.settle(12);
    L.say(one===1&&r.no===undefined&&once(T)&&reqs(T.S,KUNAL,PETER).length===0&&!(T.see.K.incoming||[]).length,'TC-ON10k two pending requests from Peter show as '+one+' on Kunal\'s phone, and its Accept leaves none and one friendship. '+state(T),r); }
  // l: must still
  { const T=await table(req('R1',PETER,'Peter',KUNAL,5),KP);const d=await ask(()=>T.K.C.friendDecline(T.see.K.incoming[0].id));await B.settle(12);const self=await ask(()=>T.K.C.friendRequest(KUNAL)),none=await ask(()=>T.K.C.friendRequest('  '));
    const p1=await ask(()=>T.K.C.friendRequest(PETER));await B.settle(12);const p2=await ask(()=>T.K.C.friendRequest(PETER));
    L.say(d.no===undefined&&pair(T.S,KUNAL,PETER).length===0&&self.no==='self'&&none.no==='empty'&&p1.no===undefined&&p2.no==='pending'&&reqs(T.S,KUNAL,PETER).length===1,'TC-ON10l (must still) Decline removed the request and made no friendship; an Add of himself: '+said(self)+', of nobody: '+said(none)+', of Peter: '+said(p1)+', and again: '+said(p2),{d,self,none,p1,p2}); }
  // r: the pair's names are held by somebody else's documents
  { const rn='friendReqs/'+KUNAL+'_'+PETER,fn='friends/'+KUNAL+'_'+PETER;const T=await table({[rn]:{from:ANNA,fromName:'Anna',to:BORIS,status:'pending',at:1},[fn]:{users:[ANNA,BORIS],names:{[ANNA]:'Anna',[BORIS]:'Boris'},at:1,req:'old'}},KP);const held=J([T.S.docs.get(rn),T.S.docs.get(fn)]);
    const r=await ask(()=>T.K.C.friendRequest(PETER));await B.settle(16);const saw=asks(T.see.P),shown=T.see.P&&T.see.P.incoming[0];const a=shown?await ask(()=>T.P.C.friendAccept(shown)):{no:'no request to accept'};await B.settle(16);
    L.say(r.no===undefined&&saw==='Kunal'&&a.no===undefined&&once(T)&&pair(T.S,KUNAL,PETER).length===1&&reqs(T.S,KUNAL,PETER).length===0&&J([T.S.docs.get(rn),T.S.docs.get(fn)])===held,'TC-ON10r with the pair\'s names held by Anna\'s documents the Add '+said(r)+', Peter sees the request of '+saw+' and his Accept '+said(a)+'. '+state(T)+'; Anna\'s two documents '+(J([T.S.docs.get(rn),T.S.docs.get(fn)])===held?'are as they were':'CHANGED'),{r,a}); }
  // s: a request the old Accept left between two friends
  { const T=await table(Object.assign(fship('auto1',PETER,'Peter',KUNAL,'Kunal',5),req('R1',KUNAL,'Kunal',PETER,4)),KP);const there=reqs(T.S,KUNAL,PETER).length,saw=asks(T.see.P);
    L.say(there===1&&once(T)&&saw==='no request','TC-ON10s a request the old Accept left between two friends ('+there+' in the store, DENOMINATOR) is not shown to Peter: '+saw+'; his friends: '+names(T.see.P),T.see.P);
    const row=T.see.K.friends[0];const r=row?await ask(()=>T.K.C.friendRemove(row.id)):{no:'no row'};await B.settle(16);
    L.say(r.no===undefined&&names(T.see.K)==='nobody'&&names(T.see.P)==='nobody'&&asks(T.see.P)==='no request'&&asks(T.see.K)==='no request'&&pair(T.S,KUNAL,PETER).length===0&&reqs(T.S,KUNAL,PETER).length===0,'TC-ON10s ... and when Kunal removes him nothing is left between the two and no request comes up. '+state(T),r); }
  // t: Decline on a sender whose request stands there twice
  { const T=await table(Object.assign(req('auto1',PETER,'Peter',KUNAL,5),req('auto2',PETER,'Peter',KUNAL,6)),KP);const shown=T.see.K.incoming[0];const r=shown?await ask(()=>T.K.C.friendDecline(shown.id)):{no:'no request'};await B.settle(14);
    L.say(!!shown&&r.no===undefined&&asks(T.see.K)==='no request'&&reqs(T.S,KUNAL,PETER).length===0&&pair(T.S,KUNAL,PETER).length===0,'TC-ON10t Decline on Peter, whose request stands there twice, leaves '+reqs(T.S,KUNAL,PETER).length+' and makes no friendship. '+state(T),r); }
  L.say(refusedByRules>=1,'TC-ON10m DENOMINATOR the rules were asked and refused a write in this run ('+refusedByRules+' refusal(s) counted in b, c and f: the second of two writes that crossed)',refusedByRules);
  // q: the rules text RULES models
  { let t='';try{t=fs.readFileSync(RULES_FILE,'utf8');}catch(e){}const blk=(name)=>{const i=t.indexOf('match /'+name+'/{id}');if(i<0)return '';const j=t.indexOf('\n    }',i);return j<0?'':t.slice(i,j);};const R=blk('friendReqs'),F=blk('friends');
    const ok=/allow update: if false;/.test(R)&&/allow update: if false;/.test(F)&&/request\.resource\.data\.from == me\(\)/.test(R)&&/request\.resource\.data\.status == 'pending'/.test(R)&&/hasOnly\(\['from', 'fromName', 'to', 'status', 'at'\]\)/.test(R)&&/allow delete: if signedIn\(\) && \(resource\.data\.from == me\(\) \|\| resource\.data\.to == me\(\)\)/.test(R)
      &&/exists\(\/databases\/\$\(database\)\/documents\/friendReqs\/\$\(request\.resource\.data\.req\)\)/.test(F)&&/reqDoc\(\)\.to == me\(\) && reqDoc\(\)\.status == 'pending'/.test(F)&&/request\.resource\.data\.users == \[reqDoc\(\)\.from, me\(\)\]/.test(F)&&/hasOnly\(\['users', 'names', 'at', 'req'\]\)/.test(F)&&/allow read, delete: if signedIn\(\) && me\(\) in resource\.data\.users;/.test(F);
    L.say(ok,'TC-ON10q the friendReqs and friends blocks of firestore.rules ('+B.md5(RULES_FILE)+') still say what this gate\'s RULES models: a request and a friendship are never updated, a friendship names the pending request it answers and its users are [the sender, me]',{R:R.length,F:F.length}); }
}
// ── BLOCK a: the app's one sentence ──
const STUB=(cfg)=>{const me={uid:cfg.uid,name:cfg.name,email:'test.player@example.test',photo:''};const X=window.__on10={calls:[],answer:undefined,hold:0,out:0};   // hold: how long a request is on its way; a second one meanwhile is answered 'pending', as the bridge answers it (TC-ON10f)
  const base={ready:true,user:me,onAuth(cb){setTimeout(()=>{try{cb(me);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(false);}catch(e){}},50);return ()=>{};},load:async()=>null,save:async()=>{},
    handleMine:async()=>'kunalm',handleClaim:async(h)=>h,handleResolve:async(h)=>{X.calls.push('handleResolve('+h+')');return h==='peter_p'?{uid:cfg.peter,handle:h}:null;},handlesOf:async()=>({}),
    friendRequest:async(to)=>{const n=X.calls.filter(c=>/^friendRequest/.test(c)).length;X.calls.push('friendRequest('+to+')');if(X.hold){X.out++;await new Promise(r=>setTimeout(r,X.hold));X.out--;if(n)throw new Error('pending');}return X.answer;},friendsWatch(cb){setTimeout(()=>{try{cb({incoming:[],friends:[]});}catch(e){}},30);return ()=>{};},friendId(){return me.uid;},
    signIn(){return Promise.reject(new Error('closed'));},signOut:async()=>{},gameList:async()=>[],gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then'||k==='_late'||k==='_when'||k==='_signIn')return undefined;return async()=>null;}});
  Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const TEXTS=(b)=>b.page.evaluate(()=>{const norm=(s)=>(s||'').replace(/\s+/g,' ').trim();const title=[...document.querySelectorAll('div')].find(e=>e.children.length===0&&/^(\u{1F465} )?Friends$/u.test(norm(e.textContent)));if(!title)return null;
  let sh=title;while(sh&&getComputedStyle(sh).position!=='fixed')sh=sh.parentElement;if(!sh)return null;const o=[];for(const e of [sh,...sh.querySelectorAll('*')]){const tn=[...e.childNodes].filter(c=>c.nodeType===3&&c.textContent.trim());if(tn.length)o.push(norm(tn.map(c=>c.textContent).join('')));}return o;});
const press=(b,re)=>b.page.evaluate((src)=>{const re=new RegExp(src,'u');const norm=(s)=>(s||'').replace(/\s+/g,' ').trim();const e=[...document.querySelectorAll('button')].filter(x=>re.test(norm(x.innerText||x.textContent))).pop();if(!e)return false;e.click();return true;},re.source);
const typeAdd=(b,text)=>b.page.evaluate((text)=>{const f=[...document.querySelectorAll('input')].find(e=>e.getAttribute('placeholder')==='@username');if(!f)return false;const set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set;set.call(f,text);f.dispatchEvent(new Event('input',{bubbles:true}));return true;},text);
const waitFor=async(b,re,ms)=>{const t0=Date.now();for(;;){const t=await TEXTS(b);if((t&&t.some(x=>re.test(x)))||Date.now()-t0>(ms||6000))return t||[];await b.settle(250);}};
async function blockA(){
  const b=await L.launch({geo:'kunal761',name:'g598a',store:{ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_welcome:'skip',ct_demodone:'1',ct_lastlesson:'3',ct_owner:KUNAL,ct_ccuser:'kunal'}});
  await standIn(b.ctx,STUB,{uid:KUNAL,name:'Kunal Test',peter:PETER});await b.open();await b.settle(2500);const G='kunal761 ';
  let ok=true;try{await b.home();await b.tile('Play');await b.settle(700);}catch(e){ok=false;L.note('route to the New game sheet: '+String(e.message||e).slice(0,140));}const o=ok&&await press(b,/^\u{1F465} Friends$/);await waitFor(b,/^@kunalm$/);
  const add=async()=>{const t=await typeAdd(b,'@Peter_P');await b.settle(200);const a=await press(b,/^Add$/);return t&&a;};
  const a1=await add();let t=await waitFor(b,/^Request sent/);let calls=await b.page.evaluate(()=>window.__on10.calls.slice());
  L.say(!!o&&a1&&calls.filter(c=>c==='friendRequest('+PETER+')').length===1&&t.indexOf('Request sent to @peter_p. They need to accept it.')>=0,G+'TC-ON10n DENOMINATOR a username typed and Add: one request went to Peter\'s account and the sheet says: '+(t.find(x=>/Request sent|asked you|friends\./.test(x))||'(no such line)')+' ('+calls.join(', ')+')',{o,a1,calls});
  await b.page.evaluate(()=>{window.__on10.answer={accepted:true,name:'Peter'};window.__on10.calls.length=0;});const a2=await add();t=await waitFor(b,/already asked you|^Request sent to @peter_p\. They need/,6000);await b.settle(300);t=(await TEXTS(b))||[];calls=await b.page.evaluate(()=>window.__on10.calls.slice());
  L.say(a2&&calls.filter(c=>c==='friendRequest('+PETER+')').length===1&&t.indexOf('Peter had already asked you. You are now friends.')>=0&&!t.some(x=>/^Request sent/.test(x)),G+'TC-ON10o when the bridge answers that it accepted his waiting request the sheet says: '+(t.find(x=>/Request sent|asked you/.test(x))||'(no such line)'),{a2,calls});
  await b.page.evaluate(()=>{const X=window.__on10;X.answer=undefined;X.calls.length=0;X.hold=1500;});const a3=await add();await b.settle(500);const out=await b.page.evaluate(()=>window.__on10.out);const a4=await press(b,/^Add$/);
  await b.settle(2600);t=(await TEXTS(b))||[];calls=await b.page.evaluate(()=>{window.__on10.hold=0;return window.__on10.calls.slice();});const line=t.find(x=>/Request sent|pending|Sending/.test(x))||'(no such line)';
  L.say(a3&&a4&&out===1&&calls.filter(c=>c==='friendRequest('+PETER+')').length===1&&line==='Request sent to @peter_p. They need to accept it.',G+'TC-ON10u two taps on Add, the second while the first is on its way ('+out+' on its way then): '+calls.filter(c=>/^friendRequest/.test(c)).length+' request(s) went, and the sheet says: '+line,{a3,a4,out,calls});
  L.say(!b.errs.length,G+'TC-ON10p zero app errors',b.errs.slice(0,3));await b.close();
}
L.run(async()=>{
  if(ONLY.length)L.note('*** NARROWED by CT_G598_ONLY='+ONLY.join(',')+' - NOT the whole gate ***');
  if(on('n'))await blockN();
  if(on('a'))await blockA();
},'598-two-friends-who-both-tap-accept-are-friends-once');
