'use strict';
// GEOMETRY: his phone (kunal761, 375x761 with insets 51/31) and 320x568 for the drill card. The node half reads sentences, which no width changes.
// INPUT SPACE. VISITS: the 78 Brilliants of 42 of his games (30 he played, 7 his opponents played, 28 he missed, 13 they missed), each with the line and the score his stored
//   review holds for that position (gates/fixtures/541-brilliants-of-42-games.json); the card's builder with a line, with none, with a give claim the board refuses, with a
//   fork; a followed player's copy of every sentence; cards kept before this build (the engine's number, "Hard to see, and it holds."); a card met again by a later review; and,
//   on the bundle, three kept cards opened in the drill and solved: the longest sentence with its line, a "mate in seven" with its line, and a card kept before this build.
//   NEVER VISITS: a review run by the engine in the browser (the cards a real review writes are gate 82's E15 to E19; here the sentence is built from the review's stored line in
//   node, by the same function), the famous games (their words are written by hand and are not this job's; no stored line exists for them, so the reader is not run over them
//   here), the Grading changed sheet's Update (regradeGame's change is read in node only), two phones and an account on a screen (the merge is read in node), a phone held sideways.
// THE ENGINE BRANCH: ct_pool 3 on the bundle. No review runs here; the only engine asked is the analysis worker after a card with no stored line is solved, which is the control
//   for "a card with a stored line asks nothing".
// gates/regress/541-a-brilliant-card-says-what-the-sacrifice-wins.js - BR15. TC-BR15a..TC-BR15y, story US-R355.
//
// WHY [batch 18, jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23; run question q27, the orchestrator's answer A of 23 Dec 2026, item 9: "say what the
// sacrifice wins in that position, from the reason the review already has; keep the present words only where nothing better is true"; the lead's "build it" on
// claude/agents/br15/list.md with "you win", not "the line wins", and "Hard to see" nowhere]. 32 of his 33 missed Brilliant cards closed on the same words: "and the position
// still read +1.2 for you. Hard to see, and it holds." The review already holds the engine's line for each of those positions. The card now plays that line out on a board of
// its own and says what it shows: a mate with its moves, the piece back and what comes with it, what is won for what, pawns for the piece, a king left open, or - where the
// line shows none of these - how he stands, in words. The search each such card got after a review (0.7 seconds a card) is gone, the card keeps the line, and the round Play
// button of a solved card plays it with no engine.
//
// WHAT IT READS. In node, the shipped functions (gates/engine-extract.js: brilCardWhy, brilWinTxt, brilLineRead, brilLineOf, brilKeep, brilWhyTidy, brilCardsTidy, brilWhyOf,
// followBrilCards, followBrilMerge, brilMateLine, regradeGame) over the fixture. EVERY SENTENCE IS THEN PLAYED OUT ON THE GATE'S OWN BOARD (B0, play, own: 64 squares, one engine
// move at a time; it knows how a man gets from one square to another and nothing of the app's reader): the men a sentence names are counted there, "comes back" is the offered
// piece taken and a man of its worth taken after, "does best to leave it" is that piece never taken, "king is left open" is the pawns before the king counted before and after.
// What the gate's own board does NOT decide: whether a move is legal or mate (the app's own getStatus is asked, as mateLineCheck asks it), the SAN of a move, and which of the two
// places a line may come to rest at is the right one (the last quiet move answered by a quiet move, or the line's last move when it takes nothing: the app picks by what the other
// side could still win there; the gate holds it to one of the two).
// A SENTENCE THE GATE CANNOT READ IS A RED (TC-BR15c), so a new wording cannot pass unread.
//
// THE APPROVED WORDS (TC-BR15a): the 23 cards of claude/agents/br15/list.md, word for word. 22 are as the lead read them on 23 Dec 2026. The 23rd, 28.Bxb7 of game g42,
// read "You win the queen, a knight and two pawns for a rook." in the draft only because the draft took a rook captured on b7 for the bishop (the fault the list itself names as
// its first); the bishop is never taken in the line, so the card says "Black does best to leave it, and you win ...", the form the list has for 20...Rxd1 and 25...Bxf2.
//
// CONTROLS: the five breaks of gates/pairs/jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23.json and THE TREE BEFORE (b18-int d1e3a020: brilCardWhy takes no
// line, so every card closes on the number and "Hard to see, and it holds."). The breaks that Node can see have run (the lines under this); the others, and the
// tree before, come with the checks at the end of batch 18.
// CONTROL-RECORD: a74cdf5c 2026-12-24 total=34 red=20 scope=env:CT_G541_GEOS=node how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23.json, break the-card-does-not-read-the-line: the review's line is not read: every card says only how he stands by the score, as it did before with the engine's number - red: TC-BR15a, TC-BR15c, TC-BR15d, TC-BR15e, TC-BR15f, TC-BR15g, TC-BR15h, TC-BR15i, TC-BR15j, TC-BR15k, TC-BR15l, TC-BR15o, TC-BR15v; the code as it stands 34 of 34 in the same scope
// CONTROL-RECORD: a74cdf5c 2026-12-24 total=34 red=3 scope=env:CT_G541_GEOS=node how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/a-missed-brilliant-card-says-what-the-sacrifice-wins-2026-12-23.json, break the-count-runs-to-the-end-of-the-line: the men are counted to the line's last move, in the middle of an exchange, so a card names a man the next move takes back - red: TC-BR15a, TC-BR15d; the code as it stands 34 of 34 in the same scope
const L=require('../lib');const E=require('../engine-extract.js');const fs=require('fs'),path=require('path');
const FX=require('../fixtures/541-brilliants-of-42-games.json').rows;
const GEOS=(process.env.CT_G541_GEOS||'node,kunal761,se').split(',');
const id=(x)=>x.gid+' '+x.no+(x.side==='w'?'.':'...')+x.san.replace(/[+#]/g,'');
const bare=(s)=>String(s).replace(/[+#]/g,'');
const apos=(s)=>String(s).replace(/\u2019/g,"'");

// ── the 23 cards of the list, as approved (28.Bxb7 as said above) ───────────────────────────────────────────────────────────────────────────────
const LIST=[
 ['g1 8...Bxf2','You gave up the bishop for a pawn. If Kxf2, Bxc4 dxc4 Nxe4, and you win a rook and two pawns for a bishop and a knight.'],
 ['g1 16...Nd5','You gave up the knight on d5. If exd5, exd5, and the piece comes back.'],
 ['g2 30.Rd1','You left the bishop on d4 to be taken. It is mate in seven, taken or not.'],
 ['g3 9...Nxe4','You gave up the knight for a pawn. If Nxe4, Nxd4, and the piece comes back with a pawn more.'],
 ['g6 17.Bxf5','You gave up the bishop for a pawn. You win the queen and a pawn for a rook and a knight.'],
 ['g6 34.Rxe5','You gave up the rook for a knight. If Qxe5, Bd6, and you are still well ahead.'],
 ['g7 20.a4','You left the bishop on a6 to be taken. If Qxa6, axb5 Qxb5 Rxa7, and you are still well ahead.'],
 ['g14 4...Nxe4','You gave up the knight for a pawn. If Nxe4, d5, and the piece comes back, at the cost of a pawn.'],
 ['g15 25.Qa4','You left the bishop on f8 to be taken. After g6, Qa8 is mate.'],
 ['g18 17...Bxh3','You gave up the bishop for a pawn. If gxh3, Rxf3, and the piece comes back with a pawn more.'],
 ['g18 18...Rxf3',"You gave up the rook for a knight. If gxf3, Bxh3 takes a pawn too, and White's king is left open."],
 ['g19 13...Bxh3',"You gave up the bishop for a pawn. If gxh3, Nxh3 takes another, and White's king is left open."],
 ['g21 25...Bxf2','You gave up the bishop for a pawn. White does best to leave it, and you win two pawns.'],
 ['g24 9...Nxe5','You gave up the knight for a pawn. If Nxe5, dxe5, and the piece comes back.'],
 ['g26 33.Bf5','You gave up the bishop on f5. If Qxf5, Qc7 is mate.'],
 ['g28 14.Nxe4','You gave up the knight for a pawn. The piece comes back: Rxg2 takes a knight.'],
 ['g31 19.Bc4',"You left the knight on g5 to be taken. If hxg5, Qxg6, and you get three pawns for the knight; Black's king is left open."],
 ['g32 27.Ng4','You gave up the knight on g4. The piece comes back with a bishop more.'],
 ['g33 26.Ng6','You gave up the knight on g6. If hxg6, Rh1 is mate.'],
 ['g33 29.Rxh5','You left the knight on g6 to be taken. It is mate in seven, taken or not.'],
 ['g35 20...Rxd1','You gave up the rook for a bishop. White does best to leave it, and you win a rook and two bishops.'],
 ['g39 18...Rxg3','You gave up the rook for a pawn. If fxg3, Qxg3 Kh1, and Qh2 is mate.'],
 ['g42 28.Bxb7','You gave up the bishop for a pawn. Black does best to leave it, and you win the queen, a knight and two pawns for a rook.'],
];

// ── the card's sentence for a fixture row, by the shipped builder, exactly as the review calls it ────────────────────────────────────────────────
const rowOf=(x,line)=>{const pos=E.fromFEN(x.fen),mv=E.uciToMove(pos,x.uci);const o={gate:x.gate,motifs:x.motifs||[],forkT:x.forkT||[],evalAfter:Math.max(-99,Math.min(99,x.score/100))};
  return {pos,mv,o,why:E.brilCardWhy(o,x.side,line===undefined?x.line:line,{pos,move:mv})};};

// ── THE GATE'S OWN BOARD ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const FILES='abcdefgh',VAL={p:1,n:3,b:3,r:5,q:9};
const sqi=(s)=>(8-(+s[1]))*8+FILES.indexOf(s[0]);
function B0(fen){const b=new Array(64).fill(null);const rows=String(fen).split(' ')[0].split('/');for(let r=0;r<8;r++){let f=0;for(const ch of rows[r]){if(/\d/.test(ch))f+=+ch;else{b[r*8+f]={t:ch.toLowerCase(),c:ch===ch.toUpperCase()?'w':'b'};f++;}}}return b;}
function play(b,u){const a=sqi(u.slice(0,2)),z=sqi(u.slice(2,4)),p=b[a];if(!p)throw new Error('no man on '+u.slice(0,2));
  let cap=b[z]?{t:b[z].t,at:u.slice(2,4)}:null,rook=null;
  if(p.t==='p'&&(a%8)!==(z%8)&&!b[z]){const v=(a>>3)*8+(z%8);cap={t:b[v].t,at:FILES[z%8]+(8-(a>>3))};b[v]=null;}                       // en passant
  b[z]=u[4]?{t:u[4].toLowerCase(),c:p.c}:p;b[a]=null;
  if(p.t==='k'&&Math.abs((z%8)-(a%8))===2){const r=(a>>3)*8,rk=8-(a>>3);if(z%8===6){b[r+5]=b[r+7];b[r+7]=null;rook=['h'+rk,'f'+rk];}else{b[r+3]=b[r];b[r]=null;rook=['a'+rk,'d'+rk];}}   // castling
  return {c:p.c,t:p.t,from:u.slice(0,2),to:u.slice(2,4),cap,rook};}
const material=(b,me)=>{let w=0,k=0;for(const p of b)if(p&&p.t!=='k'){if(p.c===me)w+=VAL[p.t];else k+=VAL[p.t];}return w-k;};
// the pawns in front of a king: on its file and the two beside it, one within two squares ahead
const shield=(b,c)=>{const ki=b.findIndex(p=>p&&p.t==='k'&&p.c===c);if(ki<0)return 0;const kr=ki>>3,kf=ki%8,d=c==='w'?-1:1;let n=0;
  for(let f=Math.max(0,kf-1);f<=Math.min(7,kf+1);f++)for(let i=1;i<=2;i++){const r=kr+d*i;if(r<0||r>7)continue;const p=b[r*8+f];if(p&&p.t==='p'&&p.c===c){n++;break;}}return n;};
// one row played out: every capture, where the offered piece went and whether it was taken, and the two places the line may come to rest at
function own(x){const b=B0(x.fen),me=x.side,foe=me==='w'?'b':'w';const mv=[];let at=(x.gate&&x.gate.gSq)||x.uci.slice(2,4),taken=null,on=null;
  const mat=[material(b,me)],sh=[shield(b,foe)];
  for(let k=0;k<x.line.length;k++){const m=play(b,x.line[k]);m.k=k;m.mine=m.c===me;mv.push(m);
    if(m.cap&&!m.mine&&k>0&&at&&m.cap.at===at&&!taken)taken={k,t:m.cap.t};
    if(m.mine&&k>0&&at&&!taken){if(m.from===at){if(m.cap){at=null;on=k;}else at=m.to;}else if(m.rook&&m.rook[0]===at)at=m.rook[1];}
    mat.push(material(b,me));sh.push(shield(b,foe));}
  const n=mv.length,isCap=(k)=>!!mv[k].cap;let quiet=-1;for(let k=n-2;k>=0;k--)if(!isCap(k)&&!isCap(k+1)){quiet=k;break;}
  const rest=[quiet];if(n&&!isCap(n-1))rest.push(n-1);
  const count=(s)=>{const W=[],Lo=[];for(const m of mv)if(m.cap&&m.k<=s)(m.mine?W:Lo).push(m.cap.t);
    for(let j=Lo.length-1;j>=0;j--){const i=W.indexOf(Lo[j]);if(i>=0){W.splice(i,1);Lo.splice(j,1);}}
    const minor=(t)=>t==='n'||t==='b';for(let j=Lo.length-1;j>=0;j--)if(minor(Lo[j])){const i=W.findIndex(minor);if(i>=0){W.splice(i,1);Lo.splice(j,1);}}
    return {W:W.sort().join(''),L:Lo.sort().join('')};};
  const back=(s)=>{if(!taken||taken.k>s)return null;return mv.find(m=>m.mine&&m.cap&&m.k>taken.k&&m.k<=s&&VAL[m.cap.t]===VAL[taken.t])||null;};
  return {mv,n,taken,on,rest,count,back,mat,sh,sc:(me==='w'?1:-1)*x.score,foe:me==='w'?'Black':'White'};}
const NUMW={a:1,the:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8},TYP={pawn:'p',knight:'n',bishop:'b',rook:'r',queen:'q'},MATEW={two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
const men=(txt)=>{const out=[];for(const part of String(txt).split(/, | and /)){const m=/^(a|the|two|three|four|five|six|seven|eight) (pawn|knight|bishop|rook|queen)s?$/.exec(part.trim());if(!m)return null;for(let i=0;i<NUMW[m[1]];i++)out.push(TYP[m[2]]);}return out.sort().join('');};
const STAND={'you are winning':(s)=>s>=300,'you keep a clear edge':(s)=>s>=100&&s<300,'you hold':(s)=>s>=-30&&s<100,'you stay in the game':(s)=>s<-30};
// THE FORMS A CLOSING CAN TAKE. c: the words after what was given. Returns what the sentence claims, or null when the gate cannot read it.
function read(c,foe){let m;const F=foe.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  if((m=/^\. It is mate in (two|three|four|five|six|seven|eight|nine|ten), taken or not\.$/.exec(c)))return {k:'mate',n:MATEW[m[1]],either:true};
  if((m=/^\. (If|After) (\S+), (\S+) is mate\.$/.exec(c)))return {k:'mate',n:2,reply:m[2],took:m[1]==='If',moves:[m[3]]};
  if((m=/^\. If (\S+), (\S+) (\S+), and (\S+) is mate\.$/.exec(c)))return {k:'mate',n:3,reply:m[1],took:true,moves:[m[2],m[3],m[4]]};
  if((m=/^\. The piece comes back: (\S+) takes (.+?)(?:, at the cost of (.+))?\.$/.exec(c)))return {k:'back',lead:'later',named:m[1],takes:men(m[2]),W:'',L:m[3]?men(m[3]):''};
  if((m=new RegExp('^\\. If (\\S+), (\\S+) takes (another|a pawn too), and '+F+"'s king is left open\\.$").exec(c)))return {k:'open',lead:'if',reply:m[1],moves:[m[2]],pawn:true};
  if(c==='. '+foe+' does best to leave it, but the king is left open.')return {k:'open',lead:'leave'};
  if(c==='. '+foe+' does best to leave it, and nothing is lost.')return {k:'nothing',lead:'leave'};
  if((m=/^, and (you are winning|you keep a clear edge|you hold|you stay in the game)\.$/.exec(c)))return {k:'stand',lead:'later',stand:m[1]};
  if(c==='.')return {k:'bare',lead:'later'};
  let lead=null,rest=null,reply=null,moves=[];
  if((m=/^\. If (\S+?)(?:, ([^,]+))?, and (.+)\.$/.exec(c))){lead='if';reply=m[1];moves=m[2]?m[2].split(' '):[];rest=m[3];}
  else if((m=new RegExp('^\\. '+F+' does best to leave it, and (.+)\\.$').exec(c))){lead='leave';rest=m[1];}
  else if((m=/^\. ([A-Z].+)\.$/.exec(c))){lead='later';rest=m[1][0].toLowerCase()+m[1].slice(1);}
  if(!lead)return null;const base={lead,reply,moves};
  if((m=/^the (piece|rook|queen) comes back with (.+) more$/.exec(rest)))return {...base,k:'back',pc:m[1],W:men(m[2]),L:''};
  if((m=/^the piece comes back(?:, at the cost of (.+))?$/.exec(rest)))return {...base,k:'back',pc:'piece',W:'',L:m[1]?men(m[1]):''};
  if((m=/^you win (.+) for (.+)$/.exec(rest)))return {...base,k:'men',W:men(m[1]),L:men(m[2])};
  if((m=/^you win (.+)$/.exec(rest)))return {...base,k:'men',W:men(m[1]),L:''};
  if((m=new RegExp('^you get (.+) for (the .+?)(; '+F+"'s king is left open)?$").exec(rest)))return {...base,k:'men',get:true,W:men(m[1]),L:men(m[2]),open:!!m[3]};
  if(rest===foe+"'s king is left open")return {...base,k:'open'};
  if(rest==='you are still well ahead')return {...base,k:'ahead'};
  if(STAND[rest])return {...base,k:'stand',stand:rest};
  return null;}

// ── the cards for the bundle ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const cardOf=(x,extra)=>{const r=rowOf(x);return Object.assign({fen:x.fen,uci:x.uci,label:'Brilliant',ts:1791000000000,last:null,no:x.no,why:r.why,...E.brilKeep(x.line)},x.kind==='missed'?{missed:true,played:x.played||''}:{},extra||{});};
const X_LONG=FX.find(x=>x.gid==='g1'&&x.no===8),X_MATE=FX.find(x=>x.gid==='g2'&&x.no===30&&x.kind==='missed'),X_OLD=FX.find(x=>x.gid==='g6'&&x.no===34);
// one Brilliant he missed in his 40 recorded games (gates/fixtures/kunal): game 1, where he played 18...Qc8 and 18...Rxf3 was there; the line is the one recorded for that position
const MISSED={gi:0,no:'18...Qc8',i:35,uci:'f8f3',old:'You gave up the rook for a knight.',why:'You gave up the rook for a knight. If gxf3, Bxh3, and the rook comes back with a pawn more.',bl:'g2f3,d7h3,c2c1'};
const OLD_WHY='You gave up the rook for a knight and the position still read +5.1 for you. Hard to see, and it holds.';
function recordGo(){try{const RW=window.Worker;if(!RW||window.__g541)return;window.__g541=[];const W=function(url,o){const w=new RW(url,o);if(!/stockfish/i.test(String(url)))return w;const pm=w.postMessage.bind(w);
  w.postMessage=function(m){try{const t=String(m);if(/^go\b/.test(t))window.__g541.push({t:Date.now(),go:t});}catch(e){}return pm.apply(null,arguments);};return w;};W.prototype=RW.prototype;window.Worker=W;}catch(e){}}

L.run(async()=>{
  const errs=[];
  if(GEOS.includes('node')){
    const S=FX.map(x=>{const r=rowOf(x);const give=E.brilGiveTxt(x.gate,true);const plain=r.why.indexOf(give)!==0;const head=plain?E.brilPlainTxt(r.pos,r.mv,true):give;
      const c=apos(r.why.indexOf(head)===0?r.why.slice(head.length):'');const O=own(x);return {x,why:r.why,plain,head,c,O,p:read(c,O.foe),R:E.brilLineRead(r.pos,x.line,(x.gate&&x.gate.gSq)||x.uci.slice(2,4)),pos:r.pos,mv:r.mv,o:r.o};});
    const cnt=(f)=>S.filter(f).length,kinds={};for(const s of S)kinds[s.x.kind+(s.x.mine?' his':' theirs')]=(kinds[s.x.kind+(s.x.mine?' his':' theirs')]||0)+1;
    L.say(S.length===78&&kinds['played his']===30&&kinds['played theirs']===7&&kinds['missed his']===28&&kinds['missed theirs']===13&&FX.every(x=>Array.isArray(x.line)&&x.line.length>=2&&x.line[0]===x.uci),
      'TC-BR15a PRECONDITION the fixture holds the 78 Brilliants of his 42 games, each with its line, the Brilliant first: 30 he played, 7 his opponents played, 28 he missed, 13 they missed ('+JSON.stringify(kinds)+'; source '+E.SOURCE_MD5+')');
    // a. the approved words
    {const bad=[];let n=0;for(const [k,want] of LIST){const s=S.find(q=>id(q.x)===k&&q.x.kind==='missed'&&q.x.mine);if(!s){bad.push(k+': not in the fixture');continue;}n++;if(apos(s.why)!==want)bad.push(k+': "'+s.why+'"');}
      L.say(LIST.length===23&&n===23&&bad.length===0,'TC-BR15a the 23 cards of the list say the approved words, word for word ('+n+' found, '+(n-bad.length)+' as approved; 28.Bxb7 with "Black does best to leave it", as the header says)',bad.slice(0,4));}
    // b. no number, no old ending, and each opens with what was given
    {const bad=S.filter(s=>/Hard to see|still read|[+\-\u2212]?\d+\.\d|\bholds\b/.test(s.why)||!/\.$/.test(s.why)||s.why.indexOf(s.head)!==0||/\s\s|\.\./.test(s.why));
      L.say(bad.length===0&&cnt(s=>s.plain)===1,'TC-BR15b none of the 78 sentences carries the engine\'s number, "Hard to see" or "it holds"; each opens with what was given and ends in one full stop (the plain opener on '+cnt(s=>s.plain)+', where the board says the piece cannot be taken for nothing)',bad.slice(0,3).map(s=>s.why));}
    // c. every sentence is one the gate can read
    {const bad=S.filter(s=>!s.p||s.p.W===null||s.p.L===null||s.p.takes===null);const fam={};for(const s of S)if(s.p)fam[s.p.k]=(fam[s.p.k]||0)+1;
      L.say(bad.length===0,'TC-BR15c every one of the 78 closings is a form this gate reads, with every man it names understood ('+JSON.stringify(fam)+')',bad.slice(0,4).map(s=>id(s.x)+': '+s.c));
      L.say((fam.men||0)>=30&&(fam.back||0)>=12&&(fam.mate||0)>=8&&(fam.open||0)>=3&&(fam.ahead||0)>=4&&(fam.stand||0)>=6&&(fam.nothing||0)>=2,'TC-BR15c PRECONDITION each family of words is in the 78 often enough to be judged: men won '+(fam.men||0)+', the piece back '+(fam.back||0)+', mate '+(fam.mate||0)+', an open king '+(fam.open||0)+', still ahead '+(fam.ahead||0)+', by the score '+(fam.stand||0)+', nothing lost '+(fam.nothing||0));}
    const P=S.filter(s=>s.p);
    // where the line comes to rest: one of the gate's two places
    {const bad=P.filter(s=>!s.R.mate&&s.O.rest.indexOf(s.R.stop)<0);const last=P.filter(s=>!s.R.mate&&s.R.stop===s.O.n-1&&s.O.rest[0]!==s.O.n-1).length;
      L.say(bad.length===0&&cnt(s=>s.R.mate)>=8,'TC-BR15d the count stops where the line comes to rest: at its last quiet move answered by a quiet move, or at its last move when that takes nothing (the gate\'s own board finds the two places; '+last+' lines rest on their last move, '+cnt(s=>s.R.mate)+' end in mate)',bad.slice(0,3).map(s=>id(s.x)+' stop '+s.R.stop+' of '+JSON.stringify(s.O.rest)));}
    // d. the men
    {const T=P.filter(s=>s.p.k==='men'||(s.p.k==='back'&&s.p.lead!=='later'||s.p.k==='back'));const bad=[];
      for(const s of T){const c=s.O.count(s.R.stop);if(c.W!==(s.p.W||'')||c.L!==(s.p.L||''))bad.push(id(s.x)+': says won "'+s.p.W+'" lost "'+s.p.L+'", the board counts won "'+c.W+'" lost "'+c.L+'" up to move '+s.R.stop);
        if(s.p.get&&!(c.W&&/^p+$/.test(c.W)&&s.p.L.length===1))bad.push(id(s.x)+': "you get" is for pawns against the one piece');}
      L.say(T.length>=40&&bad.length===0,'TC-BR15d every sentence that names men won or lost ('+T.length+') names exactly the men the line takes up to where it rests, like for like taken out, counted on the gate\'s own board',bad.slice(0,4));}
    // e. If X, ...
    {const T=P.filter(s=>s.p.reply);const bad=[];
      for(const s of T){const R=s.R,took=s.p.k==='mate'?s.p.took:true;
        if(bare(R.sans[1])!==s.p.reply)bad.push(id(s.x)+': the reply named is '+s.p.reply+', the line plays '+R.sans[1]);
        if(took!==!!(s.O.taken&&s.O.taken.k===1))bad.push(id(s.x)+': "'+(took?'If':'After')+' '+s.p.reply+'" and the piece '+(s.O.taken&&s.O.taken.k===1?'is':'is not')+' taken by it on the gate\'s board');
        const got=R.sans.slice(2,2+s.p.moves.length).map(bare);if(got.join(' ')!==s.p.moves.map(bare).join(' '))bad.push(id(s.x)+': names '+s.p.moves.join(' ')+', the line goes on '+got.join(' '));}
      L.say(T.length>=35&&bad.length===0,'TC-BR15e "If X, ..." ('+T.length+' sentences): X is the line\'s reply and it takes the offered piece on the gate\'s board; the moves named after it are the line\'s next moves, in order',bad.slice(0,4));}
    // f. does best to leave it
    {const T=P.filter(s=>s.p.lead==='leave'),bad=T.filter(s=>s.O.taken),other=P.filter(s=>s.p.lead==='later'&&s.p.k!=='bare'),bad2=other.filter(s=>!s.O.taken||s.O.taken.k===1);
      L.say(T.length>=20&&bad.length===0,'TC-BR15f "... does best to leave it" ('+T.length+' sentences): on the gate\'s board the offered piece is never taken while it stands as offered',bad.slice(0,3).map(s=>id(s.x)+' taken '+JSON.stringify(s.O.taken)));
      L.say(other.length>=6&&bad2.length===0,'TC-BR15f and a sentence with neither "If" nor "leave it" ('+other.length+') is one whose piece is taken later in the line, not at once',bad2.slice(0,3).map(s=>id(s.x)+': '+s.why));}
    // g. comes back
    {const T=P.filter(s=>s.p.k==='back'),bad=[];
      for(const s of T){const bk=s.O.back(s.R.stop);if(!bk){bad.push(id(s.x)+': nothing of its worth is taken back');continue;}
        if(s.p.pc&&s.p.pc!==(s.O.taken.t==='q'?'queen':s.O.taken.t==='r'?'rook':'piece'))bad.push(id(s.x)+': "the '+s.p.pc+'" and a '+s.O.taken.t+' was taken');
        if(s.p.named&&(bare(s.R.sans[bk.k])!==s.p.named||bk.cap.t!==s.p.takes))bad.push(id(s.x)+': names '+s.p.named+' taking '+s.p.takes+', the board has '+s.R.sans[bk.k]+' taking '+bk.cap.t);}
      L.say(T.length>=12&&bad.length===0,'TC-BR15g "comes back" ('+T.length+' sentences): the offered piece is taken in the line and a man of the same worth is taken after it, before the line rests; a capture named by its move is that one',bad.slice(0,4));}
    // h. mate
    {const T=P.filter(s=>s.p.k==='mate'),bad=[];let either=0,stored=0;
      for(const s of T){let g=s.pos,st='';try{for(const u of s.x.line)g=E.makeMove(g,E.uciToMove(g,u));st=E.getStatus(g);}catch(e){st='threw';}
        if(s.x.line.length!==2*s.p.n-1||st!=='checkmate')bad.push(id(s.x)+': says mate in '+s.p.n+', the line is '+s.x.line.length+' moves and ends '+st);
        if(s.p.either){either++;const base=E.makeMove(s.pos,s.mv),cl=E.mateClaim(s.why);const ok=cl&&cl.n===s.p.n&&!cl.reply&&E.brilMateLine(base,s.x.line.slice(1),cl.n);
          const short=E.brilMateLine(base,s.x.line.slice(1,-1),s.p.n),wrong=E.brilMateLine(base,s.x.line.slice(1).map((u,i)=>i===2?s.x.line[1]:u),s.p.n);
          if(ok&&ok.ok&&ok.plies.length===2*s.p.n-2&&!short&&!wrong)stored++;else bad.push(id(s.x)+': the stored line is not played as the mate (ok '+!!ok+', a move short '+!!short+', a wrong move '+!!wrong+')');}}
      L.say(T.length>=8&&bad.length===0,'TC-BR15h a mate is named only where the line plays it out ('+T.length+' sentences): the line is 2N-1 moves and its last position is checkmate',bad.slice(0,4));
      L.say(either>=3&&stored===either,'TC-BR15h "It is mate in N, taken or not" ('+either+' cards): the card\'s stored line is the mate the words claim (the reply, then N-1 moves, the last one mate), so the solved card plays it with no engine; a line one move short, or with a wrong move in it, is refused');}
    // i. the king, still ahead, the score
    {const K=P.filter(s=>s.p.k==='open'||s.p.open),badK=K.filter(s=>!(s.O.sh[s.R.stop+1]<=s.O.sh[0]-2)||(s.p.pawn&&!(s.O.mv[2].cap&&s.O.mv[2].cap.t==='p')));
      const A=P.filter(s=>s.p.k==='ahead'),badA=A.filter(s=>!(s.O.mat[s.R.stop+1]>=3&&s.O.sc>=300));
      const D=P.filter(s=>s.p.k==='stand'),badD=D.filter(s=>!STAND[s.p.stand](s.O.sc));
      const N=P.filter(s=>s.p.k==='nothing'),badN=N.filter(s=>{const c=s.O.count(s.R.stop);return c.W||c.L||s.O.taken||s.O.sc>=100;});
      L.say(K.length>=5&&badK.length===0,'TC-BR15i "king is left open" ('+K.length+' sentences): at least two of the pawns before that king are gone by where the line rests, counted on the gate\'s board; "takes another" and "takes a pawn too" is a pawn taken on the move named',badK.slice(0,3).map(s=>id(s.x)+' '+s.O.sh[0]+' to '+s.O.sh[s.R.stop+1]));
      L.say(A.length>=4&&badA.length===0,'TC-BR15i "you are still well ahead" ('+A.length+'): three points or more ahead in men where the line rests, and the review\'s score is +3 or more for him',badA.slice(0,3).map(s=>id(s.x)+' men '+s.O.mat[s.R.stop+1]+' score '+s.O.sc));
      L.say(D.length>=6&&badD.length===0&&N.length>=2&&badN.length===0,'TC-BR15i how he stands is said by the review\'s score for him ('+D.length+': 300 and more winning, 100 and more a clear edge, down to -30 hold, below stay in the game), and "nothing is lost" ('+N.length+') is no man won or lost, the piece never taken and no edge of a pawn',badD.concat(badN).slice(0,3).map(s=>id(s.x)+' '+s.O.sc+': '+s.why));}
    // j. the piece that takes a man itself
    {const s=S.find(q=>q.x.gid==='g4'&&q.x.san==='Nf5'),t=S.find(q=>q.x.gid==='g35'&&q.x.no===20);
      L.say(!!s&&s.O.on===4&&!s.O.taken&&s.R.on===4&&!s.R.taken&&!/comes back|the piece/.test(s.why)&&/White does best to leave it, and nothing is lost\.$/.test(s.why),
        'TC-BR15j 15...Nf5: the knight takes a pawn on h6 itself (move 4 of the line) and no man that later stands on f5 is taken for it; the draft said "The piece comes back: gxf5 takes a pawn" ("'+(s&&s.why)+'")');
      L.say(!!t&&t.O.on===2&&t.R.on===2&&!t.R.taken&&t.O.mv[15].cap&&t.O.mv[15].cap.at==='h4','TC-BR15j 20...Rxd1: the rook goes on taking (move 2), so its end on h4 at the line\'s last move is counted like any other man, not as the offer accepted');
      const pos=E.fromFEN('r3k2r/8/8/8/8/8/6b1/4K3 b kq - 0 1'),R=E.brilLineRead(pos,['g2f3','e1d2','e8g8','d2e3','f3d5'],'h8');
      L.say(R.sans.length===5&&!R.taken&&R.on==null,'TC-BR15j a rook left to be taken that castles is followed to its new square (the line is read to its end with the rook never taken: '+R.sans.join(' ')+')');}
    // k. no line; a fork only where the line shows nothing won
    {const g={gT:'n',gSq:'f3',capT:'p'};const w=(ev,mc,mo)=>E.brilCardWhy({gate:g,motifs:mo||[],forkT:['queen','rook'],evalAfter:ev},mc);
      const got=[w(3.1,'w'),w(-3.1,'b'),w(1.5,'w'),w(0.2,'w'),w(-0.3,'w'),w(-0.31,'w'),w(-3.1,'w'),w(99,'w'),w(null,'w'),w(1.5,'w',['fork']),w(1.5,'w',['discovered check']),w(1.5,'w',['promotion'])];
      const want=['You gave up the knight for a pawn, and you are winning.','You gave up the knight for a pawn, and you are winning.','You gave up the knight for a pawn, and you keep a clear edge.','You gave up the knight for a pawn, and you hold.','You gave up the knight for a pawn, and you hold.','You gave up the knight for a pawn, and you stay in the game.','You gave up the knight for a pawn, and you stay in the game.','You gave up the knight for a pawn, and you are winning.','You gave up the knight for a pawn.',
        'You gave up the knight for a pawn, and you keep a clear edge. It forks the queen and the rook.','You gave up the knight for a pawn, and you keep a clear edge. A discovered check, which is why it lands so hard.','You gave up the knight for a pawn, and you keep a clear edge. The pawn promotes.'];
      const bad=got.map((x,i)=>x===want[i]?null:i+': "'+x+'"').filter(Boolean);
      L.say(bad.length===0,'TC-BR15k with no line the card says how the mover stands by the review\'s score, in words, from his own side (a Black player at -3.1 is winning), a mating score too, and names a fork, a discovered check or a promotion after it',bad);
      const f=S.find(q=>(q.x.motifs||[]).indexOf('fork')>=0&&q.p&&q.p.k==='men');
      const cut=f?rowOf(f.x,f.x.line.slice(0,1)).why:'',full=f?f.why:'';
      L.say(!!f&&(f.x.motifs||[]).indexOf('fork')>=0&&!/forks/.test(full)&&/you win/.test(full)&&/ It forks /.test(cut),'TC-BR15k a fork is named only when the line shows nothing won: '+(f&&id(f.x))+' with its line says "'+full+'", and with no line "'+cut+'"');}
    // l. the give claim the board refuses
    {const s=S.find(q=>q.plain);const ck=s?E.brilClaimCheck(s.pos,s.mv,s.x.gate,null):null;const none=s?rowOf(s.x,null).why:'';
      const lv=S.find(q=>q.p&&q.p.lead==='leave'&&q.p.k==='men');const forced=lv?E.brilCardWhy({gate:{gT:'q',gSq:'a1'},motifs:[],evalAfter:lv.o.evalAfter},lv.x.side,lv.x.line,{pos:lv.pos,move:lv.mv}):'';
      L.say(!!s&&ck&&ck.give===false&&/^You took the pawn on f2\. If Kxf2, Qxd1, and you win the queen and four pawns for a bishop\.$/.test(s.why)&&none==='You took the pawn on f2, and you are winning.',
        'TC-BR15l where the board refuses "gave up" (6...Bxf2+: '+(ck&&ck.why&&ck.why[0])+') the plain opener stands and the line\'s words follow it, because the line itself takes the piece at once ("'+(s&&s.why)+'"); with no line: "'+none+'"');
      L.say(!!lv&&/^You (took|played) /.test(forced)&&!/leave it|comes back|taken/.test(forced)&&/, and you (are winning|keep a clear edge|hold|stay in the game)\.$/.test(forced),'TC-BR15l and where the claim fails and the line does not take the piece at once, nothing is said of leaving or taking it: "'+forced+'"');}
    // m. a followed player's copy
    {const all=S.map(s=>s.why);const g2=[{gT:'b',gSq:'h7',capT:'p'},{gT:'n',gSq:'f5',arm:'hang'},{gT:'q',gSq:'b8'},{sac:9},{sac:3},{sac:0}];
      for(const g of g2)for(const mo of [[],['mate'],['fork'],['discovered check'],['promotion']])for(const ev of [4,1.5,0.2,-2.4,99,-99,null])for(const mc of ['w','b'])all.push(E.brilCardWhy({gate:g,motifs:mo,evalAfter:ev,forkT:[]},mc));
      const bad=all.map(w=>E.brilWhyOf(w,'peterpatzer')).filter(w=>/\byou\b/i.test(w)||!/^peterpatzer /.test(w));
      const one=E.brilWhyOf(LIST[4][1],'peterpatzer'),two=E.brilWhyOf(apos(LIST[16][1]),'peterpatzer');
      L.say(all.length>=490&&bad.length===0&&one==='peterpatzer gave up the bishop for a pawn. peterpatzer wins the queen and a pawn for a rook and a knight.'&&/and peterpatzer gets three pawns for the knight; /.test(two),
        'TC-BR15m a followed player\'s copy of every sentence ('+all.length+': the 78 and every shape with no line) names him first and says "you" nowhere ("'+one+'")',bad.slice(0,3));}
    // n. cards kept before this build
    {const T=[['You gave up the bishop for a pawn and the position still read +1.2 for you. Hard to see, and it holds.','You gave up the bishop for a pawn.'],
        ['You gave up the knight on f5 and the position still read -3.1. Hard to see, and it holds.','You gave up the knight on f5.'],
        ['peterpatzer gave up the knight on f5 and the position still read +3.1 for peterpatzer. It forks the queen and the rook.','peterpatzer gave up the knight on f5. It forks the queen and the rook.'],
        ['You gave up the queen on b8, and it leads to mate. Hard to see, and it holds.','You gave up the queen on b8, and it leads to mate.'],
        ['You left the queen on c2 to be taken. If Rxc2+, Bxc2 Rxc2+ Kxc2 and you are winning.','You left the queen on c2 to be taken. If Rxc2+, Bxc2 Rxc2+ Kxc2 and you are winning.'],
        [LIST[0][1],LIST[0][1]],['','']];
      const bad=T.filter(([a,b])=>E.brilWhyTidy(a)!==b).map(([a])=>a+' -> '+E.brilWhyTidy(a));
      const c1={fen:X_OLD.fen,uci:X_OLD.uci,label:'Brilliant',why:OLD_WHY,ts:5,no:34,played:'x'},c2={fen:X_LONG.fen,uci:X_LONG.uci,label:'Brilliant',why:LIST[0][1],missed:true,ts:6},c3={fen:'8/8/8/8/8/8/8/K6k w - - 0 1',uci:'a1a2',label:'Brilliant',ts:7};
      const l0=[c1,c2,c3],l1=E.brilCardsTidy(l0),l2=E.brilCardsTidy(l1),f1=E.followBrilTidy([c1,c2]);
      L.say(bad.length===0,'TC-BR15n a card kept before this build loses the engine\'s number and "Hard to see, and it holds." as its list is read: what was given stays, a line the old search wrote stays, a named fork stays, the new words are left alone',bad);
      L.say(l1!==l0&&l1.length===3&&l1[0].why==='You gave up the rook for a knight.'&&l1[0].ts===5&&l1[0].played==='x'&&l1[1]===c2&&l1[2]===c3&&l2===l1&&f1[0].why==='You gave up the rook for a knight.'&&f1[1]===c2,
        'TC-BR15n the list changes only the card that carries the old words, keeps everything else of it, and a list with nothing to tidy is handed back as it is (the followed players\' store the same)');}
    // o. the card keeps its line
    {const F={best:{line:{ucis:['e2e4','e7e5','g1f3']}},after:{line:{ucis:Array.from({length:16},(x,i)=>'m'+i)}}};
      const a=E.brilLineOf(F,'e2e4',true),b=E.brilLineOf(F,'d2d4',true),c=E.brilLineOf(F,'G7G8Q',false),d=E.brilLineOf({best:{line:{ucis:[]}},after:{line:{ucis:[]}}},'e2e4',false),e=E.brilLineOf(null,'e2e4',true);
      const k=E.brilKeep(c),k0=E.brilKeep(['e2e4']),k1=E.brilKeep(null);
      L.say(a&&a.join()==='e2e4,e7e5,g1f3'&&b===null&&c&&c.length===16&&c[0]==='g7g8q'&&c[1]==='m0'&&d===null&&e===null&&k.bl&&k.bl.length===15&&k.bl[0]==='m0'&&!('bl' in k0)&&!('bl' in k1),
        'TC-BR15o the line a card is read from: a missed chance takes the review\'s line for the position only when it starts with that move; a move he played is his move and then the line after it, 16 moves at the most; the card keeps the moves after the Brilliant (bl), and nothing when there are none');
      const R0=require('../drive/review');let fc=[],err='';
      try{const pgn=R0.PGN_OPERA||'';const sans=E.parsePGN(pgn),res=E.loadSANs(sans);const out=res.plies.map((p,i)=>{const pos=res.positions[i];const isB=(i===18||i===30);const u=E.rc2sq(p.move.fr,p.move.fc)+E.rc2sq(p.move.tr,p.move.tc);
          return {cls:{label:isB?'Brilliant':'Best'},gate:isB?E.brilliantGate(pos,p.move,0,3,3,null):null,motifs:E.moveMotifs(pos,p.move),evalAfter:3,forkT:[],fx:{best:{line:{ucis:[u]}},after:{line:{ucis:res.plies.slice(i+1,i+16).map(q=>E.rc2sq(q.move.fr,q.move.fc)+E.rc2sq(q.move.tr,q.move.tc))}}}};});
        fc=E.followBrilCards(out,res.positions,res.plies,'w','cc:jfiddler1112',0);}catch(e){err=String(e&&e.message||e);}
      L.say(fc.length===2&&fc[1].uci==='b3b8'&&fc[1].why==='jfiddler1112 gave up the queen on b8. If Nxb8, Rd8 is mate.'&&Array.isArray(fc[1].bl)&&fc[1].bl.join()==='d7b8,d1d8'&&Array.isArray(fc[0].bl)&&fc[0].bl.length===14&&fc.every(c=>!('_i' in c)&&!('_o' in c)),
        'TC-BR15o a followed player\'s cards are written from the review\'s line and keep it: the Opera game\'s 16.Qb8+ reads "'+(fc[1]&&fc[1].why)+'" with its two moves, 10.Nxb5 keeps '+(fc[0]&&fc[0].bl&&fc[0].bl.length)+', and no working field is left on a card'+(err?' ['+err+']':''),fc.map(c=>c.why));}
    // p. a review opened again
    {const old={fen:'f1',uci:'a1a2',why:'You gave up the rook for a knight.',who:'pp',acct:'cc:pp',ts:1,no:9},other={fen:'f2',uci:'a1a2',why:'x',ts:2};
      const fresh={fen:'f1',uci:'a1a2',why:'pp gave up the rook for a knight. If Qxe5, Bd6, and pp is still well ahead.',bl:['d6e5','c5d6'],who:'pp',acct:'cc:pp',ts:99,no:9},bareF={fen:'f1',uci:'a1a2',why:'pp gave up the rook for a knight, and pp holds.',ts:98};
      const m1=E.followBrilMerge([old,other],[fresh]),m2=E.followBrilMerge(m1,[fresh]),m3=E.followBrilMerge([old,other],[bareF]),m4=E.followBrilMerge([old],[{fen:'f9',uci:'a1a2',why:'n',ts:3}]);
      L.say(m1.length===2&&m1[0].why===fresh.why&&m1[0].bl.join()==='d6e5,c5d6'&&m1[0].ts===1&&m1[1]===other&&m2.length===2&&m2[0]===m1[0]&&m3.length===2&&m3[0].why===old.why&&!m3[0].bl&&m4.length===2&&m4[0].fen==='f9',
        'TC-BR15p a review opened again: the card already kept takes the fresh words and the line and keeps its place and its date; a second look with the same line changes nothing; a fresh card with no line leaves the kept words alone; a new position is a new card');}
    // v. a stored review gives the cards kept from it their words and their line
    {const R0=require('../drive/review'),oc=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','opera-review-cache.json'),'utf8')).ct_evalcache,oe=oc[Object.keys(oc)[0]];
      const res=E.loadSANs(E.parsePGN(R0.PGN_OPERA)),fen=(i)=>E.toFEN(res.positions[i]);
      const c1={fen:fen(30),uci:'b3b8',label:'Brilliant',why:'You gave up the queen on b8, and it leads to mate.',ts:5,no:16,practisedAt:7},c2={fen:fen(18),uci:'c3b5',label:'Brilliant',who:'peterpatzer',acct:'cc:peterpatzer',why:'peterpatzer gave up the knight for a pawn.',ts:6,no:10},
        c3={fen:fen(20),uci:E._moveU(res.plies[20].move),label:'Brilliant',why:'You gave up the bishop for a pawn.',ts:7},c4={fen:fen(30),uci:'b3b8',label:'Brilliant',why:'kept',bl:['d7b8'],ts:8},c5={fen:fen(30),uci:'b3b7',label:'Brilliant',missed:true,why:'You left the queen.',ts:9};
      const want=E.brilWant([c1,c3,c4,c5,{fen:'x'},null],[c2]),rg=E.regradeGame(res,oe,'w',undefined,17,null,want),W=(rg&&rg.words)||[],mine=E.brilWordsTake([c1,c3,c4,c5],W),theirs=E.brilWordsTake([c2],W);
      const nw=E.regradeGame(res,oe,'w',undefined,17);
      L.say(!!want&&want.size===3&&W.length===2&&mine[0].why==='You gave up the queen on b8. If Nxb8, Rd8 is mate.'&&(mine[0].bl||[]).join()==='d7b8,d1d8'&&mine[0].ts===5&&mine[0].no===16&&mine[0].practisedAt===7&&/^peterpatzer gave up the knight for a pawn\. \S/.test(theirs[0].why)&&!/\byou\b/i.test(theirs[0].why)&&(theirs[0].bl||[]).length===15&&theirs[0].ts===6,
        'TC-BR15v a stored review gives the cards kept from it before their words and their line, nothing else of a card changed: 16.Qb8+ of the Opera game "'+(mine[0]&&mine[0].why)+'", a followed player\'s 10.Nxb5 "'+(theirs[0]&&theirs[0].why)+'"',W.map(w=>w.uci+': '+w.why));
      L.say(mine[1]===c3&&mine[2]===c4&&mine[3]===c5&&!!nw&&!('words' in nw)&&JSON.stringify(nw.changes)===JSON.stringify(rg.changes)&&E.brilWant([c4])===null&&E.brilWordsTake([c1],[])[0]===c1,
        'TC-BR15v a move the review does not call Brilliant, a card of a move that was not the one there, and a card that has its line already are left as they are, and the grades that change are the same with and without the cards');
      const K=Object.values(require('../fixtures/kunal/kunal-40-evals.json').games).find(g=>g.gi===MISSED.gi),FQ=require('../fixtures/kunal/kunal-40-facts.json').facts,pg=fs.readFileSync(path.join(__dirname,'..','fixtures','kunal','kunal-40.pgn'),'utf8').split(/\n(?=\[Event )/).filter(x=>/\d\. ?\S/.test(x))[MISSED.gi];
      const r2=E.loadSANs(E.parsePGN(pg)),line=(q)=>{const f=FQ[E.toFEN(q).split(' ').slice(0,4).join(' ')];return f&&Array.isArray(f.pv)?f.pv:null;},e2={...K.entry,pvU:r2.positions.map(line)},m0={fen:E.toFEN(r2.positions[MISSED.i]),uci:MISSED.uci,label:'Brilliant',missed:true,played:r2.plies[MISSED.i].san,why:MISSED.old,ts:3};
      const rg2=E.regradeGame(r2,e2,null,undefined,17,null,E.brilWant([m0],null)),w2=E.brilWordsTake([m0],(rg2&&rg2.words)||[])[0];
      L.say(E._moveU(r2.plies[MISSED.i].move)!==MISSED.uci&&w2.why===MISSED.why&&w2.missed===true&&w2.played===m0.played&&(w2.bl||[]).join().indexOf(MISSED.bl)===0,'TC-BR15v and one he missed: his game '+(MISSED.gi+1)+' at '+MISSED.no+', where he played '+m0.played+', "'+w2.why+'"',{why:w2.why,bl:w2.bl,words:(rg2&&rg2.words||[]).length});}
    // x. one card on two phones: the copy with the line keeps its words
    {const K='ct_mybrilliancies',A=[{fen:X_OLD.fen,uci:X_OLD.uci,label:'Brilliant',why:LIST[5][1],bl:X_OLD.line.slice(1),ts:1}],B=[{fen:X_OLD.fen,uci:X_OLD.uci,label:'Brilliant',why:'You gave up the rook for a knight.',ts:1,practisedAt:9}],J1=JSON.stringify,got=[];
      for(const key of [K,'ct_followbril'])for(const [lt,ct] of [[5,9],[9,5]])for(const [l,c] of [[A,B],[B,A]]){const v=E.syncMerge(key,J1(l),J1(c),{t:{[key]:lt},s:{}},{t:{[key]:ct},s:{}},{t:{},s:{}});got.push((v==null?l:JSON.parse(v))[0]);}
      L.say(got.length===8&&got.every(c=>c.why===LIST[5][1]&&(c.bl||[]).length===X_OLD.line.length-1&&c.practisedAt===9),'TC-BR15x one card on two phones, one of them with the words and the line, the other tidied and practised: put together either way round, whichever list is the newer one, it has the words, the line and the practice ('+got.length+' ways)',got.map(c=>c.why));}
    // q. the two searches' builders are gone
    L.say(typeof E.brilTaker==='undefined'&&typeof E.brilRefuteTxt==='undefined'&&typeof E.brilWinTxt==='function','TC-BR15q the builders of the search each card got after a review (brilTaker, brilRefuteTxt) are not in the app any more: the words come from the review\'s own line');
  }

  // ── on the bundle: three kept cards, each opened in the drill and solved ───────────────────────────────────────────────────────────────────────
  const Z=require('../drive/puzzles');
  const story=async(geo,tag)=>{const T=tag+': ';
    const CARDS=[['long',cardOf(X_LONG),X_LONG],['mate',cardOf(X_MATE),X_MATE],['old',{fen:X_OLD.fen,uci:X_OLD.uci,label:'Brilliant',ts:1791000000000,last:null,no:X_OLD.no,missed:true,played:X_OLD.played||'',why:OLD_WHY},X_OLD]];
    const seen={};
    for(const [name,card,x] of CARDS){
      const b=await L.launch(L.geoOpts({geo,name:'g541-'+name+'-'+geo,store:{ct_mybrilliancies:[card],ct_bril_reset_v1:'1',ct_pool:'3'}}));await b.page.addInitScript(recordGo);let ok=true;
      try{await b.open();await b.tile('Review');await b.settle(900);await b.page.locator('[data-ct="bril-tile"]').click({timeout:4000});await b.settle(700);
        const go=b.page.locator('[data-ct="bril-lib-go"]');if(await go.count())await go.first().click({timeout:3000});
        await b.page.locator('[data-ct="pz-top"]').waitFor({state:'visible',timeout:15000});await b.settle(1200);}catch(e){ok=false;L.note(T+name+' open: '+String(e).slice(0,160));}
      const bd0=ok?await b.board():null;const kept0=await b.page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ct_mybrilliancies')||'[]');}catch(e){return [];}});
      const t0=await b.page.evaluate(()=>Date.now());let solved=ok;
      if(ok){try{await b.move(x.uci.slice(0,2),x.uci.slice(2,4),0);}catch(e){solved=false;L.note(T+name+' move: '+String(e).slice(0,120));}}
      if(name==='old')await b.page.waitForFunction((t)=>(window.__g541||[]).some(g=>g.t>=t),t0,{timeout:20000}).catch(()=>{});
      await b.settle(name==='old'?3500:2500);
      const readBox=()=>b.page.evaluate(()=>{const g=(s)=>{const e=document.querySelector(s);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;};const mv=[...document.querySelectorAll('[data-ct="pz-line-move"]')];
        const r=document.querySelector('[data-ct="drill-row"]');const play=document.querySelector('[data-ct="pz-line-play"]');const pq=play?play.getBoundingClientRect():null;
        return {say:g('[data-ct="pz-line-say"]'),moves:mv.map(e=>(e.innerText||'').trim()),head:g('[data-ct="pz-line-moves"]'),why:g('[data-ct="pz-line-why"]'),line:r?r.getAttribute('data-line'):null,play:pq?{w:pq.width,h:pq.height,x:pq.left,r:pq.right,vw:innerWidth,label:play.getAttribute('aria-label')}:null,page:(document.body.innerText||'').replace(/\s+/g,' ')};});const box=await readBox();
      const said=await Z.said(b).catch(()=>null);const bd1=await b.board();const gos=await b.page.evaluate((t)=>(window.__g541||[]).filter(g=>g.t>=t).map(g=>g.go),t0);
      seen[name]={box,said,bd0,bd1,gos,solved,kept0,errs:b.errs.slice()};
      if(name==='long'){try{await b.page.locator('[data-ct="pz-line-fwd"]').first().click({timeout:3000});await b.settle(500);}catch(e){}seen.long.step=await b.text('[data-ct="pz-line-say"]');seen.long.box2=await readBox();seen.long.gos2=await b.page.evaluate((t)=>(window.__g541||[]).filter(g=>g.t>=t).map(g=>g.go),t0);}
      if(name==='mate'){try{await b.page.locator('[data-ct="pz-line-play"]').first().click({timeout:3000});await b.settle(600);}catch(e){}seen.mate.box2=await readBox();seen.mate.gos2=await b.page.evaluate((t)=>(window.__g541||[]).filter(g=>g.t>=t).map(g=>g.go),t0);}
      if(process.env.CT_SHOTS)await b.shot('541-'+name+'-'+geo).catch(()=>{});
      for(const e of b.errs)errs.push(geo+' '+name+': '+e);await b.close();}
    /* RE-KEYED batch 18 (DR8 and the drill's evaluation bar): the solved card keeps its words in the bubble and offers its line - Play for one of a review, Show the mate for one that ends in mate - and the line's
       box comes with the first tap. The bar asks the engine for its number on every card (go depth 12), so a search for a line is one that asks for something else. */
    const asks=(g)=>(g||[]).filter(x=>!/^go depth 12$/.test(x));
    const A=seen.long,M=seen.mate,O=seen.old;const whyL=apos(LIST[0][1]),lineL=E.brilLineCheck(E.makeMove(E.fromFEN(X_LONG.fen),E.uciToMove(E.fromFEN(X_LONG.fen),X_LONG.uci)),X_LONG.line.slice(1),16);
    L.say(A.solved&&M.solved&&O.solved&&!!A.bd0&&!!M.bd0&&!!O.bd0,'TC-BR15r '+T+'PRECONDITION each of the three kept cards opened in the drill and its Brilliant was played ('+[A,M,O].map(s=>s.solved).join(', ')+')');
    L.say(!!A.said&&apos(A.said.t||'').indexOf(whyL)>=0&&A.said.chars>0&&A.said.reach===A.said.chars&&A.said.top>=0&&A.said.bot<=A.said.vh+0.5&&!A.said.over,
      'TC-BR15r '+T+'the solved card says what the sacrifice wins, every word of it readable in the bubble on the screen: "'+(A.said&&A.said.t)+'" ('+(A.said&&A.said.reach)+' of '+(A.said&&A.said.chars)+' characters, '+(A.said&&Math.round(A.said.top))+' to '+(A.said&&Math.round(A.said.bot))+' of '+(A.said&&A.said.vh)+(A.said&&A.said.over?', OVER THE BOARD':'')+')',A.said);
    L.say([A,M,O].every(s=>s.bd0&&s.bd1&&Math.abs(s.bd1.y-s.bd0.y)<0.5&&Math.abs(s.bd1.w-s.bd0.w)<0.5),'TC-BR15r '+T+'the board did not move when a card was solved ('+[A,M,O].map(s=>s.bd0&&s.bd1?Math.round(s.bd0.y)+','+Math.round(s.bd0.w)+' to '+Math.round(s.bd1.y)+','+Math.round(s.bd1.w):'?').join('; ')+')');
    L.say(asks(O.gos).length>=1,'TC-BR15s '+T+'PRECONDITION the gate sees a search when one is asked: the card kept before this build has no line, and solving it asks the engine ('+O.gos.length+': '+O.gos.slice(0,2).join(' | ')+')');
    L.say(!!A.box&&A.box.line==='1'&&lineL.ok&&!!A.box2&&A.box2.moves.length===lineL.plies.length&&A.box2.moves.length===Math.min(15,X_LONG.line.length-1)&&asks(A.gos).length===0&&/^Play the line$/.test(A.box.play&&A.box.play.label||'')&&!!A.box.play&&A.box.play.h>=43.5&&A.box.play.x>=0&&A.box.play.r<=A.box.play.vw+0.5,
      'TC-BR15s '+T+'his own solved card has the line it kept, at once and with no engine asked for it: the round Play button is there, 44 tall, no search for a line was started ('+asks(A.gos).length+'), and with the first tap the '+(A.box2&&A.box2.moves.length)+' moves of the review\'s line are in the box ('+(A.box2&&A.box2.moves.slice(0,3).join(' '))+' ...)',{gos:A.gos,play:A.box&&A.box.play});
    L.say(!!A.step&&new RegExp('^1 of '+lineL.plies.length+': ').test(A.step)&&A.step.indexOf(bare(lineL.plies[0].san))>=0&&asks(A.gos2).length===0,'TC-BR15s '+T+'a tap on move forward plays the line\'s first move on the board and says so ("'+A.step+'"), still with no search');
    L.say(!!M.box&&!!M.box.play&&/^Show the mate in 6$/.test(M.box.play.label||'')&&!!M.box2&&M.box2.moves.length===12&&/^Mate in 6:/.test(M.box2.head||'')&&/#$/.test(M.box2.moves[11]||'')&&asks(M.gos2).length===0,
      'TC-BR15t '+T+'a card whose words say "mate in seven, taken or not" plays its stored line as that mate when he taps Show the mate, with no engine asked for it: the reply and six moves to mate, '+(M.box2&&M.box2.moves.length)+' in the box, the last one mate ("'+(M.box2&&M.box2.head||'').slice(0,60)+'", '+asks(M.gos2).length+' searches)',{gos:M.gos2,moves:M.box2&&M.box2.moves,play:M.box&&M.box.play});
    const keptO=O.kept0&&O.kept0[0];
    L.say(!!keptO&&keptO.why==='You gave up the rook for a knight.'&&!!O.box&&/You gave up the rook for a knight\./.test(O.box.page)&&!/Hard to see|still read|\+5\.1/.test(O.box.page),
      'TC-BR15u '+T+'the card kept before this build has lost the engine\'s number and "Hard to see, and it holds.": the list on the phone reads "'+(keptO&&keptO.why)+'" and the solved card shows no number');
    L.say([A,M,O].every(s=>s.errs.length===0),'TC-BR15w '+T+'zero app errors on the three cards',[A,M,O].map(s=>s.errs.slice(0,2)));
  };
  // ── on the bundle: a review stored by an older build and the cards kept from it; Review's list opens and no game is opened ─────────────────────
  const pass=async(geo,tag)=>{const T=tag+': ',R0=require('../drive/review'),oc=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','opera-review-cache.json'),'utf8')).ct_evalcache,key=Object.keys(oc)[0];
    const res=E.loadSANs(E.parsePGN(R0.PGN_OPERA)),date=1789754176000,row={src:'cc',acct:'jfiddler1112',pgn:R0.PGN_OPERA,white:'Jfiddler1112',black:'DukeKarlCountIsouard99',wr:'win',tc:'blitz',date},gk='cc:'+date+':'+row.white+':'+row.black;
    const mine={fen:E.toFEN(res.positions[30]),uci:'b3b8',label:'Brilliant',why:'You gave up the queen on b8, and it leads to mate. Hard to see, and it holds.',ts:1791000000000,no:16},his={fen:E.toFEN(res.positions[18]),uci:'c3b5',label:'Brilliant',who:'peterpatzer',acct:'cc:peterpatzer',why:'peterpatzer gave up the knight for a pawn and the position still read +2.1 for peterpatzer. Hard to see, and it holds.',ts:1791000000000,no:10};
    const b=await L.launch(L.geoOpts({geo,name:'g541-pass-'+geo,store:{ct_ccuser:'jfiddler1112',ct_acctask_swept:'1',ct_accts:['cc:jfiddler1112'],ct_acctgames:{'cc:jfiddler1112':[row]},ct_pool:'3',ct_bril_reset_v1:'1',ct_gamestats:{[gk]:{bril:2,great:1,inacc:0,mist:0,blun:0,obril:0,src:'review',engine:'sf',gv:17}},ct_evalcache:{[key]:{...oc[key],at:1766400000000}},ct_mybrilliancies:[mine],ct_followbril:[his]}}));
    const read=()=>b.page.evaluate(()=>{const J=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'[]');}catch(e){return [];}};return {m:J('ct_mybrilliancies'),f:J('ct_followbril'),rev:!!document.querySelector('[data-ct="rev-summary-top"]')};});
    let q0=null,q1=null;try{await b.open();await b.settle(400);q0=await read();await b.tile('Review');
      await b.page.waitForFunction(()=>{try{return !!(JSON.parse(localStorage.getItem('ct_mybrilliancies')||'[]')[0]||{}).bl;}catch(e){return false;}},null,{timeout:15000}).catch(()=>{});await b.settle(400);q1=await read();}catch(e){L.note(T+'the list of games: '+String(e).slice(0,160));}
    L.say(!!q0&&q0.m.length===1&&q0.m[0].why==='You gave up the queen on b8, and it leads to mate.'&&!q0.m[0].bl&&q0.f.length===1&&!q0.f[0].bl,'TC-BR15y '+T+'PRECONDITION at the start the kept card says only what was given ("'+(q0&&q0.m[0]&&q0.m[0].why)+'"), with no line');
    L.say(!!q1&&!q1.rev&&q1.m.length===1&&q1.m[0].why==='You gave up the queen on b8. If Nxb8, Rd8 is mate.'&&(q1.m[0].bl||[]).join()==='d7b8,d1d8'&&q1.f.length===1&&/^peterpatzer gave up the knight for a pawn\. \S/.test(q1.f[0].why)&&!/\byou\b|still read|Hard to see/i.test(q1.f[0].why)&&(q1.f[0].bl||[]).length===15,
      'TC-BR15y '+T+'Review\'s list opened, no game opened: the review stored by an older build has given the card its words and its line ("'+(q1&&q1.m[0]&&q1.m[0].why)+'"), and the followed player\'s card his ("'+(q1&&q1.f[0]&&q1.f[0].why)+'")',q1&&{m:q1.m,f:q1.f});
    L.say(b.errs.length===0,'TC-BR15y '+T+'zero app errors',b.errs.slice(0,2));await b.close();};
  if(GEOS.includes('kunal761')){await story('kunal761','his phone');await pass('kunal761','his phone');}
  if(GEOS.includes('se'))await story('se','320x568');
},'541-a-brilliant-card-says-what-the-sacrifice-wins');
