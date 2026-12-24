'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: no engine is used here (the page answers from the app's own move rules and the puzzles' own lines); ct_pool '3' keeps the review's workers off.
// gates/regress/613-in-your-head-the-moves-come-in-words.js - IN YOUR HEAD: THE BOARD STANDS STILL, THE MOVES COME IN WORDS, AND WHAT THE WORDS SAY IS TRUE. TC-PZ26a..z, US-R430.
//
// WHY [#557 PZ26, batch 18 B28; jobs/see-the-board-in-your-head-2026-12-24; his answer to question 313, 12:07pm ET Thu 24 Dec 2026: "yes, as drawn"]: a page of Puzzles where the pieces do not move. The
// white bubble says two moves, he follows them in his head and plays the next one by tapping the square the piece stands on now and the square it goes to. Its close: "(1) Every line used is replayed by a gate:
// the words lead to the position, the move asked for is legal there and is the puzzle's; (2) the board does not change until the answer, and a tap on a square that is empty on the board and full in his head
// works; (3) the steps open after ten right without a look, and stay open on another phone; (4) the bubble holds six lines at his size without covering the board, and at 320 by 568 the board keeps its full
// size; (5) pictures at his size, 375 by 667, 320 by 568, sideways and on an iPad; (6) his look in the gallery set."
// WHAT IT READS. The node blocks: the shipped functions and the puzzles out of chess.jsx (gates/engine-extract.js names the file and its md5; CT_SRC for a control). EVERY SENTENCE IS HELD TO THIS GATE'S OWN BOARD:
// it starts from the position he sees, plays the moves FROM THE WORDS ALONE with a few rules written here, and asks that board whether the sentence is true. None of the app's functions judge what the app says.
//  Block 'lines':
//  TC-PZ26a DENOMINATOR the library, the list of puzzles whose last move is clear, and how many lines each step has in use; the list is what the rule finds over the whole library, no puzzle more or less.
//  TC-PZ26b THE WORDS LEAD TO THE POSITION: every line in use, move by move: the man named stands on the first square, it can go to the second, "takes" is said where it takes and nowhere else, "check" where it is
//           check and nowhere else, and the last board is the one the answer is judged on.
//  TC-PZ26c THE MOVE ASKED FOR is legal there, is the puzzle's last, and is clear by this gate's own count: it mates, or it wins a piece and nothing else wins as much; the question asks for what it does.
//  TC-PZ26d the line that says why it works is true: the man that gives mate cannot be taken and the king has no square; nothing can take his piece, or what he won for it.
//  Block 'wrong', over every line in use (CT_G613_STEPS=2,3 takes some of the steps):
//  TC-PZ26e THE FIRST TAP, all 64 squares: a man of his is picked up and nothing is said; everywhere else the sentence is true of the board he should have in his head.
//  TC-PZ26f HIS MAN CANNOT GO THERE, every man of his and every square: the sentence is true.
//  TC-PZ26g A LEGAL MOVE THAT IS NOT THE ONE, every one of them: the sentence is true; and which moves are taken as right: the puzzle's own, one the puzzle calls as good, any mate where a mate is asked for - and why each of those works is true too.
//  TC-PZ26h each of these sentences names a square.
//  Block 'steps':
//  TC-PZ26i two moves ahead is open from the start; the next one opens at ten right without a look, not at nine, one step at a time.
//  TC-PZ26j the marks stand with the solved puzzles and are none of the Journey's: its count is the same with them and without.
//  TC-PZ26k two phones: what each found is put together by the account's rule for solved puzzles and by the move to a new address, so a step open on one is open on both.
//  THE PAGE (the bundle under test, CT_APP) - WRITTEN, NOT RUN YET. Its blocks are listed over page() below: TC-PZ26l..z.
// CT_G613_BLOCKS=lines,wrong,steps,page; CT_G613_GEOS=kunal761,app,se,w375h667,side,tablet; CT_G613_LIST=<step>:<from>:<how many> prints lines for a reader, with the sentences of some wrong answers, and tests nothing.
// CONTROLS: gates/pairs/jobs/see-the-board-in-your-head-2026-12-24.json (the words, in node) and ...--the-page.json (the page: none of its breaks has run).
// CONTROL-RECORD: 9608af51 2026-12-24 total=4 red=1 scope=env:CT_SRC=the-break,CT_G613_BLOCKS=wrong,CT_G613_STEPS=3 how=#557 PZ26 (batch 18, B28), in node on a copy of chess.jsx: breaks/613-any-check-is-taken-as-right.diff - TC-PZ26g red (moves that only give check are judged right, and their why is not true)
// CONTROL-RECORD: 07704d3b 2026-12-24 total=4 red=3 scope=env:CT_SRC=the-break,CT_G613_BLOCKS=wrong,CT_G613_STEPS=5,6 how=#557 PZ26 (batch 18, B28), in node on a copy of chess.jsx: breaks/613-a-man-that-was-taken-is-said-to-stand.diff - TC-PZ26e, f and g red (64 taps, 327 pairs and 4 moves of 40 lines get a sentence that is not true)
// CONTROL-RECORD: 9608af51 2026-12-24 total=3 red=2 scope=env:CT_SRC=the-break,CT_G613_BLOCKS=steps how=#557 PZ26 (batch 18, B28), in node on a copy of chess.jsx: breaks/613-the-next-step-opens-at-five.diff - TC-PZ26i and k red (nine right open three moves ahead)
// CONTROL-RECORD: 07704d3b 2026-12-24 total=4 red=3 scope=env:CT_SRC=the-break,CT_G613_BLOCKS=lines how=#557 PZ26 (batch 18, B28), in node on a copy of chess.jsx: breaks/613-a-check-is-not-said.diff - TC-PZ26b red (746 of 950 lines), and c and d, which say how many lines are left to judge
// CONTROL-RECORD: 07704d3b 2026-12-24 total=4 red=4 scope=env:CT_SRC=the-break,CT_G613_BLOCKS=lines how=#557 PZ26 (batch 18, B28), in node on a copy of chess.jsx: breaks/613-a-puzzle-with-no-clear-last-move-is-in-the-list.diff - TC-PZ26a red (g31 is one too many), and b, c and d for the line it has not
// The real code at 07704d3b: 11 of 11, 950 lines and 502524 sentences, 49 seconds on the shared machine.
const fs=require('fs');const L=require('../lib');const E=require('../engine-extract');
const BLOCKS=(process.env.CT_G613_BLOCKS||'lines,wrong,steps,page').split(',');const few=(l)=>l.length?': '+l.slice(0,4).join('; '):'';
const src=fs.readFileSync(E.SRC_PATH,'utf8'),lines=src.split('\n');
const PACK=(()=>{try{const i=lines.findIndex(l=>l.startsWith('const PUZZLES=[')),j=lines.findIndex(l=>l.startsWith('const PZ=PZ_CUR.concat('));return Function(lines.slice(i,j+1).join('\n')+';return PZ;')();}catch(e){return [];}})();
const STEPS=(process.env.CT_G613_STEPS||'').split(',').filter(Boolean).map(Number);

