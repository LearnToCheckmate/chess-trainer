'use strict';
// GEOMETRY [batch 18 B10, RV54]: his phone (kunal761, 375x761, R19) and it sideways (w812h375). The reader is the same on every screen (it never sees one);
// the two sizes are where the pasted game's review is opened and read back.
// INPUT SPACE: 100 hand-written texts (gates/drive/pgn-texts.js: side lines one, two, three and five deep, comments with brackets and moves in them,
// ; and % lines, $ codes, marks, clocks, results in odd places, two games, a phone's and a book's ways of writing a move, 22 broken texts and 6 with no game to play), his own
// games in the repository with side lines and comments made around them, those same texts broken in eleven ways, and his games as chess.com gives them.
// NEVER VISITS: his phone's own stored games (what is in the repository stands for them), a game typed in another language's piece letters (it stops at
// the first one and says so).
// THE ENGINE BRANCH, STATED: the two launches pass ct_pool '3'; no assertion reads an engine number.
// gates/regress/447-a-pasted-game-is-read-move-for-move.js - A PASTED GAME IS READ MOVE FOR MOVE, OR SAYS WHERE IT STOPPED. TC-RV54-a..i.
//
// WHY [batch 18 RV54; jobs/a-pasted-game-strips-side-lines-however-deep-2026-12-23, his pick in chat between 9:58am and 10:14am ET Wed 23 Dec 2026, from
// the app audit's finding A3-02]: the reader took side lines out with one pattern that sees only the innermost ( ), so a side line inside a side line
// left the outer one's moves in the game. MEASURED on the tree before (7e437603): the audit's 20 half-move game was reviewed as 12, the last two
// (6. O-O O-O) never played, with "White won" on a level position; its annotated game as 2 half-moves of 7.
//  TC-RV54-a every whole text gives every move of its main line and no other, and no note;
//  TC-RV54-b every broken text gives only the moves before the break, and says where it stopped and why (the words too);
//  TC-RV54-c his games with side lines up to three deep, comments, codes and results made around them: every move, no note - and the simple second reader
//            (innermost brackets out, again and again) says the same;
//  TC-RV54-d the same texts broken on purpose (a mistyped, wrong or missing move, a bracket gone, a line lost, a copy cut off, stray words): never a move
//            that is not the game's, and a note whenever a move is missing;
//  TC-RV54-e his games as chess.com gives them come out exactly as the reader before gave them, letter for letter (the stored reviews are keyed by it);
//  TC-RV54-f the server's copy of the reader gives the same;
//  TC-RV54-g (screen) the audit's two games pasted: 20 and 7 half-moves reviewed, the ones that were played, and no note;
//  TC-RV54-h (screen) a side line that never closes: the moves before it, and the summary says so in words;
//  TC-RV54-i zero app errors.
// KNOW ITS LIMIT: a text that simply ends early, or loses its last move with nothing after it to show that, says nothing and cannot (TC-RV54-d counts
// those apart); a move put in another's place that happens to fit is that move.
// CONTROL-RECORD: 2ce9e186 2026-12-23 total=13 red=7 scope=env:CT_G447_ONLY=text,made,his how=RV54, the reader before it put back in parsePGN's place (one pattern, the innermost brackets only; break rv54-the-reader-before-is-back): 35 of 72 whole texts read right (the audit's two games, side lines three and five deep and comments with brackets among the wrong ones), 3 of 22 broken texts stopped where they should, 0 of 16 of his games with side lines made around them, and 150 broken copies with moves that are not the game's; his 81 games as they are and the server's copy stay green, as they should
const fs=require('fs'),path=require('path');
const L=require('../lib');const R=require('../drive/review');const E=require('../engine-extract.js');const X=require('../drive/pgn-texts.js');
const readText=(p)=>{const st=E.pgnStart(p),s=E.parsePGN(p),r=E.loadSANs(s,st.game),c=E.pgnCut(r,st.plyBase||0);return {got:r.plies.map(x=>x.san),ok:r.ok,cut:c,s};};
// the reader before RV54, whole: right on any game with no side lines, which is every game his accounts hold
const before=(pgn)=>{let t=pgn.replace(/\[[^\]]*\]/g,' ').replace(/\{[^}]*\}/g,' ').replace(/(^|\n)%[^\n]*/g,'$1').replace(/;[^\n]*/g,' ').replace(/\([^()]*\)/g,' ').replace(/\$\d+/g,' ').replace(/\d+\.(\.\.)?/g,' ').replace(/\b(1-0|0-1|1\/2-1\/2|\*)\b/g,' ').replace(/0-0-0/g,'O-O-O').replace(/0-0/g,'O-O');
  return t.trim().split(/\s+/).filter(x=>x.length>0&&/[a-hKQRBNO]/.test(x));};
