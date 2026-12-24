'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3'; no review runs here - the stores are seeded and the merge is read.
// gates/regress/386-one-card-per-chance.js - A CHANCE THAT STAYS OPEN FOR SEVERAL OF HIS MOVES IN A ROW IN ONE GAME IS ONE DRILL CARD, IN THE
// BRILLIANT-MOVES DRILL AND IN THE MISTAKES DRILL, AND THE CARD SAYS HOW LONG IT WAS THERE. TC-R557oc1..oc7.
//
// WHY [#557 BR13, batch 18 B4; jobs/a-missed-brilliant-open-for-several-moves-in-a-row-makes-one-drill-card-2026-12-20]. His screenshot of the kinds
// sheet (4:49pm ET Sun 20 Dec 2026): "Isn't it redundant that you've given me 3 lessons for queen sacrifice from 3 consecutive moves from the same
// game"; his Desk 225 pick A, one card per chance; and "If this issue is repeated elsewhere please clear that up too". The stores a review fills, and
// what this build does with each: ct_mybrilliancies' MISSED cards (merged by kind on his consecutive turns); ct_mymistakes (merged by answer move on
// his consecutive turns); ct_mybrilliancies' PLAYED cards and the regrade's added cards (addB, played Brilliants only) and ct_followbril (a followed
// player's played Brilliants) - a played move is not a chance left open, so they are not merged. Cards carry no game id: "the same game, his next
// turn" is read off the positions (cardRunFollows: the next card is the position after his played move and a reply, one move number later).
//
// THE FIXTURE, built here with the shipped engine (gates/engine-extract.js): FT03 of gates/brilliant-fixed-tests.json (22...Qxc3, a queen sacrifice
// by the shipped brilKind), and the same Qxc3 still on after ...a6 Kh2 and ...b6 Kg1 - three positions, his three consecutive turns, each read
// 'queen-sac' by brilKind (printed). A fourth, after ...h6 Kh2 ...Rd7 Kg1, is a SEPARATE chance (it skips a turn).
//  TC-R557oc1 PRECONDITION / DENOMINATOR: the fixture's three positions read queen-sac, each follows the last by its played move and a reply; Review reached.
//  TC-R557oc2 the brilliant store (the run of three missed + one played greek gift): after the app loads it, ct_mybrilliancies holds ONE missed card,
//             the first move (no 22), run 3, and the played card untouched; the tile says '1 you missed'.
//  TC-R557oc3 the kinds sheet counts chances: the 'You missed them' shelf reads 1 and its chip 'Queen sacrifice 1'.
//  TC-R557oc4 the drill deals that one card and, once finished (Show move, then the move), its explanation says 'This was there for 3 moves in a row.'
//  TC-R557oc5 two separate chances in one game stay two cards (the run's first position and the fourth): two missed cards, no run line.
//  TC-R557oc6 the mistakes store (the same three positions with the same answer Qxc3, and one unrelated card): ct_mymistakes holds 2 cards after load,
//             the run's card with run 3; the mistakes drill's card, once shown, says 'This was there for 3 moves in a row.'
//  TC-R557oc7 a later review re-adding a later position of a run (the merged card plus a fresh card at no 23) folds it back: still one missed card.
//  and zero app errors.
// NOT COVERED: a review run end to end (the capture loop's own push is not driven - the merge runs on the store on every change, which this gate
// drives through load); a sync merge from another device; his look on his phone.
// CONTROL-RECORD: 0970b682 2026-12-21 total=24 red=10 scope=trial:301f3a572d73 how=#557 BR13 B4, the pairs break 386-no-merge (cardRuns merges nothing): TC-R557oc2, oc3, oc4, oc6, oc7 red at kunal761 and se (the sheet 'Queen sacrifice 3'); the real tree (trial 0f6fc9017c0e) 24/0, run-pairs CHECKED
// CONTROL-RECORD: 0970b682 2026-12-21 total=24 red=8 scope=trial:aad5fd3e5aad how=#557 BR13 B4, the pairs break 386-merge-any-two-of-a-kind (cardRunFollows always true): TC-R557oc5 (two chances made one) and three more red at kunal761 and se
// CONTROL-RECORD: 0970b682 2026-12-21 total=24 red=4 scope=trial:f412342284f9 how=#557 BR13 B4, the pairs break 386-no-run-line (runLine empty): TC-R557oc4 and oc6 red at kunal761 and se
const L=require('../lib');const E=require('../engine-extract.js');
const T=require('../brilliant-fixed-tests.json').tests;
const GEOS=(process.env.CT_G386_GEOS||'kunal761,se').split(',');
const san=(p,m)=>E.toSAN(p,m,E.applyMove(p.board,m));const mv=(p,s)=>E.getLegal(p).find(m=>E.cleanSAN(san(p,m))===E.cleanSAN(s));
const U=(m)=>E.rc2sq(m.fr,m.fc)+E.rc2sq(m.tr,m.tc)+(m.promo||'');
// the run: P0 -(a6,Kh2)-> P1 -(b6,Kg1)-> P2 -(h6,Kh2)-> P3 -(Rd7,Kg1)-> P4
const POS=[];{let p=E.fromFEN(T.find(x=>x.id==='FT03').fen);const steps=[['a6','Kh2'],['b6','Kg1'],['h6','Kh2'],['Rd7','Kg1']];POS.push(p);
  for(const [a,b] of steps){p=E.makeMove(p,mv(p,a));p=E.makeMove(p,mv(p,b));POS.push(p);}}
