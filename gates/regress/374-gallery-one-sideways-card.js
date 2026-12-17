'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; the card reviews the Opera Game and nothing here reads an engine number.
// gates/regress/374-gallery-one-sideways-card.js - QA39, ONE GALLERY CARD TURNS THE PHONE: EVERY SIDEWAYS CHECK, THEN THE SAME SCREENS UPRIGHT.
//
// WHY [batch 17 QA39, seat B6; jobs/one-sideways-card-all-sideways-checks-then-all-upright-2026-12-15], his words 10:50am EST Tue 15 Dec 2026: "just
// record all of them in landscape once, and then I can flip the phone to portrait, and then you can run all of those again. I don't want to keep
// flipping the phone back and forth." Card 17 SDW asks once for sideways, plays the five checks that were sideways in cards 3, 4, 5, 10 and 11
// (RVW-7 the Review sentence, RVX-9 the Review row, DRL-2 the puzzle's Prev and Next, BRD-8 the drill board, PLY-5 the menu), asks once for
// upright and plays the same five upright. Those five steps left their cards.
//
// WHAT IT READS:
//   TC-QA39-a (node, chess.jsx or CT_SRC) the gallery list SC, read as text: the card SDW exists with its thirteen steps in this order, the
//             sideways instruction once (SDW-1) and the upright instruction once (SDW-7), five checks between each; and NO OTHER CARD - no
//             step caption and no card note outside SDW - says sideways, upright, landscape, portrait or "turn the phone". PRESENCE FIRST: the
//             list is read (at least sixteen other cards) before the absence is asserted.
//   TC-QA39-b (browser) Play all with ct_walkfrom '16' and ct_walkn '1' (chess.jsx _runAll's walk segment seam: card 17 alone), at kunal761
//             (upright) and w761h375 (sideways - what he holds for SDW-1..6): every step's caption shows in order with its words, and the
//             screen it names is on show under it (the Review move screen, the grade sheet's sentence, the puzzle's top row, the drill's row of
//             types, the menu sheet). The harness cannot turn a phone: each geometry checks that every step REACHES its screen.
//   TC-QA39-c the walk reaches RECORDING COMPLETE with the one card, and zero app errors.
// The drills are seeded as gate 362 seeds them (three legal cards a type), so Practice your mistakes has a card to show.
// RE-KEYED batch 17 QA44 (jobs/preview-gallery-two-record-buttons-and-a-card-for-every-look-he-owes-2026-12-15): the phone now turns ONCE BETWEEN TWO
// RECORDINGS, not inside a card. SDW is the sideways group's first card (its sideways half: SDW-1..6, then SDW-7 the end) and its upright half is the
// upright group's card SDU. TC-QA39-a reads the queue the app built (window.__ctGallery): SDW in group sw with its seven steps, SDU in group up with its
// five upright checks, and NO UPRIGHT-GROUP card asks him to turn the phone or says sideways or landscape. TC-QA39-b/c walk Record sideways with
// ct_walkn '1' (SDW alone).
// CONTROL-RECORD: 848e09e3 2026-12-15 total=62 red=54 scope=trial:292011995a53 how=QA39 THE SUBJECT REMOVED: today's bundle (16 cards, no SDW), CT_SRC the tree before (5ac4f1c5's chess.jsx) - TC-QA39-a red twice (no card SDW; 10 captions and notes outside SDW ask for a turn: DRL, PLY, RVW, BRD and RVX), and at both geometries every TC-QA39-b step line red (Play with ct_walkfrom 16 walks no card) and TC-QA39-c red (no RECORDING COMPLETE of card 17); the presence lines and zero errors green. Fix trial 614cdfb52505: 62/0
// CONTROL-RECORD: 99c28ec4 2026-12-16 total=7 red=6 scope=trial:bbb4c82964d0 how=QA44 (batch 17, B2), THE TREE BEFORE: f9a3dcaf's chess.jsx (one Play all button, the 15 Dec PASS steps, DSK/SPD/DSX in the queue, no window.__ctGallery) - red on TC-QA39-a (no __ctGallery: SDW is not the first sideways card, SDU absent) and on the SDW-1..7 walk from Record sideways (no such button)
const L=require('../lib');const fs=require('fs');const path=require('path');
const ROOT=path.join(__dirname,'..','..');
const vis=`const vis=(e)=>{if(!e)return false;const r=e.getBoundingClientRect();return r.width>1&&r.height>1&&getComputedStyle(e).visibility!=='hidden';};`;
const q=(sel)=>`(()=>{${vis}return [...document.querySelectorAll('${sel}')].some(vis);})()`;
const board=`(()=>[...document.querySelectorAll('div')].some(d=>/repeat\\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>100))()`;
const and=(...a)=>`(${a.join('&&')})`;
const txt=(re)=>`(()=>{const r=document.getElementById('root');if(!r)return false;const c=document.querySelector('[data-ct="rec-cap"]');const all=r.innerText||'';const cap=c&&r.contains(c)?(c.innerText||''):'';return ${re}.test(cap?all.split(cap).join(' '):all);})()`;
const revMoves=and(board,q('[data-ct="strip-row"]'));
const STEPS=[
 {id:'SDW-1',w:/^Sideways: the game is being reviewed \(about 45 seconds\)$/,chk:txt('/analy[sz]|engine|Loading/i')},
 {id:'SDW-2',w:/^Sideways, move 7 in Review: the sentence under the board shows both lines whole \(was RVW-7\)$/,chk:revMoves},
 {id:'SDW-3',w:/^Sideways, Review: the row steps one move back and on; Auto-play is in the \.\.\. sheet \(was RVX-9\)$/,chk:revMoves},
 {id:'SDW-4',w:/^Sideways, a puzzle: Prev and Next puzzle are clear of the bottom \(was DRL-2\)$/,chk:q('[data-ct="pz-top"]')},
 {id:'SDW-5',w:/^Sideways, Practice your mistakes: the board as big as it can be, no tab bar \(was BRD-8\)$/,chk:and(board,q('[data-ct="pz-types"],[data-ct="drill-next"]'))},
 {id:'SDW-6',w:/^Sideways, the menu: tap outside the sheet, it closes \(was PLY-5\)$/,chk:q('[data-ct="menu-sheet"]')},
 {id:'SDW-7',w:/^End of card$/},
];
// the gallery list as text: from 'const SC=[' to its closing '        ];'
function readSC(){const s=fs.readFileSync(process.env.CT_SRC||path.join(ROOT,'chess.jsx'),'utf8');const a=s.indexOf('        const SC=[');if(a<0)return null;const z=s.indexOf('\n        ];',a);if(z<0)return null;
  const t=s.slice(a,z);const cards=[];const re=/\n  \{id:"([A-Z]+)",c:"((?:[^"\\]|\\.)*)",l:"((?:[^"\\]|\\.)*)", n:"((?:[^"\\]|\\.)*)"/g;let m;const starts=[];
  while((m=re.exec(t)))starts.push({id:m[1],c:m[2],l:m[3],n:m[4],at:m.index});
  for(let i=0;i<starts.length;i++){const body=t.slice(starts[i].at,i+1<starts.length?starts[i+1].at:t.length);const steps=[];const sr=/\{at:(\d+),id:'([A-Z]+-\d+)',l:'((?:[^'\\]|\\.)*)'/g;let k;while((k=sr.exec(body)))steps.push({at:+k[1],id:k[2],l:k[3]});cards.push(Object.assign({},starts[i],{steps}));}
  return cards;}
