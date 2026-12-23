'use strict';
// GEOMETRY: his phone (kunal761, 375x761, insets 51/31), the narrowest named screen (se, 320x568) and the wider phone (390, 390x844), where the
// drill's one message box runs out of room first and last.
// gates/regress/403-drill-small-slip-reads-the-line.js - IN THE MISTAKES DRILL A SMALL SLIP GETS A SHORT SENTENCE FROM THE ENGINE'S LINE WHEN
// THAT LINE SHOWS SOMETHING CONCRETE; THE PLAIN LINE STAYS WHERE IT SHOWS NOTHING. (batch 18 DR4, build #557, his Desk 204 pick B.)
//
// WHY [jobs/drill-hints-name-the-positions-point-2026-11-12, desk204 pick B, 15 Dec 2026: "small slips get a short sentence from the engine's
// best line when that line shows something concrete; the plain line stays where it shows nothing"]: a wrong move costing under the floors
// replyWhy prints at (1.5 for a band, 1.0 for a described reply) read only "<move> isn't it. Try again", however concrete the engine's line
// was. HOW THE APP DOES IT (chess.jsx): replyWhy takes the engine's line (pv) and, for a slip half a pawn or more under the drill's baseline,
// lineWinWhy reads it: the first capture within the first five plies after which the mover is behind in material and stays behind to the end
// of the line shown (one ply at least must follow it). When the quick 300ms line shows nothing, the drill looks once more for 1.2s.
//  TC-DR4a NODE (chess.jsx through engine-extract): fixed lines on his card K10 (Re7) and on 1.e4 e5 2.d4 - the reading fires on a held win
//          and must NOT fire on a capture traded back, a line that stops on the capture, a win deeper than five plies, a drop under half a pawn,
//          no baseline (Puzzles), and a band case keeps its band.
//  TC-DR4b BROWSER, each geometry: the drill on the card 1.e4 e5 2.d4 (best exd4), a6 played: the line reads
//          "✗ a6 allows dxe5, winning a pawn. Try again." within 9s, is not cut by its box, the board does not move, zero app errors.
//  TC-DR4c BROWSER, kunal761: his card K10, Re7 played: the engine's lines (300ms: e5 Rac8 Qd5 Bxb2 exd6 Rxe1+ ... a pawn each way; 1.2s: the pawn on
//          d6 falls at ply 19) show nothing concrete, so the plain "isn't it" line stays, nine seconds on (the honest line, Desk 204 B's second half).
// THE ENGINE BRANCH, STATED: launches pass ct_pool '3', so the drill's engine is the pooled Stockfish path as in gate 124. Which line the engine
// returns is not under the gate's control; b and c were measured identical over repeated runs on this machine (DR4 build notes), and a's pins
// use fixed lines so the rule itself is pinned without the engine.
// CONTROL-RECORD: 892ce05f 2026-12-21 total=31 red=5 scope=trial:7ab93be8cb30 how=THE TREE BEFORE (60d32161's chess.jsx, bundle and CT_SRC): TC-DR4a A1 and A2 red (null), TC-DR4b's reading line red at kunal761, se and 390 ('a6 isn't it' nine seconds on); every N line, TC-DR4c and the preconditions green
// CONTROL-RECORD: 0135c0b6 2026-12-23 total=19 red=1 scope=env:CT_G403_GEOS=se,trial:a1315f909ea5 how=batch 18 B2 LY24 (his Desk 248 B), TC-DR4b's 320x568 line re-keyed to the scroller and the more tap: a tree whose message text box does not scroll (pz-msg-text overflow-y 'auto' made 'hidden') - the re-keyed line red at se (overflow-y hidden, 44 in 22: a silent cut), every other line green; the trial 0cea02a3c715 32/0 on the whole gate, and the gate before the re-key 30/1 on trial 296b0890e157 ('not cut' red at se)
// CT_G403_GEOS=kunal761,se narrows block b's sizes (a scoped run is never the whole gate).
const L=require('../lib');
const E=require('../engine-extract.js');
console.log('403-drill-small-slip-reads-the-line: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5+' (block a); bundle '+(process.env.CT_APP||'app.js')+' (blocks b-c)');
const K10='r3r1k1/p2q1p1p/1p1p2pB/1Pp5/3bPP2/1Q6/1PP3PP/3RR2K b - - 0 1';
const OPEN='rnbqkbnr/pppp1ppp/8/4p3/3PP3/8/PPP2PPP/RNBQKBNR b KQkq e3 0 1';
const ucis=(g,sans)=>{let x=g;const o=[];for(const s of sans){const m=E.findMoveBySAN(x,s);if(!m)return o.concat(['BAD:'+s]);o.push(E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo||''));x=E.makeMove(x,m);}return o;};
const GEOS=(process.env.CT_G403_GEOS||'kunal761,se,390').split(',');
L.run(async()=>{
  // ── a. THE RULE, ON FIXED LINES ───────────────────────────────────────────────────────────────────────────────────────────────
  {const p=E.fromFEN(K10),g=E.makeMove(p,E.findMoveBySAN(p,'Re7')),r=E.findMoveBySAN(g,'e5');
   const SC={cp:135,mate:null},BASE=-0.38;   // the drill's own 300ms readings on K10 (base -0.38, after -1.35: a 0.97 slip, under every floor)
   const bad=[];const rw=(sans,sc,base)=>{const u=ucis(g,sans);if(u.some(x=>/^BAD/.test(x)))bad.push(sans.join(' '));return E.replyWhy(g,r,sc,base,u);};
   L.say(E.replyWhy(g,r,SC,BASE)===null,'TC-DR4a PRECONDITION K10 Re7 at the drill\'s readings, no line given: no reason (the 0.97 slip under the floors)');
   const a1=rw(['e5','Rc8','exd6','Ree8'],SC,BASE);
   L.say(a1==='allows e5, then exd6 wins a pawn','TC-DR4a A1 a line that wins the pawn on d6 at ply 3 and keeps it reads "allows e5, then exd6 wins a pawn" ('+a1+')');
   // N1 and N3 are the lines the drill's engine sent in the browser on K10 (logged from the trial bundle at kunal761), as uci, every move checked legal below
   const RU=(u)=>{let x=g;for(const m of u){const mm=E.uciToMove(x,m);if(!mm){bad.push(u.join(' '));break;}x=E.makeMove(x,mm);}return u;};
   const n1=E.replyWhy(g,r,SC,BASE,RU(['e4e5','a8c8','b3d5','d4b2','e5d6','e7e1','d1e1','b2f6','h2h3','c8d8','d5c6','d7c6']));
   L.say(n1===null,'TC-DR4a N1 the drill\'s real 300ms line on K10 (Bxb2 and exd6: a pawn each way) shows nothing concrete: no reason ('+n1+')');
   const n2=rw(['e5','Rc8','exd6'],SC,BASE);
   L.say(n2===null,'TC-DR4a N2 a line that stops on the capture (no ply to show a recapture) gives no reason ('+n2+')');
   const n3=E.replyWhy(g,r,SC,BASE,RU(['e4e5','a8c8','b3d5','e7e6','c2c3','d4f2','e1f1','f2h4','c3c4','h4e7','h2h3','c8d8','d1d3','d8e8','b2b3','e7f8','h6f8','g8f8','e5d6']));
   L.say(n3===null,'TC-DR4a N3 the drill\'s real 1.2s line on K10 (the pawn on d6 falls at ply 19, past five) gives no reason ('+n3+')');
   const n4=rw(['e5','Rc8','exd6','Ree8'],{cp:80,mate:null},BASE);
   L.say(n4===null,'TC-DR4a N4 the winning line with a drop of 0.42 (under half a pawn) gives no reason ('+n4+')');
   const n5=rw(['e5','Rc8','exd6','Ree8'],SC,undefined);
   L.say(n5===null,'TC-DR4a N5 the winning line with no baseline (Puzzles passes none) gives no reason ('+n5+')');
   const n6=rw(['e5','Rc8','exd6','Ree8'],{cp:160,mate:null},BASE);
   L.say(n6==='allows e5 and leaves you clearly worse','TC-DR4a N6 where the band speaks (after -1.60) the band line is kept, the line reading does not replace it ('+n6+')');
   const n7=rw(['e5','Rc8','exd6','Qxd6'],SC,BASE);
   L.say(n7===null,'TC-DR4a N7 a capture taken straight back (exd6 Qxd6) gives no reason ('+n7+')');
   L.say(bad.length===0,'TC-DR4a PRECONDITION every fixed line is legal move by move (an illegal one would read as nothing for the wrong reason)',bad);}
  {const p=E.fromFEN(OPEN),g=E.makeMove(p,E.findMoveBySAN(p,'a6')),r=E.findMoveBySAN(g,'dxe5');
   const a2=E.replyWhy(g,r,{cp:124,mate:null},-0.15,ucis(g,['dxe5','d6','Nf3','Nc6','Bg5','Be7','Bf4','g5']));
   L.say(a2==='allows dxe5, winning a pawn','TC-DR4a A2 1.e4 e5 2.d4 a6: the reply itself wins the pawn and the line keeps it: "allows dxe5, winning a pawn" ('+a2+')');
   const a2n=E.replyWhy(g,r,{cp:124,mate:null},-0.15);
   L.say(a2n===null,'TC-DR4a A2 PRECONDITION the same with no line given: no reason (a pawn won is not named without the line, gate 124 B4)');}
  // ── b. THE DRILL, a6 ON 1.e4 e5 2.d4, EACH GEOMETRY ──────────────────────────────────────────────────────────────────────────────
  const card=async(geo,fen,ps,bs,name)=>{const p=E.fromFEN(fen);const bm=E.findMoveBySAN(p,bs),pm=E.findMoveBySAN(p,ps);const uci=E.rc2sq(bm.fr,bm.fc)+E.rc2sq(bm.tr,bm.tc);
    const row={fen,uci,label:'Mistake',played:ps,ts:1791000000000,last:null,why:bs+' was stronger.',hint:'h',wc:{g:'Mistake',drop:15,v:1}};
    const b=await L.launch(L.geoOpts({geo,name,store:{ct_mymistakes:[row,{...row,ts:1791000001000,fen:'4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1',uci:'b2b7',played:'Kd1'}],ct_pool:'3'}}));await b.open();let ok=true;
    try{await b.tile('Review');await b.settle(700);await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(2500);
      ok=await b.page.evaluate((ps)=>((document.querySelector('[data-ct="pz-top"]')||{}).innerText||'').includes('you played '+ps+' here'),ps);}catch(e){ok=false;}
    return {b,ok,pm};};
  const read=(b)=>b.page.evaluate(()=>{const top=document.querySelector('[data-ct="pz-top"]');if(!top)return null;const e=[...top.querySelectorAll('div,span')].filter(x=>(typeof __ctLeaf==='function'?__ctLeaf(x):x.children.length===0)&&/^✗/.test((x.innerText||'').trim()))[0];
    return e?{t:e.innerText.trim(),cut:e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1,oy:getComputedStyle(e).overflowY,ch:e.clientHeight,sh:e.scrollHeight,more:!!top.querySelector('[data-ct="pz-msg-more"]')}:null;});
  for(const geo of GEOS){
    const {b,ok,pm}=await card(geo,OPEN,'a6','exd4','dr4-a6-'+geo);const bd0=await b.board();let moved=ok;
    if(ok){try{await b.move(E.rc2sq(pm.fr,pm.fc),E.rc2sq(pm.tr,pm.tc),0);}catch(e){moved=false;}}
    let t=null;const t0=Date.now();while(moved&&Date.now()-t0<9000){t=await read(b);if(t&&!/isn't it/.test(t.t))break;await b.page.waitForTimeout(200);}
    await b.settle(600);const t2=await read(b);const bd1=await b.board();
    L.say(ok&&moved&&!!t,'TC-DR4b '+geo+' PRECONDITION the drill opened on the card ("you played a6 here") and rejected a6 with a ✗ line',{t});
    L.say(!!t2&&t2.t==='✗ a6 allows dxe5, winning a pawn. Try again.','TC-DR4b '+geo+' the slip reads the engine line\'s concrete point within 9s ("'+(t2&&t2.t)+'", '+(Date.now()-t0)+'ms)',{t2});
    /* RE-KEYED batch 18 B2 (LY24, his Desk 248 B): at 320x568 the mistakes drill's task folds to one line, so the message floating over it has one
       line's window (44 tall, was 74; 38 on trial 296b0890e157) and this two-line slip no longer fits it whole - TC-DR4b 'not cut' read red at se on trial 296b0890e157
       (30/1; green on the run head 8dd9d410). There the line must be in a REAL scroller with the more tap drawn, and the more tap must show it whole;
       at every other geometry the line is not cut, as before. */
    if(geo==='se'){
      L.say(!!t2&&t2.cut&&/auto|scroll/.test(t2.oy)&&t2.more,'TC-DR4b '+geo+' the line has one line\'s window over the folded task and is not silently cut: it scrolls (overflow-y '+(t2&&t2.oy)+', '+(t2&&t2.sh)+' in '+(t2&&t2.ch)+') and the more tap is drawn ('+(t2&&t2.more)+')',{t2});
      let t3=null;try{await b.page.locator('[data-ct="pz-msg-more"]').click({timeout:3000});await b.settle(500);t3=await read(b);}catch(e){}
      L.say(!!t3&&t3.t===(t2&&t2.t)&&!t3.cut,'TC-DR4b '+geo+' the more tap shows the line whole (cut '+(t3&&t3.cut)+', '+(t3&&t3.sh)+' in '+(t3&&t3.ch)+')',{t3});
      try{await b.page.locator('[data-ct="pz-msg"]').click({timeout:3000,position:{x:20,y:10}});await b.settle(400);}catch(e){}
    }else L.say(!!t2&&!t2.cut,'TC-DR4b '+geo+' the line is not cut by its box (cut '+(t2&&t2.cut)+')',{t2});
    L.say(!!bd0&&!!bd1&&Math.abs(bd0.y-bd1.y)<0.5&&Math.abs(bd0.w-bd1.w)<0.5,'TC-DR4b '+geo+' the board did not move ('+JSON.stringify(bd0&&{y:bd0.y,w:bd0.w})+' -> '+JSON.stringify(bd1&&{y:bd1.y,w:bd1.w})+')',{bd0,bd1});
    L.say(b.errs.length===0,'TC-DR4b '+geo+' zero app errors',b.errs.slice(0,3));
    await b.close();}
  // ── c. HIS CARD K10: THE LINE SHOWS NOTHING, THE PLAIN LINE STAYS ─────────────────────────────────────────────────────────────────
  if(GEOS.includes('kunal761')){
    const {b,ok,pm}=await card('kunal761',K10,'Re7','Qb7','dr4-k10');let moved=ok;
    if(ok){try{await b.move(E.rc2sq(pm.fr,pm.fc),E.rc2sq(pm.tr,pm.tc),0);}catch(e){moved=false;}}
    const first=moved?await (async()=>{const t0=Date.now();let f=null;while(Date.now()-t0<2500){f=await read(b);if(f)break;await b.page.waitForTimeout(40);}return f;})():null;
    await b.page.waitForTimeout(9000);const later=await read(b);
    L.say(ok&&moved&&!!first,'TC-DR4c kunal761 PRECONDITION the drill opened on K10 and rejected Re7 with a ✗ line',{first});
    L.say(!!later&&/^✗ Re7 isn't it/.test(later.t),'TC-DR4c kunal761 K10 Re7: the engine\'s lines show nothing concrete, so nine seconds on the plain line stays ("'+(later&&later.t)+'")',{later});
    L.say(b.errs.length===0,'TC-DR4c kunal761 zero app errors',b.errs.slice(0,3));
    await b.close();}
},'403-drill-small-slip-reads-the-line');
