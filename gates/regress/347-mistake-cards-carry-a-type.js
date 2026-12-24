'use strict';
// GEOMETRY [batch 17 B4, QA9; jobs/harness-names-three-of-seven-geometries-2026-09-27]: the shorter-phone column (kunal, 375x679) and his phone (kunal761): its assertions read the app's mistake-card types, which the screen size does not change; it was written there and kept.
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; the reviews take their RECORDED engine output (the cache
// path, gate 244's route), so no live search decides what is captured.
// gates/regress/347-mistake-cards-carry-a-type.js - EVERY SAVED MISTAKE CARD CARRIES A TYPE, THE SAME ON CAPTURE AND FOR A CARD AN OLDER BUILD
// SAVED. TC-R555mt0..TC-R555mt6.
//
// WHY [#555 B2, jobs/saved-mistakes-grouped-by-type-the-cards-first-need-a-type-2026-12-01; his question of 24 Nov (B14-Q9) whether saved
// mistakes are grouped by type, so the list could keep a number of each type]: a saved card carried fen, uci, label, ts, last, played, why,
// hint, wc and sometimes alt2 - no type. chess.jsx now has one short fixed list (MISTAKE_TYPES) and one function, mistakeType(fen,uci), that
// reads it from the card's position and its better move (concreteRead first, then the move's motifs - the reading the card's hint is made
// from, without the engine lines an old card does not have). The review's capture stamps it (type, typeV); a card with no type, or one typed
// by an older rule, takes it after the app has drawn, three cards a step (concreteRead is about 19 ms a card in node).
// WHAT IT READS: the bundle under test (CT_APP) at kunal761, and chess.jsx through gates/engine-extract.js (the shipped mistakeType, its list
// and concreteRead's source). Games of gates/fixtures/kunal/kunal-40.pgn (CT_G990MT_GAMES, default 0,1,2), each stored under cc:kunal2023 and
// opened from the games list with its RECORDED engine output seeded (gate 260's route).
//  TC-R555mt0 every reading kind concreteRead (and the drill's engine-fact reading) can return is mapped to a type, so no new kind falls to
//             'quiet' unseen; every mapped type is on the list.
//  TC-R555mt1 DENOMINATOR each game's review captured at least one card, from its recorded output.
//  TC-R555mt2 every captured card carries typeV 1 and a type on the list.
//  TC-R555mt3 each card's type is what the shipped mistakeType gives for its fen and better move in node (the rule old cards are typed by).
//  TC-R555mt4 THE TYPE AGREES WITH THE CARD'S OWN HINT, which mistakeHint wrote when the card was captured (with the engine lines mistakeType
//             does not read): where the hint's words name a kind - 'Stop that first', 'Move it away', 'Look after it' (defence); mate (mate);
//             'at once', 'also hits' (fork); 'safe check' (check); 'pin their' (pin); 'can be taken', 'short of defenders', 'can be attacked'
//             (material) - the card's type is that kind. Read from the WORDS the player is shown, in that order, not from the code, so a type
//             rule that stops following the reading goes red (mt3 cannot: node runs the same function). A hint naming no kind is not held.
//  TC-R555mt5 across the games the cards fall in at least two types (a constant type passes mt2).
//  TC-R555mt6 AN OLD CARD TAKES ITS TYPE: launch B seeds the same cards with no type (as an older build stored them) plus one typed by an
//             older rule (typeV 0, a wrong type); within 60 s of opening every card carries typeV 1 and the type it was captured with, the
//             old-rule card is re-typed, and no card is lost or doubled.
// CONTROL-RECORD: dbf1286d 2026-12-10 total=25 red=2 scope=trial:f808bc4de340 how=(run at 6f6fe808) #555 B2 job 38: the step that types stored cards after the app has drawn removed (pairs break old-cards-never-typed) - TC-R555mt6 'every old card carries typeV 1' (0 of 12) and 'the card typed by an older rule is re-typed' red; on trial aaaadfcfc61e with CT_SRC the same mutation (type-ignores-the-reading: concreteRead not read) 3 of 25 red, TC-R555mt4 on all three games; the head 25/0 on trial 1b046d1223d5
// CONTROL-RECORD: dc3660d8 2026-12-14 total=31 red=6 scope=trial:88c7123f3662 how=batch 17 B4 DR1: the tree before (af82c733's chess.jsx as CT_SRC and its bundle: key 'defence', MISTAKE_TYPES_V 1, no mistakeMigrate) - TC-R556dr red four times (the key at version 1; mistakeMigrate absent; the seeded version-1 store left 'defence/1'; 3 cards with the old key) and TC-R555mt4 at games 0 and 2 (the hint names defense, the card says 'defence'); the fix (trial 64f65477b3dc) 31/0
// KNOW ITS LIMIT: three games; the types are only as good as concreteRead's reading (gates 133 and 318 hold that); which list the drill or
// the cap uses is his pick and is not built.
const L=require('../lib');const RV=require('../drive/review');const E=require('../engine-extract');
const fs=require('fs'),path=require('path');
const FX=path.join(__dirname,'..','fixtures','kunal');
const PGN=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8');
const REC=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-evals.json'),'utf8'));
const SRC=fs.readFileSync(E.SRC_PATH,'utf8');
const V=E.MISTAKE_TYPES_V;   // DR1 (batch 17, B4): the version the shipped code stamps (2 since the 'defense' key), read from it, not written here
const GAMES=PGN.split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s));
const tag=(g,k)=>{const m=g.match(new RegExp('\\['+k+' "([^"]*)"\\]'));return m?m[1]:null;};
const PICK=String(process.env.CT_G990MT_GAMES||'0,1,2').split(',').map(x=>+x);
const readM=(b)=>b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_mymistakes')||'[]')||[];}catch(e){return [];}});
const key=c=>c.fen+'|'+c.uci;
async function review(b,fx){await RV.toList(b);
  await b.page.evaluate(([k,e])=>{localStorage.setItem('ct_evalcache',JSON.stringify({[k]:Object.assign({},e,{at:Date.now()})}));},[fx.key,fx.entry]);
  const rows=b.page.locator('[data-ct="game-row"]');await rows.nth(0).scrollIntoViewIfNeeded();await rows.nth(0).click();
  await b.page.locator('[data-ct="rev-summary"]').waitFor({state:'visible',timeout:120000});await b.settle(900);
  return b.page.evaluate(()=>{const rv=window.__ctReview;return {path:rv&&rv.engine&&rv.engine.path,plies:rv&&rv.plies?rv.plies.length:-1};});}
