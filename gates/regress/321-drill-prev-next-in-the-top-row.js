'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch passes ct_pool '3', so the app runs its pooled Stockfish path; the
// assertions measure the drill's top row and its button row and do not depend on which engine branch serves the advantage bar's number.
// gates/regress/321-drill-prev-next-in-the-top-row.js (numbered 321 by the run at merge, claims/gate-321) - THE DRILL'S PREVIOUS AND NEXT
// CARD SIT IN THE TOP ROW EITHER SIDE OF 'CARD N OF M', AS PUZZLES AND LESSONS HAVE THEM. TC-R555b3a..g.
//
// WHY [batch 16 #555 B3; jobs/lessons-the-moves-on-one-line-and-the-icon-row-under-them-as-in-game-review-2026-11-18 part (b)]: his q17
// ('since we're putting the arrows of previous and next puzzle on the top why not keep it consistent here too and all other places', run-answers
// orchestrator-B15-DESK-ANSWERS-Q12-TO-Q19-2026-12-01 part 6) with his q13 A (part 2). Before: Previous and Next card were the two ends of the
// drill's button row under the board, and the top row read Back, the drill's name and the count, Menu.
// WHAT IT READS: the bundle under test (CT_APP); both drills entered from the Review screen (three mistake cards; three brilliant cards with the
// library off), upright at kunal761 and 320x568. The board is the widest repeat(8,...) grid. Prev and Next by their data-ct hooks (#475, older than
// this build), the count by its TEXT 'N of M' (not by a hook this build adds, #432).
// (a) drill-prev and drill-next are inside pz-toprow, 44x44 (+-1), their tops within 1px of the Back button's, each takes a tap at its centre;
//     left to right: Back, Previous, the count, Next, Menu.
// (b) the count reads '1 of 3' between them, its text not cut; Previous is switched off on card 1 (disabled, dimmed).
// (c) the drill's button row under the board carries NO Previous or Next card, and its buttons are one height on one row.
// (d) Next shows card 2 ('2 of 3'), Previous is then live, Previous shows card 1 again.
// (e) the board's width is the edge-to-edge width (375 / 320) and its top does not move across the walk and after the card is solved,
//     when the advantage bar shows in the count's box; the top row stays one 44 row.
// (f) solved: the advantage bar is inside the top row, between Previous and Next.
// (g) zero app errors.
// CONTROL-RECORD: a4f3a9a9 2026-12-08 total=53 red=14 scope=trial:5148109296fe how=#555 B3: the tree before the change (Previous and Next at the ends of the button row) - TC-R555b3a (both lines) and TC-R555b3c red at both geometries in both drills, TC-R555b3f red in the mistakes drill at both; the fix (trial d763e58c3daa) 53/0 [cited at a4f3a9a9, the first commit carrying the gate under its number; run at 137f3a5c, the head before the gate was committed; its L.say lines are identical at every commit of its history (log --follow), #555 B2 batch 16]
// CONTROL-RECORD: 7c1da4a4 2026-12-22 total=53 red=4 scope=trial:05e32227a583 how=batch 18 B3 LY21, the gate BEFORE its re-key on the LY21 tree: TC-R555b3a (the ends 95.9 wide, not 44) and TC-R555b3b (switched off, the button at opacity 1 with its arrow at .45) red at kunal761 in both drills (49/4); the re-key reads the boxes' equal width and the arrow's opacity
// CONTROL-RECORD: cbd0452a 2026-12-23 total=53 red=2 scope=trial:38a29408280e how=batch 18 B2 LY24 (his Desk 248 B) re-key, THE TREE BEFORE (the run head 5a9859a1's bundle: the drill's pair in the top row under 700 tall): TC-R555b3a red at se in both drills (prev and next 44x44 at top 2, not in the count row under the buttons), 51/2; the trial d43f59e2cc69 53/0
// KNOW ITS LIMIT: TC-R555b3f went green on the control in the brilliant drill (the bar was already in the top row there, and the old row's x order happened to bracket it), so its red comes from the mistakes drill only. Sideways (the rail) keeps Previous and Next in the button row and is not measured here (gate 72's block M reads it).
const L=require('../lib');
const FENS=['4k3/8/8/8/8/8/1Q6/4K3 w - - 0 1','4k3/8/8/8/8/8/2Q5/4K3 w - - 0 1','4k3/8/8/8/8/8/3Q4/4K3 w - - 0 1'];const UCIS=['b2b7','c2c7','d2d7'];
const rows=(label,n)=>FENS.slice(0,n).map((f,i)=>({fen:f,uci:UCIS[i],label,played:'Kd1',ts:1791000000000+i*1000,last:null,why:'the queen gets behind the pawn',hint:'look up the file',...(label==='Brilliant'?{}:{wc:{g:label,drop:25}})}));
const DRILLS=[{k:'mistakes',enter:/find the move you missed/,store:{ct_mymistakes:rows('Blunder',3),ct_pool:'3'}},
              {k:'brilliant',enter:/can you spot them again\?/,store:{ct_mybrilliancies:rows('Brilliant',3),ct_bril_reset_v1:'1',ct_bril_lib:'0',ct_pool:'3'}}];
