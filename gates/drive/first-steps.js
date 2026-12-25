// gates/drive/first-steps.js - THE CHECKS GATES 544 AND 545 SHARE: First steps, the ten lessons for somebody who has never played (lessons.js window.CTFIRST, and chess.jsx FirstSteps).
// #557 batch 18, LS30 (jobs/first-steps-lessons-one-to-five-2026-12-23) and LS31 (jobs/first-steps-lessons-six-to-ten-and-the-way-in-2026-12-23); his pick A on question 277,
// Wed 23 Dec 2026: "Yes, ten short lessons where you learn by moving the pieces".
//
// THREE THINGS ARE HELD TO ONE ANOTHER, and none of them is this file's own list:
//   the words as they were read and approved   claude/agents/first-steps/first-steps.md (every title, every sentence, how many squares are right, the fewest moves, the moves that
//                                              are right, and two or three wrong taps of each step with the line each one gets)
//   the app's own move rules                   gates/engine-extract.js (getLegal, makeMove, getStatus, pseudoMoves out of chess.jsx): what is right is counted from these here,
//                                              apart from the page's own counting (fsRight, fsDoes, fsWay), and the two are compared
//   the screen                                 the bundle under test (CT_APP): what it shows, lights, counts, accepts and refuses
// A gate names its lessons (from, to) and gets the same lettered cases for them; the letters are in each gate's own header.
//
// HOW A STEP IS WALKED (walk): the title and the words are read; the eye is pressed and what it lights is read; each wrong tap of the document is made and its line read (all of them on
// his phone, the first one at the other sizes); then the step is done right, tap by tap, by this file's own reading of the rules, and the count is read after every tap. The board's box is
// read at every reading. Taps are real ones, at the middle of a square or of a button.
// KNOW ITS LIMITS: headless DejaVu is wider than his phone's face, so a sentence takes more lines here than there; the walk plays each step one way (a rook's reach is tapped square by
// square and by the end of a line, which also counts the squares on the way); what a step says for the 60 other wrong squares is read in node from the page's functions, not on the screen.
'use strict';
const fs=require('fs'),path=require('path');
const L=require('../lib');
const E=require('../engine-extract');
// THE WORDS AND THE POSITIONS ARE IN lessons.js (window.CTFIRST), not in chess.jsx: the app copies them into FSTEPS when that file has run (libFill), and so does this, into the SAME
// list the lifted rules read (fsPlaceRead, fsOpenAt and fsOn count it). CT_LESSONS names another copy of the file, for a control.
const LESSONS=process.env.CT_LESSONS||path.join(__dirname,'..','..','lessons.js');
const FROM_FILE={n:0,inSource:E.FSTEPS.length};   // inSource: lessons the app's own source still holds (none since 24 Dec 2026); n: lessons copied in from the file
if(!E.FSTEPS.length){const w={};try{new Function('window',fs.readFileSync(LESSONS,'utf8'))(w);}catch(e){}E.FSTEPS.push(...(w.CTFIRST||[]));FROM_FILE.n=E.FSTEPS.length;}
const ROOT=path.resolve(__dirname,'..','..'),DOC=path.join(ROOT,'claude','agents','first-steps','first-steps.md');
const FILES='abcdefgh',SQ=(r,c)=>FILES[c]+(8-r),RC=(s)=>[8-(+s[1]),s.charCodeAt(0)-97];
const ALL=(()=>{const a=[];for(let r=0;r<8;r++)for(let c=0;c<8;c++)a.push(SQ(r,c));return a;})();
const uniq=(a)=>[...new Set(a)],sorted=(a)=>uniq(a).sort(),same=(a,b)=>JSON.stringify(sorted(a))===JSON.stringify(sorted(b));
const game=(fen)=>E.fromFEN(/ [wb] /.test(fen)?fen:fen+' w - - 0 1'),white=(g)=>Object.assign({},g,{turn:'w'});
const at=(g,s)=>{const [r,c]=RC(s);return g.board[r][c];};
const legal=(g)=>E.getLegal(white(g)),from=(g,s)=>{const [r,c]=RC(s);return legal(g).filter(m=>m.fr===r&&m.fc===c);};
const men=(g,col,t)=>ALL.filter(s=>{const p=at(g,s);return p&&p.c===col&&(!t||p.t===t);});
const king=(g,col)=>men(g,col,'k')[0]||null;
const san=(g,m)=>E.toSAN(white(g),m,E.applyMove(g.board,m));
const hits=(g,a,k)=>{const [r,c]=RC(a),[r1,c1]=RC(k);return E.pseudoMoves(g,r,c).some(m=>m.tr===r1&&m.tc===c1);};   // the piece on a could land on k next, whoever is to move
const WORTH={p:1,n:3,b:3,r:5,q:9,k:0};

