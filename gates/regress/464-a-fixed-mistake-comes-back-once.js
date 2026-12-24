'use strict';
// gates/regress/464-a-fixed-mistake-comes-back-once.js - A MISTAKE ANSWERED RIGHT LEAVES THE DRILL FOR 3 TO 7 DAYS, COMES BACK ONCE, AND GOES AFTER ITS
// SECOND RIGHT ANSWER; REVIEW'S DRILL ROW SAYS HOW MANY ARE DUE TODAY. TC-DR7a..q.
//
// WHY [batch 18 #557 B8; jobs/a-fixed-mistake-comes-back-once-2026-12-23, his pick of 23 Dec 2026; the app audit's finding A4-11]: a saved mistake left the phone
// for good the moment he played the right move once - three saved cards read 3, 2, 1, 0 in one visit - and the drill's row went from Review with the last one.
// One right answer minutes after seeing the card proves little. What he agreed to: "A mistake answered right stays in the drill for one more showing 3 to 7
// days later and goes after that second right answer; a wrong answer then starts it again. Review's drill row says how many are due (2 due today). Cards already
// cleared stay cleared." The date is the phone's own; a clock set back must neither lose a card nor keep it away for ever; the list is shared by his devices,
// so a phone on an older build must not wipe where a card stands.
// THE ENGINE BRANCH: every launch passes ct_pool '3'; nothing asserted depends on the engine.
// WHAT IT READS. Block 'node': the shipped functions of chess.jsx (gates/engine-extract.js), no browser. Blocks 'days', 'after', 'clock', 'end' and 'sizes': the bundle under
// test (CT_APP) with THE PAGE'S CLOCK MOVED - midday on 24 Dec 2026 plus g464_day whole days, kept in the page's own store so that a reload is a new day; both
// Date.now() and new Date() follow it. Review's drill row is found by its painted words ('Practice your mistakes') and the count by its words ('2 due today');
// the card on the board by the words of its task ('you played Kf1 here'); what is saved is read from the saved list itself (ct_mymistakes) - never by a hook
// this change added (CLAUDE.md, #432: a check that reads only what the fix added cannot see the defect the fix removes).
//  TC-DR7a NODE the wait: over 403 positions a right answer takes a new card out of the drill for 3 to 7 whole days (every length is met), the same number each
//          time for the same position, and the card is in the drill again on every day from then on.
//  TC-DR7b NODE its return: a right answer takes the card off the list; a wrong one starts it again (in the drill at once, and the next right answer waits 3 to 7
//          days from that day); finishing with the answer shown waits again; while it waits, a right or a wrong answer (Go again the same day) changes nothing.
//  TC-DR7c NODE the clock: after a right answer the phone's date is set to each day from 800 back to 800 ahead: the card is on the list on all of them, and out of
//          the drill only from the day before the answer up to the day it is due, 8 days at most; set back 60 days, a right answer waits 3 to 7 days by that clock.
//  TC-DR7d NODE a field that makes no sense never takes a card out of the drill.
//  TC-DR7e NODE the account: a copy from a phone that does not know the field never wipes it, whichever list is newer, on this phone's merge or on the older
//          phone's own; of two phones' answers the later stands; a card that has gone stays gone.
//  TC-DR7f NODE the full list: a card answered right once gives way before one he has not solved.
//  TC-DR7g DAY 0, three saved mistakes: the row reads 'Practice your mistakes' and '3 due today', and the drill opens on card 1 of 3.
//  TC-DR7h one answered right and the app opened again: the card is still saved, the row reads '2 due today', the drill opens on 1 of 2, without that card, and
//          the coach's plan on Home says 2 positions too.
//  TC-DR7i all three answered right: the end card says they come back once, in 3 to 7 days; Review's row deals nothing today (since DR10 it stays, faded: "None due today"), and all three are still saved. And at
//          every size named in ENDS the end card with those words is whole, over no part of the board, its buttons 44 tall (where there is no room for them it is
//          LY24's short card, which says how many were fixed).
//  TC-DR7j the days after, one by one: nothing to deal on days 1 and 2; on days 3 to 7 the row's count is the number of cards whose day has come; all three on day 7.
//  TC-DR7k DAY 7: the card answered right goes from the list for good.
//  TC-DR7l DAY 7: the card answered wrong and then right stays saved and is out of the drill for 3 to 7 days again; so does
//  TC-DR7m the card finished with the answer shown; and the end card says he fixed 2 of 3 and 1 of them comes back (PZ20: a card finished with the answer shown is not one he fixed).
//  TC-DR7n DAY 14: those two are due ('2 due today'); both answered right, nothing is left - the same day, after a reload, and on day 60.
//  TC-DR7o THE CLOCK in the app: a card answered today is out of the drill today and with the clock a day back (a flight west); with the clock 60 days back it is due;
//          answered right there it waits by that clock and is due 7 days later at the latest; a card whose saved day is 400 days off is due; and an app left open on
//          Review counts the new day's cards when he comes back to it.
//  TC-DR7p a card finished with the review's second move is still due, also after he has looked back at it from the next card.
//  TC-DR7q THE ROW AT EVERY SIZE, with 3 and with 128 cards due: the name and the count are whole inside the row's card, the count on one line, 12 points or more,
//          under the name; the card is as tall as the Brilliant card beside it, 44 or more, inside the screen; and that card holds its own name too. RED on the tree of the
//          first whole run (bundle 32f2ea9a3ca2, 115 pass, 2 fail): at 568x320 the list's column is 246 wide, and beside the icon square a card of 119 had 57 for its
//          words, so the name ran 4.8 past the card's right edge and '128 due today' 18.7, over the card beside it. The pair drops its icon squares there now, as it did under 360 wide.
// KNOW ITS LIMIT: headless DejaVu, not his fonts: the count's fit is measured in a face wider than his phone's. Two real phones are not driven: the account is read
// at the merge the app runs (TC-DR7e). The server's clock is not asked, by design: the date is the phone's own.
// CT_G464_BLOCKS=<node,days,after,clock,end,sizes> and CT_G464_GEOS=<a,b> narrow the run (a scoped run is never the whole gate). 'after' (day 14 on) goes on from the list
// 'days' left behind; run on its own it starts from the same two cards, waiting since day 7.
// CONTROL-RECORD: c33d8904 2026-12-24 total=6 red=2 scope=env:CT_G464_BLOCKS=node how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/a-fixed-mistake-comes-back-once-2026-12-23.json, break a-clock-set-back-keeps-the-card-away: with the phone's date set back the card waits for its old day, 65 days away at 60 days back and for ever at a clock years off, where it should be due - red: TC-DR7c, TC-DR7d; the code as it stands 6 of 6 in the same scope
const L=require('../lib');const R=require('../drive/review');const Z=require('../drive/puzzles');
const BLOCKS=(process.env.CT_G464_BLOCKS||'node,days,after,clock,end,sizes').split(',');
const GEOS=(process.env.CT_G464_GEOS||'kunal761,se,w360,390,w761h375,w568h320,w820h1180,w1280h800').split(',');
const ENDS=(process.env.CT_G464_GEOS||'kunal761,se,w360,w375h667,w812h375,w568h320').split(',');
let E=null,eErr='';try{E=require('../engine-extract');}catch(e){eErr=String(e&&e.message||e).split('\n')[0].replace(/^.*engine-extract: /,'').slice(0,160);}
const HAS=!!(E&&typeof E.mistakeRight==='function'&&typeof E.mistakesDue==='function');

