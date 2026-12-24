'use strict';
// GEOMETRY [batch 18 B34]: block node has no screen. Block screen reads one sentence and two clocks of a running game at his phone (kunal761, 375x761 with insets, R19) and at 320x568 (se).
// THE ENGINE BRANCH: no line here asks an engine for anything; no launch names ct_pool.
// gates/regress/622-online-play-stays-fair-when-a-line-drops.js - NOBODY WINS OR LOSES AN ONLINE GAME BECAUSE A LINE DROPPED OR A PHONE SLEPT. US-R438 / TC-PL18a..
//
// WHY [batch 18, jobs/online-play-stays-fair-when-a-line-drops-2026-12-24; the final read's second part, AO-E and AO-Q, tried by the reader with the bridge's own code]. A move carries the moment it was
// tapped and waits in its phone until the line is back, and both phones counted the other's clock from the tap: the player who had not even seen the move ran out of time, and the phone that had no line
// wrote his loss, which landed with the move. A phone that woke up looked for a fallen flag by the record from before it slept and wrote the other's loss though he had moved long ago. A mate played on a
// dead line went over the loss on time that stood. And two phones whose clocks differ by some seconds lost or won that much on every move.
// THE RULES NOW are written above onlineHand in chess.jsx: my clock starts when my phone shows me the move, the other's when the server has mine; 15 seconds of my line or my sleep in a whole game are given,
// the rest comes off my clock; what ends a game is written on the server's copy, in a transaction that refuses a record that has a result or has gone on. firestore.rules (resultStands) holds the last for the
// older app, which writes blind.
//
// HOW, AND ITS LIMITS. Block node plays WHOLE GAMES BETWEEN TWO PHONES, second by second, on one made-up clock: the app's own functions (onlineHand, onlinePush, onlineOut, onlineOver, taken out of chess.jsx
// by gates/engine-extract.js), index.html's own bridge (gates/drive/bridge.js, a phone each, whose line can go, whose own writes it hears at once as the SDK's listener does) and firestore.rules itself
// (gates/drive/rules.js) on one store with the server's own time. What the component does with them is written out here (hand): onlineMove's lines, and the look once a second. THE OLDER APP is the one that is
// live (main 135b2e43): its move, its look and its blind write, written out from its lines (old).
// NOT PROVEN HERE: the service itself, two real phones, how long the real SDK takes to find that its line is back. Said by the reader's trials on the real SDK: a write on a dead line is kept and its own
// listener hears it at once; a transaction is refused.
//
// THE LINES
//  node  TC-PL18a DENOMINATOR a game on a good line: each clock loses what its player thought, the mate ends it, both hear one result, the rules refused nothing
//        TC-PL18x DENOMINATOR the driver under all of this has every function that index.html takes from the SDK, so the page goes its own way here and not an older one
//        TC-PL18b THE LATE MOVE: his line is gone, he moves, the line comes back 20, 40, 60, 80 seconds later: nobody has lost, the other has his whole clock from when he sees the move, and the one whose line it
//                 was has paid all but 15 seconds of it
//        TC-PL18c ... and gone for longer than his clock and 15 seconds he has lost on time, whatever he played meanwhile: a mate does not go over it, also where the rules are not published; and each phone
//                 heard one result only
//        TC-PL18d ... and a mate that is back in time counts, and ends the game
//        TC-PL18e THE PHONE ASLEEP: he moves and locks the phone, the other answers; awake after 40, 55, 140 seconds nothing is written over the other; after 100 his own loss stands
//        TC-PL18f THE OTHER WAY ROUND: the other really is gone: the game ends 15 seconds after his clock is empty for the one who waits; after he has slept himself, and after his own line was gone, some
//                 seconds after he is back
//        TC-PL18g two clocks that differ by 5 seconds either way: after 12 moves each, each has lost what he thought
//        TC-PL18h NOBODY GAINS BY BEING GONE: asleep, or with the line pulled, at every reply of the other, or before every move goes out: 15 seconds in the whole game and no more
//        TC-PL18i a rematch taken up on a dead line starts nothing; with the line back it does, and the other's clock starts when he sees the game
//        TC-PL18m CANCEL ON A WAITING INVITE takes it back, also when the line comes back later; where the friend was quicker he is shown the game; one that nobody cancels, to a game with a clock, is good for an hour
//        TC-PL18n LEAVE AFTER OFFERING A REMATCH takes the offer back; one that nobody takes back ends after five minutes; and a game in which one of the two never moved is not rated
//        TC-PL18v "START TOURNAMENT NOW" starts it, in each of the three formats with 4, 5 and 9 players: every player's phone reads the same pairings; round robin: everybody meets everybody once; the
//                 other two: everybody stands in the first round once
//        TC-PL18y QUICK MATCH, CANCEL AT EVERY STEP: nothing of the search is left, in the queue or in a game, and nobody is paired with him; where the other player was quicker there is one game and both are told of
//                 it; also with a line that is gone, and when he looks again at once
//        TC-PL18z NOBODY IS PAIRED WITH SOMEBODY WHO HAS GONE: an entry nobody has renewed for a minute and a half is left standing and the player behind it is taken; whoever looks for ten minutes is found, by a phone
//                 whose clock is ten minutes wrong too; after a sleep he is in the queue again and finds who came meanwhile; an older app's entry counts for ten minutes, and an older app that pairs with him is heard
//        TC-PL18l the invite is sent from another app and the friend is in before he is back: his clock starts when his phone shows him the game, on both phones, whichever side he has
//        TC-PL18j beside the older app: a whole game either way round; a late move of the new one does not cost the old one his clock; an old phone whose clock is 5 seconds ahead loses them once, not every move
//        TC-PL18k ... and by the rules an old phone that wakes up, or mates too late, changes nothing
//  screen (375x761 and 320x568; the app with a stand-in cloud in the bridge's place, whose answer to a move can be held or be a refusal)
//        TC-PL18p DENOMINATOR the game is open, both clocks read 1:00 and his move goes out
//        TC-PL18q while the move has no line: after some seconds the app says "No connection. Your move is sent when it is back.", whole on the screen; the other's clock stands still; when the server has the move
//                 the words go, the other's clock runs, and the time of the move is put right in the record
//        TC-PL18r a move the server refuses because the game was over: "Your move came too late. The game was over.", whole on the screen, his piece stands where it stood, and the card says he lost on time
//        TC-PL18t that game is counted in his rating once; a rematch that ends on time before he has made a move is not counted
//        TC-PL18u Cancel under "Waiting for your opponent", and Leave under "Rematch offered", each take what he offered back
//        TC-PL18aa a match that was quicker than his Cancel: he is shown the game; where he has begun a game with a friend meanwhile, that one stays and the match is given up at once
//        TC-PL18s zero app errors
// ENV: CT_G622_ONLY=node,screen runs one block (a narrowed run says so and is never the whole gate), CT_G622_GEO=<size> one size of block screen, CT_G622_SHOT=<path> keeps its pictures. CT_SRC=<file> the chess.jsx, CT_INDEX=<file> the index.html, CT_RULES=<file> the rules of block node;
// block screen's control is the bundle (CT_APP).
if(process.env.CT_SRC)process.env.CT_EXTRACT_ALLOW_STALE='1';
const L=require('../lib'),fs=require('fs'),path=require('path'),B=require('../drive/bridge'),R=require('../drive/rules'),E=require('../engine-extract.js');
const ROOT=path.join(__dirname,'..','..'),IDX=process.env.CT_INDEX||path.join(ROOT,'index.html'),RULES=process.env.CT_RULES||path.join(ROOT,'firestore.rules');
const ONLY=(process.env.CT_G622_ONLY||'').split(',').filter(Boolean),on=(k)=>!ONLY.length||ONLY.includes(k),J=JSON.stringify;
const WU={uid:'u-w',name:'Kunal'},BU={uid:'u-b',name:'Sam'},ID='ABCDE',GRACE=15000;
const near=(a,b,by)=>typeof a==='number'&&Math.abs(a-b)<=(by===undefined?1200:by);

