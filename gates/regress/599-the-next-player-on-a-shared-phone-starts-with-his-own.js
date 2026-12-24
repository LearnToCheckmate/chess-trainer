'use strict';
// gates/regress/599-the-next-player-on-a-shared-phone-starts-with-his-own.js - ON A SHARED PHONE THE NEXT PLAYER TAKES NOTHING OF THE LAST PLAYER'S: NOT HIS SETTINGS, NOT HIS FREE LOOKS. TC-AC20a..o.
//
// WHY [batch 18 #557 B2, AC20; jobs/on-a-shared-phone-the-next-player-does-not-take-the-last-players-settings-2026-12-23; the final read's ACCOUNT3-2 and ACCOUNT3-7; US-R415]: signing out with 'Remove my
// data' keeps the phone's look and sound, and cleared the times of their changes. When the next player signed in, the last player's sound, pieces, evaluation bar and graph, board depth and Coach look were
// sent into HIS account as if he had chosen them, and from there to his own phone (the sound off and the bar gone on a phone nobody had touched); into a new account the colours, the style and the hint
// choices went too. And the three free looks at the Coach that the last player had used here were charged to the next player's account, whose number only grows: he could open the Coach nowhere, for good.
// GEOMETRY: kunal761 (his phone, R19); nothing here is a matter of size: it is what is stored, what is sent, and two words on the screen.
// THE ENGINE BRANCH: nothing here asks an engine for anything (Home, the Account sheet, the Menu, Look and feel, the Coach's page); ct_pool '3' keeps the review pool off.
// WHAT IT READS: the bundle under test (CT_APP), driven through its own Sign out and Sign in; the lists of what a cleared phone keeps, out of chess.jsx (engine-extract, CT_SRC). NO LIVE SERVICE:
// window.CTCloud is a stand-in with an account for each player, kept in the tab's sessionStorage so that they outlive a reload, merged name by name as Firestore merges.
//  Player A has changed every setting there is, long ago, and used his three free looks. He signs out (the box ticked, as it comes) and player B signs in on the same phone.
//  node   (a) THE ONE LIST: every name a cleared phone keeps is of one kind, the phone's own or a player's, never both; and the player's are exactly the kept ones that an account has too.
//  never  B has an account and never changed a setting. (b) PRECONDITION; (c) the phone looks and sounds as A left it while nobody is signed in, and A's data is gone, his hint choices with it;
//         (d) nothing of A's is in B's account; (e) and here B sees his own; (f) B's own phone, opened after it, has nothing of A's.
//  his    B once set the sound and the pieces himself: (g) his two stand here and in the account, and the other settings are not A's either.
//  new    B's account is a new one: (h) nothing of A's is in it, and the phone keeps the look it had; (i) what he then changes himself goes up with its time: the sound switched on, switched off again
//         (as A had left it), another colour, and A's own colour picked by him.
//  kept   A keeps his data on the phone when he signs out, and B's sign-in clears it: (j) the same.
//  looks  (k) B's account is not charged for A's looks: the line on Home offers the Coach, it opens as "Free look 1 of 3", and his account then holds 1; (l) signed out again the cleared phone
//         still hands nobody three more.
//  back   (m) A signs in again: his settings are here and in his account as they were, and his three looks are used.
//  hint   A makes a hint choice in a lesson while his account cannot be reached. His hint choices are cleared with his data now, so (o) Sign out says that the account cannot be reached and clears nothing;
//         with the account back it is sent first, and it is there when he signs in again.
//  guest  (n) THE CONTROL: on a phone nobody has signed out of, what a guest chose and used goes into the account he makes, as before.
//  (z) zero app errors, in each part.
// CT_G599_ONLY=node,never,his,new,kept,looks,back,hint,guest takes some of the parts. In the no-browser tool a page that loads itself again needs the tool's reload helper.
// KNOW ITS LIMIT: the account is a stand-in, not Firestore. A phone that an older build cleared carries no note of what was left: its look and its count of looks go into the next account once more, as
// before. What went into an account on an older build cannot be told from his own choice and stays there.
// CONTROL-RECORD: 1f296771 2026-12-24 total=12 red=4 scope=env:CT_G599_ONLY=never,his,trial:f3b2a24e8d87 how=AC20 (batch 18, B2), in the no-browser tool (jsdom, logic only): break the-next-account-takes-what-was-left: TC-AC20d, e, f and g red (the last player's six settings are in the next one's account and on his own phone); the tree itself 12/0
// CONTROL-RECORD: 1f296771 2026-12-24 total=6 red=2 scope=env:CT_G599_ONLY=new,trial:df6f778bd89c how=AC20 (batch 18, B2), in the no-browser tool (jsdom, logic only): the same break: TC-AC20h and i red; the tree itself 6/0
// CONTROL-RECORD: 1f296771 2026-12-24 total=8 red=1 scope=env:CT_G599_ONLY=never,trial:b646beffdcfc how=AC20 (batch 18, B2), in the no-browser tool (jsdom, logic only): break his-accounts-own-does-not-take-its-place: TC-AC20e red (the last player's settings are still here); the tree itself 8/0
// CONTROL-RECORD: 1f296771 2026-12-24 total=6 red=3 scope=env:CT_G599_ONLY=new,trial:72f58bdac231 how=AC20 (batch 18, B2), in the no-browser tool (jsdom, logic only): break the-hint-choices-stay-on-the-phone: TC-AC20c, h and i red; the tree itself 6/0
// CONTROL-RECORD: 1f296771 2026-12-24 total=6 red=2 scope=env:CT_G599_ONLY=looks,trial:1d2af49d03f2 how=AC20 (batch 18, B2), in the no-browser tool (jsdom, logic only): break the-phones-looks-are-charged-to-him: TC-AC20k and l red (his account holds the last player's 3); the tree itself 6/0
// CONTROL-RECORD: 1f296771 2026-12-24 total=3 red=1 scope=env:CT_G599_ONLY=hint,trial:7f2f790dea1a how=AC20 (batch 18, B2), in the no-browser tool (jsdom, logic only): break a-hint-choice-is-lost-at-sign-out: TC-AC20o red (nothing is asked, and the choice is nowhere); the tree itself 3/0
const L=require('../lib'),fs=require('fs'),path=require('path');
const ONLY=(process.env.CT_G599_ONLY||'').split(',').filter(Boolean),on=k=>!ONLY.length||ONLY.includes(k),SRC=process.env.CT_SRC||path.join(__dirname,'..','..','chess.jsx');
const J=JSON.stringify,P=(s)=>{try{return JSON.parse(s);}catch(e){return null;}},T0=Date.now()-30*864e5;
// what player A chose: every value differs from what a fresh phone has, and from what B has
const LOOK={ct_sound:'0',ct_pieceSet:'merida',ct_hideEval:'1',ct_evalgraph:'0',ct_depth:'1',ct_coachstyle:'owl'},FRESH={ct_sound:'1',ct_pieceSet:'classic',ct_hideEval:'0',ct_evalgraph:'1',ct_depth:'0',ct_coachstyle:'comb'};
const A_THEME=4,A_SKIN=2,HINT='Italian Game',SIX=Object.keys(LOOK),times=(ks,t)=>Object.fromEntries(ks.map(k=>[k,t]));
const BASE={ct_pool:'3',ct_bril_reset_v1:'1',ct_acctask_swept:'1',ct_regrade550:{at:1,before:0,after:0,dropped:0},ct_libmig549:'1',ct_libmig550:'1',ct_welcome:'skip',ct_demodone:'1'};
const lpA={'Scotch Game':{learned:true,days:['2026-11-20'],bseq:1}},lpB={'Vienna Game':{learned:true,days:['2026-12-20'],bseq:1}};
const A_STORE={...BASE,...LOOK,ct_theme:String(A_THEME),ct_skin:String(A_SKIN),ct_hintprefs:{[HINT]:true},ct_coachfree:'3',ct_owner:'u-a',ct_learnprog:lpA,ct_syncmeta:{t:{...times(SIX,T0),ct_learnprog:T0},s:{}}};
const A_DOC={theme:A_THEME,skin:A_SKIN,hintprefs:{[HINT]:true},coachfree:3,ctProgress:{...LOOK,ct_learnprog:J(lpA),ct_syncmeta:J({t:{...times(SIX,T0),ct_learnprog:T0},s:{}})}};
// player B's account: what a phone sends that never changed a setting (the defaults, with no time); and one that set two himself
const B_DOC={theme:0,skin:1,hintprefs:{'Vienna Game':true},ctProgress:{...FRESH,ct_learnprog:J(lpB),ct_syncmeta:J({t:{ct_learnprog:T0},s:{}})}};
const B_HIS={theme:0,skin:1,hintprefs:{'Vienna Game':true},ctProgress:{...FRESH,ct_pieceSet:'chessnut',ct_learnprog:J(lpB),ct_syncmeta:J({t:{ct_learnprog:T0,ct_sound:T0,ct_pieceSet:T0},s:{}})}};
const STUB=(a)=>{const SS=window.sessionStorage,g=k=>{try{return JSON.parse(SS.getItem(k));}catch(e){return null;}},p=(k,v)=>{try{SS.setItem(k,JSON.stringify(v));}catch(e){}};
  if(SS.getItem('g599docs')===null){p('g599docs',a.docs);p('g599who',a.who||'');}p('g599opens',1+(g('g599opens')||0));
  const cp=o=>JSON.parse(JSON.stringify(o)),map=x=>!!x&&typeof x==='object'&&!Array.isArray(x),merge=(o,v)=>{for(const k of Object.keys(v)){if(map(v[k])&&Object.keys(v[k]).length&&map(o[k]))merge(o[k],v[k]);else o[k]=v[k];}return o;};   // an empty map replaces the whole map, as the service does
  const me=()=>{const w=g('g599who');return w?{uid:w,name:w==='u-a'?'Player A':'Player B',email:'',photo:''}:null;},cbs=[],emit=()=>{const u=me();cbs.forEach(f=>{try{f(u);}catch(e){}});};window.__sent=[];
  const base={ready:true,onAuth(cb){cbs.push(cb);setTimeout(()=>{try{cb(me());}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(false,{runs:false,ends:false});}catch(e){}},50);return ()=>{};},
    load:async()=>{if(g('g599off'))throw new Error('unavailable');const w=g('g599who');return w?((g('g599docs')||{})[w]||null):null;},save:async(d)=>{if(g('g599off'))throw new Error('unavailable');const w=g('g599who');if(!w)return;const D=g('g599docs')||{};D[w]=merge(D[w]||{},cp(d||{}));p('g599docs',D);window.__sent.push([w,Object.keys(d||{}).join('+')]);},
    signOut:async()=>{p('g599who','');emit();},signIn:async()=>{p('g599who',g('g599next')||'u-b');emit();return me();},nearbyLeave:async()=>{},handleMine:async()=>'player_b',friendId(){const u=me();return u?u.uid:null;},
    gameList:async()=>[],friendsWatch(cb){setTimeout(()=>{try{cb({incoming:[],friends:[]});}catch(e){}},0);return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
  const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});};