// ── the words as they were approved ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
function words(){const out=[];let les=null,st=null,mode='';
  for(const ln of fs.readFileSync(DOC,'utf8').split('\n')){let m;
    if((m=/^## (\d+)\. (.+)$/.exec(ln))){les={n:+m[1],title:m[2],steps:[],end:null};out.push(les);st=null;mode='';continue;}
    if(/^## /.test(ln)){les=null;st=null;continue;}
    if(!les)continue;
    if((m=/^### (\d+\.\d+) (.+)$/.exec(ln))){st={id:m[1],head:m[2],board:null,asks:[],more:[],right:'',wrong:[],bulb:null,then:null};les.steps.push(st);mode='';continue;}
    if((m=/^\*\*At the end:\*\* "(.*)"$/.exec(ln))){les.end=m[1];st=null;continue;}
    if(!st)continue;
    if((m=/^\*Board: (.*)\.\*$/.exec(ln))){st.board=m[1];continue;}
    if((m=/^> (.+)$/.exec(ln))){let a=m[1];const k=/ \*\(then (.+)\)\*$/.exec(a);if(k){st.more=k[1].split(', then ');a=a.slice(0,k.index);}st.asks.push(a);continue;}
    if((m=/^- \*\*Right:\*\* (.*)$/.exec(ln))){st.right=m[1];mode='';continue;}
    if(/^- \*\*Wrong(, for example)?:\*\*$/.test(ln)){mode='wrong';continue;}
    if(mode==='wrong'&&(m=/^  - (.+?): "(.*)"$/.exec(ln))){st.wrong.push({label:m[1],line:m[2]});continue;}
    if((m=/^- \*\*Bulb:\*\* (.*)$/.exec(ln))){st.bulb=m[1];mode='';continue;}
    if((m=/^- \*\*Then:\*\* (.*)$/.exec(ln))){st.then=m[1];mode='';continue;}
    if(/^- /.test(ln))mode='';}
  return out;}
/* what the document says is right in a step: {n, list, fewest, moves, sans, tell} as far as its Right line gives them */
function rightOf(d){const r=d.right,o={};let m;
  if((m=/^the square ([a-h][1-8])\.$/.exec(r))){o.n=1;o.list=[m[1]];}
  else if((m=/^(\d+) squares, one after another\.$/.exec(r)))o.n=+m[1];
  else if((m=/^1 tap, any of the (\d+) squares; then the whole line lights up\.$/.exec(r)))o.n=+m[1];
  else if((m=/^(\d+) (?:squares?|pieces?)(?:: ([a-h1-8 ]+))?\.$/.exec(r))){o.n=+m[1];if(m[2])o.list=m[2].trim().split(' ');}
  else if((m=/^bring it from ([a-h][1-8]) to the star on ([a-h][1-8])\. (?:Fewest moves: (\d+)|(\d+) moves\.)/.exec(r))){o.from=m[1];o.to=m[2];o.fewest=+(m[3]||m[4]);}
  else if((m=/^one move: (.+?)\.(?: |$)/.exec(r)))o.sans=m[1].split(' or ');
  else if((m=/^(\d+) taps: (.+?)\. After each/.exec(r))){o.n=+m[1];o.tell=m[2].split(', ').map(x=>{const k=/^(the king|[a-h][1-8]) \((stalemate|checkmate)\)$/.exec(x);return k?{sq:k[1]==='the king'?null:k[1],is:k[2]}:null;});}
  else if(/^your moves against the app's king/.test(r))o.play=true;
  return o;}
/* the board of a step in the document's own words (the script that wrote the document says it the same way) */
function where(s){if(s.k==='tell')return 'four small positions, one after another';if(/^rnbqkbnr/.test(s.fen))return 'the start of a game';const g=game(s.fen);const ls=(a)=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
  const f=(c)=>{const o=[];for(const t of ['k','q','r','b','n','p']){const m=men(g,c,t).sort();if(m.length)o.push(E.PNAME[t]+(m.length>1?'s':'')+' on '+ls(m));}return o;};const w=f('w'),b=f('b');
  return !w.length&&!b.length?'empty':[w.length?'your '+w.join('; '):'',b.length?'Black\'s '+b.join('; '):''].filter(Boolean).join('. ');}

// ── what is right, from the app's move rules and the words of the step ────────────────────────────────────────────────────────────────────────────────────────────
/* the squares that are right in a step where he taps; i: which ask (the pieces) or which board (checkmate or stalemate) */
function own(st,d,i){const g=game(st.k==='tell'?st.boards[i||0]+' b - - 0 1':st.fen);
  if(st.k==='sq'){const m=/Tap ([a-h][1-8])\.$/.exec(d.asks[0]);return [m?m[1]:'?'].concat(d.more);}                       // the squares the words name
  if(st.k==='line'){const t=d.asks[0];let m;if((m=/the ([a-h])-file/.exec(t)))return ALL.filter(s=>s[0]===m[1]);if((m=/the (\d)(?:st|nd|rd|th) rank/.exec(t)))return ALL.filter(s=>s[1]===m[1]);
    if((m=/from ([a-h][1-8]) to ([a-h][1-8])/.exec(t))){const [r0,c0]=RC(m[1]),[r1,c1]=RC(m[2]),o=[];for(let k=0;k<=Math.abs(r1-r0);k++)o.push(SQ(r0+Math.sign(r1-r0)*k,c0+Math.sign(c1-c0)*k));return o;}return [];}
  if(st.k==='men'){const t=d.asks[i||0],k=/\bking\b/.test(t)?'k':/\bqueen\b/.test(t)?'q':/\brooks?\b/.test(t)&&!/knights/.test(t)?'r':/\bknights?\b/.test(t)?'n':/\bbishops?\b/.test(t)?'b':'?';return men(g,'w',k);}
  if(st.k==='reach')return uniq(from(g,st.at).map(m=>SQ(m.tr,m.tc)));
  if(st.k==='can'&&st.test==='move')return men(g,'w','p').filter(s=>from(g,s).length);
  if(st.k==='can'&&st.test==='take')return men(g,'b').filter(s=>from(g,st.at).some(m=>SQ(m.tr,m.tc)===s));
  if(st.k==='can'&&st.test==='check')return men(g,'b').filter(a=>hits(g,a,king(g,'w')));
  if(st.k==='tell'){const k=king(g,'b'),h=men(g,'w').filter(a=>hits(g,a,k));return h.length?h:[k];}
  return [];}
/* whether a legal move does what a step asks, by the meaning of its test */
function does(st,g,m){const h=E.makeMove(white(g),m),cap=g.board[m.tr][m.tc],s=E.getStatus(h),t=SQ(m.tr,m.tc);
  if(st.test==='take')return !!cap;if(st.test==='most'){const w=legal(g).map(x=>g.board[x.tr][x.tc]).filter(Boolean).map(p=>WORTH[p.t]);return !!cap&&WORTH[cap.t]===Math.max(...w);}
  if(st.test==='free')return !!cap&&!E.getLegal(h).some(x=>SQ(x.tr,x.tc)===t);if(st.test==='out')return true;if(st.test==='check')return s==='check'||s==='checkmate';
  if(st.test==='mate')return s==='checkmate';if(st.test==='castle')return !!m.castle;if(st.test==='passing')return !!m.epCap;return false;}
/* the fewest moves of one piece to a square while Black stands still: the squares it lands on, or null */
function way(g0,a,b){let q=[[g0,a,[]]];const seen=new Set([a]);for(let d=1;d<10&&q.length;d++){const n=[];for(const [g,s,w] of q)for(const m of from(g,s)){const t=SQ(m.tr,m.tc);if(t===b)return w.concat(t);if(seen.has(t))continue;seen.add(t);
      n.push([Object.assign({},E.makeMove(white(g),m),{turn:'w',ep:null}),t,w.concat(t)]);}q=n;}return null;}

// ── a wrong tap of the document, as taps ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
/* {board, taps, back, undo}: which of a tell step's boards it is made on, the squares to tap, how long after the tap a move may take to be back, and the tap that lets go of a piece picked up */
function wrongTaps(st,x){const lb=x.label;let m;
  if(st.k==='tell'){m=/^([a-h][1-8])( on the last board)?$/.exec(lb);return m?{board:m[2]?st.boards.length-1:0,taps:[m[1]]}:null;}
  if(['sq','line','men','reach','can'].includes(st.k))return /^[a-h][1-8]$/.test(lb)?{taps:[lb]}:null;
  const g=game(st.fen);
  if(st.k==='go'){if(!/^[a-h][1-8]$/.test(lb))return null;const p=at(g,lb);if(st.any&&p&&p.c==='w')return {taps:[lb]};return {taps:[st.at,lb],undo:st.at};}
  if(st.k==='do'){const mv=legal(g).find(k=>san(g,k)===lb);if(mv)return {taps:[SQ(mv.fr,mv.fc),SQ(mv.tr,mv.tc)],back:1550,legal:true};
    if((m=/^(king|queen|rook|bishop|knight|pawn) to ([a-h][1-8])$/.exec(lb))){const t=Object.keys(E.PNAME).find(k=>E.PNAME[k]===m[1]),c=men(g,'w',t),a=c.length>1?c.find(s=>s[0]===m[2][0]):c[0];return a?{taps:[a,m[2]],undo:a}:null;}
    if(/^[a-h][1-8]$/.test(lb)){const a=men(g,'w')[0];return a?{taps:[a,lb],undo:a}:null;}}
  return null;}

// ── node: the document, the rules and the page's own counting agree ───────────────────────────────────────────────────────────────────────────────────────────────
/* o: {tc (the case prefix, 'TC-LS30'), from, to (lessons, 1 to 10)} */
function node(o){const D=words(),F=E.FSTEPS,T=o.tc,span='lessons '+o.from+' to '+o.to;const ids=[];for(let l=o.from;l<=o.to;l++)(F[l-1]||{steps:[]}).steps.forEach((s,j)=>ids.push([l,j]));
  L.note('the rules are read from '+path.relative(ROOT,E.SRC_PATH)+' ('+E.SOURCE_MD5+'), the words from '+path.relative(ROOT,DOC));
  const lesOk=Array.isArray(F)&&F.length===10&&D.length===10;const steps=ids.map(([l,j])=>({l,j,id:l+'.'+(j+1),st:F[l-1].steps[j],d:(D[l-1]&&D[l-1].steps[j])||null}));
  L.say(lesOk&&steps.length>=20&&steps.every(x=>x.d&&x.d.id===x.id),T+'a (node) DENOMINATOR the app holds ten lessons and so does the document; '+span+' are '+steps.length+' steps, each found in the document by its number',{app:F.map(x=>x.steps.length),doc:D.map(x=>x.steps.length)});
  if(!lesOk||!steps.every(x=>x.d))return null;
  // where the words live: in the lessons file, which the app asks for after Home's first paint, and not in the bundle Home waits for (the lead's word, 24 Dec 2026)
  {const src=fs.readFileSync(E.SRC_PATH,'utf8').replace(/\\'/g,'\'');const sent=[];for(const x of F){for(const s of x.steps){for(const t of [s.txt,s.then,s.hint])if(t)sent.push(t);if(s.k==='men')s.ask.forEach(a=>sent.push(a[1]));}if(x.end)sent.push(x.end);}
    const long=uniq(sent).filter(t=>t.length>=30),inApp=long.filter(t=>src.includes(t));
    L.say(FROM_FILE.n===10&&FROM_FILE.inSource===0&&long.length>=60&&inApp.length===0&&E.FS_N===F.length,T+'a (node) the words and the positions are read from the lessons file ('+path.relative(ROOT,LESSONS)+', window.CTFIRST: '+FROM_FILE.n+' lessons), none of their '+long.length+' sentences stands in the app\'s own source, and the number of lessons the app counts with before that file is there (FS_N, '+E.FS_N+') is the file\'s',{inSource:FROM_FILE.inSource,inApp:inApp.slice(0,3)});}
  // the words
  const bad=[];for(let l=o.from;l<=o.to;l++){if(F[l-1].n!==D[l-1].title)bad.push(l+' title "'+F[l-1].n+'"');if(F[l-1].end!==D[l-1].end)bad.push(l+' end "'+F[l-1].end+'"');}
  for(const {id,st,d} of steps){const fill=(t,q)=>t.replace('{sq}',q).replace('{f}',q[0]).replace('{r}',q[1]);const asks=st.k==='men'?st.ask.map(a=>a[1]):st.k==='sq'?[fill(st.txt,st.ask[0])]:[st.txt];
    if(st.head!==d.head)bad.push(id+' head "'+st.head+'"');if(JSON.stringify(asks)!==JSON.stringify(d.asks))bad.push(id+' words "'+asks.join(' | ').slice(0,60)+'"');
    if((st.k==='sq'?fill(st.hint,st.ask[0]):st.hint)!==d.bulb)bad.push(id+' bulb "'+st.hint+'"');if((st.then||null)!==d.then)bad.push(id+' then "'+st.then+'"');if(where(st)!==d.board)bad.push(id+' board "'+where(st)+'" against "'+d.board+'"');}
  L.say(bad.length===0,T+'a (node) every title, sentence, bulb line, line to read after a step and last line of '+span+' is the approved one, word for word, and every board is the one the document names ('+steps.length+' steps read)',bad.slice(0,8));
  // what is right
  const off=[];let nTap=0,nGo=0,nDo=0;
  for(const {id,st,d} of steps){const R=rightOf(d);
    if(['sq','line','men','reach','can'].includes(st.k)){nTap++;const g=game(st.fen);const n=st.k==='men'?st.ask.length:1;let mine=[],app=[];for(let i=0;i<n;i++){mine=mine.concat(own(st,d,i));app=app.concat(E.fsRight(st,g,i));}
      if(!mine.length)off.push(id+' nothing is right');else if(!same(mine,app))off.push(id+' the rules say '+sorted(mine).join(' ')+', the page '+sorted(app).join(' '));
      if(R.n!==uniq(mine).length)off.push(id+' the document says '+R.n+', the rules '+uniq(mine).length);if(R.list&&!same(R.list,mine))off.push(id+' the document lists '+R.list.join(' ')+', the rules '+sorted(mine).join(' '));}
    else if(st.k==='tell'){nTap++;if(!R.tell||R.tell.length!==st.boards.length||R.tell.some(x=>!x)){off.push(id+' the document does not list its boards');continue;}
      st.boards.forEach((bd,i)=>{const g=game(bd+' b - - 0 1'),mine=own(st,d,i),app=E.fsRight(st,g,i),k=king(g,'b'),stat=E.getStatus(g),w=R.tell[i];
        if(!same(mine,app))off.push(id+' board '+(i+1)+' the rules say '+mine.join(' ')+', the page '+app.join(' '));if(stat!==w.is||(w.sq||k)!==mine[0]||mine.length!==1)off.push(id+' board '+(i+1)+' is '+stat+' with '+mine.join(' ')+', the document says '+w.is+' with '+(w.sq||'the king'));});}
    else if(st.k==='go'){nGo++;const g=game(st.fen),w=way(g,st.at,st.to),a=E.fsWay(g,st.at,st.to);if(!w)off.push(id+' cannot get there');else{if(!a||a.length!==w.length)off.push(id+' the rules need '+w.length+' moves, the page '+(a&&a.length));
        if(R.fewest!==w.length||R.from!==st.at||R.to!==st.to)off.push(id+' the document says '+R.from+' to '+R.to+' in '+R.fewest+', the rules '+st.at+' to '+st.to+' in '+w.length);}}
    else if(st.k==='do'){nDo++;const g=game(st.fen),ms=legal(g),mine=ms.filter(m=>does(st,g,m)).map(m=>san(g,m)),app=ms.filter(m=>E.fsDoes(st,g,m)).map(m=>san(g,m));
      if(!mine.length)off.push(id+' no move is right');if(!same(mine,app))off.push(id+' the rules say '+mine.join(' ')+', the page '+app.join(' '));if(!R.sans||!same(R.sans,mine))off.push(id+' the document says '+(R.sans||[]).join(' ')+', the rules '+mine.join(' '));
      if(st.test==='out'&&E.getStatus(g)!=='check')off.push(id+' is not a check');}
    else if(st.k==='play'){const g=game(st.fen);if(!R.play||E.getStatus(g)!=='playing'&&E.getStatus(g)!=='check')off.push(id+' is not a position to play on');}}
  L.say(off.length===0&&nTap+nGo+nDo>=steps.length-3,T+'b (node) what is right comes from the app\'s move rules: in '+nTap+' steps of tapping the squares, in '+nGo+' the fewest moves and in '+nDo+' the moves that do it are the same three times over - counted here from the rules, counted by the page, and written in the document',off.slice(0,8));
  // a wrong tap is never met with silence, and the document's own wrong taps get the document's own lines from the page's functions
  const mute=[],lines=[],untrue=[];let asked=0,exN=0,inWay=0;
  /* [the last read's lessons-10, 24 Dec 2026, B42: "The black king stands right in front of it" was said of a king six squares up the file, at four taps of lessons 7 and 9] what a line says stands in a pawn's way does */
  const TYPE={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'},named=(g,q)=>{const o=at(g,q);return o?(o.c==='b'?'black ':'')+TYPE[o.t]:'nothing';};
  const true_=(id,g,a,q,t)=>{if((at(g,a)||{}).t!=='p')return;const [r,c]=RC(a),[r1]=RC(q);let m=/^The (.+) stands right in front of it\.$/.exec(t);if(m){inWay++;if(!r||named(g,SQ(r-1,c))!==m[1])untrue.push(id+' '+a+' to '+q+': "'+t+'"');return;}
    m=/^The (.+) on (..) stops it\.$/.exec(t);if(m){inWay++;const [r2,c2]=RC(m[2]);if(c2!==c||r2>=r||r2<r1||named(g,m[2])!==m[1])untrue.push(id+' '+a+' to '+q+': "'+t+'"');return;}
    if(/^That is too far\. Two squares/.test(t)){inWay++;if(r!==6||r1>r-3)untrue.push(id+' '+a+' to '+q+': "'+t+'"');}};
  for(const {id,l,st,d} of steps){if(st.k==='play')continue;const nb=st.k==='tell'?st.boards.length:st.k==='men'?st.ask.length:1;
    for(let i=0;i<nb;i++){const g=game(st.k==='tell'?st.boards[i]+' b - - 0 1':st.fen);
      if(['sq','line','men','reach','can','tell'].includes(st.k)){const r=E.fsRight(st,g,i);for(const s of ALL){if(r.includes(s))continue;asked++;const t=E.fsTapSay(st,g,s,i,l-1);if(!t||t===E.FS_NOT||/undefined|null|NaN/.test(t))mute.push(id+' '+s+' "'+t+'"');}}
      else if(st.k==='go'){for(const s of ALL){if(from(g,st.at).some(m=>SQ(m.tr,m.tc)===s))continue;asked++;const t=E.fsWhy(g,st.at,s,l<=5);true_(id,g,st.at,s,t||'');if(!t||t===E.FS_NOT||/undefined|null|NaN/.test(t))mute.push(id+' '+s+' "'+t+'"');}}
      else if(st.k==='do'){for(const m of legal(g)){if(E.fsDoes(st,g,m))continue;asked++;const t=E.fsMoveSay(st,g,m);if(!t||t===E.FS_NOT||/undefined|null|NaN/.test(t))mute.push(id+' '+san(g,m)+' "'+t+'"');}
        for(const a of men(g,'w')){const [r,c]=RC(a);if(!E.pseudoMoves(white(g),r,c).length)continue;                         // a piece he can pick up, and every square it cannot go to
          for(const s of ALL){if(from(g,a).some(m=>SQ(m.tr,m.tc)===s))continue;asked++;const t=E.fsWhy(g,a,s,l<=5);true_(id,g,a,s,t||'');if(!t||t===E.FS_NOT||/undefined|null|NaN/.test(t))mute.push(id+' '+a+' to '+s+' "'+t+'"');}}}}
    for(const x of d.wrong){const w=wrongTaps(st,x);if(!w){lines.push(id+' "'+x.label+'" cannot be made');continue;}exN++;const g=game(st.k==='tell'?st.boards[w.board]+' b - - 0 1':st.fen);let t=null;
      if(w.taps.length===1&&st.k!=='go')t=E.fsTapSay(st,g,w.taps[0],st.k==='tell'?w.board:0,l-1);
      else if(w.taps.length===1)t=null;                                                                                   // a pawn that cannot be picked up: the page says so itself, read on the screen only
      else if(w.legal){const [r,c]=RC(w.taps[0]),[r1,c1]=RC(w.taps[1]);t=E.fsMoveSay(st,g,legal(g).find(m=>m.fr===r&&m.fc===c&&m.tr===r1&&m.tc===c1));}
      else t=E.fsWhy(g,w.taps[0],w.taps[1],l<=5);
      if(t!==null&&t!==x.line)lines.push(id+' '+x.label+': "'+t+'", the document "'+x.line+'"');}}
  L.say(asked>300&&mute.length===0,T+'c (node) no wrong tap is met with silence or with the line for nothing fitting: every square that is not right ('+asked+' asked) gets a line of its own from the page',mute.slice(0,8));
  if(inWay||o.to>5)L.say(inWay>0&&untrue.length===0,T+'c (node) what a line says stands in a pawn\'s way does stand there, and too far is too far ('+inWay+' lines)'+(untrue.length?' - NOT: '+untrue.slice(0,6).join('; '):''),untrue);
  L.say(exN>=steps.length&&lines.length===0,T+'c (node) the document\'s own wrong taps ('+exN+') get the document\'s own lines from the page\'s functions',lines.slice(0,8));
  return {D,steps};}


// ── the screen ────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
/* the page in one reading: the words, the count, the board and what stands on it, the rows, and what is small, cut or off the screen */
const READ=(b)=>b.page.evaluate(()=>{const r1=x=>Math.round(x*10)/10,R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const Q=s=>document.querySelector(s),T=e=>e?(e.innerText||'').replace(/\s+/g,' ').trim():null,vis=e=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1;};
  const under=e=>{const q=e.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2;if(x<0||y<0||x>innerWidth||y>innerHeight)return false;const h=document.elementFromPoint(x,y);return !!h&&(h===e||e.contains(h));};
  const reach=e=>{const q=e.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,on=v=>{const h=document.elementFromPoint(x,v);return !!h&&(h===e||e.contains(h));};if(!on(y))return 0;let a=y,b=y;while(a>y-60&&on(a-1))a--;while(b<y+60&&on(b+1))b++;return b-a+1;};   // how tall the strip through its middle is in which a finger meets it
  const bd=Q('[data-ct="fs-board"]'),bub=Q('[data-ct="fs-bubble"]'),box=Q('[data-ct="fs-bubble-txt"]'),w=Q('[data-ct="fs-txt"]'),hd=Q('[data-ct="fs-bubble-head"]'),cnt=Q('[data-ct="fs-count"]'),go=Q('[data-ct="fs-go"]'),sk=Q('[data-ct="fs-skip"]'),hint=bub&&bub.querySelector('[data-ct="mvb-hint"]');
  const groups={},marks={},lit=[],pw=[];let n=0;const key={};if(bd)for(const c of bd.querySelectorAll('[data-sq]')){const i=c.querySelector('img');if(i){pw.push(Math.round(i.getBoundingClientRect().width/c.getBoundingClientRect().width*1000)/1000);const s=i.getAttribute('src'),k=key[s]||(key[s]=++n);(groups[k]=groups[k]||[]).push(c.dataset.sq);}if(c.dataset.mark)marks[c.dataset.sq]=c.dataset.mark;if(c.dataset.lit)lit.push(c.dataset.sq);}
  const btns={};for(const ct of ['fs-back','fs-menu','fs-hint','fs-show','fs-flip','fs-prev','fs-count-box','fs-next','fs-bubble-close','fs-line']){const e=Q('[data-ct="'+ct+'"]');if(e&&vis(e))btns[ct]=Object.assign(R(e),{met:under(e),off:!!e.disabled});}
  const small=[],off=[];const root=document.getElementById('root')||document.body,tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let x;
  while((x=tw.nextNode())){const t=(x.textContent||'').replace(/\s+/g,' ').trim(),p=x.parentElement;if(!t||!p||!vis(p)||(bd&&bd.contains(p)))continue;const g=document.createRange();g.selectNodeContents(x);const q=g.getBoundingClientRect();if(q.width<1||q.height<1)continue;
    if(!p.closest('[data-ct="fs-bar"],[data-ct="fs-bubble"],[data-ct="fs-line"],[data-ct="fs-row"],[data-ct="fs-count-row"],[data-ct="fs-pick"],[data-ct="fs-promo"]'))continue;                // this page's own words
    const f=parseFloat(getComputedStyle(p).fontSize);if(f<12)small.push(t.slice(0,30)+' at '+f);if(q.left<-0.5||q.right>innerWidth+0.5||q.top<-0.5||q.bottom>innerHeight+0.5){if(!(box&&box.contains(p)))off.push(t.slice(0,30)+' '+r1(q.left)+'..'+r1(q.right)+' x '+r1(q.top)+'..'+r1(q.bottom));}}
  const cs=box?getComputedStyle(box):null,title=Q('[data-ct="fs-bar"] [data-ct="top-title"]'),bar=Q('[data-ct="fs-bar"]');
  let last=null;if(box){const a=box.scrollTop;box.scrollTop=box.scrollHeight;const e=box.lastElementChild||box;const q=e.getBoundingClientRect(),c=box.getBoundingClientRect();last={b:r1(q.bottom),in:q.bottom<=c.bottom+0.6,st:box.scrollTop};box.scrollTop=a;}
  return {vw:innerWidth,vh:innerHeight,title:T(title),bar:R(bar),bubble:R(bub),folded:!!Q('[data-ct="fs-line"]'),head:T(hd),words:T(w),ink:w?(w.dataset.ink||null):null,count:T(cnt),go:go?Object.assign(R(go),{txt:T(go),met:under(go),reach:reach(go)}):null,
    skip:sk?Object.assign(R(sk),{txt:T(sk),met:under(sk),reach:reach(sk)}):null,hint:T(hint),box:box?Object.assign(R(box),{sh:box.scrollHeight,ch:box.clientHeight,st:box.scrollTop,fs:parseFloat(cs.fontSize),lh:parseFloat(cs.lineHeight),pt:parseFloat(cs.paddingTop)||0,last}):null,
    board:R(bd),pw:[...new Set(pw)] /* a piece's size, in squares: 1.06 on every board (24 Dec 2026) */,groups:Object.values(groups).map(a=>a.sort()),marks,lit,row:R(Q('[data-ct="fs-row"]')),nav:R(Q('[data-ct="fs-count-row"]')),navTxt:T(Q('[data-ct="fs-count-txt"]')),navSub:T((Q('[data-ct="fs-count-txt"]')||{}).nextElementSibling),btns,small,off,promo:!!Q('[data-ct="fs-promo"]'),pick:!!Q('[data-ct="fs-pick"]'),
    place:localStorage.getItem('ct_firststeps'),d3:localStorage.getItem('ct_daily3')};});
/* the kinds of piece of a position, each as the squares it stands on: what READ's groups must be */
const kinds=(g)=>{const o={};for(const s of ALL){const p=at(g,s);if(p)(o[p.c+p.t]=o[p.c+p.t]||[]).push(s);}return Object.values(o).map(a=>a.sort());};
const sameSets=(a,b)=>JSON.stringify(a.map(x=>x.join(' ')).sort())===JSON.stringify(b.map(x=>x.join(' ')).sort());
const boxEq=(a,b)=>!!a&&!!b&&['l','t','w','h'].every(k=>Math.abs(a[k]-b[k])<=0.5);
const xy=(a)=>a?a.l+','+a.t+' '+a.w+'x'+a.h:'no board';
/* What the count says: "Lesson 6 of 10" over "First steps". Beside a sideways board, in a column under 300 wide (568x320), "6 of 10": the app leaves the word out there, and the line under it says what of (LS30, d03b6598). */
const countSays=(r,l)=>{const short=!!r.nav&&!!r.board&&r.nav.l>=r.board.r-0.5&&r.nav.w<300;return r.navSub==='First steps'&&new RegExp('^'+(short?'':'Lesson ')+l+' of 10 ?\u25be?$').test(r.navTxt||'');};
async function tapSq(b,s,wait){const p=await b.page.evaluate((s)=>{const e=document.querySelector('[data-ct="fs-board"] [data-sq="'+s+'"]');if(!e)return null;const q=e.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};},s);if(!p)throw new Error('no square '+s+' on the board');await b.page.mouse.click(p.x,p.y);await b.settle(wait==null?130:wait);}
async function tapCt(b,ct,wait){const p=await b.page.evaluate((ct)=>{const e=[...document.querySelectorAll('[data-ct="'+ct+'"]')].find(x=>{const q=x.getBoundingClientRect();return q.width>1&&q.height>1;});if(!e)return null;const q=e.getBoundingClientRect();return {x:q.left+q.width/2,y:q.top+q.height/2};},ct);if(!p)return false;await b.page.mouse.click(p.x,p.y);await b.settle(wait==null?250:wait);return true;}
/* A WAIT FOR THE THING AND NOT FOR A TIME [batch 18, B60, 25 Dec 2026: test 545 was stopped at its 900 seconds on a quiet machine; of 114 s of one walk 108 were fixed waits]. The page is asked at every frame whether it
   has come. ms is how long after the tap it was read before; when they are over the page is read as it stands, so what comes later than it was allowed to is as red as it was, and what has come is not waited for any
   longer. Then the page has `tail` to draw it. */
async function until(b,f,arg,ms,tail){await b.page.waitForFunction(f,arg,{timeout:ms,polling:'raf'}).catch(()=>{});await b.settle(tail==null?100:tail);}
/* what a tap did is drawn: the page answers a click inside it and fits the bubble to its words in the frame after, so two of its own frames are waited for (however long they take) and 40 ms more */
const drawn=(b)=>b.page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,40)))));
const pieces=(b)=>b.page.evaluate(()=>[...document.querySelectorAll('[data-ct="fs-board"] [data-sq]')].map(c=>{const i=c.querySelector('img');return i?c.dataset.sq+i.getAttribute('src'):'';}).join('|'));   // what stands where, in one string
const backTo=(b,p,ms)=>until(b,(p)=>[...document.querySelectorAll('[data-ct="fs-board"] [data-sq]')].map(c=>{const i=c.querySelector('img');return i?c.dataset.sq+i.getAttribute('src'):'';}).join('|')===p,p,ms);   // the board is what it was
const past=(b,ct,t,ms)=>until(b,([ct,t])=>{const e=document.querySelector('[data-ct="'+ct+'"]'),x=e?(e.innerText||'').replace(/\s+/g,' ').trim():'';return !!x&&x!==t;},[ct,t],ms);   // that place has other words now
const pastHead=(b,h,ms)=>past(b,'fs-bubble-head',h,ms);   // another step is up: no two steps of the course have one title
/* A PERSON'S PACE after a tap whose button goes with it (a tile, Go on): the app takes a second tap within 350 ms and 24 points for the same one (HM14), so the next is 450 ms after it at the soonest. t: when it was tapped */
const pace=(b,t)=>b.settle(Math.max(0,450-(Date.now()-t)));
/* Discover, by its words; the tile of the course, by its words */
// a button by its words, brought on the screen as a finger would; row: only in the row that has these words too
async function tapWords(b,src,wait,row){const at=await b.page.evaluate(async([src,row])=>{const re=new RegExp(src,'iu'),t=e=>(e.innerText||'').replace(/\s+/g,' ').trim(),R=row&&new RegExp(row,'iu');const el=[...document.querySelectorAll('button')].find(x=>re.test(t(x))&&x.getBoundingClientRect().width>1&&(!R||R.test(t(x.parentElement))));if(!el)return null;el.scrollIntoView({block:'center'});await new Promise(r=>setTimeout(r,200));const r=el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};},[src,row||null]);if(!at)return false;await b.page.mouse.click(at.x,at.y);await b.settle(wait||700);return true;}
async function discover(b){await b.home();await b.tile('Discover');await until(b,()=>[...document.querySelectorAll('button')].some(e=>/Read chess notation/.test(e.innerText||'')&&e.getBoundingClientRect().width>1),null,800,200);}
const TILE=(b)=>b.page.evaluate(()=>{const tx=e=>(e.innerText||'').replace(/\s+/g,' ').trim();const R=e=>{const q=e.getBoundingClientRect();return {l:q.left,t:q.top,r:q.right,b:q.bottom,w:q.width,h:q.height,x:q.left+q.width/2,y:q.top+q.height/2};};
  const t=[...document.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().width>1);const f=t.find(e=>/First steps/.test(tx(e))&&!/Read chess notation/.test(tx(e))),n=t.find(e=>/Read chess notation/.test(tx(e))&&!/First steps/.test(tx(e)));
  const met=e=>{const q=R(e),h=document.elementFromPoint(q.x,q.y);return !!h&&(h===e||e.contains(h));};return {first:f?Object.assign(R(f),{txt:tx(f),met:met(f)}):null,note:n?Object.assign(R(n),{txt:tx(n),met:met(n)}):null,vw:innerWidth,vh:innerHeight};});
