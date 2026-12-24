'use strict';
// gates/regress/465-tactics-plays-the-win-out.js - ON THE SEVEN MOTIFS WHOSE GAIN COMES A MOVE LATER HE PLAYS THE WIN OUT: THE RIGHT MOVE, BLACK'S REPLY ON THE BOARD, HIS FOLLOW-UP, AND
// THEN THE EXPLANATION. THE OTHER SIX STAY AT ONE MOVE. TC-TS6a..p.
//
// WHY [batch 18 #557 B14; jobs/tactics-plays-the-win-out-2026-12-23 (TS6), idea 1 of his 7, Wed 23 Dec 2026; the app audit's A6-11]: "The card ends after one move. The text says 'the rook
// must capture (Rxe8), abandoning the back rank, and then Rxe8 is checkmate', but the board stops with the queen on e8; neither move is shown or played. The same on 7 of the 13 motifs." The
// job: "On the 7 motifs whose gain comes a move later, the right move is followed by the forced reply and the player plays the follow-up (takes the queen, gives the mate); then the
// explanation shows, in LY26's bubble. Puzzles already plays its lines through: use its way of doing it. The other 6 motifs stay at one move." Its close: "A gate plays each of the 7 through
// to its follow-up and finds the explanation after it, and a wrong follow-up handled as a wrong first move is." The lead: "Every follow-up is checked by the engine, not by the text."
// THE ENGINE BRANCH: the page runs no engine and every launch passes ct_pool '3'. TC-TS6n and o ask the repository's own Stockfish (one thread, a fixed depth, so the answer is the same every
// run) in Node, over the positions the bundle's cards give; no browser is in them.
// HOW IT FINDS THINGS (#432): the cards are read out of the bundle under test (the array that begins with the Fork card); the board is read by its 64 squares and the picture on each, a
// picture being named by the piece the card's own position puts there at the start; the words, the bubble, its tail and the buttons as gate 433 reads them (gates/drive/bubble.js). The
// positions a line should pass through are this gate's own (a piece moved from one square to another), never the app's.
// WHAT IT ASSERTS (375x761 with his insets: all 13 cards; 320x568 and 812x375 with the real insets: Fork, a capture, and Deflection, a mate):
//  TC-TS6a DENOMINATOR the bundle has 13 cards and exactly these seven have a reply and a follow-up: Fork, Skewer, Double attack, Pawn fork, Double check, Deflection, Decoy.
//  TC-TS6b the right move: the board shows it, and the bubble says '✓ <move>, good!' and what to do next - white, whole, pointing at the move, over no square and no button (gate 433's lines
//          b to l on the first card read).
//  TC-TS6c Black's reply is on the board within a second, by itself; the board has not moved.
//  TC-TS6d nothing is finished yet: no explanation on screen, and Hint is live.
//  TC-TS6e a wrong follow-up is handled as a wrong first move is: the board stays in the position after the reply, and the bubble says why with the follow-up's own line, pointing at the square.
//  TC-TS6f Hint then shows the follow-up's own hint, not the first move's.
//  TC-TS6g the follow-up: the board shows it, and the bubble says '✓ <move>, correct!' and the card's whole explanation; Hint is switched off.
//  TC-TS6h a tick only when the follow-up is played: the list ticks the cards played out and no other; a card left after its first move has none.
//  TC-TS6i the other six finish on their one move, with the explanation at once.
//  TC-TS6j leaving a card before Black's reply does not play it on the next one.
//  TC-TS6k Show answer after the reply shows the follow-up ('Answer: <move>') with the explanation, and ticks nothing; before any move it shows the first move, as it did.
//  TC-TS6l what the bubble asks for is what the follow-up does: 'the queen', 'the rook' and 'the knight' are the piece it takes, 'checkmate' its mate; where a line says nothing guards the piece, nothing does.
//  TC-TS6n each reply is the engine's first choice for Black, or within 0.15 of it. TC-TS6o each follow-up is the engine's first choice for White, 1.5 or more over the next, or mate - but for Double check, where
//          a rook check first (Rd1+) is as good and wins the queen a move later: there it is within 0.3 of the first choice.
//  TC-TS6p zero app errors.
// AND THE TWO FORK CARDS END IN A WIN [batch 18 #557 B9; jobs/the-fork-and-pawn-fork-examples-end-in-a-win-2026-12-23 (TS10), the app audit's A6-15]: until then the engine called both positions level after the line, a lone knight against two
// pawns and two pawns against a piece. In the engine block, at depth 20, as the job says:
//  TC-TS10a the stored first move is the engine's first choice by 2 pawns or more on both cards.  TC-TS10b after the line the card plays out, White is 4 pawns or more ahead on both.
// CT_G465_GEOS=kunal761,se,side-ins and CT_G465_BLOCKS=lines,six,leave,show,facts,engine narrow a run (a subset is never the whole gate); CT_G465_SHOTS=<dir> also writes a picture of each state.
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=89 red=67 scope=trial:f2946f952f73 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/tactics-plays-the-win-out-2026-12-23.json, break the-card-ends-after-one-move: the tree before: the card is finished by its first move, the explanation shows and neither the reply nor the follow-up is played - red: TC-TS6b, TC-TS6c, TC-TS6d, TC-TS6e, TC-TS6f, TC-TS6g, TC-TS6h; the real code (bundle f9234536811b) 110 of 110 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=110 red=1 scope=trial:3b30e722851e how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/tactics-plays-the-win-out-2026-12-23.json, break the-reply-comes-after-he-has-left: the reply's timer outlives the card: left within the 450 ms, the next card's first move and reply appear on its board by themselves - red: TC-TS6j; the real code (bundle f9234536811b) 110 of 110 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=110 red=1 scope=trial:e67874caf95e how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/tactics-plays-the-win-out-2026-12-23.json, break the-tick-comes-after-the-first-move: the motif is ticked in the list as soon as its first move is played, before the win is - red: TC-TS6h; the real code (bundle f9234536811b) 110 of 110 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=6 red=1 scope=trial:011a198f4e6a how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-fork-and-pawn-fork-examples-end-in-a-win-2026-12-23.json, break the-fork-cards-end-level-again: the two positions as they were: after the line a knight is left against two pawns, and two pawns against a knight, which the engine calls level - red: TC-TS10b; the real code (bundle ea0fed2b3910) 6 of 6 in the same run
// CONTROL-RECORD: 7c7b51e7 2026-12-24 total=6 red=2 scope=trial:b64511b07e9a how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/the-fork-and-pawn-fork-examples-end-in-a-win-2026-12-23.json, break black-answers-the-pawn-fork-badly: Black's reply on the Pawn fork card is the knight to a7, which the engine puts well behind its best: the card would win against a mistake - red: TC-TS6n, TC-TS6o; the real code (bundle ea0fed2b3910) 6 of 6 in the same run
const L=require('../lib');const D=require('../drive/lesson');const fs=require('fs');const path=require('path');const vm=require('vm');const {spawn}=require('child_process');
const {WHITE,READ,same,byName,pt,tapName,tapClose,shots,launch,sqOf,until,bubble}=require('../drive/bubble');
const INS='0,21,47,47';
const ALLG=[{k:'kunal761',geo:'kunal761'},{k:'se',geo:'se',few:true},{k:'side-ins',geo:'w812h375',ins:INS,side:true,few:true}];
const ONLYG=(process.env.CT_G465_GEOS||'').split(',').filter(Boolean),ONLYB=(process.env.CT_G465_BLOCKS||'').split(',').filter(Boolean);
const shot=shots(process.env.CT_G465_SHOTS||'');const ROOT=path.join(__dirname,'..','..');const APP=process.env.CT_APP||path.join(ROOT,'app.js');
const esc=(s)=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
/* the cards, out of the bundle: the array literal that begins with the Fork card, cut at its own closing bracket */
const CARDS=(()=>{const src=fs.readFileSync(APP,'utf8');const i=src.search(/\[\{motif:"Fork"/);if(i<0)return [];let d=0,q=null,j=i;for(;j<src.length;j++){const c=src[j];if(q){if(c==='\\'){j++;continue;}if(c===q)q=null;continue;}if(c==='"'||c==="'"||c==='`'){q=c;continue;}if('[{('.includes(c))d++;else if(']})'.includes(c)){d--;if(d===0)break;}}try{return vm.runInNewContext('('+src.slice(i,j+1)+')');}catch(e){return [];}})();
const SEVEN=['Fork','Skewer','Double attack','Pawn fork','Double check','Deflection','Decoy'];
/* a position as 64 letters, a8 first; a move is a piece carried from one square to another */
const ix=(q)=>(8-(+q[1]))*8+'abcdefgh'.indexOf(q[0]);const nm=(i)=>'abcdefgh'[i%8]+(8-Math.floor(i/8));
const fenA=(f)=>{const o=[];for(const c of f.split(' ')[0]){if(c==='/')continue;if(/\d/.test(c)){for(let k=0;k<+c;k++)o.push('');}else o.push(c);}return o;};
const go=(a,m)=>{const b=a.slice();b[ix(m.to)]=b[ix(m.from)];b[ix(m.from)]='';return b;};
/* does a piece of this colour attack the square (used for 'nothing guards it') */
const hits=(a,t,black)=>{const T=ix(t),tr=Math.floor(T/8),tc=T%8;const out=[];a.forEach((p,i)=>{if(!p||i===T||(p===p.toLowerCase())!==black)return;const r=Math.floor(i/8),c=i%8,dr=tr-r,dc=tc-c,k=p.toLowerCase();const clear=()=>{const sr=Math.sign(dr),sc=Math.sign(dc);let x=r+sr,y=c+sc;while(x!==tr||y!==tc){if(a[x*8+y])return false;x+=sr;y+=sc;}return true;};
    const ok=k==='n'?(Math.abs(dr)*Math.abs(dc)===2):k==='k'?Math.max(Math.abs(dr),Math.abs(dc))===1:k==='p'?(Math.abs(dc)===1&&dr===(black?1:-1)):((k==='r'||k==='q')&&(dr===0||dc===0)&&clear())||((k==='b'||k==='q')&&Math.abs(dr)===Math.abs(dc)&&clear());if(ok)out.push(p+nm(i));});return out;};
/* the pictures on the 64 squares as drawn (the board is never flipped here) */
const PICS=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>100).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];if(!g)return null;return [...g.children].slice(0,64).map(c=>{const i=c.querySelector('img');return i?i.getAttribute('src'):((c.textContent||'').replace(/[a-h1-8\s]/g,'')||'');});};
const named=(pics,key)=>pics?pics.map(p=>p?(key[p]||'?'):''):null;const eq=(a,b)=>!!a&&!!b&&a.length===64&&a.every((x,i)=>x===b[i]);const diff=(a,b)=>a?a.map((x,i)=>x!==b[i]?nm(i)+':'+(x||'-')+' for '+(b[i]||'-'):'').filter(Boolean).slice(0,6).join(' '):'no board';
const wrongTo=(a,m)=>['a3','h3','a5','h4','b2','g3','c3'].find(q=>!a[ix(q)]&&q!==m.to&&q!==m.from);
const toCard=async(b,k)=>{for(let i=0;i<k;i++)await tapName(b,'Next motif');await b.settle(300);};
const ticks=async(b)=>{const p=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/: choose a motif$/.test(x.getAttribute('aria-label')||''));if(!e)return null;const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];});if(!p)return null;await b.page.mouse.click(p[0],p[1]);await b.settle(400);
  const r=await b.page.evaluate(()=>{const s=[...document.querySelectorAll('[role=dialog]')].find(x=>x.getAttribute('aria-label')==='Choose a motif');if(!s)return null;const o=[...s.querySelectorAll('button')].filter(x=>x.getBoundingClientRect().height>=40&&/[A-Za-z]{3}/.test(x.textContent||'')).map((x,i)=>/[\u2713\u2714]/.test(x.textContent||'')?i+1:0).filter(Boolean);if(s.parentElement)s.parentElement.click();return o;});await b.settle(300);return r;};