const launch=async(name,o)=>{const b=await L.launch({geo:'kunal761',name:'g599-'+name,store:o.store});await b.ctx.addInitScript(STUB,{docs:o.docs||{},who:o.who||''});await b.open();return b;};
const ev=(b,f,a)=>b.page.evaluate(f,a).catch(()=>null);
const till=async(b,f,ms)=>{const end=Date.now()+ms;for(;;){let r=null;try{r=await f();}catch(e){}if(r||Date.now()>end)return r;await b.settle(200);}};
const LS=(b)=>ev(b,()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k);}return o;}),DOC=async(b,who)=>((P(await ev(b,()=>sessionStorage.getItem('g599docs')))||{})[who])||null,OPENS=(b)=>ev(b,()=>+sessionStorage.getItem('g599opens')||0);
const landed=(b)=>till(b,()=>ev(b,()=>!!window.__ctSyncPulled),9000),drawn=(b)=>till(b,()=>ev(b,()=>!!document.querySelector('[data-ct="home-menu"]')),20000);
const click=(b,sel,re)=>ev(b,([sel,s])=>{const re=s?new RegExp(s):null;const e=[...document.querySelectorAll(sel)].filter(x=>x.getBoundingClientRect().width>1&&(!re||re.test((x.innerText||'').replace(/\s+/g,' ').trim()))).pop();if(!e)return false;e.click();return true;},[sel,re||'']);
const signed=(b)=>ev(b,()=>{const x=[...document.querySelectorAll('button')].find(x=>/^(Sign in|Account)$/.test(x.title||''));return x?x.title:null;});
const shut=async(b)=>{await ev(b,()=>{const e=[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width>1&&/^(Close|\u2715)$/.test((x.getAttribute('aria-label')||x.innerText||'').trim())).pop();if(e)e.click();});await b.settle(450);};
const account=async(b)=>{await b.home();await ev(b,()=>{const x=[...document.querySelectorAll('button')].find(x=>/^(Sign in|Account)$/.test(x.title||'')&&x.getBoundingClientRect().width>1);if(x)x.click();});await b.settle(700);};
// Sign out by its own sheet; keep: the box is taken off first, so his data stays on the phone
const signOut=async(b,keep)=>{const n0=await OPENS(b);await account(b);const a=await click(b,'[data-ct="acct-signout"]');await b.settle(450);if(keep){await click(b,'[data-ct="acct-signout-wipe"]');await b.settle(300);}const go=await click(b,'[data-ct="acct-signout-go"]');
  await till(b,async()=>keep?(await signed(b))==='Sign in':(await OPENS(b))>n0,12000);await drawn(b);await b.settle(900);if(keep)await shut(b);return !!a&&!!go&&(await signed(b))==='Sign in';};