// ── this gate's own board: the men by their squares; id is the square a man stands on in the position he sees ──
const F='abcdefgh',NAME={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'},TYPE=Object.fromEntries(Object.entries(NAME).map(([k,v])=>[v,k])),VAL={p:1,n:3,b:3,r:5,q:9,k:100};
const SQ=[];for(const f of F)for(let r=1;r<=8;r++)SQ.push(f+r);
const read=(fen)=>{const B={};fen.split(' ')[0].split('/').forEach((row,i)=>{let c=0;for(const ch of row){if(/\d/.test(ch)){c+=+ch;continue;}const s=F[c]+(8-i);B[s]={c:ch<'a'?'w':'b',t:ch.toLowerCase(),id:s};c++;}});return B;};
const xy=(s)=>[F.indexOf(s[0]),+s[1]-1],other=(c)=>c==='w'?'b':'w';
const between=(a,b)=>{const [x0,y0]=xy(a),[x1,y1]=xy(b),dx=x1-x0,dy=y1-y0,n=Math.max(Math.abs(dx),Math.abs(dy));if(!n||(dx&&dy&&Math.abs(dx)!==Math.abs(dy)))return null;const o=[];for(let i=1;i<n;i++)o.push(F[x0+dx/n*i]+(y0+dy/n*i+1));return o;};
const aims=(B,a,b)=>{const p=B[a],[x0,y0]=xy(a),[x1,y1]=xy(b),dx=x1-x0,dy=y1-y0,ax=Math.abs(dx),ay=Math.abs(dy);if(p.t==='p')return ax===1&&dy===(p.c==='w'?1:-1);if(p.t==='n')return ax*ay===2;if(p.t==='k')return Math.max(ax,ay)===1;
  const str=!dx!==!dy,dia=ax===ay&&ax>0;return (p.t==='q'?str||dia:p.t==='r'?str:dia)&&between(a,b).every(s=>!B[s]);};
// the man on a can go to b by its own way of moving (castling and a pawn taken in passing apart)
const can=(B,a,b)=>{const p=B[a],x=B[b];if(!p||a===b||(x&&x.c===p.c))return false;if(p.t!=='p')return aims(B,a,b);const [x0,y0]=xy(a),[x1,y1]=xy(b),d=p.c==='w'?1:-1;if(x1!==x0)return aims(B,a,b)&&!!x;
  return !x&&(y1-y0===d||(y1-y0===2*d&&y0===(p.c==='w'?1:6)&&!B[between(a,b)[0]]));};
const kingOf=(B,c)=>Object.keys(B).find(s=>B[s].t==='k'&&B[s].c===c),checks=(B,c)=>{const k=kingOf(B,c);return Object.keys(B).filter(s=>B[s].c!==c&&aims(B,s,k));};   // the men that give check to the king of c
const after=(B,a,b)=>{const N={...B};N[b]={...B[a],t:B[a].t==='p'&&/[18]/.test(b[1])?'q':B[a].t};delete N[a];return N;};
const legal=(B,a,b)=>can(B,a,b)&&!checks(after(B,a,b),B[a].c).length;
const anyMove=(B,c)=>Object.keys(B).some(a=>B[a].c===c&&SQ.some(b=>legal(B,a,b)));
// what the side c wins by taking on q, both sides taking back there as long as it pays
const takes=(B,q,c)=>{let best=0;for(const a of Object.keys(B))if(B[a].c===c&&B[q]&&legal(B,a,q))best=Math.max(best,VAL[B[q].t]-takes(after(B,a,q),q,other(c)));return best;};
const gain=(B,a,b)=>B[b]?VAL[B[b].t]-takes(after(B,a,b),b,other(B[a].c)):0;
// a move in words, played on this board: '' when every word of it is right, else what is wrong. lost: where a man that is gone was taken
const TOLD=/^(White|Black): (?:(king|queen|rook|bishop|knight|pawn) ([a-h][1-8]) (to|takes) ([a-h][1-8])( in passing)?(?:, a new (queen|rook|bishop|knight))?|castles, king to ([gc][18]), rook to ([fd][18]))(, check)?$/;
function tell(B,lost,s){const m=TOLD.exec(s);if(!m)return 'no move in words: '+s;const c=m[1]==='White'?'w':'b',drop=(q)=>{if(B[q]){lost[B[q].id]=q;delete B[q];}};
  if(m[8]){const r=c==='w'?'1':'8',K=m[8][0]==='g',a='e'+r,h=(K?'h':'a')+r;if(m[8]!==(K?'g':'c')+r||m[9]!==(K?'f':'d')+r||!B[a]||B[a].t!=='k'||!B[h]||B[h].t!=='r'||between(a,h).some(q=>B[q]))return 'cannot castle: '+s;B[(K?'g':'c')+r]=B[a];B[(K?'f':'d')+r]=B[h];delete B[a];delete B[h];}
  else{const a=m[3],b=m[5],p=B[a];if(!p||p.c!==c||NAME[p.t]!==m[2])return 'no '+m[1]+' '+m[2]+' stands on '+a;
    if(m[6]){const q=b[0]+a[1];if(p.t!=='p'||B[b]||!B[q]||B[q].t!=='p'||B[q].c===c||!aims(B,a,b))return 'nothing to take in passing: '+s;drop(q);}else{if(!!B[b]!==(m[4]==='takes'))return (B[b]?'it takes and the words do not say so: ':'it takes nothing: ')+s;if(!can(B,a,b))return 'that man cannot go there: '+s;}
    if((p.t==='p'&&/[18]/.test(b[1]))!==!!m[7])return 'the last rank: '+s;drop(b);B[b]={...p,t:m[7]?TYPE[m[7]]:p.t};delete B[a];}
  if(checks(B,c).length)return 'his own king is left in check: '+s;if(!!checks(B,other(c)).length!==!!m[10])return (m[10]?'it is no check: ':'it is check and the words do not say so: ')+s;return '';}
const boardOf=(g)=>{const o=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=g.board[r][c];if(p)o.push(F[c]+(8-r)+p.c+p.t);}return o.sort().join(' ');},mine=(B)=>Object.keys(B).map(s=>s+B[s].c+B[s].t).sort().join(' ');

// ── what a sentence claims, asked of that board. X: {B0 the board he sees, B the one in his head, lost, me, a and b the squares he tapped, ask the move asked for}. '' when all of it is true ──
const M='(your|their) (new )?(king|queen|rook|bishop|knight|pawn)',S='([a-h][1-8])';
const RX={gone:new RegExp('^(?:Nothing stands on '+S+' now: )?'+M+' (?:went to '+S+'( and was taken there| and is a (?:queen|rook|bishop|knight) now)?|(was taken))(?:, and '+M+' stands on '+S+' now)?\\.$','i'),here:new RegExp('^'+M+' stands on '+S+'( now)?(?:, not on '+S+')?\\.$','i'),way:new RegExp('^'+M+' on '+S+' is in the way\\.$','i'),
  no:new RegExp('^'+M+' on '+S+' cannot go to '+S+'\\.$','i'),take:new RegExp('^'+M+' on '+S+' takes it\\.$','i'),mid:new RegExp('^'+M+' on '+S+' comes between\\.$','i'),not:new RegExp('^Not (king|queen|rook|bishop|knight|pawn) '+S+' (to|takes) '+S+'(?:, a new queen)?\\.$'),castle:/^Not castling\.$/};
