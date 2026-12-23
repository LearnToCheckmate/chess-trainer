'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; nothing here asks the engine for a verdict.
// gates/regress/351-mistakes-drill-by-type.js - THE MISTAKES DRILL PRACTISES ONE TYPE AT A TIME, AND EACH TYPE KEEPS UP TO ITS OWN NUMBER OF SAVED
// CARDS. TC-R555ty1..TC-R555ty8.
// WHY [#555 B2, jobs/saved-mistakes-grouped-by-type-the-cards-first-need-a-type-2026-12-01, step 2; his q25 answer C, both]: step 1 (gate 347)
// gave every saved card a type from nine. (1) the drill gets a row of the nine types in the room above the board, so he can practise one type;
// (2) each type keeps up to its own number (MISTAKE_TYPE_CAP), the numbers add up to the 300 the list holds, and inside a type the rule stays
// practised first, then oldest. A card with no type yet counts against no type, only the total.
// WHAT IT READS: chess.jsx through gates/engine-extract.js (the shipped capMistakes, MISTAKE_TYPE_CAP, MISTAKES_CAP, MISTAKE_TYPES), and the
// bundle under test (CT_APP) at kunal761, 320x568 and the Home Screen app (L.HOME_SCREEN_APP), the drill entered from Review as gate 123 does.
//  TC-R555ty1 DENOMINATOR the nine types are listed and each has a number; the numbers add up to MISTAKES_CAP (300).
//  TC-R555ty2 one type over its number loses its practised cards first, then its oldest, down to its number; every other type and every card
//             with no type is kept whole; the newest of the type is kept.
//  TC-R555ty3 an old store: 300 cards with no type are returned whole (the same list); a pool of 300 typed cards loses exactly what each type
//             holds over its number and nothing else.
//  TC-R555ty4 IN THE APP, ON UPGRADE: a store of 130 typed material cards and 5 fork cards and 5 with no type is cut on load to 100 material,
//             the 5 fork and the 5 untyped kept (the store as written back).
//  TC-R555ty5 DENOMINATOR the drill is open with the type row: All, the types he has cards of, and one faded chip that counts the rest (RE-KEYED batch 18
//             DR9, his answer A on question 272: it was ten chips, the empty ones switched off), each 44 tall (at 320x568 the room's height), inside the
//             screen, in the room between the goal card and the board.
//  TC-R555ty6 the row costs the board nothing: its width and top are where gate 123 pins them (375 at 226; 320 at 188; 375 at 277 in the
//             Home Screen app).
//  TC-R555ty7 a tap on Fork deals the fork cards only (Card 1 of 1, the fork card's position on the board); Material deals the two material
//             cards; All deals the three again; a type with no card has no chip of its own (DR9).
//  TC-R555ty8 zero app errors.
// CONTROL-RECORD: 96cd4463 2026-12-10 total=38 red=27 scope=trial:c2a089aa2806 how=(run at f62a2d8d) #555 B2 job 38 step 2: the tree before the change (9633e840's chess.jsx, CT_SRC and CT_APP both on it) - no MISTAKE_TYPE_CAP and the old capMistakes (TC-R555ty1 both, ty2 two, ty3 the typed pool, ty4 the upgrade: 140 kept), and no type row in the drill (ty5 and ty7 at kunal761, 320x568 and the Home Screen app; ty6 and ty8 green); the change (trial 53f31283a202) 38/0
// CONTROL-RECORD: e4e18e25 2026-12-15 total=46 red=1 scope=trial:292011995a53 how=DR5 (batch 17 B4): the run head's own bundle, before the change (the row needs a 32 room) - TC-R555ty9's row line red with the goal card 51 lower (room 31, no pz-types); unpushed and every other line green; the fix trial 50a1ec6e9c01 46/0
// CONTROL-RECORD: 18fb88c1 2026-12-15 total=50 red=4 scope=trial:87db0b7453e2 how=batch 17 B4, DR5 after LY19: THE TREE BEFORE LY19 (f30eeaea's chess.jsx, the app board at 277) - TC-R555ty6 and TC-R555ty7 app (the board at 277, not 226), and block C's app precondition (room 82, not under 32) and its board line red; the run head's trial 322fdeac4c87 50/0
// CONTROL-RECORD: 18fb88c1 2026-12-15 total=50 red=9 scope=trial:dafcce73c910 how=batch 17 B4, DR5 after LY19: the run head's tree with DR5 undone (DRILL_TYPE_MIN 26 -> 32) - in the app geometry the row is gone (TC-R555ty5 DENOMINATOR and chip line, five TC-R555ty7 lines) and block C's row line red pushed and in the app
// CONTROL-RECORD: cbd0452a 2026-12-23 total=50 red=2 scope=trial:38a29408280e how=batch 18 B2 LY24 (his Desk 248 B) re-key, THE TREE BEFORE (the run head 5a9859a1's bundle): TC-R555ty6 and TC-R555ty7 red at se (the board 320 at 188, pinned 320 at 136 with the count row under the buttons), 48/2; the trial d43f59e2cc69 50/0
// SELECTOR-OPENED: drill-count reading=fallback B6 batch 17: the counter is read through drill-counter or this hook; with neither, m is null and TC-R555ty7's counts are red
// SELECTOR-OPENED: pz-types reading=presence B6 batch 17: TC-R555ty5 needs the type row read through this hook inside the screen between the goal and the board
// SELECTOR-OPENED: pz-type reading=presence B6 batch 17: TC-R555ty5 needs ten chips read through this hook, 44 tall, and TC-R555ty7 taps them by it
// KNOW ITS LIMIT: three hand-made cards; the type of a real card is gate 347's. A larger text size on a short phone, where the room is under 32
// and the row gives way, is not driven here.
const L=require('../lib');const E=require('../engine-extract');
L.note('chess.jsx read through engine-extract: md5 '+E.SOURCE_MD5);
// ── A: the cap, in node ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
{const T=E.MISTAKE_TYPES||[],Q=E.MISTAKE_TYPE_CAP||{};const sum=T.reduce((a,t)=>a+(Q[t]||0),0);
  L.say(T.length===9&&T.every(t=>Q[t]>=1),'TC-R555ty1 DENOMINATOR the nine types each have a number: '+T.map(t=>t+' '+Q[t]).join(', '),Q);
  L.say(sum===E.MISTAKES_CAP&&E.MISTAKES_CAP===300,'TC-R555ty1 the numbers add up to the list\'s 300 ('+sum+' of '+E.MISTAKES_CAP+')');
  const mk=(t,i,p)=>Object.assign({fen:'p'+i,uci:'a1a2',ts:i},t?{type:t,typeV:E.MISTAKE_TYPES_V}:{},p?{practisedAt:1}:{});   /* DR1 (batch 17): typed by the shipped version (2 since the 'defense' key); a version-1 card is re-keyed on load before any cap reads it */
  const q=Q.material||100;
  // newest first: index 0 is the newest. q+30 material, every 5th practised; 6 fork; 4 untyped
  const L1=[];for(let i=0;i<q+30;i++)L1.push(mk('material',i,i%5===2));for(let i=0;i<6;i++)L1.push(mk('fork',500+i));for(let i=0;i<4;i++)L1.push(mk(null,600+i));
  const o=E.capMistakes(L1,E.MISTAKES_CAP);const mat=o.filter(c=>c.type==='material');const prN=L1.filter(c=>c.type==='material'&&c.practisedAt).length;
  const unprKept=mat.filter(c=>!c.practisedAt).length;const unprAll=L1.filter(c=>c.type==='material'&&!c.practisedAt).length;
  L.say(mat.length===q,'TC-R555ty2 material over its number ('+(q+30)+') is cut to '+q+': '+mat.length);
  L.say(prN>=30?mat.every(c=>!c.practisedAt)&&unprKept===Math.min(q,unprAll):(mat.filter(c=>c.practisedAt).length===0&&unprKept===unprAll-((q+30-prN)-q)),'TC-R555ty2 its practised cards go first ('+prN+' practised; '+mat.filter(c=>c.practisedAt).length+' practised kept, '+unprKept+' of '+unprAll+' unpractised kept)');
  const keptIdx=mat.map(c=>c.ts);const dropped=L1.filter(c=>c.type==='material'&&!c.practisedAt&&!keptIdx.includes(c.ts)).map(c=>c.ts);
  L.say(dropped.every(d=>keptIdx.every(k=>k<d))&&keptIdx.includes(0),'TC-R555ty2 then its oldest: every unpractised card dropped is older than every one kept, and the newest is kept (dropped '+dropped.join(',')+')');
  L.say(o.filter(c=>c.type==='fork').length===6&&o.filter(c=>!c.type).length===4,'TC-R555ty2 every other type and every card with no type is kept whole (fork '+o.filter(c=>c.type==='fork').length+' of 6, untyped '+o.filter(c=>!c.type).length+' of 4)');
  const L2=[];for(let i=0;i<300;i++)L2.push(mk(null,i));const o2=E.capMistakes(L2,E.MISTAKES_CAP);
  L.say(o2===L2&&o2.length===300,'TC-R555ty3 an old store of 300 cards with no type is kept whole, the same list ('+o2.length+')');
  const L3=[];for(let i=0;i<200;i++)L3.push(mk('material',i));for(let i=0;i<100;i++)L3.push(mk('quiet',1000+i));const o3=E.capMistakes(L3,E.MISTAKES_CAP);
  L.say(o3.filter(c=>c.type==='material').length===Q.material&&o3.filter(c=>c.type==='quiet').length===Q.quiet&&o3.length===Q.material+Q.quiet,'TC-R555ty3 a full typed pool (200 material, 100 quiet) loses exactly each type\'s excess: '+o3.length+' left (material '+o3.filter(c=>c.type==='material').length+', quiet '+o3.filter(c=>c.type==='quiet').length+')');}
