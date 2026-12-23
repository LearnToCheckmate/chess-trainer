// claude/agents/probes/557-ls11-box-on-book.js (LS11 assessment, #557, batch 18, seat B9; node only, no browser): would the stage lessons' BOX rule fit the lone-king mates that are still scripted?
// For each book line, the size of the lone king's box (chess.jsx stageBox, read out of the source by declaration) before and after every
// white book move. A book move after which the box is bigger would be refused by a 'box' keep rule (stageKeepFail: after > before).
'use strict';
const WT=process.env.LS11_WT||require('path').resolve(__dirname,'..','..','..');
const fs=require('fs'),path=require('path');const E=require(WT+'/gates/engine-extract.js');
const src=fs.readFileSync(path.join(WT,'chess.jsx'),'utf8').split('\n');const want=['stageBox','stageRim','stageEdge','freeHangs','freeSyncVerdict'];const out={};
const starts=[];for(let i=0;i<src.length;i++)if(/^(async\s+function|function|const|let|var)\s/.test(src[i]))starts.push(i);
for(let s=0;s<starts.length;s++){const m=/^(?:function|const)\s+([A-Za-z_$][\w$]*)/.exec(src[starts[s]]);if(m&&want.includes(m[1]))out[m[1]]=src.slice(starts[s],s+1<starts.length?starts[s+1]:src.length).join('\n');}
const miss=want.filter(n=>!out[n]);if(miss.length){console.log('missing',miss);process.exit(1);}
const H=new Function('opp','isAttacked','FILES','getStatus','getLegal',want.map(n=>out[n]).join('\n')+'\nreturn {'+want.join(',')+'};')(E.opp,E.isAttacked,E.FILES,E.getStatus,E.getLegal);
const ctx={};new Function('window',fs.readFileSync(path.join(WT,'lessons.js'),'utf8'))(ctx);const C=ctx.CTLESSONS;const all=[].concat(C.OPENINGS,C.ENDGAMES,C.MORE);
const sanOf=(g,m)=>E.toSAN(g,m,E.applyMove(g.board,m));const bySan=(g,san)=>E.getLegal(g).find(m=>E.cleanSAN(sanOf(g,m))===E.cleanSAN(san))||null;
console.log('chess.jsx',E.SOURCE_MD5);
for(const name of (process.argv.slice(2).length?process.argv.slice(2):['King & Queen Mate','Two-Rook Checkmate','Rook & Knight Mate','Bishop & Knight Mate','King & Rook Mate','Two Bishops Mate','Queen Mate: the Box Method'])){
  const op=all.find(o=>o.name===name);let g=E.fromFEN(op.fen);const rows=[];let grew=0,hang=0,white=0;
  for(let i=0;i<op.line.length;i++){const m=bySan(g,op.line[i]);const ng=E.makeMove(g,m);
    if(i%2===0){white++;const b=H.stageBox(g.board,'b').length,a=H.stageBox(ng.board,'b').length;const sv=H.freeSyncVerdict(ng);if(a>b)grew++;if(!sv.ok)hang++;rows.push(op.line[i]+' '+b+'>'+a+(a>b?' GROWS':'')+(sv.ok?'':' ['+sv.why+']'));}
    g=ng;}
  console.log(name.padEnd(28),'| stages',(op.stages||[]).length,'| white book moves',white,'| box grows on',grew,'| refused by the piece/stalemate check',hang,'|',rows.join(', '));}