const lines=async(G,P)=>{const b=await launch(G,'g465-lines-'+G.k);let first=true,at=0;const played=[];const want=SEVEN.filter(m=>!G.few||m==='Fork'||m==='Deflection');
  await b.open();await D.states['tactics'](b);await b.settle(800);
  for(const m of want){const i=CARDS.findIndex(c=>c.motif===m),C=CARDS[i];if(!C||!C.then||!C.reply){L.say(false,P+m+': TC-TS6a PRECONDITION the card has a reply and a follow-up',C);continue;}let err=null;const r={};
    const p0=fenA(C.fen),p1=go(p0,C),p2=go(p1,C.reply),p3=go(p2,C.then),bad=wrongTo(p2,C.then);const TASK='^'+esc(C.idea)+'$';const rd=(says,show)=>b.page.evaluate(READ,{says,task:TASK,show});let key={};const now=async()=>named(await b.page.evaluate(PICS),key);
    try{await toCard(b,i-at);at=i;const pics=await b.page.evaluate(PICS);p0.forEach((x,k)=>{if(x&&pics[k])key[pics[k]]=x;});r.a0=named(pics,key);r.m0=await rd(null);
      await b.move(C.from,C.to,60);r.a1=await now();r.s1=await until(b,'✓ '+esc(C.san)+', good!',1500);r.g=await rd('✓ '+esc(C.san)+', good!',C.explain.slice(0,40).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));const t0=Date.now();while(Date.now()-t0<1200){r.a2=await now();if(eq(r.a2,p2))break;await b.page.waitForTimeout(40);}r.ms=Date.now()-t0;await b.settle(300);r.g2=await rd('✓ '+esc(C.san)+', good!',C.explain.slice(0,40).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));await shot(b,G.k+'-'+m+'-1-good');
      r.sq1=await sqOf(b,C.to);r.sqb=await sqOf(b,bad);await b.move(C.then.from,bad,400);await b.settle(200);r.w=await rd('^(Not |That piece cannot move there\\. )');r.aw=await now();await shot(b,G.k+'-'+m+'-2-wrong-follow-up');
      await tapName(b,'Hint');r.h=await rd(esc(C.then.hint));await tapClose(b,r.h);
      await b.move(C.then.from,C.then.to,600);await b.settle(400);r.e=await rd('✓ '+esc(C.then.san)+', correct!');r.a3=await now();await shot(b,G.k+'-'+m+'-3-explained');await tapClose(b,r.e);played.push(i+1);
    }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
    const T=P+m+': ',u=(x)=>x&&x.bub?x.bub.text:null;
    L.say(!err&&eq(r.a0,p0)&&!!r.m0&&!!r.m0.board&&!r.m0.bub,T+'TC-TS6a PRECONDITION the card is up with its own position on the board and nothing said'+(err?' ('+err+')':(eq(r.a0,p0)?'':' - '+diff(r.a0,p0))),{err});
    L.say((eq(r.a1,p1)||eq(r.a1,p2))&&r.s1===true&&u(r.g)==='✓ '+C.san+', good! '+C.then.ask&&WHITE.test(r.g.bub.bg)&&r.g.bub.dialog,T+'TC-TS6b '+C.san+' is on the board and the white bubble says '+(u(r.g)?'"'+u(r.g)+'"':'NOTHING'),{a1:diff(r.a1,p1)});
    if(first&&r.g2&&r.g2.bub&&r.m0)bubble(T,'after '+C.san,r.g2,r.m0,r.sq1,Object.assign({},G,{need:[/^Back$/,/^Menu and settings$/,/^Hint$/,/^Show answer$/,/^Flip$/,/^Previous motif$/,/^Next motif$/]}),new RegExp('^✓ '+esc(C.san)+', good! '+esc(C.then.ask)+'$'),'TC-TS6b/');
    first=false;
    L.say(eq(r.a2,p2)&&r.ms<=1000&&same(r.g2&&r.g2.board,r.m0&&r.m0.board),T+'TC-TS6c Black\'s '+C.reply.san+' is on the board '+r.ms+' ms later, by itself, and the board is where it was'+(eq(r.a2,p2)?'':' - '+diff(r.a2,p2)),{ms:r.ms});
    {const hb=r.g2&&byName(r.g2,/^Hint$/)[0];L.say(!!r.g2&&!r.g2.show&&!!hb&&!hb.dis,T+'TC-TS6d nothing is finished yet: the explanation is '+(r.g2&&r.g2.show?'ALREADY DRAWN':'not on screen')+' and Hint is '+(hb&&!hb.dis?'live':'NOT live'),{show:r.g2&&r.g2.show});}
    L.say(eq(r.aw,p2)&&!!r.w&&!!r.w.bub&&/^(Not |That piece cannot move there\. )/.test(r.w.bub.text)&&r.w.bub.text.endsWith(' '+C.then.miss)&&!!r.w.bub.tail&&r.w.bub.on.length===0,T+'TC-TS6e a wrong follow-up ('+C.then.from+' to '+bad+') leaves the position after the reply'+(eq(r.aw,p2)?'':' - NOT: '+diff(r.aw,p2))+', and the bubble says why: '+(u(r.w)?'"'+u(r.w)+'"':'NOTHING'),{w:u(r.w)});
    L.say(u(r.h)==='💡 '+C.then.hint,T+'TC-TS6f Hint shows the follow-up\'s own hint: '+(u(r.h)?'"'+u(r.h)+'"':'NOT ON SCREEN'),{want:C.then.hint});
    {const hb=r.e&&byName(r.e,/^Hint$/)[0];L.say(eq(r.a3,p3)&&(r.e&&r.e.bub?r.e.bub.said:null)==='✓ '+C.then.san+', correct! '+C.explain.replace(/\s+/g,' ').trim() /* without the words of the practice set's button, which may stand under it (TS11) */&&!!hb&&hb.dis&&same(r.e.board,r.m0&&r.m0.board),T+'TC-TS6g '+C.then.san+' is on the board and the bubble says '+(u(r.e)?'"'+u(r.e).slice(0,90)+'..." ('+u(r.e).length+' characters)':'NOTHING')+'; Hint is '+(hb&&hb.dis?'switched off':'STILL LIVE')+(eq(r.a3,p3)?'':' - '+diff(r.a3,p3)),{want:C.explain.length});}
  }
  let t=null;try{t=await ticks(b);}catch(e){}
  L.say(JSON.stringify(t)===JSON.stringify(played)&&played.length===want.length,P+'TC-TS6h the list ticks the '+played.length+' cards played out and no other: '+JSON.stringify(t),{t,played});
  L.say(b.errs.length===0,P+'TC-TS6p zero app errors',b.errs.slice(0,3));await b.close();};

