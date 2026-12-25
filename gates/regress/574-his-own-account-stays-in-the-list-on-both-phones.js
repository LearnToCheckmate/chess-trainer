'use strict';
// THE ENGINE BRANCH, STATED: no engine and no browser. This gate runs the app's own merge of the followed accounts (syncMerge, syncMetaMerge, and through them
// acctsCut and acctsKeepOwn) out of chess.jsx in Node, through gates/engine-extract.js, on two stand-in phones and a stand-in account.
// gates/regress/574-his-own-account-stays-in-the-list-on-both-phones.js - WHEN TWO PHONES' LISTS ADD UP TO MORE THAN EIGHT, HIS OWN ACCOUNT STAYS ON BOTH.
// US-R389 / TC-AC18a..h.
//
// WHY [batch 18 AC18; jobs/his-own-account-stays-in-the-list-on-both-phones-2026-12-23; the final read's finding ACCOUNT2-5, tried in node by the reader
// (claude/agents/handover-557/account2.md, its accts2.js)]. The app keeps eight followed accounts. When two phones' lists add up to more, the merge puts
// the rest out and marks them (AC12, rule 3). The cut knew two kinds of account, marked as someone else's or not: on a phone whose box holds a friend's name
// his own account stood with the friends he has not been asked about, and being followed first it was the one put out, also when he had said it is his.
// The mark then took it off his other phone too, with its stored games, though its name stands in the box there.
// THE RULE NOW (chess.jsx, acctsCut and acctsKeepOwn): first stay the names in his own two boxes and any account a phone of his brought back; then the
// accounts he has said are his (his answer is in ct_acctasked, the account is not marked as someone else's, its question is not open on this phone); then
// the ones not answered about; then the ones marked as someone else's. And a phone whose own box holds the name keeps it: when the marks say the count put
// it out on another phone, it is followed again here, and that mark ranks it with the box names on every phone, so the two lists agree after one more pull
// each. A removal he made himself stands, as before.
// WHAT IT READS: the shipped functions (E.SOURCE_MD5 is printed). Two phones, each {its box, its list, its change marks, his answers as it knows them, the
// questions open on it}, and an account that carries the list, the marks and his answers between them. A pull is the app's own: his answers first, then
// syncMetaMerge and syncMerge('ct_accts') with that phone's own who, the merged list and marks stored on the phone and sent back. Pulls alternate until two
// in a row change nothing. THE STAND-IN CARRIES HIS ANSWERS AS A UNION (a yes or a no given on one phone is known on the other after its pull); what
// arrives from the other phone gets the 1 the app writes for it (chess.jsx, the effect of cloudAcctsTick).
//  TC-AC18a the reader's case, nobody answered about, his name in the iPhone's box and a friend's in the iPad's, five accounts on each with his own on
//           both: whichever phone pulls first, at rest his own is on both lists, both hold the same eight, and exactly one account was put out;
//  TC-AC18b the same with his yes to his own recorded (ct_acctasked, a time) and the friends' questions open: his own is never put out, on either
//           phone, at any pull, whichever pulls first; the one put out is a friend not answered about;
//  TC-AC18c the same with a no to one friend: that friend is the one put out, as before the change;
//  TC-AC18d his name in NO box (a friend's name in both) and his yes recorded: his own stays on both by the third kind alone;
//  TC-AC18e two phones with DIFFERENT names in their boxes, both followed first, nine in all, nobody answered about: both names stay on both phones and
//           the lists are at rest inside eight pulls, the two that change nothing counted (no account goes out and comes back for ever). Each phone
//           learns of the other's box name only when that phone brings it back, so each puts the other's name out once on the way: measured, seven pulls;
//  TC-AC18f a removal he made himself stands: he takes his own off on the iPad (a mark at that time, not the count's), and after the iPhone's pull it
//           is off the iPhone too, though its box holds the name (the box's own fetch brings it back when he opens Review: not this rule's work);
//  TC-AC18g DENOMINATOR and sweep: 400 pairs of phones made by a fixed generator (lists of 3 to 8 from 14 names, a box name or none, answers, open
//           questions, marks as someone else's), each run in both orders: at least 100 of the 800 runs needed a cut (its own L.say); every run is at rest
//           inside eight pulls, with the same list on both phones, never more than eight, and none on a list that the marks call removed;
//  TC-AC18h in the same sweep, an account that stands in a phone's own box and on that phone's list at the start is on BOTH lists at rest;
//  TC-AC18i the line 'With the ones on your other phone there were more, so ... was taken off here' names only the ones still off the list
//           (acctOutNames): one his other phone brought back is not named any more.
//  TC-AC18j (batch 18 B44, the final read's AO-11) the account the count puts out is NAMED to him however long ago it was followed: before #550 (no time), brought
//           by his other phone (time 1), 130 days ago, 20 days ago, each with either phone first; the stand-in's pull throws old marks away as the app's does
//           (syncMetaPrune), and at rest both lists are the same eight. Before the change a mark lay one after the FOLLOW, so the first three were gone from
//           the list with nobody named, and their marks were thrown away in the same pull. And he can follow it again (syncMark), also where the phone that
//           put it out has a clock five minutes ahead of this one;
// NOT COVERED: the screens (the Accounts sheet, the line that names what left the list: RV70's gate 527); his answers' own merge (AC15, gate 530); a
// ninth name typed on a full phone, which is refused before anything is stored (RV70, acctNoRoom, gate 527); his yes given on one phone and not yet in
// the account when the other phone cuts, with his name in neither box (the answer goes up 2.5 seconds after he gives it); an account he was never asked
// about whose name is in no box, which nothing marks as his.
// CONTROL-RECORD: 60a925d6 2026-12-24 total=15 red=8 scope=env:CT_SRC=chess.jsx@c3d44714 how=THE TREE BEFORE (c3d44714's chess.jsx, md5 ed7141152727, read through CT_SRC by gates/engine-extract.js): TC-AC18a with the iPhone's list in the account first (his own GONE from both phones, put out: cc:kunal), TC-AC18b the same order (put out at pull 2), TC-AC18d both orders, TC-AC18e both orders (each phone's box name gone from both), TC-AC18h (33 box names lost in the sweep) and TC-AC18i (no such function) red; a with the iPad first, c, f and both g lines green there by design. This tree 15/0
// CONTROL-RECORD: 60a925d6 2026-12-24 total=15 red=3 scope=env:CT_SRC=break:574-the-cut-knows-two-kinds-again how=the pairs break the-cut-knows-two-kinds-again applied to chess.jsx (an account he said is his ranked with the ones not answered about): TC-AC18b with the iPhone first and TC-AC18d in both orders red
// CONTROL-RECORD: 60a925d6 2026-12-24 total=15 red=4 scope=env:CT_SRC=break:574-a-phone-does-not-keep-the-name-in-its-box how=the pairs break a-phone-does-not-keep-the-name-in-its-box applied (acctsKeepOwn never called): TC-AC18a with the iPhone first, TC-AC18e in both orders and TC-AC18h (40 lost) red
// CONTROL-RECORD: 60a925d6 2026-12-24 total=15 red=4 scope=env:CT_SRC=break:574-a-brought-back-account-is-ranked-with-the-rest how=the pairs break a-brought-back-account-is-ranked-with-the-rest applied (acctBack left out of the cut's first rank): TC-AC18e in both orders (12 pulls and still not at rest: the two box names put each other out for ever), TC-AC18g (10 of 800 runs not at rest) and TC-AC18h (20 lost) red
// CONTROL-RECORD: b1730bd4 2026-12-25 total=17 red=3 scope=full how=#557 (batch 18, B44), in node: THE PAIRS BREAK 574-the-count-marks-at-the-follow: the mark of the count lies one after the account was followed - red: TC-AC18j, TC-AC18g, TC-AC18h; the tree itself 17 of 17
const L=require('../lib');const E=require('../engine-extract.js');
const K='ct_accts',D=864e5,NOW=1798000000000,ME='cc:kunal';
const copy=(o)=>JSON.parse(JSON.stringify(o));
// a phone: box (his cc name there), list, marks {id:[followed, removed]}, answers and open questions as this phone knows them
const phone=(name,box,ids,at,o)=>({name,box:[box||'cc:','li:'],list:ids.slice(),meta:{t:{[K]:NOW-D},s:{[K]:Object.fromEntries(ids.map((x,i)=>[x,[at(x,i),0]]).filter(e=>e[1][0]>0))}},
  mine:Object.assign({},o&&o.mine),asked:Object.assign({},o&&o.asked),pend:((o&&o.pend)||[]).slice()});