// ── the cards: three positions from real play, told apart by the move he had played ──
const wc={g:'Mistake',drop:15,v:1};
const CARDS=[
  {fen:'6k1/5ppp/8/3q3R/8/8/5PPP/3R2K1 w - - 0 1',uci:'d1d5',label:'Mistake',played:'Kf1',ts:3,last:null,wc,why:'the rook takes the queen, which nothing guards',hint:'Look at what stands undefended.'},
  {fen:'rn2kb1r/p3qppp/2p2n2/1N2p1B1/2B1P3/1Q6/PPP2PPP/R3K2R b KQkq - 0 1',uci:'e7b4',label:'Mistake',played:'cxb5',ts:2,last:null,wc,why:'the check brings the queens off',hint:'A check can end the danger.'},
  {fen:'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR b KQkq - 3 3',uci:'g8f6',label:'Blunder',played:'Nd4',ts:1,last:null,wc:{g:'Blunder',drop:60,v:1},why:'the knight stands between the queen and f7',hint:'White threatens mate on f7.'}];
const K='Kf1',W='cxb5',S='Nd4';   // on day 7: answered right, answered wrong first, finished with the answer shown
const SOL={Kf1:['d1','d5'],cxb5:['e7','b4'],Nd4:['g8','f6']},BAD={Kf1:['g2','g3'],cxb5:['a7','a6'],Nd4:['a7','a6']};
const DAY=86400000,D0=1763000000000;
const G=[];for(let i=0;i<10;i++)G.push({src:'cc',acct:'jsmiller1112',white:'Jsmiller1112',black:'Opp'+i,wr:i%2?'win':'resigned',tc:'blitz',date:D0-i*DAY,pgn:R.PGN_OPERA});
const STORE={ct_acctask_swept:'1',ct_ccuser:'',ct_liuser:'',ct_accts:['cc:jsmiller1112'],ct_acctgames:{'cc:jsmiller1112':G},ct_mymistakes:CARDS,ct_pool:'3',ct_bril_reset_v1:'1'};
// 128 cards the drill can play; typeV 1 with no type, as the app keeps a card whose type cannot be read, so no type's own number counts them (gate 72, block J)
const MANY=Array.from({length:128},(_,i)=>({fen:'4k3/8/8/8/8/8/1Q6/4K3 w - - 0 '+(i+1),uci:'b2b7',label:'Blunder',played:'Kd1',ts:1791000000000-i*1000,last:null,why:'w'+i,hint:'h'+i,typeV:1,type:null,wc:{g:'Blunder',drop:25,v:1}}));

// ── the page's clock: midday on 24 Dec 2026, plus the whole days kept in the page's store ──
const DAY0=Math.round(Date.UTC(2026,11,24)/DAY);
const CLOCK=()=>{try{const Rl=Date,p0=performance.now();
  const now=()=>{let n=0;try{n=+(localStorage.getItem('g464_day')||0)||0;}catch(e){}return new Rl(2026,11,24+n,12,0,0).getTime()+Math.round(performance.now()-p0);};
  const D=function(...a){if(!new.target)return new Rl(now()).toString();return a.length?new Rl(...a):new Rl(now());};
  D.prototype=Rl.prototype;D.now=now;D.parse=Rl.parse;D.UTC=Rl.UTC;window.Date=D;}catch(e){}};

// ── reads, in the page ──
const READ=()=>{
  const R0=(q)=>({l:q.left,t:q.top,r:q.right,b:q.bottom,w:q.width,h:q.height,cx:q.left+q.width/2,cy:q.top+q.height/2});
  const sr=(n)=>{for(let e=n.nodeType===1?n:n.parentElement;e;e=e.parentElement){const c=getComputedStyle(e);if(/inset\(50%\)/.test(c.clipPath||'')||c.display==='none'||c.visibility==='hidden')return true;}return false;};
  const painted=(root)=>{const out=[];const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const t=(n.nodeValue||'').replace(/\s+/g,' ').trim();if(!t||sr(n))continue;const rg=document.createRange();rg.selectNodeContents(n);const q=rg.getBoundingClientRect();if(q.width<1||q.height<1)continue;
    out.push({t,r:R0(q),lines:new Set([...rg.getClientRects()].filter(x=>x.width>1).map(x=>Math.round(x.top))).size,fs:parseFloat(getComputedStyle(n.parentElement).fontSize)});}return out;};
  const btns=[...document.querySelectorAll('button')].filter(e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1;}).map(e=>({e,p:painted(e)}));
  const tile=btns.find(x=>x.p.some(y=>y.t==='Practice mistakes')),bril=btns.find(x=>x.p.some(y=>/^Brilliant moves$/.test(y.t)));   // RE-KEYED batch 18 DR12 (question 309, 24 Dec): the boxes' names have no 'your', the count is '3 due'
  const dueP=tile?tile.p.find(y=>/^\d+ due$/.test(y.t)):null;
  // RE-KEYED batch 18 DR10: the row is always there; while the drill deals nothing it is faded and says so under its name. `tile` stays the row that deals cards; `idle` is the faded row's line.
  const idle=tile&&!dueP?(tile.p.find(y=>y.t!=='Practice mistakes'&&/[A-Za-z]/.test(y.t))||{t:''}).t:null;
  let st=[];try{st=JSON.parse(localStorage.getItem('ct_mymistakes')||'[]')||[];}catch(e){}
  const pack=(x)=>x?{...R0(x.e.getBoundingClientRect()),p:x.p}:null;const tb=document.querySelector('[data-ct="tabbar"]'),tq=tb&&tb.getBoundingClientRect();
  return {rows:[...document.querySelectorAll('[data-ct="game-row"]')].slice(0,4).map(e=>e.getBoundingClientRect()).map(q=>[Math.round(q.top*10)/10,Math.round(q.bottom*10)/10]),tab:tq&&tq.height>0?tq.top:innerHeight,games:document.querySelectorAll('[data-ct="game-row"]').length,tile:dueP?pack(tile):null,idle,bril:pack(bril),due:dueP?parseInt(dueP.t,10):null,dueP:dueP||null,
    sr:tile?(tile.e.textContent||'').replace(/\s+/g,' '):'',saved:st.map(c=>(c&&c.played)||'?'),again:st.map(c=>(c&&c.again)||null),vw:innerWidth,vh:innerHeight};};