const six=async(G,P)=>{const b=await launch(G,'g465-six-'+G.k);let at=0;const out=[];await b.open();await D.states['tactics'](b);await b.settle(800);
  for(let i=0;i<CARDS.length;i++){const C=CARDS[i];if(SEVEN.includes(C.motif))continue;let t=null;try{await toCard(b,i-at);at=i;await b.move(C.from,C.to,700);await b.settle(500);const m=await b.page.evaluate(READ,{says:'✓ '+esc(C.san)+', '});t=m.bub&&m.bub.said;await tapClose(b,m);}catch(e){t='ERR '+String(e).slice(0,80);}out.push({m:C.motif,t,ok:t==='✓ '+C.san+', correct! '+C.explain.replace(/\s+/g,' ').trim()});}
  L.say(out.length===6&&out.every(x=>x.ok),P+'TC-TS6i the other six finish on their one move with the explanation at once: '+out.filter(x=>x.ok).length+' of '+out.length+(out.some(x=>!x.ok)?'; NOT '+out.filter(x=>!x.ok).map(x=>x.m+' ("'+String(x.t).slice(0,50)+'")').join(', '):''),out.map(x=>x.m));
  L.say(b.errs.length===0,P+'TC-TS6p zero app errors',b.errs.slice(0,3));await b.close();};