const who=(p)=>({box:p.box,mine:p.mine,asked:p.asked,pend:p.pend});
// one pull, as the app does it: the answers the account carries, then the followed accounts; the merged copy is stored and sent back
// what a pull can change: who is on the phone's list and on the account's, and the marks of each (the order of a list is each phone's own and is not a change)
const state=(p,a)=>{const m=(S)=>Object.keys(S||{}).sort().map(id=>id+':'+(+S[id][0]||0)+','+(+S[id][1]||0)).join(' ');return JSON.stringify([p.list.slice().sort(),m(p.meta.s[K]),(a.list||[]).slice().sort(),a.list?1:0,m(a.meta.s[K])]);};
function pull(p,a){const was=state(p,a);
  Object.keys(a.asked).forEach(id=>{p.asked[id]=Math.max(+p.asked[id]||0,+a.asked[id]||0);});Object.keys(a.mine).forEach(id=>{if(a.mine[id]===false)p.mine[id]=false;});
  p.pend=p.pend.filter(id=>!(+p.asked[id]>1));   // answered on his other phone: the question closes here (a time, not the 1 of an account that only arrived)
  const before=p.list.slice();let merged=before,mm=copy(p.meta);
  if(a.list){mm=E.syncMetaMerge(p.meta,a.meta);const mv=E.syncMerge(K,JSON.stringify(before),JSON.stringify(a.list),p.meta,a.meta,mm,who(p));merged=mv!=null?JSON.parse(mv):before;
    const S=mm.s[K]||(mm.s[K]={});merged.filter(x=>before.indexOf(x)<0).forEach(id=>{const q=S[id]||[0,0];if(!(+q[0]>0))S[id]=[1,+q[1]||0];if(!p.asked[id])p.asked[id]=1;});}
  p.told=(p.told||[]).concat(before.filter(id=>merged.indexOf(id)<0));E.syncMetaPrune(mm);   /* batch 18 B44 (the final read's AO-11): the pull throws old marks away, as the app's does */
  p.named=(p.named||[]).concat(before.filter(id=>{const q=(mm.s[K]||{})[id];return merged.indexOf(id)<0&&!!q&&+q[1]===(+q[0]||0)+1;}));   // what the app names to him (chess.jsx, the effect of cloudAcctsTick): left by the count's own mark
  p.pend=p.pend.filter(id=>merged.indexOf(id)>=0);p.list=merged.slice();p.meta=copy(mm);
  a.list=merged.slice();a.meta=copy(mm);a.asked=Object.assign({},p.asked);a.mine=Object.assign({},p.mine);
  return was!==state(p,a);}