const CARD=()=>{const top=document.querySelector('[data-ct="pz-top"]');if(!top)return null;
  const txt=(n)=>{let s='';n.childNodes.forEach(c=>{if(c.nodeType===3)s+=c.nodeValue;else if(c.nodeType===1){const p=c.getAttribute('data-san-piece');s+=p?p:txt(c);}});return s;};
  const m=/you played (\S+) here/.exec(txt(top).replace(/\s+/g,' '));
  const cnt=/(\d+) of (\d+)/.exec([...document.querySelectorAll('[data-ct="drill-count-row"],[data-ct="pz-top"]')].map(e=>(e.innerText||'').replace(/\s+/g,' ')).join(' | '));
  // the end card by its words: the smallest box that holds 'you fixed N' (a run of one card: 'only card: you found it', batch 18 DR8) and both its buttons
  const end=[...document.querySelectorAll('div')].filter(e=>/you fixed \d+|only card: /i.test(e.textContent||'')&&/Go again/.test(e.textContent||'')&&/Review/.test(e.textContent||'')&&e.getBoundingClientRect().height>1).sort((p,q)=>p.textContent.length-q.textContent.length)[0];
  return {played:m?m[1]:null,done:/\u2713 (White|Black) to move/.test(txt(top)),shown:/\u{1F441} ?(White|Black) to move/u.test(txt(top)),i:cnt?+cnt[1]:null,n:cnt?+cnt[2]:null,msg:'',end:end?(end.innerText||'').replace(/\s+/g,' ').trim():null};};
// a reading of the card with what the app said (the white bubble, found by its colour and its words: drive/puzzles said())
const look=async(b)=>{const c=await b.page.evaluate(CARD);if(c){const w=await Z.said(b);c.msg=w?w.t:'';}return c;};

// the end card, by its words: its box against the board, every line of its words inside it, its two buttons
const ENDCARD=()=>{const box=[...document.querySelectorAll('div')].filter(e=>/you fixed \d+|only card: /i.test(e.textContent||'')&&/Go again/.test(e.textContent||'')&&/Review/.test(e.textContent||'')&&e.getBoundingClientRect().height>1).sort((p,q)=>p.textContent.length-q.textContent.length)[0];if(!box)return null;
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')).map(d=>d.getBoundingClientRect()).sort((p,q)=>q.width-p.width)[0],r=box.getBoundingClientRect();
  const ox=Math.min(r.right,g.right)-Math.max(r.left,g.left),oy=Math.min(r.bottom,g.bottom)-Math.max(r.top,g.top);const cut=[];let lines=0;
  const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!/\S/.test(n.data)||n.parentElement.closest('button'))continue;const q=document.createRange();q.selectNodeContents(n);for(const k of q.getClientRects()){if(k.width<1)continue;lines++;let lim=r;for(let x=n.parentElement;x&&x!==box;x=x.parentElement){if(/hidden|clip/.test(getComputedStyle(x).overflowX))lim=x.getBoundingClientRect();}
      if(k.left<lim.left-0.5||k.right>lim.right+0.5||k.top<r.top-0.5||k.bottom>r.bottom+0.5||k.right>innerWidth+0.5||k.bottom>innerHeight+0.5)cut.push([n.data.trim().slice(0,30),Math.round(k.left),Math.round(k.right)]);}}
  return {card:[r.left,r.top,r.right,r.bottom].map(v=>Math.round(v*10)/10),board:{t:g.top,w:g.width},over:ox>0.5&&oy>0.5?Math.round(Math.min(ox,oy)*10)/10:0,lines,cut,
    btns:[...box.querySelectorAll('button')].map(k=>{const q=k.getBoundingClientRect();const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return {n:(k.innerText||'').trim(),h:q.height,hit:!!h&&k.contains(h)};})};};

// ── drives ──
const opener=(b)=>async(n)=>{   // the app opened on day n, on Review
  await b.page.evaluate(v=>localStorage.setItem('g464_day',String(v)),n);await b.open();try{await b.tile('Review');}catch(e){L.note('Review did not open on day '+n+': '+String(e).slice(0,100));}
  await b.settle(900);return b.page.evaluate(READ);};
const enter=async(b,r)=>{if(!r||!r.tile)return null;await b.page.mouse.click(r.tile.cx,r.tile.cy);try{await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:8000});}catch(e){return null;}await b.settle(900);return look(b);};
const play=async(b,mv)=>{if(!mv)return null;try{await b.move(mv[0],mv[1],700);await b.settle(700);}catch(e){return null;}return look(b);};
const next=async(b)=>{try{await b.tapCt('drill-next',700);}catch(e){return null;}await b.settle(300);return look(b);};
const solved=(c)=>!!c&&c.done&&/^\u{1F389}/u.test(c.msg);
// RE-KEYED [batch 18 PZ19, jobs/puzzle-words-hint-wrong-move-shown-finish-and-journey-end-2026-12-23: 'a finish with the answer shown is drawn in the blue of the Show line ... not in the
// green of a real solve', a mistakes card too]: A CARD FINISHED WITH THE ANSWER SHOWN IS NOT DRAWN AS A SOLVE. Its task carries the eye of the Show line where a solve has the tick, so
// solved() above, which asks for the tick, read the day-7 card finished that way as not finished (123 pass, 2 fail on c3d44714; the days it read were right). Such an end is read here by
// what PZ19 draws: the eye on the task (it is there only once the card is finished: before the move the task has its target), no tick, and words of the app's that are not the Show
// line any more. Which mark those words start with is not this gate's to hold (gate 509 reads the look of a shown finish).
const shownEnd=(c,showLine)=>!!c&&c.shown&&!c.done&&!!c.msg&&c.msg!==showLine;
const short=(r)=>r&&{games:r.games,tile:!!r.tile,idle:r.idle,due:r.due,saved:r.saved,again:r.again};

