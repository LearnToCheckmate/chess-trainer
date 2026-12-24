'use strict';
// GEOMETRY: his phone (kunal761, 375x761, R19), where the closed box has to hold the move and what it cost in its two lines; 320x568 (se) and his phone sideways (w812h375), where the
//   same box is narrower and wider. The words themselves are read in node, where size does not matter; there the two lines are laid out with the harness font's own widths.
// INPUT SPACE [#555 B2, jobs/widen-the-input-space part 4a: every gate header states the input space it covers AND the part it never visits].
//   VISITS: his 40 recorded games (gates/drive/his-games.js, engine lines included) from his own side, 18 won and 22 lost; the app audit's six (gates/drive/audit-games.js) in the three
//   voices, one of them drawn by stalemate; and, set up here, a clean win, a clean loss, a drawn game, one read only part of the way, one from the book alone and one with no engine lines.
//   NEVER VISITS: a review graded by the built-in engine; the 31 of his games the second audit read, which are not in the repository (gates/drive/takes.js reads them where they are); whether
//   the advice is good coaching, which a second reader says and no test.
// THE ENGINE BRANCH: none is searched; every number is recorded, and the source or bundle under test grades and words the review from them.
// gates/regress/565-coachs-take-leads-with-the-move-that-mattered.js - RV85. TC-RV85a..n, story US-R380.
//
// WHY [batch 18, jobs/coachs-take-leads-with-the-move-that-mattered-2026-12-23; his pick A on question 294, 23 Dec 2026; the second app audit's finding B1-12]: the take opened "Most of your
// trouble came in the middlegame" in 23 of 31 of his games, 9 ended with one and the same advice, and the two lines his phone shows stopped before the move that mattered. Now it has three
// parts, in this order: the move and what it cost (his best moment in a game he won), what his slips had in common, and one thing to do.
//
// NOT THE SAME OBJECT TWICE (CLAUDE.md): what a sentence CLAIMS is read out of its own words here and held against the RECORDED engine numbers and lines with this file's own reading of the
// board (own captures, own count of the pieces, own winning chances) - never with takeLost, takeCommon or the app's fact sheet. What the slips had in common is counted from the sentences the
// review prints on those moves' own screens (E.reviewText), which is where a player would check it.
//  TC-RV85a PRECONDITION the 46 games are read as reviews and give 58 takes of two or three parts; none is empty.
//  TC-RV85b the first part names a move of that side with its number and stands whole in the two lines of the closed box on his phone (375 wide), laid out with the harness font's widths.
//  TC-RV85c the move of a game that was not won is the slip that cost that side the most winning chances, counted here from the recorded scores.
//  TC-RV85d what it says the move cost is what the recorded engine line shows: the pieces lost and the reply that takes them, the mate allowed and its length, the chance missed, the two pieces
//           a fork hits, and, where no piece is named, the score before and after in its words. Some take of each kind is read.
//  TC-RV85e the best moment of a game he won: his own move, no slip, and in the recorded scores he is three pawns or more ahead after it and never under a pawn and a half again. A game won on
//           time from a lost position claims no winning move.
//  TC-RV85f every count in the second part is right: as many of that side's slips say it on their own screens - the same move of theirs, the same better move, a mate allowed, a fork, a piece
//           that can be taken - or were made in that part of the game; two or more each time, or nothing is said.
//  TC-RV85g the third part is one thing to do and goes with the second (a fork: the Fork card), and names only what the app has: a card of Tactics or Strategy, Practice your mistakes with the
//           number of positions this game put there, a count on the summary.
//  TC-RV85h no two takes in a row read alike over his 40 games in the order he played them, no advice stands in more than a quarter of them, and the puzzle habit in none.
//  TC-RV85i the kinds of games, to the letter: won, lost, drawn, drawn by stalemate from both sides, pasted, clean, read part of the way, from the book alone, no engine lines.
//  ON SCREEN, his phone, 320x568 and sideways: TC-RV85j the closed box shows the first part and nothing of the others; TC-RV85k "more" shows every part on a line of its own, all of them inside
//  the box, and "less" folds it back; TC-RV85l no move is parted: its number, its piece and its square stand on one line; TC-RV85m at his size every first part of the 58 is whole in that box;
//  TC-RV85n zero app errors.
// CT_SRC=<path> reads another chess.jsx in the node lines (the control). CT_G565_NODE_ONLY=1 runs a to i alone.
const fs=require('fs');const L=require('../lib');const E=require('../engine-extract.js');const RV=require('../drive/review');const AG=require('../drive/audit-games');const HG=require('../drive/his-games');
console.log('565-coachs-take-leads-with-the-move-that-mattered: MEASURING chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5+' (node lines); bundle '+(process.env.CT_APP||'app.js')+' (screen lines)');
const parts=(rv,uc,les)=>{rv.summary.userColor=uc;return typeof E.takeParts==='function'?E.takeParts(rv,les):typeof E.coachTake==='function'?[E.coachTake(rv)]:['NO takeParts and no coachTake in this source'];};
// ── THIS FILE'S OWN READING ────────────────────────────────────────────────────────────────────────────────────
const VAL={p:1,n:3,b:3,r:5,q:9,k:0},PT={pawn:'p',knight:'n',bishop:'b',rook:'r',queen:'q',king:'k'},NUM={a:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10},TIMES={once:1,twice:2};
const SLIP=/^(Inaccuracy|Mistake|Blunder|Miss)$/,opp=(c)=>c==='w'?'b':'w',plain=(s)=>String(s||'').replace(/[+#]$/,'');
const chance=(cp)=>100/(1+Math.exp(-0.00368208*cp));   // Lichess's published curve, the share of the point a score is worth
const grade=(rv,i)=>E.effLabel(rv.analysis[i].cls,i,rv.summary.book)||'';
const moveNo=(rv,i)=>Math.floor((rv.plyBase+i)/2)+1,named=(rv,i)=>moveNo(rv,i)+(rv.positions[i].turn==='w'?'.':'...')+plain(rv.plies[i].san);
const sanOf=(g,u)=>{const m=E.uciToMove(g,u);return m?E.toSAN(g,m,E.applyMove(g.board,m)):'';};
const uciOf=(m)=>m?('abcdefgh'[m.fc]+(8-m.fr)+'abcdefgh'[m.tc]+(8-m.tr)+(m.promo?String(m.promo).toLowerCase():'')):'';
// an engine line played out from a board: every half move with its side and what it takes
function play(g,pv){const out=[];for(const u of pv||[]){const m=E.uciToMove(g,u);if(!m)break;const t=m.epCap?'p':(g.board[m.tr][m.tc]||{}).t||'';out.push({u,side:g.turn,san:sanOf(g,u),took:t,to:'abcdefgh'[m.tc]+(8-m.tr),promo:m.promo||''});g=E.makeMove(g,m);}return {moves:out,end:g};}
const same=(a,b)=>a===b||(/^[bn]$/.test(a)&&/^[bn]$/.test(b));
// two lists of pieces with like for like crossed out (a bishop and a knight are alike)
function cross(x,y){x=x.slice();y=y.slice();for(const eq of [(a,b)=>a===b,same])for(let i=x.length-1;i>=0;i--){const j=y.findIndex(t=>eq(t,x[i]));if(j>=0){y.splice(j,1);x.splice(i,1);}}return [x,y];}
const key=(l)=>l.map(t=>t==='b'?'n':t).sort().join('');const sum=(l)=>l.reduce((s,t)=>s+VAL[t],0);
// 'your queen', 'a rook for a knight', 'a knight and a pawn' as two lists: what went, and what came for it
function pieces(txt){const side=(s)=>s.split(/,? and |, /).flatMap(w=>{const m=/^(?:(?:your|their|White.s|Black.s|a|one|two|three|four) )(pawn|knight|bishop|rook|queen)s?$/.exec(w.trim());if(!m)return ['?'];const n=NUM[w.trim().split(' ')[0]]||1;return Array(n).fill(PT[m[1]]);});
  const [a,b]=txt.split(' for ');return {went:side(a),came:b?side(b):[]};}
// the material the side to move at g loses by taking on a square and being taken again, each side free to stop
function swap(g,r,c){const t=g.board[r][c];if(!t)return 0;const caps=E.getLegal(g).filter(m=>m.tr===r&&m.tc===c);if(!caps.length)return 0;const w=(m)=>VAL[g.board[m.fr][m.fc].t]||100;let m=caps[0];for(const x of caps)if(w(x)<w(m))m=x;return Math.max(0,VAL[t.t]-swap(E.makeMove(g,m),r,c));}
const sq=(s)=>[8-(+s[1]),'abcdefgh'.indexOf(s[0])];
function hits(b,r,c,y,x){const p=b[r][c];if(!p||(r===y&&c===x))return false;const dr=y-r,dc=x-c,ar=Math.abs(dr),ac=Math.abs(dc);if(p.t==='n')return ar*ac===2;if(p.t==='k')return Math.max(ar,ac)===1;if(p.t==='p')return ac===1&&dr===(p.c==='w'?-1:1);
  const di=ar===ac,st=!dr||!dc;if(p.t==='b'?!di:p.t==='r'?!st:!(di||st))return false;const sr=Math.sign(dr),sc=Math.sign(dc);for(let i=r+sr,j=c+sc;i!==y||j!==x;i+=sr,j+=sc)if(b[i][j])return false;return true;}
// the part of the game each move was made in, from the board's FEN text (as gate 564 reads it)
function partsOf(rv){let at=0;return rv.positions.map(p=>{let big=0;const out={w:0,b:0};E.toFEN(p).split(' ')[0].split('/').forEach((row,r)=>{let c=0;for(const ch of row){if(ch>='1'&&ch<='8'){c+=+ch;continue;}const s=ch===ch.toUpperCase()?'w':'b',t=ch.toLowerCase(),first=r===(s==='w'?7:0);
    if(t!=='p'&&t!=='k')big++;if(first&&((t==='n'&&(c===1||c===6))||(t==='b'&&(c===2||c===5))||(t==='k'&&c===4)))out[s]++;c++;}});at=Math.max(at,big<=6?2:(big>=11&&out.w>=1&&out.b>=1&&out.w+out.b>=3)?0:1);return at;});}
// ── WHAT THE FIRST PART CLAIMS, held against the recorded numbers. {kind, bad}: bad is '' when it is borne out ───────────────────────────────────────────
const strip=(m)=>String(m||'').replace(/^\d+\.+|^\.\.\./,'');   // '17.Qxa4' and '...Bxf4' as the move alone
function cost(rv,i,t){const M=rv.positions[i].turn,Ot=opp(M),sg=M==='w'?1:-1,pos=rv.positions[i],post=rv.positions[i+1],pre=rv.rec.eng[i],eng=rv.rec.eng[i+1],thr=rv.rec.thr[i]||null,a=rv.analysis[i],e0=sg*a.evalBefore,e1=sg*a.evalAfter;
  const nm=named(rv,i),no=(k,why)=>({kind:k,bad:why}),ok=(k)=>({kind:k,bad:''});if(t.indexOf(nm+' ')!==0)return no('name','it does not begin with '+nm);const s=t.slice(nm.length+1);let m;
  const first=eng&&eng.pv[0]?plain(sanOf(post,eng.pv[0])):'',next=rv.analysis[i+1]&&rv.analysis[i+1].bestMove?plain(sanOf(post,uciOf(rv.analysis[i+1].bestMove))):'',best=a.bestSan?plain(a.bestSan):'';const reply=(x)=>{const y=strip(x);return y===first||y===next;};
  if((m=/^allowed (?:mate in (\w+)|(a forced mate))(?:: (\S+))?\.$/.exec(s))){const am=eng&&eng.mate&&eng.mate.side===Ot?eng.mate.n:0;return !am?no('mate','the engine shows no mate after it'):m[1]&&NUM[m[1]]!==am?no('mate','the mate is in '+am):m[2]&&am<=5?no('mate','a mate in '+am+' is said without its length'):m[3]&&!reply(m[3])?no('mate',m[3]+' is not how it starts ('+first+')'):ok('mate');}
  if((m=/^allowed (\S+) mate\.$/.exec(s))){const u=E.getLegal(post).find(x=>plain(E.toSAN(post,x,E.applyMove(post.board,x)))===strip(m[1]));return u&&E.getStatus(E.makeMove(post,u))==='checkmate'?ok('mate'):no('mate',m[1]+' is not mate');}
  if((m=/^lost (.+?) (to|after) (\S+)\.$/.exec(s))||(m=/^lost (.+)\.$/.exec(s))){const want=pieces(m[1]),how=m[2]||'',by=m[3]||'';if(want.went.concat(want.came).includes('?'))return no('lost','the pieces could not be read');if(by&&!reply(by))return no('lost',by+' is not the reply ('+first+' or '+next+')');
    const c0=rv.plies[i].move.epCap?'p':(pos.board[rv.plies[i].move.tr][rv.plies[i].move.tc]||{}).t,lost=[],got=c0?[c0]:[],ln=play(post,eng?eng.pv:[]).moves;let hit=-1;const W=key(want.went),C=key(want.came);
    ln.forEach((x,k)=>{if(x.took)(x.side===Ot?lost:got).push(x.took);const [w,c]=cross(lost,got);if(hit<0&&key(w)===W&&key(c)===C&&!(ln[k+1]&&ln[k+1].took&&ln[k+1].to===x.to))hit=k;});
    if(hit<0)return no('lost','the engine line does not take that: '+ln.slice(0,8).map(x=>x.san).join(' '));if(how==='to'&&hit!==0)return no('lost','it goes later than the reply (half move '+hit+')');if(how==='after'&&hit===0)return no('lost','the reply itself takes it');
    const v=sum(want.went)-sum(want.came);let net=-(c0?VAL[c0]:0),last=0;for(let k=0;k<ln.length;k++){const x=ln[k];if(x.took){net+=(x.side===Ot?1:-1)*VAL[x.took];last=k;}if(k-last>=3)break;}return net>=v-1?ok('lost'):no('lost','the line keeps '+net+' of the '+v+' it names');}
  if((m=/^missed (?:mate in (\w+)|(a forced mate))(?:: (\S+))?\.$/.exec(s))||(m=/^missed (\S+) mate\.$/.exec(s))){const hm=pre&&pre.mate&&pre.mate.side===M?pre.mate.n:0;return !hm?no('missed','the engine shows no mate before it'):NUM[m[1]]&&NUM[m[1]]!==hm?no('missed','the mate was in '+hm):ok('missed');}
  if((m=/^missed (\S+?)(?:, winning (.+))?\.$/.exec(s))){const b=strip(m[1]);if(b!==best&&!(pre&&pre.pv[0]&&b===plain(sanOf(pos,pre.pv[0]))))return no('missed',b+' is not the better move ('+best+')');if(!m[2])return ok('missed');
    const want=pieces(m[2]),mv=E.getLegal(pos).find(x=>plain(E.toSAN(pos,x,E.applyMove(pos.board,x)))===b),took=mv?(mv.epCap?'p':(pos.board[mv.tr][mv.tc]||{}).t||''):'';
    if(want.went.length===1&&took&&same(want.went[0],took)&&!want.came.length&&VAL[took]-swap(E.makeMove(pos,mv),mv.tr,mv.tc)>=VAL[took]-1)return ok('missed');   // the better move takes it and keeps it
    const g=[],l=[];let hit=false;const ln=play(pos,pre?pre.pv:[]).moves;ln.forEach((x,k)=>{if(x.took)(x.side===M?g:l).push(x.took);const [w,c]=cross(g,l);if(key(w)===key(want.went)&&key(c)===key(want.came)&&!(ln[k+1]&&ln[k+1].took&&ln[k+1].to===x.to))hit=true;});return hit?ok('missed'):no('missed','the better line does not win '+m[2]);}
  if((m=/^allowed (\S+), forking (\w+) and (\w+)\.$/.exec(s))||(m=/^allowed (\S+), a fork\.$/.exec(s))){if(!reply(m[1]))return no('fork',m[1]+' is not the reply');const u=E.getLegal(post).find(x=>plain(E.toSAN(post,x,E.applyMove(post.board,x)))===strip(m[1]));const g=E.makeMove(post,u),two=[];
    for(let r=0;r<8;r++)for(let c=0;c<8;c++){const q=g.board[r][c];if(q&&q.c===M&&hits(g.board,u.tr,u.tc,r,c))two.push(q.t);}const need=m[2]?[PT[m[2]],PT[m[3]]]:[];return two.length>=2&&need.every((t,k)=>two.filter(x=>x===t).length>=need.filter(x=>x===t).length)?ok('fork'):no('fork','it attacks '+two.join(','));}
  if((m=/^allowed (\S+), threatening mate\.$/.exec(s)))return !reply(m[1])?no('threat',m[1]+' is not the reply'):thr&&thr.mate&&thr.mate.side===Ot?ok('threat'):no('threat','the engine shows no mate behind it');
  if((m=/^allowed (\S+), which hits (?:your|their|White.s|Black.s) (\w+)\.$/.exec(s))){if(!reply(m[1]))return no('threat',m[1]+' is not the reply');const u=E.getLegal(post).find(x=>plain(E.toSAN(post,x,E.applyMove(post.board,x)))===strip(m[1]));const g={...E.makeMove(post,u),turn:Ot,ep:null};const ln=play(g,thr?thr.pv:[]).moves;
    return ln.some(x=>x.side===Ot&&x.took&&same(x.took,PT[m[2]]))?ok('threat'):no('threat','what it threatens does not take a '+m[2]+': '+ln.slice(0,4).map(x=>x.san).join(' '));}
  if((m=/^allowed (\S+)\.$/.exec(s)))return reply(m[1])?ok('threat'):no('threat',m[1]+' is not the reply');
  // no piece named: the score before and after, from that side, in words
  const B={'let a winning game go.':[3,99,-3,1.5],'turned a winning game into a losing one.':[3,99,-99,-3],'threw a winning game away.':[3,99,-99,-3],'turned a good game into a losing one.':[1.5,3,-99,-1.5],'turned an even game into a losing one.':[-1.5,1.5,-99,-3],'made a hard game harder.':[-99,-1.5,-99,99]};
  const W=B[s]||(/^gave back much of (?:your|White.s|Black.s) lead\.$/.test(s)?[1.5,99,0.5,99]:/^(?:gave|threw) (?:your|White.s|Black.s) lead away\.$/.test(s)?[1.5,3,-99,0.5]:/^left (?:you|White|Black) losing\.$/.test(s)?[-1.5,1.5,-99,-3]:/^gave (?:them|White|Black) the better game\.$/.test(s)?[-1.5,1.5,-3,99]:null);
  if(!W)return no('words','not a sentence this file knows: "'+s+'"');const E1=0.0001;return e0>=W[0]-E1&&e0<=W[1]+E1&&e1>=W[2]-E1&&e1<=W[3]+E1?ok('words'):no('words','the score went '+e0.toFixed(1)+' to '+e1.toFixed(1));}
// ── WHAT THE SECOND PART COUNTS, counted again from what each slip's own screen says (the sentence and what stands behind its tap) and shows (the best chip) ────────────────
const esc=(x)=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function common(rv,side,uc,t){const no=(k,why)=>({kind:k,bad:why});const own=[];rv.analysis.forEach((a,i)=>{if(rv.positions[i].turn===side&&SLIP.test(grade(rv,i))){const x=AG.text(E,rv,i,uc);own.push({i,s:(x.line||'')+' '+(x.more||''),line:x.line||'',best:plain(rv.analysis[i].bestSan)});}});
  const cnt=(f)=>own.filter(f).length;let m;const n=(w)=>TIMES[w.toLowerCase()]||NUM[w.toLowerCase().split(' ')[0]]||(+w.split(' ')[0])||0;
  const says=(k,said,got,what)=>said===got&&got>=2?{kind:k,bad:'',n:got}:no(k,'it says '+said+' and '+got+' of its slips '+what);
  const T='(Once|Twice|(?:Three|Four|Five|Six|Seven|Eight|Nine|Ten|\\d+) times)',R=(x)=>new RegExp('^'+T+' '+x+'\\.$');
  if((m=R('(?:you|they|White|Black) left (\\S+) open(?:, (.+))?').exec(t))){const mv=strip(m[2]),there=new RegExp('(?:\\d+\\.|\\.\\.\\.)'+esc(mv)+'(?![\\w])'),got=own.filter(x=>there.test(x.s)&&x.best!==mv);const r=says('open',n(m[1]),got.length,'name '+mv);if(r.bad||!m[3])return r;
    const q=/^with mate on ([a-h][1-8])$/.exec(m[3]);if(q||m[3]==='with mate to follow')return got.every(x=>/\bmates?\b/.test(x.s))?r:no('open','not every one of them speaks of mate');
    const p=/^which takes (?:your|their|White.s|Black.s) (\w+)$/.exec(m[3]);if(!p)return no('open','not a tail this file knows: '+m[3]);const at=mv.slice(-2);   // the piece that stands on the square the move goes to
    return got.every(x=>{const g=rv.positions[x.i+1],rep=rv.analysis[x.i+1]&&rv.analysis[x.i+1].bestMove;const on=(b)=>{const [r,c]=sq(at);const y=b.board[r][c];return y&&y.c===side&&y.t===PT[p[1]];};return on(g)||(rep&&on(E.makeMove(g,rep)));})?r:no('open','no '+p[1]+' stands on '+at+' each time');}
  if((m=R('(?:your|their|White.s|Black.s) best move was (?:to (castle)|(\\S+?))').exec(t)))return says('pass',n(m[1]),cnt(x=>m[2]?/^O-O/.test(x.best):x.best===strip(m[3])),'have '+(m[2]||m[3])+' as their better move');
  const K=[['back','(?:your|their|White.s|Black.s) king was shut in on the back rank',x=>/\bmates?\b/.test(x.s)],['mate','(?:you|they|White|Black) allowed a forced mate',x=>/allows (?:mate|a forced mate)|\bmates? at once|could mate at once/.test(x.line)],
    ['greedy','(?:you|they|White|Black) took something that was guarded',x=>/can be taken straight back/.test(x.line)],['lead','(?:you|they|White|Black) (?:were|was) winning and let it go',x=>{const s=side==='w'?1:-1,a=rv.analysis[x.i];return s*a.evalBefore>=3&&s*a.evalAfter<1.5;}],
    ['hit','(?:you|they|White|Black) let (?:them|you|White|Black) threaten mate',x=>/threatening (?:mate|a forced mate)/.test(x.line)],['fork','(?:you|they|White|Black) ran into a fork',x=>/attacking .+ (?:and|at once)|two pieces at once/.test(x.line)],['left','(?:you|they|White|Black) left a piece where it could be taken',x=>/can be taken/.test(x.line)&&!/can be taken straight back/.test(x.line)],
    ['nomate','(?:you|they|White|Black) had a forced mate and played something else',x=>/missed (?:checkmate|a mate|a forced mate)/.test(x.line)],['take','(?:you|they|White|Black) could have taken something and did not',x=>/ could take /.test(x.line)],
    ['threat','(?:you|they|White|Black) did not stop what (?:they|you|White|Black) threatened',x=>/threatening /.test(x.line)],['guard','a piece of (?:yours|theirs|White.s|Black.s) had too few guards',x=>/short of defenders|both aim at|both .+s aim at|loses /.test(x.line)]];
  for(const [k,x,f] of K)if((m=R(x).exec(t)))return says(k,n(m[1]),cnt(f),'say so');
  if((m=R('(?:you|they|White|Black) let (?:them|you|White|Black) threaten (?:your|their|White.s|Black.s) (\\w+)').exec(t)))return says('hit',n(m[1]),cnt(x=>new RegExp('threatening .+, which wins (?:your|their|White.s|Black.s|an?) '+m[2]+'\\b').test(x.line)),'say so');
  if((m=/ came in (the opening|the middlegame|the endgame)\.$/.exec(t))){const at=['the opening','the middlegame','the endgame'].indexOf(m[1]),P=partsOf(rv),head=t.slice(0,m.index),O='(?:your|their|White.s|Black.s)',w='(mistakes and blunders|mistakes|blunders)';
    const q=new RegExp('^(?:(Both of) '+O+' '+w+'|All (\\w+) of '+O+' '+w+'|(\\w+) of '+O+' (\\w+) '+w+'|(?:Your|Their|White.s|Black.s) mistake and (?:your |their )?(blunder) both)$').exec(head);if(!q)return no('words','not a sentence this file knows: "'+t+'"');
    const bad=rv.analysis.map((a,i)=>i).filter(i=>rv.positions[i].turn===side&&/^(Mistake|Blunder)$/.test(grade(rv,i))),bl=bad.filter(i=>grade(rv,i)==='Blunder').length,there=bad.filter(i=>P[i]===at).length;
    const all=q[1]||q[8]?2:q[3]?NUM[q[3]]:NUM[q[6]],some=q[5]?NUM[q[5].toLowerCase()]:all,what=q[2]||q[4]||q[7]||'mistakes and blunders',right=!bl?'mistakes':bl===bad.length?'blunders':'mistakes and blunders';
    return all===bad.length&&some===there&&there>=2&&there*3>=all*2&&what===right?{kind:'part'+at,bad:'',n:there}:no('part'+at,'it says '+some+' of '+all+' '+what+' and the boards say '+there+' of '+bad.length+' '+right);}
  return no('words','not a sentence this file knows: "'+t+'"');}
// ── THE BEST MOMENT OF A GAME HE WON, held against the recorded scores ─────────────────────────────────────────
function best(rv,uc,t){const s=uc==='w'?1:-1,N=rv.plies.length,cp=rv.rec.cp,no=(k,why)=>({kind:k,bad:why});let m=/^(Their )?(\d+\.(?:\.\.)?\S+?)(?:, a brilliant move,)? (.+)\.$/.exec(t);if(!m)return no('words','not a sentence this file knows');
  const i=rv.plies.findIndex((p,k)=>named(rv,k)===m[2]);if(i<0)return no('name',m[2]+' was not played');const L=grade(rv,i),after=(k)=>s*cp[k+1],hold=(lo)=>{for(let k=i;k<N;k++)if(after(k)<lo*100-60)return false;return true;};   // half a pawn of play between the stored score and the one read past a forced reply (revPairs)
  if(m[1])return rv.positions[i].turn!==uc&&i===N-1&&SLIP.test(L)&&after(i)>=240&&m[3]==='gave you the game'?{kind:'theirs',bad:''}:no('theirs','it is no slip of theirs that ended the game');
  if(rv.positions[i].turn!==uc)return no('name','it is not his move');if(SLIP.test(L))return no('best','it is graded '+L);if(/a brilliant move/.test(t)!==(L==='Brilliant'))return no('best','it is graded '+L);
  if(m[3]==='was mate')return E.getStatus(rv.positions[i+1])==='checkmate'?{kind:'mate',bad:''}:no('mate','it does not mate');
  const e=rv.rec.eng[i+1],fm=e&&e.mate&&e.mate.side===uc?e.mate.n:0;let q;if((q=/^forced mate(?: in (\w+)| on the next move)?$/.exec(m[3])))return fm&&(q[1]?NUM[q[1]]===fm:/next move/.test(m[3])?fm===1:true)?{kind:'mate',bad:''}:no('mate','the engine shows '+(fm?'mate in '+fm:'no mate'));
  if(m[3]==='put you ahead for good')return after(i)>=90&&hold(0.5)?{kind:'ahead',bad:''}:no('ahead','he was not ahead to the end');
  if(!(after(i)>=240&&hold(1.5)))return no('best','the recorded score after it is '+(after(i)/100).toFixed(1)+(hold(1.5)?'':' and falls again'));
  if(m[3]==='won the game')return {kind:'best',bad:''};
  if((q=/^won (.+) and the game$/.exec(m[3]))){const want=pieces(q[1]);if(want.went.concat(want.came).includes('?'))return no('won','the pieces could not be read');const mv=rv.plies[i].move,c0=mv.epCap?'p':(rv.positions[i].board[mv.tr][mv.tc]||{}).t,got=c0?[c0]:[],lost=[];let hit=false;
    const ln=play(rv.positions[i+1],e?e.pv:[]).moves,at=()=>{const [w,c]=cross(got,lost);return key(w)===key(want.went)&&key(c)===key(want.came);};hit=at()&&!(ln[0]&&ln[0].took);ln.forEach((x,k)=>{if(x.took)(x.side===uc?got:lost).push(x.took);if(at()&&!(ln[k+1]&&ln[k+1].took&&ln[k+1].to===x.to))hit=true;});return hit?{kind:'won',bad:''}:no('won','the line does not win '+q[1]);}
  return no('words','not a sentence this file knows');}
// ── THE ADVICE THAT GOES WITH EACH KIND, and what each sentence sends him to ──────────────────────────────────
const CARDS=(()=>{const src=fs.readFileSync(E.SRC_PATH,'utf8'),cut=(n)=>{const i=src.indexOf('\nconst '+n+'=[');return i<0?'':src.slice(i,src.indexOf('\n];',i));},all=(t,k)=>[...t.matchAll(new RegExp(k+":'([^']+)'",'g'))].map(m=>m[1]);return {Tactics:all(cut('TACTICS'),'motif'),Strategy:all(cut('STRAT'),'title')};})();
const GOES={open:/every check and capture they have/,pass:/every check and capture you have|positions? from this game/,take:/every capture you have/,mate:/every check they have/,back:/Back-rank mate/,fork:/Fork/,greedy:/what can take back/,left:/Hanging piece/,nomate:/every check you have/,lead:/Trade pieces when you are ahead/,
  threat:/ask what it threatens/,hit:/look at what it attacks|King safety first/,castle:/Develop and castle early/,part0:/knights and bishops out first|lesson\.$/,part1:/positions? from this game|count below/,part2:/Endgames/};
const skeleton=(t)=>t.replace(/\d+\.(?:\.\.)?\s?|\.\.\./g,'').replace(/\b(?:O-O(?:-O)?|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](?:=[QRBN])?)(?![\w])/g,'M').replace(/\b\d+\b/g,'N').replace(/(your|their) (?:queen|rook|bishop|knight)/g,'$1 piece');
// the room of the closed box at 375 wide: the content column is 351, the box has a border of 1 and 12 and 4 of padding, the gap is 6 and the button is its word and 22
const F=require('../drive/lay-lines');const room=(()=>{try{const rest=351-2-16-6-(22+F.width('more \u25be',13,true));return {rest,first:rest-F.width("Coach's take",13,true)-6};}catch(e){return null;}})();
// ── a game set up here, with the grades and scores its half moves are given: [label, White's score after it] ────────────────────────────────
function made(pgn,uc,g,o){const txt='[White "A"]\n[Black "B"]\n'+pgn,st=E.pgnStart(txt),R=E.loadSANs(E.parsePGN(txt),st.game),H=E.parsePGNHeaders(txt);if(!R.ok)throw new Error('not read: '+pgn);let was=0;
  const an=R.plies.map((p,i)=>{const [L,ev]=g[i]||['Best',was],s=R.positions[i].turn==='w'?1:-1,a={cls:{label:L},loss:Math.max(0,s*(was-ev)*100),wdrop:SLIP.test(L)?Math.max(1,chance(s*was*100)-chance(s*ev*100)):0,evalBefore:was,evalAfter:ev,bestMove:(g[i]&&g[i][2])?E.getLegal(R.positions[i]).find(m=>plain(E.toSAN(R.positions[i],m,E.applyMove(R.positions[i].board,m)))===g[i][2]):p.move,bestSan:(g[i]&&g[i][2])||p.san};was=ev;return a;});
  return Object.assign({analysis:an,plies:R.plies,positions:R.positions,plyBase:st.plyBase||0,headers:H,summary:{userColor:uc,book:(o&&o.book)||0,w:{moves:9,counts:{}},b:{moves:9,counts:{}}}},o&&o.cut?{cut:o.cut}:{});}
const MADE=[   // the kinds the recorded games do not hold, to the letter: [what, the game, whose, its grades, more, the take]
  ['a clean win that ends in mate','[Result "1-0"]\n\n1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7# 1-0','w',[['Book',.3],['Book',.3],['Book',.2],['Book',.2],['Good',.1],['Blunder',99],['Best',99]],{book:4},['4.Qxf7 was mate.','No mistakes or blunders on your side.','Try a stronger opponent next.']],
  ['the same game from the side that was mated','[Result "1-0"]\n\n1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7# 1-0','b',[['Book',.3],['Book',.3],['Book',.2],['Book',.2],['Good',.1],['Blunder',99,'g6'],['Best',99]],{book:4},['3...Nf6 allowed 4.Qxf7 mate.','Tap the Blunder count below to see the better move on the board.']],
  ['a lost game with no slip','[Result "0-1"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. O-O Nf6 0-1','w',[['Book',.3],['Book',.3],['Book',.3],['Book',.3],['Book',.3],['Book',.3],['Good',.2],['Best',.2]],{book:6},['No mistakes or blunders on your side, but the game was still lost.','Start the review to see where it turned.']],
  ['a lost game with no slip that he resigned','[Result "0-1"]\n[CTEnded "You resigned"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. O-O Nf6 0-1','w',[['Book',.3],['Book',.3],['Book',.3],['Book',.3],['Book',.3],['Book',.3],['Good',.2],['Best',.2]],{book:6},['You resigned, yet none of your moves was a mistake or a blunder.','Start the review to see where it turned.']],
  ['a drawn game in which he had been winning','[Result "1/2-1/2"]\n[SetUp "1"]\n[FEN "8/5pk1/6p1/8/3P4/4K1P1/5P2/R7 w - - 0 41"]\n\n41. Ra5 Kf6 42. d5 Ke7 43. Kd4 Kd6 1/2-1/2','w',[['Best',4],['Best',4],['Blunder',.4,'Kd3'],['Best',.4],['Good',.3],['Best',.3]],{},['42.d5 let a winning game go.','Tap the Blunder count below to see the better move on the board.']],
  ['a won game read only part of the way','[Result "1-0"]\n\n1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 1-0','w',[['Book',.3],['Book',.3],['Book',.2],['Book',.2],['Good',.1],['Blunder',99]],{book:4,cut:{after:6}},['No mistakes or blunders in the moves that could be read.','Start the review to step through the game.']],
  ['a game from the book alone','[Result "1-0"]\n\n1. e4 e5 2. Nf3 Nc6 1-0','w',[['Book',.3],['Book',.3],['Book',.3],['Book',.3]],{book:4},['Nothing to score yet: the game never left the opening book.','Start the review to step through the game.']],
  ['a pasted game with no slip on either side','[Result "1/2-1/2"]\n\n1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. O-O Nf6 1/2-1/2',null,[['Book',.3],['Book',.3],['Book',.3],['Book',.3],['Book',.3],['Book',.3],['Good',.2],['Best',.2]],{book:6},['A clean game on both sides.','Start the review to step through the game.']],
  ['a review with no engine lines','[Result "0-1"]\n\n1. e4 e5 2. Nf3 Nc6 3. Nxe5 Nxe5 4. d4 Ng6 0-1','w',[['Book',.3],['Book',.3],['Book',.3],['Book',.3],['Blunder',-2.4,'Bb5'],['Best',-2.4],['Best',-2.2],['Best',-2.2]],{book:4},['3.Nxe5 lost a knight for a pawn to ...Nxe5.','Tap the Blunder count below to see the better move on the board.']],
];