// pulls alternate, first the phone named, until two in a row change nothing; the trail is every list after every pull
function settle(first,second,max){const a={list:null,meta:{t:{},s:{}},asked:{},mine:{}};const trail=[];let quiet=0,n=0;
  while(n<(max||12)&&quiet<2){const p=n%2?second:first;const ch=pull(p,a);n++;trail.push({phone:p.name,list:p.list.slice()});quiet=ch?0:quiet+1;}
  return {n,rest:quiet>=2,trail,a};}
const same=(x,y)=>x.length===y.length&&x.slice().sort().join()===y.slice().sort().join();
const out=(all,list)=>all.filter(x=>list.indexOf(x)<0);
const dead=(S)=>Object.keys(S||{}).filter(id=>(+S[id][1]||0)>(+S[id][0]||0));
// the reader's five and five: his own on both and followed first; the iPad's box holds the friend he typed last
const A5=[ME,'cc:a1','cc:a2','cc:a3','cc:a4'],B5=[ME,'cc:b1','cc:b2','cc:b3','cc:b4'],ALL9=[...new Set([...A5,...B5])];
const five=(o)=>{const o1=o||{};
  const iphone=phone('iPhone',o1.boxA===undefined?ME:o1.boxA,A5,(x,i)=>NOW-(90-i)*D,{mine:o1.mine,asked:o1.asked,pend:o1.pendA});
  const ipad=phone('iPad',o1.boxB===undefined?'cc:b4':o1.boxB,B5,(x,i)=>i?NOW-(9-i)*D:NOW-90*D,{mine:o1.mine,asked:o1.asked,pend:o1.pendB});
  return {iphone,ipad};};
