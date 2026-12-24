'use strict';
// gates/regress/600-a-real-review-is-never-replaced-by-the-other-phones-guess.js - THE COUNTS OF A GAME HE REVIEWED ARE NOT REPLACED BY WHAT HIS OTHER PHONE GUESSED. TC-AC21a..k.
//
// WHY [batch 18 #557 B2, AC21; jobs/a-real-review-is-never-replaced-by-the-other-phones-guess-2026-12-24; the final read's ACCOUNT3-8; US-R416]: the app guesses the grade counts of every listed game on
// each phone; a review writes the real ones. When he had reviewed a game on one phone, the other one kept its guess over the account's real counts, for good; and because guesses are not sent and the
// whole list goes up as one text, that phone's next backup took the real counts out of the account. The first phone's next backup put them back, and so on.
// GEOMETRY: kunal761 (his phone, R19); nothing here is a matter of size: it is which numbers stand on a card, on the phone and in the account.
// THE ENGINE BRANCH: the guesses are made by the app itself on Review's list (its background pass, no engine worker is asked); no review is run; ct_pool '3' keeps the review pool off.
// WHAT IT READS: the shipped rules out of chess.jsx (engine-extract, CT_SRC) and the bundle under test (CT_APP). NO LIVE SERVICE: window.CTCloud is a stand-in whose account document lies in the tab's
// sessionStorage and is merged name by name as Firestore merges; chess.com is never asked (the games are in the store).
//  node  (a) a guess gives way to the account's real row, and a game only one of the two has is in; two real rows: this phone's stands; a real row never gives way to a guess;
//        (b) counts made for the other player's moves do not take a guess's place, and the account keeps them; (c) what the account is told is every real row of both and no guess, newest last;
//        (d) moving to a new address goes by the same rule; (e) a game he pasted or played here has its counts in its own row: the row that is here stands, one with none takes the other's.
//  two   his second phone, Review's list open, three games listed: (f) PRECONDITION the app has guessed all three, and none of it is in the account; (g) his other phone reviews the first game (the account
//        gets its real counts and those of a game not listed here): with nobody touching the list the card changes from the guess to the real counts; (h) after this phone's own backup the account still
//        has both, and no guess; (i) and so after the app is opened again. His game played here keeps its own review's counts through all of it, and is not sent.
//  one   his first phone: (j) it has reviewed two games of its own, the account holds the other phone's review of the second: its own two stand, here and in the account.
//  full  (k) a phone whose store takes no more: the real counts cannot be kept here, and its backup leaves them in the account.
//  (z) zero app errors.
// CT_G600_ONLY=node,two,one,full takes some of the parts.
// KNOW ITS LIMIT: Firestore is a stand-in. A phone on an older build still takes a review it has only guessed out of the account; this phone puts it back at its next backup, as before.
// CONTROL-RECORD: e57078c7 2026-12-24 total=6 red=3 scope=env:CT_G600_ONLY=two,trial:e164c8e74030 how=AC21 (batch 18, B2), in the no-browser tool (jsdom, logic only): break the-guess-made-here-stands: TC-AC21g, h and i red; the tree itself 6/0
// CONTROL-RECORD: e57078c7 2026-12-24 total=6 red=1 scope=env:CT_G600_ONLY=two,trial:c7aea3078bea how=AC21 (batch 18, B2), in the no-browser tool (jsdom, logic only): break the-open-list-is-not-told: TC-AC21g red (the card keeps the guess); the tree itself 6/0
const L=require('../lib'),E=require('../engine-extract.js');
const ONLY=(process.env.CT_G600_ONLY||'').split(',').filter(Boolean),on=k=>!ONLY.length||ONLY.includes(k);
const J=JSON.stringify,P=(s)=>{try{return JSON.parse(s);}catch(e){return null;}},T0=1791000000000,ME='mia',KEY=(i)=>'cc:'+(T0+i*36e5)+':'+ME+':opp'+i;
const PGN=(i)=>'[Event "Live Chess"]\n[Site "Chess.com"]\n[Date "2026.12.0'+i+'"]\n[White "'+ME+'"]\n[Black "opp'+i+'"]\n[Result "1-0"]\n[TimeControl "180"]\n\n1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0';
const GAMES=[1,2,3].map(i=>({src:'cc',acct:ME,white:ME,black:'opp'+i,wr:'win',tc:'blitz',date:T0+i*36e5,pgn:PGN(i)}));
// a real review's counts, far from anything a guess of a four move game can be
const REAL=(n,x)=>({bril:n,great:20+n,best:30+n,grt:40+n,inacc:3,mist:2,blun:50+n,obril:0,src:'review',sd:'w',dp:0,...(x||{})}),EST=(n,x)=>({bril:0,great:0,best:n,grt:0,inacc:0,mist:0,blun:n,src:'est',sd:'w',...(x||{})});
const HERE={src:'pg',id:'h1',here:'c',uc:'w',white:'You',black:'Pip',res:'1-0',day:'2026.12.05',at:T0+9*36e5,mv:'e4 e5 Qh5 Nc6 Bc4 Nf6 Qxf7#',pgn:'[White "You"]\n[Black "Pip"]\n[Result "1-0"]\n\n1. e4 e5 2. Qh5 Nc6 3. Bc4 Nf6 4. Qxf7# 1-0',st:{...REAL(7)}};
const BASE={ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_regrade550:{at:1,before:0,after:0,dropped:0},ct_libmig549:'1',ct_libmig550:'1',ct_welcome:'skip',ct_demodone:'1',ct_owner:'u-g600',
  ct_ccuser:ME,ct_accts:['cc:'+ME],ct_acctgames:{['cc:'+ME]:GAMES},ct_acctcap:{['cc:'+ME]:'all'},ct_acctasked:{['cc:'+ME]:T0},ct_syncmeta:{t:{ct_ccuser:T0},s:{ct_accts:{['cc:'+ME]:[T0,0]}}}};
