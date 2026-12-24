'use strict';
// gates/regress/536-older-mistake-cards-of-one-chance-are-one-card.js - THREE MISTAKE CARDS OF ONE MISSED CHANCE ARE ONE CARD, ALSO WHEN AN OLDER BUILD SAVED THEM WITHOUT A MOVE NUMBER.
// TC-DR11a..k.
//
// WHY [batch 18 #557 B8, DR11; jobs/older-mistake-cards-of-one-chance-become-one-2026-12-23; the final read of batch 18, finding RW6; US-R349]: a chance that stays open for several of
// his moves in a row is one card in the mistakes drill (BR13, gate 386). Cards saved before #549 (6 Nov 2026) carry no move number, and the merge read a missing number off the last
// field of the card's position, which the app always writes as 1. So all three stood at move 1, none followed another, and he was asked the same thing three times.
// A card with no number is unknown now and is tried by its position alone.
// WHAT IT READS: the app's own merge (cardRuns, through gates/engine-extract.js) in node, then the app on his phone with three such cards in its store.
// THE FIXTURE is gate 386's: FT03 of gates/brilliant-fixed-tests.json, 22...Qxc3 still on after a6 Kh2 and after b6 Kg1; its mirror gives the same chance to White.
//  TC-DR11a DENOMINATOR the three positions are his turns in a row, the cards carry no number, and the last field of each position is 1.
//  TC-DR11b three such cards, in each of the six orders and for either colour, are one: the first position's, there for 3 moves, holding all three positions.
//  TC-DR11c with a number on one or two of the three they are one as well.
//  TC-DR11d two chances of one game stay two: the same answer with a turn between, and two answers on turns in a row. A card that does not say what he played joins nothing.
//  TC-DR11e it holds where most of the board changes between the cards: both sides castle; a pawn promotes and is taken; a pawn is taken in passing.
//  TC-DR11f a card with a number is read as before: 22, 23, 24 are one; 22 and 24 on turns in a row stay two, because the number is believed.
//  TC-DR11g eight of his recorded games, the ones with a chance open for two or three moves: without their numbers the cards become the same cards as with them. (All 40 games, read once
//           at the hand-over: 177 cards become 167 either way; on the tree before, 177 stay 177 without numbers.)
//  TC-DR11h a full store, 300 cards with no number and one answer (gate 72's shape), is read at once and none is lost. Asked in a process of its own with a time limit: the loop this
//           guards against took minutes and held the app's first page.
//  TC-DR11i HIS PHONE: Review's card counts one of the three ("1 due"), and the store holds one card.
//  TC-DR11j the drill's card, shown, says "This was there for 3 moves in a row."
//  TC-DR11k zero app errors.
// THE ENGINE BRANCH, STATED: ct_pool '3'; no engine is asked for anything. SIZE: his phone (kunal761, R19). CT_G536_BLOCKS=<node,phone> narrows the run.
// NOT COVERED: a merge from another device (gate 181 reads that merge); a review that adds a fourth card to such a run (gate 386 oc7 reads it with numbers).
// CONTROL-RECORD: c33d8904 2026-12-24 total=12 red=8 scope=env:CT_G536_BLOCKS=node how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/older-mistake-cards-of-one-chance-become-one-2026-12-23.json, break one-answer-is-one-chance: every two cards without a number that share an answer are called one chance, so two chances become one and cards are lost - red: TC-DR11b, TC-DR11c, TC-DR11d, TC-DR11e, TC-DR11g; the code as it stands 12 of 12 in the same scope
// CONTROL-RECORD: c33d8904 2026-12-24 total=12 red=6 scope=env:CT_G536_BLOCKS=node how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/older-mistake-cards-of-one-chance-become-one-2026-12-23.json, break a-missing-number-reads-as-one: the fault put back: a card without a number takes the last field of its position, always 1, so none of the three follows another - red: TC-DR11b, TC-DR11c, TC-DR11e, TC-DR11g; the code as it stands 12 of 12 in the same scope
// CONTROL-RECORD: c33d8904 2026-12-24 total=12 red=1 scope=env:CT_G536_BLOCKS=node how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/older-mistake-cards-of-one-chance-become-one-2026-12-23.json, break the-quick-test-is-off: the chess check runs on every pair of a full store of unnumbered cards, minutes of work before the app's first page - red: TC-DR11h; the code as it stands 12 of 12 in the same scope
const fs=require('fs'),path=require('path');const {spawnSync}=require('child_process');
const E=require('../engine-extract');
const sq=(m)=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo||'');
const T0=1761000000000;   // October 2025, before #549
const card=(fen,uci,played,x)=>Object.assign({fen,uci,label:'Blunder',played,ts:T0,last:null,why:'the queen takes on c3',hint:'look at c3',wc:{g:'Blunder',drop:25}},x||{});
if(process.argv[2]==='--full'){   // TC-DR11h's own process: 300 cards, one position, one answer
  const list=Array.from({length:300},(_,i)=>card('4k3/8/8/8/8/8/1Q6/4K3 w - - 0 '+(i+1),'b2b7','Kd1',{why:'w'+i}));const t=Date.now();const o=E.cardRuns(list,E.mistakeRunKey);console.log('FULL '+o.length+' '+(Date.now()-t));process.exit(0);}