const TURN=/sideways|upright|landscape|portrait|turn the phone/i;
// gate 362's drill seed: black king e8, a white queen on rank 2, the answer is the queen up its file
const SEED=['a','b','c'].map((f,i)=>{const fi='abcdefgh'.indexOf(f);const r2=(fi>0?String(fi):'')+'Q'+(7-fi>0?String(7-fi):'');return {fen:'4k3/8/8/8/8/8/'+r2+'/4K3 w - - 0 1',uci:f+'2'+f+'7'};});
const rows=(label)=>SEED.map((s,i)=>({fen:s.fen,uci:s.uci,label,played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the king (card '+(i+1)+')',hint:'look up the file (card '+(i+1)+')',wc:label==='Blunder'?{g:'Blunder',drop:25}:undefined}));
const STORE={ct_pool:'3',ct_walkfrom:'0',ct_walkn:'1',ct_mymistakes:rows('Blunder'),ct_mybrilliancies:rows('Brilliant'),ct_bril_reset_v1:'1',ct_bril_lib:'0'};
const CAP=(b)=>b.page.evaluate(()=>{const e=document.querySelector('[data-ct="rec-cap"]');if(!e)return null;const d=e.querySelectorAll(':scope > div');
  const head=d.length>=2?(d[d.length-2].innerText||''):'';const body=d.length>=1?(d[d.length-1].innerText||''):'';return {head:head.replace(/\s+/g,' ').trim(),body:body.replace(/\s+/g,' ').trim()};});
L.run(async()=>{
  // ── TC-QA39-a (QA44: the queue the app built) ──
  {const b=await L.launch(L.geoOpts({geo:'kunal761',name:'g374-a',store:STORE}));await b.open();await b.home();
    try{const gb=b.page.locator('button[title="Preview gallery (dev)"]');await gb.waitFor({state:'visible',timeout:8000});await gb.click();await b.settle(500);}catch(e){}
    const G=await b.page.evaluate(()=>window.__ctGallery||null);await b.close();
    const up=(G||[]).filter(c=>c.g==='up'),sw=(G||[]).filter(c=>c.g==='sw');const sdw=(G||[]).find(c=>c.id==='SDW'),sdu=(G||[]).find(c=>c.id==='SDU');
    L.say(!!G&&up.length>=16&&sw.length>=1,'TC-QA39-a PRECONDITION the gallery queue is read: '+(G?G.length:0)+' cards, '+up.length+' upright and '+sw.length+' sideways');
    L.say(!!sdw&&sdw.g==='sw'&&sw[0]&&sw[0].id==='SDW'&&JSON.stringify(sdw.steps.map(s=>s.id))===JSON.stringify(STEPS.map(s=>s.id)),'TC-QA39-a SDW is the sideways group\'s first card, with its seven steps in order ('+(sdw?sdw.g+': '+sdw.steps.map(s=>s.id).join(','):'none')+')');
    L.say(!!sdu&&sdu.g==='up'&&sdu.steps.filter(s=>/^Upright, /.test(s.l)).length===5,'TC-QA39-a SDU (SDW\'s upright half) is in the upright group with its five upright checks ('+(sdu?sdu.g+': '+sdu.steps.map(s=>s.id).join(','):'none')+')');
    const SIDE=/sideways|landscape|turn the phone/i;const turns=[];for(const c of up){if(SIDE.test(c.c))turns.push(c.id);for(const st of c.steps)if(SIDE.test(st.l)||(st.tap&&SIDE.test(st.tap)))turns.push(st.id+': '+st.l.slice(0,60));}
    L.say(!!G&&up.length>=16&&turns.length===0,'TC-QA39-a no upright-group card asks him to turn the phone or says sideways or landscape ('+turns.length+' found'+(turns.length?': '+turns.slice(0,4).join(' | '):'')+')',turns);}
  // ── TC-QA39-b/c ──
  for(const geo of ['kunal761','w761h375']){const T=geo+': ';
    const b=await L.launch(L.geoOpts({geo,name:'g374-'+geo,store:STORE}));await b.open();
    await b.home();let opened=false;try{const gb=b.page.locator('button[title="Preview gallery (dev)"]');await gb.waitFor({state:'visible',timeout:8000});await gb.click();await b.settle(500);opened=true;}catch(e){}
    const pab=b.page.locator('button[data-ct="gal-rec-sw"]');const pabN=opened?await pab.count():0;   /* QA44: Record sideways */
    if(!L.say(pabN>0,T+'TC-QA39-b PRECONDITION the gallery offers Play ('+pabN+')')){await b.close();continue;}
    await pab.first().click();const t0=Date.now();const seen=[];const res={};let done=false;
    while(Date.now()-t0<240000){const c=await CAP(b).catch(()=>null);
      if(c&&/RECORDING COMPLETE/i.test(c.body)){done=true;break;}
      if(c){const m=/\u00b7\s([A-Z][A-Z0-9]{2}-\d+)\s\u00b7/.exec(' '+c.head+' ');const sid=m?m[1]:null;
        if(sid&&(!seen.length||seen[seen.length-1].id!==sid))seen.push({id:sid,words:c.body,at:Date.now()-t0});
        const st=sid&&STEPS.find(s=>s.id===sid);
        if(st&&st.chk){const v=await b.page.evaluate(st.chk).catch(()=>false);const r=res[sid]||(res[sid]={any:false,n:0});r.n++;if(v)r.any=true;}}
      await b.settle(250);}
    const ids=seen.map(s=>s.id);
    L.say(JSON.stringify(ids)===JSON.stringify(STEPS.map(s=>s.id)),T+'TC-QA39-b every step\'s caption showed, in order, and no other card\'s ('+ids.join(',')+')');
    for(const st of STEPS){const s=seen.find(x=>x.id===st.id);
      L.say(!!s&&st.w.test(s.words),T+'TC-QA39-b '+st.id+' is captioned with the words that name its check',{want:String(st.w),got:s?s.words:null});
      if(st.chk){const r=res[st.id];L.say(!!r&&r.any,T+'TC-QA39-b '+st.id+' plays over the screen its caption names ('+(r?r.n:0)+' samples)',{r});}}
    L.say(done,T+'TC-QA39-c Play reaches RECORDING COMPLETE ('+Math.round((Date.now()-t0)/1000)+' s)');
    L.say(b.errs.filter(e=>!/RuntimeError: unreachable/.test(e)).length===0,T+'TC-QA39-c zero app errors across the card',b.errs.slice(0,3));
    await b.close();}
  L.done();
},'374-gallery-one-sideways-card');
// CONTROL-RECORD: a79c118a 2026-12-17 total=39 red=1 scope=trial:d94a0c6ea5e9 how=#556 landing verify step, THE SUBJECT REMOVED: the run head 3a9aa05a with card SDW renamed SDX (chess.jsx line 13633) built as a trial, so the sideways group has no SDW - TC-QA39-a 'SDW is the sideways group's first card' red, every other line green (the gate's present 39 assertions, all of them run); on #556 c4c593d519d0 39/0 (suite B, 556d-all.log)