function claims(X,text){const {B0,B,lost,me,a,b,ask}=X,B2=a&&b?after(B,a,b):null,th=other(me),is=(p,own,neu,t)=>!!p&&p.c===(own.toLowerCase()==='your'?me:th)&&NAME[p.t]===t&&!!neu===(B0[p.id].t!==p.t);let q=null,must=null;const bad=(w)=>w+' ("'+text+'")';
  const ss=text.split(/(?<=\.) (?=[A-Z])/);if(!ss.length||!text)return 'nothing is said';
  for(const s of ss){let m;
    if((m=RX.gone.exec(s))){const x=m[1]||m[11],was=B0[x];if(!was)return bad('no man stood on '+x);if(m[1]&&B[x])return bad('a man stands on '+x);
      if(was.c!==(m[2].toLowerCase()==='your'?me:th))return bad('whose man it was');const now=Object.keys(B).find(k=>B[k].id===x);
      if(m[7]){if(lost[x]!==x||NAME[was.t]!==m[4])return bad('it was not taken on '+x);}else if(m[6]===' and was taken there'){if(lost[x]!==m[5]||m[5]===x||NAME[was.t]!==m[4])return bad('it was not taken on '+m[5]);}else if(m[6]){if(now!==m[5]||was.t!=='p'||m[4]!=='pawn'||' and is a '+NAME[B[now].t]+' now'!==m[6])return bad('that is not what it became on '+m[5]);}else if(now!==m[5]||m[5]===x||!is(B[now],m[2],m[3],m[4]))return bad('it did not go to '+m[5]);
      if(m[11]&&!is(B[x],m[8],m[9],m[10]))return bad('that is not what stands on '+x+' now');q=x;continue;}
    if((m=RX.here.exec(s))){const p=B[m[4]];if(!is(p,m[1],m[2],m[3]))return bad('that is not what stands on '+m[4]);if(!!m[5]!==(p.id!==m[4]))return bad('whether it moved there');if(m[6]&&(p.id!==m[6]||m[6]===m[4]))return bad('it did not stand on '+m[6]);q=m[4];if(must&&!must.includes(q))return bad(q+' gives no check');must=null;continue;}
    if((m=/^It came there from ([a-h][1-8])\.$/.exec(s))){if(!q||!B[q]||B[q].id!==m[1]||m[1]===q)return bad('it did not come from '+m[1]);continue;}
    if((m=/^Nothing stands on ([a-h][1-8])\.$/.exec(s))){if(B[m[1]]||B0[m[1]])return bad('something stands there');q=m[1];continue;}
    if(s==='Tap the square your piece stands on now.'||s==='Tap one of your own.'){if(b||(B[a]&&B[a].c===me))return bad('a man of his stands there');continue;}
    if(s==='Your king is in check.'){must=checks(B,me);if(!must.length)return bad('it is not');continue;}
    if(s==='Then your king is in check.'){must=can(B,a,b)?checks(B2,me):[];if(!must.length||checks(B,me).length)return bad('it is not');continue;}
    if((m=RX.way.exec(s))){const path=between(a,b),first=path&&path.concat(b).find(k=>B[k]);if(first!==m[4]||!is(B[first],m[1],m[2],m[3]))return bad(m[4]+' is not the first man in the way');if(B[a].t==='n'||B[a].t==='k')return bad('nothing stands in the way of that man');q=m[4];continue;}
    if((m=/^A pawn goes there only to take, and nothing stands on ([a-h][1-8])\.$/.exec(s))){if(m[1]!==b||B[a].t!=='p'||!aims(B,a,b)||B[b])return bad('that is not so');q=b;continue;}
    if((m=RX.no.exec(s))){if(m[4]!==a||m[5]!==b||!is(B[a],m[1],m[2],m[3])||can(B,a,b))return bad('it can');q=a;continue;}
    if((m=RX.not.exec(s))){if(m[2]!==a||m[4]!==b||NAME[B[a].t]!==m[1]||(m[3]==='takes')!==!!(B[b]||(B[a].t==='p'&&a[0]!==b[0])))return bad('that is not the move he made');q=b;continue;}
    if((m=RX.castle.exec(s))){if(B[a].t!=='k'||Math.abs(xy(a)[0]-xy(b)[0])!==2)return bad('he did not castle');q=b;continue;}
    if(s==='That is stalemate, a draw.'){if(checks(B2,th).length||anyMove(B2,th))return bad('it is not');continue;}
    if((m=RX.take.exec(s))){if(!is(B2[m[4]],m[1],m[2],m[3])||!legal(B2,m[4],b))return bad(m[4]+' cannot take there');q=m[4];continue;}
    if(s==='It is not check.'){if(checks(B2,th).length)return bad('it is');continue;}
    if((m=/^Their king goes to ([a-h][1-8])\.$/.exec(s))){if(!checks(B2,th).length||!legal(B2,kingOf(B2,th),m[1]))return bad('it cannot');q=m[1];continue;}
    if((m=RX.mid.exec(s))){const cs=checks(B2,th),w=cs.length===1?between(cs[0],kingOf(B2,th))||[]:[];if(!is(B2[m[4]],m[1],m[2],m[3])||!w.some(k=>legal(B2,m[4],k)))return bad('it cannot');q=m[4];continue;}
    if((m=/^It does not win (a|the) (\w+)\.$/.exec(s))){if(B[b]&&NAME[B[b].t]===m[2])return bad('it takes one');continue;}
    if(s==='There is more to win.'){if(!(gain(B,ask[0],ask[1])>gain(B,a,b)))return bad('there is not');continue;}
    return bad('a sentence this gate does not know: '+s);}
  return must?bad('who gives the check is not said'):'';}

// ── the lines in use, each with this gate's own two boards ──
const uci=(m)=>[F[m.fc]+(8-m.fr),F[m.tc]+(8-m.tr)],TOP=E.HEAD_TOP||0;
const useOf=(n)=>{const o=[];for(const p of E.headList(n,PACK)){const H=E.headLine(p,n);if(!H){o.push({p,n,H:null,err:'no line'});continue;}const fen=E.toFEN(H.g0),B0=read(fen),B=read(fen),lost={};let err='';const told=E.headTold(H);for(const s of told){err=err||tell(B,lost,s);}o.push({p,n,H,told,B0,B,lost,err,me:H.me,ask:uci(H.m)});}return o;};
let USE=null;const use=()=>USE||(USE=Array.from({length:Math.max(0,TOP-1)},(_,i)=>i+2).filter(n=>!STEPS.length||STEPS.includes(n)).map(useOf));
const at=(x)=>x.p.id+' at '+x.n;

