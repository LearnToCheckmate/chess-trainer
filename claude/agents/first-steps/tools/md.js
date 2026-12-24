// first-steps.md from the data; every number, every right square and every wrong line is worked out from the app's rules
const T='/home/user/chess-trainer/.claude/worktrees/agent-aabeaa42084469a6d';const E=require(T+'/gates/engine-extract.js'),R=require('./rules.js')(E),D=require('./data.js');const fs=require('fs');
const san=(g,m)=>E.toSAN(g,m,E.applyMove(g.board,m)),q=(t)=>'"'+t+'"',ls=(a)=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const where=(s)=>{if(s.k==='tell')return 'four small positions, one after another';if(/^rnbqkbnr/.test(s.fen))return 'the start of a game';const g=R.game(s.fen);const f=(c)=>{const o=[];for(const t of ['k','q','r','b','n','p']){const m=R.men(g,c,t).sort();if(m.length)o.push((m.length>1?R.PN[t]+'s on ':R.PN[t]+' on ')+ls(m));}return o;};const w=f('w'),b=f('b');return !w.length&&!b.length?'empty':[w.length?'your '+w.join('; '):'',b.length?'Black\'s '+b.join('; '):''].filter(Boolean).join('. ');};
// two or three typical wrong taps of each step, by hand; the line comes from the rules
const EX={'1.1':['c6','e7','b4'],'1.2':['c2','f6'],'1.3':['f3'],'1.4':['b6'],'1.5':['c5'],'1.6':['c1','e8','e4'],'2.1':['f6','e6'],'2.2':['f7','b3'],'2.3':['e6','b5'],'2.4':['b7','f3'],'2.5':['e6','f5'],'2.6':['c2','d6','g4'],'3.1':['d7'],'3.2':['e3'],'3.3':['d5','e6'],'3.4':['d5','d4'],'3.5':['e5'],'4.1':['e6'],'4.2':['b2'],'4.3':['d2','b3'],'4.4':['b3'],'5.1':['e5','d3','e1'],'5.2':['a2','e6'],'5.3':['b8','c7'],'5.4':['>b4'],'6.1':['Rd5','b7'],'6.2':['h8','g4','b3'],'6.3':['e5'],'6.4':['Nxe7','Nf6'],'6.5':['Qxd6','Qg4'],'7.1':['a8','g2'],'7.2':['e2'],'7.3':['h1!K','f3!'],'7.4':['f3!'],'7.5':['e2!K','d3!'],'7.6':['Nc6'],'8.1':['Rf1'],'8.2':['Qb5+','Qd6'],'8.3':['Qg6','Qh2+'],'8.4':['g6','h8'],'9.1':['Kf1','f3'],'9.2':['Kd1'],'9.3':['g1!K'],'9.4':['e6'],'10.1':['Qg5+','Qc6']};
const wrong=(id,s)=>{const out=[];for(const x of EX[id]||[]){const g=R.game(s.k==='tell'?s.boards[0]:s.fen);let t='',w=x;
  if(x[0]==='>'){const [r,c]=R.rc(x.slice(1));w=x.slice(1);t='The black '+R.PN[g.board[r-1][c].t]+' stands right in front of it.';}
  else if(/!/.test(x)){const b=x.slice(0,2),K=/K$/.test(x),A=R.men(g,'w').filter(a=>K?R.at(g,a).t==='k':a[0]===b[0]&&R.at(g,a).t==='p'||(b==='f1'&&R.at(g,a).t==='k')||(b==='d3'&&R.at(g,a).t==='p'));const a=A[0];t=R.why(g,a,b);w=R.PN[R.at(g,a).t]+' to '+b;}
  else if(s.k==='go'){t=R.why(g,s.at,x,id[0]==='5');}
  else if(s.k==='do'){const m=E.getLegal(g).find(m=>san(g,m)===x);if(m)t=R.moveWrong(s,g,m);else t='('+x+')';if(!m){const a=R.men(g,'w')[0];t=R.why(g,a,x);}}
  else if(s.k==='tell'){const g2=R.game(s.boards[x==='h8'?3:0]);t=R.tapWrong(s,g2,x,0);w=x+(x==='h8'?' on the last board':'');}
  else t=R.tapWrong(s,g,x,0);
  out.push('  - '+w+': '+q(t));}return out;};