let LEFT=null;   // the saved list as the return showing on day 7 left it
L.run(async()=>{
  // ════════ node: the shipped rule ════════
  if(BLOCKS.includes('node')){
    const N=(t,f)=>{if(!HAS){L.say(false,t+' (the app has no such rule'+(eErr?': '+eErr:'')+')');return;}let r;try{r=f();}catch(e){r={ok:false,d:{err:String(e).slice(0,200)}};}L.say(r.ok,t+(r.m?' ('+r.m+')':''),r.d);};
    const at=(n)=>new Date(2026,11,24+n,12).getTime(),day=(n)=>DAY0+n;
    const FENS=CARDS.map(c=>c.fen).concat(Array.from({length:400},(_,i)=>'4k3/8/8/8/8/8/1Q6/4K3 w - - 0 '+(i+1)));
    const right=(l,f,n,shown)=>E.mistakeRight(l,f,at(n),!!shown),wrong=(l,f,n)=>E.mistakeWrong(l,f,at(n)),due=(l,n)=>E.mistakesDue(l,E.dayNo(at(n))).length;
    const waitOf=(l,n)=>{for(let d=0;d<60;d++)if(due(l,n+d)>0)return d;return null;};   // whole days from day n until the drill deals it
    const inWin=(w)=>w>=3&&w<=7;
    N('TC-DR7a NODE a right answer on a new card takes it out of the drill for 3 to 7 whole days, the same number for the same position, and it is in the drill on every day after that',()=>{
      if(E.dayNo(at(0))!==DAY0)return {ok:false,d:{dayNo:E.dayNo(at(0)),want:DAY0}};
      const seen={},bad=[];for(const f of FENS){const l=right([{fen:f,uci:'b2b7'}],f,0),w=waitOf(l,0),w2=waitOf(right([{fen:f,uci:'x'}],f,100),100);let after=true;for(let d=w;d<w+30;d++)if(due(l,d)!==1)after=false;
        if(l.length!==1||!inWin(w)||w2!==w||!after)bad.push([f.slice(-12),w,w2,after]);seen[w]=(seen[w]||0)+1;}
      return {ok:bad.length===0&&Object.keys(seen).length===5,m:FENS.length+' positions, days waited '+JSON.stringify(seen),d:{bad:bad.slice(0,4)}};});
    N('TC-DR7b NODE on its return a right answer takes the card off the list, a wrong one starts it again and the next right answer waits 3 to 7 days from that day, and finishing with the answer shown waits again; while it waits nothing changes it',()=>{
      const bad=[];for(const f of FENS.slice(0,60)){const l0=[{fen:f,uci:'b2b7'},{fen:'other',uci:'a1a2'}];const l1=right(l0,f,0),w=waitOf([l1[0]],0);
        const gone=right(l1,f,w);const wr=wrong(l1,f,w),wrDue=due([wr[0]],w)===1&&due([wr[0]],w+1)===1,wr2=right(wr,f,w),sh=right(l1,f,w,true);
        const still=right(l1,f,0)===l1&&wrong(l1,f,0)===l1&&right(l1,f,w-1)===l1&&wrong(l1,f,w-1)===l1&&wrong(l0,f,0)===l0;
        const ok=gone.length===1&&gone[0].fen==='other'&&wr.length===2&&wrDue&&wr2.length===2&&inWin(waitOf([wr2[0]],w))&&sh.length===2&&inWin(waitOf([sh[0]],w))&&still&&right(wr2,f,w+waitOf([wr2[0]],w)).length===1;
        if(!ok)bad.push({f:f.slice(-10),w,gone:gone.length,wrDue,wr2:waitOf([wr2[0]],w),sh:waitOf([sh[0]],w),still});}
      return {ok:bad.length===0,m:'60 positions',d:{bad:bad.slice(0,3)}};});
    N('TC-DR7c NODE with the phone\'s date set to any day from 800 back to 800 ahead of a right answer the card is still on the list, and out of the drill only from the day before the answer up to the day it is due, 8 days at most; set back 60 days, a right answer waits 3 to 7 days by that clock',()=>{
      const bad=[];let most=0;for(const f of FENS.slice(0,25)){const l=right([{fen:f,uci:'b2b7'}],f,0),w=waitOf(l,0);const out=[];for(let s=-800;s<=800;s++)if(due(l,s)===0)out.push(s);most=Math.max(most,out.length);
        const back=right(l,f,-60),wb=waitOf(back,-60);const out2=[];for(let s=-800;s<=800;s++)if(due(back,s)===0)out2.push(s);
        if(l.length!==1||out.length!==w+1||out[0]!==-1||out[out.length-1]!==w-1||back.length!==1||!inWin(wb)||out2.length>8)bad.push({f:f.slice(-10),w,n:out.length,from:out[0],wb,n2:out2.length});}
      return {ok:bad.length===0&&most>=4&&most<=8,m:'25 positions, out of the drill on at most '+most+' days of 1601',d:{bad:bad.slice(0,3)}};});
    N('TC-DR7d NODE a field that makes no sense never takes a card out of the drill, and a right answer then waits its 3 to 7 days',()=>{
      const V=[undefined,null,0,'x',true,[],{},{day:DAY0},{due:DAY0+5},{day:DAY0,due:DAY0+400},{day:DAY0,due:DAY0-3},{day:DAY0,due:DAY0+1},{day:DAY0+500,due:DAY0+505},{day:'a',due:'b'},{day:null,due:null},{at:1,day:0,due:0}];
      const bad=[];V.forEach((v,i)=>{const l=[{fen:'f',uci:'b2b7',again:v}];const l1=right(l,'f',0);if(due(l,0)!==1||l1.length!==1||!inWin(waitOf(l1,0)))bad.push([i,v===undefined?'undefined':v,due(l,0),l1.length]);});
      return {ok:bad.length===0,m:V.length+' shapes',d:{bad}};});
    N('TC-DR7e NODE the account: a copy from a phone that does not know the field never wipes it, whichever list is newer, on this phone\'s merge and on the older phone\'s own; of two phones\' answers the later stands; a card that has gone stays gone',()=>{
      const K='ct_mymistakes';const mv=(l,c,lt,ct,S)=>{const r=E.syncMerge(K,JSON.stringify(l),JSON.stringify(c),{t:{[K]:lt},s:{}},{t:{[K]:ct},s:{}},{t:{},s:S?{[K]:S}:{}});return r==null?l:JSON.parse(r);};
      // the older phone's own merge of one card on both sides, as it stood before this job (9a293efc): the two copies' fields together, the newer list's on top
      const OLD=(l,x,lt,ct)=>ct>lt?{...l,...x}:{...x,...l};
      const f=CARDS[0].fen,W={...CARDS[0],again:{at:5,day:DAY0,due:DAY0+4}},A={...CARDS[0],again:{at:9,day:0,due:0}},P={...CARDS[0],practisedAt:77};const J=JSON.stringify;const bad=[];
      for(const [lt,ct] of [[1,2],[2,1]]){
        for(const [x,y] of [[W,P],[P,W]]){const m=mv([x],[y],lt,ct);if(m.length!==1||J(m[0].again)!==J(W.again)||m[0].practisedAt!==77)bad.push(['one side has it',lt,ct,m[0]&&m[0].again]);if(J(OLD(x,y,lt,ct).again)!==J(W.again))bad.push(['older phone',lt,ct]);}
        for(const [x,y] of [[W,A],[A,W]]){const m=mv([x],[y],lt,ct);if(m.length!==1||J(m[0].again)!==J(A.again))bad.push(['the later stands',lt,ct,m[0]&&m[0].again]);}
        const g=mv([],[W],lt,ct,{[f]:[1,2]});if(g.length!==0)bad.push(['gone stays gone',lt,ct,g.length]);}
      return {ok:bad.length===0,m:'both ways round, either list newer',d:{bad:bad.slice(0,4)}};});
    N('TC-DR7f NODE when the list is full, a card answered right once gives way before one he has not solved: over a type\'s number, and over the whole list\'s',()=>{
      const V=E.MISTAKE_TYPES_V,Q=E.MISTAKE_TYPE_CAP.material,C=E.MISTAKES_CAP;const once={at:5,day:DAY0,due:DAY0+4};
      const mk=(i,o)=>({fen:'p'+i,uci:'a1a2',ts:-i,...o});const FIX=[3,50,90],PR=[10,60,95];
      const typed=Array.from({length:Q+3},(_,i)=>mk(i,{type:'material',typeV:V,...(FIX.includes(i)?{practisedAt:1,again:once}:PR.includes(i)?{practisedAt:1}:{})}));
      const plain=Array.from({length:C+3},(_,i)=>mk(i,{...(FIX.includes(i)?{practisedAt:1,again:once}:PR.includes(i)?{practisedAt:1}:{})}));
      const lost=(l)=>{const k=new Set(E.capMistakes(l,C).map(c=>c.fen));return l.filter(c=>!k.has(c.fen)).map(c=>+c.fen.slice(1));};
      const a=lost(typed),b=lost(plain);const want=JSON.stringify(FIX);
      return {ok:JSON.stringify(a)===want&&JSON.stringify(b)===want,m:'three over: the three answered right go, the three practised and not solved stay',d:{typed:a,whole:b,want:FIX}};});
  }

  // ════════ the days, on his phone's size ════════
  if(BLOCKS.includes('days')){
    const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'b464-days',store:STORE}));await b.ctx.addInitScript(CLOCK);await b.open();const on=opener(b);
    // day 0
    const r0=await on(0);
    L.say(r0.games===10&&r0.saved.length===3&&!!r0.tile&&!!r0.bril,'TC-DR7g DENOMINATOR day 0: the Review list is up ('+r0.games+' games) with the drill\'s card, the Brilliant card beside it and '+r0.saved.length+' saved mistakes',short(r0));
    L.say(r0.due===3&&/ 3 positions from your reviewed games/.test(r0.sr),'TC-DR7g day 0: the drill\'s row says "3 due", the number the drill deals (painted '+JSON.stringify(r0.tile&&r0.tile.p.map(x=>x.t))+')',short(r0));
    const c0=await enter(b,r0);L.say(!!c0&&c0.i===1&&c0.n===3&&!!SOL[c0.played],'TC-DR7g day 0: the drill opens on card '+(c0&&c0.i)+' of '+(c0&&c0.n)+' ("you played '+(c0&&c0.played)+' here")',c0);
    const p1=c0&&c0.played;const s1=await play(b,SOL[p1]);L.say(solved(s1),'TC-DR7h DENOMINATOR the first card ('+p1+') was answered right: "'+(s1&&s1.msg.slice(0,70))+'"',s1);
    const r1=await on(0);
    L.say(solved(s1)&&r1.saved.length===3&&r1.saved.includes(p1),'TC-DR7h one answered right, the app opened again the same day: the card is still saved ('+r1.saved.join(', ')+')',short(r1));
    L.say(r1.due===2,'TC-DR7h and the row says "2 due" (read: '+r1.due+')',short(r1));await b.shot('dr7-review-2-due-kunal761');
    // Home's coach plan counts the same cards
    {let plan='';try{await b.open();const h=await b.page.evaluate(()=>{const el=[...document.querySelectorAll('button')].find(x=>/^\u{1F393} .* open$/u.test((x.innerText||'').replace(/\s+/g,' ').trim())&&x.getBoundingClientRect().width>1);if(!el)return null;el.scrollIntoView({block:'center'});const q=el.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};});
        if(h){await b.page.mouse.click(h.x,h.y);await b.settle(1200);plan=await b.page.evaluate(()=>{const m=/Practice mistakes: (\d+ positions?) from your games/.exec((document.body.innerText||'').replace(/\s+/g,' '));return m?m[1]:'';});}}catch(e){L.note('the coach plan: '+String(e).slice(0,120));}
      L.say(plan==='2 positions','TC-DR7h the coach\'s plan on Home says the same: "'+plan+'"',{plan});}
    const r1b=await on(0);const c1=await enter(b,r1b);const seen=[];let end=null;
    if(c1){seen.push(c1.played);const a=await play(b,SOL[c1.played]);const c2=solved(a)?await next(b):null;if(c2){seen.push(c2.played);const a2=await play(b,SOL[c2.played]);const e=solved(a2)?await next(b):null;end=e&&e.end;if(end)await b.shot('dr7-end-card-kunal761');}}
    L.say(!!c1&&c1.i===1&&c1.n===2&&seen.length===2&&!seen.includes(p1)&&seen[0]!==seen[1],'TC-DR7h the drill opens on 1 of 2, without the card answered right (its cards: '+seen.join(', ')+'; answered: '+p1+')',{c1,seen,p1});
    L.say(!!end&&/fixed 2 of 2\./.test(end)&&/They come back once, in 3 to 7 days\./.test(end),'TC-DR7i both answered right: the end card says they come back: "'+end+'"',{end});
    const r2=await on(0);
    L.say(r2.games===10&&!!r2.bril&&!r2.tile&&r2.idle==='none due'&&r2.saved.length===3,'TC-DR7i the same day, all three answered right: Review\'s row deals nothing ("'+r2.idle+'"), the Brilliant card is there, and all three are still saved ('+r2.saved.join(', ')+')',short(r2));
    // the days after, one by one: each card's day is read from the saved list, the count from the row
    const wait=r2.again.map(a=>(a&&+a.due>0)?+a.due-DAY0:null);const okW=wait.length===3&&wait.every(w=>w>=3&&w<=7);
    L.say(okW,'TC-DR7j DENOMINATOR each saved card carries the day it comes back, 3 to 7 days on (days '+wait.join(', ')+')',{again:r2.again,DAY0});
    const early=[],mid=[];let r7=null;for(let n=1;n<=7;n++){const r=await on(n);const exp=wait.filter(w=>w!=null&&w<=n).length;(n<3?early:mid).push({n,due:r.due,row:!!r.tile,idle:r.idle,exp,games:r.games});if(n===7)r7=r;}
    L.say(okW&&early.every(x=>x.games===10&&!x.row&&x.idle==='none due'),'TC-DR7j days 1 and 2: the row deals nothing, nothing is due yet ("'+early.map(x=>x.idle).join('", "')+'")',early);
    L.say(okW&&mid.every(x=>x.games===10&&(x.exp>0?x.due===x.exp:(!x.row&&x.idle==='none due'))),'TC-DR7j days 3 to 7: the row\'s count is the number of cards whose day has come: '+mid.map(x=>'day '+x.n+' '+(x.row?x.due:x.idle)+' (due '+x.exp+')').join(', '),mid);
    L.say(okW&&!!r7&&r7.due===3,'TC-DR7j day 7: all three are back, "3 due" (read: '+(r7&&r7.due)+')',short(r7));
    // day 7, the return: right, wrong then right, and finished with the answer shown
    const did={};let c=await enter(b,r7);let endT=null,shownSaid=null;
    for(let i=0;i<3&&c&&c.played;i++){const p=c.played;let x=null,w=null;
      if(p===W){w=await play(b,BAD[p]);x=await play(b,SOL[p]);did[p]=!!w&&/^\u2717/.test(w.msg)&&solved(x);}
      else if(p===S){let sh='';try{await b.tapCt('drill-show',500);const s0=await Z.said(b);sh=s0?s0.t:'';}catch(e){}x=await play(b,SOL[p]);did[p]=/^\u{1F441} Play /u.test(sh)&&shownEnd(x,sh);shownSaid=[sh,x&&x.msg];}
      else{x=await play(b,SOL[p]);did[p]=solved(x);}
      c=await next(b);if(c&&c.end)endT=c.end;}
    L.say(did[K]&&did[W]&&did[S],'TC-DR7k DENOMINATOR day 7: the three cards came up and were finished - '+K+' right, '+W+' wrong and then right, '+S+' with the answer shown (Show said "'+(shownSaid&&shownSaid[0])+'", then the card carried the eye and the app said "'+String(shownSaid&&shownSaid[1]||'').slice(0,60)+'")',{did,shownSaid});
    const r7b=await on(7);const ag=(p)=>{const i=r7b.saved.indexOf(p);return i<0?undefined:r7b.again[i];};const w7=(p)=>{const a=ag(p);return (a&&+a.day===DAY0+7)?+a.due-(DAY0+7):null;};
    L.say(did[K]&&!r7b.saved.includes(K),'TC-DR7k the second right answer takes '+K+' off the list for good (saved now: '+r7b.saved.join(', ')+')',short(r7b));
    L.say(did[W]&&r7b.saved.includes(W)&&w7(W)>=3&&w7(W)<=7,'TC-DR7l a wrong answer on its return starts '+W+' again: still saved, and after the right one it waits '+w7(W)+' days more',{again:ag(W)});
    L.say(did[S]&&r7b.saved.includes(S)&&w7(S)>=3&&w7(S)<=7,'TC-DR7m a card finished with the answer shown was not answered: '+S+' is still saved and waits '+w7(S)+' days more',{again:ag(S)});
    /* RE-KEYED [batch 18 PZ20, jobs/eight-small-faults-of-puzzles-and-the-drill-2026-12-23, its third fault: 'the drill's last words congratulate him for a card he did not find']: the end
       card counts what HE found in this run. It read "you fixed 3 of 3. 2 of them come back once", the card finished with the answer shown counted as fixed. Now: Kf1 and cxb5 are
       fixed, Nd4 (shown) is not, and of the two fixed ones cxb5 comes back (Kf1 has gone for good). Nd4 waits its days as before (the line above). */
    L.say(!!endT&&/you fixed 2 of 3\. 1 of them comes back once, in 3 to 7 days\./.test(endT)&&!r7b.tile&&r7b.idle==='none due'&&r7b.games===10,'TC-DR7m the end card counts the two he found and says 1 of them comes back ("'+endT+'"), and Review\'s row deals nothing that day ("'+r7b.idle+'")',{endT,r:short(r7b)});
    LEFT=await b.page.evaluate(()=>localStorage.getItem('ct_mymistakes'));
    L.say(b.errs.length===0,'TC-DR7 the days: zero app errors',b.errs.slice(0,3));await b.close();
  }

  // ════════ day 14 and after: the last two ════════
  if(BLOCKS.includes('after')){
    const seed=CARDS.slice(1).map((c,i)=>({...c,practisedAt:1,again:{at:1,day:DAY0+7,due:DAY0+7+[6,3][i]}}));
    const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'b464-after',store:{...STORE,ct_mymistakes:LEFT?JSON.parse(LEFT):seed}}));await b.ctx.addInitScript(CLOCK);await b.open();const on=opener(b);
    const r14=await on(14);L.say(r14.due===2,'TC-DR7n day 14: the two are back, "2 due" (read: '+r14.due+')',short(r14));
    let c14=await enter(b,r14);let fin=0;for(let i=0;i<2&&c14&&c14.played;i++){const x=await play(b,SOL[c14.played]);if(solved(x))fin++;c14=await next(b);}
    const e14=c14&&c14.end;const r14b=await on(14),r60=await on(60);
    L.say(fin===2&&r14b.saved.length===0&&!r14b.tile&&r14b.idle==='all fixed'&&r14b.games===10,'TC-DR7n day 14: both answered right, nothing is saved any more and the row says "'+r14b.idle+'", also after the app is opened again',{fin,r:short(r14b)});
    L.say(fin===2&&!!e14&&/you fixed 2 of 2\. \S* ?Go again/.test(e14),'TC-DR7n and the end card promises no return: its words end at "you fixed 2 of 2." ("'+e14+'")',{e14});
    L.say(fin===2&&r60.saved.length===0&&!r60.tile&&r60.games===10,'TC-DR7n day 60: nothing has come back',short(r60));
    L.say(b.errs.length===0,'TC-DR7 day 14 on: zero app errors',b.errs.slice(0,3));await b.close();
  }

  // ════════ the clock, and the review's second move ════════
  if(BLOCKS.includes('clock')){
    const b=await L.launch(L.geoOpts({geo:'kunal761',dev:false,name:'b464-clock',store:{...STORE,ct_mymistakes:[{...CARDS[0],practisedAt:1,again:{at:1,day:DAY0,due:DAY0+5}}]}}));await b.ctx.addInitScript(CLOCK);await b.open();const on=opener(b);
    const a0=await on(0),a1=await on(-1);
    L.say(a0.games===10&&a1.games===10&&!a0.tile&&!a1.tile&&a0.saved.length===1&&a1.saved.length===1,'TC-DR7o a card answered right today is out of the drill today and with the clock a day back, and still saved',{today:short(a0),dayBack:short(a1)});
    // the app left open on Review and come back to five days on: no reload, the page only comes to the front again
    await on(0);const o5=await (async()=>{await b.page.evaluate(()=>{localStorage.setItem('g464_day','5');document.dispatchEvent(new Event('visibilitychange'));});await b.settle(700);return b.page.evaluate(READ);})();
    L.say(o5.games===10&&o5.due===1,'TC-DR7o the app left open on Review and come back to on the card\'s day says "1 due" with no reload (read: '+o5.due+')',short(o5));
    const m60=await on(-60);L.say(m60.saved.length===1&&m60.due===1,'TC-DR7o with the clock 60 days back the card is not lost and not kept away: "'+m60.due+' due"',short(m60));
    const cm=await enter(b,m60);const sm=await play(b,SOL[cm&&cm.played]);const m60b=await on(-60);const g=m60b.again[0];const wb=g&&+g.day===DAY0-60?+g.due-+g.day:null;
    L.say(solved(sm)&&m60b.saved.length===1&&!m60b.tile&&wb>=3&&wb<=7,'TC-DR7o answered right there, it is still saved and waits '+wb+' days by that clock',{again:g,r:short(m60b)});
    const m53=await on(-53);L.say(m53.due===1,'TC-DR7o and 7 days later by that clock it is due again (read: '+m53.due+')',short(m53));
    const cz=await enter(b,m53);const sz=await play(b,SOL[cz&&cz.played]);const m53b=await on(-53);
    L.say(solved(sz)&&m53b.saved.length===0&&!m53b.tile,'TC-DR7o its second right answer takes it off the list',short(m53b));
    await b.page.evaluate(v=>localStorage.setItem('ct_mymistakes',v),JSON.stringify([{...CARDS[1],again:{at:1,day:DAY0,due:DAY0+400}}]));
    const far=await on(0);L.say(far.saved.length===1&&far.due===1,'TC-DR7o a card whose saved day is 400 days off is due, not kept away (read: '+far.due+')',short(far));
    // the review's second move (alt2) finishes a card without answering it: it is still due, also after a look back from the next, unsolved card
    await b.page.evaluate(v=>localStorage.setItem('ct_mymistakes',v),JSON.stringify([{...CARDS[0],alt2:{uci:'h5d5',san:'Rhxd5',label:'Excellent'}},CARDS[1],CARDS[2]]));
    const t0=await on(0);const k1=await enter(b,t0);const x1=k1&&k1.played==='Kf1'?await play(b,['h5','d5']):null;const k2=solved(x1)?await next(b):null;const x2=k2?await play(b,SOL[k2.played]):null;const k3=solved(x2)?await next(b):null;
    let back=null;try{const cc=await b.page.evaluate(()=>{const t=[...document.querySelectorAll('button')].filter(e=>/\b3 of 3\b/.test((e.innerText||'').replace(/\s+/g,' '))&&e.getBoundingClientRect().width>1);if(!t.length)return null;const q=t[t.length-1].getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};});
      if(cc){await b.page.mouse.click(cc.x,cc.y);await b.settle(600);const one=await b.page.evaluate(()=>{const x=[...document.querySelectorAll('button')].filter(e=>(e.innerText||'').trim()==='1'&&e.getBoundingClientRect().width>1);if(!x.length)return null;const q=x[x.length-1].getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};});
        if(one){await b.page.mouse.click(one.x,one.y);await b.settle(900);back=await look(b);}}}catch(e){L.note('look back: '+String(e).slice(0,120));}
    const t1=await on(0);const ia=t1.saved.indexOf('Kf1');
    L.say(solved(x1)&&solved(x2)&&!!k3&&!!back&&back.i===1&&back.done,'TC-DR7p DENOMINATOR card 1 was finished with the review\'s second move, card 2 answered right, and card 1 looked back at from card 3 (it shows its answer)',{x1:x1&&x1.msg.slice(0,60),k3:k3&&k3.i,back});
    L.say(solved(x1)&&ia>=0&&!t1.again[ia]&&t1.due===2,'TC-DR7p the card finished with the review\'s second move is still due with the one not played ("'+t1.due+' due")',short(t1));
    L.say(b.errs.length===0,'TC-DR7 the clock: zero app errors',b.errs.slice(0,3));await b.close();
  }

  // ════════ the end card at every size, with the words this job adds ════════
  if(BLOCKS.includes('end'))for(const geo of ENDS){
    const b=await L.launch(L.geoOpts({geo,dev:false,name:'b464-end-'+geo,store:{...STORE,ct_mymistakes:[CARDS[0]]}}));await b.ctx.addInitScript(CLOCK);await b.open();const on=opener(b);
    const r=await on(0);const c=await enter(b,r);const bd0=await b.board();const x=await play(b,SOL[c&&c.played]);const e=solved(x)?await next(b):null;const q=await b.page.evaluate(ENDCARD);
    if(q&&geo==='kunal761')await b.shot('dr7-end-card-one-kunal761');
    L.say(solved(x)&&!!e&&!!e.end&&!!q,geo+': TC-DR7i DENOMINATOR the one card was answered right and Next brought the end card: "'+(e&&e.end)+'"',{e});
    L.say(!!q&&!!bd0&&q.over===0&&q.lines>0&&q.cut.length===0&&q.btns.length===2&&q.btns.every(k=>k.h>=43.5&&k.hit)&&Math.abs(q.board.t-bd0.y)<0.6&&Math.abs(q.board.w-bd0.w)<0.6,geo+': TC-DR7i the end card with its new words is whole ('+(q&&q.lines)+' line(s) of words, none cut), over no part of the board, its two buttons 44 tall and under their own centres, and the board has not moved',q);
    if(geo==='kunal761')L.say(!!e&&/That was the only card: you found it\. It comes back once, in 3 to 7 days\./.test(e.end||'')/* RE-KEYED batch 18 DR8 (his answer B on question 267): one card has its own words; it read 'you fixed 1 of 1.' */,geo+': TC-DR7i on his phone it says that the card comes back: "'+(e&&e.end)+'"',{end:e&&e.end});
    L.say(b.errs.length===0,geo+': TC-DR7 the end card: zero app errors',b.errs.slice(0,3));await b.close();
  }

  // ════════ the row at every size ════════
  if(BLOCKS.includes('sizes'))for(const geo of GEOS){
    const tag=geo;const b=await L.launch(L.geoOpts({geo,dev:false,name:'b464-size-'+geo,store:STORE}));await b.ctx.addInitScript(CLOCK);await b.open();const on=opener(b);
    for(const want of [3,128]){
      if(want===128)await b.page.evaluate(v=>localStorage.setItem('ct_mymistakes',v),JSON.stringify(MANY));
      const r=await on(0);if(want===3&&(geo==='kunal761'||geo==='w761h375'))await b.shot('dr7-review-3-due-'+geo);if(want===128&&geo==='w568h320')await b.shot('dr7-review-128-due-'+geo);
      if(want===3)L.note(tag+': the game cards under the row stand at '+r.rows.map(x=>x.join('..')).join(', ')+', the tab bar at '+r.tab+' (gates 182 and 389 hold how many start above it)');
      const t=r.tile,q=r.dueP,nm=t&&t.p.find(x=>x.t==='Practice mistakes');const inT=(x)=>!!x&&x.r.l>=t.l-0.5&&x.r.r<=t.r-4&&x.r.t>=t.t+0.5&&x.r.b<=t.b-0.5;
      L.say(!!t&&!!r.bril&&r.due===want,tag+': TC-DR7q DENOMINATOR with '+want+' cards due the row says "'+want+' due" beside the Brilliant card (read: '+r.due+')',{tile:!!t,bril:!!r.bril,due:r.due,saved:r.saved.length});
      L.say(!!t&&!!q&&inT(nm)&&inT(q)&&q.lines===1&&q.fs>=12&&nm.fs>=12&&q.r.t>=nm.r.b-1.5,tag+': TC-DR7q '+want+' due: the name and the count are whole inside the card, the count on one line of '+(q&&q.fs)+' points under the name (the count '+(q&&[q.r.l,q.r.t,q.r.r,q.r.b].map(v=>v.toFixed(1)).join(' '))+' in '+(t&&[t.l,t.t,t.r,t.b].map(v=>v.toFixed(1)).join(' '))+')',{name:nm,due:q});
      const k=r.bril,kn=k&&k.p.find(x=>/^Brilliant moves$/.test(x.t));if(want===128)L.say(!!kn&&kn.r.l>=k.l-0.5&&kn.r.r<=k.r-4&&kn.r.t>=k.t+0.5&&kn.r.b<=k.b-0.5,tag+': TC-DR7q the card beside it holds its own name too: "'+(kn&&kn.t)+'" '+(kn&&[kn.r.l,kn.r.r].map(v=>v.toFixed(1)).join(' to '))+' in '+(k&&[k.l,k.r].map(v=>v.toFixed(1)).join(' to ')),{name:kn,card:k&&[k.l,k.t,k.r,k.b]});
      L.say(!!t&&!!r.bril&&Math.abs(t.t-r.bril.t)<=1&&Math.abs(t.h-r.bril.h)<=1&&t.h>=44&&t.l>=0&&r.bril.r<=r.vw+0.5&&(t.r<=r.bril.l+0.5),tag+': TC-DR7q '+want+' due: one row of two cards of one height ('+(t&&t.h.toFixed(1))+' and '+(r.bril&&r.bril.h.toFixed(1))+'), side by side, inside the screen',{t:t&&[t.l,t.t,t.r,t.b],b:r.bril&&[r.bril.l,r.bril.t,r.bril.r,r.bril.b]});
    }
    L.say(b.errs.length===0,tag+': TC-DR7 zero app errors',b.errs.slice(0,3));await b.close();
  }
},'464-a-fixed-mistake-comes-back-once');
