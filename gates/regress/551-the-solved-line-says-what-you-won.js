'use strict';
// gates/regress/551-the-solved-line-says-what-you-won.js - THE SOLVED LINE SAYS WHAT HE WON, AND A LABEL SAYS WHAT IT MEANS: the sentence after a solve, for all 876 generated puzzles and the 20
// positions of the practice sets, against the board; every label of the pack, the sets and the online puzzles; the label's tap, its way to Tactics and back. TC-PZ23a..z, US-R366.
//
// WHY [#557 PZ23, batch 18 B1; jobs/the-solved-line-says-what-you-won-and-labels-explain-themselves-2026-12-23, P2; the second app audit of 23 Dec 2026, B3-05 and B3-15, each repeated by a second
// reader]: "Puzzle 99: a5 first, Kf4 is the reply, and a4 follows." 166 of the 876 sentences ended so, 17 of them on a move that makes a queen; others named a bishop where the queen had been won.
// 41 labels stood over the puzzles ("Zugzwang"), a tap on one did nothing and no line said what it means; 123 puzzles were called "Winning tactic". Its close: "(1) No solved line ends in follows; on
// the auditor's 60 lines a second reader agrees with the gain named; (2) every label in the data has its line, checked by a gate; (3) the bubble never covers the board; (4) his look in the gallery."
// WHAT IT READS. Block 'words' (node, no browser): the shipped functions out of chess.jsx by their names (gates/engine-extract.js; the md5 is printed). EACH SENTENCE IS HELD TO THIS GATE'S OWN COUNT
// OF THE BOARD: the men of the first position against the men of the last, less what can be taken back on the last square, by a few lines here and in gates/tactic-rules.js - never by the function that wrote it.
//  TC-PZ23a DENOMINATOR: 876 and 20 lines, each replayed to its end; every sentence is one of the seven forms this gate knows.
//  TC-PZ23b no solved line ends in "follows" (166 did), and none is the old template.
//  TC-PZ23c the gain named is the gain on the board, to the pawn: "wins the rook", "for the knight", "That wins a queen and a pawn for a bishop." (Read on the last square alone, so n is beside it.)
//  TC-PZ23n and where ANOTHER piece of his hangs on that board, not the one that moved last, the sum counts it: held to the engine's line for the board (the fixture's `next`), and to the gate's own
//           captures there: between the two, to a pawn; a last board with such a piece and no reading is red. [the second reader, 24 Dec 2026: 29 lines said more than was won, 'wins the rook' where his knight is taken next]
//           And where a move of theirs that takes nothing wins something back (the final read: 'That wins a rook' over #225, where Kf2 hits that rook and a knight his queen), the line says that.
//  TC-PZ23d where the last move makes a queen the line says "the pawn becomes a queen", and nowhere else.
//  TC-PZ23e a line whose end is written by hand (PZ_END) leaves no gain out: by this gate's count no more than a pawn is won there, or the words name the piece.
//  TC-PZ23f its first half is true: what the first move takes, that it checks, what it forks, what it gives up, the reply, and "is forced" where there is one legal move.
//  TC-PZ23g THE HAND WRITTEN ENDS, each by its kind: "no way to stop the pawn" - the pawn becomes a queen against every answer, searched here; a fork by the squares; "traps" - every move of the piece
//           loses it; a mate by the engine's mate; and every piece named on a square stands there.
//  TC-PZ23h and the engine agrees: each of those last boards is won for him by gates/fixtures/551-ends-of-solved-lines.json, a reading of that very board (a changed puzzle makes the reading stale: red).
//  TC-PZ23i the audit's own examples, with the words they have now.
//  TC-PZ23j EVERY LABEL HAS ITS LINE: of the 890 puzzles, the 13 tactics and the 20 Lichess themes the app names; with its name no longer than two lines of the bubble (96 letters), but for the lines he
//           approved and the names of the opening traps; no square and no move in it.
//  TC-PZ23k the lines he approved in the Brilliant library are those lines, word for word.
//  TC-PZ23l the way to Tactics: a label has it exactly where one of the 13 cards teaches the idea, and it leads to that card; in a practice set it has none.
//  TC-PZ23m "WINNING TACTIC" GETS A TRUER LABEL: 74 of the 123, each shown on the board by this gate's rule for it; 49 are left.
//  Block 'screen' (the bundle under test, CT_APP), at his phone, 320x568 and sideways:
//  TC-PZ23o a tap on the label opens its line in the white bubble, over no square of the board, which keeps its place; the label's tap area is 44; the close puts it away.
//  TC-PZ23p after the solve the line stands under the solved line, in the same bubble, and all of it can be read. (Under the 14 explanations written by hand it does not: they say what the idea is.)
//  TC-PZ23q the button "Learn about forks", and after the solve the underlined name, open Tactics at that card; its arrow, and the browser's Back, lead to the puzzle as he left it: the same board, the same words.
//  TC-PZ23r at 320x568, where the card has no labels, the line under the solved line is there.
//  Block 'daily': TC-PZ23s the Daily puzzle: its label has the tap, its solved line says what was won and keeps the Lichess rating.   TC-PZ23z zero app errors.
// KNOW ITS LIMIT: the 60 lines a second reader checks are read by a person (CT_G551_LIST=60 prints them), not here. A Lichess puzzle whose gain comes after its last move keeps "Solved!" alone: nothing is claimed.
// CT_G551_BLOCKS=words,screen,daily; CT_G551_GEOS=kunal761,se,side. FOR A SECOND READER: CT_G551_LIST=60 prints sixty lines spread over the pack, each with its first board, its moves, its last board
// and its sentence, and runs nothing else; CT_G551_LIST=g97,g150 prints those.
// CONTROLS: gates/pairs/jobs/the-solved-line-says-what-you-won-and-labels-explain-themselves-2026-12-23.json (the words) and ...--the-screens.json (the screens: none of its three breaks has run).
// CONTROL-RECORD: 7ef9d48a 2026-12-24 total=13 red=6 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G551_BLOCKS=words how=#557 PZ23 (batch 18, B1): breaks/551-the-line-ends-in-follows.diff - red: TC-PZ23b (147 lines end in "follows" again), e, f, g, h (no end written by hand is left to hold), i; the real code 13 of 13
// CONTROL-RECORD: 7ef9d48a 2026-12-24 total=13 red=2 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G551_BLOCKS=words how=#557 PZ23 (batch 18, B1): breaks/551-the-last-capture-is-called-the-gain.diff - red: TC-PZ23c (26 lines name the wrong gain), i; the real code 13 of 13
// CONTROL-RECORD: 8f19232b 2026-12-24 total=15 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G551_BLOCKS=words how=#557 PZ23 (batch 18, B8): breaks/551-a-piece-left-hanging-is-not-counted.diff - red: TC-PZ23n (17 of the 34 boards say more than the captures and the engine's line leave); the real code 15 of 15
// CONTROL-RECORD: 37e565f8 2026-12-25 total=16 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G551_BLOCKS=words how=#557 the final read (batch 18, B45): breaks/551-a-rook-that-falls-next-is-called-won.diff - red: TC-PZ23n (225 "That wins a rook." and 609 "That wins a queen for a bishop."); the real code 16 of 16
// CONTROL-RECORD: 7ef9d48a 2026-12-24 total=13 red=1 scope=env:CT_SRC=chess.jsx-with-the-break,CT_G551_BLOCKS=words how=#557 PZ23 (batch 18, B1): breaks/551-a-label-has-no-line.diff - red: TC-PZ23j (Zugzwang); the real code 13 of 13
const fs=require('fs'),path=require('path');const L=require('../lib');const E=require('../engine-extract');const T=require('../tactic-rules');
const BLOCKS=(process.env.CT_G551_BLOCKS||'words,screen,daily').split(',');const few=(l)=>l.length?': '+l.slice(0,3).join('; '):'';
const src=fs.readFileSync(E.SRC_PATH,'utf8'),lines=src.split('\n');
const grab=(n)=>{const k='\nconst '+n+'=',i=src.indexOf(k);if(i<0)return null;const j=src.indexOf(';\n',i);try{return Function('return '+src.slice(i+k.length,j))();}catch(e){return null;}};
const PACK=(()=>{try{const i=lines.findIndex(l=>l.startsWith('const PUZZLES=[')),j=lines.findIndex(l=>l.startsWith('const PZ=PZ_CUR.concat('));return Function(lines.slice(i,j+1).join('\n')+';return PZ;')();}catch(e){return [];}})();
const CARDS=(()=>{try{const i=lines.findIndex(l=>l.startsWith('const TACTICS=[')),j=lines.findIndex((l,k)=>k>i&&l==='];');return Function(lines.slice(i,j+1).join('\n')+';return TACTICS;')();}catch(e){return [];}})();
const OWN=(grab('TAC_OWN')||[]).map((o,i)=>({id:'t'+i,fen:o.f,sol:o.s,reply:o.y||[],goal:o.n?'mate in '+o.n:'find the best move',hint:'',explain:''}));
const NM=T.NAME,VAL={p:1,n:3,b:3,r:5,q:9,k:0},TYPE=Object.fromEntries(Object.entries(NM).map(([k,v])=>[v,k])),clean=(x)=>String(x).replace(/[+#]$/,''),opp=(c)=>c==='w'?'b':'w',sq2=(s)=>[8-(+s[1]),'abcdefgh'.indexOf(s[0])];

// ── this gate's own reading of a position ──
const menOf=(b,c)=>{const o={p:0,n:0,b:0,r:0,q:0};for(const r of b)for(const p of r)if(p&&p.c===c&&p.t!=='k')o[p.t]++;return o;};
// what the side to move wins by taking on one square, both sides taking back there as long as it pays
const takes=(g,q)=>{const x=g.board[q[0]][q[1]];if(!x||x.c===g.turn)return 0;let best=0;for(const m of E.getLegal(g)){if(m.tr!==q[0]||m.tc!==q[1]||(m.promo&&!/q/i.test(m.promo)))continue;const v=VAL[x.t]+(m.promo?8:0)-takes(E.makeMove(g,m),q);if(v>best)best=v;}return best;};
// what the captures anywhere on the board win for the side to move, each side free to stop, and the captures themselves: the last piece moved is not the only one that can hang
const loose=(g,a=-99,b=99,d=7)=>{let best=0,on=[];if(best>=b||d<=0)return [best,on];if(best>a)a=best;const C=[];for(const m of E.getLegal(g)){if(m.promo&&!/q/i.test(m.promo))continue;const y=g.board[m.tr][m.tc],v=(y?VAL[y.t]:m.epCap?1:0)+(m.promo?8:0);if(v>0)C.push([v,m]);}C.sort((x,y)=>y[0]-x[0]);
  for(const [v,m] of C){const g2=E.makeMove(g,m),r=loose(g2,v-b,v-a,d-1),z=v-r[0];if(z>best){best=z;on=[g2].concat(r[1]);}if(z>a)a=z;if(a>=b)break;}return [best,on];};
// the line played out: w (tactic-rules' walk), the last position, and what each side lost over it. A new queen that stands counts as the pawn it was
function play(p){const w=T.walk(E,p);if(!w)return null;const g0=w[0].g,me=g0.turn,end=w[w.length-1].g2,last=w[w.length-1].to;const lost=(c,at)=>{const a=menOf(g0.board,c),b=menOf((at||end).board,c);const o={};let v=0;for(const t in a)o[t]=a[t]-b[t];if(o.q<0){o.p+=o.q;o.q=0;}for(const t in o)v+=o[t]*VAL[t];return {o,v};};
  // his new queen: the square a pawn of his became one on, followed to the end; null when it was taken, or stands where it can be taken at the end
  let nq=null,tq=null;for(const e of w){if(nq&&T.eq(e.from,nq))nq=e.to;if(e.m.promo&&/q/i.test(e.m.promo))nq=e.to;if(tq&&T.eq(e.to,tq))tq=null;if(!e.r)break;if(nq&&T.eq(e.rto,nq))nq=null;if(tq&&T.eq(e.rfrom,tq))tq=e.rto;if(e.r.promo&&/q/i.test(e.r.promo))tq=e.rto;}   // tq: theirs
  const his=lost(me),theirs=lost(opp(me));let back=w.mate?0:takes(end,last);if(nq&&T.eq(nq,last)&&back>0){back=back-9+1;nq=null;}
  return {w,g0,me,end,last,his,theirs,lost:(at,c)=>lost(c,at),back,net:theirs.v-his.v-back,mate:w.mate,newQueen:!!nq&&!w.mate,theirQueen:!!tq&&!w.mate};}
const listOf=(s)=>{const o=[];const N={a:1,two:2,three:3,four:4,five:5};for(const x of s.split(/, | and /)){const m=/^(a|two|three|four|five) (pawn|knight|bishop|rook|queen)s?$/.exec(x);if(!m)return null;for(let i=0;i<N[m[1]];i++)o.push(TYPE[m[2]]);}return o;};
const worth=(l)=>l.reduce((s,t)=>s+VAL[t],0);

// ── the sentence, taken apart ──
const S='(?:O-O-O|O-O|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?)',P='(pawn|knight|bishop|rook|queen|new queen)';
const HEAD=new RegExp('^('+S+')(?: takes the '+P+')?(?: and)?(?: makes a (queen|rook|bishop|knight))?(?: and)?(?: forks (the [a-z]+(?:, the [a-z]+)* and the [a-z]+|two [a-z]+s))?( with check| checks)?(?:, giving up the ([a-z]+))?( first)?(?:, ('+S+') is (forced|the reply))?(.*)$');
function read(t,p){const ends=E.PZ_END&&E.PZ_END[p.id];let m;
  if((m=new RegExp('^('+S+') is mate\\.$').exec(t)))return {k:'mate',first:m[1],one:true};
  if((m=new RegExp('^('+S+') wins the '+P+'(?: for the '+P+')?(, with check)?\\.$').exec(t)))return {k:'first',first:m[1],W:[m[2]],V:m[3]?[m[3]]:[],check:!!m[4],win:m[2]};
  if(ends&&p.sol.length===1)return t===clean(p.sol[0])+' '+ends+'.'?{k:'end',end:ends,first:clean(p.sol[0])}:null;
  if(ends&&t.endsWith(' '+ends+'.')){const h=HEAD.exec(t.slice(0,-(ends.length+2)));return h&&/^\. (?:Then|In the end) \S+$/.test(h[10])?{k:'end',end:ends,h,first:h[1],tail:h[10]}:null;}
  const h=HEAD.exec(t);if(!h)return null;const tail=h[10],r={h,first:h[1],tail};
  if((m=new RegExp('^, and (?:in the end )?('+S+') is mate\\.$').exec(tail)))return {...r,k:'mate',lastSaid:m[1]};
  if((m=new RegExp('^, and (?:in the end )?('+S+') wins the '+P+'(?: for the '+P+')?\\.$').exec(tail)))return {...r,k:'main',move:m[1],win:m[2],W:[m[2]],V:m[3]?[m[3]]:[]};
  if((m=/^, and (?:in the end )?the pawn becomes a (queen|rook|bishop|knight)\.$/.exec(tail)))return {...r,k:'queen',to:m[1]};
  if(tail==='.'&&h[3])return {...r,k:'queen',to:h[3]};
  if((m=new RegExp('^(?:, and (?:in the end )?('+S+') takes the '+P+'( back)?)?\\. That wins ([a-z ,]+?)(?: for ([a-z ,]+))?\\.$').exec(tail))){const W=listOf(m[4]),V=m[5]?listOf(m[5]):[];return W&&V?{...r,k:'sum',move:m[1],win:m[2],W,V,list:true}:null;}
  return null;}
const FORMS={mate:'a mate',first:'won at once',main:'one piece won',sum:'the sum',queen:'a new queen',end:'an end written by hand'};

function words(){L.note('chess.jsx '+E.SOURCE_MD5+' ('+E.SRC_PATH+')');
  const all=PACK.filter(p=>/^g\d/.test(p.id)).concat(OWN),bad={},off=(k,why)=>{(bad[k]=bad[k]||[]).push(why);},H={},rows=[];let fol=0;
  for(const p of all){const x=play(p),t=E.pzText({...p}).explain;if(!x){off('a',p.id+': its line cannot be replayed');continue;}
    if(/follows\.?$/.test(t)||/nicely done/.test(t)){fol++;off('b',p.id+' "'+t+'"');continue;}
    const r=read(t,p);if(!r){off('a',p.id+': not a form this gate knows, "'+t+'"');continue;}H[r.k]=(H[r.k]||0)+1;rows.push([p,x,t,r]);}
  /* a new queen of theirs that stands at the end: a sum of pieces would not be the story, so those lines have an end written by hand, a mate, or none */
  {const theirs=rows.filter(([p,x,t,r])=>r.k!=='end'&&x.theirQueen);for(const [p,,t] of theirs)off('c',p.id+' "'+t+'": they have a new queen too, and the line does not say so');}
  L.say(all.length===896&&PACK.length===890&&!(bad.a||[]).length&&Object.keys(FORMS).every(k=>H[k]>0),'TC-PZ23a DENOMINATOR the solved lines of '+all.length+' puzzles (876 of the pack, the 20 positions of the practice sets) are read, each one replayed and each one of the six forms: '+Object.keys(FORMS).map(k=>(H[k]||0)+' '+FORMS[k]).join(', ')+few(bad.a||[]),bad.a);
  L.say(all.length>0&&!(bad.b||[]).length,'TC-PZ23b no solved line ends in "follows" or is the old template ('+fol+' of '+all.length+'; it was 166)'+few(bad.b||[]),(bad.b||[]).slice(0,8));
  let nW=0,nL=0,nQ=0,nE=0,nH=0;const lastQ=[],NEXT=(()=>{try{return JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','551-ends-of-solved-lines.json'),'utf8')).next||{};}catch(e){return {};}})();
  for(const [p,x,t,r] of rows){const w=x.w,id=p.id+' "'+t+'"',e0=w[0],S0=w.map(e=>clean(e.san));
    // c, the gain; n, where another piece of his hangs on the last board: the sum is what the captures there leave him, and no more than he has by his fourth move in the engine's line for that board
    const H=r.W?loose(x.end):[0,[]],F=NEXT[p.id];if(r.W&&(H[0]-x.back>=2||F)){nL++;const W=r.list?r.W:r.W.map(n=>n==='new queen'?'p':TYPE[n]),V=r.list?r.V:r.V.map(n=>n==='new queen'?'p':TYPE[n]),say=worth(W)-worth(V),up=(g)=>x.lost(g,opp(x.me)).v-x.lost(g,x.me).v,low=up(x.end)-H[0];
      if(!F){off('n',id+': '+H[0]+' pawns\' worth can be taken back at once, and no reading of that board says what comes of it');continue;}if(F.fen!==E.toFEN(x.end).split(' ').slice(0,4).join(' ')||F.pv.length<8){off('n',id+': the reading is of another board, or too short');continue;}
      const on=[x.end].concat(H[1]);let q=x.end,has=null;for(let k=0;k<F.pv.length;k++){const m=E.getLegal(q).find(z=>E.toSAN(q,z,E.applyMove(q.board,z))===F.pv[k]);if(!m)break;q=E.makeMove(q,m);on.push(q);if(k===7)has=up(q)-loose(q)[0];}
      const most=(c,t)=>Math.max(...on.map(g=>x.lost(g,c).o[t])),names=(l,c)=>['q','r','b','n','p'].every(t=>l.filter(y=>y===t).length<=most(c,t));
      if(has===null||say<Math.min(low,has)-1||say>has+1)off('n',id+': the captures leave him '+low+', by his fourth move in the engine\'s line he is '+has+' up, and it says '+say+' ('+F.pv.slice(0,8).join(' ')+')');else if(!names(W,opp(x.me))||!names(V,x.me))off('n',id+': a piece it names is not taken there');}
    else if(r.W){nW++;const W=r.list?r.W:r.W.map(n=>n==='new queen'?'p':TYPE[n]),V=r.list?r.V:r.V.map(n=>n==='new queen'?'p':TYPE[n]);if(worth(W)-worth(V)!==x.net)off('c',id+': by the board he wins '+x.net+', it says '+(worth(W)-worth(V)));
      const theirs={...x.theirs.o};for(const y of W)if(!(theirs[y]-->0)){off('c',id+': no '+NM[y]+' was taken');break;}
      if(r.move&&!w.some((q,i)=>clean(q.san)===r.move&&(i>0||w.length===1)&&T.took(q)&&(NM[T.took(q).t]===(r.win==='new queen'?'queen':r.win))))off('c',id+': '+r.move+' does not take a '+r.win);}
    // d, a new queen
    const prom=/=Q/.test(p.sol[p.sol.length-1]);if(prom&&!x.mate)lastQ.push(p.id);if(r.k==='queen'){nQ++;if(!x.newQueen)off('d',id+': no new queen stands at the end');}else if(prom&&!x.mate&&x.newQueen)off('d',id+': its last move makes a queen');
    if(r.k==='mate'?(!x.mate||(r.lastSaid&&r.lastSaid!==S0[S0.length-1])):x.mate)off('f',id+': the line '+(x.mate?'ends in mate':'is no mate'));
    if(r.k==='end'){nE++;const named=(/(?:takes|for) (?:the|a) (rook|bishop|knight|queen)\b/.exec(r.end)||[])[1],said=[r.h&&r.h[2]].concat([...r.end.matchAll(/takes (?:the|a|a second|a third) (pawn|rook|bishop|knight|queen)\b/g)].map(m=>m[1])).filter(Boolean).reduce((s,n)=>s+(VAL[TYPE[n]]||1),0);if((x.net-said>1&&!named)||(x.newQueen&&!x.theirQueen))off('e',id+': by the board he wins '+(x.newQueen?'a queen':x.net));}
    // f, the first half
    if(r.first!==S0[0])off('f',id+': the first move is '+S0[0]);
    if(r.h){nH++;const h=r.h,c0=T.took(e0),st=E.getStatus(e0.g2),ts=T.targets(e0).map(q=>NM[T.at(e0.b2,q).t]);
      if((h[2]||null)!==(c0?NM[c0.t]:null)&&h[2]!=='new queen')off('f',id+': '+S0[0]+' takes '+(c0?'a '+NM[c0.t]:'nothing'));
      if(!h[4]&&!!h[5]!==(st==='check'))off('f',id+': '+S0[0]+' is '+(st==='check'?'a':'no')+' check');
      if(h[4]){const two=/^two ([a-z]+)s$/.exec(h[4]),names=two?[two[1],two[1]]:h[4].replace(/the /g,'').split(/, | and /);if(names.some(n=>!ts.includes(n))||(two&&ts.filter(n=>n===two[1]).length<2)||ts.length<2)off('f',id+': '+S0[0]+' attacks '+ts.join(', '));if((st==='check')!==names.includes('king')&&!(st==='check'&&!ts.includes('king')))off('f',id+': the king is '+(st==='check'?'':'not ')+'one of them');}
      if(h[6]&&!(NM[T.mover(e0).t]===h[6]&&e0.r&&T.eq(e0.rto,e0.to)))off('f',id+': the '+h[6]+' is not taken');
      if(h[8]){if(h[8]!==clean(p.reply[0]))off('f',id+': the reply is '+p.reply[0]);if((h[9]==='forced')!==(E.getLegal(e0.g2).length===1))off('f',id+': there '+(E.getLegal(e0.g2).length===1?'is one':'are more')+' legal replies');}}}
  const say=(k,ok,t)=>L.say(ok&&!(bad[k]||[]).length,'TC-PZ23'+k+' '+t+' ('+((bad[k]||[]).length)+' off)'+few(bad[k]||[]),(bad[k]||[]).slice(0,8));
  say('c',nW>=430,'the gain named is the gain on the board, to the pawn, on '+nW+' lines');
  say('n',nL>=30&&Object.keys(NEXT).every(id=>rows.some(([p,,,r])=>p.id===id&&r.W)),'where a piece of his hangs elsewhere on the last board the sum counts it, or the engine\'s line keeps it: '+nL+' boards, each with its reading');
  // an online puzzle has no reading of its last board: g190 with a Lichess name (his knight on d3 hangs) names no gain, and g7 with one (nothing hangs) does
  {const on=['g190','g7'].map(id=>{const p=PACK.find(q=>q.id===id);return E.pzText({id:'lichess:'+id,ext:true,fen:p.fen,sol:p.sol,reply:p.reply,goal:p.goal,motif:p.motif,hint:'',explain:'Solved! (Lichess rating 1200.)'}).explain;});
    L.say(on[0]==='Solved! (Lichess rating 1200.)'&&/^Solved! Ne2 forks .* wins the queen\. \(Lichess rating 1200\.\)$/.test(on[1]),'TC-PZ23n an online puzzle, which has no reading, names no gain where another piece of his hangs ("'+on[0]+'"), and does where none hangs ("'+on[1]+'")',on);}
  say('d',nQ>=20&&lastQ.length>=17,'a last move that makes a queen says so ('+lastQ.length+' lines), and "becomes a queen" stands only where one does ('+nQ+')');
  say('e',nE>=100,'the '+nE+' ends written by hand leave no gain out: a pawn at most is won there by this gate\'s count, or the piece is named');
  say('f',nH>=780,'the first half of '+nH+' lines is true: what the first move takes, checks, forks and gives up, and the reply');
  ends(rows.filter(x=>x[3].k==='end'));examples();labels();}

// ── the ends written by hand ──
// after his last move the other side is to move: does a pawn of his become a queen that stands, whatever they do? n: his moves at most
function runs(g,me,n,memo,till){if(Date.now()>till)throw new Error('time');const key=E.toFEN(g).split(' ').slice(0,4).join(' ')+'|'+n;if(memo.has(key))return memo.get(key);const Ls=E.getLegal(g);let ok=true;if(!Ls.length)ok=E.getStatus(g)==='checkmate';for(const m of Ls)if(!home(E.makeMove(g,m),me,n,memo,till)){ok=false;break;}memo.set(key,ok);return ok;}
function home(g,me,n,memo,till){if(n<=0)return false;const Ls=E.getLegal(g),isP=(m)=>g.board[m.fr][m.fc].t==='p',far=(r)=>me==='w'?r:7-r;for(const m of Ls)if(m.promo&&/q/i.test(m.promo)&&takes(E.makeMove(g,m),[m.tr,m.tc])===0)return true;
  const c=Ls.filter(m=>!m.promo&&isP(m)).sort((a,b)=>far(a.tr)-far(b.tr)).concat(Ls.filter(m=>!isP(m)&&(g.board[m.tr][m.tc]||g.board[m.fr][m.fc].t==='k')));for(const m of c)if(runs(E.makeMove(g,m),me,n-1,memo,till))return true;return false;}
const pawnRuns=(x)=>{const till=Date.now()+4000,memo=new Map();try{for(let n=1;n<=4;n++)if(runs(x.end,x.me,n,memo,till))return n;}catch(e){return 0;}return 0;};
// a piece of the side to move has nowhere to go: each of its moves loses it where it lands, or (deep) his next move attacks it there and it has nowhere to go again
const trapped=(g,q,deep)=>{const p=g.board[q[0]][q[1]];if(!p)return false;const to=(m)=>[m.tr,m.tc];return E.getLegal(g).filter(m=>m.fr===q[0]&&m.fc===q[1]).every(m=>{const x=g.board[m.tr][m.tc],g2=E.makeMove(g,m);if(takes(g2,to(m))-(x?VAL[x.t]:0)>0)return true;
  return !!deep&&E.getLegal(g2).some(n=>{const g3=E.makeMove(g2,n);return T.hits2(g3.board,to(n),to(m))&&takes({...g3,turn:g2.turn},to(m))>0&&trapped(g3,to(m),0);});});};
// the first moves that mate in n at most, whatever they answer; on: the squares the mating moves of those lines land on
const mates=(g,n)=>{const o=[];for(const m of E.getLegal(g)){const g2=E.makeMove(g,m),st=E.getStatus(g2);if(st==='checkmate'){o.push(T.sq([m.tr,m.tc]));continue;}if(n<2||st!=='check')continue;const rs=E.getLegal(g2);let all=rs.length>0;const on=[];for(const r of rs){const x=mates(E.makeMove(g2,r),n-1);if(!x.length){all=false;break;}on.push(...x);}if(all)o.push(...on);}return o;};
// the least his next capture wins, whatever they answer: their own captures count against it, and what his last move took for it
const next=(x)=>{const best=(q)=>{let b=0;for(const m of E.getLegal(q)){if(m.promo&&!/q/i.test(m.promo))continue;const y=q.board[m.tr][m.tc],cap=(y?VAL[y.t]:m.epCap?1:0)+(m.promo?8:0);if(!cap)continue;const v=cap-takes(E.makeMove(q,m),[m.tr,m.tc]);if(v>b)b=v;}return b;};
  let w=99;for(const m of E.getLegal(x.end)){if(m.promo&&!/q/i.test(m.promo))continue;const y=x.end.board[m.tr][m.tc];w=Math.min(w,best(E.makeMove(x.end,m))-(y?VAL[y.t]:m.epCap?1:0)-(m.promo?8:0));}return w;};
// whatever the side to move does, his captures win `need` at least, in n of them: a piece put between is taken, and what it hid falls next
const won=(g,need,n)=>E.getLegal(g).every(m=>{const y=g.board[m.tr][m.tc],g2=E.makeMove(g,m),paid=y?VAL[y.t]:0;return E.getLegal(g2).some(z=>{const c=g2.board[z.tr][z.tc];if(!c)return false;const g3=E.makeMove(g2,z),v=VAL[c.t]-takes(g3,[z.tr,z.tc])-paid;return v>=need||(n>1&&v>0&&won(g3,need-v,n-1));});});
function ends(R){const bad={g:[],h:[]};let fix={};try{fix=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','551-ends-of-solved-lines.json'),'utf8')).rows;}catch(e){}const n={run:0,fork:0,trap:0,mate:0,falls:0,iff:0,back:0};let read=0;
  for(const [p,x,t,r] of R){const id=p.id+' "'+r.end+'"',b=x.end.board,F=fix[p.id]||{},pv=F.pv||[],lost=opp(x.me),off=(why)=>bad.g.push(id+': '+why),his=pv.filter((_,i)=>i%2===1).slice(0,4),takesOn=(q)=>his.some(m=>new RegExp('x'+q+'(=|$|[+#])').test(m));
    if(/no way to stop the pawn/.test(r.end)){n.run++;if(!pawnRuns(x))off('the pawn can be stopped, or not in four moves');}
    if(/which nothing can guard/.test(r.end)&&!(next(x)>=1))off('it can be guarded');
    const e=x.w[x.w.length-1],hit=(nm,at)=>T.bears(e.b2,e.to).some(q=>{const y=T.at(e.b2,q);return y&&y.c===lost&&NM[y.t]===nm&&(!at||T.sq(q)===at);});
    const fk=/(?:forks|attacks) the ([a-z]+)(?: on ([a-h][1-8]))? and the ([a-z]+)(?: on ([a-h][1-8]))?/.exec(r.end);if(fk){n.fork++;for(const [nm,at] of [[fk[1],fk[2]],[fk[3],fk[4]]])if(!hit(nm,at))off('the last move does not attack the '+nm+(at?' on '+at:''));}
    else for(const m of r.end.matchAll(/(?:attacks|threatens|drives|shuts) the (?:pinned )?(queen|rook|knight|bishop|pawn)(?: on ([a-h][1-8]))?/g)){const [,nm,at]=m;let ok=false;for(let i=0;i<8;i++)for(let j=0;j<8;j++){const y=b[i][j];if(y&&y.c===lost&&NM[y.t]===nm&&(!at||T.sq([i,j])===at)&&T.guards(b,[i,j],x.me).length)ok=true;}if(!ok&&!/^shuts/.test(m[0]))off('nothing attacks the '+nm+(at?' on '+at:''));}
    const tr=/traps the (queen|rook|bishop|knight)(?: on ([a-h][1-8]))?/.exec(r.end);if(tr){n.trap++;let q=tr[2]?sq2(tr[2]):null;if(!q)for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(b[i][j]&&b[i][j].c===lost&&NM[b[i][j].t]===tr[1])q=[i,j];if(!q||!trapped(x.end,q,1))off('it has a safe square');}
    // a mate he threatens: were it his move again, he has one, on the square the words name
    if(/(?:threatens|stops?|stopping) (?:a new queen and )?mate/.test(r.end)){n.mate++;const on=/mate on ([a-h][1-8])/.exec(r.end),ms=mates({...x.end,turn:x.me,ep:null},2);if(!ms.length||(on&&!ms.includes(on[1])))off('no mate is threatened'+(on?' on '+on[1]:''));}
    // "but their Bd8 wins a rook back": it is the engine's answer on that board, and by his fourth move there two pawns' worth at least of what he had is gone
    const nb=/, but their ([A-Za-z0-9]+) wins (?:a (?:rook|bishop|knight)|one) back/.exec(r.end);if(nb){n.back++;let q=x.end;for(const s of pv.slice(0,8)){const m=E.getLegal(q).find(z=>E.toSAN(q,z,E.applyMove(q.board,z))===s);if(!m)break;q=E.makeMove(q,m);}const up=x.lost(q,lost).v-x.lost(q,x.me).v-loose(q)[0];if(clean(pv[0]||'')!==nb[1]||!(x.net-up>=2))off('the engine answers '+pv.slice(0,8).join(' ')+', and he is '+up+' up of '+x.net);}
    // "if the queen takes back, ...": it does, and what is said then happens
    const iff=/if the (queen|f-pawn) takes back, (?:the knight on ([a-h][1-8]) falls|([A-Za-z0-9]+) (leads to mate|wins it|hits it and the knight behind it))/.exec(r.end);if(iff){n.iff++;const k=iff[1]==='queen'?'q':'p',mb=E.getLegal(x.end).find(m=>m.tr===x.last[0]&&m.tc===x.last[1]&&b[m.fr][m.fc].t===k),g2=mb&&E.makeMove(x.end,mb),mv=g2&&iff[3]&&E.getLegal(g2).find(m=>clean(E.toSAN(g2,m,E.applyMove(g2.board,m)))===iff[3]),g3=mv&&E.makeMove(g2,mv);
      if(!g2)off('the '+iff[1]+' cannot take back');else if(iff[2]){if(!(takes(g2,sq2(iff[2]))>=2))off('nothing is won on '+iff[2]+' then');}else if(!g3)off(iff[3]+' cannot be played then');
      else if(/mate/.test(iff[4])){if(!E.getLegal(g3).every(q=>mates(E.makeMove(g3,q),1).length))off(iff[3]+' does not lead to mate');}
      else{const Q=[mb.tr,mb.tc];if(!T.hits2(g3.board,[mv.tr,mv.tc],Q))off(iff[3]+' does not hit the queen');else if(/wins/.test(iff[4])){if(!won(g3,4,2))off(iff[3]+' does not win the queen');}
        else{const d=[Math.sign(Q[0]-mv.tr),Math.sign(Q[1]-mv.tc)];let i=Q[0]+d[0],j=Q[1]+d[1];while(i>=0&&i<8&&j>=0&&j<8&&!g3.board[i][j]){i+=d[0];j+=d[1];}if(!(i>=0&&i<8&&j>=0&&j<8&&g3.board[i][j].t==='n'&&g3.board[i][j].c===lost))off('no knight stands behind the queen then');}}}
    // what is said to fall is taken within his next four moves of the engine's line
    if(!iff)for(const m of r.end.matchAll(/(?:pawn|knight|bishop|rook|queen) (?:behind it )?on ([a-h][1-8])(?: is lost| falls| cannot be saved| next)/g)){n.falls++;if(!takesOn(m[1]))off('in the engine\'s line nothing is taken on '+m[1]+' ('+pv.slice(0,8).join(' ')+')');}
    for(const m of r.end.matchAll(/(pawn|knight|bishop|rook|queen|king) (?:behind it )?on ([a-h][1-8])/g)){const q=sq2(m[2]),y=b[q[0]][q[1]];if(!y||NM[y.t]!==m[1])off('there is no '+m[1]+' on '+m[2]);}
    // the reading is from the side to move, who is the other side: a won board is minus for them. One line claims no more than a draw
    if(!F.fen)bad.h.push(id+': no reading');else if(F.fen!==E.toFEN(x.end).split(' ').slice(0,4).join(' '))bad.h.push(id+': the reading is of another board');else{read++;const draw=/cannot get away from the checks/.test(r.end);if(!(F.k==='mate'?F.v<0:draw?F.v<=100:F.v<=-120))bad.h.push(id+': '+F.k+' '+F.v+' for them');}}
  L.say(R.length>=100&&n.run>=15&&n.fork>=8&&n.mate>=8&&n.falls>=15&&n.trap>=3&&n.iff>=4&&n.back>=4&&!bad.g.length,'TC-PZ23g what a hand written end says is on its last board: '+n.run+' pawns nothing stops (each searched to its queen), '+n.fork+' double attacks, '+n.trap+' trapped pieces, '+n.mate+' mates threatened, '+n.falls+' pieces that fall in the engine\'s line, '+n.iff+' answers to a piece that takes back, '+n.back+' moves of theirs that win something back, every piece where it is said to stand ('+bad.g.length+' off)'+few(bad.g),bad.g);
  L.say(R.length>=100&&read===R.length&&!bad.h.length,'TC-PZ23h and each of the '+R.length+' last boards is won for him by the engine\'s reading of it, but the one that claims a draw ('+bad.h.length+' off)'+few(bad.h),bad.h);}

function examples(){const by=(fen)=>PACK.find(p=>p.fen&&p.fen.split(' ').slice(0,2).join(' ')===fen);const X=[
    ['99','8/8/p7/7p/1k5P/5PK1/6P1/8 b',/^a5 first, Kf4 is the reply\. Then a4 leaves no way to stop the pawn\.$/],
    ['155','8/8/p4k2/P2p3p/3P3P/5K2/8/8 b',/^Kf5 first, Ke3 is the reply\. Then Kg4 goes for the pawn on h4, which nothing can guard\.$/],
    ['129','8/8/8/3N1P2/5K2/1kp5/8/8 b',/^c2 first, Ke5 is the reply, and the pawn becomes a queen\.$/],
    ['410','3r1rk1/1p2q1pp/5p2/8/1P1n4/6Q1/PPBB1PPP/R4RK1 b',/takes the queen\. That wins a queen\.$/],
    ['820','r1bq2k1/3p1N2/p1p1pbn1/2p2p2/4PP1Q/2NP4/PPP4P/R1B2RK1 b',/queen/],
    ['710','5r1k/1B4p1/4P2p/Pp2q3/1B6/8/2P3QP/7K b',/queen/],
    ['704','1rq1b1k1/2p2ppp/3p4/8/3Q1PP1/1BB1n1rP/PPP2R1K/3R4 b',/^Rxh3 takes the pawn with check, giving up the rook, Kxh3 is the reply\. Then Qxg4 checks, and their king has nowhere safe to go\.$/],
    ['221','r1b1k1r1/pp3pPp/2n1p1p1/1Bp2n2/3qN3/2NPp3/PPP3PP/R1BQ1RK1 b',/^e2 .*queen/]];
  const G=X.map(([n,fen,re])=>{const p=by(fen),t=p?E.pzText({...p}).explain:null;return {n,t,ok:!!t&&re.test(t)};});
  L.say(G.length===8&&G.every(x=>x.ok),'TC-PZ23i the audit\'s examples have these words now: '+G.map(x=>x.n+' "'+x.t+'"').join('; '),G.filter(x=>!x.ok));}
  // the final read (puzzles-tactics-4): a move of theirs that takes nothing hits a man of his together with another, so a rook just "won" is lost again. Two lines say it; on three more its reader saw two points come back, the engine at depth 18 gives a pawn at most, and the sum stands
  {let FX={rows:{},next:{}};try{FX=JSON.parse(fs.readFileSync(path.join(__dirname,'..','fixtures','551-ends-of-solved-lines.json'),'utf8'));}catch(e){}
   const X=[['g216',/Then Rxe1 takes the second rook, but their Kf2 wins one back\.$/,'rows'],['g599',/Then Rxb4 takes the queen, but their Bc3 wins a rook back for a bishop\.$/,'rows'],['g357',/That wins a queen and a pawn for a bishop\.$/,'next'],['g417',/That wins a queen for a knight\.$/,'next'],['g579',/That wins a knight and a pawn\.$/,'next']].map(([id,re,part])=>{const k=PACK.findIndex(p=>p.id===id),t=k<0?'':E.pzText({...PACK[k]}).explain;return {n:k+1,t,ok:re.test(t)&&!!FX[part][id]};});
   L.say(X.every(x=>x.ok),'TC-PZ23n a rook that falls to their next move is not "won": '+X.slice(0,2).map(x=>x.n+' "'+x.t+'"').join('; ')+'; and on '+X.slice(2).map(x=>x.n).join(', ')+', each with its reading, the sum stands',X.filter(x=>!x.ok));}

// ── the labels ──
const APPROVED={'Fork':'fork','Back-rank mate':'back-rank','Deflection':'deflection','Sacrifice':'sacrifice','Smothered mate':'smothered-mate','Clearance':'clearance','Interference':'interference'};
const TEACH={'Fork':'Fork','Knight fork':'Fork','Pawn fork':'Pawn fork','Pin':'Pin','Skewer':'Skewer','Discovered check':'Discovered check','Back-rank mate':'Back-rank mate','Smothered mate':'Smothered mate','Double attack':'Double attack','Double check':'Double check','Hanging piece':'Hanging piece','Deflection':'Deflection','Decoy':'Decoy','Attraction':'Decoy','Discovered attack':'Discovered attack'};
function labels(){const LB=E.PZ_LABEL||{},K=E.BRIL_KIND_MEANING||{};const themes=['mateIn1','mateIn2','mateIn3','mateIn4','mate','fork','pin','skewer','hangingPiece','discoveredAttack','doubleCheck','sacrifice','deflection','backRankMate','smotheredMate','promotion','endgame','advantage','crushing',''].map(t=>E._themeLabel(t?[t]:[]));
  const pack=[...new Set(PACK.map(p=>p.motif))],names=[...new Set(pack.concat(CARDS.map(c=>c.motif),themes))],none=names.filter(n=>!LB[n]);
  const long=(n,s)=>(n+': '+s).length>(APPROVED[n]||/^Opening trap/.test(n)||n==='Discovered check'?130:96);
  const odd=Object.entries(LB).filter(([n,s])=>typeof s!=='string'||long(n,s)||!/^[A-Z].*[.]$/.test(s)||/\b[a-h][1-8]\b/.test(s.replace(/f2 and f7/,''))||/\b[KQRBN]x?[a-h][1-8]/.test(s)||/ - |\u2014/.test(s)).map(([n,s])=>n+': "'+s+'"');
  L.say(names.length>=50&&pack.length>=40&&themes.every(Boolean)&&!none.length&&!odd.length,'TC-PZ23j every label has its line: '+names.length+' names ('+pack.length+' on the 890 puzzles, the 13 tactics, '+new Set(themes).size+' the app gives Lichess puzzles), each a plain line that stands with its name on two lines of the bubble, with no square and no move in it'+(none.length?'; WITHOUT ONE: '+none.join(', '):'')+few(odd),{none,odd});
  const ap=Object.entries(APPROVED).filter(([n,k])=>!K[k]||LB[n]!==K[k]).map(x=>x[0]);L.say(Object.keys(APPROVED).length===7&&!ap.length,'TC-PZ23k the seven lines he approved in the Brilliant library stand word for word: '+Object.keys(APPROVED).join(', ')+few(ap),ap);
  const cards=CARDS.map(c=>c.motif),tac=(n)=>{const c=LB[n]?E.pzLabelOf({motif:n}):null;return c&&c.tac>=0?cards[c.tac]:null;},wrong=names.filter(n=>tac(n)!==(TEACH[n]||null)).map(n=>n+' goes to '+tac(n)+', not '+(TEACH[n]||'nowhere')),inSet=E.pzLabelOf({motif:'Fork',set:{t:0,i:0}}),drill=E.pzLabelOf({motif:'Fork',mine:true});
  L.say(cards.length===13&&!wrong.length&&!!inSet&&inSet.tac===-1&&drill===null,'TC-PZ23l the way to Tactics stands on '+names.filter(n=>tac(n)).length+' labels, each to the card that teaches it; a practice set shows the line without it, and a drill card has no label line'+few(wrong),{wrong,inSet,drill});
  truer();}

// ── the 74 puzzles that were called Winning tactic, by what their boards show. Each rule is a few words of the label's own line ──
const NEW={'Extra attacker':'g13 g28 g189 g197 g227 g228 g287 g322 g342 g406 g411 g743','Hanging piece':'g59 g72 g80 g118 g122 g179 g188 g187 g250 g458 g576 g715','Pin':'g20 g84 g633 g831 g720 g794','Discovered attack':'g172 g400 g422 g677',
  'Double attack':'g129 g761 g258 g473 g630 g636 g717','Fork':'g361 g29 g83 g519 g590','Deflection':'g871 g138 g288 g514 g474','Remove the defender':'g350 g467','Skewer':'g796','Trapped piece':'g680 g589 g830','Passed pawn':'g31 g257 g301 g413 g459 g853 g78 g471 g722 g817 g818 g822','Active king':'g24 g290 g671 g402 g797'};
const SHOWS={
  'Extra attacker':(x)=>x.w.every(e=>T.took(e)&&T.eq(e.to,x.w[0].to)&&(!e.r||T.eq(e.rto,e.to)))&&x.w.length>1&&x.net>0,
  'Hanging piece':(x)=>!!T.RULE['Hanging piece'](x.w,0),
  // a man of theirs with its king or a bigger man behind it on a line of one of his men, taken or attacked by his next move
  'Pin':(x)=>x.w.some(e=>{for(const [b,then] of [[e.b,1],[e.b2,0]])for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=b[r][c];if(!p||p.c!==x.me||!'brq'.includes(p.t))continue;for(const d of (p.t==='r'?[[1,0],[-1,0],[0,1],[0,-1]]:p.t==='b'?[[1,1],[1,-1],[-1,1],[-1,-1]]:[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]])){const s=[];let i=r+d[0],j=c+d[1];while(i>=0&&i<8&&j>=0&&j<8&&s.length<2){if(b[i][j])s.push([i,j]);i+=d[0];j+=d[1];}
      if(s.length<2)continue;const F=T.at(b,s[0]),B=T.at(b,s[1]);if(F.c===x.me||B.c===x.me||F.t==='k'||F.t==='p'||(B.t!=='k'&&VAL[B.t]<=VAL[F.t]))continue;if(T.eq(e.to,s[0])||T.hits2(e.b2,e.to,s[0])||x.w.some(q=>T.eq(q.to,s[0])))return true;}}return false;}),
  // his move opens the line of another man of his on to a man of theirs
  'Discovered attack':(x)=>x.w.some(e=>{for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=e.b2[r][c];if(!p||p.c!==x.me||!'brq'.includes(p.t)||T.eq([r,c],e.to))continue;const was=T.bears(e.b,[r,c]).map(T.sq);if(T.bears(e.b2,[r,c]).some(q=>{const y=T.at(e.b2,q);return y&&y.c!==x.me&&y.t!=='p'&&!was.includes(T.sq(q));}))return true;}return false;}),
  'Double attack':(x)=>twoHits(x,'qrb'),'Fork':(x)=>twoHits(x,'np'),
  // a man of theirs takes or answers, and by leaving its square stops guarding, or stops standing before, what he takes next
  'Deflection':(x)=>x.w.some((e,k)=>{const n=x.w[k+1];if(!n||!e.r||!T.took(n))return false;const g=T.guards(e.b2,n.to,opp(x.me)).some(q=>T.eq(q,e.rfrom)),open=!T.hits2(e.b2,n.from,n.to);return g||open;}),
  // his move takes a man of theirs that guarded the square of his next one
  'Remove the defender':(x)=>x.w.some((e,k)=>{const n=x.w[k+1];return !!n&&!!T.took(e)&&T.guards(e.b,n.to,opp(x.me)).some(q=>T.eq(q,e.to));}),
  'Skewer':(x)=>x.w.some(e=>{const p=T.at(e.b2,e.to);if(!'brq'.includes(p.t))return false;for(const q of T.bears(e.b2,e.to)){const y=T.at(e.b2,q);if(!y||y.c===x.me)continue;const d=[Math.sign(q[0]-e.to[0]),Math.sign(q[1]-e.to[1])];let i=q[0]+d[0],j=q[1]+d[1];while(i>=0&&i<8&&j>=0&&j<8&&!e.b2[i][j]){i+=d[0];j+=d[1];}const z=i>=0&&i<8&&j>=0&&j<8?e.b2[i][j]:null;if(z&&z.c!==x.me&&z.t!=='p'&&(y.t==='k'||VAL[y.t]>VAL[z.t]))return true;}return false;}),
  'Trapped piece':(x)=>{for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=x.end.board[r][c];if(p&&p.c!==x.me&&'qrbn'.includes(p.t)&&E.getLegal(x.end).some(m=>m.fr===r&&m.fc===c)&&VAL[p.t]>=3&&trapped(x.end,[r,c],1))return true;}return false;},
  // a pawn of his with no pawn of theirs before it or beside its way, two steps from the end or less at some point of the line
  'Passed pawn':(x)=>x.w.some(e=>{const p=T.at(e.b2,e.to);if(p.t!=='p')return false;const up=x.me==='w'?-1:1,left=x.me==='w'?e.to[0]:7-e.to[0];if(left>2)return false;for(let r=e.to[0]+up;r>=0&&r<8;r+=up)for(const c of [e.to[1]-1,e.to[1],e.to[1]+1]){const y=c>=0&&c<8?e.b2[r][c]:null;if(y&&y.t==='p'&&y.c!==x.me)return false;}return true;}),
  'Active king':(x)=>{const n=[].concat(...x.end.board).filter(p=>p&&p.t!=='k'&&p.t!=='p').length;return n===0&&x.w.some((e,k)=>T.mover(e).t==='k'&&(k===x.w.length-1||T.mover(e).t==='k'));}};
T.hits2=(b,q,t)=>T.bears(b,q).some(z=>T.eq(z,t));
const twoHits=(x,by)=>x.w.some(e=>{const p=T.at(e.b2,e.to);if(!by.includes(p.t))return false;const ts=T.bears(e.b2,e.to).filter(q=>{const y=T.at(e.b2,q);return y&&y.c!==x.me&&(y.t!=='p'||takes({...e.g2,turn:x.me},q)>0);});return ts.length>=2;});
function truer(){const by=Object.fromEntries(PACK.map(p=>[p.id,p])),off=[];let n=0;for(const lab in NEW)for(const id of NEW[lab].split(' ')){n++;const p=by[id];if(!p){off.push(id+' is not in the pack');continue;}if(p.motif!==lab){off.push(id+' is called '+p.motif+', not '+lab);continue;}let ok=false;try{ok=SHOWS[lab](play(p));}catch(e){ok=false;off.push(id+': '+String(e&&e.message||e).slice(0,60));continue;}if(!ok)off.push(id+' does not show '+lab+' ('+p.sol.map(clean).join(' ')+')');}
  const left=PACK.filter(p=>p.motif==='Winning tactic').length;L.say(n===74&&left===49&&!off.length,'TC-PZ23m '+n+' puzzles that were called "Winning tactic" have the label their board shows ('+Object.keys(NEW).map(k=>NEW[k].split(' ').length+' '+k).join(', ')+'); '+left+' of 123 keep it'+few(off),off.slice(0,8));}

// ── the screen: a Fork of the first rank (g7: Ne2+, Kh2, Nxc3), by the count's own number box, its label, the way to Tactics and back, and its solve ──
const INS='0,21,47,47',GEOS=[{k:'kunal761',geo:'kunal761',chips:true},{k:'se',geo:'se'},{k:'side',geo:'w812h375',ins:INS,side:true,chips:true}].filter(g=>!process.env.CT_G551_GEOS||process.env.CT_G551_GEOS.split(',').includes(g.k));
const esc=(t)=>String(t).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),PID='g7',GO='Learn about forks',GO2='Fork: learn about forks';
/* the label on the task card: found by its words (the button, or the plain chip, whose text is the label), its box, and whether a finger 21 above and 21 under its middle still meets it */
const CHIP=(t)=>{const e=[...document.querySelectorAll('button,span')].find(x=>(x.textContent||'').trim()===t&&!x.closest('[role=dialog]')&&x.getBoundingClientRect().width>1);if(!e)return null;const q=e.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,on=(a,b)=>{const h=document.elementFromPoint(a,b);return !!h&&(h===e||e.contains(h));};
  return {tag:e.tagName,name:e.getAttribute('aria-label'),w:Math.round(q.width*10)/10,h:Math.round(q.height*10)/10,x,y,mid:on(x,y),up:on(x,y-21),down:on(x,y+21),left:on(x-Math.max(21,q.width/2-1),y),right:on(x+Math.max(21,q.width/2-1),y)};};
/* a word of the bubble a finger can press: brought up inside the text that scrolls, then its box, and a finger 21 above and under it */
const PRESS=(n)=>{const e=[...document.querySelectorAll('[role=dialog] button')].find(x=>(x.getAttribute('aria-label')||'')===n);if(!e)return null;let sc=e.parentElement;while(sc&&!/auto|scroll/.test(getComputedStyle(sc).overflowY))sc=sc.parentElement;if(sc)sc.scrollTop=sc.scrollHeight;const q=e.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,on=(a,b)=>{const h=document.elementFromPoint(a,b);return !!h&&(h===e||e.contains(h));};let n1=0,n2=0;while(n1<30&&on(x,y-n1))n1++;while(n2<30&&on(x,y+n2))n2++;
  return {txt:(e.textContent||'').trim(),x,y,w:Math.round(q.width*10)/10,mid:on(x,y),tall:n1+n2-1};};
async function screen(){const Z=require('../drive/puzzles');const {READ,same,pt,tapName,tapClose,launch,bubble,closed,until}=require('../drive/bubble');
  const p=PACK.find(q=>q.id===PID),task='(^|\\s)'+esc(p.goal)+'$',say='Fork: '+E.PZ_LABEL.Fork,won=E.pzText({...p}).explain,NEED=[/^Back to Journey$/,/^Menu and settings$/,/^Hint$/,/^Show move$/,/^Reset$/,/^Flip$/];
  const rd=(b,says)=>b.page.evaluate(READ,{says,task,dialog:true}),fenOf=async(b)=>b.page.evaluate(()=>{const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>1).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0];return g?[...g.children].slice(0,64).map(c=>{const i=c.querySelector('img,[data-pc],svg');return i?(i.getAttribute('alt')||i.getAttribute('data-pc')||i.getAttribute('src')||'x').slice(-24):'.';}).join('|'):null;});
  const motif=(b)=>b.page.evaluate(()=>{const e=[...document.querySelectorAll('button,[role=button]')].find(x=>/^Motif \d+ of 13/.test(x.getAttribute('aria-label')||'')&&x.getBoundingClientRect().width>1);return e?e.getAttribute('aria-label'):null;});
  for(const G of GEOS){const P=G.k+': ',b=await launch(G,'g551-'+G.k),r={};let err=null;
    try{await b.open();await Z.states['train-first'](b);await Z.toPz(b,PID,700);await b.settle(450);r.m0=await rd(b,'^$');r.f0=await fenOf(b);r.chip=await b.page.evaluate(CHIP,'Fork');
      if(G.chips&&r.chip){await b.page.mouse.click(r.chip.x,r.chip.y);await b.settle(500);r.lab=await rd(b,'^Fork: ');await b.shot('557-pz23-label-'+G.k);r.press=await b.page.evaluate(PRESS,GO);await tapClose(b,await rd(b,'^Fork: '));r.shut=await rd(b,'^Fork: ');
        await b.settle(450);await b.page.mouse.click(r.chip.x,r.chip.y);await b.settle(500);let q=await b.page.evaluate(PRESS,GO);if(q){await b.page.mouse.click(q.x,q.y);await b.settle(900);r.t1=await motif(b);await tapName(b,'Back');await b.settle(900);r.b1=await rd(b,'^Fork: ');r.f1=await fenOf(b);
          q=await b.page.evaluate(PRESS,GO);if(q){await b.page.mouse.click(q.x,q.y);await b.settle(900);r.t2=await motif(b);await b.page.goBack().catch(()=>{});await b.settle(900);r.b2=await rd(b,'^Fork: ');r.f2=await fenOf(b);}}
        await tapClose(b,await rd(b,'^Fork: '));await b.settle(300);}
      const w=T.walk(E,p),at=(q)=>T.sq(q);for(let k=0;k<w.length;k++){await b.move(at(w[k].from),at(w[k].to),0);if(k<w.length-1)await b.settle(1300);}await until(b,'\u{1F389} ',5000);await b.settle(1500);r.sol=await rd(b,'^\u{1F389} ');await b.shot('557-pz23-solved-'+G.k);r.f3=await fenOf(b);r.chip2=await b.page.evaluate(CHIP,'Fork');
      const q=await b.page.evaluate(PRESS,GO2);r.press2=q;if(q){await b.page.mouse.click(q.x,q.y);await b.settle(900);r.t3=await motif(b);await tapName(b,'Back');await b.settle(900);r.b3=await rd(b,'^\u{1F389} ');r.f4=await fenOf(b);}
      if(G.chips){await tapClose(b,await rd(b,'^\u{1F389} '));await b.settle(400);r.chip3=await b.page.evaluate(CHIP,'Fork');}
    }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
    const c=r.chip,T44=(q)=>!!q&&q.mid&&q.tall>=43;
    if(G.chips){
      L.say(!err&&!!c&&c.tag==='BUTTON'&&/^Fork/.test(c.name||'')&&c.mid&&c.up&&c.down&&c.left&&c.right,P+'TC-PZ23o the label "Fork" on the task card is a button, drawn '+(c?c.w+'x'+c.h:'NOT THERE')+', and a finger 21 above or under its middle still meets it ('+(c?[c.up,c.down,c.left,c.right].join(' '):'-')+')'+(err?' ('+err+')':''),c);
      if(r.lab&&r.lab.bub)bubble(P,'the label\'s line',r.lab,r.m0,null,Object.assign({},G,{need:NEED}),new RegExp('^'+esc(say)+' ?'+GO+' ?\u203a$'),'TC-PZ23o-');else L.say(false,P+'TC-PZ23o a tap on the label opens its line in the white bubble (NO BUBBLE)',null);
      closed(P,'the label\'s line',r.shut,r.m0,'TC-PZ23o-');
      L.say(T44(r.press)&&/^Motif 1 of 13/.test(r.t1||'')&&!!r.b1&&!!r.b1.bub&&r.b1.bub.text.startsWith(say)&&r.f1===r.f0&&!!r.f0&&same(r.b1.board,r.m0.board),P+'TC-PZ23q "'+(r.press&&r.press.txt)+'" ('+(r.press?r.press.tall+' tall for a finger':'NOT THERE')+') opens Tactics at "'+r.t1+'", and its arrow leads back to the puzzle: the same men, the board where it was, the same words ("'+String(r.b1&&r.b1.bub&&r.b1.bub.text).slice(0,40)+'")',{press:r.press,t1:r.t1});
      L.say(/^Motif 1 of 13/.test(r.t2||'')&&!!r.b2&&!!r.b2.bub&&r.b2.bub.text.startsWith(say)&&r.f2===r.f0&&!!r.f0,P+'TC-PZ23q and so does the browser\'s Back ("'+String(r.b2&&r.b2.bub&&r.b2.bub.text).slice(0,40)+'")',{t2:r.t2});
      const c2=r.chip2,c3=r.chip3;L.say(!!c2&&c2.tag==='SPAN'&&!!c3&&c3.tag==='BUTTON'&&c3.up&&c3.down&&c3.mid,P+'TC-PZ23o while the solved bubble is open the label is a plain label ('+(c2?c2.tag:'NOT THERE')+'): its line stands in the bubble, and a tap would do nothing; with the bubble closed it is a button again ('+(c3?c3.tag+' '+[c3.up,c3.down].join(' '):'NOT THERE')+')',{c2,c3});
    }else L.say(!err&&!c,P+'TC-PZ23r the card of a short phone has no labels, as before'+(err?' ('+err+')':''),c);
    const u=r.sol&&r.sol.bub;L.say(!!u&&u.text.startsWith('\u{1F389} Solved! '+won)&&u.text.replace(/\s+/g,' ').endsWith(say)&&u.on.length===0&&!u.overBoard&&!!u.ends&&u.ends.all&&same(r.sol.board,r.m0.board),P+(G.chips?'TC-PZ23p':'TC-PZ23r')+' after the solve the bubble says what he won and under it what the label means, all of it can be read, over no square of the board: "'+(u?u.text:'NO BUBBLE')+'"',u&&{on:u.on,over:u.overBoard,tail:u.tail,board:r.sol.board,fresh:r.m0&&r.m0.board,ends:u.ends,box:u.box});
    L.say(T44(r.press2)&&/^Motif 1 of 13/.test(r.t3||'')&&!!r.b3&&!!r.b3.bub&&!!u&&r.b3.bub.text===u.text&&r.f4===r.f3&&!!r.f3,P+'TC-PZ23q from the solved line too ('+(r.press2?r.press2.tall+' tall for a finger':'NOT THERE')+'): Tactics at "'+r.t3+'", and back to the solved puzzle with its words',{press:r.press2});
    L.say(b.errs.length===0,P+'TC-PZ23z zero app errors',b.errs.slice(0,3));await b.close().catch(()=>{});}}