// ── B: the app ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const FENS=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1','4k3/8/8/8/8/8/3Q4/4K3 w - - 0 1'];const UCIS=['b2b7','c2c7','d2d7'];const TY=['material','fork','material'];
const rows=FENS.map((f,i)=>({fen:f,uci:UCIS[i],label:'Blunder',played:'Kd1',ts:1791000000000+(3-i)*1000,last:null,why:'w',hint:'h',wc:{g:'Blunder',drop:25},type:TY[i],typeV:1}));
const GEO={kunal761:{geo:'kunal761'},se:{geo:'se'},app:L.HOME_SCREEN_APP};
const BOARD={kunal761:{w:375,t:226},se:{w:320,t:136} /* RE-PINNED batch 18 LY24 (his Desk 248 B): 188 -> 136, the count row under the buttons; measured on trial 56829a66ab0c */,app:{w:375,t:226}};   /* batch 17 B4 (DR5 re-measured after LY19, 7147307c): the Home Screen app's board is at 226 from the screen top now (it was 277, 226 plus the 51 inset) - gate 123 and 344 pin the same */
const read=(b)=>b.page.evaluate(()=>{const R=(e)=>{if(!e)return null;const q=e.getBoundingClientRect();return {t:+q.top.toFixed(1),b:+q.bottom.toFixed(1),l:+q.left.toFixed(1),r:+q.right.toFixed(1),h:+q.height.toFixed(1),w:+q.width.toFixed(1)};};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).sort((a,c)=>c.getBoundingClientRect().width-a.getBoundingClientRect().width)[0];
  const pos=g?[...g.children].slice(0,64).map(k=>{const im=k.querySelector('img');return im?'x':'.';}).join(''):null;
  const ctr=document.querySelector('[data-ct="drill-counter"],[data-ct="drill-count"]');
  const row=document.querySelector('[data-ct="pz-types"]');const nn=[...document.querySelectorAll('span')].map(e=>/^(\d+) more: none yet$/.exec((e.textContent||'').trim())).find(Boolean);
  return {board:R(g),pos,top:R(document.querySelector('[data-ct="pz-top"]')),row:R(row),rowScrolls:row?row.scrollWidth>row.clientWidth:null,none:nn?+nn[1]:0,vw:innerWidth,vh:innerHeight,
    chips:[...document.querySelectorAll('[data-ct="pz-type"]')].map(e=>({t:e.getAttribute('data-type'),n:+e.getAttribute('data-n'),on:e.getAttribute('aria-pressed')==='true',dis:e.disabled,box:R(e)})),
    m:ctr?+ctr.getAttribute('data-m')||(ctr.getAttribute('data-ct')==='drill-count'?1:null):null,n:ctr?+ctr.getAttribute('data-n'):null};});