async function openCourse(b){await discover(b);const t=await TILE(b);if(!t.first)return t;const t0=Date.now();await b.page.mouse.click(t.first.x,t.first.y);await until(b,()=>{const e=document.querySelector('[data-ct="fs-board"]');return !!e&&e.getBoundingClientRect().width>1;},null,800,200);await pace(b,t0);return t;}
/* the Tactics page's board at this size, on the page the app opens from its tile */
async function tacticsBoard(b){await discover(b);const ok=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>/Tactics & strategy/.test(x.innerText||'')&&x.getBoundingClientRect().width>1);if(!e)return false;e.click();return true;});await b.settle(900);
  const g=ok?await b.board():null;return g?{l:Math.round(g.x*10)/10,t:Math.round(g.y*10)/10,w:Math.round(g.w*10)/10,h:Math.round(g.h*10)/10}:null;}

/* THE WALK of lessons o.from to o.to, the page standing on the first step of lesson o.from. o: {T (the prefix of a line), all (every wrong tap of the document, or the first of each step),
   roomy (true where every step's words must show without scrolling), type (the words' size and line, 14 on 18 where it is not said; an upright iPad's are 18 on 25, LY37, gate 591), ins [top, bottom, left, right], tac (the Tactics board), D (words()), pic (async(name) => a picture), play (async
   (b,st,d,id,W) => the steps where he plays on: gate 545's)}. It answers W, the findings of each kind with how many readings each had, for the gate to say. */