const PLAYED=['a6','b6','h6','Rd7','-'];
const qx=(i)=>U(mv(POS[i],'Qxc3'));
const BR=(i,no,extra)=>Object.assign({fen:E.toFEN(POS[i]),uci:qx(i),label:'Brilliant',missed:true,played:PLAYED[i],ts:1791000000000+i,last:null,why:'You give up the queen here, and it holds.',no},extra||{});
const MK=(i,no)=>({fen:E.toFEN(POS[i]),uci:qx(i),label:'Blunder',played:PLAYED[i],ts:1791000000000+i,last:null,why:'the queen takes on c3',hint:'look at c3',wc:{g:'Blunder',drop:25},no});
const ft01=(()=>{const t=T.find(x=>x.id==='FT01');const p=E.fromFEN(t.fen);const m=mv(p,t.san);return {fen:t.fen,uci:U(m),label:'Brilliant',ts:1791000000100,last:null,why:'You give up a piece here, and it holds.',no:20};})();
const RUN=[BR(0,22),BR(1,23),BR(2,24)];
const LINE=/This was there for 3 moves in a row\./;
const kinds=RUN.map(c=>E.brilKind(c));
const follows=[0,1].map(i=>{const g=E.fromFEN(RUN[i].fen);const pm=E.findMoveBySAN(g,RUN[i].played);if(!pm)return false;const g1=E.makeMove(g,pm);const want=RUN[i+1].fen.split(' ').slice(0,3).join(' ');return E.getLegal(g1).some(r=>E.toFEN(E.makeMove(g1,r)).split(' ').slice(0,3).join(' ')===want);});
const store=(b)=>b.page.evaluate(()=>{const J=k=>{try{return JSON.parse(localStorage.getItem(k)||'[]');}catch(e){return null;}};return {bril:J('ct_mybrilliancies'),mist:J('ct_mymistakes')};});
const bodyHas=(b,re)=>b.page.evaluate((src)=>{const r=new RegExp(src);return [...document.querySelectorAll('body *')].some(e=>{const q=e.getBoundingClientRect();return q.width>0&&q.height>0&&e.children.length===0&&r.test(e.textContent||'');})||r.test(document.body.innerText||'');},re.source);
const tileTxt=(b)=>b.page.evaluate(()=>{const t=document.querySelector('[data-ct="bril-tile"]');return t?(t.innerText||'').replace(/\s+/g,' ').trim():null;});
/* the card's explanation, shown once the move is (Show move): the run's line is there, not in the goal, whose reserve is fixed */
const goalTxt=async(b)=>{try{const sm=b.page.locator('[aria-label="Show move"]');if(await sm.count()){await sm.first().click();await b.settle(600);}
  const pl=await b.page.evaluate(()=>{const m=(document.body.innerText||'').replace(/\s+/g,' ')/* batch 18 LY26: in the white bubble the first sentence is its own line */.match(/Play ([^\s:.]+)(?:\. The two squares are lit|\. )/);return m?m[1]:'';/* RE-KEYED #557 BR12: a brilliant card's Show move says 'Play Qxc3. <what it does>' */});const u=/c3/.test(pl)?['a5','c3']:['b2','b7'];await b.move(u[0],u[1],700);await b.settle(1800);}catch(e){}
  return b.page.evaluate(()=>(document.body.innerText||'').replace(/\s+/g,' ').trim());};   /* Show move, then the shown move played: the explanation comes with the finish */