// the line that says why a right move works, asked of this gate's board after it (B2)
function whyTrue(B,B2,th,b,mate,s){let m;const no=(k)=>!Object.keys(B2).some(z=>B2[z].c===th&&legal(B2,z,k)),stuck=()=>{const k=kingOf(B2,th);return !SQ.some(z=>legal(B2,k,z));};
  if(s==='Two pieces give check at once, and the king has no square.')return mate&&checks(B2,th).length>1&&stuck();if((m=/^The (\w+) on ([a-h][1-8]) cannot be taken and the king has no square\.$/.exec(s)))return mate&&checks(B2,th).join()===m[2]&&NAME[B2[m[2]].t]===m[1]&&no(m[2])&&stuck();
  if((m=/^Nothing can take your (\w+) on ([a-h][1-8])\.$/.exec(s)))return !mate&&m[2]===b&&!!B[b]&&NAME[B2[b].t]===m[1]&&no(b);if((m=/^If they take back, you have won a (\w+) for a (\w+)\.$/.exec(s)))return !mate&&!no(b)&&!!B[b]&&NAME[B[b].t]===m[1]&&NAME[B2[b].t]===m[2]&&VAL[B[b].t]-VAL[B2[b].t]>=2;
  if((m=/^If they take back on ([a-h][1-8]), you take again\.$/.exec(s))){const by=Object.keys(B2).filter(z=>B2[z].c===th&&legal(B2,z,b));return !mate&&m[1]===b&&by.length>0&&by.every(z=>{const B4=after(B2,z,b);return Object.keys(B4).some(w=>B4[w].c!==th&&legal(B4,w,b));});}return false;}