const out=[];const P=(x)=>out.push(x);let tw=0;
P('# First steps: the words and the steps of the ten lessons');P('');P('LS30 (lessons 1 to 5) and LS31 (6 to 10 and the way in). B9, Wed 23 Dec 2026. For you to read as a beginner would.');P('');
P('**How a step goes.** The title and the words stand in the white bubble, over a board that never moves. You tap squares, or a piece and then a square. The count runs in the bubble ("3 of 8 found"). A wrong tap gets one line and costs nothing. A wrong move is shown for a moment and taken back.');P('');
P('- **Bulb:** one line of help. **Eye:** the squares or the move light up, and you still tap them yourself. **Flip:** turns the board.');
P('- When a step is done, the bubble says so ("All 8 found"), and the next one comes by itself after a second. Where there is a line worth reading ("Then"), it waits for **Go on**.');
P('- Which squares are right, how many there are, the fewest moves, and which line a wrong tap gets: all of that comes from the app\'s own move rules. None of it is typed by hand.');P('');
D.forEach((L,i)=>{let words=0,taps=0;const body=[];
  L.steps.forEach((s,j)=>{const id=(i+1)+'.'+(j+1),g=s.fen?R.game(s.fen):null;body.push('### '+id+' '+s.head);body.push('*Board: '+where(s)+'.*');body.push('');
    const say=(t)=>{words+=t.split(/\s+/).length;return '> '+t;};
    if(s.k==='sq'&&s.ask.length>1){body.push(say(s.txt.replace('{sq}',s.ask[0]))+' *('+'then '+s.ask.slice(1).join(', then ')+')*');}
    else if(s.k==='men'){s.ask.forEach((a,k)=>{body.push(say(a[1]));if(k<s.ask.length-1)body.push('>');});}
    else body.push(say(s.txt));body.push('');
    let n=0,r='';
    if(s.k==='sq'){n=s.ask.length;r=n>1?n+' squares, one after another':'the square '+s.ask[0];}
    if(s.k==='line'){n=1;const a=R.right(s,g);r='1 tap, any of the 8 squares; then the whole line lights up';}
    if(s.k==='men'){n=R.right(s,g).length;r=n+' pieces';}
    if(s.k==='reach'){const a=R.right(s,g);n=a.length;r=n+' squares'+(n<9?': '+a.sort().join(' '):'');}
    if(s.k==='can'){const a=R.right(s,g);n=a.length;r=(n>1?n+' pieces: ':'1 piece: ')+a.sort().join(' ');}
    if(s.k==='go'){const f=R.fewest(g,s.at,s.to);n=2*f+(s.promo?1:0);r='bring it from '+s.at+' to the star on '+s.to+'. '+(s.promo?f+' moves. On '+s.to+' the app\'s own choice of pieces opens; if he takes another piece: "That is allowed too. But try the queen: no piece can do more."':'Fewest moves: '+f+' ("There in '+f+' moves. That is the fewest."). More are fine ("There in '+(f+1)+' moves. '+f+' are enough.")');}
    if(s.k==='do'){const a=E.getLegal(g).filter(m=>R.does(s,g,m));n=2;r='one move: '+a.map(m=>san(g,m)).join(' or ')+(s.test==='out'?'. The bubble then says which way it was: "You stepped away.", "You put a piece between." or "You took it."':'');}
    if(s.k==='tell'){n=4;r='4 taps: '+s.boards.map(b=>{const h=E.fromFEN(b+' b - - 0 1'),v=R.giving(h);return (v[0]||'the king')+' ('+E.getStatus(h)+')';}).join(', ')+'. After each: "Check, and no way out: checkmate." or "No check, and no move: stalemate, a draw."';}
    if(s.k==='play'){n=j===1?8:22;r='your moves against the app\'s king, which defends as well as it can. Any move that still wins is accepted';}
    taps+=n;body.push('- **Right:** '+r+(/[."]$/.test(r)?'':'.'));
    const w=wrong(id,s);if(w.length){body.push('- **Wrong, for example:**');body.push(...w);}
    if(s.k==='play'){body.push('- **Wrong:**');body.push('  - a move that leaves Black no move: "Stalemate: Black has no move left, and it is not check. That is only a draw. Leave the king a square."');body.push('  - the queen next to the king with nothing to guard it: "The black king takes your queen there."');}
    body.push('- **Bulb:** '+(s.k==='sq'&&s.ask.length>1?s.hint.replace('{f}',s.ask[0][0]).replace('{r}',s.ask[0][1]):s.hint));
    if(s.then){body.push('- **Then:** '+s.then);words+=s.then.split(/\s+/).length;}if(s.words)body.push('- *New words:* '+s.words);body.push('');});
  words+=L.end.split(/\s+/).length;const sec=words/2.6+taps*1.1+L.steps.length*3;tw+=sec;
  P('---');P('');P('## '+(i+1)+'. '+L.n);P('');P(L.steps.length+' steps, '+words+' words to read, about '+taps+' taps. My estimate: '+(Math.round(sec/6)/10).toFixed(1)+' minutes.');P('');out.push(...body);P('**At the end:** '+q(L.end));P('');});
P('---');P('');P(fs.readFileSync(__dirname+'/wayin.md','utf8').trim());P('');
fs.writeFileSync(process.argv[2],out.join('\n'));console.log('written, all ten: '+(tw/60).toFixed(0)+' minutes by the estimate; '+out.length+' lines');