const BLOCKS=(process.env.CT_G536_BLOCKS||'node,phone').split(',');
const L=require('../lib');
// ── the chance: his turns P0, P1, P2, and P4 with a turn between ──
const san=(p,m)=>E.toSAN(p,m,E.applyMove(p.board,m)),mv=(p,s)=>E.findMoveBySAN(p,s);
const POS=[];{let p=E.fromFEN(require('../brilliant-fixed-tests.json').tests.find(x=>x.id==='FT03').fen);POS.push(p);for(const [a,b] of [['a6','Kh2'],['b6','Kg1'],['h6','Kh2'],['Rd7','Kg1']]){p=E.makeMove(p,mv(p,a));p=E.makeMove(p,mv(p,b));POS.push(p);}}
const PLAYED=['a6','b6','h6','Rd7','-'];
const BLACK=POS.map((p,i)=>card(E.toFEN(p),sq(mv(p,'Qxc3')),PLAYED[i],{ts:T0+i}));
// the same chance for White: the board turned upside down with the colours changed over
const swap=(s)=>s.replace(/[a-z]/gi,c=>c===c.toUpperCase()?c.toLowerCase():c.toUpperCase());
const rank=(s)=>s.replace(/([a-h])([1-8])/g,(_,f,r)=>f+(9-r));
const WHITE=BLACK.map(c=>{const f=c.fen.split(' ');return Object.assign({},c,{fen:[swap(f[0].split('/').reverse().join('/')),f[1]==='w'?'b':'w',f[2]==='-'?'-':[...swap(f[2])].sort().join(''),'-','0','1'].join(' '),uci:rank(c.uci),played:rank(c.played)});});
const runs=(list)=>{if(E._cardRunMemo)E._cardRunMemo.clear();return E.cardRuns(list,E.mistakeRunKey);};   // each reading from nothing: the app keeps what it found about two positions
const next=(a,b)=>{const g=E.fromFEN(a.fen),m=mv(g,a.played);if(!m)return false;const g1=E.makeMove(g,m),w=b.fen.split(' ').slice(0,3).join(' ');return E.getLegal(g1).some(r=>E.toFEN(E.makeMove(g1,r)).split(' ').slice(0,3).join(' ')===w);};
const ORDERS=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const one=(o,c)=>o.length===1&&o[0].fen===c[0].fen&&o[0].run===3&&Array.isArray(o[0].runFens)&&[0,1,2].every(i=>o[0].runFens.includes(c[i].fen));
function node(){
  for(const [side,C] of [['Black',BLACK],['White',WHITE]]){
    L.say(next(C[0],C[1])&&next(C[1],C[2])&&C.every(c=>c.no===undefined&&/ 1$/.test(c.fen)),'TC-DR11a '+side+' DENOMINATOR three of his turns in a row with the answer '+C[0].uci+' on each, no number on the cards, and every position ends in 1',C.slice(0,3).map(c=>c.fen));
    const b=ORDERS.map(o=>runs(o.map(i=>C[i])));
    L.say(b.every(o=>one(o,C)),'TC-DR11b '+side+' the three cards are one in each of the '+ORDERS.length+' orders: '+b.map(o=>o.length+(o[0].run?' (there for '+o[0].run+')':'')).join(', '),b.map(o=>o.map(c=>[c.fen.split(' ')[0],c.run])));
    const some=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[0,1,1],[1,0,1]].map(k=>runs([0,1,2].map(i=>k[i]?Object.assign({},C[i],{no:22+i}):C[i])));
    L.say(some.every(o=>one(o,C)),'TC-DR11c '+side+' with a number on one or two of the three they are one as well ('+some.map(o=>o.length).join(', ')+')',some.map(o=>o.length));
    const apart=runs([C[0],C[4]]),other=runs([C[0],Object.assign({},C[1],{uci:side==='Black'?'a5a2':'a4a7'})]),mute=runs([Object.assign({},C[0],{played:undefined}),C[1]]);
    L.say(apart.length===2&&other.length===2&&mute.length===2&&[...apart,...other,...mute].every(c=>!c.run),'TC-DR11d '+side+' two chances stay two: the same answer with a turn between ('+apart.length+'), two answers on turns in a row ('+other.length+'), and a card without his move joins nothing ('+mute.length+')',{apart:apart.length,other:other.length,mute:mute.length});
  }
  // much of the board changes: his move and the reply, by name, from a position; the two cards share an answer that is not read here
  const BIG=[['both sides castle','r3k2r/pppq1ppp/2npbn2/2b1p3/2B1P3/2NPBN2/PPPQ1PPP/R3K2R w KQkq - 0 1','O-O','O-O-O'],['both castle, Black first','r3k2r/pppq1ppp/2npbn2/2b1p3/2B1P3/2NPBN2/PPPQ1PPP/R3K2R b KQkq - 0 1','O-O-O','O-O'],
    ['a pawn promotes and is taken','2r3k1/1P3ppp/8/8/8/8/5PPP/6K1 w - - 0 1','b8=Q','Rxb8'],['a pawn takes on the last rank and the piece is taken','r1r3k1/1P3ppp/8/8/8/8/5PPP/6K1 w - - 0 1','bxc8=Q+','Rxc8'],
    ['a pawn is taken in passing','4k3/8/8/8/4p3/8/3P4/4K3 w - - 0 1','d4','exd3']];
  const big=BIG.map(([say,fen,a,r])=>{const p=E.fromFEN(fen),m=mv(p,a),p1=m&&E.makeMove(p,m),n=p1&&mv(p1,r),p2=n&&E.makeMove(p1,n);const o=p2?runs([card(E.toFEN(p2),'g2g3','-'),card(fen,'g2g3',a)]):[];return {say,n:o.length,run:o[0]&&o[0].run,first:!!o[0]&&o[0].fen===fen};});
  L.say(big.every(x=>x.n===1&&x.run===2&&x.first),'TC-DR11e one card also where much changes between the two: '+big.map(x=>x.say+' ('+x.n+')').join('; '),big);
  const N=[22,23,24].map((no,i)=>Object.assign({},BLACK[i],{no})),far=runs([N[0],Object.assign({},BLACK[1],{no:24})]),near=runs(N);
  L.say(one(near,BLACK)&&far.length===2,'TC-DR11f a card with a number is read as before: 22, 23 and 24 are one card ('+near.length+'), and 22 and 24 on turns in a row stay two ('+far.length+')',{near:near.length,far:far.length});
  // his recorded games
  const FX=path.join(__dirname,'..','fixtures','kunal'),REC=JSON.parse(fs.readFileSync(path.join(FX,'kunal-40-evals.json'),'utf8')).games;const tag=(g,k)=>(g.match(new RegExp('\\['+k+' "([^"]*)"\\]'))||[])[1];
  const G=fs.readFileSync(path.join(FX,'kunal-40.pgn'),'utf8').split(/(?=\[Event )/).map(s=>s.trim()).filter(s=>/^\[/.test(s)&&REC[tag(s,'Link')]);const cards=[];
  for(const k of [9,13,14,15,17,20,31,33]){const g=G[k-1],e=REC[tag(g,'Link')].entry,me=tag(g,'White')==='Kunal2023'?'w':'b',P=E.loadSANs(E.parsePGN(g));
    P.plies.forEach((y,i)=>{const p=P.positions[i];if(p.turn!==me||!(E.winDrop(e.evW[i],e.evW[i+1],me)>=10)||!(e.bU&&e.bU[i]))return;cards.push(card(E.toFEN(p),e.bU[i],y.san,{no:Math.floor(i/2)+1}));});}
  const shape=(o)=>o.map(c=>c.fen+'|'+c.uci+'|'+(c.run||1));const wi=runs(cards),wo=runs(cards.map(c=>{const d=Object.assign({},c);delete d.no;return d;}));const rn=(o)=>o.filter(c=>c.run>1).length;
  L.say(cards.length>=30&&rn(wi)===8&&shape(wi).join()===shape(wo).join(),'TC-DR11g eight of his games: '+cards.length+' cards become '+wi.length+' with their numbers ('+rn(wi)+' of them a chance open for more than one move) and the same '+wo.length+' without',{with:wi.length,without:wo.length,runs:[rn(wi),rn(wo)]});
  const LIM=25000,r=spawnSync(process.execPath,[__filename,'--full'],{timeout:LIM,encoding:'utf8',env:process.env}),f=/^FULL (\d+) (\d+)$/m.exec(r.stdout||'');
  L.say(!!f&&f[1]==='300','TC-DR11h a full store of 300 cards with no number is read '+(f?'in '+f[2]+' ms and keeps its '+f[1]+' cards':'for more than '+LIM/1000+' s, and the app would stand still that long'),f?[f[1],f[2]]:String(r.signal||r.status));
}
async function phone(){const b=await L.launch({geo:'kunal761',name:'g536-kunal761',store:{ct_mymistakes:BLACK.slice(0,3),ct_pool:'3',ct_bril_reset_v1:'1'}});
  const words=()=>b.page.evaluate(()=>(document.body.innerText||'').replace(/\s+/g,' ').trim());let row='',st=null,said='',err=null;
  try{await b.open();await b.tile('Review');await b.settle(900);
    // RE-KEYED [batch 18, the reds after the merge; DR7 and batch 13 drew this card]: the card is read BY ITS PAINTED WORDS, its name and the line under it. Its button begins with the
    // icon square (a target sign, where the list's column has the room: his phone) and ends with a sentence kept for a screen reader, so the button's whole text neither began with
    // the name nor ended with the count, and this line read "" on a card that said "1 due today". It had not been run in a browser before the merge.
    row=await b.page.evaluate(()=>{const off=(n)=>{for(let e=n.parentElement;e;e=e.parentElement){const c=getComputedStyle(e);if(e.getAttribute('aria-hidden')==='true'||/inset\(50%\)/.test(c.clipPath||'')||c.display==='none'||c.visibility==='hidden')return true;}return false;};
      const words=(x)=>{const o=[];const w=document.createTreeWalker(x,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=(n.nodeValue||'').replace(/\s+/g,' ').trim();if(!t||off(n))continue;const g=document.createRange();g.selectNodeContents(n);const q=g.getBoundingClientRect();if(q.width>1&&q.height>1)o.push(t);}return o;};
      const e=[...document.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().width>1).map(words).find(w=>w[0]==='Practice mistakes');return e?e.join(' | '):'';});
    st=await b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_mymistakes')||'null');}catch(e){return null;}});}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
  L.say(row==='Practice mistakes | 1 due' /* RE-KEYED batch 18 DR12 (question 309, 24 Dec 2026): the box's name and its count, one word shorter each */&&Array.isArray(st)&&st.length===1&&st[0].run===3&&st[0].fen===BLACK[0].fen,'TC-DR11i his phone: three such cards in the store, and Review says "'+row+'"; the store holds '+(st&&st.length)+' card'+(st&&st.length===1?', there for '+st[0].run+' moves':'s')+(err?' ('+err+')':''),{row,n:st&&st.length});
  try{await b.tapText(/^Practice mistakes/,{wait:1500});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(900);await b.page.locator('[aria-label="Show move"]').first().click();await b.settle(700);
    await b.move('a5','c3',900);await b.settle(1500);said=await words();await b.shot('557-dr11-one-card-kunal761');}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
  const m=/This was there for \d+ moves in a row\./.exec(said);
  L.say(!!m&&m[0]==='This was there for 3 moves in a row.','TC-DR11j the drill\'s card, shown, says "'+(m?m[0]:'nothing of it')+'"'+(err?' ('+err+')':''),said.slice(0,300));
  L.say(b.errs.length===0,'TC-DR11k zero app errors',b.errs.slice(0,3));await b.close();}
L.run(async()=>{if(BLOCKS.includes('node'))node();if(BLOCKS.includes('phone'))await phone();},'536-older-mistake-cards-of-one-chance-are-one-card');