async function walk(b,o){const W={steps:0,up:[],eye:[],eyeN:0,bulb:[],bulbN:0,wrong:[],wrongN:0,right:[],rightN:0,done:[],ends:[],endN:0,moved:[],reads:0,words:[],wordsN:0,scrolled:0,small:[],off:[],bub:[],btn:[],btnN:0,taps:0,go:[],goN:0,stopped:null,play:[],playN:0};
  const ins=o.ins||[0,0,0,0];let b0=null;
  const see=async(id,what)=>{const r=await READ(b);W.reads++;if(!b0)b0=r.board;if(!boxEq(r.board,b0))W.moved.push(id+' '+what+': '+xy(r.board));
    if(r.small.length)W.small.push(id+' '+r.small[0]);if(r.off.length)W.off.push(id+' '+what+': '+r.off[0]);
    if(r.bubble&&r.board&&r.bar){const up=r.bubble.b<=r.board.t+0.5,side=r.bubble.l>=r.board.r-0.5;if(!(up||side)||r.bubble.t<r.bar.b-0.5||r.bubble.l<ins[2]-0.5||r.bubble.r>r.vw-ins[3]+0.5||r.bubble.b>r.vh-ins[1]+0.5)W.bub.push(id+' '+what+': the bubble '+xy(r.bubble)+', the board '+xy(r.board)+', the top row ends '+r.bar.b);}
    if(r.box){W.wordsN++;const w=o.type||[14,18];if(Math.abs(r.box.fs-w[0])>0.05||Math.abs(r.box.lh-w[1])>0.05)W.words.push(id+' '+what+': '+r.box.fs+' on '+r.box.lh);const cut=r.box.sh>r.box.ch+1;if(cut)W.scrolled++;
      if(cut&&o.roomy)W.words.push(id+' '+what+': '+r.box.ch+' of '+r.box.sh+' shown');else if(cut&&(!r.box.last||!r.box.last.in||Math.abs((r.box.ch-r.box.pt)/r.box.lh-Math.round((r.box.ch-r.box.pt)/r.box.lh))>0.12))W.words.push(id+' '+what+': cut inside a line or not reached by scrolling ('+r.box.ch+' of '+r.box.sh+', '+r.box.pt+' over the first line)');}   /* KEYED [B33, 24 Dec 2026]: the points over the first line (4 on the smallest phone, where the title runs into the words) are no part of a line: 76 is 4 and four lines of 18. The sum left them out, and every bubble that scrolls there was red */
    return r;};
  const press=async(ct)=>{W.taps++;const ok=await tapCt(b,ct,0);await drawn(b);return ok;},tap=async(s)=>{W.taps++;await tapSq(b,s,0);await drawn(b);};
  const goOn=async(h,ms)=>{const t0=Date.now();await press('fs-go');await pastHead(b,h,ms);await pace(b,t0);};
  try{for(let l=o.from;l<=o.to;l++){const F=E.FSTEPS[l-1],DL=o.D[l-1];
    for(let j=0;j<F.steps.length;j++){const st=F.steps[j],d=DL.steps[j],id=l+'.'+(j+1);W.steps++;const fill=(t,q)=>t.replace('{sq}',q).replace('{f}',q[0]).replace('{r}',q[1]);
      const g0=game(st.k==='tell'?st.boards[0]+' b - - 0 1':st.fen),ask0=st.k==='men'?st.ask[0][1]:st.k==='sq'?fill(st.txt,st.ask[0]):st.txt;
      // ── the step is up: its title, its words, its pieces ──
      let r=await see(id,'as it opens');
      if(r.head!==st.head||r.words!==ask0||!sameSets(r.groups,kinds(g0))||r.pw.some(k=>Math.abs(k-1.06)>0.012)||!countSays(r,l)||r.title!=='First steps')W.up.push(id+': "'+r.head+'" / "'+String(r.words).slice(0,50)+'" / '+r.groups.length+' kinds of piece for '+kinds(g0).length+', drawn '+r.pw.join(' and ')+' of a square / "'+r.navTxt+'"');
      if(o.pic&&j===0)await o.pic('lesson-'+l+'-step-1');
      for(const k of ['fs-back','fs-menu','fs-hint','fs-show','fs-flip','fs-prev','fs-count-box','fs-next','fs-bubble-close']){W.btnN++;const q=r.btns[k];if(!q||q.h<44-0.05||q.w<44-0.05||!q.met||q.l<ins[2]-0.5||q.r>r.vw-ins[3]+0.5||q.t<ins[0]-0.5||q.b>r.vh-ins[1]+0.5)W.btn.push(id+' '+k+' '+(q?q.w+'x'+q.h+(q.met?'':' not under a finger'):'absent'));}
      if(st.k==='play'){if(o.play)await o.play(b,st,d,id,W,{see,tap,press,goOn},!!o.all);else W.stopped=id+': a step to play on, and this gate has no player';if(W.stopped)break;}
      else{
      // ── the eye: what is right lights up, and nothing else ──
      const mine0=['sq'].includes(st.k)?[own(st,d,0)[0]]:['line','men','reach','can','tell'].includes(st.k)?own(st,d,0):null;
      await press('fs-show');r=await see(id,'the eye');W.eyeN++;
      if(mine0){if(!same(r.lit,mine0))W.eye.push(id+': lit '+sorted(r.lit).join(' ')+', right '+sorted(mine0).join(' '));}
      else{const a=r.lit.find(s=>{const p=at(g0,s);return p&&p.c==='w';}),t=r.lit.find(s=>s!==a),mv=a&&t?from(g0,a).find(m=>SQ(m.tr,m.tc)===t):null;
        const ok=!!mv&&r.lit.length===2&&(st.k==='go'?(()=>{const w0=way(g0,st.at,st.to),h=Object.assign({},E.makeMove(white(g0),mv),{turn:'w',ep:null}),w1=t===st.to?[]:way(h,t,st.to);return !!w0&&!!w1&&w1.length===w0.length-1;})():does(st,g0,mv));
        if(!ok)W.eye.push(id+': lit '+r.lit.join(' ')+', which is no move that does it');}
      await press('fs-show');
      // ── the bulb: the document's line ──
      await press('fs-hint');r=await see(id,'the bulb');W.bulbN++;if(r.hint!=='\u{1F4A1} '+d.bulb)W.bulb.push(id+': "'+r.hint+'", the document "'+d.bulb+'"');await press('fs-hint');
      // ── the document's wrong taps ──
      const todo=(o.all?d.wrong:d.wrong.slice(0,1)).map(x=>({x,w:wrongTaps(st,x)})),later=todo.filter(e=>e.w&&e.w.board>0);
      const wrong=async(e,g)=>{const {x,w}=e;if(!w){W.wrong.push(id+' "'+x.label+'" cannot be made');return;}const b4=await READ(b),p4=w.legal?await pieces(b):null;for(const s of w.taps)await tap(s);const a=await see(id,'the wrong tap '+x.label);W.wrongN++;const hit=w.taps[w.taps.length-1];
        const single=st.k==='go'&&w.taps.length===1;   // a pawn that cannot be picked up
        if(a.words!==x.line||a.ink!=='bad'||a.marks[single?w.taps[0]:hit]!=='wrong'||a.count!==b4.count&&!w.legal)W.wrong.push(id+' '+x.label+': "'+a.words+'"'+(a.ink==='bad'?'':' not in the red ink')+(a.marks[hit]==='wrong'?'':', the square not marked')+(a.count===b4.count?'':', the count "'+a.count+'" was "'+b4.count+'"')+'; the document "'+x.line+'"');
        if(w.legal){if(sameSets(a.groups,kinds(g)))W.wrong.push(id+' '+x.label+': the move is not shown on the board');await backTo(b,p4,w.back);const c=await see(id,'after the move '+x.label+' is taken back');if(!sameSets(c.groups,kinds(g)))W.wrong.push(id+' '+x.label+': the move is not taken back');}
        else if(!sameSets(a.groups,kinds(g)))W.wrong.push(id+' '+x.label+': the pieces moved');
        if(w.undo)await tap(w.undo);};
      for(const e of todo.filter(e=>!(e.w&&e.w.board>0)))await wrong(e,g0);
      // ── done right, tap by tap ──
      const R=rightOf(d);let okLine=null;
      if(['sq','line','men','reach','can'].includes(st.k)){const asks=st.k==='men'?st.ask.length:1;const found=new Set();let total=0;for(let i=0;i<asks;i++)total+=own(st,d,i).length;if(st.k==='sq')total=own(st,d,0).length;
        for(let i=0;i<asks;i++){const mine=st.k==='line'?[own(st,d,0)[2]]:own(st,d,i);const pc=st.k==='reach'?at(g0,st.at).t:'';
          for(const s of mine){if(found.has(s))continue;await tap(s);found.add(s);if(st.k==='reach'&&'rbq'.includes(pc)){const [r0,c0]=RC(st.at),[r1,c1]=RC(s);let rr=r1-Math.sign(r1-r0),cc=c1-Math.sign(c1-c0);while(rr!==r0||cc!==c0){found.add(SQ(rr,cc));rr-=Math.sign(r1-r0);cc-=Math.sign(c1-c0);}}
            const a=await READ(b);W.rightN++;const all=found.size>=total||st.k==='line';
            if(!all&&total>1&&a.count!==found.size+' of '+total+' found')W.right.push(id+' after '+s+': "'+a.count+'", wanted "'+found.size+' of '+total+' found"');if(a.marks[s]!=='found')W.right.push(id+' '+s+' is not ticked');if(a.ink)W.right.push(id+' '+s+': a red line after a right tap');
            if(st.k==='men'&&i+1<asks&&mine.every(q=>found.has(q))&&a.words!==st.ask[i+1][1])W.right.push(id+': after the '+i+'th kind the words are "'+a.words+'"');
            if(st.k==='sq'&&found.size<total&&a.words!==fill(st.txt,own(st,d,0)[found.size]))W.right.push(id+': the next square asked is "'+a.words+'"');}}
        okLine=st.k==='line'?(st.line.length>2?'The whole diagonal.':st.line>='a'?'The whole '+st.line+'-file.':'The whole '+({1:'1st',2:'2nd',3:'3rd'}[st.line]||st.line+'th')+' rank.'):st.k==='sq'?(total>1?'All '+total+' found.':'That is '+own(st,d,0)[0]+'.'):total>1?'All '+total+' found.':'That is the one.';
        if(st.k==='line'){const a=await READ(b);if(!same(Object.keys(a.marks).filter(k=>a.marks[k]==='found'),own(st,d,0)))W.right.push(id+': the whole line is not lit');}}
      else if(st.k==='tell'){for(let i=0;i<st.boards.length;i++){const g=game(st.boards[i]+' b - - 0 1');if(i){const a=await see(id,'board '+(i+1));if(!sameSets(a.groups,kinds(g))||a.count!==(i+1)+' of '+st.boards.length)W.right.push(id+' board '+(i+1)+' is not up ("'+a.count+'")');}
          for(const e of later.filter(e=>e.w.board===i))await wrong(e,g);const s=own(st,d,i)[0];await tap(s);const a=await READ(b);W.rightN++;const want=R.tell[i].is==='checkmate'?'\u2713 Check, and no way out: checkmate.':'\u2713 No check, and no move: stalemate, a draw.';
          if(a.count!==want)W.right.push(id+' board '+(i+1)+': "'+a.count+'", wanted "'+want+'"');await past(b,'fs-count',a.count,2000);}
        okLine='All '+st.boards.length+' right.';}
      else if(st.k==='go'){const w=way(g0,st.at,st.to);let cur=st.at;for(let k=0;k<w.length;k++){await tap(cur);await tap(w[k]);W.rightN++;
          if(st.promo&&k===w.length-1){let a=await READ(b);if(!a.promo)W.right.push(id+': no choice of a piece on the last rank');else{await press('fs-promo-n');a=await see(id,'a knight chosen');
              if(a.words!=='That is allowed too. But try the queen: no piece can do more.'||a.ink!=='bad')W.right.push(id+': a knight chosen says "'+a.words+'"');await tap(w[k]);await press('fs-promo-q');}}
          else if(k<w.length-1){const a=await READ(b);const want=(k+1)+(k?' moves so far':' move so far');if(!st.promo&&a.count!==want)W.right.push(id+' after '+w[k]+': "'+a.count+'", wanted "'+want+'"');}
          cur=w[k];}
        okLine=st.promo?'A new queen!':'There in '+w.length+(w.length===1?' move. ':' moves. ')+'That is the fewest.';}
      else if(st.k==='do'){const ms=legal(g0).filter(m=>does(st,g0,m)),m=ms[0];await tap(SQ(m.fr,m.fc));await tap(SQ(m.tr,m.tc));W.rightN++;const cap=g0.board[m.tr][m.tc],p=g0.board[m.fr][m.fc];
        okLine=st.test==='out'?(cap?'You took it.':p.t==='k'?'You stepped away.':'You put a piece between.'):st.test==='take'?'Taken.':st.test==='most'?'The '+E.PNAME[cap.t]+' is worth '+WORTH[cap.t]+'. Nothing here is worth more.':st.test==='free'?'A free '+E.PNAME[cap.t]+'. Nothing can take back.'
          :st.test==='check'?'Check!':st.test==='mate'?'Checkmate!':st.test==='castle'?'Castled. King and rook moved together.':'The black pawn is gone.';}
      // ── the step is done: its line, then the line to read with Go on, or the next step by itself ──
      r=await see(id,'done');W.goN++;
      if(r.count!=='\u2713 '+okLine)W.done.push(id+': "'+r.count+'", wanted "\u2713 '+okLine+'"');
      if(st.then){if(r.words!==st.then||!r.go||r.go.txt!=='Go on \u203a'||!r.go.met||r.go.reach<43.5)W.go.push(id+': after it "'+String(r.words).slice(0,40)+'" and '+(r.go?'"'+r.go.txt+'"'+(r.go.reach>=43.5?'':' '+r.go.reach+' to a finger'):'no Go on'));
        await b.settle(1500);const s2=await READ(b);if(s2.head!==st.head)W.go.push(id+': it went on by itself past a line to read');await goOn(st.head,350);}
      else{if(r.go)W.go.push(id+': a Go on with nothing to read');await pastHead(b,st.head,1500);}}
    }
    if(W.stopped)break;
    // ── the lesson is done ──
    const r=await see(l+' end','the end of the lesson');W.endN++;const last=l===10;
    if(r.head!=='Lesson '+l+' is done'||r.words!==F.end||!r.go||r.go.txt!==(last?'Italian Game \u203a':'Next lesson \u203a')||r.go.reach<43.5)W.ends.push(l+': "'+r.head+'" / "'+r.words+'" / '+(r.go?'"'+r.go.txt+'"'+(r.go.reach>=43.5?'':' '+r.go.reach+' to a finger'):'no button'));
    W.lastEnd=r;if(o.pic)await o.pic('lesson-'+l+'-done');
    if(o.atEnd)await o.atEnd(l,r,W);
    if(l<o.to)await goOn(r.head,500);}
  }catch(e){W.stopped=String(e&&e.message||e).split('\n')[0];}
  W.board=b0;return W;}