const both=(name,o,check)=>{for(const first of ['iPad','iPhone']){const {iphone,ipad}=five(o);const r=first==='iPad'?settle(ipad,iphone):settle(iphone,ipad);check(first,iphone,ipad,r);}};
L.run(async()=>{
  L.note('chess.jsx '+E.SOURCE_MD5+(process.env.CT_SRC?'   *** CT_SRC: a control source, not the tree ***':''));
  // a
  both('nobody answered about',{pendA:A5.slice(1),pendB:B5.slice(1,4)},(first,ip,pad,r)=>{const gone=out(ALL9,ip.list);
    L.say(r.rest&&ip.list.indexOf(ME)>=0&&pad.list.indexOf(ME)>=0&&same(ip.list,pad.list)&&ip.list.length===8&&gone.length===1&&gone[0]!==ME,
      'TC-AC18a nobody answered about, the '+first+' pulls first: at rest after '+r.n+' pulls his own account is on the iPhone ('+(ip.list.indexOf(ME)>=0?'there':'GONE')+') and on the iPad ('+(pad.list.indexOf(ME)>=0?'there':'GONE')+'), both hold the same '+ip.list.length+' and '+pad.list.length+', put out: '+(gone.join(', ')||'none'),r.trail);});
  // b
  both('yes to his own',{asked:{[ME]:NOW-30*D},pendA:A5.slice(1),pendB:B5.slice(1,4)},(first,ip,pad,r)=>{const gone=out(ALL9,ip.list),never=r.trail.every(t=>t.list.indexOf(ME)>=0);
    L.say(r.rest&&never&&same(ip.list,pad.list)&&ip.list.length===8&&gone.length===1&&/^cc:[ab][1-4]$/.test(gone[0])&&gone[0]!=='cc:b4',
      'TC-AC18b he said yes to his own and the friends are not answered about, the '+first+' pulls first: his own is on the list after every one of '+r.n+' pulls ('+(never?'never put out':'PUT OUT at pull '+(r.trail.findIndex(t=>t.list.indexOf(ME)<0)+1))+'), both hold the same eight, put out: '+(gone.join(', ')||'none'),r.trail);});
  // c
  both('no to one friend',{mine:{'cc:a1':false},asked:{'cc:a1':NOW-20*D},pendA:A5.slice(2),pendB:B5.slice(1,4)},(first,ip,pad,r)=>{const gone=out(ALL9,ip.list);
    L.say(r.rest&&same(ip.list,pad.list)&&ip.list.length===8&&gone.join()==='cc:a1'&&r.trail.every(t=>t.list.indexOf(ME)>=0),
      'TC-AC18c he said no to one friend, the '+first+' pulls first: that friend is the one put out ('+(gone.join(', ')||'none')+') and his own is never off a list ('+r.n+' pulls)',r.trail);});
  // d
  both('no box, yes recorded',{boxA:'cc:a4',boxB:'cc:b4',asked:{[ME]:NOW-30*D},pendA:A5.slice(1,4),pendB:B5.slice(1,4)},(first,ip,pad,r)=>{const gone=out(ALL9,ip.list),never=r.trail.every(t=>t.list.indexOf(ME)>=0);
    L.say(r.rest&&never&&same(ip.list,pad.list)&&ip.list.length===8&&gone.length===1&&gone[0]!==ME,
      'TC-AC18d his name in no box (a friend\'s in both) and his yes recorded, the '+first+' pulls first: his own stays by his answer alone ('+(never?'never put out':'PUT OUT')+'), put out: '+(gone.join(', ')||'none')+' ('+r.n+' pulls)',r.trail);});
  // e: two boxes, two names, both followed first
  for(const first of ['one','two']){const X='cc:xavier',Y='cc:yara',F=[1,2,3,4,5,6,7].map(i=>'cc:f'+i),at=(x,i)=>x===X?NOW-99*D:x===Y?NOW-98*D:NOW-(60-i)*D;
    const one=phone('one',X,[X,Y,...F.slice(0,3)],at,{pend:[Y,...F.slice(0,3)]}),two=phone('two',Y,[Y,X,...F.slice(3)],at,{pend:[X,...F.slice(3)]});
    const r=first==='one'?settle(one,two):settle(two,one);const ok=(p)=>p.list.indexOf(X)>=0&&p.list.indexOf(Y)>=0;
    L.say(r.rest&&r.n<=8&&ok(one)&&ok(two)&&same(one.list,two.list)&&one.list.length===8,
      'TC-AC18e two phones with different names in their boxes, nine in all, phone '+first+' pulls first: at rest after '+r.n+' pulls (eight at most), both names on both phones ('+ok(one)+', '+ok(two)+'), the same '+one.list.length+' on each; put out: '+out([X,Y,...F],one.list).join(', '),r.trail);}
  // f: his own removal stands
  {const {iphone,ipad}=five({pendA:A5.slice(1),pendB:B5.slice(1,4)});const a={list:null,meta:{t:{},s:{}},asked:{},mine:{}};pull(iphone,a);
   ipad.list=ipad.list.filter(x=>x!==ME);ipad.meta.s[K][ME]=[ipad.meta.s[K][ME][0],NOW];ipad.meta.t[K]=NOW;   // he takes it off on the iPad: the mark of a removal he made (syncMark del, the time he did it)
   pull(ipad,a);pull(iphone,a);pull(ipad,a);
   L.say(iphone.list.indexOf(ME)<0&&ipad.list.indexOf(ME)<0&&same(iphone.list,ipad.list)&&iphone.list.length===8,
     'TC-AC18f a removal he made himself stands: taken off on the iPad, after the pulls it is off the iPhone too though its box holds the name (iPhone '+(iphone.list.indexOf(ME)<0?'off':'STILL ON')+', iPad '+(ipad.list.indexOf(ME)<0?'off':'ON')+'; '+iphone.list.length+' and '+ipad.list.length+' accounts)',{iphone:iphone.list,ipad:ipad.list});}
  // j: accounts followed long ago, or with no time (batch 18 B44, the final read's AO-11)
  {const T=Date.now(),PH=[ME,'cc:anna','cc:bob','cc:carl','li:kunal_li'],PAD=[ME,'cc:erik','cc:finn','cc:gina','cc:hugo'],res=[];
   for(const [n,at] of [['before #550, no time',()=>0],['brought by his other phone',()=>1],['130 days ago',()=>T-130*D],['20 days ago',()=>T-20*D]])for(const first of [0,1]){
     const one=phone('one',ME,PH,(x,i)=>at()&&at()+(at()>1?i:0)),two=phone('two',ME,PAD,(x,i)=>at()&&at()+(at()>1?i:0)),r=first?settle(two,one,10):settle(one,two,10),gone=out([...new Set([...PH,...PAD])],one.list),left=[...new Set([...one.told,...two.told])],named=[...new Set([...one.named,...two.named])];
     res.push({n:n+(first?', the other first':''),rest:r.rest,same:same(one.list,two.list)&&one.list.length===8,gone,left:left.sort().join(' '),named:named.sort().join(' ')});}
   L.say(res.every(x=>x.rest&&x.same&&x.gone.length===1&&x.left===x.named&&x.named===x.gone[0]),'TC-AC18j the account the count puts out is named to him however long ago it was followed, and both phones agree at rest: '+res.map(x=>x.n+': out '+(x.gone.join(' ')||'none')+', named '+(x.named||'NOBODY')+(x.same?'':', THE LISTS DIFFER')).join('; '),res);
   const M='ct_syncmeta',put=(x)=>{E.syncUnkept[M]=JSON.stringify({t:{},s:{[K]:{'cc:erik':x}}});E.syncMark(K,'cc:erik','add');const q=((E.syncMetaLoad().s||{})[K]||{})['cc:erik'];delete E.syncUnkept[M];return !!q&&q[0]>q[1]&&q[0]!==q[1]+1;},again=[put([T-9*D,T-9*D+1]),put([T+3e5,T+3e5+1]),put([0,0])];
   L.say(again.every(Boolean),'TC-AC18j and he can follow it again, also where the phone that put it out has a clock five minutes ahead ('+again.map(x=>x?'followed':'STILL OUT').join(', ')+')',again);}
  // g, h: the sweep
  {let seed=20261224;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
   const pick=(arr,n)=>{const a=arr.slice();const o=[];while(o.length<n&&a.length)o.push(a.splice(Math.floor(rnd()*a.length),1)[0]);return o;};
   const POOL=Array.from({length:14},(_,i)=>'cc:p'+String(i).padStart(2,'0'));
   let runs=0,cuts=0,bad=[],lost=[],protRuns=0;
   for(let s=0;s<400;s++){const t0={};POOL.forEach((x,i)=>{t0[x]=NOW-Math.floor(1+rnd()*300)*D-i;});
     const mk=(name)=>{const ids=pick(POOL,3+Math.floor(rnd()*6));const box=rnd()<0.75?ids[Math.floor(rnd()*ids.length)]:'';const mine={},asked={},pend=[];
       ids.forEach(x=>{if(x===box)return;const k=rnd();if(k<0.2){mine[x]=false;asked[x]=t0[x]+5;}else if(k<0.45)asked[x]=t0[x]+5;else if(k<0.8)pend.push(x);});
       return {ids,box,o:{mine,asked,pend}};};
     const pa=mk('one'),pb=mk('two');const union=[...new Set([...pa.ids,...pb.ids])];
     for(const first of [0,1]){const one=phone('one',pa.box,pa.ids,(x)=>t0[x],pa.o),two=phone('two',pb.box,pb.ids,(x)=>t0[x],pb.o);
       const r=first?settle(two,one,10):settle(one,two,10);runs++;if(union.length>8)cuts++;
       const S=r.a.meta.s[K]||{},gone=dead(S),tag='pair '+s+(first?' (two first)':' (one first)');
       if(!r.rest||r.n>8||!same(one.list,two.list)||one.list.length>8||one.list.length!==Math.min(8,union.length)||one.list.some(x=>gone.indexOf(x)>=0))bad.push({tag,n:r.n,rest:r.rest,one:one.list,two:two.list,union:union.length});
       const prot=[pa.box,pb.box].filter(Boolean);if(prot.length&&union.length>8){protRuns++;prot.forEach(x=>{if(one.list.indexOf(x)<0||two.list.indexOf(x)<0)lost.push({tag,box:x,one:one.list,two:two.list});});}}}
   L.say(runs===800&&cuts>=100&&protRuns>=60,'TC-AC18g DENOMINATOR the sweep: '+runs+' runs of 400 pairs of phones, '+cuts+' of them with more than eight accounts between the two (100 or more needed), '+protRuns+' of those with a name in a box',{runs,cuts,protRuns});
   L.say(bad.length===0,'TC-AC18g every run is at rest inside eight pulls with the same list on both phones, never more than eight and nobody the marks call removed: '+bad.length+' of '+runs+' are not'+(bad.length?' (the first: '+JSON.stringify(bad[0])+')':''),bad.slice(0,3));
   {const f=E.acctOutNames,got=typeof f==='function'?[f(['cc:kunal','cc:a1'],['cc:kunal','cc:a2']),f(['cc:a1'],[]),f(null,['cc:a1']),f(['cc:a1',7],null)]:null;
    L.say(!!got&&JSON.stringify(got)==='[["cc:a1"],["cc:a1"],[],["cc:a1"]]','TC-AC18i the line that names what was taken off this phone names only the ones still off its list: of kunal and a1 with kunal back on the list it names '+(got?JSON.stringify(got[0]):'(no such function in this source)'),got);}
   L.say(lost.length===0,'TC-AC18h in those runs an account in a phone\'s own box, on its list at the start, is on both lists at rest: '+lost.length+' are not'+(lost.length?' (the first: '+JSON.stringify(lost[0])+')':''),lost.slice(0,3));}
},'574-his-own-account-stays-in-the-list-on-both-phones');