const leave=async(G,P)=>{const b=await launch(G,'g465-leave-'+G.k);let err=null;const r={};
  /* from one card with a follow-up to the next one that has it too (Double attack, then Pawn fork): a reply that came late would show there */
  const fi=CARDS.findIndex((c,i)=>c.then&&CARDS[i+1]&&CARDS[i+1].then),F=CARDS[fi],N=CARDS[fi+1];
  try{await b.open();await D.states['tactics'](b);await b.settle(800);await toCard(b,fi+1);const pics=await b.page.evaluate(PICS);const key={};fenA(N.fen).forEach((x,k)=>{if(x&&pics[k])key[pics[k]]=x;});await tapName(b,'Previous motif');await b.settle(300);
    const nx=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')==='Next motif');const q=e.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2];});
    await b.move(F.from,F.to,0);const t0=Date.now();await b.page.mouse.click(nx[0],nx[1]);r.after=Date.now()-t0;await b.page.waitForTimeout(1100);r.a=named(await b.page.evaluate(PICS),key);r.m=await b.page.evaluate(READ,{says:'good!'});r.t=await ticks(b);await tapName(b,'Previous motif');await b.settle(700);r.back=await b.page.evaluate(READ,{says:'good!'});
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  L.say(!err&&r.after<450&&eq(r.a,fenA(N.fen))&&!!r.m&&!r.m.bub,P+'TC-TS6j '+F.motif+', left '+r.after+' ms after its first move, plays no reply on '+N.motif+': its board is '+(eq(r.a,fenA(N.fen))?'its own':'CHANGED '+diff(r.a,fenA(N.fen)))+' and nothing is said'+(err?' ('+err+')':''),{after:r.after});
  L.say(Array.isArray(r.t)&&r.t.length===0&&!!r.back&&!r.back.bub,P+'TC-TS6h a card left after its first move has no tick ('+JSON.stringify(r.t)+') and opens fresh again',{t:r.t});
  L.say(b.errs.length===0,P+'TC-TS6p zero app errors',b.errs.slice(0,3));await b.close();};

const show=async(G,P)=>{const b=await launch(G,'g465-show-'+G.k);let err=null;const C=CARDS[0];const r={};const key={};const p0=fenA(C.fen),p1=go(p0,C),p3=go(go(p1,C.reply),C.then);
  try{await b.open();await D.states['tactics'](b);await b.settle(800);const pics=await b.page.evaluate(PICS);p0.forEach((x,k)=>{if(x&&pics[k])key[pics[k]]=x;});
    await tapName(b,'Show answer');await b.settle(400);r.s0=await b.page.evaluate(READ,{says:'^Answer: '});r.a0=named(await b.page.evaluate(PICS),key);await tapName(b,'Next motif');await tapName(b,'Previous motif');await b.settle(400);
    await b.move(C.from,C.to,900);await b.settle(300);await tapName(b,'Show answer');await b.settle(400);r.s2=await b.page.evaluate(READ,{says:'^Answer: '});r.a2=named(await b.page.evaluate(PICS),key);r.t=await ticks(b);
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const u=(x)=>x&&x.bub?x.bub.text:null,ex=C.explain.replace(/\s+/g,' ').trim();
  L.say(!err&&u(r.s0)==='Answer: '+C.san+' '+ex&&eq(r.a0,p1),P+'TC-TS6k Show answer before any move shows the first move, as it did: "'+String(u(r.s0)).slice(0,60)+'"'+(err?' ('+err+')':''),{a:diff(r.a0,p1)});
  L.say(u(r.s2)==='Answer: '+C.then.san+' '+ex&&eq(r.a2,p3)&&Array.isArray(r.t)&&r.t.length===0,P+'TC-TS6k Show answer after the reply shows the follow-up: "'+String(u(r.s2)).slice(0,60)+'", and ticks nothing ('+JSON.stringify(r.t)+')',{a:diff(r.a2,p3)});
  L.say(b.errs.length===0,P+'TC-TS6p zero app errors',b.errs.slice(0,3));await b.close();};

const facts=()=>{const two=CARDS.filter(c=>c.reply||c.then);
  L.say(CARDS.length===13&&two.length===7&&two.every(c=>c.reply&&c.then)&&JSON.stringify(two.map(c=>c.motif))===JSON.stringify(SEVEN),'TC-TS6a DENOMINATOR the bundle has '+CARDS.length+' cards and '+two.length+' of them play a reply and a follow-up: '+two.map(c=>c.motif).join(', '),two.length);
  const bad=[];const N={q:'queen',r:'rook',n:'knight',b:'bishop',p:'pawn'};
  for(const C of two){const p2=go(go(fenA(C.fen),C),C.reply),took=p2[ix(C.then.to)];const mate=/#$/.test(C.then.san);const ask=C.then.ask;
    if(mate?!/checkmate/.test(ask):!(took&&new RegExp('the '+N[took.toLowerCase()]+'\\b').test(ask)))bad.push(C.motif+': asks "'+ask+'" and '+C.then.san+' '+(took?'takes the '+N[took.toLowerCase()]:'takes nothing'));
    const all=ask+' '+C.then.hint+' '+C.then.miss;if(/nothing guards it/.test(all)){const g=hits(p2,C.then.to,true);if(g.length)bad.push(C.motif+': "nothing guards it", but '+g.join(', ')+' does');}
    const mv=p2[ix(C.then.from)];const who=/\b[Yy]our (knight|rook|queen|bishop|pawn)\b/.exec(C.then.miss);if(who&&N[mv.toLowerCase()]!==who[1])bad.push(C.motif+': the line says your '+who[1]+', and the follow-up is a '+N[mv.toLowerCase()]+' move');}
  L.say(two.length===7&&bad.length===0,'TC-TS6l what the bubble asks for is what the follow-up does, and what each line says of the piece is so: '+(bad.length?bad.join('; '):'7 of 7'),bad);};

/* the repository's own Stockfish, one thread, a fixed depth */
const ask=(jobs,depth,mpv)=>new Promise((done)=>{const p=spawn('node',[path.join(ROOT,'stockfish-18-lite-single.js')],{cwd:ROOT});let buf='',res=null,ls=[];const out=[];const to=setTimeout(()=>{p.kill();done(out);},100000);
  p.stdout.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\n'))>=0){const l=buf.slice(0,i).trim();buf=buf.slice(i+1);if(/^info .* pv /.test(l)){const m=/multipv (\d+)/.exec(l);ls[(m?+m[1]:1)-1]=l;}if((/^bestmove/.test(l)||l==='uciok'||l==='readyok')&&res){const r=res;res=null;r();}}});p.on('error',()=>{clearTimeout(to);done(out);});
  const say=(s)=>p.stdin.write(s+'\n');const w=()=>new Promise(r=>{res=r;});(async()=>{say('uci');await w();say('setoption name MultiPV value '+mpv);say('isready');await w();for(const j of jobs){ls=[];say('position fen '+j.fen+' moves '+j.moves);const x=w();say('go depth '+depth);await x;out.push(ls.filter(Boolean).map(l=>{const s=/score (cp|mate) (-?\d+)/.exec(l),pv=/ pv (\S+)/.exec(l);return {m:pv[1],v:s[1]==='mate'?(+s[2]>0?100-(+s[2]):-100-(+s[2])):(+s[2])/100,mate:s[1]==='mate'?+s[2]:null};}));}clearTimeout(to);p.kill();done(out);})();});
const engine=async()=>{const two=CARDS.filter(c=>c.reply&&c.then);const uci=(m)=>m.from+m.to;
  const A=await ask(two.map(c=>({fen:c.fen,moves:uci(c)})),18,24),B=await ask(two.map(c=>({fen:c.fen,moves:uci(c)+' '+uci(c.reply)})),18,3);
  const ra=two.map((c,i)=>{const l=A[i]||[],x=l.find(y=>y.m===uci(c.reply));return {m:c.motif,ok:!!x&&!!l[0]&&l[0].v-x.v<=0.15,txt:c.reply.san+' '+(x?x.v:'not among its first '+l.length)+(l[0]&&x&&l[0].m!==x.m?' (its first '+l[0].m+' '+l[0].v+')':'')+(l.length===1?' (the only move)':'')};});
  L.say(A.length===7&&ra.every(x=>x.ok),'TC-TS6n each reply is the engine\'s first choice for Black, or within 0.15 of it: '+ra.map(x=>x.m+' '+x.txt+(x.ok?'':' NOT')).join('; '),ra);
  const rb=two.map((c,i)=>{const l=B[i]||[];if(c.motif==='Double check'){const z=l.find(v=>v.m===uci(c.then));return {m:c.motif,ok:!!z&&l[0].v-z.v<=0.3,txt:c.then.san+' '+(z?z.v:'not among its first '+l.length)+(l[0]&&z&&l[0].m!==z.m?' (its first '+l[0].m+' '+l[0].v+')':'')};}const x=l[0],y=l[1];const first=!!x&&x.m===uci(c.then);const mate=!!x&&x.mate===1&&/#$/.test(c.then.san);const gap=x&&y?Math.round((x.v-y.v)*100)/100:null;return {m:c.motif,ok:first&&(mate||gap>=1.5),txt:c.then.san+' '+(x?(mate?'mate in one':x.v):'nothing')+(mate?'':', the next '+(y?y.m+' '+y.v:'none'))};});
  L.say(B.length===7&&rb.every(x=>x.ok),'TC-TS6o each follow-up is the engine\'s first choice for White, and by how much: '+rb.map(x=>x.m+' '+x.txt+(x.ok?'':' NOT')).join('; '),rb);
  const F=two.filter(c=>/^(Fork|Pawn fork)$/.test(c.motif)),S=await ask(F.map(c=>({fen:c.fen,moves:''})),20,2),Z=await ask(F.map(c=>({fen:c.fen,moves:[c,c.reply,c.then].map(uci).join(' ')})),20,1);
  const sa=F.map((c,i)=>{const [x,y]=S[i]||[];return {m:c.motif,ok:!!x&&!!y&&x.m===uci(c)&&x.v-y.v>=2,txt:c.san+' '+(x?x.m+' '+x.v:'nothing')+', the next '+(y?y.m+' '+y.v:'none')};}),za=F.map((c,i)=>{const x=(Z[i]||[])[0];return {m:c.motif,ok:!!x&&-x.v>=4,txt:'after '+[c,c.reply,c.then].map(m=>m.san).join(' ')+' '+(x?-x.v:'nothing')};});
  L.say(F.length===2&&S.length===2&&sa.every(x=>x.ok),'TC-TS10a on both fork cards the stored move is the engine\'s first choice by 2 pawns or more, at depth 20: '+sa.map(x=>x.m+' '+x.txt+(x.ok?'':' NOT')).join('; '),sa);
  L.say(F.length===2&&Z.length===2&&za.every(x=>x.ok),'TC-TS10b and the line the card plays out ends in a win, 4 pawns or more ahead at depth 20: '+za.map(x=>x.m+' '+x.txt+(x.ok?'':' NOT')).join('; '),za);};

L.run(async()=>{const on=(k)=>!ONLYB.length||ONLYB.includes(k);
  if(on('facts'))facts();
  if(on('engine'))await engine();
  for(const G of ALLG){if(ONLYG.length&&!ONLYG.includes(G.k))continue;const P=G.k+': ';
    if(on('lines'))await lines(G,P);
    if(G.few)continue;
    if(on('six'))await six(G,P);
    if(on('leave'))await leave(G,P);
    if(on('show'))await show(G,P);
  }
},'465-tactics-plays-the-win-out');