/* THE STEPS WHERE HE PLAYS ON (lesson 10): a king and a queen against the app's own king, to checkmate. Every move is chosen here from the gates' own table of the ending
   (gates/lone-king-table.js, worked out apart from the app's), never from the page: a queen put where the king takes it and a move that leaves the king no move are made on purpose
   and must be refused with their lines and taken back; a move that wins more slowly than the quickest must be kept; after every kept move the king's answer is read off the board,
   must be legal and hold out as long as any answer could, and the bubble's count must be the table's. o.all: the stalemate is steered to as well (some moves longer). */
const KT=require('../lone-king-table');
async function play(b,st,d,id,W,h3,all){const {see,tap,press,goOn}=h3;let g=game(st.fen),n=0;const say=(x)=>W.play.push(id+': '+x);
  const STALE='Stalemate: Black has no move left, and it is not check. That is only a draw. Leave the king a square.',HANG='The black king takes your queen there.';
  let r=null;for(let k=0;k<30;k++){r=await READ(b);if(/^Checkmate can come in \d+ moves?$/.test(r.count||''))break;await b.settle(300);}
  const far=()=>{const v=KT.keep(g.board,'w');return v==null?null:'Checkmate can come in '+((v+1)/2)+(v>1?' moves':' move');};
  W.playN++;if(r.count!==far())say('as it opens the bubble says "'+r.count+'", the table "'+far()+'"');
  // the eye lights a quickest move
  await press('fs-show');r=await READ(b);{const a=r.lit.find(s=>{const p=at(g,s);return p&&p.c==='w';}),t=r.lit.find(s=>s!==a),mv=a&&t?from(g,a).find(m=>SQ(m.tr,m.tc)===t):null;const best=Math.min(...legal(g).map(m=>{const h=E.makeMove(g,m);if(E.getStatus(h)==='checkmate')return 0;const v=KT.keep(h.board,'b');return v==null?999:v;}));
    const mine=mv?(()=>{const h=E.makeMove(g,mv);if(E.getStatus(h)==='checkmate')return 0;const v=KT.keep(h.board,'b');return v==null?999:v;})():null;W.eyeN++;if(!mv||mine!==best)W.eye.push(id+': the eye lights '+r.lit.join(' ')+', which is not a quickest move by the table');}
  await press('fs-show');
  const opts=()=>legal(g).map(m=>{const h=E.makeMove(g,m),s=E.getStatus(h);return {m,h,s,keep:s==='checkmate'?0:s==='stalemate'?null:KT.keep(h.board,'b'),stale:s==='stalemate'?0:KT.toStalemate(h.board,'b'),hang:s!=='stalemate'&&s!=='checkmate'&&E.getLegal(h).some(x=>!!h.board[x.tr][x.tc])};});
  const make=async(o)=>{await tap(SQ(o.m.fr,o.m.fc));await tap(SQ(o.m.tr,o.m.tc));};
  const refused=async(o,line,what)=>{const p4=await pieces(b);await make(o);const a=await see(id,what);W.playN++;if(a.words!==line||a.ink!=='bad')say(what+' ('+san(g,o.m)+') says "'+a.words+'"');await backTo(b,p4,1550);const c=await see(id,what+', taken back');if(!sameSets(c.groups,kinds(g)))say(what+' ('+san(g,o.m)+') is not taken back');};
  const kept=async(o,what)=>{const k0=men(g,'b')[0];await make(o);
    if(o.s!=='checkmate')await until(b,(s)=>{const e=document.querySelector('[data-ct="fs-board"] [data-sq="'+s+'"]');return !!e&&!e.querySelector('img');},k0,850);   // the black king has left its square, so it has answered
    n++;W.playN++;if(o.s==='checkmate'){g=o.h;return true;}const a=await see(id,what);const occ=[].concat(...a.groups),bk=occ.filter(s=>{const p=at(o.h,s);return !(p&&p.c==='w');})[0];
    const mv=bk?E.getLegal(o.h).find(x=>SQ(x.tr,x.tc)===bk&&o.h.board[x.fr][x.fc].t==='k'):null;if(!mv||occ.length!==3){say(what+' ('+san(g,o.m)+'): the king\'s answer is not a legal move (pieces on '+occ.join(' ')+')'+(a.ink?', and the bubble says "'+a.words+'"':''));return null;}
    const ng=E.makeMove(o.h,mv),v=KT.keep(ng.board,'w'),bestB=Math.max(...E.getLegal(o.h).map(x=>{const q=KT.keep(E.makeMove(o.h,x).board,'w');return q==null?999:q;}));if(v==null||v!==bestB)say(what+' ('+san(g,o.m)+'): the king answers '+bk+', mate in '+v+' half-moves, and could hold out '+bestB);
    g=ng;if(a.count!==far())say(what+': the bubble says "'+a.count+'", the table "'+far()+'"');if(a.ink)say(what+' ('+san(white(o.h),o.m)+'): a red line after a move that still wins: "'+a.words+'"');return false;};
  let did={hang:false,slow:false,stale:false};
  {const o=opts().find(x=>x.hang);if(o){await refused(o,HANG,'a queen put where the king takes it');did.hang=true;}}
  {const os=opts().filter(x=>x.keep!=null&&x.keep>0&&!x.hang),lo=Math.min(...os.map(x=>x.keep)),o=os.filter(x=>x.keep>lo).sort((p,q)=>p.keep-q.keep)[0];if(o){const e=await kept(o,'a move that wins more slowly');if(e===null)return;did.slow=true;}}
  if(all){for(let k=0;k<14&&!did.stale;k++){const os=opts(),now=os.find(x=>x.s==='stalemate');if(now){await refused(now,STALE,'a move that leaves the king no move');did.stale=true;break;}
      const o=os.filter(x=>x.keep!=null&&x.keep>0&&!x.hang&&x.stale!=null).sort((p,q)=>p.stale-q.stale)[0];if(!o)break;const e=await kept(o,'on the way to a stalemate');if(e===null)return;if(e)break;}
    if(!did.stale)say('no move that leaves the king no move came up in 14 moves, so its line was not read');}
  let mated=E.getStatus(g)==='checkmate';for(let k=0;k<30&&!mated;k++){const o=opts().filter(x=>x.keep!=null&&!x.hang).sort((p,q)=>p.keep-q.keep)[0];if(!o){say('no move keeps the mate');return;}const e=await kept(o,'the quickest move');if(e===null)return;mated=e;}
  if(!mated){say('no checkmate in 30 moves');return;}
  r=await see(id,'checkmate');W.goN++;W.rightN+=n;const want='\u2713 Checkmate in '+n+' moves!';if(r.count!==want)W.done.push(id+': "'+r.count+'", wanted "'+want+'"');
  if(!did.hang)say('no move put the queen where the king takes it, so that line was not read');if(!did.slow)say('no slower winning move was there to try');
  if(st.then){if(r.words!==st.then||!r.go||r.go.txt!=='Go on \u203a'||!r.go.met||r.go.reach<43.5)W.go.push(id+': after it "'+String(r.words).slice(0,40)+'" and '+(r.go?'"'+r.go.txt+'"':'no Go on'));await goOn(st.head,350);}
  else{if(r.go)W.go.push(id+': a Go on with nothing to read');await pastHead(b,st.head,1500);}}