const signIn=async(b,who,reloads)=>{const n0=await OPENS(b);await ev(b,(w)=>sessionStorage.setItem('g599next',JSON.stringify(w)),who);await account(b);const s=await click(b,'button','Sign in with Google');if(reloads)await till(b,async()=>(await OPENS(b))>n0,9000);await drawn(b);const l=await landed(b);await b.settle(4800);   /* what follows a sign-in is over: the colours after 0.8 s, the puzzles 1 s, the looks 1.5 s, a backup 2.5 s */await shut(b);return !!s&&!!l&&(await signed(b))==='Account';};
// which of A's things an account, or a phone, holds
const ofA=(d)=>!d?[]:[...SIX.filter(k=>(d.ctProgress||{})[k]===LOOK[k]).map(k=>k.slice(3)),...(d.theme===A_THEME?['colours']:[]),...(d.skin===A_SKIN?['style']:[]),...((d.hintprefs||{})[HINT]!==undefined?['hint choices']:[]),...(d.coachfree===3?['three looks']:[])];
const phoneOfA=(s)=>[...SIX.filter(k=>s[k]===LOOK[k]).map(k=>k.slice(3)),...(s.ct_theme===String(A_THEME)?['colours']:[]),...(s.ct_skin===String(A_SKIN)?['style']:[]),...((P(s.ct_hintprefs)||{})[HINT]!==undefined?['hint choices']:[])];
const show=(d)=>d?SIX.map(k=>k.slice(3)+' '+((d.ctProgress||{})[k]===undefined?'-':(d.ctProgress||{})[k])).join(', ')+', colours '+(d.theme===undefined?'-':d.theme)+', style '+(d.skin===undefined?'-':d.skin)+', looks '+(d.coachfree===undefined?'-':d.coachfree):'no document';
const errs=(b,T)=>L.say(b.errs.length===0,T+'TC-AC20z zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
// A is signed in and signs out; then what stands on the phone
const partA=async(name,T,docs,keep)=>{const b=await launch(name,{store:A_STORE,docs:{'u-a':A_DOC,...docs},who:'u-a'});const l=await landed(b);await b.settle(2600);const d=await DOC(b,'u-a'),s0=await LS(b)||{},out=await signOut(b,keep),s=await LS(b)||{};
  L.say(!!l&&ofA(d).length===10&&phoneOfA(s0).length===9&&out,T+'TC-AC20b PRECONDITION player A is signed in with his settings, all in his account ('+ofA(d).length+' of 10), and signs out by the sheet'+(keep?', keeping his data on the phone':'')+' ('+(out?'signed out':'NOT signed out')+')',{l,a:ofA(d),p:phoneOfA(s0)});
  if(!keep)L.say(out&&phoneOfA(s).length===8&&!phoneOfA(s).includes('hint choices')&&!/Scotch Game/.test(s.ct_learnprog||''),T+'TC-AC20c while nobody is signed in the phone looks and sounds as he left it ('+(phoneOfA(s).join(', ')||'nothing of it')+'), and his data is gone from it, his hint choices too',{p:phoneOfA(s),lp:s.ct_learnprog});return b;};
// Home's line to the Coach: its end is "open" or PRO
const LINE=(b)=>ev(b,()=>{const e=[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width>1&&/Your coach: today's plan/.test(x.textContent||'')).pop();if(!e)return null;const t=(e.innerText||'').replace(/\s+/g,' ').trim();return /PRO$/.test(t)?'PRO':/open$/.test(t)?'open':t;});
L.run(async()=>{
  if(on('node')){let E=null,why='';try{E=require('../engine-extract.js');}catch(e){why=String(e.message||e).slice(0,200);}const src=fs.readFileSync(SRC,'utf8'),sync=((/const SYNC_KEYS=\[([^\]]*)\]/.exec(src)||[])[1]||'').match(/ct_[A-Za-z0-9_]+/g)||[];
    const top={ct_theme:'theme',ct_skin:'skin',ct_hintprefs:'hintprefs',ct_coachfree:'coachfree'},ph=(E&&E.KEEP_PHONE)||[],his=(E&&E.KEEP_HIS)||[],keep=E&&E.CT_WIPE_KEEP?[...E.CT_WIPE_KEEP]:[],acct=(k)=>sync.includes(k)||!!top[k];
    const both=ph.filter(k=>his.includes(k)),none=keep.filter(k=>!ph.includes(k)&&!his.includes(k)),wrong=keep.filter(k=>acct(k)!==his.includes(k)),sent=Object.values(top).every(f=>new RegExp('\\b'+f+':').test(src)||new RegExp('o\\.'+f+'=').test(src));
    L.say(sync.length>=30&&sent&&keep.length>=20&&ph.length>=10&&his.length>=8&&both.length===0&&none.length===0&&wrong.length===0,'node TC-AC20a what a cleared phone keeps is one list of two kinds: '+ph.length+' names are the phone\'s own, '+his.length+' a player\'s ('+(his.map(k=>k.slice(3)).join(' ')||'no such list')+'), and a player\'s are exactly the kept ones an account has too (of neither kind: '+(none.join(' ')||'none')+'; of both: '+(both.join(' ')||'none')+'; of the wrong kind: '+(wrong.join(' ')||'none')+')',{sync:sync.length,sent,keep:keep.length,why});}
  // ════════ B never changed a setting ════════
  if(on('never')){const T='never ',b=await partA('never',T,{'u-b':B_DOC});const ok=await signIn(b,'u-b'),d=await DOC(b,'u-b'),s=await LS(b)||{};
    L.say(ok&&!!d&&/Vienna Game/.test(d.ctProgress.ct_learnprog||'')&&ofA(d).length===0,T+'TC-AC20d player B signs in on the same phone: nothing of A\'s is in his account (A\'s in it: '+(ofA(d).join(', ')||'none')+'; it holds: '+show(d)+')',{ok,a:ofA(d)});
    L.say(ok&&phoneOfA(s).length===0&&SIX.every(k=>s[k]===FRESH[k])&&s.ct_theme==='0',T+'TC-AC20e and on this phone he sees his own settings, not A\'s (A\'s still here: '+(phoneOfA(s).join(', ')||'none')+')',{s:SIX.map(k=>[k,s[k]]),theme:s.ct_theme});
    errs(b,T);await b.close();
    const c=await launch('never-own',{store:{...BASE,ct_owner:'u-b',ct_learnprog:lpB,ct_syncmeta:{t:{ct_learnprog:T0},s:{}}},docs:{'u-b':d||{}},who:'u-b'});await landed(c);await c.settle(3000);const o=await LS(c)||{},d2=await DOC(c,'u-b');
    L.say(phoneOfA(o).length===0&&ofA(d2).length===0&&/Vienna Game/.test(o.ct_learnprog||''),T+'TC-AC20f his own phone, where he never touched a setting, has nothing of A\'s at its next opening (A\'s there: '+(phoneOfA(o).join(', ')||'none')+')',{o:SIX.map(k=>[k,o[k]]),theme:o.ct_theme});errs(c,T);await c.close();}
  // ════════ B once set two himself ════════
  if(on('his')){const T='his ',b=await partA('his',T,{'u-b':B_HIS});const ok=await signIn(b,'u-b'),d=await DOC(b,'u-b'),s=await LS(b)||{};
    L.say(ok&&!!d&&d.ctProgress.ct_sound==='1'&&d.ctProgress.ct_pieceSet==='chessnut'&&s.ct_sound==='1'&&s.ct_pieceSet==='chessnut'&&ofA(d).length===0&&phoneOfA(s).length===0,T+'TC-AC20g the sound and the pieces he once set himself stand, here (sound '+s.ct_sound+', pieces '+s.ct_pieceSet+') and in his account, and none of the other settings is A\'s (in the account: '+(ofA(d).join(', ')||'none')+'; here: '+(phoneOfA(s).join(', ')||'none')+')',{ok,d:show(d)});
    errs(b,T);await b.close();}
  // ════════ B's account is a new one ════════
  if(on('new')){const T='new ',b=await partA('new',T,{});const ok=await signIn(b,'u-b'),d=await DOC(b,'u-b'),s=await LS(b)||{};
    L.say(ok&&!!d&&!!d.ctProgress&&ofA(d).length===0&&phoneOfA(s).length===8,T+'TC-AC20h player B\'s first sign-in ever: his new account is made and nothing of A\'s is in it (A\'s in it: '+(ofA(d).join(', ')||'none')+'; it holds: '+show(d)+'), and the phone keeps the look it had',{ok,p:phoneOfA(s)});
    const row=async()=>{await b.home();await click(b,'[data-ct="home-menu"]');await b.settle(500);const t=await click(b,'[data-ct="menu-sheet"] button','^Sound');await b.settle(300);await shut(b);return t;},has=async(f,ms)=>!!(await till(b,async()=>{const x=await DOC(b,'u-b');return x&&f(x);},ms||9000)),tm=(x,k)=>+((P((x.ctProgress||{}).ct_syncmeta)||{t:{}}).t||{})[k]||0;
    const t1=Date.now(),r1=await row(),a1=await has(x=>x.ctProgress.ct_sound==='1'&&tm(x,'ct_sound')>=t1-5000),r2=await row(),a2=await has(x=>x.ctProgress.ct_sound==='0'&&tm(x,'ct_sound')>=t1-5000);
    const pick=async(i)=>{await b.home();await click(b,'[data-ct="home-look"]');await b.settle(600);const t=await ev(b,(i)=>{const e=[...document.querySelectorAll('[data-ct="look-colours"] button')][i];if(!e)return false;e.click();return true;},i);await b.settle(400);await shut(b);return t;};
    const p1=await pick(6),a3=await has(x=>x.theme===6),p2=await pick(A_THEME),a4=await has(x=>x.theme===A_THEME),e=await DOC(b,'u-b');
    L.say(!!r1&&a1&&!!r2&&a2&&!!p1&&a3&&!!p2&&a4&&ofA(e).filter(x=>x!=='sound'&&x!=='colours').length===0,T+'TC-AC20i what he changes himself goes into his account: the sound on ('+(a1?'there':'NOT there')+'), off again as A had left it ('+(a2?'there':'NOT there')+'), another colour ('+(a3?'there':'NOT there')+') and A\'s own colour, picked by him ('+(a4?'there':'NOT there')+'); and with them nothing he did not choose ('+(ofA(e).filter(x=>x!=='sound'&&x!=='colours').join(', ')||'nothing')+')',{r1,r2,p1,p2,e:show(e)});
    errs(b,T);await b.close();}
  // ════════ A keeps his data on the phone; B's sign-in clears it ════════
  if(on('kept')){const T='kept ',b=await partA('kept',T,{'u-b':B_DOC},true);const ok=await signIn(b,'u-b',true),d=await DOC(b,'u-b'),s=await LS(b)||{};
    L.say(ok&&!!d&&ofA(d).length===0&&phoneOfA(s).length===0&&!/Scotch Game/.test((d.ctProgress||{}).ct_learnprog||'')&&/Vienna Game/.test(s.ct_learnprog||''),T+'TC-AC20j player A left his data on the phone; B\'s sign-in clears it, and nothing of A\'s is in his account (A\'s in it: '+(ofA(d).join(', ')||'none')+') or in front of him here ('+(phoneOfA(s).join(', ')||'none')+')',{ok,d:show(d),lp:s.ct_learnprog});
    errs(b,T);await b.close();}
  // ════════ the free looks at the Coach ════════
  if(on('looks')){const T='looks ',b=await partA('looks',T,{'u-b':B_DOC});await b.home();await b.settle(4500);const l0=await LINE(b);const ok=await signIn(b,'u-b');await b.home();await b.settle(1500);const d=await DOC(b,'u-b'),l1=await LINE(b);
    const tap=await click(b,'button','Your coach: today');await b.settle(900);const look=await ev(b,()=>{const m=/Free look \d of \d/.exec((document.body.innerText||'').replace(/\s+/g,' '));return m?m[0]:null;}),one=await till(b,async()=>((await DOC(b,'u-b'))||{}).coachfree===1,7000),d1=await DOC(b,'u-b');
    L.say(ok&&l0==='PRO'&&!!d&&!d.coachfree&&l1==='open'&&!!tap&&look==='Free look 1 of 3'&&!!one,T+'TC-AC20k signed out the used looks show ('+l0+'); player B\'s account is not charged with A\'s three ('+((d||{}).coachfree||0)+'), Home offers him the Coach ('+l1+'), it opens as "'+look+'", and his account then holds '+((d1||{}).coachfree||0),{ok,l0,l1,look});
    await b.open();await drawn(b);await landed(b);await b.settle(1800);const l2=await LINE(b),out=await signOut(b);await b.home();await b.settle(4500);const l3=await LINE(b);
    L.say(l2==='open'&&out&&l3==='PRO',T+'TC-AC20l opened again it is still his count ('+l2+'); signed out, the cleared phone hands nobody three more ('+l3+')',{l2,l3});errs(b,T);await b.close();}
  // ════════ A comes back ════════
  if(on('back')){const T='back ',b=await partA('back',T,{});const ok=await signIn(b,'u-a'),d=await DOC(b,'u-a'),s=await LS(b)||{};await b.home();await b.settle(1500);const l=await LINE(b);
    L.say(ok&&ofA(d).length===10&&phoneOfA(s).length===9&&/Scotch Game/.test(s.ct_learnprog||'')&&l==='PRO',T+'TC-AC20m player A signs in again: his settings are here ('+phoneOfA(s).length+' of 9, his hint choices back from the account) and in his account as they were ('+ofA(d).length+' of 10), and his three looks are used ('+l+')',{ok,d:show(d),p:phoneOfA(s)});errs(b,T);await b.close();}
  // ════════ a hint choice the account does not have yet ════════
  if(on('hint')){const T='hint ',b=await launch('hint',{store:{...A_STORE,ct_lastlesson:'3'},docs:{'u-a':A_DOC},who:'u-a'});await landed(b);await b.settle(2600);await ev(b,()=>sessionStorage.setItem('g599off','true'));
    await b.home();await click(b,'[data-ct="home-today"]');await b.settle(1200);await click(b,'button','^Watch the moves');await b.settle(500);await click(b,'[data-ct="lesson-try"]');await b.settle(900);const sw=await click(b,'[data-ct="lesson-hints"]');await b.settle(1600);
    const his=P((await LS(b)||{}).ct_hintprefs)||{},les=Object.keys(his).find(k=>k!==HINT),d0=await DOC(b,'u-a');await click(b,'[data-ct="lesson-close"]');await b.settle(600);
    await account(b);await click(b,'[data-ct="acct-signout"]');await b.settle(450);await click(b,'[data-ct="acct-signout-go"]');const asks=await till(b,()=>ev(b,()=>{const e=document.querySelector('[data-ct="acct-signout-unsent"]');return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;}),9000),in1=await signed(b),kept=(P((await LS(b)||{}).ct_hintprefs)||{})[les];await shut(b);
    await ev(b,()=>sessionStorage.removeItem('g599off'));const out=await signOut(b),gone=(await LS(b)||{}).ct_hintprefs,d1=await DOC(b,'u-a'),ok=await signIn(b,'u-a'),back=P((await LS(b)||{}).ct_hintprefs)||{};
    L.say(!!sw&&!!les&&(d0.hintprefs||{})[les]===undefined&&/cannot be reached/.test(asks||'')&&in1==='Account'&&kept===his[les]&&out&&!/true|false/.test(gone||'')&&(d1.hintprefs||{})[les]===his[les]&&ok&&back[les]===his[les]&&back[HINT]===true,T+'TC-AC20o a hint choice made in a lesson ('+les+': '+his[les]+') while the account cannot be reached: Sign out says so ("'+(asks||'nothing').slice(0,60)+'") and clears nothing; with the account back it is sent first ('+((d1.hintprefs||{})[les]===undefined?'NOT there':'there')+') and is here again when he signs in ('+(back[les]===undefined?'NOT here':'here')+')',{sw,les,asks,in1,out,gone,ok});errs(b,T);await b.close();}
  // ════════ THE CONTROL: a guest's own ════════
  if(on('guest')){const T='guest ',st={...A_STORE,ct_coachfree:'2',ct_skin:'1'};delete st.ct_owner;const b=await launch('guest',{store:st,docs:{},who:''});await drawn(b);await b.settle(900);const ok=await signIn(b,'u-b'),d=await DOC(b,'u-b'),six=SIX.filter(k=>((d||{}).ctProgress||{})[k]===LOOK[k]);
    L.say(ok&&!!d&&six.length===6&&d.theme===A_THEME&&(d.hintprefs||{})[HINT]===true&&d.coachfree===2&&/Scotch Game/.test(d.ctProgress.ct_learnprog||''),T+'TC-AC20n THE CONTROL on a phone nobody has signed out of, what a guest chose and used is his: it goes into the account he makes ('+six.length+' of 6 settings, colours '+((d||{}).theme)+', '+((d||{}).coachfree||0)+' looks)',{ok,d:show(d)});errs(b,T);await b.close();}
},'599-the-next-player-on-a-shared-phone-starts-with-his-own');