// ── ONE WORLD: a server and two phones on one clock ──
async function world(o){let T=Date.UTC(2026,11,24,20,0,0);const X=R.load(fs.readFileSync(RULES,'utf8')),phones=[];
  const doc=Object.assign({code:ID,status:'active',moves:['e4','e5'],result:null,chat:[],tc:{kind:'live',label:'3 min',init:180,inc:0},clk:{w:180000,b:180000},createdAt:T,updatedAt:T,moveAt:T,w:{uid:WU.uid,name:WU.name,photo:''},b:{uid:BU.uid,name:BU.name,photo:''}},o.doc||{});
  const S=B.store({['games/'+ID]:doc},o.norules?{}:{rules:X.forBridge({now:()=>T})});S.at(T);
  const make=async(u,me,q)=>{const P=await B.phone(S,u,{index:IDX,echo:true}),p={P,me,ahead:q.ahead||0,opens:!!q.opens,awake:true,line:true,og:null,heard:[],says:[],now:()=>T+p.ahead};P.at(p.now());phones.push(p);(q.old?old:hand)(p);if(q.late)p.join=async()=>{await P.C.gameJoin(ID,{});p.watch();await B.settle(6);};else p.watch();return p;};   // late: the friend, who joins by the invite
  const W=await make(WU,'w',o.w||{}),K=await make(BU,'b',o.b||{});await B.settle(12);
  const asked=()=>phones.reduce((n,p)=>n+p.P.asked.length,0),tick=async(sec)=>{for(let i=0;i<sec;i++){T+=1000;S.at(T);for(const p of phones)p.P.at(p.now());const n=asked();for(const p of phones)if(p.awake)p.look();if(asked()!==n)await B.settle(12);}};   // a second in which neither phone asks for anything needs no turn of the loop
  const G=()=>S.docs.get('games/'+ID);
  return {S,W,K,G,tick,t:()=>T,
    // the line of one phone goes (the page runs on) and comes back; a phone sleeps (nothing of the page runs, nothing is heard) and wakes: its timers run first, the listener has its line a moment later
    async cut(p){p.line=false;p.P.line('dead');await B.settle(4);},async mend(p){p.line=true;p.P.line('up');await B.settle(20);},
    async sleep(p){p.awake=false;p.P.line('dead');await B.settle(4);},async wake(p){p.awake=true;p.P.line('mem');p.look();await B.settle(12);p.P.line('up');await B.settle(20);},
    say(){const g=G();return g.moves.length+' moves, '+(g.result==null?'no result':g.result+' by '+g.endBy);},
    results:(p)=>[...new Set(p.heard.filter(h=>h.result!=null).map(h=>h.result+' '+h.endBy))]};}
// what the page of this version does with the app's functions: the watch, onlineMove's lines, the look once a second
function hand(p){const C=p.P.C,H=p.H=E.onlineHand(p.now,()=>!p.line&&!p.silent);if(!p.opens)H.begin(ID);   // it has been in the game since it began; opens: this page opens a game that is running
  p.watch=()=>C.gameWatch(ID,d=>{if(!d)return;const g=Object.assign({},d,{id:ID});H.hear(g,p.me,C);p.og=g;p.heard.push({n:g.moves.length,result:g.result,endBy:g.endBy});});
  p.look=()=>{if(p.og)p.waits=H.look(C,p.og,posOf);};
  p.left=(c)=>H.left(p.og,c,p.now());
  p.tap=(san)=>{const og=p.og;if(!og)return {no:1};const auth=posOf(og);H.hear(og,p.me);if(H.busy(og)||og.result!=null||auth.turn!==p.me)return {no:1};const now=p.now(),left=H.left(og,auth.turn,now),out=E.onlineOut(og,auth,now,left);
    if(out){C.gamePush(og.id,out,E.onlineAt(og)).catch(()=>{});return {out};}
    const push=E.onlinePush(og,auth,E.findMoveBySAN(auth,san),left,now);H.send(C,og,push).then(()=>p.says.push('sent'),e=>p.says.push('refused '+e.code));return {push};};
  // the lines of onlineOfferRematch, onlineAcceptRematch (only while the offer is on his screen) and onlineLeave
  p.offer=()=>C.gamePush(ID,{rematchBy:p.me,notice:null}).catch(()=>{});
  p.accept=()=>{const og=p.og,ask=E.onlineAsks(og,p.now());if(!ask||ask===p.me)return Promise.resolve('no offer');return soon(C.gamePush(ID,{moves:[],result:null,status:'active',drawBy:null,rematchBy:null,notice:null,endBy:null,resignedBy:null,rematches:(og.rematches||0)+1,moveAt:p.now(),clk:{w:og.tc.init*1000,b:og.tc.init*1000}},{g:og.rematches||0,ask}).then(()=>'taken',e=>'refused '+e.code));};
  p.leave=()=>{const og=p.og;C.gameLeave();C.mmCancel();p.og=null;p.told=null;E.onlineTakeBack(C,og,p.me,(id,color)=>{p.told=[id,color];H.begin(id);p.watch();},5);};}
// THE OLDER APP, live as main 135b2e43: chess.jsx 11289 to 11297 (its move: the time counted from moveAt, the loss on time written with the late move, a mate over it), 11622 to 11624 (its look: one try for a
// record) and index.html 343 (its write: blind)
function old(p){const sdk=p.P.sdk,ref=sdk.doc({},'games',ID),write=(d)=>sdk.updateDoc(ref,Object.assign({},d,{updatedAt:p.now()}));let tried=null;
  p.watch=()=>sdk.onSnapshot(ref,s=>{const g=Object.assign({},s.data(),{id:ID});p.og=g;p.heard.push({n:g.moves.length,result:g.result,endBy:g.endBy});},()=>{});
  p.look=()=>{const g=p.og;if(!g||g.result||!g.clk||tried===g)return;const side=g.moves.length%2?'b':'w',over=(p.now()-(g.moveAt||p.now()))-(g.clk[side]||0);if(over<GRACE)return;tried=g;write({result:side==='w'?'0-1':'1-0',status:'over',endBy:'time',autoEnded:true}).catch(()=>{});};
  p.left=(c)=>{const g=p.og;return (g.clk[c]||0)-((g.moves.length%2?'b':'w')===c?p.now()-g.moveAt:0);};
  p.tap=(san)=>{const og=p.og,auth=posOf(og);if(og.result||auth.turn!==p.me)return {no:1};const m=E.findMoveBySAN(auth,san),ng=E.makeMove(auth,m),now=p.now(),oc=p.me==='w'?'b':'w',push={moves:[...og.moves,san],drawBy:null,moveAt:now};
    const rem=Math.max(0,(og.clk[p.me]||0)-(now-og.moveAt))+(og.tc.inc||0)*1000;push.clk={[p.me]:rem,[oc]:og.clk[oc]||0};if(rem<=0){push.result=p.me==='w'?'0-1':'1-0';push.status='over';push.endBy='time';}
    if(E.getStatus(ng)==='checkmate'){push.result=p.me==='w'?'1-0':'0-1';push.status='over';push.endBy='mate';}
    write(push).then(()=>p.says.push('sent'),e=>p.says.push('refused '+e.code));return {push};};}
