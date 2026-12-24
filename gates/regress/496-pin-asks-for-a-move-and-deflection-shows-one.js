'use strict';
// gates/regress/496-pin-asks-for-a-move-and-deflection-shows-one.js - ON TACTICS EVERY TASK ASKS FOR A MOVE, THE PIN CARD TOO, AND THE DEFLECTION CARD SHOWS A DEFENDER DRAGGED OFF ITS POST.
// TC-TS8a..k.
//
// WHY [batch 18 #557 B14; jobs/pin-asks-for-a-move-and-deflection-shows-one-2026-12-23 (TS8), the app audit's A6-05 and A8-13, his B on question 267, Wed 23 Dec 2026]: the Pin card read "White to
// play. The black knight is stuck. Why?" - a question no move answers, the only one of the 13. The Deflection card's answer said the rook was "abandoning the back rank" while it took on e8, on the
// back rank, and was taken there: a trade, the same idea as the Back-rank mate card. What he agreed to: "(1) Pin: 'White to play. The black knight is pinned to its king and cannot run. Win it with
// your cheapest piece.' The why stays for the hint and the answer. (2) Deflection: a new position in which a sacrifice drags a defender off the square or piece it guards, with its answer reworded to
// match." Its close: "(1) Gate 129 passes on the new position: the move is the only one that wins and the defender really leaves its post; (2) each of the 13 tasks asks for a move."
// THE ENGINE BRANCH: the page runs no engine and every launch passes ct_pool '3'. TC-TS8f asks the repository's own Stockfish in node (one thread, a fixed depth, so the answer is the same every run).
// HOW IT FINDS THINGS (#432): the cards are read out of the bundle under test (the array that begins with the Fork card); the rules are the app's own (gates/engine-extract.js); on the screen the
// task is found by its words, the board by its 64 squares, the bubble as gate 433 reads it (gates/drive/bubble.js).
//  TC-TS8a DENOMINATOR the bundle has 13 cards, Pin the second and Deflection the eleventh.
//  TC-TS8b each of the 13 tasks starts 'White to play.', asks no question, and holds the words that ask for a move (this gate's own list, one per card).
//  TC-TS8c the Pin card's task is his sentence, and the why is in its hint and its answer.
//  TC-TS8d the Deflection card shows one: before the move the queen on f8 is the one piece that can stop the mate on g7; it is offered a rook on another square, e8; once it takes, it guards g7 no more
//          and the follow-up on g7 is mate.
//  TC-TS8e whatever Black answers is mate at once: the follow-up where the queen takes, the rook on f8 where it does not.
//  TC-TS8f the move is the only one that wins: mate for White, and after every other move Black is better (by a pawn or more).
//  TC-TS8g on the screen the Pin card's task is there in full: every line of it drawn inside the card, or - where the card is one line tall - all of it in the bubble its more tap opens.
//  TC-TS8h so is the Deflection card's, over its own position, square by square.
//  TC-TS8i a rook move that keeps the pin is told why it is not the one: 'Not Rg3.' and the card's own line.
//  TC-TS8j the Deflection card is played through: the rook, the queen's capture by itself, the mate, and the bubble's explanation, word for word. [24 Dec 2026, its red at all three sizes on de8e6a38:
//          since TS11 a solved card's bubble ends with the button of its practice set ('Practice 10 deflections', his picture on question 276) where the screen has no room for it under the count row,
//          and this line held the button's words to be the explanation's. The app is as he picked it; the explanation is read without the words of a button now, and what follows it may only be that button.]
//  TC-TS8k zero app errors.
// CT_G496_GEOS=kunal761,se,side-ins and CT_G496_BLOCKS=cards,engine,screen narrow a run (a subset is never the whole gate); CT_G496_SHOTS=<dir> also writes a picture of each card.
// CONTROL-RECORD: c3d44714 2026-12-24 total=22 red=5 scope=trial:153daf263674 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/pin-asks-for-a-move-and-deflection-shows-one-2026-12-23.json, break the-pin-card-asks-why: the Pin card's task is the question again ('The black knight is stuck. Why?'), which no move answers - red: TC-TS8b, TC-TS8c, TC-TS8g; the real code (bundle 65e7ae537ee1) 22 of 22 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=22 red=3 scope=trial:4bcec87a1eb5 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/pin-asks-for-a-move-and-deflection-shows-one-2026-12-23.json, break deflection-is-a-back-rank-trade: the old Deflection card: the rook takes on e8, on the back rank it was guarding, and is taken there - red: TC-TS8d, TC-TS8e, TC-TS8f; the real code (bundle 65e7ae537ee1) 22 of 22 in the same run
// CONTROL-RECORD: c3d44714 2026-12-24 total=22 red=2 scope=trial:7aa9037a5b52 how=#557 QA49 (batch 18, B17): [control-records] gates/pairs/jobs/pin-asks-for-a-move-and-deflection-shows-one-2026-12-23.json, break the-task-is-not-folded: at 320x568 the card is one line tall under its chips and the longer task is cut inside it, with no more tap to open it - red: TC-TS8g, TC-TS8h; the real code (bundle 65e7ae537ee1) 22 of 22 in the same run
const L=require('../lib');const D=require('../drive/lesson');const E=require('../engine-extract');const fs=require('fs');const path=require('path');const vm=require('vm');const {spawn}=require('child_process');
const {READ,tapName,tapClose,shots,launch,until}=require('../drive/bubble');
const INS='0,21,47,47';const ALLG=[{k:'kunal761',geo:'kunal761'},{k:'se',geo:'se'},{k:'side-ins',geo:'w812h375',ins:INS,side:true}];
const ONLYG=(process.env.CT_G496_GEOS||'').split(',').filter(Boolean),ONLYB=(process.env.CT_G496_BLOCKS||'').split(',').filter(Boolean);
const shot=shots(process.env.CT_G496_SHOTS||'');const ROOT=path.join(__dirname,'..','..');const APP=process.env.CT_APP||path.join(ROOT,'app.js');
const esc=(s)=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const CARDS=(()=>{const src=fs.readFileSync(APP,'utf8');const i=src.search(/\[\{motif:"Fork"/);if(i<0)return [];let d=0,q=null,j=i;for(;j<src.length;j++){const c=src[j];if(q){if(c==='\\'){j++;continue;}if(c===q)q=null;continue;}if(c==='"'||c==="'"||c==='`'){q=c;continue;}if('[{('.includes(c))d++;else if(']})'.includes(c)){d--;if(d===0)break;}}try{return vm.runInNewContext('('+src.slice(i,j+1)+')');}catch(e){return [];}})();
const card=(n)=>CARDS.find(c=>c.motif===n)||{};
const HIS_PIN='White to play. The black knight is pinned to its king and cannot run. Win it with your cheapest piece.';
/* the words of each task that ask for a move, read off the 13 cards on 23 Dec 2026 */
const ASKS={'Fork':/One knight move hits two things/,'Pin':/Win it with your cheapest piece/,'Skewer':/Line up the king and the queen/,'Discovered check':/Move one piece so another delivers check/,'Back-rank mate':/Mate in one/,'Smothered mate':/Mate in one/,
  'Double attack':/One queen move checks the king/,'Pawn fork':/Push a humble pawn/,'Double check':/Move the knight so two pieces check/,'Hanging piece':/Take it/,'Deflection':/(Drag|Pull) it away/,'Decoy':/The knight is set for a smothered mate/,'Discovered attack':/Moving the knight unleashes the bishop/};
const sq=(r,c)=>E.rc2sq(r,c);const uci=(m)=>sq(m.fr,m.fc)+sq(m.tr,m.tc);const find=(g,u)=>E.getLegal(g).find(m=>uci(m)===u);const mate=(g)=>E.getStatus(g)==='checkmate';

const cards=()=>{const P=CARDS.findIndex(c=>c.motif==='Pin'),X=CARDS.findIndex(c=>c.motif==='Deflection');
  L.say(CARDS.length===13&&P===1&&X===10,'every card: TC-TS8a DENOMINATOR the bundle has '+CARDS.length+' cards, Pin is number '+(P+1)+' and Deflection number '+(X+1),{n:CARDS.length});
  const bad=CARDS.filter(c=>!/^White to play\. /.test(c.idea)||/\?/.test(c.idea)||!ASKS[c.motif]||!ASKS[c.motif].test(c.idea)).map(c=>c.motif+' ("'+c.idea+'")');
  L.say(CARDS.length===13&&bad.length===0,'every card: TC-TS8b each task asks for a move: '+(CARDS.length-bad.length)+' of '+CARDS.length+(bad.length?'; NOT '+bad.join(', '):''),bad.length);
  const p=card('Pin');L.say(p.idea===HIS_PIN&&/pins the knight to its king/.test(p.hint||'')&&/pins the knight to the king/.test(p.explain||''),'every card: TC-TS8c the Pin card\'s task reads "'+p.idea+'"; its hint and its answer say why',{hint:p.hint});
  const C=card('Deflection');let g=null,err='';const F={};
  try{g=E.fromFEN(C.fen);const g1=E.makeMove(g,find(g,C.from+C.to)),g2=E.makeMove(g1,find(g1,C.reply.from+C.reply.to)),g3=E.makeMove(g2,find(g2,C.then.from+C.then.to));const on=C.then.to;
    /* the follow-up tried at once: who can take on that square, and is it mate when that defender is lifted off the board */
    const now=find(g,C.then.from+C.then.to);const gn=now&&E.makeMove(g,now);F.takers=gn?E.getLegal(gn).filter(m=>sq(m.tr,m.tc)===on).map(m=>sq(m.fr,m.fc)):null;F.matesNow=!!gn&&mate(gn);
    const [r,c]=[8-(+C.reply.from[1]),'abcdefgh'.indexOf(C.reply.from[0])];const b=g.board.map(x=>x.slice());b[r][c]=null;const h={...g,board:b};const hm=find(h,C.then.from+C.then.to);F.matesWithout=!!hm&&mate(E.makeMove(h,hm));
    F.elsewhere=C.to!==on&&C.reply.to===C.to&&!g.board[8-(+C.to[1])]['abcdefgh'.indexOf(C.to[0])];F.mates=mate(g3);
    F.replies=E.getLegal(g1).map(m=>{const q=E.makeMove(g1,m);const took=uci(m)===C.reply.from+C.reply.to;const want=took?C.then.from+C.then.to:C.to+C.reply.from;const w=find(q,want);return {m:uci(m),took,ok:!!w&&mate(E.makeMove(q,w))};});
  }catch(e){err=String(e&&e.message||e).slice(0,160);}
  L.say(!err&&F.takers&&F.takers.length===1&&F.takers[0]===C.reply.from&&!F.matesNow&&F.matesWithout&&F.elsewhere&&F.mates,'every card: TC-TS8d Deflection: before '+C.san+' only the piece on '+(F.takers||[]).join(', ')+' can answer '+(C.then&&C.then.san)+' ('+(F.matesWithout?'lifted off, it is mate':'lifted off, it is NO mate')+'); '+C.san+' offers a piece on '+C.to+', '+(F.elsewhere?'another square':'THE SAME SQUARE OR A CAPTURE')+'; after '+(C.reply&&C.reply.san)+' '+(C.then&&C.then.san)+(F.mates?' is mate':' is NO mate')+(err?' ('+err+')':''),F.takers);
  L.say(!err&&!!F.replies&&F.replies.length>1&&F.replies.filter(x=>x.took).length===1&&F.replies.every(x=>x.ok),'every card: TC-TS8e whatever Black answers to '+C.san+' is mate at once: '+(F.replies?F.replies.filter(x=>x.ok).length+' of '+F.replies.length:'not read')+(F.replies&&F.replies.some(x=>!x.ok)?'; NOT '+F.replies.filter(x=>!x.ok).map(x=>x.m).join(', '):''),F.replies&&F.replies.length);};

/* the repository's own Stockfish, one thread, a fixed depth: the best three moves of a position, mover's view */
const best3=(fen)=>new Promise((done)=>{const p=spawn('node',[path.join(ROOT,'stockfish-18-lite-single.js')],{cwd:ROOT});let buf='',ls=[],to=null;const end=()=>{clearTimeout(to);try{p.kill();}catch(e){}done(ls.filter(Boolean).map(l=>{const s=/score (cp|mate) (-?\d+)/.exec(l),v=/ pv (\S+)/.exec(l);return {m:v[1],mate:s[1]==='mate'?+s[2]:null,v:s[1]==='mate'?(+s[2]>0?100:-100):(+s[2])/100};}));};to=setTimeout(end,60000);
  p.on('error',end);p.stdout.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\n'))>=0){const l=buf.slice(0,i).trim();buf=buf.slice(i+1);if(l==='uciok'){p.stdin.write('setoption name MultiPV value 3\nposition fen '+fen+'\ngo depth 18\n');}else if(/^info .* pv /.test(l)){const m=/multipv (\d+)/.exec(l);ls[(m?+m[1]:1)-1]=l;}else if(/^bestmove/.test(l))end();}});p.stdin.write('uci\n');});
const engine=async()=>{const C=card('Deflection');const r=await best3(C.fen);
  L.say(r.length===3&&r[0].m===C.from+C.to&&r[0].mate>0&&r[1].v<=-1,'every card: TC-TS8f Deflection: '+C.san+' is the only move that wins - '+r.map(x=>x.m+' '+(x.mate?'mate in '+x.mate:x.v)).join(', '),r);};

/* the task as drawn: its words, how many of its lines are inside the card, and the card's more tap */
const TASKREAD=(w)=>{const sh=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};const norm=s=>(s||'').replace(/\s+/g,' ').trim();
  const e=[...document.querySelectorAll('div,span')].filter(x=>norm(x.textContent)===w&&sh(x)&&!x.closest('[role=dialog]')).pop();const more=[...document.querySelectorAll('button')].some(x=>x.getAttribute('aria-label')==='Show the whole task'&&sh(x));if(!e)return {found:false,more};
  let box=null;for(let x=e.parentElement;x&&x!==document.body;x=x.parentElement){const cs=getComputedStyle(x);if(parseFloat(cs.borderTopWidth)>0&&parseFloat(cs.borderTopLeftRadius)>0){box=x;break;}}
  const clip=[];for(let x=e;x&&x!==document.body;x=x.parentElement){if(/hidden|auto|scroll|clip/.test(getComputedStyle(x).overflowY))clip.push(x.getBoundingClientRect());}const rg=document.createRange();rg.selectNodeContents(e);const rs=[...rg.getClientRects()].filter(q=>q.width>1&&q.height>1);
  const inside=rs.filter(q=>clip.every(c=>q.top>=c.top-1&&q.bottom<=c.bottom+1&&q.left>=c.left-1&&q.right<=c.right+1)&&q.top>=0&&q.bottom<=innerHeight&&q.right<=innerWidth).length;const h=rs[0]?document.elementFromPoint(rs[0].left+Math.min(20,rs[0].width/2),rs[0].top+rs[0].height/2):null;
  return {found:true,more,lines:rs.length,inside,hit:!!h&&(h===e||e.contains(h)||h.contains(e)||(h.closest('button')||e).getAttribute('aria-label')==='Show the whole task'),by:h?((h.closest('button')||h).getAttribute('aria-label')||h.tagName+' '+(h.textContent||'').slice(0,30)):null,box:!!box};};   // the more tap's own area, 44 tall, lies over the end of the words on a card one line tall: it opens them
const PICS=()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>100).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];if(!g)return null;return [...g.children].slice(0,64).map(c=>{const i=c.querySelector('img');return i?i.getAttribute('src'):((c.textContent||'').replace(/[a-h1-8\s]/g,'')||'');});};
const fenA=(f)=>{const o=[];for(const c of f.split(' ')[0]){if(c==='/')continue;if(/\d/.test(c)){for(let k=0;k<+c;k++)o.push('');}else o.push(c);}return o;};
/* one picture stands for one piece, both ways, and every empty square is empty */
const fits=(pics,fen)=>{if(!pics||pics.length!==64)return 'no board of 64 squares';const a=fenA(fen),k={},v={};for(let i=0;i<64;i++){if(!!a[i]!==!!pics[i])return (a[i]?'nothing drawn':'a piece drawn')+' on '+sq(Math.floor(i/8),i%8);if(a[i]){if(k[pics[i]]&&k[pics[i]]!==a[i])return 'one picture for two pieces';if(v[a[i]]&&v[a[i]]!==pics[i])return 'two pictures for one piece';k[pics[i]]=a[i];v[a[i]]=pics[i];}}return '';};
const screen=async(G)=>{const P=G.k+': ';const b=await launch(G,'g496-'+G.k);let err=null;const r={};const A=card('Pin'),C=card('Deflection');const whole=async(w)=>{const t=await b.page.evaluate(TASKREAD,w);if(t.more){await tapName(b,'Show the whole task');await b.settle(300);const m=await b.page.evaluate(READ,{says:esc(w.slice(-24))});t.bubble=m.bub&&m.bub.text;t.on=m.bub&&m.bub.on.length;await tapClose(b,m);}return t;};
  const full=(t,w)=>!!t&&t.found&&t.hit&&(t.more?(!!t.bubble&&t.bubble.endsWith(w)&&t.on===0&&t.inside>=1):(t.lines>0&&t.inside===t.lines)),how=(t)=>!t||!t.found?'NOT FOUND':t.more?(t.inside+' of its lines in the card and '+(t.bubble?'all of it in the bubble':'NOTHING in the bubble')+' behind the more tap'):(t.inside+' of its '+t.lines+' lines drawn whole in the card');
  try{await b.open();await D.states['tactics'](b);await b.settle(800);await tapName(b,'Next motif');await b.settle(400);r.pt=await whole(HIS_PIN);await shot(b,G.k+'-1-pin');
    await b.move('g1','g3',400);await b.settle(300);r.w=await b.page.evaluate(READ,{says:'^Not '});await tapClose(b,r.w);
    for(let i=0;i<9;i++)await tapName(b,'Next motif');await b.settle(500);r.ct=await whole(C.idea||'');r.pics=await b.page.evaluate(PICS);await shot(b,G.k+'-2-deflection');
    await b.move(C.from,C.to,1100);await b.settle(300);r.g=await b.page.evaluate(READ,{says:', good!'});await shot(b,G.k+'-3-the-queen-is-dragged-away');
    await b.move(C.then.from,C.then.to,700);await b.settle(400);r.e=await b.page.evaluate(READ,{says:', correct!'});await shot(b,G.k+'-4-explained');
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const u=(m)=>m&&m.bub?m.bub.text:null;
  L.say(!err&&full(r.pt,HIS_PIN),P+'TC-TS8g the Pin card\'s task is on screen in full: '+how(r.pt)+(err?' ('+err+')':''),r.pt);
  L.say(!!r.ct&&full(r.ct,C.idea||'')&&fits(r.pics,C.fen||'')==='',P+'TC-TS8h the Deflection card\'s task is on screen in full: '+how(r.ct)+', over its own position'+(fits(r.pics,C.fen||'')?' - NOT: '+fits(r.pics,C.fen||''):''),r.ct);
  L.say(u(r.w)==='Not Rg3. '+A.miss,P+'TC-TS8i Rg3 on the Pin card is told why it is not the move: "'+u(r.w)+'"',{want:A.miss});
  const said=r.e&&r.e.bub?r.e.bub.said:null,after=said!=null?u(r.e).slice(said.length).trim():null;
  L.say(u(r.g)==='✓ '+C.san+', good! '+(C.then&&C.then.ask)&&said==='✓ '+(C.then&&C.then.san)+', correct! '+String(C.explain).replace(/\s+/g,' ').trim()&&u(r.e).startsWith(said)&&/^(Practice \d+ deflections ?›?)?$/.test(after),P+'TC-TS8j Deflection played through: "'+u(r.g)+'", then "'+String(said).slice(0,80)+'...", the explanation word for word'+(after?', and under it the button "'+after+'"':''),{e:u(r.e)});
  L.say(b.errs.length===0,P+'TC-TS8k zero app errors',b.errs.slice(0,3));await b.close();};

L.run(async()=>{const on=(k)=>!ONLYB.length||ONLYB.includes(k);
  if(on('cards'))cards();
  if(on('engine'))await engine();
  if(on('screen'))for(const G of ALLG){if(ONLYG.length&&!ONLYG.includes(G.k))continue;await screen(G);}
},'496-pin-asks-for-a-move-and-deflection-shows-one');