L.run(async()=>{
  L.say(kinds.every(k=>k==='queen-sac')&&follows.every(Boolean),'TC-R557oc1 PRECONDITION the fixture: the three positions read '+kinds.join(', ')+' by the shipped brilKind, and each follows the last by its played move and a reply ('+follows.join(', ')+'), source '+E.SOURCE_MD5);
  for(const geo of GEOS){const T0=geo+': ';
    // ── the brilliant store: the run + a played card
    {const b=await L.launch({geo,name:'g386-'+geo+'-bril',store:{ct_mybrilliancies:[...RUN,ft01],ct_bril_reset_v1:'1',ct_pool:'3'}});let ok=true,s=null,t=null,sh=null,g='';
      try{await b.open();await b.tile('Review');await b.settle(900);s=await store(b);t=await tileTxt(b);}catch(e){ok=false;L.note(T0+'bril: '+String(e).slice(0,160));}
      L.say(ok&&!!s&&Array.isArray(s.bril),T0+'TC-R557oc1 PRECONDITION Review reached with the brilliant store read back',{s:s&&s.bril&&s.bril.length});
      const miss=s&&Array.isArray(s.bril)?s.bril.filter(c=>c.missed):[];const pl=s&&Array.isArray(s.bril)?s.bril.filter(c=>!c.missed):[];
      L.say(miss.length===1&&miss[0].no===22&&miss[0].run===3&&Array.isArray(miss[0].runFens)&&miss[0].runFens.length===3&&pl.length===1&&pl[0].fen===ft01.fen&&!pl[0].run&&!!t&&/1 you missed/.test(t),
        T0+'TC-R557oc2 one missed card for the run ('+miss.length+' missed, the first no '+(miss[0]&&miss[0].no)+', run '+(miss[0]&&miss[0].run)+'), the played card untouched ('+pl.length+'), the tile "'+t+'"',{miss,pl:pl.length,tile:t});
      try{if(t)await b.page.locator('[data-ct="bril-tile"]').click();await b.settle(700);
        sh=await b.page.evaluate(()=>{const s=document.querySelector('[data-ct="bril-shelf-missed"]');if(!s)return null;return {head:((s.firstElementChild||{}).innerText||'').trim(),chips:[...s.querySelectorAll('[data-ct="bril-kind"]')].map(e=>(e.innerText||'').replace(/\s+/g,' ').trim())};});}catch(e){L.note(T0+'sheet: '+String(e).slice(0,120));}
      L.say(!!sh&&/· 1$/.test(sh.head)&&sh.chips.length===1&&/Queen sacrifice\D*1$/.test(sh.chips[0]),T0+'TC-R557oc3 the sheet counts chances: "'+(sh&&sh.head)+'", chips '+JSON.stringify(sh&&sh.chips),sh);
      try{await b.page.locator('[data-ct="bril-kind"][data-k="missed|queen-sac"]').click({timeout:3000});await b.settle(300);await b.page.locator('[data-ct="bril-lib-go"]').click({timeout:3000});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1200);g=await goalTxt(b);}catch(e){L.note(T0+'drill: '+String(e).slice(0,140));}
      L.say(LINE.test(g),T0+'TC-R557oc4 the drill\'s card, shown, says how long the chance was there: "'+((g.match(LINE)||[''])[0])+'"',g.slice(0,300));
      L.say(b.errs.length===0,T0+'TC-R557oc zero app errors (brilliant store)',b.errs.slice(0,3));await b.close();}
    // ── two separate chances
    {const b=await L.launch({geo,name:'g386-'+geo+'-two',store:{ct_mybrilliancies:[BR(0,22),BR(4,26)],ct_bril_reset_v1:'1',ct_pool:'3'}});let s=null,t=null;
      try{await b.open();await b.tile('Review');await b.settle(900);s=await store(b);t=await tileTxt(b);}catch(e){L.note(T0+'two: '+String(e).slice(0,160));}
      const miss=s&&Array.isArray(s.bril)?s.bril.filter(c=>c.missed):[];
      L.say(miss.length===2&&miss.every(c=>!c.run)&&!!t&&/2 you missed/.test(t),T0+'TC-R557oc5 two separate chances in one game stay two cards ('+miss.length+', runs '+miss.map(c=>c.run||1).join(',')+', the tile "'+t+'")',{miss:miss.length});
      L.say(b.errs.length===0,T0+'TC-R557oc zero app errors (two chances)',b.errs.slice(0,3));await b.close();}
    // ── a later review re-adds a later position of the run
    {const merged=Object.assign(BR(0,22),{run:3,runFens:RUN.map(c=>c.fen)});
      const b=await L.launch({geo,name:'g386-'+geo+'-readd',store:{ct_mybrilliancies:[BR(1,23),merged],ct_bril_reset_v1:'1',ct_pool:'3'}});let s=null;
      try{await b.open();await b.tile('Review');await b.settle(900);s=await store(b);}catch(e){L.note(T0+'readd: '+String(e).slice(0,160));}
      const miss=s&&Array.isArray(s.bril)?s.bril.filter(c=>c.missed):[];
      L.say(miss.length===1&&miss[0].no===22&&miss[0].run===3,T0+'TC-R557oc7 a fresh card for a later position of the run folds into it: '+miss.length+' missed card, no '+(miss[0]&&miss[0].no)+', run '+(miss[0]&&miss[0].run),{miss});
      L.say(b.errs.length===0,T0+'TC-R557oc zero app errors (re-add)',b.errs.slice(0,3));await b.close();}
    // ── the mistakes store
    {const other={fen:'4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1',uci:'b2b7',label:'Blunder',played:'Kd1',ts:1791000000200,last:null,why:'the queen gets behind the pawn',hint:'look up the file',wc:{g:'Blunder',drop:25},no:30};
      const b=await L.launch({geo,name:'g386-'+geo+'-mist',store:{ct_mymistakes:[MK(0,22),MK(1,23),MK(2,24),other],ct_pool:'3'}});let s=null,g='';
      try{await b.open();await b.tile('Review');await b.settle(900);s=await store(b);
        await b.tapText(/find the move you missed/,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1200);
        for(let k=0;k<3&&!LINE.test(g=await goalTxt(b));k++){const nx=b.page.locator('[data-ct="drill-next"]');if(!(await nx.count()))break;await nx.first().click();await b.settle(900);}}catch(e){L.note(T0+'mistakes: '+String(e).slice(0,160));}
      const m=s&&Array.isArray(s.mist)?s.mist:[];const run=m.find(c=>c.run);
      L.say(m.length===2&&!!run&&run.run===3&&run.no===22&&LINE.test(g),T0+'TC-R557oc6 the mistakes store holds '+m.length+' cards ('+(run?'the run\'s with run '+run.run:'no run')+') and its drill card says "'+(g.match(LINE)||[''])[0]+'"',{n:m.length,run:run&&{no:run.no,run:run.run},goal:g.slice(0,160)});
      L.say(b.errs.length===0,T0+'TC-R557oc zero app errors (mistakes)',b.errs.slice(0,3));await b.close();}
  }
},'386-one-card-per-chance');