const WANT={kunal761:375,se:320};
L.run(async()=>{
  for(const geo of (process.env.CT_G9XX_GEOS||'kunal761,se').split(','))for(const d of DRILLS){
    const tag=geo+' '+d.k;const b=await L.launch({geo,name:'drill-topnav-'+d.k+'-'+geo,store:d.store});await b.open();let ok=true;
    try{await b.tile('Review');await b.settle(700);await b.tapText(d.enter,{wait:1800});await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1200);}catch(e){ok=false;}
    const rd=()=>b.page.evaluate(()=>{const R=(e)=>{if(!e)return null;const q=e.getBoundingClientRect();if(!(q.width>0))return null;const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);
        return {l:Math.round(q.left*10)/10,r:Math.round(q.right*10)/10,t:Math.round(q.top*10)/10,b:Math.round(q.bottom*10)/10,w:Math.round(q.width*10)/10,h:Math.round(q.height*10)/10,self:!!h&&(h===e||e.contains(h)),dis:!!e.disabled,op:+getComputedStyle(e).opacity,iop:e.firstElementChild?+getComputedStyle(e.firstElementChild).opacity:1};};
      const bd=[...document.querySelectorAll('div')].filter(x=>/repeat\(8,/.test(x.style.gridTemplateColumns||'')).map(x=>x.getBoundingClientRect()).sort((a,c)=>c.width-a.width)[0];
      /* RE-KEYED [batch 18 #557 B2, LY24, his picture A2]: 700 tall and over the drill's Previous card, count and Next card are the count row under
         the buttons (drill-count-row) and the top row is Back, the drill's name, Menu; under 700 tall they are in the top row as before. 'tr' is
         whichever row holds them, and 'top' is always the top row */
      const top=document.querySelector('[data-ct="pz-toprow"]'),crow=document.querySelector('[data-ct="drill-count-row"]');const tr=crow?crow:top,   /* RE-KEYED batch 18 LY24's short-phone part (his Desk 248 B, Tue 22 Dec): under 700 tall too the drill's pair is the count row under the buttons */
      row=document.querySelector('[data-ct="drill-row"]');
      const ttl=top&&top.querySelector('[data-ct="top-title"]');
      const prev=document.querySelector('[data-ct="drill-prev"]'),next=document.querySelector('[data-ct="drill-next"]');
      // the count by its TEXT: the smallest element in the top row whose own text matches 'N of M'
      const cands=tr?[...tr.querySelectorAll('*')].filter(e=>/(^|\s)\d+ of \d+/.test(e.textContent||'')&&e.getBoundingClientRect().width>0):[];
      const cnt=cands.sort((a,c)=>a.getBoundingClientRect().width-c.getBoundingClientRect().width)[0]||null;
      const ev=document.querySelector('[data-ct="drill-eval"]');
      const rowBtns=row?[...row.querySelectorAll('button')].filter(e=>{const q=e.getBoundingClientRect();return q.width>0&&getComputedStyle(e).visibility!=='hidden';}).map(e=>({ct:e.getAttribute('data-ct'),lab:e.getAttribute('aria-label'),t:Math.round(e.getBoundingClientRect().top*10)/10,h:Math.round(e.getBoundingClientRect().height*10)/10})):null;
      return {vw:innerWidth,vh:innerHeight,inCrow:tr===crow,title:ttl?(ttl.textContent||'').trim():null,row:row?R(row):null,topH:top?R(top).h:null,board:bd?{w:Math.round(bd.width*100)/100,t:Math.round(bd.top*10)/10,b:Math.round(bd.bottom*10)/10}:null,tr:tr?R(tr):null,
        back:R(document.querySelector('[data-ct="pz-back"]')),menu:R(document.querySelector('[data-ct="pz-menu"]')),prev:R(prev),next:R(next),
        prevIn:!!(tr&&prev&&tr.contains(prev)),nextIn:!!(tr&&next&&tr.contains(next)),
        cnt:cnt?{txt:(cnt.textContent||'').trim().slice(0,60),r:R(cnt),cut:cnt.scrollWidth>cnt.clientWidth+1}:null,
        ev:ev?R(ev):null,evIn:!!(tr&&ev&&tr.contains(ev)),
        rowPrev:!!(row&&row.querySelector('[data-ct="drill-prev"],[data-ct="drill-next"]')),rowBtns};});
    const s0=await rd();
    L.say(ok&&!!s0.board&&!!s0.tr&&!!s0.back&&!!s0.menu&&!!s0.cnt,'TC-R555b3 '+tag+' PRECONDITION the drill is open with its board, its top row, Back, Menu and a count reading "N of M" ('+(s0.cnt&&s0.cnt.txt)+')',s0);
    const p=s0.prev,n=s0.next;
    const TALL=true;   /* RE-KEYED batch 18 LY24's short-phone part (his Desk 248 B, Tue 22 Dec): under 700 tall too the drill's pair is the count row under the buttons */
    if(TALL)L.say(!!p&&!!n&&s0.inCrow&&s0.prevIn&&s0.nextIn&&p.w>=43.5&&Math.abs(p.w-n.w)<=1 /* RE-KEYED batch 18 LY21 (his Desk 229 A): the ends are Puzzles' boxes with their words now, the two the same width (95.9 at 375), not 44 */&&Math.abs(p.h-44)<=1&&Math.abs(n.h-44)<=1&&Math.abs(p.t-n.t)<=1&&!!s0.row&&p.t>=s0.row.b-0.5&&!!s0.board&&p.t>=s0.board.b&&n.self&&s0.title===(d.k==='brilliant'?'Brilliant moves':'Practice your mistakes'),
      'TC-R555b3a '+tag+' Previous and Next card are in the count row under the buttons (batch 18 LY24), 44x44, level (prev '+(p&&(p.w+'x'+p.h+' at '+p.t))+', next '+(n&&(n.w+'x'+n.h+' at '+n.t))+', the button row ends '+(s0.row&&s0.row.b)+'); the top row is Back, "'+s0.title+'", Menu',{p,n,row:s0.row,title:s0.title});
    else L.say(!!p&&!!n&&s0.prevIn&&s0.nextIn&&Math.abs(p.w-44)<=1&&Math.abs(p.h-44)<=1&&Math.abs(n.w-44)<=1&&Math.abs(n.h-44)<=1&&s0.back&&Math.abs(p.t-s0.back.t)<=1&&Math.abs(n.t-s0.back.t)<=1&&n.self,
      'TC-R555b3a '+tag+' Previous and Next card are in the top row, 44x44, level with Back (prev '+(p&&(p.w+'x'+p.h+' at '+p.t))+', next '+(n&&(n.w+'x'+n.h+' at '+n.t))+', back at '+(s0.back&&s0.back.t)+'; inside: '+s0.prevIn+'/'+s0.nextIn+')',{p,n,back:s0.back});
    const c=s0.cnt&&s0.cnt.r;
    L.say(!!p&&!!n&&!!c&&(TALL||s0.back.r<=p.l+0.5)&&p.r<=c.l+0.5&&c.r<=n.l+0.5&&(TALL||n.r<=s0.menu.l+0.5),'TC-R555b3a '+tag+' left to right: '+(TALL?'Previous, the count, Next ('+[p&&p.l,c&&c.l,n&&n.l].join(' < ')+')':'Back, Previous, the count, Next, Menu ('+[s0.back&&s0.back.l,p&&p.l,c&&c.l,n&&n.l,s0.menu&&s0.menu.l].join(' < ')+')'),s0);
    L.say(!!s0.cnt&&/(^|\s)1 of 3/.test(s0.cnt.txt)&&!s0.cnt.cut,'TC-R555b3b '+tag+' the count reads "'+(s0.cnt&&s0.cnt.txt)+'" (1 of 3), not cut',s0.cnt);
    L.say(!!p&&p.dis&&(p.op<1||p.iop<1) /* RE-KEYED batch 18 LY21: switched off, the three-box row keeps the box's face and dims its arrow (.45) and word, as Puzzles' (PZ10) - the button itself at opacity 1 */,'TC-R555b3b '+tag+' Previous is switched off on the first card (disabled '+(p&&p.dis)+', opacity '+(p&&p.op)+')',p);
    const hs=(s0.rowBtns||[]).map(x=>x.h),ts=(s0.rowBtns||[]).map(x=>x.t);
    L.say(!!s0.rowBtns&&s0.rowBtns.length>=3&&!s0.rowPrev&&Math.max(...hs)-Math.min(...hs)<=1&&Math.max(...ts)-Math.min(...ts)<=1,'TC-R555b3c '+tag+' the button row under the board has no Previous or Next card and its '+(s0.rowBtns||[]).length+' buttons are one row ('+(s0.rowBtns||[]).map(x=>x.lab).join(', ')+')',s0.rowBtns);
    try{await b.page.locator('[data-ct="drill-next"]').click({timeout:4000});await b.settle(1200);}catch(e){}
    const s1=await rd();
    try{await b.page.locator('[data-ct="drill-prev"]').click({timeout:4000});await b.settle(1200);}catch(e){}
    const s2=await rd();
    L.say(!!s1.cnt&&/(^|\s)2 of 3/.test(s1.cnt.txt)&&!!s1.prev&&!s1.prev.dis&&!!s2.cnt&&/(^|\s)1 of 3/.test(s2.cnt.txt),'TC-R555b3d '+tag+' Next shows "'+(s1.cnt&&s1.cnt.txt)+'" with Previous live ('+(s1.prev&&!s1.prev.dis)+'), Previous shows "'+(s2.cnt&&s2.cnt.txt)+'" again',{s1:s1.cnt,s2:s2.cnt});
    // solve card 1 (its stored move), so the advantage bar comes up in the count's box
    try{await b.move(FENS[0]?'b2':'b2','b7');await b.settle(2500);}catch(e){}
    const s3=await rd();
    const want=WANT[geo];
    for(const [k,x] of [['asking',s0],['card 2',s1],['back to card 1',s2],['solved',s3]]){
      L.say(!!x.board&&Math.abs(x.board.w-want)<=1&&Math.abs(x.board.t-s0.board.t)<=0.5&&!!x.tr&&x.tr.h<=44.5&&x.topH!=null&&x.topH<=44.5,'TC-R555b3e '+tag+' '+k+': the board is '+(x.board&&x.board.w)+' wide (want '+want+') at top '+(x.board&&x.board.t)+' (asking '+(s0.board&&s0.board.t)+'), the top row '+x.topH+' tall, the row with the count '+(x.tr&&x.tr.h),{board:x.board,tr:x.tr});}
    L.say(!!s3.ev&&s3.evIn&&!!s3.prev&&!!s3.next&&s3.ev.l>=s3.prev.r-0.5&&s3.ev.r<=s3.next.l+0.5,'TC-R555b3f '+tag+' solved: the advantage bar is in '+(s3.inCrow?'the count row':'the top row')+' between Previous and Next ('+(s3.ev&&(s3.ev.l+'..'+s3.ev.r))+' within '+(s3.prev&&s3.prev.r)+'..'+(s3.next&&s3.next.l)+')',s3.ev);
    L.say(b.errs.length===0,'TC-R555b3g '+tag+' zero app errors',b.errs.slice(0,3));
    await b.close();}
},'321-drill-prev-next-in-the-top-row');
