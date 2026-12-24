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
//  TC-PZ26g A LEGAL MOVE THAT IS NOT THE ONE, every one of them: the sentence is true; and which moves are taken as right: the puzzle's own, one the puzzle calls as good, any mate where a mate is asked for.
//  TC-PZ26h each of these sentences names a square.
//  Block 'steps':
//  TC-PZ26i two moves ahead is open from the start; the next one opens at ten right without a look, not at nine, one step at a time.
//  TC-PZ26j the marks stand with the solved puzzles and are none of the Journey's: its count is the same with them and without.
//  TC-PZ26k two phones: what each found is put together by the account's rule for solved puzzles and by the move to a new address, so a step open on one is open on both.
//  THE PAGE (the bundle under test, CT_APP) - WRITTEN, NOT RUN YET. Its blocks are listed over page() below: TC-PZ26l..z.
// CT_G613_BLOCKS=lines,wrong,steps,page; CT_G613_GEOS=kunal761,se,w375h667,side,tablet; CT_G613_LIST=<step>:<from>:<how many> prints lines for a reader, with the sentences of some wrong answers, and tests nothing.
// CONTROLS: gates/pairs/jobs/see-the-board-in-your-head-2026-12-24.json (the words, in node) and ...--the-page.json (the page: none of its breaks has run).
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
const TOLD=/^(White|Black): (?:(king|queen|rook|bishop|knight|pawn) ([a-h][1-8]) (to|takes) ([a-h][1-8])( in passing)?(?:, a new (queen|rook|bishop|knight))?|castles (kingside|queenside))(, check)?$/;
function tell(B,lost,s){const m=TOLD.exec(s);if(!m)return 'no move in words: '+s;const c=m[1]==='White'?'w':'b',drop=(q)=>{if(B[q]){lost[B[q].id]=q;delete B[q];}};
  if(m[8]){const r=c==='w'?'1':'8',K=m[8]==='kingside',a='e'+r,h=(K?'h':'a')+r;if(!B[a]||B[a].t!=='k'||!B[h]||B[h].t!=='r'||between(a,h).some(q=>B[q]))return 'cannot castle: '+s;B[(K?'g':'c')+r]=B[a];B[(K?'f':'d')+r]=B[h];delete B[a];delete B[h];}
  else{const a=m[3],b=m[5],p=B[a];if(!p||p.c!==c||NAME[p.t]!==m[2])return 'no '+m[1]+' '+m[2]+' stands on '+a;
    if(m[6]){const q=b[0]+a[1];if(p.t!=='p'||B[b]||!B[q]||B[q].t!=='p'||B[q].c===c||!aims(B,a,b))return 'nothing to take in passing: '+s;drop(q);}else{if(!!B[b]!==(m[4]==='takes'))return (B[b]?'it takes and the words do not say so: ':'it takes nothing: ')+s;if(!can(B,a,b))return 'that man cannot go there: '+s;}
    if((p.t==='p'&&/[18]/.test(b[1]))!==!!m[7])return 'the last rank: '+s;drop(b);B[b]={...p,t:m[7]?TYPE[m[7]]:p.t};delete B[a];}
  if(checks(B,c).length)return 'his own king is left in check: '+s;if(!!checks(B,other(c)).length!==!!m[9])return (m[9]?'it is no check: ':'it is check and the words do not say so: ')+s;return '';}
const boardOf=(g)=>{const o=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=g.board[r][c];if(p)o.push(F[c]+(8-r)+p.c+p.t);}return o.sort().join(' ');},mine=(B)=>Object.keys(B).map(s=>s+B[s].c+B[s].t).sort().join(' ');

// ── what a sentence claims, asked of that board. X: {B0 the board he sees, B the one in his head, lost, me, a and b the squares he tapped, ask the move asked for}. '' when all of it is true ──
const M='(your|their) (new )?(king|queen|rook|bishop|knight|pawn)',S='([a-h][1-8])';
const RX={gone:new RegExp('^(?:Nothing stands on '+S+' now: )?'+M+' (?:went to '+S+'( and was taken there)?|(was taken))(?:, and '+M+' stands on '+S+' now)?\\.$','i'),here:new RegExp('^'+M+' stands on '+S+'( now)?(?:, not on '+S+')?\\.$','i'),way:new RegExp('^'+M+' on '+S+' is in the way\\.$','i'),
  no:new RegExp('^'+M+' on '+S+' cannot go to '+S+'\\.$','i'),take:new RegExp('^'+M+' on '+S+' takes it\\.$','i'),mid:new RegExp('^'+M+' on '+S+' comes between\\.$','i'),not:new RegExp('^Not (king|queen|rook|bishop|knight|pawn) '+S+' (to|takes) '+S+'(?:, a new queen)?\\.$'),castle:/^Not castles (kingside|queenside)\.$/};