/* what a walk found, said as the gate's lines. o: {T, tc, tac, cell, span} */
function sayWalk(W,o){const T=o.tc,P=o.T,n=(a)=>a.length?' - '+a.length+' wrong':'';
  L.say(!W.stopped&&W.steps===o.steps&&W.up.length===0,T+'f '+P+'every step of '+o.span+' comes up with its title, its words and its pieces, under "First steps" and "Lesson n of 10" ('+W.steps+' of '+o.steps+' steps walked'+(W.stopped?', STOPPED: '+W.stopped:'')+')'+n(W.up),W.up.slice(0,6));
  L.say(!!W.board&&!!o.tac&&boxEq(W.board,o.tac)&&W.moved.length===0&&W.reads>=o.steps*4,T+'e '+P+'the board is the Tactics board ('+xy(W.board)+', Tactics '+xy(o.tac)+') and has not moved in '+W.reads+' readings'+n(W.moved),W.moved.slice(0,6));
  L.say(W.eyeN>=o.steps-3&&W.eye.length===0&&W.bulbN>=o.steps-3&&W.bulb.length===0,T+'g '+P+'the eye lights what is right and nothing else ('+W.eyeN+' steps), and the bulb says the document\'s line ('+W.bulbN+')'+n(W.eye.concat(W.bulb)),W.eye.concat(W.bulb).slice(0,6));
  L.say(W.wrongN>=o.steps-3&&W.wrong.length===0,T+'h '+P+'a wrong tap gets the document\'s line in the red ink, counts nothing and marks its square; a wrong move is shown and taken back ('+W.wrongN+' wrong taps made)'+n(W.wrong),W.wrong.slice(0,6));
  L.say(W.rightN>=o.steps&&W.right.length===0&&W.done.length===0&&W.go.length===0&&W.goN>=o.steps-3,T+'i '+P+'done right the count runs up with the rules, each step ends with its own line, a line to read waits for Go on and the others go on by themselves ('+W.rightN+' right taps, '+W.goN+' steps ended)'+n(W.right.concat(W.done,W.go)),W.right.concat(W.done,W.go).slice(0,8));
  L.say(W.endN===o.lessons&&W.ends.length===0,T+'i '+P+'each lesson ends with its last line and the way on ('+W.endN+' of '+o.lessons+' ends read)'+n(W.ends),W.ends.slice(0,5));
  L.say(W.wordsN>=o.steps*4&&W.words.length===0&&W.bub.length===0&&W.off.length===0,T+'j '+P+'the words are '+(o.type||[14,18]).join(' points on ')+', '+(o.roomy?'all of them shown at every step':'in whole lines'+(W.scrolled?', the rest of '+W.scrolled+' readings reached by scrolling the bubble':', all shown'))+'; the bubble stays off the board, under the top row and on the screen ('+W.wordsN+' readings)'+n(W.words.concat(W.bub,W.off)),W.words.concat(W.bub,W.off).slice(0,8));
  L.say(W.btnN>=o.steps*8&&W.btn.length===0&&W.small.length===0,T+'k '+P+'no words of the page under 12 points, and Back, the menu, the bulb, the eye, Flip, Previous, the count and Next and the bubble\'s close are 44 and under a finger at every step ('+W.btnN+' read)'+n(W.btn.concat(W.small)),W.btn.concat(W.small).slice(0,8));}

module.exports={E,FROM_FILE,LESSONS,words,rightOf,where,own,does,way,wrongTaps,node,walk,play,sayWalk,countSays,READ,TILE,tapSq,tapCt,tapWords,until,drawn,pace,discover,openCourse,tacticsBoard,kinds,sameSets,boxEq,xy,game,white,legal,from,men,king,san,at,hits,same,sorted,uniq,SQ,RC,ALL,DOC,WORTH};