const HINT_KIND=[[/^You are in check\. (Find|Put)/,'defense'],[/gives check, and the/,'fork'],[/gives check\.$/,'check']/* PZ21 */,[/Stop that first|Move it away|Look after it|Put a piece in the way|Pin the \w+ to the king/ /* the last two: DR13, against a smaller piece */,'defense'],[/\bmate\b|ends the game/i,'mate'],[/ at once|also hits/,'fork'],[/safe check/,'check'],[/pin their/,'pin'],[/can be taken|short of defenders|can be attacked/,'material']];
const hintKind=(h)=>{for(const [re,k] of HINT_KIND)if(re.test(String(h||'')))return k;return null;};
L.run(async()=>{
  L.note('chess.jsx read through engine-extract: md5 '+E.SOURCE_MD5);
  // mt0: the kinds concreteRead and drillFxRead's mate override can return, read from the source of concreteRead and mistakeHint
  {const body=(n)=>{const i=SRC.indexOf('\nfunction '+n+'(');if(i<0)return '';const j=SRC.indexOf('\nfunction ',i+10);return SRC.slice(i,j);};
    const ks=[...new Set((body('concreteRead')+body('drillFxRead')+body('drillFx')).match(/k:'[a-z0-9]+'/g)||[])].map(x=>x.slice(3,-1));
    const M=E.MISTAKE_TYPE_OF||{},T=E.MISTAKE_TYPES||[];
    L.say(ks.length>=10&&ks.every(k=>M[k]),'TC-R555mt0 every reading kind in concreteRead and the drill readings ('+ks.length+') maps to a type: '+ks.map(k=>k+'->'+M[k]).join(' '),ks.filter(k=>!M[k]));
    L.say(T.length>=5&&Object.values(M).every(t=>T.includes(t))&&T.includes('quiet'),'TC-R555mt0 every mapped type is on the one list ('+T.join(',')+'), and quiet is its fallback',T);}
  const all=[];
  for(const gi of PICK){const G=GAMES[gi];const fx=REC.games[tag(G,'Link')];
    const store0={ct_pool:'3',ct_acctask_swept:'1',ct_accts:['cc:kunal2023'],ct_acctgames:{'cc:kunal2023':[{src:'cc',acct:'kunal2023',pgn:G,white:tag(G,'White'),black:tag(G,'Black'),wr:'win',tc:'blitz',date:Date.now()-3600000}]}};
    const b=await L.launch({geo:'kunal761',name:'g990mt-a'+gi,store:store0});await b.open();await b.tile('Review');await b.settle(800);
    let r=null,cards=[];try{r=await review(b,fx);cards=await readM(b);}catch(e){L.note('game '+gi+' threw: '+String(e.message||e).slice(0,140));}
    L.say(!!r&&r.path==='cache'&&cards.length>0,'TC-R555mt1 DENOMINATOR game '+gi+' was reviewed from its recorded output and captured '+cards.length+' card(s)',r);
    L.say(cards.length>0&&cards.every(c=>c.typeV===V&&(E.MISTAKE_TYPES||[]).includes(c.type)),'TC-R555mt2 game '+gi+': every captured card carries typeV '+V+' and a type on the list ('+cards.filter(c=>c.typeV===V&&(E.MISTAKE_TYPES||[]).includes(c.type)).length+' of '+cards.length+')',cards.map(c=>c.played+' '+c.type+' v'+c.typeV));
    const mis=cards.filter(c=>c.type!==E.mistakeType(c.fen,c.uci));
    L.say(cards.length>0&&mis.length===0,'TC-R555mt3 game '+gi+': each card\'s type is the shipped mistakeType of its position and better move ('+(cards.length-mis.length)+' of '+cards.length+')',mis.map(c=>c.uci+' stored '+c.type+' node '+E.mistakeType(c.fen,c.uci)));
    const held=cards.filter(c=>hintKind(c.hint)),bad=held.filter(c=>c.type!==hintKind(c.hint));
    L.note('game '+gi+': '+held.length+' of '+cards.length+' card(s) have a hint naming a kind: '+cards.map(c=>c.type+'/'+hintKind(c.hint)+' "'+String(c.hint||'').slice(0,46)+'"').join(' | '));
    L.say(bad.length===0,'TC-R555mt4 game '+gi+': every card whose hint names a kind carries that type ('+(held.length-bad.length)+' of '+held.length+')',bad.map(c=>c.type+' vs hint '+hintKind(c.hint)+': '+c.hint));
    L.say(b.errs.length===0,'TC-R555mt1 game '+gi+' zero app errors',b.errs.slice(0,3));await b.close();
    for(const c of cards)if(!all.some(x=>key(x)===key(c)))all.push(c);}
  const kinds=[...new Set(all.map(c=>c.type))];
  L.say(kinds.length>=2,'TC-R555mt5 across the games the '+all.length+' card(s) fall in '+kinds.length+' types: '+kinds.join(','),all.map(c=>c.type));
  const heldAll=all.filter(c=>hintKind(c.hint)),hk=[...new Set(heldAll.map(c=>hintKind(c.hint)))];
  L.say(heldAll.length>=3&&hk.length>=2,'TC-R555mt4 DENOMINATOR across the games '+heldAll.length+' card(s) have a hint naming a kind, '+hk.length+' kinds ('+hk.join(',')+')',hk);
  // B: the same cards as an older build stored them
  const seeded=all.map((c,i)=>{const o={...c};delete o.type;delete o.typeV;o.ts=1791000000000+i;return o;});
  if(seeded.length){seeded[0]=Object.assign({},seeded[0],{type:seeded[0].type==='fork'?'pin':'fork',typeV:0});}
  const want=new Map(all.map(c=>[key(c),c.type]));
  const b=await L.launch({geo:'kunal761',name:'g990mt-b',store:{ct_pool:'3',ct_mymistakes:seeded}});
  // Home's re-check pass skips a card that carries wc (every card here does), so it changes nothing in the store
  await b.open();const t0=Date.now();
  const s0=await readM(b);
  L.say(seeded.length>0&&s0.length===seeded.length,'TC-R555mt6 PRECONDITION the '+seeded.length+' seeded card(s) (stored with no type, or typeV 0) are all in the store when the app has opened ('+s0.filter(c=>c.typeV===V).length+' typed by then)',s0.map(c=>c.typeV));
  let s1=s0;for(let i=0;i<120;i++){if(s1.length&&s1.every(c=>c.typeV===V))break;await b.settle(500);s1=await readM(b);}
  const secs=Math.round((Date.now()-t0)/100)/10;
  const ok=s1.filter(c=>c.typeV===V&&want.get(key(c))===c.type);
  L.say(seeded.length>0&&ok.length===seeded.length,'TC-R555mt6 within 60 s every old card carries typeV '+V+' and the type it was captured with ('+ok.length+' of '+seeded.length+', '+secs+' s)',s1.filter(c=>!ok.includes(c)).map(c=>c.uci+' '+c.type+' v'+c.typeV+' want '+want.get(key(c))));
  const r0=seeded.length?s1.find(c=>key(c)===key(seeded[0])):null;
  L.say(!!r0&&r0.typeV===V&&r0.type===want.get(key(seeded[0]))&&r0.type!==seeded[0].type,'TC-R555mt6 the card typed by an older rule (typeV 0, '+(seeded[0]&&seeded[0].type)+') is re-typed: '+(r0&&r0.type),r0&&{type:r0.type,typeV:r0.typeV});
  const ks=s1.map(key);
  L.say(s1.length===seeded.length&&new Set(ks).size===ks.length&&seeded.every(c=>ks.includes(key(c))),'TC-R555mt6 no card is lost or doubled ('+s1.length+' of '+seeded.length+')',{n:s1.length});
  L.say(b.errs.length===0,'TC-R555mt6 launch B zero app errors',b.errs.slice(0,3));await b.close();
  /* C: TC-R556dr [batch 17 B4, DR1; jobs/the-mistake-type-key-defence-is-renamed-with-a-store-migration-2026-12-11]. VERSION 1 CARDS, AS #555 STORED
     THEM, ARE RE-KEYED ON LOAD. The same cards, each stored typeV 1 with its captured type - except that card 0 carries the old key 'defen'+'ce'
     and card 1 (when there is one) a type the rule would NOT give it, so the store shows whether a card was re-KEYED (its type kept) or re-READ.
     Read at the first moment the app has opened, with no wait: every card is version 2, card 0 reads 'defense', card 1 keeps its stored type,
     every other card keeps its own, nothing is lost or doubled. And in node, over the shipped code: mistakeMigrate maps the old key and only it. */
  {const OLD='defen'+'ce';
   L.say(V===2&&(E.MISTAKE_TYPES||[]).includes('defense')&&!(E.MISTAKE_TYPES||[]).includes(OLD)&&Object.values(E.MISTAKE_TYPE_OF||{}).every(t=>t!==OLD)&&(E.MISTAKE_TYPE_CAP||{}).defense>0&&!(OLD in (E.MISTAKE_TYPE_CAP||{})),
     'TC-R556dr the shipped key is defense at version '+V+': on the type list, in every map value of MISTAKE_TYPE_OF and as a key of MISTAKE_TYPE_CAP, and the old key in none of them',{V,T:E.MISTAKE_TYPES});
   const mm=E.mistakeMigrate;const n1=mm&&mm({fen:'f',uci:'u',type:OLD,typeV:1}),n2=mm&&mm({fen:'f',uci:'u',type:'pin',typeV:1}),n3=mm&&mm({fen:'f',uci:'u',type:OLD,typeV:0});
   L.say(!!n1&&n1.type==='defense'&&n1.typeV===V&&n2.type==='pin'&&n2.typeV===V&&n3.typeV===0&&n3.type===OLD,'TC-R556dr in node mistakeMigrate re-keys a version-1 card (old key to defense, pin kept as pin, both stamped '+V+') and leaves an older card for the rule ('+JSON.stringify([n1,n2,n3].map(x=>x&&x.type+'/'+x.typeV))+')');
   const v1=all.map((c,i)=>Object.assign({},c,{typeV:1,ts:1792000000000+i}));
   const alt=(t)=>t==='pin'?'fork':'pin';
   if(v1.length)v1[0].type=OLD;if(v1.length>1)v1[1].type=alt(all[1].type);
   const exp=v1.map((c,i)=>i===0?'defense':c.type);
   const b=await L.launch({geo:'kunal761',name:'g990mt-c',store:{ct_pool:'3',ct_mymistakes:v1}});await b.open();
   const s2=await readM(b);const by=new Map(s2.map(c=>[key(c),c]));
   L.say(v1.length>=2&&s2.length===v1.length,'TC-R556dr PRECONDITION '+v1.length+' version-1 card(s) seeded (card 0 with the old key, card 1 with a type the rule would not give) and all in the store at first read ('+s2.length+')',s2.map(c=>c.type+'/'+c.typeV));
   const okC=v1.filter((c,i)=>{const x=by.get(key(c));return !!x&&x.typeV===V&&x.type===exp[i];});
   L.say(v1.length>=2&&okC.length===v1.length,'TC-R556dr at first read every version-1 card is version '+V+' with its stored type re-keyed, not re-read ('+okC.length+' of '+v1.length+'; card 0 '+(by.get(key(v1[0]))||{}).type+', card 1 '+(v1[1]&&(by.get(key(v1[1]))||{}).type)+' kept against the rule\'s '+(all[1]&&all[1].type)+')',s2.map(c=>c.type+'/'+c.typeV));
   L.say(!s2.some(c=>c.type===OLD),'TC-R556dr no card in the store carries the old key',s2.filter(c=>c.type===OLD).length);
   L.say(b.errs.length===0,'TC-R556dr launch C zero app errors',b.errs.slice(0,3));await b.close();}
},'347-mistake-cards-carry-a-type');