const ACCT=(gs)=>({theme:2,skin:1,ctProgress:{ct_ccuser:ME,ct_accts:J(['cc:'+ME]),ct_acctasked:J({['cc:'+ME]:T0}),...(gs?{ct_gamestats:J(gs)}:{}),ct_syncmeta:J({t:{ct_ccuser:T0},s:{ct_accts:{['cc:'+ME]:[T0,0]}}})}});
const STUB=(a)=>{const SS=window.sessionStorage,g=()=>{try{return JSON.parse(SS.getItem('g600doc'));}catch(e){return null;}},put=(d)=>{try{SS.setItem('g600doc',JSON.stringify(d));}catch(e){}};if(SS.getItem('g600doc')===null)put(a.doc);
  /* a store that takes no more: the one name asked for is refused, as a full store refuses it (put in place before the app keeps the store's own setItem) */
  if(a.full){const own=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(this===window.localStorage&&String(k)===a.full&&sessionStorage.getItem('g600full')==='1'){window.__no=(window.__no||0)+1;throw new DOMException('The quota has been exceeded.','QuotaExceededError');}return own.call(this,k,v);};}
  const map=x=>!!x&&typeof x==='object'&&!Array.isArray(x),merge=(o,v)=>{for(const k of Object.keys(v)){if(map(v[k])&&Object.keys(v[k]).length&&map(o[k]))merge(o[k],v[k]);else o[k]=v[k];}return o;};
  const me={uid:'u-g600',name:'Test Player',email:'',photo:''};window.__saves=0;window.__loads=0;
  const base={ready:true,user:me,onAuth(cb){setTimeout(()=>{try{cb(me);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(false,{runs:false,ends:false});}catch(e){}},50);return ()=>{};},load:async()=>{window.__loads++;return g();},
    save:async(d)=>{const doc=merge(g()||{},JSON.parse(JSON.stringify(d||{})));put(doc);if(d&&d.ctProgress)window.__saves++;},signIn(){return Promise.reject(new Error('closed'));},signOut:async()=>{},nearbyLeave:async()=>{},gameList:async()=>[],friendId(){return me.uid;},
    friendsWatch(cb){setTimeout(()=>{try{cb({incoming:[],friends:[]});}catch(e){}},0);return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const launch=async(name,store,gs,full)=>{const b=await L.launch({geo:'kunal761',name:'g600-'+name,store:{...BASE,...store}});await b.ctx.addInitScript(STUB,{doc:ACCT(gs),full:full||null});await b.open();return b;};
const till=async(b,f,ms)=>{const end=Date.now()+ms;for(;;){let r=null;try{r=await f();}catch(e){}if(r||Date.now()>end)return r;await b.settle(200);}};
const ev=(b,f,a)=>b.page.evaluate(f,a).catch(()=>null),HEREGS=async(b)=>P(await ev(b,()=>localStorage.getItem('ct_gamestats')))||{},DOC=async(b)=>P(await ev(b,()=>sessionStorage.getItem('g600doc')))||{},THERE=async(b)=>P(((await DOC(b)).ctProgress||{}).ct_gamestats)||{};
const landed=(b)=>till(b,()=>ev(b,()=>!!window.__ctSyncPulled),9000),SAVES=(b)=>ev(b,()=>window.__saves);
// the cards of Review's list as they stand: who against, whether the counts are a review's or a guess, and the four counts
const CARDS=(b)=>ev(b,()=>{const o={};for(const c of document.querySelectorAll('[data-ct="game-row"]')){if(c.getBoundingClientRect().height<1)continue;const m=/^(opp\d|Pip)$/.exec(((c.querySelector('[data-ct="game-opp"]')||{}).textContent||'').trim());if(!m)continue;const n=(s)=>{const e=c.querySelector('[data-ct="gstat-'+s+'"]'),x=e&&/(\d+)\s*$/.exec((e.textContent||'').trim());return x&&e.getAttribute('data-known')==='1'?+x[1]:null;};
  o[m[1]]={k:c.querySelector('[data-ct="gstat-rev"]')?'review':c.querySelector('[data-ct="gstat-est"]')?'guess':'none',n:['bril','best','great','blun'].map(n)};}return o;});
const four=(r)=>J([r.bril,r.best,r.grt,r.blun]),is=(c,r)=>!!c&&c.k==='review'&&J(c.n)===four(r);
const list=async(b)=>{await b.home();await b.tile('Review');return till(b,async()=>Object.keys(await CARDS(b)||{}).length>=4,9000);};
const touch=(b,v)=>ev(b,(v)=>localStorage.setItem('ct_lastlesson',v),v);   // a change of something that is on no screen here: a backup, and the read before it, 2.5 seconds on
const errs=(b,T)=>L.say(b.errs.length===0,T+'TC-AC21z zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
L.run(async()=>{
  if(on('node')){const has=typeof E.gsJoin==='function'&&typeof E.gsTold==='function',join=E.gsJoin||((h,t)=>({...t,...h})),told=E.gsTold||((h)=>Object.fromEntries(Object.entries(h).filter(([k,v])=>v.src!=='est'))),row=(o,k)=>o[k]&&(o[k].src==='est'?'guess ':'real ')+o[k].blun;   // without the two functions (a tree before) the rule as it stood
    {const h={g1:EST(1),g2:REAL(2),g3:REAL(3),g4:EST(4)},t={g1:REAL(11),g2:REAL(12),g3:EST(13),g5:REAL(15),g4:EST(14)},o=join(h,t),same=join(h,{g2:REAL(12)});
      L.say(has&&row(o,'g1')==='real 61'&&row(o,'g2')==='real 52'&&row(o,'g3')==='real 53'&&row(o,'g4')==='guess 4'&&row(o,'g5')==='real 65'&&same===h,'node TC-AC21a a guess made here gives way to the account\'s real counts ('+row(o,'g1')+'), of two real rows this phone\'s stands ('+row(o,'g2')+'), a real row never gives way to a guess ('+row(o,'g3')+'), a game only the account has comes ('+row(o,'g5')+'), and where nothing is new the record is the very same one ('+(same===h)+')',{has,o});
      const u=told(o,t),ks=Object.keys(u);L.say(has&&['g1','g2','g3','g5'].every(k=>row(u,k)===row(o,k))&&!('g4' in u)&&!ks.some(k=>u[k].src==='est'),'node TC-AC21c the account is told every real row of both and no guess ('+ks.map(k=>k+' '+row(u,k)).join(', ')+')',{u});}
    {const h={g1:EST(1,{sd:'b'})},t={g1:REAL(11,{sd:'w'})},o=join(h,t),u=told(o,t),q=join({g1:EST(1)},{g1:{...REAL(11),sd:undefined}});
      L.say(has&&row(o,'g1')==='guess 1'&&row(u,'g1')==='real 61'&&row(q,'g1')==='real 61','node TC-AC21b real counts of the OTHER player\'s moves do not take the guess\'s place ('+row(o,'g1')+' stands here), and the account keeps them ('+(row(u,'g1')||'GONE')+'); a review of an older build, which does not say whose moves it counted, does ('+row(q,'g1')+')',{o,u});}
    {const mk=(o)=>({keys:Object.fromEntries(Object.entries(o).map(([k,v])=>[k,typeof v==='string'?v:J(v)])),games:{}}),h=mk({ct_gamestats:{g1:EST(1),g2:REAL(2)},ct_pasted:[{...HERE,st:undefined},{...HERE,id:'p2',here:undefined,st:REAL(4)}]}),t=mk({ct_gamestats:{g1:REAL(11),g2:REAL(12),g3:REAL(13)},ct_pasted:[HERE,{...HERE,id:'p2',here:undefined,st:REAL(9)},{...HERE,id:'p3',at:T0}]});
      const r=E.moveJoin(h,t,false),gs=P(r.puts&&r.puts.ct_gamestats)||{},pg=P(r.puts&&r.puts.ct_pasted)||[],st=(id)=>{const x=pg.find(y=>y.id===id);return x&&x.st?x.st.blun:null;},again=E.moveJoin(mk({ct_gamestats:gs,ct_pasted:pg}),t,false);
      L.say(row(gs,'g1')==='real 61'&&row(gs,'g2')==='real 52'&&row(gs,'g3')==='real 63'&&again.puts.ct_gamestats===undefined,'node TC-AC21d moving to a new address goes by the same rule: the guess that is here gives way ('+(row(gs,'g1')||'not written')+'), the review that is here stands ('+(row(gs,'g2')||'not written')+'); handed over once more it changes nothing',{gs,again:again.puts});
      L.say(pg.length===3&&st('h1')===57&&st('p2')===54&&st('p3')===57&&again.puts.ct_pasted===undefined,'node TC-AC21e and a game he played here or pasted has its counts in its own row: one with none takes those of the same row there ('+(st('h1')||'none')+'), one that has them keeps them ('+(st('p2')||'none')+'), and none is there twice ('+pg.length+' rows)',{pg:pg.map(x=>[x.id,x.st&&x.st.blun])});}}
  // ════════ his second phone, the list open ════════
  if(on('two')){const T='two ',b=await launch('two',{ct_pasted:[HERE]},null);await landed(b);await list(b);const g0=await till(b,async()=>{const x=await HEREGS(b);return [1,2,3].every(i=>x[KEY(i)]&&x[KEY(i)].src==='est')?x:null;},20000);await b.settle(700);const c0=await CARDS(b)||{},a0=await THERE(b);
    L.say(!!g0&&['opp1','opp2','opp3'].every(k=>c0[k]&&c0[k].k==='guess')&&is(c0.Pip,HERE.st)&&Object.keys(a0).length===0,T+'TC-AC21f PRECONDITION three games are listed and the app has guessed each ('+['opp1','opp2','opp3'].map(k=>c0[k]?c0[k].k:'no card').join(', ')+'), the game he played here has its review\'s counts, and none of it is in the account',{c0,a0});
    // his other phone's backup lands in the account: a review of game 1, and of a game this phone does not list
    const R1=REAL(1),R9=REAL(9);await ev(b,([k1,r1,k9,r9])=>{const d=JSON.parse(sessionStorage.getItem('g600doc'));d.ctProgress.ct_gamestats=JSON.stringify({[k1]:r1,[k9]:r9});sessionStorage.setItem('g600doc',JSON.stringify(d));},[KEY(1),R1,KEY(9),R9]);const s0=await SAVES(b);await touch(b,'5');
    const c1=await till(b,async()=>{const c=await CARDS(b);return is(c&&c.opp1,R1)?c:null;},9000),cNow=c1||await CARDS(b)||{};
    L.say(!!c1&&cNow.opp2.k==='guess'&&is(cNow.Pip,HERE.st),T+'TC-AC21g the first game reviewed on his other phone: with nobody touching the list its card changes from the guess ('+J((c0.opp1||{}).n)+') to the real counts ('+(cNow.opp1?cNow.opp1.k+' '+J(cNow.opp1.n):'no card')+'), and the other cards stay as they were',{opp1:cNow.opp1,opp2:cNow.opp2});
    const saved=await till(b,async()=>(await SAVES(b))>s0,9000);await b.settle(700);const a1=await THERE(b),h1=await HEREGS(b);
    L.say(!!saved&&(a1[KEY(1)]||{}).blun===R1.blun&&(a1[KEY(9)]||{}).blun===R9.blun&&!Object.keys(a1).some(k=>a1[k].src==='est'||/^pg:/.test(k))&&(h1[KEY(1)]||{}).src==='review',T+'TC-AC21h after this phone\'s own backup the account still has the review of the first game ('+(a1[KEY(1)]?'there':'GONE')+') and of the one not listed here ('+(a1[KEY(9)]?'there':'GONE')+'), and no guess and no game he played here ('+Object.keys(a1).length+' rows)',{saved:!!saved,a1:Object.keys(a1),h:h1[KEY(1)]});
    await b.open();await landed(b);await b.settle(3200);await list(b);await b.settle(700);const c2=await CARDS(b)||{},a2=await THERE(b);
    L.say(is(c2.opp1,R1)&&is(c2.Pip,HERE.st)&&(a2[KEY(1)]||{}).blun===R1.blun&&(a2[KEY(9)]||{}).blun===R9.blun,T+'TC-AC21i and so when the app is opened again: the card reads '+(c2.opp1?c2.opp1.k+' '+J(c2.opp1.n):'no card')+', and the account has both reviews ('+Object.keys(a2).length+' rows)',{c2:c2.opp1,a2:Object.keys(a2)});
    errs(b,T);await b.close();}
  // ════════ his first phone, with two reviews of its own ════════
  if(on('one')){const T='one ',R2=REAL(2),b=await launch('one',{ct_gamestats:{[KEY(1)]:REAL(1),[KEY(2)]:R2}},{[KEY(1)]:REAL(1),[KEY(2)]:REAL(22),[KEY(9)]:REAL(9)});await landed(b);await b.settle(3200);await list(b);await b.settle(500);const c=await CARDS(b)||{},a=await THERE(b),h=await HEREGS(b);
    L.say(is(c.opp1,REAL(1))&&is(c.opp2,R2)&&(h[KEY(9)]||{}).blun===REAL(9).blun&&(a[KEY(2)]||{}).blun===R2.blun&&(a[KEY(1)]||{}).blun===REAL(1).blun&&(a[KEY(9)]||{}).blun===REAL(9).blun,T+'TC-AC21j reviewed on both phones, the review made here stands, here ('+(c.opp2?c.opp2.k+' '+J(c.opp2.n):'no card')+') and in the account ('+((a[KEY(2)]||{}).blun)+' blunders), and the third phone\'s game comes ('+(h[KEY(9)]?'here':'NOT here')+')',{c:c.opp2,a:Object.keys(a)});
    errs(b,T);await b.close();}
  // ════════ a full phone ════════
  if(on('full')){const T='full ',b=await launch('full',{ct_gamestats:{[KEY(1)]:EST(1)}},null,'ct_gamestats');await landed(b);await b.settle(3200);await ev(b,([k1,r1])=>{const d=JSON.parse(sessionStorage.getItem('g600doc'));d.ctProgress.ct_gamestats=JSON.stringify({[k1]:r1});sessionStorage.setItem('g600doc',JSON.stringify(d));sessionStorage.setItem('g600full','1');},[KEY(1),REAL(1)]);
    const s0=await SAVES(b);await touch(b,'6');const saved=await till(b,async()=>(await SAVES(b))>s0,9000);await b.settle(500);const a=await THERE(b),no=await ev(b,()=>window.__no||0),h=await HEREGS(b);
    L.say(!!saved&&no>0&&(a[KEY(1)]||{}).blun===REAL(1).blun,T+'TC-AC21k the phone\'s store takes no more (refused '+no+' times, its row is still the '+((h[KEY(1)]||{}).src==='est'?'guess':'review')+'): its backup leaves the real counts in the account ('+(a[KEY(1)]?'there':'GONE')+')',{saved:!!saved,no,a:Object.keys(a)});
    errs(b,T);await b.close();}
},'600-a-real-review-is-never-replaced-by-the-other-phones-guess');
