'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path; the assertions
// measure the drill's count box, and the advantage bar's number does not matter to them (it only has to be on screen).
// gates/regress/395-drill-bar-keeps-the-drill-name.js - THE DRILL'S ADVANTAGE BAR DOES NOT TAKE THE DRILL'S NAME AWAY. TC-R557dr6a..f.
//
// WHY [#557 DR6, batch 18 B1; jobs/the-drills-eval-bar-hides-its-header-subtitle-2026-12-20]. His #556 recording: in the mistakes drill the eval bar
// sits where the header's subtitle line ('Mistakes drill') is, so once a card is solved the drill's name is gone. MEASURED on the tree before the fix
// (kunal761): the count box holds the count 'Card 1 of 2 ▾' and, under it, EITHER the name OR the bar - drill-count-kind is not rendered while
// drill-eval is. The text boxes never overlapped the bar (count text 7..22, bar 24..41 in a 2..46 box); the name was replaced, not covered.
// The fix puts the name on the count's own line while the bar is up ('Mistakes · 1 of 2 ▾', 'Brilliant · 1 of 2 ▾') when that fits the counter
// measured as drawn, and drops it as before where it does not (320 wide, 125% text): a name that does not fit is not cut, it is left out.
// WHAT IT READS: the bundle under test (CT_APP); both drills entered from Review (mistakes, brilliant moves with the library off), card 1 solved
// by its stored move, at kunal761 (375x761, 51/31) and 320x568.
//  a  PRECONDITION: before the move there is no bar and the box carries the name (drill-count-kind reads 'Mistakes drill' / 'Brilliant')
//  b  solved: the bar is on screen inside the counter, and no text in the count box (the count line, the bar's own numbers) overlaps the bar's
//     rect except the numbers that sit INSIDE it by design; the count line and the bar do not intersect
//  c  kunal761: the count line reads the drill's name and 'N of M' (e.g. 'Mistakes · 1 of 2 ▾'), whole (not cut), inside the counter
//  d  320: whatever the count line says it is whole (not cut) and the bar is still there; the name may be left out for width
//  e  the board's top and the top row's height are the same before the move and after it
//  f  zero app errors
// CONTROL-RECORD: 1195b09e 2026-12-20 total=25 red=4 scope=trial:5de12fdb86b7 how=#557 B1 pairs break 557-dr6-count-line-over-the-bar (bar pulled 9px up under the count line): TC-R557dr6b line and TC-R557dr6b overlap red at kunal761 and 320x568
// CONTROL-RECORD: 1195b09e 2026-12-20 total=25 red=2 scope=trial:6511c3539a67 how=#557 B1 pairs break 557-dr6-name-never-shown (the tree before the fix, name never drawn): TC-R557dr6c red at kunal761 in both drills
// CONTROL-RECORD: 1195b09e 2026-12-20 total=25 red=2 scope=trial:b56701d27e72 how=#557 B1 pairs break 557-dr6-name-shown-without-fit (name forced in at 320): TC-R557dr6d red in both drills at 320x568
const L=require('../lib');
const FENS=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1'];const UCIS=['b2b7','c2c7'];
const rows=(label)=>FENS.map((f,i)=>({fen:f,uci:UCIS[i],label,played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the pawn',hint:'look up the file',...(label==='Brilliant'?{}:{wc:{g:label,drop:25}})}));
const DRILLS=[{k:'mistakes',name:/Mistakes/,kind:/Mistakes drill/,enter:/find the move you missed/,store:{ct_mymistakes:rows('Blunder'),ct_pool:'3'}},
              {k:'brilliant',name:/Brilliant/,kind:/brilliant|Your moves/i,enter:/can you spot them again\?/,store:{ct_mybrilliancies:rows('Brilliant'),ct_bril_reset_v1:'1',ct_bril_lib:'0',ct_pool:'3'}}];
const READ=()=>{const R=(q)=>({l:q.left,t:q.top,r:q.right,b:q.bottom});
  const c=document.querySelector('[data-ct="drill-counter"],[data-ct="drill-count"]');const tr=document.querySelector('[data-ct="pz-toprow"]');
  const bd=[...document.querySelectorAll('div')].filter(x=>/repeat\(8,/.test(x.style.gridTemplateColumns||'')).map(x=>x.getBoundingClientRect()).sort((a,d)=>d.width-a.width)[0];
  if(!c)return {vw:innerWidth,c:null,board:bd?bd.top:null,trh:tr?tr.getBoundingClientRect().height:null};
  const tx=c.querySelector('[data-ct="drill-count-txt"]'),ev=c.querySelector('[data-ct="drill-eval"]'),kd=c.querySelector('[data-ct="drill-count-kind"]');
  const rng=(e)=>{const r=document.createRange();r.selectNodeContents(e);return R(r.getBoundingClientRect());};
  const cq=R(c.getBoundingClientRect());const tq=tx?rng(tx):null,eq=ev?R(ev.getBoundingClientRect()):null;
  const inter=(a,d)=>!!a&&!!d&&a.l<d.r-0.5&&d.l<a.r-0.5&&a.t<d.b-0.5&&d.t<a.b-0.5;
  return {c:cq,txt:tx?(tx.textContent||'').trim():null,tq,tcut:tx?tx.scrollWidth>tx.clientWidth+1:null,tin:!!tq&&tq.l>=cq.l-0.5&&tq.r<=cq.r+0.5,
    ev:eq,evIn:!!ev&&c.contains(ev),kind:kd?(kd.textContent||'').trim():null,kindShown:!!kd&&kd.getBoundingClientRect().width>0,
    overlap:inter(tq,eq),vw:innerWidth,board:bd?Math.round(bd.top*10)/10:null,trh:tr?Math.round(tr.getBoundingClientRect().height*10)/10:null};};
L.run(async()=>{
  for(const geo of (process.env.CT_G395_GEOS||'kunal761,se').split(','))for(const d of DRILLS){
    const tag=geo+' '+d.k+' ';const b=await L.launch(L.geoOpts({geo,name:'395-'+d.k+'-'+geo,store:d.store}));await b.open();let ok=true,s0=null,s1=null;
    try{await b.tile('Review');await b.settle(700);await b.tapText(d.enter,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1200);
      s0=await b.page.evaluate(READ);await b.move('b2','b7');await b.settle(2500);s1=await b.page.evaluate(READ);}catch(e){ok=false;L.note(tag+'drive: '+String(e).slice(0,160));}
    L.say(ok&&!!s0&&!s0.ev&&d.kind.test(s0.kind||''),tag+'TC-R557dr6a PRECONDITION: before the move there is no bar and the box carries the drill\'s name ('+(s0&&s0.kind)+')',s0);
    L.say(!!s1&&!!s1.ev&&s1.evIn&&s1.ev.b-s1.ev.t>=10&&s1.ev.l>=0&&s1.ev.r<=s1.vw+0.5,tag+'TC-R557dr6b the bar is on screen inside the counter after the move',s1);
    L.say(!!s1&&!!s1.tq&&!!s1.ev&&!s1.overlap&&s1.tq.b<=s1.ev.t+0.5,tag+'TC-R557dr6b the count line ends above the bar and does not touch it ('+(s1&&s1.tq&&Math.round(s1.tq.b*10)/10)+' vs '+(s1&&s1.ev&&Math.round(s1.ev.t*10)/10)+')',s1);
    if(L.geoIs(geo,375,761))L.say(!!s1&&d.name.test(s1.txt||'')&&/\d+ of \d+/.test(s1.txt||'')&&s1.tcut===false&&s1.tin,tag+'TC-R557dr6c the count line reads the drill\'s name and the count, whole and inside the counter: "'+(s1&&s1.txt)+'"',s1);
    else L.say(!!s1&&/\d+\s*(of|\/)\s*\d+/.test(s1.txt||'')&&s1.tcut===false&&s1.tin,tag+'TC-R557dr6d the count line is whole and inside the counter ("'+(s1&&s1.txt)+'"); the name may be left out for width',s1);
    L.say(!!s0&&!!s1&&s0.board!=null&&s0.board===s1.board&&s0.trh===s1.trh&&s1.trh>=43.5&&s1.trh<=44.5+2,tag+'TC-R557dr6e the board\'s top and the top row\'s height do not change when the bar comes up ('+(s0&&s0.board)+'/'+(s1&&s1.board)+', row '+(s0&&s0.trh)+'/'+(s1&&s1.trh)+')',{s0,s1});
    L.say(b.errs.length===0,tag+'TC-R557dr6f zero app errors',b.errs.slice(0,3));
    await b.close();
  }
},'395-drill-bar-keeps-the-drill-name');
// SELECTOR-OPENED: drill-count-kind reading=presence TC-R557dr6a reads the name's line by this hook before the move; absent it the precondition reds
// SELECTOR-OPENED: drill-count-txt reading=presence the count line is read through this hook; absent it reads null and b, c and d red
// SELECTOR-OPENED: drill-eval reading=presence the bar is read through this hook; absent it reads null and b reds
// SELECTOR-OPENED: drill-counter reading=presence the counter box is the container every reading is taken inside; absent it reads null and reds
// SELECTOR-OPENED: pz-toprow reading=presence the top row's height is read through it; absent it reads null and e reds