function linesBlock(){
  L.note('source: '+E.SRC_PATH+'  md5 '+E.SOURCE_MD5);
  const found=PACK.filter(p=>p.sol.length>1&&E.headLine(p,2)).map(p=>p.id),have=E.HEAD_PZ||[],miss=found.filter(id=>!have.includes(id)),over=have.filter((id,i)=>!found.includes(id)||have.indexOf(id)!==i);
  const U=use(),all=[].concat(...U),cnt=U.map(u=>u[0]?u[0].n+' ahead: '+u.length:'none');
  L.say(PACK.length>=800&&found.length>=300&&miss.length===0&&over.length===0&&U.length>=2&&U.every(u=>u.length>=20&&u.length%10===0),'TC-PZ26a DENOMINATOR '+PACK.length+' puzzles, '+found.length+' of them with a clear last move after two moves or more, all in the list ('+miss.length+' missing'+few(miss)+', '+over.length+' too many'+few(over)+'); lines in use by step - '+cnt.join(', '),{found:found.length,have:have.length});
  const w=all.filter(x=>x.err||mine(x.B)!==boardOf(x.H.g));
  L.say(all.length>=100&&w.length===0,'TC-PZ26b the words of every line lead to its position: '+all.length+' lines, '+all.reduce((s,x)=>s+(x.told||[]).length,0)+' moves, played from the words alone on this gate\'s own board ('+w.length+' do not'+few(w.map(x=>at(x)+' '+(x.err||'another board')))+')',w.length);
  const c=[],y=[];let mates=0,wins=0,read1=0;for(const x of all){if(!x.H||x.err)continue;read1++;   /* a line whose words are wrong is TC-PZ26b's and has no board to ask */
      const [a,b]=x.ask,th=other(x.me),B2=after(x.B,a,b),mate=checks(B2,th).length>0&&!anyMove(B2,th),q=E.headAsk(x.H),last=x.p.sol[x.p.sol.length-1],san=E.toSAN(x.H.g,x.H.m,E.applyMove(x.H.g.board,x.H.m)),clean=(s)=>s.replace(/[+#]/g,'');
      if(!legal(x.B,a,b)||clean(san)!==clean(last)){c.push(at(x)+' '+a+b+' is not legal, or is not '+last);continue;}
      if(mate){mates++;if(!/play the mate\.$/.test(q))c.push(at(x)+' asks "'+q+'"');}
      else{wins++;const v=gain(x.B,a,b),t=x.B[b],same=Object.keys(x.B).filter(s=>x.B[s].c===x.me).some(s=>SQ.some(k=>x.B[k]&&!(s===a&&k===b)&&legal(x.B,s,k)&&gain(x.B,s,k)>=v&&!((x.p.also||{})[x.p.sol.length-1]||[]).length)),n=Object.keys(x.B).filter(s=>x.B[s].c===th&&t&&x.B[s].t===t.t).length;
        if(!t||t.t==='p'||v<2||same)c.push(at(x)+' '+a+b+' wins '+v+(same?', and another move as much':''));else if(!q.endsWith('win '+(n>1?'a ':'the ')+NAME[t.t]+'.'))c.push(at(x)+' asks "'+q+'"');}
      if(/^You are Black\. /.test(q)!==(x.me==='b'))c.push(at(x)+' does not say whose side he has: "'+q+'"');
      const s=E.headWhy(x.H,x.H.m);if(!whyTrue(x.B,B2,th,b,mate,s))y.push(at(x)+' "'+s+'"');}
  L.say(read1===all.length&&all.length>=100&&mates>=20&&wins>=20&&c.length===0,'TC-PZ26c the move asked for is legal there, is the puzzle\'s last one and is clear: '+mates+' mate, '+wins+' win a piece that no other move wins, and the question asks for that ('+c.length+' do not'+few(c)+')',c.length);
  L.say(read1===all.length&&all.length>=100&&y.length===0,'TC-PZ26d the line that says why it works is true of the board after it, on '+read1+' of '+all.length+' ('+y.length+' are not'+few(y)+')',y.length);}

function wrongBlock(){const all=[].concat(...use()).filter(x=>x.H&&!x.err);const T=[],C=[],N=[],R=[],Q=[];let nt=0,nc=0,nn=0,nr=0,ns=0;
  for(const x of all){const X={B0:x.B0,B:x.B,lost:x.lost,me:x.me,ask:x.ask},own=(s)=>!!x.B[s]&&x.B[s].c===x.me,sq=(o)=>/[a-h][1-8]/.test(o.txt)&&SQ.includes(o.sq);
    for(const s of SQ){if(own(s))continue;nt++;const o=E.headTapSay(x.H,s),e=claims({...X,a:s},o.txt);if(e)T.push(at(x)+' '+s+': '+e);if(!sq(o))Q.push(at(x)+' '+o.txt);}
    const leg=E.getLegal(x.H.g),by=new Set(leg.map(m=>uci(m).join('')));
    for(const a of SQ.filter(own))for(const b of SQ){if(a===b||own(b))continue;if(by.has(a+b))continue;nc++;const o=E.headCantSay(x.H,a,b),e=claims({...X,a,b},o.txt);if(e)C.push(at(x)+' '+a+b+': '+e);if(!sq(o))Q.push(at(x)+' '+o.txt);}
    const seen=new Set();for(const m of leg){const [a,b]=uci(m),k=a+b;if(seen.has(k)||(m.promo&&m.promo!=='q'))continue;seen.add(k);const B2=after(x.B,a,b),th=other(x.me),mate=checks(B2,th).length>0&&!anyMove(B2,th),is=E.headOk(x.H,m),want=k===x.ask.join('')||mate||(x.H.kind!=='mate'&&((x.p.also||{})[x.p.sol.length-1]||[]).map(s=>s.replace(/[+#]/g,'')).includes(E.toSAN(x.H.g,m,E.applyMove(x.H.g.board,m)).replace(/[+#]/g,'')));
      if(is!==want)R.push(at(x)+' '+k+(is?' is taken as right':' is not taken as right'));if(is){nr++;const s=E.headWhy(x.H,m);if(!whyTrue(x.B,B2,th,b,mate,s))N.push(at(x)+' '+k+' is right, and why: "'+s+'"');continue;}nn++;const o=E.headNotSay(x.H,m),e=claims({...X,a,b},o.txt);if(e)N.push(at(x)+' '+k+': '+e);if(!sq(o))Q.push(at(x)+' '+o.txt);}}
  ns=nt+nc+nn;
  L.say(all.length>=20&&nt>=1000&&T.length===0,'TC-PZ26e the first tap on a square where no man of his stands now: '+nt+' taps over '+all.length+' lines, every sentence true of the board he should have in his head ('+T.length+' are not'+few(T)+')',T.length);
  L.say(all.length>=20&&nc>=5000&&C.length===0,'TC-PZ26f a man of his that cannot go there: '+nc+' pairs of squares, every sentence true ('+C.length+' are not'+few(C)+')',C.length);
  L.say(all.length>=20&&nn>=500&&nr>=all.length&&N.length===0&&R.length===0,'TC-PZ26g a legal move that is not the one: '+nn+' moves, every sentence true ('+N.length+' are not'+few(N)+'); '+nr+' moves are taken as right, the ones that are ('+R.length+' judged wrongly'+few(R)+')',{N:N.length,R:R.length});
  L.say(ns>=5000&&Q.length===0,'TC-PZ26h each of the '+ns+' sentences names a square ('+Q.length+' do not'+few(Q)+')',Q.length);}

function stepsBlock(){const ids=(n,k)=>E.headList(n,PACK).slice(0,k).map(p=>E.headKey(n,p.id)),map=(l)=>Object.fromEntries(l.map(k=>[k,1]));
  const o0=E.headOpen({}),o9=E.headOpen(map(ids(2,9))),o10=E.headOpen(map(ids(2,10))),skip=E.headOpen(map(ids(3,10))),both=E.headOpen(map([...ids(2,10),...ids(3,10)])),junk=E.headOpen(map(['g0','t3','h2','h2x9','h2g','xh2g1',...ids(2,9)]));
  let all={};for(let n=2;n<=TOP;n++)Object.assign(all,map(ids(n,10)));
  L.say(o0===2&&o9===2&&o10===3&&skip===2&&both===4&&junk===2&&E.headOpen(all)===TOP&&TOP>=3,'TC-PZ26i two moves ahead is open from the start ('+o0+'), nine right leave it there ('+o9+'), ten open three ('+o10+'), ten at three count only once two is done ('+skip+', then '+both+'), other marks count for nothing ('+junk+'), and it goes up to '+E.headOpen(all),{o0,o9,o10,skip,both,junk});
  const grab=(k)=>{const i=src.indexOf('\nconst '+k+'=');return i<0?null:Function('return '+src.slice(i+8+k.length,src.indexOf(';',i+8)))();};const tot=grab('pzTotalSolved'),solved=map(['g0','g7','c2','t3']);
  L.say(!!tot&&tot(solved)===3&&tot({...solved,...all})===3,'TC-PZ26j the Journey\'s count is the same with the marks and without: '+(tot?tot(solved)+' and '+tot({...solved,...all}):'NOT FOUND'),null);
  const A=map(ids(2,14).slice(0,6)),Z=map(ids(2,14).slice(4)),J=(o)=>JSON.stringify({solved:o,streak:1,streakAt:1,best:1,xp:5,online:0,onlineIds:{}});let mv=null;try{mv=JSON.parse(E.MOVE_JOIN['chesstrainer.progress.v1'](J(A),J(Z))).solved;}catch(e){}
  const un=(()=>{const i=src.indexOf('const pzIn=(cp)=>'),j=src.indexOf('const un=',i),k=src.indexOf('return o||m;};',j);try{return Function(src.slice(j,k+'return o||m;};'.length)+'return un;')();}catch(e){return null;}})(),ac=un?un(A,Z):null;
  L.say(E.headOpen(A)===2&&E.headFound(A,2)===6&&!!mv&&E.headFound(mv,2)===14&&E.headOpen(mv)===3&&!!ac&&E.headFound(ac,2)===14&&E.headOpen(ac)===3,'TC-PZ26k two phones, six found here and ten there with two of them the same: together '+(ac?E.headFound(ac,2):'NOT READ')+' by the account\'s rule and '+(mv?E.headFound(mv,2):'NOT READ')+' on moving to a new address, and three moves ahead is open on both',null);}

// ── THE PAGE [WRITTEN 24 Dec 2026, NOT RUN: no test runs in a browser before the last job of the day is built; the page was looked at once, claude/agents/shots/557-PZ26-in-your-head-375x761.png] ──
//  Block 'page', at his phone in a browser and from its Home Screen icon (app: the top bar stands lowest there and the bubble has its least room), 320x568, 375x667, sideways and on an upright iPad (CT_G613_PARTS=door,look,six,play,wrong,show,steps,cloud,day,leave takes some of the parts; the parts after 'six' run at the first size only):
//  door  TC-PZ26l with nineteen puzzles solved the Puzzles page has no row "In your head", with twenty it has: under the tiles, 44 tall or more, its words whole; a tap opens the page.
//  look  TC-PZ26m the page: Back, its name and the menu on one row; THE BOARD IS FULL (as wide as an upright screen, as tall as a sideways one) and whole on the screen; the bubble lies on none of its squares; one row
//        of three boxes, 44 tall or more, stands whole under it, and nothing scrolls. TC-PZ26n the bubble's words are this line's own, one move a line, and the last line asks for the move.
//  six   TC-PZ26o SIX LINES: at four moves ahead the sentence, the four moves and the question all stand in the bubble with nothing to scroll and the board in the same place; at six the six moves and the question do at his size.
//  play  TC-PZ26p THE BOARD DOES NOT CHANGE UNTIL THE ANSWER: a tap on e8, empty on the board, frames it, a tap on f8 frames that too and the bubble names both; the men on the board are the same all the while.
//        TC-PZ26q then the moves run and the board stands as it does after his move, the bubble says "Right, checkmate." and why, and that three moves ahead come after ten; Again puts the first board back; Next goes on to the next of ten.
//  wrong TC-PZ26r a tap on e1, where the rook stood: the bubble names the square and where the rook went, the moves can still be read, the board is the same; and a legal wrong move is named with the reason.
//  show  TC-PZ26s Show me plays the moves; a right answer after it says it does not count toward the ten, and nothing is kept of it; pressed again it lights the two squares of the answer.
//  steps TC-PZ26t with nine right at two moves ahead the count box is no button; the tenth opens three moves ahead and says so, Next leads there, and a new start of the app stands there; the count box opens the list of steps,
//        the open ones can be chosen and the closed ones say when they open.
//  cloud TC-PZ26u ANOTHER PHONE: a phone that was never used here signs in to an account with ten right at two: the page opens at three moves ahead.
//  day   TC-PZ26v a line found is one of the day's two puzzles, the same line again the same day is none; the points, the streak of puzzles and the count of the Journey do not move.
//  leave TC-PZ26w the arrow and the browser's Back lead to the Puzzles page, and the page opens again at the first line not found.
//  TC-PZ26z zero app errors.
const GEO=(process.env.CT_G613_GEOS||'kunal761,app,se,w375h667,side,tablet').split(',').map(k=>({k,geo:{side:'w761h375',tablet:'w820h1180'}[k]||k})),PARTS=(process.env.CT_G613_PARTS||'door,look,six,play,wrong,show,steps,cloud,day,leave').split(','),part=(k)=>PARTS.includes(k);
const PAGE=()=>{const r1=(v)=>Math.round(v*10)/10,bx=(e)=>{if(!e)return null;const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};},ct=(k)=>document.querySelector('[data-ct="'+k+'"]'),tx=(e)=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null;
  const B=ct('head-board'),cells=B?[...B.children]:[],t=ct('head-say-txt'),on=(e)=>{const q=e.getBoundingClientRect(),h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===e||e.contains(h));},men={};for(const c of cells){const i=c.querySelector('img');if(i)men[c.getAttribute('data-sq')]=i.getAttribute('src');}
  const btn=(k)=>{const e=ct(k);return e?{...bx(e),tag:e.tagName,dis:!!e.disabled,on:on(e),t:tx(e),cut:[...e.querySelectorAll('span')].some(x=>x.scrollWidth>x.clientWidth+1&&getComputedStyle(x).overflowX!=='visible')||e.scrollWidth>e.clientWidth+1}:null;},R=document.getElementById('root');
  return {title:tx(document.querySelector('[data-ct="head-bar"] [data-ct="top-title"]')),bar:bx(ct('head-bar')),back:btn('head-back'),menu:btn('head-menu'),say:bx(ct('head-say')),board:bx(B),n:cells.length,free:cells.filter(on).length,men,frames:cells.filter(c=>c.getAttribute('data-frame')).map(c=>c.getAttribute('data-sq')),lit:cells.filter(c=>c.getAttribute('data-lit')).map(c=>c.getAttribute('data-sq')),
    head:tx(ct('head-say-head')),moves:[...document.querySelectorAll('[data-ct="head-move"]')].map(tx),stay:tx(ct('head-stay')),ask:tx(ct('head-ask')),bad:tx(ct('head-bad')),why:tx(ct('head-why')),news:tx(ct('head-news')),txt:t?{sh:t.scrollHeight,ch:t.clientHeight,small:Math.min(...[...t.querySelectorAll('div')].map(e=>parseFloat(getComputedStyle(e).fontSize)))}:null,oneLine:[...document.querySelectorAll('[data-ct="head-move"]')].every(e=>{const x=document.createRange();x.selectNodeContents(e);return new Set([...x.getClientRects()].map(q=>Math.round(q.top))).size===1;}),
    show:btn('head-show'),again:btn('head-again'),count:btn('head-count'),next:btn('head-next'),row:bx(ct('head-row')),rows:[...document.querySelectorAll('[data-ct="head-pick-row"]')].map(e=>({t:tx(e),dis:e.disabled,h:r1(e.getBoundingClientRect().height)})),door:(()=>{const e=ct('pz-head'),m=ct('pz-modes');return e?{...btn('pz-head'),under:!!m&&e.getBoundingClientRect().top>=m.getBoundingClientRect().bottom}:null;})(),journey:!!ct('pz-journey'),
    vw:innerWidth,vh:innerHeight,scroll:R?R.scrollHeight-R.clientHeight:null,store:localStorage.getItem('chesstrainer.progress.v1'),day:localStorage.getItem('ct_daily3')};};
async function page(){const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),J=JSON.stringify,TC='TC-PZ26';const twenty=PACK.slice(0,20).map(p=>p.id),marks=(n,k)=>E.headList(n,PACK).slice(0,k).map(p=>E.headKey(n,p.id));
  const store=(l,o)=>Object.assign({ct_pool:'3',ct_bril_reset_v1:'1',ct_demodone:'1','chesstrainer.progress.v1':{solved:Object.fromEntries(l.map(k=>[k,1])),streak:4,streakAt:1791000000000,best:6,xp:900,online:0,onlineIds:{}}},o||{});
  const start=async(G,l,o,pre)=>{const b=await L.launch(G.k==='app'?L.geoOpts({...L.HOME_SCREEN_APP,name:'g613-app',store:{...store(l,o),...L.HOME_SCREEN_APP.store}}):{geo:G.geo,name:'g613-'+G.k,store:store(l,o)});if(pre)await pre(b);await b.open();return b;};
  const rd=(b)=>b.page.evaluate(PAGE),tap=async(b,k,ms)=>{const e=b.page.locator('[data-ct="'+k+'"]').last();await e.waitFor({state:'visible',timeout:8000});await e.scrollIntoViewIfNeeded();const q=await e.boundingBox();await b.page.mouse.click(q.x+q.width/2,q.y+q.height/2);await b.settle(ms==null?500:ms);};
  const sq=async(b,s,ms)=>{const q=await b.page.locator('[data-ct="head-board"] [data-sq="'+s+'"]').boundingBox();await b.page.mouse.click(q.x+q.width/2,q.y+q.height/2);await b.settle(ms==null?500:ms);},enter=async(b)=>{await b.tile('Puzzles');await b.settle(600);await tap(b,'pz-head',800);};
  const until=async(b,f,ms)=>{const t0=Date.now();while(Date.now()-t0<(ms||12000)){const m=await rd(b);if(f(m))return m;await b.page.waitForTimeout(150);}return rd(b);},done=(m)=>!!m.again,G0=GEO[0];
  const G_0=PACK.find(p=>p.id==='g0'),H=E.headLine(G_0,2),told=E.headTold(H),FIRST=['h2c6'];   // g0, his picture's own board, is the second line of the first ten; with the one before it found the page opens on it
  const go=async(P,G,l,o,f,pre)=>{let b=null,err=null;try{b=await start(G,l,o,pre);await f(b);}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,220);}L.say(!err&&!!b&&b.errs.length===0,P+TC+'z zero app errors'+(err?' ('+err+')':''),b&&b.errs.slice(0,3));if(b)await b.close().catch(()=>{});};
  const at0=(m)=>!!m&&J(Object.keys(m.men).sort())===J(Object.keys(read(E.toFEN(H.g0))).sort());
  if(part('door'))for(const G of GEO.filter(g=>g.k==='kunal761'||g.k==='se')){const P=G.k+' door: ';
    await go(P,G,twenty.slice(0,19),null,async(b)=>{await b.tile('Puzzles');await b.settle(700);const m=await rd(b);L.say(m.journey&&!m.door,P+TC+'l with nineteen puzzles solved the Puzzles page is up and has no such row',m.door);});
    await go(P,G,twenty,null,async(b)=>{await b.tile('Puzzles');await b.settle(700);await b.page.locator('[data-ct="pz-head"]').scrollIntoViewIfNeeded().catch(()=>{});const m=await rd(b),d=m.door;L.say(!!d&&d.tag==='BUTTON'&&d.under&&d.h>=44&&d.on&&!d.cut&&/In your head/.test(d.t||''),P+TC+'l with twenty it stands under the tiles, '+(d?d.h+' tall, "'+d.t+'"':'NOT THERE'),d);await tap(b,'pz-head',800);const q=await rd(b);L.say(q.title==='In your head'&&q.n===64,P+TC+'l a tap on it opens the page ("'+q.title+'")',null);});}
  for(const G of GEO){const P=G.k+': ',side=G.k==='side';
    if(part('look'))await go(P,G,[...twenty,...FIRST],null,async(b)=>{await enter(b);const m=await rd(b),w=side?m.vh:m.vw;await b.shot('557-pz26-'+G.k);
      const whole=(e)=>!!e&&e.on&&!e.cut&&e.h>=44&&e.w>=44&&e.l>=0&&e.r<=m.vw+0.5&&e.b<=m.vh+0.5;
      L.say(m.n===64&&Math.abs(m.board.w-w)<=1.5&&Math.abs(m.board.h-m.board.w)<=1&&m.board.l>=-0.5&&m.board.r<=m.vw+0.5&&m.board.t>=-0.5&&m.board.b<=m.vh+0.5&&m.free===64,P+TC+'m the board is full, '+m.board.w+' of '+w+', whole on the screen, and the bubble lies on none of its squares ('+m.free+' of 64 free)',{board:m.board,say:m.say});
      L.say(m.title==='In your head'&&whole(m.back)&&whole(m.menu)&&whole(m.show)&&whole(m.next)&&!!m.count&&!m.count.cut&&m.count.h>=44&&m.show.t==='Show me'&&m.next.t==='Next'&&m.count.t==='2 of 10 2 moves ahead'&&m.scroll<=0,P+TC+'m Back, the name and the menu; "'+[m.show,m.count,m.next].map(e=>e?e.t:'NOT THERE').join('" "')+'", each whole and 44 or more; nothing scrolls ('+m.scroll+')',{show:m.show,count:m.count,next:m.next});
      L.say(same(m.moves,told)&&m.ask==='Now play the mate.'&&/^The board stays(\. Two moves| as it is\. Two moves are played):$/.test(m.stay||'')&&m.oneLine&&!!m.txt&&m.txt.sh<=m.txt.ch+1&&m.txt.small>=12&&at0(m),P+TC+'n the bubble says "'+m.stay+'", "'+m.moves.join('", "')+'", "'+m.ask+'", one move a line and nothing to scroll',{txt:m.txt,moves:m.moves});
      if(part('six')){const s4=[...twenty,...marks(2,10),...marks(3,10)],put=async(l)=>{await b.page.evaluate((l)=>{const k='chesstrainer.progress.v1',o=JSON.parse(localStorage.getItem(k));o.solved=Object.fromEntries(l.map(x=>[x,1]));localStorage.setItem(k,JSON.stringify(o));},l);await b.open();await enter(b);return rd(b);};
        const q=await put(s4);await b.shot('557-pz26-four-'+G.k);L.say(q.moves.length===4&&!!q.stay&&!!q.ask&&q.oneLine&&q.txt.sh<=q.txt.ch+1&&q.txt.small>=12&&same(q.board,m.board)&&q.free===64,P+TC+'o four moves ahead: the sentence, four moves and the question stand in the bubble with nothing to scroll ('+q.txt.sh+' in '+q.txt.ch+'), the board where it was',{txt:q.txt,moves:q.moves});
        const z=await put([...s4,...marks(4,10),...marks(5,10)]);await b.shot('557-pz26-six-'+G.k);L.say(z.moves.length===6&&!!z.ask&&z.oneLine&&z.txt.sh<=z.txt.ch+1&&z.txt.small>=12&&same(z.board,m.board)&&z.free===64,P+TC+'o six moves ahead: the six moves and the question do too ('+z.txt.sh+' in '+z.txt.ch+', the smallest letters '+z.txt.small+')',{txt:z.txt,moves:z.moves});}});}
  const P=G0.k+': ',fin=after({...tellAll(H,told)},...uci(H.m));
  if(part('play'))await go(P,G0,[...twenty,...FIRST],null,async(b)=>{await enter(b);const m0=await rd(b);await sq(b,'e8');const m1=await rd(b);await sq(b,'f8',150);const m2=await rd(b);
    L.say(at0(m0)&&!m0.men.e8&&same(m1.frames,['e8'])&&!m1.bad&&/from e8 to/.test(m1.ask||'')&&same(m2.frames.slice().sort(),['e8','f8'])&&m2.ask==='Your move: from e8 to f8'&&same(m1.men,m0.men)&&same(m2.men,m0.men)&&same(m1.board,m0.board),P+TC+'p the board does not change until the answer: e8, empty on the board, is framed ("'+m1.ask+'"), then f8 too ("'+m2.ask+'"), and the men stand as they stood',{f1:m1.frames,f2:m2.frames});
    const d=await until(b,done);L.say(!!d.again&&same(Object.keys(d.men).sort(),Object.keys(fin).sort())&&d.men.f8===m0.men.e1&&same(d.board,m0.board)&&d.head==='Right, checkmate.'&&d.why==='This is how the board looks now. The rook on f8 cannot be taken and the king has no square.'&&/^After ten right: three moves ahead\. You have 2\.$/.test(d.news||'')&&d.txt.sh<=d.txt.ch+1,P+TC+'q the moves run and the board stands as after his move; "'+d.head+'" "'+d.why+'" "'+d.news+'"',{men:Object.keys(d.men).length});
    await tap(b,'head-again');const a=await rd(b);await b.settle(450);await tap(b,'head-next');const n=await rd(b);L.say(same(a.men,m0.men)&&!!a.show&&same(a.moves,told)&&/^3 of 10/.test(n.count.t)&&!same(n.moves,told)&&n.moves.length===2,P+TC+'q Again puts the first board back, Next goes on ("'+n.count.t+'")',null);});
  if(part('wrong'))await go(P,G0,[...twenty,...FIRST],null,async(b)=>{await enter(b);const m0=await rd(b);await sq(b,'e1');const m1=await rd(b);L.say(m1.bad==='Nothing stands on e1 now: your rook went to e8.'&&same(m1.moves,told)&&same(m1.men,m0.men)&&m1.frames.length===0&&m1.txt.sh<=m1.txt.ch+1,P+TC+'r a tap where the rook stood: "'+m1.bad+'", the moves still there and the board the same',{txt:m1.txt});
    await b.settle(450);await sq(b,'e8');await b.settle(450);await sq(b,'d8',1100);const m2=await rd(b);L.say(/^Not rook e8 to d8\. /.test(m2.bad||'')&&/\bf8\b/.test(m2.bad||'')&&same(m2.men,m0.men)&&m2.frames.length===0&&!!m2.show,P+TC+'r a legal move that is not the one: "'+m2.bad+'"',null);});
  if(part('show'))await go(P,G0,[...twenty,...FIRST],null,async(b)=>{await enter(b);const m0=await rd(b);await tap(b,'head-show',100);const s=await until(b,m=>!!m.show&&!m.show.dis);L.say(same(Object.keys(s.men).sort(),Object.keys(tellAll(H,told)).sort())&&s.men.e8===m0.men.e1&&s.ask==='Now play the mate.'&&same(s.board,m0.board),P+TC+'s Show me plays the two moves on the board and asks again ("'+s.ask+'")',null);
    await b.settle(450);await tap(b,'head-show');const l=await rd(b);L.say(same(l.lit.slice().sort(),['e8','f8'])&&/^The move is rook e8 takes f8\.$/.test(l.ask||''),P+TC+'s pressed again it lights the answer: '+l.lit.join(' and ')+', "'+l.ask+'"',null);
    await sq(b,'e8');await sq(b,'f8');const d=await until(b,done);L.say(d.news==='You had a look, so it does not count toward the ten.'&&!('h2g0' in JSON.parse(d.store).solved),P+TC+'s a right answer after it: "'+d.news+'", and nothing is kept of it',null);});
  if(part('steps'))await go(P,G0,[...twenty,...marks(2,10).filter(k=>k!=='h2g0')],null,async(b)=>{await enter(b);const m0=await rd(b);await sq(b,'e8');await sq(b,'f8');const d=await until(b,done);await tap(b,'head-next');const n=await rd(b);
    L.say(!!m0.count&&m0.count.tag!=='BUTTON'&&d.news==='Ten right: three moves ahead is open.'&&/^1 of 10/.test(n.count.t)&&/3 moves ahead/.test(n.count.t)&&n.moves.length===3,P+TC+'t the tenth right: "'+d.news+'", and Next leads to "'+n.count.t+'"',null);
    await b.open();await enter(b);const r=await rd(b);await tap(b,'head-count');const c=await rd(b);await b.shot('557-pz26-steps-'+G0.k);L.say(/3 moves ahead/.test(r.count.t)&&r.count.tag==='BUTTON'&&c.rows.length===5&&c.rows.map(x=>x.dis).join()==='false,false,true,true,true'&&c.rows.every(x=>x.h>=44)&&/10 right/.test(c.rows[0].t)&&/after ten right at three/.test(c.rows[2].t),P+TC+'t a new start stands at three; the count box lists the steps: '+c.rows.map(x=>x.t).join(' | '),c.rows);
    await b.page.locator('[data-ct="head-pick-row"]').first().click();await b.settle(500);const w=await rd(b);L.say(/2 moves ahead/.test(w.count.t)&&w.moves.length===2,P+TC+'t and two moves ahead can be chosen again ("'+w.count.t+'")',null);});
  if(part('cloud'))await go(P,G0,twenty,{'chesstrainer.progress.v1':{solved:{},streak:0,streakAt:0,best:0,xp:0,online:0,onlineIds:{}}},async(b)=>{const m=await (async()=>{const t0=Date.now();while(Date.now()-t0<15000){const x=await rd(b);if((x.store||'').includes('h2'))return x;await b.page.waitForTimeout(300);}return rd(b);})();await enter(b);const q=await rd(b);
    L.say((m.store||'').includes('"h2')&&/^1 of 10/.test(q.count.t)&&/3 moves ahead/.test(q.count.t),P+TC+'u a phone that was never used here, signed in to an account with ten right at two: "'+q.count.t+'"',null);},
    async(b)=>b.ctx.addInitScript((l)=>{const me={uid:'u-me',name:'Me',email:'',photo:''},base={ready:true,user:null,onAuth(cb){setTimeout(()=>{base.user=me;try{cb(me);}catch(e){}},40);return ()=>{};},proWatch(cb){setTimeout(()=>{try{cb(false);}catch(e){}},40);return ()=>{};},load:async()=>({pz:{solved:Object.fromEntries(l.map(k=>[k,1])),streak:0,best:0,xp:0,online:0}}),save:async()=>{},nearbyLeave:async()=>{},gameList:async()=>[],friendId(){return me.uid;},friendsWatch(){return ()=>{};},gameWatch(){return ()=>{};},nearbyList(){return ()=>{};},tourList(){return ()=>{};},tourWatch(){return ()=>{};},gameLeave(){},mmCancel(){}};
      const stub=new Proxy(base,{get(t,k){if(k in t)return t[k];if(k==='then')return undefined;return async()=>null;}});Object.defineProperty(window,'CTCloud',{configurable:false,get(){return stub;},set(v){}});},[...twenty,...marks(2,10)]));
  if(part('day'))await go(P,G0,[...twenty,...FIRST],null,async(b)=>{await enter(b);await sq(b,'e8');await sq(b,'f8');const d=await until(b,done);await b.settle(300);const a=await rd(b);await tap(b,'head-again');await sq(b,'e8');await sq(b,'f8');await until(b,done);await b.settle(300);const z=await rd(b),pz=(m)=>(JSON.parse(m.day||'{}').puz||0),S=(m)=>JSON.parse(m.store),n=(m)=>Object.keys(S(m).solved).filter(k=>/^[cg]/.test(k)).length;
    L.say(!!d.again&&pz(a)===1&&pz(z)===1&&S(z).streak===4&&S(z).xp===900&&S(z).best===6&&n(z)===20&&S(z).solved.h2g0===1,P+TC+'v a line found is one of the day\'s two puzzles ('+pz(a)+'), again the same day none ('+pz(z)+'); points '+S(z).xp+', streak '+S(z).streak+', solved '+n(z)+' as before',null);});
  if(part('leave'))await go(P,G0,[...twenty,...FIRST],null,async(b)=>{await enter(b);await tap(b,'head-back',700);const m1=await rd(b);await b.settle(450);await tap(b,'pz-head',700);const m2=await rd(b);if(b.page.goBack)await b.page.goBack({waitUntil:'commit',timeout:4000}).catch(()=>{});else await b.page.evaluate(()=>{history.back();});await b.settle(700);const m3=await rd(b);
    L.say(m1.journey&&!m1.board&&m2.count&&/^2 of 10/.test(m2.count.t)&&m3.journey&&!m3.board,P+TC+'w the arrow leads to the Puzzles page, the page opens again at "'+(m2.count&&m2.count.t)+'", and the browser\'s Back leads there too',null);});}
// the position in his head by this gate's own board, from the words
function tellAll(H,told){const B=read(E.toFEN(H.g0)),lost={};for(const s of told)tell(B,lost,s);return B;}

function list(a){const [n,from,k]=a.split(':').map(Number);for(const p of E.headList(n,PACK).slice(from||0,(from||0)+(k||10))){const H=E.headLine(p,n);console.log('\n'+p.id+'  '+E.toFEN(H.g0)+'\n   '+E.headTold(H).join('\n   ')+'\n   '+E.headAsk(H)+'   ['+E.headSay(H.g,H.m)+']  '+E.headWhy(H,H.m));
  const leg=E.getLegal(H.g).filter(m=>!E.headOk(H,m));for(let i=0;i<3&&i<leg.length;i++)console.log('     '+E.headNotSay(H,leg[Math.floor((i+0.5)*leg.length/3)]).txt);}}
L.run(async()=>{if(process.env.CT_G613_LIST){list(process.env.CT_G613_LIST);L.say(true,'a list for a reader: nothing was tested');return;}if(BLOCKS.includes('lines'))linesBlock();if(BLOCKS.includes('wrong'))wrongBlock();if(BLOCKS.includes('steps'))stepsBlock();if(BLOCKS.includes('page'))await page();
},'613-in-your-head-the-moves-come-in-words');