// ── the Daily puzzle, served here: 1.e4 e5 2.Nf3 f6 3.Nxe5 fxe5, and Qh5+ g6 Qxe5+ Qe7 Qxh8 wins a rook and a pawn ──
const DAILY={game:{pgn:'e4 e5 Nf3 f6 Nxe5 fxe5'},puzzle:{id:'g551a',initialPly:5,solution:['d1h5','g7g6','h5e5','d8e7','e5h8'],rating:1200,themes:['fork','short']}};
async function daily(){const Z=require('../drive/puzzles'),{READ,tapName,tapClose,launch,until}=require('../drive/bubble');const G={k:'kunal761',geo:'kunal761'},P=G.k+' daily: ',b=await launch(G,'g551-daily'),r={};let err=null;const say='Fork: '+E.PZ_LABEL.Fork;
  await b.ctx.route(/lichess\.org\/api\/puzzle\/daily/,q=>q.fulfill({status:200,contentType:'application/json',body:JSON.stringify(DAILY)}));
  try{await b.open();await b.tile('Puzzles');await b.settle(900);const o=b.page.locator('button',{hasText:Z.ONLINE}).last();await o.scrollIntoViewIfNeeded();await o.click();await until(b,'White to move: win the position',15000);await b.settle(700);
    r.chip=await b.page.evaluate(CHIP,'Fork');if(r.chip){await b.page.mouse.click(r.chip.x,r.chip.y);await b.settle(500);r.lab=await b.page.evaluate(READ,{says:'^Fork: ',dialog:true});await tapClose(b,r.lab);await b.settle(300);}
    for(const [f,t] of [['d1','h5'],['h5','e5'],['e5','h8']]){await b.move(f,t,0);await b.settle(1300);}await until(b,'\u{1F389} ',5000);await b.settle(900);r.sol=await b.page.evaluate(READ,{says:'^\u{1F389} ',dialog:true});await b.shot('557-pz23-daily');
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const u=r.sol&&r.sol.bub;L.say(!err&&!!r.chip&&r.chip.tag==='BUTTON'&&!!r.lab&&!!r.lab.bub&&r.lab.bub.text.startsWith(say)&&!!u&&/^\u{1F389} Solved! Qh5 checks, g6 is the reply, and in the end Qxh8 takes the rook\. That wins a rook and a pawn\. \(Lichess rating 1200\.\)/u.test(u.text)&&u.text.includes(say),P+'TC-PZ23s the Daily puzzle: its label has the tap ("'+String(r.lab&&r.lab.bub&&r.lab.bub.text).slice(0,40)+'"), and after the solve: "'+(u?u.text:'NO BUBBLE')+'"'+(err?' ('+err+')':''),{chip:r.chip});
  L.say(b.errs.length===0,P+'TC-PZ23z zero app errors',b.errs.slice(0,3));await b.close().catch(()=>{});}

/* sixty lines for a second reader, spread over the pack in its own order, or the ones named */
function list(a){const G=PACK.filter(p=>/^g\d/.test(p.id)),n=/^\d+$/.test(a)?+a:0,L1=n?Array.from({length:n},(_,i)=>G[Math.floor((i+0.5)*G.length/n)]):a.split(',').map(id=>G.find(p=>p.id===id)).filter(Boolean);
  for(const p of L1){const x=play(p);console.log('\n'+p.id+' (puzzle '+(PACK.indexOf(p)+1)+'), '+p.motif+', '+(x.me==='w'?'White':'Black')+' to move\n  '+p.fen.split(' ')[0]+'\n  '+p.sol.map((s,i)=>s+(i<p.sol.length-1?' '+p.reply[i]:'')).join(' ')+'\n  '+E.toFEN(x.end).split(' ')[0]+'\n  "'+E.pzText({...p}).explain+'"');}}
L.run(async()=>{if(process.env.CT_G551_LIST){list(process.env.CT_G551_LIST);L.say(true,'a list for a reader: nothing was tested');return;}if(BLOCKS.includes('words'))words();if(BLOCKS.includes('screen'))await screen();if(BLOCKS.includes('daily'))await daily();
},'551-the-solved-line-says-what-you-won');