// ── THE QUEUE OF QUICK MATCH: any number of phones on one made-up clock, each with timers of its own ──
const QTC={kind:'live',label:'3 min',init:180,inc:0};
async function queue(seed){let T=Date.UTC(2026,11,24,20,0,0);const X=R.load(fs.readFileSync(RULES,'utf8')),phones=[],S=B.store(typeof seed==='function'?seed(T):{},{rules:X.forBridge({now:()=>T}),lists:(q,who,docs)=>X.list({path:q.path,wh:q.wh,uid:who,docs})});S.at(T);const settle=()=>B.settle(50);
  const phone=async(uid,name,ahead)=>{const list=[],add=(f,ms,again)=>{const t={f,ms:Math.max(1,ms||0),due:T+Math.max(1,ms||0),again};list.push(t);return t;},off=(t)=>{const i=list.indexOf(t);if(i>=0)list.splice(i,1);};
    const P=await B.phone(S,{uid,name},{index:IDX,timers:{setTimeout:(f,ms)=>add(f,ms,false),clearTimeout:off,setInterval:(f,ms)=>add(f,ms,true),clearInterval:off}}),p={P,uid,name,got:[],awake:true,ahead:ahead||0};P.at(T+p.ahead);phones.push(p);
    p.due=()=>list.some(t=>t.due<=T);p.run=()=>{for(const t of [...list])if(list.includes(t)&&t.due<=T){if(t.again)t.due=T+t.ms;else off(t);t.f();}};
    p.find=()=>P.C.mmFind(QTC,m=>p.got.push(m)).then(r=>r&&r.id?'has a game':'waits',e=>'refused '+(e.code||e.message));
    // the older app's Quick match, live as main 135b2e43 (index.html 368 to 390): the first entry of the queue is claimed, whatever its age; else its own goes in, with its own clock's time
    p.old=async()=>{const k=P.sdk,s=await k.getDocs(k.query(k.collection({},'mm'),k.where('status','==','waiting')));let c=null;s.forEach(d=>{const e=d.data();if(!c&&e.uid!==uid)c=e;});
      if(c){const id='OLD'+uid.length,at=T+p.ahead;await k.setDoc(k.doc({},'games',id),{code:id,status:'active',moves:[],result:null,chat:[],tc:QTC,clk:{w:180000,b:180000},createdAt:at,updatedAt:at,moveAt:at,w:{uid,name,photo:''},b:{uid:c.uid,name:c.name,photo:''}});
        await k.runTransaction({},async tx=>{const r=k.doc({},'mm',c.uid),q=await tx.get(r);if(!q.exists()||q.data().status!=='waiting')throw new Error('taken');tx.update(r,{status:'matched',gameId:id,matchedAt:at});});p.got.push({id,color:'w'});return;}
      await k.setDoc(k.doc({},'mm',uid),{uid,name,photo:'',tc:QTC,status:'waiting',t:T+p.ahead});k.onSnapshot(k.doc({},'mm',uid),q=>{const e=q.exists()?q.data():null;if(e&&e.status==='matched')p.got.push({id:e.gameId});},()=>{});};return p;};
  return {S,phone,settle,turns:async(n)=>{for(let i=0;i<n;i++)await new Promise(r=>setImmediate(r));},sleep(p){p.awake=false;p.P.line('dead');},async wake(p){p.awake=true;p.P.line('mem');p.run();await settle();p.P.line('up');await settle();},
    tick:async(sec)=>{await settle();for(let i=0;i<sec;i++){T+=1000;S.at(T);let n=0;for(const p of phones){p.P.at(T+p.ahead);if(p.awake&&p.due()){p.run();n=1;}}if(n)await settle();}}};}
const soon=async(p)=>{let r='waits for the line';p.then(v=>{r=v;});await B.settle(24);return r;};   // an answer, or the word that none has come
const _pos=new Map(),posOf=(og)=>{const k=(og.moves||[]).join(' ');if(!_pos.has(k))_pos.set(k,E.onlineGameAt(og));return _pos.get(k);};   // the position on the screen, as the app hands it over; replayed once
const secs=(ms)=>(Math.round(ms/100)/10)+' s';