function claims(X,text){const {B0,B,lost,me,a,b,ask}=X,B2=a&&b?after(B,a,b):null,th=other(me),is=(p,own,neu,t)=>!!p&&p.c===(own.toLowerCase()==='your'?me:th)&&NAME[p.t]===t&&!!neu===(B0[p.id].t!==p.t);let q=null,must=null;const bad=(w)=>w+' ("'+text+'")';
  const ss=text.split(/(?<=\.) (?=[A-Z])/);if(!ss.length||!text)return 'nothing is said';
  for(const s of ss){let m;
    if((m=RX.gone.exec(s))){const x=m[1]||m[11],was=B0[x];if(!was)return bad('no man stood on '+x);if(m[1]&&B[x])return bad('a man stands on '+x);
      if(was.c!==(m[2].toLowerCase()==='your'?me:th))return bad('whose man it was');const now=Object.keys(B).find(k=>B[k].id===x);
      if(m[7]){if(lost[x]!==x||NAME[was.t]!==m[4])return bad('it was not taken on '+x);}else if(m[6]){if(lost[x]!==m[5]||m[5]===x)return bad('it was not taken on '+m[5]);}else if(now!==m[5]||m[5]===x||!is(B[now],m[2],m[3],m[4]))return bad('it did not go to '+m[5]);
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

function linesBlock(){
  L.note('source: '+E.SRC_PATH+'  md5 '+E.SOURCE_MD5);
  const found=PACK.filter(p=>p.sol.length>1&&E.headLine(p,2)).map(p=>p.id),have=E.HEAD_PZ||[],miss=found.filter(id=>!have.includes(id)),over=have.filter((id,i)=>!found.includes(id)||have.indexOf(id)!==i);
  const U=use(),all=[].concat(...U),cnt=U.map(u=>u[0]?u[0].n+' ahead: '+u.length:'none');
  L.say(PACK.length>=800&&found.length>=300&&miss.length===0&&over.length===0&&U.length>=2&&U.every(u=>u.length>=20&&u.length%10===0),'TC-PZ26a DENOMINATOR '+PACK.length+' puzzles, '+found.length+' of them with a clear last move after two moves or more, all in the list ('+miss.length+' missing'+few(miss)+', '+over.length+' too many'+few(over)+'); lines in use by step - '+cnt.join(', '),{found:found.length,have:have.length});
  const w=all.filter(x=>x.err||mine(x.B)!==boardOf(x.H.g));
  L.say(all.length>=100&&w.length===0,'TC-PZ26b the words of every line lead to its position: '+all.length+' lines, '+all.reduce((s,x)=>s+(x.told||[]).length,0)+' moves, played from the words alone on this gate\'s own board ('+w.length+' do not'+few(w.map(x=>at(x)+' '+(x.err||'another board')))+')',w.length);
  const c=[],y=[];let mates=0,wins=0;for(const x of all){if(!x.H)continue;const [a,b]=x.ask,th=other(x.me),B2=after(x.B,a,b),mate=checks(B2,th).length>0&&!anyMove(B2,th),q=E.headAsk(x.H),last=x.p.sol[x.p.sol.length-1],san=E.toSAN(x.H.g,x.H.m,E.applyMove(x.H.g.board,x.H.m)),clean=(s)=>s.replace(/[+#]/g,'');
      if(!legal(x.B,a,b)||clean(san)!==clean(last)){c.push(at(x)+' '+a+b+' is not legal, or is not '+last);continue;}
      if(mate){mates++;if(!/play the mate\.$/.test(q))c.push(at(x)+' asks "'+q+'"');}
      else{wins++;const v=gain(x.B,a,b),t=x.B[b],same=Object.keys(x.B).filter(s=>x.B[s].c===x.me).some(s=>SQ.some(k=>x.B[k]&&!(s===a&&k===b)&&legal(x.B,s,k)&&gain(x.B,s,k)>=v&&!((x.p.also||{})[x.p.sol.length-1]||[]).length)),n=Object.keys(x.B).filter(s=>x.B[s].c===th&&t&&x.B[s].t===t.t).length;
        if(!t||t.t==='p'||v<2||same)c.push(at(x)+' '+a+b+' wins '+v+(same?', and another move as much':''));else if(!q.endsWith('win '+(n>1?'a ':'the ')+NAME[t.t]+'.'))c.push(at(x)+' asks "'+q+'"');}
      if(/^You are Black\. /.test(q)!==(x.me==='b'))c.push(at(x)+' does not say whose side he has: "'+q+'"');
      const s=E.headWhy(x.H,x.H.m);let m,ok=false;const no=(k)=>!Object.keys(B2).some(z=>B2[z].c===th&&legal(B2,z,k)),stuck=()=>{const k=kingOf(B2,th);return !SQ.some(z=>legal(B2,k,z));};
      if(s==='Two pieces give check at once, and the king has no square.')ok=mate&&checks(B2,th).length>1&&stuck();else if((m=/^The (\w+) on ([a-h][1-8]) cannot be taken and the king has no square\.$/.exec(s)))ok=mate&&checks(B2,th).join()===m[2]&&NAME[B2[m[2]].t]===m[1]&&no(m[2])&&stuck();
      else if((m=/^Nothing can take your (\w+) on ([a-h][1-8])\.$/.exec(s)))ok=!mate&&m[2]===b&&NAME[B2[b].t]===m[1]&&no(b);else if((m=/^If they take back, you have won a (\w+) for a (\w+)\.$/.exec(s)))ok=!mate&&!no(b)&&NAME[x.B[b].t]===m[1]&&NAME[B2[b].t]===m[2]&&VAL[x.B[b].t]-VAL[B2[b].t]>=2;
      if(!ok)y.push(at(x)+' "'+s+'"');}
  L.say(all.length>=100&&mates>=20&&wins>=20&&c.length===0,'TC-PZ26c the move asked for is legal there, is the puzzle\'s last one and is clear: '+mates+' mate, '+wins+' win a piece that no other move wins, and the question asks for that ('+c.length+' do not'+few(c)+')',c.length);
  L.say(all.length>=100&&y.length===0,'TC-PZ26d the line that says why it works is true of the board after it, on all '+all.length+' ('+y.length+' are not'+few(y)+')',y.length);}

function wrongBlock(){const all=[].concat(...use()).filter(x=>x.H&&!x.err);const T=[],C=[],N=[],R=[],Q=[];let nt=0,nc=0,nn=0,nr=0,ns=0;
  for(const x of all){const X={B0:x.B0,B:x.B,lost:x.lost,me:x.me,ask:x.ask},own=(s)=>!!x.B[s]&&x.B[s].c===x.me,sq=(o)=>/[a-h][1-8]/.test(o.txt)&&SQ.includes(o.sq);
    for(const s of SQ){if(own(s))continue;nt++;const o=E.headTapSay(x.H,s),e=claims({...X,a:s},o.txt);if(e)T.push(at(x)+' '+s+': '+e);if(!sq(o))Q.push(at(x)+' '+o.txt);}
    const leg=E.getLegal(x.H.g),by=new Set(leg.map(m=>uci(m).join('')));
    for(const a of SQ.filter(own))for(const b of SQ){if(a===b||own(b))continue;if(by.has(a+b))continue;nc++;const o=E.headCantSay(x.H,a,b),e=claims({...X,a,b},o.txt);if(e)C.push(at(x)+' '+a+b+': '+e);if(!sq(o))Q.push(at(x)+' '+o.txt);}
    const seen=new Set();for(const m of leg){const [a,b]=uci(m),k=a+b;if(seen.has(k)||(m.promo&&m.promo!=='q'))continue;seen.add(k);const B2=after(x.B,a,b),th=other(x.me),mate=checks(B2,th).length>0&&!anyMove(B2,th),is=E.headOk(x.H,m),want=k===x.ask.join('')||mate||(x.H.kind!=='mate'&&((x.p.also||{})[x.p.sol.length-1]||[]).map(s=>s.replace(/[+#]/g,'')).includes(E.toSAN(x.H.g,m,E.applyMove(x.H.g.board,m)).replace(/[+#]/g,'')));
      if(is!==want)R.push(at(x)+' '+k+(is?' is taken as right':' is not taken as right'));if(is){nr++;continue;}nn++;const o=E.headNotSay(x.H,m),e=claims({...X,a,b},o.txt);if(e)N.push(at(x)+' '+k+': '+e);if(!sq(o))Q.push(at(x)+' '+o.txt);}}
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

function list(a){const [n,from,k]=a.split(':').map(Number);for(const p of E.headList(n,PACK).slice(from||0,(from||0)+(k||10))){const H=E.headLine(p,n);console.log('\n'+p.id+'  '+E.toFEN(H.g0)+'\n   '+E.headTold(H).join('\n   ')+'\n   '+E.headAsk(H)+'   ['+E.headSay(H.g,H.m)+']  '+E.headWhy(H,H.m));
  const leg=E.getLegal(H.g).filter(m=>!E.headOk(H,m));for(let i=0;i<3&&i<leg.length;i++)console.log('     '+E.headNotSay(H,leg[Math.floor((i+0.5)*leg.length/3)]).txt);}}
L.run(async()=>{if(process.env.CT_G613_LIST){list(process.env.CT_G613_LIST);L.say(true,'a list for a reader: nothing was tested');return;}if(BLOCKS.includes('lines'))linesBlock();if(BLOCKS.includes('wrong'))wrongBlock();if(BLOCKS.includes('steps'))stepsBlock();if(BLOCKS.includes('page'))await page();
},'613-in-your-head-the-moves-come-in-words');