L.run(async()=>{
  // B1: upgrade - the load path caps per type (and the store is written back)
  {const many=[];for(let i=0;i<130;i++)many.push({fen:'4k3/8/8/8/8/'+((i%8)?(i%8)+'P'+(7-i%8):'P7')+'/8/'+(['K7','1K6','2K5','3K4','4K3','5K2','6K1','7K'][Math.floor(i/8)%8])+' w - - 0 '+(1+i),uci:'a1a2',label:'Blunder',played:'Kd1',ts:1791000000000-i*1000,last:null,wc:{g:'Blunder',drop:25},type:'material',typeV:1});
    for(let i=0;i<5;i++)many.push({fen:('4k3/8/8/8/8/8/'+i+'Q'+(7-i)+'/4K3 w - - 0 1').replace('/0Q','/Q'),uci:'a1a2',label:'Blunder',played:'Kd1',ts:1790000000000-i,last:null,wc:{g:'Blunder',drop:25},type:'fork',typeV:1});
    for(let i=0;i<5;i++)many.push({fen:('3k4/8/8/8/8/8/'+i+'R'+(7-i)+'/4K3 w - - 0 1').replace('/0R','/R'),uci:'a1a2',label:'Blunder',played:'Kd1',ts:1789000000000-i,last:null,wc:{g:'Blunder',drop:25}});
    const b=await L.launch({geo:'kunal761',name:'g991ty-up',store:{ct_pool:'3',ct_mymistakes:many}});await b.open();await b.settle(1500);
    const st=await b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_mymistakes')||'[]');}catch(e){return [];}});
    const mat=st.filter(c=>c.type==='material'),frk=st.filter(c=>c.type==='fork'),unt=st.filter(c=>c.typeV!==E.MISTAKE_TYPES_V||!c.type);   /* DR1 (batch 17): the version the shipped code stamps (2 since the 'defense' key; the seeds above are stored as version 1 and re-keyed on load) */
    L.say(many.length===140&&mat.length===100&&frk.length===5&&st.filter(c=>c.fen&&c.fen.startsWith('3k4')).length===5&&mat.every(c=>many.indexOf(many.find(x=>x.fen===c.fen))<100),'TC-R555ty4 on upgrade a store of 130 material, 5 fork and 5 untyped is cut on load to 100 material (the newest 100) and the 10 others kept: '+st.length+' in the store (material '+mat.length+', fork '+frk.length+', untyped or typed since '+unt.length+')',{n:st.length});
    L.say(b.errs.length===0,'TC-R555ty8 upgrade launch: zero app errors',b.errs.slice(0,3));await b.close();}
  for(const geo of ['kunal761','se','app']){const G=GEO[geo];
    const b=await L.launch(L.geoOpts(Object.assign({},G,{name:'g991ty-'+geo,store:Object.assign({},G.store||{},{ct_mymistakes:rows,ct_pool:'3'})})));await b.open();let ok=true;
    try{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1200);}catch(e){ok=false;L.note(geo+': drill not reached: '+String(e).slice(0,120));}
    const r=await read(b);const ch=r.chips;
    L.say(ok&&ch.length===3&&r.none===7&&!!r.row /* RE-KEYED DR9: was ten chips */,'TC-R555ty5 DENOMINATOR '+geo+': the drill is open with the type row - '+ch.length+' chips ('+ch.map(c=>c.t+' '+c.n+(c.on?'*':'')+(c.dis?' off':'')).join(', ')+') and a faded one for the other '+r.none);
    L.say(ch.length===3&&ch.every(c=>c.box&&c.box.h>=(geo==='se'?26:44)&&(geo!=='se'||Math.abs(c.box.h-r.row.h)<=0.5) /* RE-KEYED batch 18 LY24 (his Desk 248 B): at 320x568 the row has the room the one-line task leaves (38), so its chips are the room's height, 26 to 44; DR9: 44 in the Home Screen app too */)&&!!r.row&&r.row.l>=-0.5&&r.row.r<=r.vw+0.5&&!!r.top&&!!r.board&&r.row.t>=r.top.b-0.5&&r.row.b<=r.board.t+0.5,'TC-R555ty5 '+geo+': each chip is '+(geo==='se'?'the room\'s height ('+(r.row&&r.row.h)+', 26 to 44: DR5)':'44')+' tall, the row is inside the screen, between the goal card (ends '+(r.top&&r.top.b)+') and the board (from '+(r.board&&r.board.t)+'): row '+(r.row&&(r.row.t+'..'+r.row.b+' x '+r.row.l+'..'+r.row.r)));
    const B0=BOARD[geo];
    L.say(!!r.board&&Math.abs(r.board.w-B0.w)<=0.5&&Math.abs(r.board.t-B0.t)<=0.5,'TC-R555ty6 '+geo+': the board is '+(r.board&&(r.board.w+' at '+r.board.t))+', where gate 123 pins it ('+B0.w+' at '+B0.t+')');
    const all0=ch.find(c=>c.t==='all');
    L.say(!!all0&&all0.on&&all0.n===3&&r.m===3,'TC-R555ty7 '+geo+': it opens on All, 3 cards ('+(all0&&all0.n)+', the counter '+r.m+')');
    const tap=async(t)=>{try{await b.page.locator('[data-ct="pz-type"][data-type="'+t+'"]').click({timeout:4000});await b.settle(1100);}catch(e){L.note(geo+' tap '+t+': '+String(e).slice(0,100));}return read(b);};
    const f=await tap('fork');
    L.say(f.m===1&&(f.chips.find(c=>c.t==='fork')||{}).on&&f.pos!==r.pos&&!!f.board&&Math.abs(f.board.w-B0.w)<=0.5&&Math.abs(f.board.t-B0.t)<=0.5,'TC-R555ty7 '+geo+': Fork deals the fork card only (the counter '+f.m+', the board changed '+(f.pos!==r.pos)+', the board '+(f.board&&(f.board.w+' at '+f.board.t))+')');
    const mt=await tap('material');
    L.say(mt.m===2&&(mt.chips.find(c=>c.t==='material')||{}).on&&mt.pos===r.pos,'TC-R555ty7 '+geo+': Material deals the two material cards from the first (the counter '+mt.m+', the first card\'s position '+(mt.pos===r.pos)+')');
    const al=await tap('all');
    L.say(al.m===3&&(al.chips.find(c=>c.t==='all')||{}).on,'TC-R555ty7 '+geo+': All deals the three again (the counter '+al.m+')');
    const z=al.chips.filter(c=>c.n===0);
    L.say(z.length===0&&al.none===7 /* RE-KEYED DR9: were seven chips switched off */,'TC-R555ty7 '+geo+': the seven types with no card have no chip of their own and are counted by the faded one ('+al.none+')');
    L.say(b.errs.length===0,'TC-R555ty8 '+geo+': zero app errors',b.errs.slice(0,3));await b.close();}
  // ── C: HIS STORE ON HIS PHONE'S ROOM [DR5, batch 17 B4; jobs/no-row-of-mistake-types-above-the-drill-board-on-his-phone-2026-12-15] ──────────────
  // His phone (recording B 1:48, gallery step BRD-7, the Home Screen app): "Practice your mistakes (Card 1 of 189)" and NO row of types; the board
  // at 226. The harness's Home Screen layout puts the drill board at 277, so the room between the goal card and the board reads 82 here; his board
  // sits 51 higher, which leaves about 31 - under the 32 the row needed, so it gave way. MEASURED on the run head's bundle 292011995a53 at kunal761
  // with the goal card pushed down 51 (his top inset, the board staying at 226): room 31, no pz-types; with the fix (DRILL_TYPE_MIN 26) the row is
  // 31 tall in it. The store is like his: TC-R555ty9's cards are the generated puzzles' positions saved by an older build - no type, no version.
  //  TC-R555ty9 PRECONDITION the drill opened on the old-format store (All counts the playable cards) and the room really is the small one (the
  //             push reached the layout: 45, and 31 before batch 18 DR9 took the goal card's spare padding; at kunal761 unpushed it is 96, 82 before).
  //  TC-R555ty9 the row is on screen in that room: All and the nine (each its chip, or counted by the faded one), each 44 tall (DR9; at least 26 before it), between the goal card
  //             and the board, inside the screen; the board stays 375 wide at 226.
  //  TC-R555ty9 and unpushed at kunal761 the same store draws the row at 44.
  //  [batch 17 B4, re-measured after LY19 (7147307c)]: the Home Screen app geometry now IS his phone's layout - the board at 226 under the 51
  //             inset, the room 31 with no push - so block C also runs there natively ('app'), and its row line is the same assertion read in his real setup.
  {const src=require('fs').readFileSync(require('path').join(__dirname,'..','..','chess.jsx'),'utf8');const _i=src.indexOf('const PZGEN_RAW=');
   const RAW=JSON.parse(src.slice(_i+16,src.indexOf('\n',_i)).replace(/;\s*$/,''));const old=[];
   for(const x of RAW){if(old.length>=189)break;try{const g=E.fromFEN(x.f);const m=E.findMoveBySAN(g,x.s[0]);if(!m)continue;old.push({fen:x.f,uci:'abcdefgh'[m.fc]+(8-m.fr)+'abcdefgh'[m.tc]+(8-m.tr),label:'Inaccuracy',played:'Qxd5+',ts:1791000000000+old.length,last:null,wc:{g:'Inaccuracy',drop:8}});}catch(e){}}
   for(const [GK,push] of [['kunal761',51],['kunal761',0],['app',0]]){const tag=(GK==='app'?'the Home Screen app (his real setup since LY19: the board at 226, the goal card under his 51 inset)':'kunal761')+(push?' with the goal card 51 lower (his phone: the board at 226 under his 51 inset)':'');
    const b=await L.launch(GK==='app'?L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name:'g991ty-old-app',store:Object.assign({},L.HOME_SCREEN_APP.store,{ct_pool:'3',ct_mymistakes:old})})):{geo:'kunal761',name:'g991ty-old-'+push,store:{ct_pool:'3',ct_mymistakes:old}});
    if(push)await b.page.addInitScript((px)=>{document.addEventListener('DOMContentLoaded',()=>{const st=document.createElement('style');st.textContent='[data-ct="pz-top"]{margin-top:'+px+'px!important}';document.head.appendChild(st);});},push);
    await b.open();let ok=true;
    try{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1500);}catch(e){ok=false;}
    const r=await read(b);const room=await b.page.evaluate(()=>{const e=document.querySelector('[data-ct="pz-above-board"]');return e?+e.getBoundingClientRect().height.toFixed(1):null;});
    const all0=r.chips.find(c=>c.t==='all');
    L.say(ok&&old.length===189&&r.m!=null&&r.m>100&&room!=null&&((push||GK==='app')?(room>=44&&room<=47):room>=60) /* RE-KEYED DR9: were under 32, and 44 or more */,'TC-R555ty9 PRECONDITION '+tag+': the drill is open on '+old.length+' old-format cards (no type; Card 1 of '+r.m+') and the room above the board is '+room+(push?' (31 before DR9)':''),{m:r.m,room});
    L.say(r.chips.length-1+r.none===9 /* RE-KEYED DR9 */&&!!all0&&all0.n===r.m&&!!r.row&&r.chips.every(c=>c.box&&c.box.h>=43.5&&c.box.h<=Math.min(44,room||0)+0.5)&&r.row.l>=-0.5&&r.row.r<=r.vw+0.5&&!!r.top&&!!r.board&&r.row.t>=r.top.b-0.5&&r.row.b<=r.board.t+0.5,
      'TC-R555ty9 '+tag+': the row of types is on screen between the goal card and the board - All '+(all0&&all0.n)+' and '+(r.chips.length-1)+' types, '+r.none+' in the faded chip, '+(r.chips[0]&&r.chips[0].box?r.chips[0].box.h:'-')+' tall',{row:r.row,top:r.top&&r.top.b,board:r.board&&r.board.t,chips:r.chips.map(c=>c.t+' '+c.n+' '+(c.box&&c.box.h))});
    L.say(!!r.board&&Math.abs(r.board.w-375)<=0.5&&Math.abs(r.board.t-226)<=0.5,'TC-R555ty9 '+tag+': the board stays 375 wide at 226 ('+(r.board&&(r.board.w+' at '+r.board.t))+')');
    L.say(b.errs.length===0,'TC-R555ty8 old store '+(GK==='app'?'app':(push?'pushed':'kunal761'))+': zero app errors',b.errs.slice(0,3));await b.close();}}
},'351-mistakes-drill-by-type');