const split=(t)=>{const out=[];let cur='',body=false;for(const ln of String(t).replace(/\r\n/g,'\n').split('\n')){if(/^\[\w+ "/.test(ln)&&body){out.push(cur);cur='';body=false;}cur+=ln+'\n';if(ln.trim()&&ln[0]!=='[')body=true;}if(body)out.push(cur);return out;};
const his=()=>{const g=split(fs.readFileSync(path.join(L.ROOT,'gates/fixtures/kunal/kunal-40.pgn'),'utf8'));const d=path.join(L.ROOT,'claude/agents/bench/pgn');for(const f of fs.readdirSync(d).filter(f=>/\.pgn$/.test(f)).sort())g.push(...split(fs.readFileSync(path.join(d,f),'utf8')));
  const P=JSON.parse(fs.readFileSync(path.join(L.ROOT,'gates/fixtures/chesscom-panels.json'),'utf8'));(P.rows||[]).forEach(r=>{if(r&&typeof r.pgn==='string')g.push(...split(r.pgn));});return g;};
const bare=(a)=>a.map(x=>x.replace(/[+#]/g,''));const starts=(a,w)=>{const x=bare(a),y=bare(w);return x.length<=y.length&&x.every((v,i)=>v===y[i]);};
const see=(b)=>b.page.evaluate(()=>{const T=(s)=>{const e=document.querySelector(s);return e?(e.innerText||'').replace(/\s+/g,' ').trim():null;};const rv=window.__ctReview;
  return {plies:rv?rv.plies.map(p=>p.san).join(' '):null,cut:T('[data-ct="rev-cut"]'),note:T('[data-ct="rev-cut-note"]'),chips:document.querySelectorAll('[data-mstrip] span[style*="cursor: pointer"]').length};});
L.run(async()=>{const ONLY=process.env.CT_G447_ONLY||'';const on=(k)=>!ONLY||ONLY.split(',').includes(k);   // CT_G447_ONLY=text,made,his,kunal761,w812h375 runs some blocks (controls; never the graded run)
  if(on('text')){const W=X.TEXTS.filter(t=>t.cut===null),B=X.TEXTS.filter(t=>t.cut),Z=X.TEXTS.filter(t=>'none' in t);const bad=(ts,f)=>ts.filter(t=>{try{return !f(t,readText(t.pgn));}catch(e){t.threw=String(e).slice(0,80);return true;}}).map(t=>t.name+(t.threw?' ('+t.threw+')':''));
    L.say(W.length>=70&&B.length>=20&&Z.length>=5,'node: TC-RV54-a DENOMINATOR '+W.length+' whole texts, '+B.length+' broken ones, '+Z.length+' with nothing to play');
    const w=bad(W,(t,r)=>r.got.join(' ')===t.want&&!r.cut);L.say(w.length===0,'node: TC-RV54-a every whole text gives every move of its main line, no other, and no note ('+(W.length-w.length)+' of '+W.length+')',w);
    const deep=W.filter(t=>/ deep$|audit|two side lines/.test(t.name));L.say(deep.length>=6&&!deep.some(t=>w.includes(t.name)),'node: TC-RV54-a among them side lines one, two, three and five deep, and the audit\'s two games ('+deep.map(t=>t.name).join(', ')+')');
    const b=bad(B,(t,r)=>(t.want===''?!!r.s.stop&&r.s.stop.why===t.cut:!!r.cut&&r.cut.why===t.cut)&&r.got.join(' ')===t.want&&(t.no==null||r.cut.no===t.no));L.say(b.length===0,'node: TC-RV54-b every broken text gives the moves before the break and says where it stopped and why ('+(B.length-b.length)+' of '+B.length+')',b);
    const z=bad(Z,(t,r)=>r.got.length===0&&((r.s.stop&&r.s.stop.why)||null)===t.none);L.say(z.length===0,'node: TC-RV54-b a text with no game in it gives no moves ('+(Z.length-z.length)+' of '+Z.length+')',z);
    const says=(nm)=>{const t=B.find(x=>x.name===nm),r=t&&readText(t.pgn);return r&&r.cut?E.cutHead(r.cut)+' '+E.cutWhy(r.cut):null;};const tail=' Only the moves before it are reviewed.';
    const WORDS=[['a mistyped move','Couldn\u2019t read past move 6. Black\u2019s \u201cb4\u201d can\u2019t be played there.'],['a square that does not exist','Couldn\u2019t read past move 2. White\u2019s \u201cNf9\u201d is not a move.'],['a side line never closed','Couldn\u2019t read past move 2. A side line opens there with ( and never closes.'],
      ['a comment never closed','Couldn\u2019t read past move 2. A comment opens there with { and never closes.'],['Black\'s move missing','Couldn\u2019t read past move 2. One of its two moves is missing there.'],['a whole move missing','Couldn\u2019t read past move 3. Move 3 is missing there.'],['three moves missing','Couldn\u2019t read past move 3. Moves 3 to 5 are missing there.'],
      ['a semicolon that hides the rest','Couldn\u2019t read past move 2. A ; there hides the rest of its line.'],['a side line with no opening bracket','Couldn\u2019t read past move 5. Black\u2019s move 5 is given twice.']].map(([n,t])=>[n,t+tail]);
    const off=WORDS.filter(([n,t])=>says(n)!==t).map(([n])=>n+': '+says(n));L.say(off.length===0,'node: TC-RV54-b the words for each reason ('+(WORDS.length-off.length)+' of '+WORDS.length+'), as '+JSON.stringify(says('a side line never closed')),off);
    const C=require('../../functions/review-core.gen.js');const sv=X.TEXTS.filter(t=>{const a=C.parsePGN(t.pgn),b2=E.parsePGN(t.pgn);return a.join(' ')!==b2.join(' ')||JSON.stringify(a.stop)!==JSON.stringify(b2.stop);}).map(t=>t.name);L.say(sv.length===0,'node: TC-RV54-f the server\'s copy of the reader gives the same on all '+X.TEXTS.length+' texts',sv);
  }
  const H=his();
  if(on('his')){const df=[];let n=0;for(const g of H){const a=before(g),s=E.parsePGN(g);n+=s.length;if(a.join(' ')!==s.join(' ')||s.stop||s.doubt||s.raw.length)df.push((/\[Link "([^"]*)"/.exec(g)||/\[White "([^"]*)"/.exec(g)||[])[1]);}
    L.say(H.length>=70&&df.length===0,'node: TC-RV54-e his '+H.length+' games in the repository ('+n+' half-moves) come out letter for letter as the reader before gave them',df.slice(0,5));}
  if(on('made')){const M=X.maker(E);const src=H.map(g=>E.parsePGN(g)).filter(s=>s.length>24);const N=+(process.env.CT_G447_N||16);let wrong=[],plain=[],nb=0,ends=0;const notHis=[],silent=[],falseNote=[],per={};let br=0;
    for(let k=0;k<N;k++){const seed=101+k*7919;M.reseed(seed);const g=M.pick(src),w=g.slice(0,14+M.R(Math.min(34,g.length-14)+1)),t=M.text(w,seed+3);br+=(t.match(/\(/g)||[]).length;const r=readText(t);if(r.got.join(' ')!==w.join(' ')||r.cut)wrong.push(seed);if(X.simple(t).join(' ')!==w.join(' '))plain.push(seed);
      for(const nm of Object.keys(M.BREAKS)){M.reseed(seed+11);const x=M.BREAKS[nm](t);if(!x||x===t)continue;nb++;per[nm]=(per[nm]||0)+1;const q=readText(x),id=nm+' '+seed;if(!starts(q.got,w)){notHis.push(id);continue;}
        if(q.got.length===w.length){if(q.cut&&!/^(open|shut)/.test(nm))falseNote.push(id);}else if(!q.cut&&q.got.length){if(nm==='cutOff'||q.got.length===w.length-1)ends++;else silent.push(id);}}}
    L.say(br>=100&&wrong.length===0,'node: TC-RV54-c '+N+' of his games with '+br+' side lines (up to three deep), comments, codes and results made around them: every move, no note ('+(N-wrong.length)+' of '+N+')',wrong);
    L.say(plain.length===0,'node: TC-RV54-c and the simple second reader, which takes the innermost brackets out again and again, says the same',plain);
    L.say(nb>=120&&Object.keys(per).length===Object.keys(M.BREAKS).length&&notHis.length===0,'node: TC-RV54-d '+nb+' broken copies of them ('+Object.keys(per).join(', ')+'): never a move that is not the game\'s',notHis);
    L.say(silent.length===0,'node: TC-RV54-d and whenever a move is missing the reader says so ('+ends+' texts simply end early, with nothing after to show it)',silent);
    L.say(falseNote.length===0,'node: TC-RV54-d and it says nothing when every move was read (a bracket lost after the last move is said, and is not counted here)',falseNote);}
  // -- on the screen --
  const T1=X.TEXTS.find(t=>t.name==='audit nested'),T2=X.TEXTS.find(t=>t.name==='audit annotated'),T3=X.TEXTS.find(t=>t.name==='a side line never closed');
  for(const geo of ['kunal761','w812h375']){if(!on(geo))continue;const T=geo+': TC-RV54';R.shareAnalysis(true);const b=await L.launch({geo,name:'g447-'+geo,store:{ct_pool:'3'}});await b.open();
    for(const [t,n] of [[T1,20],[T2,7]]){let s=null,m=null;try{await R.importPgn(b,t.pgn);s=await see(b);await R.startReview(b);await R.goPly(b,999);m=await see(b);if(t===T1)await b.shot('447-'+geo+'-last');}catch(e){L.note(T+' '+String(e).slice(0,200));}
      L.say(!!s&&s.plies===t.want&&s.cut===null&&!!m&&m.note===null&&m.chips===n,T+'-g the '+t.name.replace('audit ','audit\'s ')+' game is reviewed move for move: '+n+' half-moves, ending '+(s&&s.plies&&s.plies.split(' ').slice(-2).join(' '))+', '+(m&&m.chips)+' in the move list, and no note',{plies:s&&s.plies,cut:s&&s.cut,note:m&&m.note});}
    let s=null;try{await R.importPgn(b,T3.pgn);s=await see(b);await b.shot('447-'+geo+'-stopped');}catch(e){L.note(T+' '+String(e).slice(0,200));}
    L.say(!!s&&s.plies===T3.want&&s.cut==='Couldn\u2019t read past move 2. A side line opens there with ( and never closes. Only the moves before it are reviewed.',T+'-h a side line that never closes: '+(s&&s.plies)+', and the summary says "'+(s&&s.cut)+'"',s);
    L.say(b.errs.length===0,T+'-i zero app errors',b.errs.slice(0,3));await b.close();}
},'447');
