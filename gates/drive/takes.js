// gates/drive/takes.js - COACH'S TAKE OF ANY REVIEWED GAME, READ IN NODE (batch 18, B12: RV84 and RV85). No browser, no engine, nothing sent anywhere: for games that are not in the
// repository, on the machine that has them.
//   node gates/drive/takes.js <file.json> [more files]        CT_SRC=<path> reads another chess.jsx (the take before a change)
// A file holds one game or a list of games. id and side ('w', 'b' or null for a game that is not his) stand beside any of these three:
//   1. {review}               the review as the app holds it on screen: in the page, once the review has opened, JSON.stringify(window.__ctReview). The whole of the take, reasons included.
//                             (Such an object may also be the file itself; its side is summary.userColor.)
//   2. {pgn, entry}           the review as the app stores it: one value of localStorage ct_evalcache (evW, ev2W, bU, aU, pvU, thU, d2U, ag) and the game it is of. Graded again here by the
//                             app's own functions (gates/drive/audit-games.js build). The whole of the take too.
//   3. {pgn, grades, cp}      a table: the grade of every half move ('Book', 'Best', 'Mistake', ...) and the score before the first and after every move, in hundredths of a pawn from White's
//                             side (a mate as 99000 or -99000). The parts of the game are whole; a reason comes from the board alone, because the engine's lines are not in a table.
// It prints for each game: the id, his side, the result, how many of that side's Mistakes and Blunders fell in each part of the game (opening/middlegame/endgame), and the take, its parts parted by ' | '
// (RV85), with a note where the first needs more than the closed box's two lines.
// The three functions, for whoever calls them: E=require('./gates/engine-extract.js'); E.revParts(rv) the part each move was made in (0, 1, 2); E.takeParts(rv,'') the take as the summary prints it, part by part.
'use strict';
const fs=require('fs');const AG=require('./audit-games');
const GR=/^(Mistake|Blunder)$/;
// the counts the summary shows for each side, which the take reads
function counts(E,rv){const bk=rv.summary.book||0;for(const s of ['w','b']){const c={};let n=0;rv.analysis.forEach((a,i)=>{if(rv.positions[i].turn!==s)return;const L=E.effLabel(a.cls,i,bk)||'';if(L!=='Book')n++;c[L]=(c[L]||0)+1;});rv.summary[s]={moves:n,counts:c};}return rv;}
function table(E,g){const st=E.pgnStart(g.pgn),R=E.loadSANs(E.parsePGN(g.pgn),st.game),N=R.plies.length;if(!R.ok)throw new Error('the moves could not be read');
  if(g.grades.length!==N||g.cp.length!==N+1)throw new Error(N+' half moves, '+g.grades.length+' grades (one each) and '+g.cp.length+' scores (one more)');
  const A=g.grades.map((L,i)=>{const s=R.positions[i].turn==='w'?1:-1,b=g.cp[i],a=g.cp[i+1],ev=(x)=>Math.max(-99,Math.min(99,x/100));
    return {cls:{label:L},loss:Math.max(0,Math.min(1500,s*(b-a))),wdrop:Math.max(0,E.winPct(s*b)-E.winPct(s*a)),evalBefore:ev(b),evalAfter:ev(a)};});
  return {analysis:A,plies:R.plies,positions:R.positions,plyBase:st.plyBase||0,summary:{book:0},headers:{}};}
function read(E,g){const head=(rv,pgn)=>{rv.headers=Object.assign(E.parsePGNHeaders(pgn||''),rv.headers&&rv.headers.Result?rv.headers:{});return rv;};
  if(g.review||(g.analysis&&g.positions)){const rv=g.review||g;if(!rv.summary)throw new Error('a review with no summary');if(g.side!==undefined&&g.review)rv.summary.userColor=g.side;return rv;}
  const rv=g.entry?head(AG.build(E,{pgn:g.pgn,entry:Object.assign({pvU:[],thU:{}},g.entry)},g.id||'a game'),g.pgn):g.grades?head(table(E,g),g.pgn):null;
  if(!rv)throw new Error('none of the three forms: review, {pgn, entry} or {pgn, grades, cp}');counts(E,rv);rv.summary.userColor=(g.side==='w'||g.side==='b')?g.side:null;return rv;}
// {id, side, result, parts:[n, n, n], take} of one game
function take(E,g,id){const rv=read(E,g),uc=rv.summary.userColor||null,P=E.revParts(rv),n=[0,0,0];rv.analysis.forEach((a,i)=>{if(uc&&E.revMover(rv,i)!==uc)return;if(a&&a.cls&&GR.test(a.cls.label||''))n[P[i]]++;});
  const T=typeof E.takeParts==='function'?E.takeParts(rv,''):[E.coachTake(rv)];let two='';if(T.length>1)try{const L=require('./lay-lines'),rest=351-2-16-6-(22+L.width('more \u25be',13,true)),k=L.lay(T[0],{px:13,first:rest-L.width("Coach's take",13,true)-6,rest,icons:true,tied:true}).length;if(k>2)two=' ('+k+' LINES)';}catch(e){}   // RV85: the closed box on his phone holds two (the gates' font)
  return {id:g.id||id,side:uc,result:(rv.headers&&rv.headers.Result)||'*',parts:n,take:T.join(' | ')+two};}
module.exports={read,take};
if(require.main===module){const E=require('../engine-extract.js'),files=process.argv.slice(2);if(!files.length){console.error('usage: node gates/drive/takes.js <file.json> [more files] - the head of this file says what goes in');process.exit(2);}
  console.log('chess.jsx '+E.SRC_PATH+' md5 '+E.SOURCE_MD5);let bad=0;
  for(const f of files){const o=JSON.parse(fs.readFileSync(f,'utf8')),list=Array.isArray(o)?o:[o];list.forEach((g,k)=>{const id=require('path').basename(f).replace(/\.json$/,'')+(list.length>1?(' '+(k+1)):'');
      try{const r=take(E,g,id);console.log(r.id+' '+(r.side||'no side')+' '+r.result+' ['+r.parts.join('/')+'] '+r.take);}catch(e){bad++;console.log((g&&g.id||id)+' NOT READ: '+e.message);}});}
  process.exit(bad?1:0);}