async function node(){const T='node ';
  if(!E.onlineHand){L.say(false,T+'TC-PL18a DENOMINATOR the app\'s part of an online game (onlineHand) is in chess.jsx '+E.SOURCE_MD5);return;}
  // (a) a good line
  {const w=await world({doc:{moves:[],clk:{w:60000,b:60000},tc:{kind:'live',label:'1 min',init:60,inc:0}}});for(const [p,san,think] of [[w.W,'f3',4],[w.K,'e5',3],[w.W,'g4',6],[w.K,'Qh4#',5]]){await w.tick(think);p.tap(san);await B.settle(14);}await w.tick(3);const g=w.G();
    L.say(g.moves.length===4&&g.result==='0-1'&&g.endBy==='mate'&&near(g.clk.w,50000)&&near(g.clk.b,52000)&&J(w.results(w.W))==='["0-1 mate"]'&&J(w.results(w.K))==='["0-1 mate"]'&&w.S.denied.length===0,T+'TC-PL18a DENOMINATOR a game on a good line: '+g.moves.join(' ')+', '+g.result+' by '+g.endBy+'; White thought 10 s and has '+secs(g.clk.w)+' of 60, Black 8 s and '+secs(g.clk.b)+'; both phones heard one result, nothing was refused ('+w.S.denied.length+')',{g,denied:w.S.denied});}
  // (x) the driver has what the page takes from the SDK [the final read: without FieldPath, writeBatch and getDocFromServer a save went the way AC15 and AC17 had replaced, in five gates]
  {const html=fs.readFileSync(IDX,'utf8'),m=/const \{([^}]*)\} = storeMod;/.exec(html),want=(m?m[1]:'').split(',').map(s=>s.trim()).filter(Boolean),P=await B.phone(B.store({}),WU,{index:IDX}),none=want.filter(n=>typeof P.sdk[n]!=='function');
    L.say(want.length>=15&&!none.length,T+'TC-PL18x DENOMINATOR the driver has each of the '+want.length+' functions index.html takes from Firestore\'s SDK'+(none.length?', but '+none.join(', '):''),{want,none});}
  // (b) the late move
  {const out=[],bad=[];for(const [w0,b0,gone] of [[60,35,20],[60,35,40],[60,35,60],[90,60,80]]){const w=await world({doc:{clk:{w:w0*1000,b:b0*1000}}});await w.cut(w.W);await w.tick(5);w.W.tap('Nf3');await B.settle(10);await w.tick(gone-5);const before=w.K.og.moves.length,saw=w.W.waits;
      await w.mend(w.W);const his=w.K.left('b'),paid=w0*1000-5000-Math.max(0,(gone-5)*1000-GRACE);await w.tick(1);const none=w.G().result==null;await w.tick(3);w.K.tap('Nc6');await B.settle(20);await w.tick(2);const g=w.G();
      out.push('gone '+gone+' s: Black had '+secs(his)+' of '+b0+' as he saw the move and '+secs(g.clk.b)+' after his answer, White '+secs(g.clk.w)+' of '+w0);
      if(!(before===2&&saw===true&&none&&near(his,b0*1000,300)&&g.moves.length===4&&g.result==null&&near(g.clk.b,(b0-4)*1000)&&near(g.clk.w,paid)))bad.push([w0,b0,gone,{before,saw,none,his,g}]);}
    L.say(!bad.length,T+'TC-PL18b his line is gone, he moves after 5 s and the move arrives late: nobody has lost, the other has his whole clock, and he has paid all but 15 s of it himself ('+out.join('; ')+')',bad);}
  // (c) gone too long, with a mate in hand
  {const out=[],bad=[];for(const norules of [false,true])for(const [moves,san] of [[['e4','e5'],'Nf3'],[['e4','e5','Bc4','Nc6','Qh5','Nf6'],'Qxf7#']]){const w=await world({norules,doc:{moves,clk:{w:20000,b:60000}}});await w.cut(w.W);await w.tick(5);w.W.tap(san);await B.settle(10);await w.tick(30);const at=w.say();await w.tick(25);await w.mend(w.W);await w.tick(8);const g=w.G();
      const one=J(w.results(w.W))==='["0-1 time"]'&&J(w.results(w.K))==='["0-1 time"]';out.push(san+(norules?', no rules published':'')+': '+g.result+' by '+g.endBy);if(!(/0-1 by time/.test(at)&&g.result==='0-1'&&g.endBy==='time'&&one))bad.push([san,norules,at,g,w.results(w.W),w.results(w.K)]);}
    L.say(!bad.length,T+'TC-PL18c gone for 60 s with 20 on his clock he has lost on time 15 s after it was empty, and what he played meanwhile changes nothing, on either phone ('+out.join('; ')+')',bad);}
  // (d) a mate that is back in time
  {const w=await world({doc:{moves:['e4','e5','Bc4','Nc6','Qh5','Nf6'],clk:{w:20000,b:60000}}});await w.cut(w.W);await w.tick(5);w.W.tap('Qxf7#');await B.settle(10);await w.tick(20);const at=w.say();await w.mend(w.W);await w.tick(8);const g=w.G();
    L.say(/no result/.test(at)&&g.moves.length===7&&g.result==='1-0'&&g.endBy==='mate'&&J(w.results(w.W))==='["1-0 mate"]'&&J(w.results(w.K))==='["1-0 mate"]',T+'TC-PL18d a mate played on a dead line that is back in time counts: '+w.say()+', heard once by each',{at,g,W:w.results(w.W),K:w.results(w.K)});}
  // (e) the phone asleep
  {const out=[],bad=[];for(const [w0,b0,ans,back,norules] of [[60,35,10,40],[60,35,10,55],[300,120,30,140],[60,35,10,100],[60,35,10,55,1],[300,120,30,140,1],[60,35,10,100,1]]){const w=await world({norules:!!norules,doc:{clk:{w:w0*1000,b:b0*1000}}});w.W.tap('Nf3');await B.settle(16);await w.tick(1);await w.sleep(w.W);await w.tick(ans-1);w.K.tap('Nc6');await B.settle(16);await w.tick(back-ans);await w.wake(w.W);await w.tick(3);const g=w.G();
      const lost=back-ans>w0+15,want=(w0-Math.max(0,back-ans-15)-3)*1000,left=w.W.left('w');out.push((norules?'no rules published, ':'')+'awake after '+back+' s: '+w.say()+(lost?'':', his clock '+secs(left)+' of '+w0));
      if(!(g.moves.length===4&&(lost?g.result==='0-1'&&g.endBy==='time':g.result==null&&near(left,want,2200))))bad.push([w0,b0,ans,back,norules,g,left,want]);}
    L.say(!bad.length,T+'TC-PL18e he moves and locks the phone, the other answers in time: awake again, his phone writes nothing over it ('+out.join('; ')+')',bad);}
  // (f) the other really is gone
  {const out=[],bad=[];for(const how of ['awake','asleep','line']){const w=await world({doc:{clk:{w:60000,b:35000}}});w.W.tap('Nf3');await B.settle(16);await w.sleep(w.K);let at=null;const until=async(n)=>{for(let i=0;i<n&&at===null;i++){await w.tick(1);if(w.G().result!=null)at=(w.t()-w.G().moveAt)/1000;}};
      if(how==='awake'){await until(48);const early=at!==null;await until(10);if(early)bad.push('too early');}else{await w.tick(2);await (how==='asleep'?w.sleep(w.W):w.cut(w.W));await w.tick(88);const g0=w.G().result;await (how==='asleep'?w.wake(w.W):w.mend(w.W));if(w.G().result!=null)at=90;await until(9);if(g0!=null)bad.push('written while he was away');}
      const g=w.G();out.push((how==='awake'?'he waits':how==='asleep'?'he sleeps from 2 to 90 s':'his line is gone from 2 to 90 s')+': '+(at===null?'NEVER':'over at '+at+' s'));if(!(g.result==='1-0'&&g.endBy==='time'&&g.autoEnded===true&&(how==='awake'?at>=49&&at<=52:at>=90&&at<=99)&&J(w.results(w.W))==='["1-0 time"]'))bad.push([how,at,g]);}
    L.say(!bad.length,T+'TC-PL18f Black, with 35 s, has really gone: White\'s phone ends the game on time ('+out.join('; ')+')',bad);}
  // (g) clocks that differ
  {const LINE='Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4 Qc7 Nbd2 cxd4 cxd4 Nc6'.split(' '),out=[],bad=[];for(const ahead of [5000,-5000]){const w=await world({b:{ahead}});for(let i=0;i<LINE.length;i++){await w.tick(3);(i%2?w.K:w.W).tap(LINE[i]);await B.settle(14);}const g=w.G();
      out.push('Black\'s '+Math.abs(ahead/1000)+' s '+(ahead>0?'ahead':'behind')+': White '+secs(g.clk.w)+', Black '+secs(g.clk.b));if(!(g.moves.length===LINE.length+2&&near(g.clk.w,144000,1500)&&near(g.clk.b,144000,1500)))bad.push([ahead,g.clk,g.moves.length]);}
    L.say(!bad.length,T+'TC-PL18g two phones whose clocks differ, 12 moves of 3 s each from 180 s: each has lost his 36 ('+out.join('; ')+')',bad);}
  // (h) nobody gains by being gone
  {const LINE='Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5'.split(' '),out=[],bad=[];for(const how of ['asleep','line','quiet','before']){const w=await world({});if(how==='quiet')w.W.silent=true;   // quiet: the line is gone and the phone does not know it (a router that lost its own line)
      for(let i=0;i<LINE.length;i++){if(i%2===0){await w.tick(2);if(how==='before'){await w.cut(w.W);w.W.tap(LINE[i]);await B.settle(10);await w.tick(8);await w.mend(w.W);await w.tick(1);}else{w.W.tap(LINE[i]);await B.settle(16);}}
        else if(how==='before'){w.K.tap(LINE[i]);await B.settle(16);}
        else{await (how==='asleep'?w.sleep(w.W):w.cut(w.W));await w.tick(1);w.K.tap(LINE[i]);await B.settle(16);await w.tick(8);await (how==='asleep'?w.wake(w.W):w.mend(w.W));}}
      const used=16000,gone=(how==='before'?8:8)*8000,left=w.W.left('w'),gain=left-(180000-used-gone);out.push(how+': gone '+gone/1000+' s in all, '+secs(gain)+' of them free');if(!(w.G().moves.length===LINE.length+2&&w.G().result==null&&gain>=13000&&gain<=17500))bad.push([how,left,gain,w.say()]);}
    L.say(!bad.length,T+'TC-PL18h White is gone for 8 s at every turn, with 2 s of thought a move: he gains 15 s in the whole game ('+out.join('; ')+')',bad);}
  // (i) a rematch taken up on a dead line
  const OVER={moves:['e4','e5','Nf3'],result:'0-1',status:'over',endBy:'resign',resignedBy:'w',clk:{w:9000,b:30000},tc:{kind:'live',label:'1 min',init:60,inc:0}};
  {const w=await world({doc:OVER});w.W.offer();await B.settle(16);await w.tick(3);await w.cut(w.K);const no=await w.K.accept();await w.tick(90);await w.mend(w.K);const none=w.say(),yes=await w.K.accept();await B.settle(20);await w.tick(2);const g=w.G(),left=w.W.left('w');await w.tick(3);w.W.tap('d4');await B.settle(16);await w.tick(1);const h=w.G();
    L.say(no==='refused unavailable'&&/0-1 by resign/.test(none)&&yes==='taken'&&g.result==null&&g.moves.length===0&&near(left,58000,1500)&&h.moves.length===1&&h.result==null&&near(h.clk.w,55000,1500),T+'TC-PL18i Black takes up a rematch with no line: '+no+', and 90 s later nothing has begun ('+none+'); with the line back it begins, White\'s minute runs from when he sees it ('+secs(left)+' two seconds later) and his first move counts ('+w.say()+')',{no,none,yes,g,h,left});}
  // (m) an invite he cancels
  {const out=[],bad=[],INV={status:'waiting',moves:[],clk:{w:60000,b:60000},tc:{kind:'live',label:'1 min',init:60,inc:0},b:null},come=async(w)=>{try{await w.K.join();return 'in';}catch(e){return e.message;}};
    {const w=await world({doc:INV,b:{late:true}});await w.tick(5);w.W.leave();await B.settle(20);const left=w.S.docs.has('games/'+ID);await w.tick(600);const r=await come(w);out.push('he cancels it, and the friend who comes ten minutes later hears "'+r+'"');if(left||r!=='notfound')bad.push(['cancel',left,r]);}
    {const w=await world({doc:INV,b:{late:true}});await w.tick(5);await w.cut(w.W);w.W.leave();await B.settle(20);const still=w.S.docs.has('games/'+ID);await w.tick(20);await w.mend(w.W);await B.sleep(30);await B.settle(20);const r=await come(w);out.push('cancelled with no line it is there ('+still+') until the line is back, then "'+r+'"');if(!still||r!=='notfound')bad.push(['dead line',still,r]);}
    {const w=await world({doc:INV,b:{late:true}});await w.tick(5);w.W.P.line('mem');/* the join is on its way to him */const r=await come(w);w.W.leave();await B.settle(24);w.W.P.line('up');await B.settle(16);await w.tick(3);w.W.tap('e4');await B.settle(16);await w.tick(1);out.push('the friend was quicker: he is shown the game, and his move counts ('+w.say()+')');if(!(r==='in'&&J(w.W.told)==='["ABCDE","w"]'&&w.G().moves.length===1&&w.G().result==null))bad.push(['quicker',r,w.W.told,w.G()]);}
    {const w=await world({doc:INV,b:{late:true}});await w.sleep(w.W);await w.tick(3500);const T0=w.t(),r1=await come(w);const v=await world({doc:INV,b:{late:true}});await v.sleep(v.W);await v.tick(3700);const r2=await come(v),x=await world({doc:{...INV,tc:{kind:'corr',days:3,label:'3 days'},clk:null},b:{late:true}});await x.sleep(x.W);await x.tick(3700);const r3=await come(x);out.push('one that nobody cancels (the app was closed) is good for an hour: after 58 minutes "'+r1+'", after 62 "'+r2+'", to a game over days "'+r3+'"');if(!(r1==='in'&&r2==='notfound'&&r3==='in'))bad.push(['an hour',r1,r2,r3]);}
    L.say(!bad.length,T+'TC-PL18m an invite he takes back is gone ('+out.join('; ')+')',bad);}
  // (n) a rematch he offers and leaves
  {const out=[],bad=[];
    {const w=await world({doc:OVER});w.W.offer();await B.settle(16);await w.tick(3);const saw=E.onlineAsks(w.K.og,w.K.now());w.W.leave();await B.settle(20);const by=w.G().rematchBy;await w.tick(600);const r=await w.K.accept();out.push('he offers, leaves, and the friend\'s Accept ten minutes later finds "'+r+'": '+w.say());if(!(saw==='w'&&by===null&&r==='no offer'&&w.G().result==='0-1'))bad.push(['leave',saw,by,r,w.G()]);}
    {const w=await world({doc:OVER});w.W.offer();await B.settle(16);await w.tick(3);await w.sleep(w.K);w.W.leave();await B.settle(20);await w.tick(20);w.K.awake=true;w.K.P.line('mem');const r=await w.K.accept();w.K.P.line('up');await B.settle(16);out.push('the friend\'s phone still shows it as it wakes up: '+r+', '+w.say());if(!(/^refused ct\/moved$/.test(r)&&w.G().result==='0-1'))bad.push(['stale',r,w.G()]);}
    {const w=await world({doc:OVER});w.W.offer();await B.settle(16);await w.sleep(w.W);await w.tick(240);const s4=E.onlineAsks(w.K.og,w.K.now());await w.tick(70);const s5=E.onlineAsks(w.K.og,w.K.now()),r=await w.K.accept();out.push('he closes the app instead: after 4 minutes the friend still reads the offer ('+s4+'), after 5 it is over ('+(s5||'no offer')+')');if(!(s4==='w'&&s5===null&&r==='no offer'))bad.push(['closed',s4,s5,r]);}
    const c=[0,1,2,40].map(n=>E.onlineCounts({moves:Array(n).fill('e4')}));out.push('a game with 0, 1, 2 and 40 moves is rated: '+c.join(', '));if(J(c)!=='[false,false,true,true]')bad.push(['rated',c]);
    L.say(!bad.length,T+'TC-PL18n a rematch he offers and leaves does not begin without him ('+out.join('; ')+')',bad);}
  // (v) a tournament is made, joined and started, by the bridge and the rules
  {const X=R.load(fs.readFileSync(RULES,'utf8')),out=[],bad=[];for(const format of ['roundrobin','knockout','swiss'])for(const n of [4,5,9]){const S=B.store({},{rules:X.forBridge(),lists:(q,who,docs)=>X.list({path:q.path,wh:q.wh,uid:who,docs})}),P=[],see=[];
      for(let i=0;i<n;i++){P.push(await B.phone(S,{uid:'u'+i,name:'P'+i},{index:IDX}));P[i].C.tourList(a=>{see[i]=a;});}const me=(i)=>({uid:'u'+i,name:'P'+i,photo:''});let err='';
      try{const id=await P[0].C.tourCreate({name:'Friday',format,tc:{init:300,inc:3},startAt:1,players:[me(0)]});for(let i=1;i<n;i++)await P[i].C.tourJoin(id,me(i));await B.settle(8);await P[0].C.tourUpdate(id,{status:'live',rounds:JSON.stringify(E.tourDraw(format,see[0][0].players.map(p=>p.uid))),startedAt:2});}catch(e){err=e.code+' '+e.message;}await B.settle(12);
      const rounds=see.map(a=>a&&a[0]?J(E.tourRounds(a[0])):'none'),r=JSON.parse(rounds[0]==='none'?'[]':rounds[0]),met={};for(const rd of r){const seen=new Set();for(const [a,b] of rd){for(const x of [a,b])if(x){if(seen.has(x))bad.push([format,n,x+' twice in a round']);seen.add(x);}if(a&&b){const k=[a,b].sort().join('-');met[k]=(met[k]||0)+1;}}if(format!=='roundrobin'&&seen.size!==n)bad.push([format,n,'not everybody is in the round',rd]);}
      const pairs=Object.keys(met).length,once=Object.values(met).every(v=>v===1);if(err||(see[n-1][0]||{}).status!=='live'||new Set(rounds).size!==1||!once||(format==='roundrobin'?pairs!==n*(n-1)/2:r.length!==1))bad.push([format,n,err,rounds[0],pairs]);if(n===5)out.push(format+' with 5: '+(err||r.length+' round'+(r.length>1?'s':'')+', '+pairs+' games'));}
    L.say(!bad.length,T+'TC-PL18v a tournament starts, and every player reads the same pairings ('+out.join('; ')+')',bad);}
  // (y) Quick match: Cancel at every step
  {const out=[],bad=[],left=(w)=>[...w.S.docs.keys()].filter(k=>/^(mm|games)\//.test(k)).sort().join(' ')||'nothing',one=(w,a,b)=>{const g=[...w.S.docs.keys()].filter(k=>/^games\//.test(k)),d=g.length===1?w.S.docs.get(g[0]):null,col=(p)=>d&&(d.w.uid===p.uid?'w':'b');return !!d&&a.got.length===1&&b.got.length===1&&[a,b].every(p=>p.got[0].id===d.code&&p.got[0].color===col(p))&&left(w)===g[0];};
    let paired=0,dropped=0;for(const other of [false,true])for(let k=0;k<=30;k++){const w=await queue(),a=await w.phone('u-a','Ada'),b=await w.phone('u-b','Sam');if(other){await b.find();await w.tick(2);}const r=a.find();await w.turns(k);a.P.C.mmCancel();await w.settle();await r;
        if(!other){const l=left(w);await b.find();await w.settle();if(l!=='nothing'||a.got.length||b.got.length||left(w)!=='mm/u-b')bad.push(['alone',k,l,left(w),a.got,b.got]);}
        else if(one(w,a,b))paired++;else if(!a.got.length&&!b.got.length&&left(w)==='mm/u-b')dropped++;else bad.push(['another waits',k,left(w),a.got,b.got]);}
    out.push('at each of 31 steps, alone: nothing is left and the next player waits; with another in the queue: '+dropped+' times nothing came of it, '+paired+' times the two were a pair already and both were told');if(!dropped||!paired)bad.push(['the steps do not reach both',dropped,paired]);
    {const w=await queue(),a=await w.phone('u-a','Ada'),b=await w.phone('u-b','Sam');a.find();a.P.C.mmCancel();const r=await a.find();await w.settle();const l=left(w);await b.find();await w.settle();out.push('Cancel and Quick match again at once: he '+r+', and the next player is his');if(!(r==='waits'&&l==='mm/u-a'&&one(w,a,b)))bad.push(['again',r,l,left(w),a.got,b.got]);}
    {const w=await queue(),a=await w.phone('u-a','Ada'),b=await w.phone('u-b','Sam');a.P.line('dead');const r=await soon(a.find());a.P.C.mmCancel();await w.tick(60);a.P.line('up');await w.settle();await w.tick(40);const l1=left(w);
      const r2=await soon(a.find());await w.settle();a.P.line('dead');a.P.C.mmCancel();await w.tick(20);const l2=left(w);a.P.line('up');await w.tick(40);const l3=left(w);await b.find();await w.settle();out.push('no line as he taps: '+r+', and with the line back there is '+l1+'; cancelled with no line, his entry goes when the line is back');
      if(!(r==='refused unavailable'&&l1==='nothing'&&r2==='waits'&&l2==='mm/u-a'&&l3==='nothing'&&!b.got.length))bad.push(['dead line',r,l1,r2,l2,l3,b.got]);}
    {const w=await queue(),a=await w.phone('u-a','Ada'),b=await w.phone('u-b','Sam');await a.find();await w.tick(3);a.P.line('dead');await b.find();await w.settle();a.P.C.mmCancel();await w.tick(5);const before=a.got.length;a.P.line('up');await w.tick(40);out.push('paired before his Cancel, with no line to hear it: told when the line is back');if(!(before===0&&one(w,a,b)))bad.push(['quicker',before,left(w),a.got,b.got]);}
    L.say(!bad.length,T+'TC-PL18y Cancel ends a Quick match at whatever step it is ('+out.join('; ')+')',bad.slice(0,6));}
  // (z) Quick match: who has gone
  {const out=[],bad=[],min=60,E1=(uid,t)=>({['mm/'+uid]:{uid,name:'Gone',photo:'',tc:QTC,status:'waiting',t}}),pair=(a,b)=>a.got.length===1&&b.got.length===1&&a.got[0].id===b.got[0].id;
    for(const [what,ago] of [['two minutes',2*min],['three days',3*1440*min]]){const w=await queue(T=>E1('a-gone',{__ts:T-ago*1000})),a=await w.phone('u-a','Ada'),b=await w.phone('u-b','Sam');const r=await a.find();await w.tick(1);await b.find();await w.settle();out.push('an entry not renewed for '+what+' stands, and he '+r+' for the next player');
      if(!(r==='waits'&&pair(a,b)&&w.S.docs.get('mm/a-gone').status==='waiting'))bad.push([what,r,a.got,b.got]);}
    {const w=await queue(),a=await w.phone('u-a','Ada',600000),b=await w.phone('u-b','Sam');await a.find();await w.tick(10*min);const n=w.S.log.filter(x=>/mm\/u-a/.test(JSON.stringify(x))).length;await b.find();await w.settle();out.push('he looks for ten minutes, his phone\'s clock ten minutes ahead, and is found');if(!pair(a,b)||w.S.denied.length)bad.push(['ten minutes',n,a.got,b.got,w.S.denied]);}
    {const w=await queue(),a=await w.phone('u-a','Ada'),b=await w.phone('u-b','Sam');await a.find();await w.tick(40);w.sleep(a);await w.tick(3*min);const r=await b.find();await w.tick(2*min);const none=!b.got.length;await w.wake(a);await w.tick(31);out.push('his phone sleeps: who comes meanwhile '+r+'; awake again, the two are a pair within half a minute');if(!(r==='waits'&&none&&pair(a,b)))bad.push(['sleep',r,none,a.got,b.got]);}
    {const w=await queue(T=>E1('o-gone',T-11*min*1000)),a=await w.phone('u-a','Ada'),r=await a.find(),v=await queue(),c=await v.phone('u-a','Ada'),o=await v.phone('u-old','Robin');await o.old();await v.tick(8*min);const r2=await c.find();await v.settle();out.push('an older app\'s entry of 11 minutes is left (he '+r+'), of one of 8 he '+r2);if(!(r==='waits'&&pair(c,o)))bad.push(['older entry',r,r2,c.got,o.got]);}
    {const w=await queue(),a=await w.phone('u-a','Ada'),o=await w.phone('u-old','Robin');await a.find();await w.tick(5*min);await o.old();await w.settle();const g=a.got[0]&&w.S.docs.get('games/'+a.got[0].id);out.push('an older app pairs with him: he is told, as '+(a.got[0]||{}).color+' ('+w.S.denied.length+' refused)');if(!(pair(a,o)&&g&&g[a.got[0].color].uid==='u-a'&&!w.S.docs.has('mm/u-a')))bad.push(['older claims',a.got,o.got,g]);}
    {let at=0,late=0;for(let k=0;k<=24;k++){const w=await queue(),a=await w.phone('u-a','Ada'),b=await w.phone('u-b','Sam');await a.find();await w.tick(3);const r=b.find();await w.turns(k);a.P.line('dead');await r;await w.settle();await w.tick(12);if(a.got.length)at++;else late++;a.P.line('up');await w.tick(35);const g=a.got[0]&&w.S.docs.get('games/'+a.got[0].id);if(!(pair(a,b)&&g&&g[a.got[0].color].uid==='u-a'))bad.push(['his line drops',k,a.got,b.got]);}
      out.push('his line drops at one of 25 steps of the pairing: he is told ('+at+' times at once, '+late+' times when it is back), each time of his own side');if(!at||!late)bad.push(['the steps do not reach both',at,late]);}
    L.say(!bad.length,T+'TC-PL18z Quick match pairs him with a player who is there ('+out.join('; ')+')',bad.slice(0,6));}
  // (l) the invite goes out from another app
  {const out=[],bad=[];for(const host of ['w','b'])for(const oldFriend of [false,true]){const fr=host==='w'?'b':'w',HU=host==='w'?WU:BU,FU=host==='w'?BU:WU,w=await world({doc:{status:'waiting',moves:[],clk:{w:60000,b:60000},tc:{kind:'live',label:'1 min',init:60,inc:0},[fr]:null},[fr]:{late:true,old:oldFriend}}),H0=host==='w'?w.W:w.K,F0=host==='w'?w.K:w.W;
      await w.tick(5);await w.sleep(H0);await w.tick(3);await F0.join();await B.settle(12);if(host==='b'){await w.tick(2);F0.tap('e4');await B.settle(16);}await w.tick(40);await w.wake(H0);const mine=H0.left(host);await w.tick(2);const seen=F0.left(host);await w.tick(38);H0.tap(host==='w'?'e4':'e5');await B.settle(16);await w.tick(2);const g=w.G();
      out.push((host==='w'?'White':'Black')+(oldFriend?', the friend on the older app':'')+': '+secs(mine)+' of 60 as he is back after 40 s, '+secs(seen)+' on the friend\'s phone two seconds later, his first move 40 s on is taken: '+w.say());if(!(near(mine,60000,300)&&near(seen,58000,1300)&&g.moves.length===(host==='w'?1:2)&&g.result==null&&near(g.clk[host],20000,1500)))bad.push([host,oldFriend,mine,seen,g]);}
    L.say(!bad.length,T+'TC-PL18l he sends the invite from another app and the friend is in before he is back ('+out.join('; ')+')',bad);}
  // (j) beside the older app
  {const out=[],bad=[];for(const who of ['w','b']){const w=await world({doc:{moves:[],clk:{w:60000,b:60000},tc:{kind:'live',label:'1 min',init:60,inc:0}},[who]:{old:true}});for(const [p,san,think] of [[w.W,'f3',4],[w.K,'e5',3],[w.W,'g4',6],[w.K,'Qh4#',5]]){await w.tick(think);p.tap(san);await B.settle(14);}await w.tick(3);const g=w.G();
      out.push((who==='w'?'White':'Black')+' has the older app: '+w.say());if(!(g.result==='0-1'&&g.endBy==='mate'&&near(g.clk.w,50000)&&near(g.clk.b,52000)&&w.S.denied.length===0&&J(w.results(w.W))==='["0-1 mate"]'&&J(w.results(w.K))==='["0-1 mate"]'))bad.push([who,g,w.S.denied]);}
    {const w=await world({b:{old:true},doc:{clk:{w:60000,b:35000}}});await w.cut(w.W);await w.tick(5);w.W.tap('Nf3');await B.settle(10);await w.tick(55);await w.mend(w.W);const his=w.K.left('b');await w.tick(3);w.K.tap('Nc6');await B.settle(16);await w.tick(20);const g=w.G();out.push('the new one\'s move is 55 s late, the old one has '+secs(his)+' of 35 and answers: '+w.say());if(!(near(his,35000,1500)&&g.moves.length===4&&g.result==null))bad.push(['late',his,g]);}
    {const LINE='Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5'.split(' '),w=await world({b:{old:true,ahead:5000}});for(let i=0;i<LINE.length;i++){await w.tick(3);(i%2?w.K:w.W).tap(LINE[i]);await B.settle(14);}const g=w.G();out.push('its clock 5 s ahead, 8 moves of 3 s: '+secs(g.clk.b)+' of 180');if(!(near(g.clk.b,151000,1800)&&near(g.clk.w,156000,1500)))bad.push(['ahead',g.clk]);}
    L.say(!bad.length,T+'TC-PL18j beside the older app: '+out.join('; '),bad);}
  // (k) what the older app writes too late, by the rules
  {const out=[],bad=[];{const w=await world({w:{old:true},doc:{clk:{w:60000,b:35000}}});w.W.tap('Nf3');await B.settle(16);await w.tick(1);await w.sleep(w.W);await w.tick(9);w.K.tap('Nc6');await B.settle(16);await w.tick(45);await w.wake(w.W);await w.tick(3);out.push('it wakes up after 55 s: '+w.say());if(!(w.G().result==null&&w.G().moves.length===4&&w.S.denied.some(d=>d.who==='u-w')))bad.push(['wake',w.G(),w.S.denied]);}
    {const w=await world({w:{old:true},doc:{moves:['e4','e5','Bc4','Nc6','Qh5','Nf6'],clk:{w:20000,b:60000}}});await w.cut(w.W);await w.tick(5);w.W.tap('Qxf7#');await B.settle(10);await w.tick(55);await w.mend(w.W);await w.tick(3);out.push('it mates on a dead line and is back after a minute: '+w.say());if(!(w.G().result==='0-1'&&w.G().endBy==='time'&&w.G().moves.length===6))bad.push(['mate',w.G()]);}
    L.say(!bad.length,T+'TC-PL18k by the rules nothing the older app writes too late goes over the game ('+out.join('; ')+')',bad);}
}
// ── the screen ──
const CLOUD=()=>{const me={uid:'u-me',name:'Robin'},them={uid:'u-them',name:'Sam Rivers',rating:800,rgames:20},copy=(x)=>JSON.parse(JSON.stringify(x));
  const doc={id:'g1',code:'ABCDE',status:'active',moves:['e4','e5'],result:null,chat:[],tc:{kind:'live',init:60,inc:0,label:'1 min'},clk:{w:60000,b:60000},moveAt:Date.now(),w:me,b:them},watch=[],say=(d)=>{for(const cb of watch)cb(copy(d));};
  // hold: the line is gone - his page hears his own move at once, as the SDK's listener does, and the answer waits; land(): the server has it; refuse(d): the server's record has gone on to d
  me.rating=800;me.rgames=20;const V=window.__on622={doc,sent:[],late:[],back:[],other:[],mm:null,ended:0,hold:false,held:null,tell(d){Object.assign(doc,d||{});say(doc);},land(){const h=V.held;V.held=null;V.hold=false;Object.assign(doc,h.d);say(doc);h.ok(true);},
    refuse(d){const h=V.held;V.held=null;V.hold=false;Object.assign(doc,d);say(doc);h.no(Object.assign(new Error('Missing or insufficient permissions.'),{code:'permission-denied'}));}};
  const base={ready:Promise.resolve(true),onAuth(cb){setTimeout(()=>cb(me),50);return ()=>{};},gameJoin:async()=>({id:'g1',color:'w'}),gameWatch(id,cb){watch.push(cb);setTimeout(()=>V.tell({moveAt:Date.now()}),30);return ()=>{};},gameLeave(){watch.length=0;},
    mmFind:async(tc,cb)=>{V.mm=cb;return {waiting:true};},mmCancel(){V.ended++;},gameCreate:async()=>{Object.assign(doc,{status:'waiting',moves:[],b:null,result:null,endBy:null,rematchBy:null});return {id:'g1',code:'ABCDE'};},
    gamePush(id,d){if(id!=='g1'){V.other.push([id,copy(d)]);return Promise.resolve(true);}V.sent.push(copy(d));if(!V.hold){setTimeout(()=>V.tell(d),20);return Promise.resolve(true);}setTimeout(()=>say(Object.assign(copy(doc),d)),10);return new Promise((ok,no)=>{V.held={d,ok,no};});},gameLate:async(...a)=>{V.late.push(a);return true;},gameBack:async(id)=>{V.back.push(id+' '+doc.status+' '+(doc.rematchBy||'-'));return 'gone';}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const LOOK=(b)=>b.page.evaluate(()=>{const txt=(e)=>e?(e.innerText||e.textContent||'').replace(/\s+/g,' ').trim():null,q=(s)=>[...document.querySelectorAll(s)].find(e=>e.getBoundingClientRect().height>0)||null;const clk=(p)=>txt(q('[data-ct="'+p+'"] [data-ct="pbar-clock"]')),i=q('[data-ct="online-info"]'),r=i&&i.getBoundingClientRect();
  const lost=[...document.querySelectorAll('div')].find(d=>d.children.length===0&&/^You lost$/.test((d.innerText||d.textContent||'').trim())&&d.getBoundingClientRect().height>0);
  return {his:clk('pbar-bottom'),other:clk('pbar-top'),info:i?txt(i).replace(/\s*\u2715$/,''):null,box:r?{l:Math.round(r.left),r:Math.round(r.right),t:Math.round(r.top),b:Math.round(r.bottom),fs:parseFloat(getComputedStyle(i).fontSize),cut:i.scrollWidth>i.clientWidth+1||i.scrollHeight>i.clientHeight+1}:null,card:lost?txt(lost)+' '+txt(lost.nextElementSibling):null,vw:innerWidth,vh:innerHeight};});
const PIECE=(b,sq)=>b.page.evaluate((sq)=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];if(!g)return null;return !!g.children[(8-(+sq[1]))*8+'abcdefgh'.indexOf(sq[0])].querySelector('img');},sq);
async function screen(geo){const {standIn}=require('../drive/stand-in-account'),b=await L.launch({geo,name:'g622-'+geo,store:{}});await standIn(b.ctx,CLOUD);const T='screen '+geo+' ';const V=(f,a)=>b.page.evaluate(([f,a])=>{window.__on622[f](a);},[f,a]);
  const whole=(x)=>!!x&&x.box&&x.box.l>=0&&x.box.r<=x.vw&&x.box.t>=0&&x.box.b<=x.vh&&x.box.fs>=12&&!x.box.cut,box=(x)=>x&&x.box?x.box.l+' to '+x.box.r+' of '+x.vw+', letters of '+x.box.fs+(x.box.cut?', CUT':''):'nothing there';
  try{await b.open('index.html?g=ABCDE');const ok=await b.page.waitForSelector('[data-ct="online-talk-open"]',{state:'attached',timeout:20000}).then(()=>true).catch(()=>false);await b.settle(300);const a=await LOOK(b);
    await b.page.evaluate(()=>{window.__on622.hold=true;});await b.move('g1','f3',400);const s=await LOOK(b),sent=await b.page.evaluate(()=>window.__on622.sent.map(x=>x.moves&&x.moves.join(' ')));
    L.say(ok&&/^(1:00|0:59)$/.test(a.his||'')&&a.other==='1:00'&&J(sent)==='["e4 e5 Nf3"]',T+'TC-PL18p DENOMINATOR the game is open, his clock '+a.his+', the other\'s '+a.other+', and 2.Nf3 goes out ('+sent.join('; ')+')',{ok,a,sent});
    await b.settle(5200);const w=await LOOK(b);if(process.env.CT_G622_SHOT)await b.shot(process.env.CT_G622_SHOT+'-'+geo+'-waits');await V('land');await b.settle(2600);const n=await LOOK(b),late=await b.page.evaluate(()=>window.__on622.late);
    L.say(!s.info&&w.info==='No connection. Your move is sent when it is back.'&&whole(w)&&w.other==='1:00'&&!n.info&&/^0:5[678]$/.test(n.other||'')&&late.length===1&&late[0][0]==='g1'&&late[0][2]==='w'&&late[0][3]>40000,T+'TC-PL18q the move has no line: "'+w.info+'" ('+box(w)+'), the other\'s clock stands at '+w.other+' for 5 s; the server has it: the words go ('+(n.info||'gone')+'), the other\'s clock runs ('+n.other+' two seconds later) and the time of the move is put right ('+J(late)+')',{s,w,n,late});
    await b.page.evaluate(()=>{const V=window.__on622;V.tell({moves:[...V.doc.moves,'Nc6'],moveAt:Date.now()});V.hold=true;});await b.settle(500);await b.move('f1','b5',700);const up=[await PIECE(b,'b5'),await PIECE(b,'f1')];await V('refuse',{result:'0-1',status:'over',endBy:'time'});await b.settle(1500);const r=await LOOK(b),at=[await PIECE(b,'b5'),await PIECE(b,'f1')];if(process.env.CT_G622_SHOT)await b.shot(process.env.CT_G622_SHOT+'-'+geo+'-late');
    L.say(up[0]&&!up[1]&&r.info==='Your move came too late. The game was over.'&&whole(r)&&!at[0]&&at[1]&&/^You lost on time$/.test(r.card||''),T+'TC-PL18r 3.Bb5 is refused because the game was over: "'+r.info+'" ('+box(r)+'), the bishop is back on f1 ('+(at[1]?'yes':'NO')+'), and the card: "'+r.card+'"',{up,at,r});
    const RATED=()=>b.page.evaluate(()=>{const j=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}};const r=j('ct_rating');return {n:(j('ct_rated')||[]).length,r:r&&Math.round(r.r)};}),next=async(d,ms)=>{await b.page.evaluate((d)=>window.__on622.tell(d),d);await b.settle(ms||700);};
    const r1=await RATED();await next({moves:[],result:null,status:'active',endBy:null,rematches:1,clk:{w:60000,b:60000}});await next({result:'0-1',status:'over',endBy:'time'});const r2=await RATED();
    L.say(r1.n===1&&r2.n===1&&r2.r===r1.r,T+'TC-PL18t the game he lost is counted once ('+r1.n+', his rating is '+r1.r+'); the rematch that ended on time before he had made a move is not ('+r2.n+', '+r2.r+')',{r1,r2});
    await b.tapText(/^(\u{1F504} )?Rematch$/u).catch(()=>{});await b.settle(700);const offered=await b.page.evaluate(()=>window.__on622.doc.rematchBy);await b.tapText(/^(\u2190 )?Leave$/).catch(()=>{});await b.settle(700);const back=await b.page.evaluate(()=>window.__on622.back.slice());
    await b.open('index.html?g=ABCDE');await b.page.waitForSelector('[data-ct="online-talk-open"]',{state:'attached',timeout:20000}).catch(()=>{});await next({status:'waiting',moves:[],b:null});const waits=await b.page.evaluate(()=>/Waiting for your opponent/.test(document.body.innerText||''));await b.tapText(/^Cancel$/).catch(()=>{});await b.settle(700);const back2=await b.page.evaluate(()=>window.__on622.back.slice());
    L.say(offered==='w'&&J(back)==='["g1 over w"]'&&waits&&J(back2)==='["g1 waiting -"]',T+'TC-PL18u he offers a rematch and taps Leave: the offer is taken back ('+back.join('; ')+'); Cancel under "Waiting for your opponent" takes the invite back ('+back2.join('; ')+')',{offered,back,waits,back2});
    const says=(re)=>b.page.evaluate((s)=>new RegExp(s).test(document.body.innerText||''),re.source),match=async(m,d)=>{await b.page.evaluate(([m,d])=>{Object.assign(window.__on622.doc,d);window.__on622.mm(m);},[m,d||{}]);await b.settle(900);},look=async()=>{await b.tapText(/Quick match/);await b.settle(400);const s=await says(/Finding an opponent/);await b.tapText(/^Cancel$/);await b.settle(300);return s&&!(await says(/Finding an opponent/));};
    const l1=await look();await b.tapText(/As White$/);await b.settle(700);await match({id:'g9',color:'b'});const gave=await b.page.evaluate(()=>window.__on622.other.slice()),still=await says(/Waiting for your opponent/);await b.tapText(/^Cancel$/);await b.settle(700);
    const l2=await look();await match({id:'g1',color:'w'},{status:'active',moves:[],result:null,b:{uid:'u-them',name:'Sam Rivers'},clk:{w:60000,b:60000},moveAt:Date.now()});const on=await b.page.evaluate(()=>!!document.querySelector('[data-ct="online-talk-open"]')&&window.__on622.other.length);
    L.say(l1&&l2&&gave.length===1&&gave[0][0]==='g9'&&gave[0][1].result==='1-0'&&gave[0][1].resignedBy==='b'&&still&&on===1,T+'TC-PL18aa a match quicker than his Cancel: beside a game he has made for a friend meanwhile it is given up ('+J(gave.map(x=>x[0]+' '+x[1].result+' '+x[1].endBy))+') and his invite still waits ('+still+'); with none he is shown the game ('+(on===1?'it is on the board':'NO')+')',{l1,l2,gave,still,on});
  }catch(e){L.say(false,T+'the block stopped: '+String(e&&e.message||e).split('\n')[0].slice(0,200));}
  L.say(b.errs.length===0,T+'TC-PL18s zero app errors ('+b.errs.length+')',b.errs.slice(0,3));await b.close();}
L.run(async()=>{
  if(on('node'))await node();
  if(on('screen'))for(const g of (process.env.CT_G622_GEO||'kunal761,se').split(','))await screen(g);
  if(ONLY.length)L.note('NARROWED to '+ONLY.join(', ')+' (CT_G622_ONLY): not the whole gate');
},'622-online-play-stays-fair-when-a-line-drops');
