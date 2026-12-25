'use strict';
// gates/regress/585-strategy-ends-with-your-turn.js - AN IDEA OF STRATEGY ENDS WITH HIS TURN: A POSITION WHERE THE IDEA WINS, PLAYED AGAINST THE APP TO A GOAL SAID IN ONE LINE.
// US-R400 / TC-TS12a..z. The first five ideas: passed pawns (8), open files (3), knight outposts (4), the opposition (16), trading when ahead (9).
//
// WHY [batch 18 #557 B21; jobs/strategy-your-turn-the-first-five-ideas-2026-12-23 (TS12); his answer A on question 278, 3:49pm ET Wed 23 Dec 2026, with its picture 'Strategy you play,
// not only read': 'yes, all 18 ideas end with your turn']: each idea was a still board and a few lines, with nothing to do. The job: after the idea is read it is his turn - closing the
// bubble, or a tap on Your turn at its end, makes the board playable, and Hint and Show me fill the two empty places in Strategy's icon row; the other side's moves come from the app; one
// line says the goal and the turn ends when it is reached; any move that keeps the goal is accepted, a move that lets it slip gets one sentence that says what the other side does now
// and is not played; nothing needs the internet; a finished turn marks the idea in the list and counts as a puzzle for the day, once.
// ITS CLOSE: (1) a gate plays each turn to its goal twice, along the engine's best line and along another good one, and plays one slip; (2) each start is checked on the job's record
// (claude/agents/ts12/); (3) a reply comes within a second, and the board's box is the same while reading and while playing, at his size, 375 by 667, 320 by 568 and sideways;
// (4) leaving and coming back keeps the place; (5) his look in the gallery set (the gallery job's, not read here).
// HOW IT FINDS THINGS (#432: never by a hook this change adds): the turns' rows and the judge are the shipped ones, run in node (gates/engine-extract.js: STRAT_TURN, turnJudge,
// turnShow, kpkNow); the rules are the app's own (getLegal, makeMove, getStatus). On the screen the bubble is the dialog that says the words (gates/drive/bubble.js), every control is
// found by its NAME, the board by its 64 squares, the goal line and the list's rows by their WORDS.
// THE ENGINE BRANCH: the page runs no engine in a turn (an exact table for king and pawn against king, the turn's own table for the others) and every launch passes ct_pool '3'. The
// block 'engine' asks the repository's own Stockfish in node: one process, one thread, a fixed depth, so the answer is the same every run.
// WHAT IT ASSERTS
//  in node, the shipped judge (block rows):
//  TC-TS12a DENOMINATOR the five ideas have a turn: a legal start with the learner to move, the bubble's words, a goal line, a hint and the words at the goal; the bundle carries each.
//  TC-TS12b each turn is played to its goal TWICE: along the line Show me plays (the engine's best: the exact table's quickest, the table's first) and along another good one that
//           leaves it at the first position where a second move keeps the goal; every reply is a legal move of the other side.
//  TC-TS12c one slip a turn: the move is refused with a sentence that names the other side's reply, and that reply is a legal move in the position after the slip.
//  TC-TS12d the whole of each turn, every position he can reach by moves that keep the goal: none without a move that keeps it, the goal reached from each by the moves Show me
//           plays, every other legal move refused with a sentence whose named reply is legal; on the exact table every answer of the king is one of those that hold out longest.
//  TC-TS12e what a slip's sentence says of the board is true of it, recomputed here: 'takes the pawn', 'inside the pawn's square', 'takes the opposition', 'takes the queen',
//           'is stalemate'; a table turn's goal is on the board at each of its ends (the rook on the seventh rank, the knight on its square, the queens gone).
//  TC-TS12f each sentence of a turn that makes a claim about its position holds there: one predicate a claim, pinned by its own words (gate 175's pattern).
//  with the engine (block engine):
//  TC-TS12g at the first position of each turn that has a move to refuse, the moves that keep the goal are the engine's best and every other move is worse by a clear margin (a
//           pawn or more; a win against a draw on the exact table), and after the slip and the reply the sentence names, the engine agrees the goal is gone. On a turn's own table the
//           other side's answer to each move that keeps the goal is read too: it gives nothing away that Black could keep (0.6 at most, by the engine's score before and after it).
//  on the screen (block screen), at his size (375x761 with his insets), 375x667, 320x568, 320x520 and held sideways (812x375 with the real insets):
//  TC-TS12h reading: the lesson's bubble ends with Your turn, a tap of 44 by 44 or more in type of 12 points or more, drawn whole inside the bubble and over none of its words
//           (under the bubble's x where the bubble has the room, else at the end of the words, a scroll away on a short phone);
//           the icon row has no Hint and no Show me yet.
//  TC-TS12i the turn starts by the x on one idea and by Your turn on the next: the bubble says 'Your turn: ' and the task, the board is the turn's own position, Hint and Show me
//           stand in the two places left of Flip, where Tactics has its two. The bubble stands over the card, as on his picture of question 278: its x closes it, and then the card's first line is the
//           goal, one whole line on top, and the whole lesson is one tap away.
//  TC-TS12j the board, Back, the menu, Flip, Previous, Next and the count are the same boxes while reading and while playing, and the page does not scroll.
//  TC-TS12k the slip found in node, played on the screen: the bubble's words are the judge's own for that move, the bubble points at the square the move went to, and the board is
//           square for square as it was before it.
//  TC-TS12l the turn played to its goal on the screen: every reply is on the board within a second of his move; the bubble says the goal is reached and the turn's own words;
//           Hint and Show me are switched off; with that bubble closed by its x the goal line on the card carries the tick, and the lesson is one tap away.
//  TC-TS12m the finished idea is ticked in the idea list, and the first finish counts as ONE of the day's puzzles; the same turn finished again counts nothing more.
//  TC-TS12n Hint opens the turn's hint in the bubble with no tail and closes on a second tap; Show me says the move and lights its two squares; a turn finished with a move shown
//           is not ticked.
//  TC-TS12o leaving and coming back keeps the place: after two of his moves the page is left by Back and opened again - the same idea, the turn, the same position; so it is after
//           the next idea and back; the lesson is one tap away and its x brings the turn back as it was. A run narrowed to other ideas reads it on the last of them, with the moves that turn has,
//           and says in a note when it has none to keep.
//  TC-TS12p every bubble of the turn is the white bubble, whole, never over the board or a button (the lines of gates/drive/bubble.js), and no type on the page's turn is under 12 points.
//           Its edge cuts nothing that is drawn; sideways, where the card is two boxes, it covers the first one whole and ends under a whole line of the second, or covers that one whole too: no strip of its
//           empty frame looks out under it.
//  TC-TS12t the tablet (820x1180), each idea of the gate: the card holds the lesson, every line of it, and ends with Your turn; the tap puts the goal and the task in the card with Hint and Show me in the row, the board takes
//           a move, and The idea brings the lesson back.
//  TC-TS12w [24 Dec 2026, his A on question 324] the two shorter upright iPads, 810x1080 and 768x1024, whose card has no room for the row of the two tabs: line t for each idea of the gate, and over all its
//           readings - Tactics, then each idea while he reads and while he plays - the card hides nothing and does not fade, its words 15 to 18; Tactics and Strategy stand in the top row in place of the title,
//           at one place on both pages, the one he is in lit, each 44 or more to the finger; the board is one box. On the tablet (820x1180) the same with the tabs in the card and the title in the top row.
//  TC-TS12x [question 48, answered on 24 Dec 2026: take it as drawn; picture claude/agents/shots/557-question-short-ipads-in-safari.png] the same two iPads in Safari, 810x1010 and 768x954, where Previous,
//           the count and Next stand in the top row for want of a row under the board: line t for each idea and everything line w asks, with Back, the two tabs, Previous, the count, Next and the menu in
//           the top row, each 2 or more from the next, and the count's two lines whole; the board is the very box it was before the change.
//  TC-TS12u [the lead's look at TS11's pictures, 24 Dec 2026] the count box of Tactics ('Motif 1 of 13' over 'Fork') and of Strategy, upright and sideways, read from its painted pixels
//           at three to a point (block count): between the count's dotted underline and the tops of the small word under it there are 2 to 3 points of ground (there was 0.7), and the box
//           is 44 tall as it was.
//  TC-TS12v [24 Dec 2026, the lead's look at the finished screens: the button was 34 by 30 at his size and its two lines touched its edges] on ALL 18 ideas, at every size (block button): Your turn
//           stands on one line with room round its words, its tap 44 tall and 44 or more wide, whole inside the bubble (the card on the tablet), 2 points or more from every word of the lesson and
//           clear of the x; and every word of every lesson can be read - all of it as it opens on his phone and sideways, the rest one scroll away inside the bubble on a shorter phone (on an upright iPad it is all in the card as it opens, on the two shorter ones too since his A on question 324) - with the bubble's foot over the board's edge and its top under the top row.
//  TC-TS12z zero app errors.
// KNOW ITS LIMIT: whether a start is the BEST lesson of its idea is his look, not a gate's. The engine block reads one position a turn (and the slip), not every position of a
// table: the job's record has every move of every position. The computer's layout (no top bar) is not driven here. The test browser's type is wider than an iPhone's.
// CONTROL-ASSERTIONS-IN: gates/drive/strategy-turn.js
// CONTROL-RECORD: 1c70a8b7 2026-12-24 total=4 red=2 scope=env:CT_G585_BLOCKS=count,env:CT_G585_GEOS=kunal761,trial:862003782a17 how=batch 18 B14, THE TREE BEFORE the count box's two points: TC-TS12u red on Tactics and on Strategy (0.67 points of ground under the dotted line where 2 to 3 are asked), zero errors green; the tree with them (bundle of 9:43am ET) 4 of 4 at his size and sideways. The other controls are the breaks of the two proof files; none of them has run yet
// CONTROL-RECORD: bcf0156f 2026-12-24 total=26 red=2 scope=env:CT_G585_BLOCKS=rows,trial:7844334258a6 how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/strategy-your-turn-the-first-five-ideas-2026-12-23--the-judge.json, break only-the-apps-own-trade-is-taken: the second good way to trade (the rooks first, then the queens) is refused, though the engine holds it as good as the first - red: TC-TS12b, TC-TS12d; the code as it stands 26 of 26 in the same scope
// CONTROL-RECORD: 6fe9539e 2026-12-25 total=8 red=6 scope=trial:01f46ecb1332,env:CT_G585_BLOCKS=screen,env:CT_G585_GEOS=ipad810s,ipad768s,env:CT_G585_IDEAS=8,16 how=#557 LY37 (batch 18, B51; question 48), in a browser: gates/pairs/breaks/585-in-safari-the-tabs-stay-in-the-card.diff, the row of the two tabs under the words of the card again at 810x1010 and 768x954 - red: TC-TS12t on both ideas (the lesson cut) and TC-TS12x at both sizes (the card hides 41 to 72 points, the tabs not in the top row); the code as it stands is green on all 18 ideas at both sizes, gates 585, 586 and 587, and the tree before the change (0a7ffc436455, idea 16) red on the same lines
// THE BUTTON'S LINES (block button, TC-TS12v) ran green on 24 Dec 2026, 21 of 21 at seven sizes; their break, 585-your-turn-on-two-lines-again, applies and has not been run yet.
// CT_G585_BLOCKS=rows,engine,screen,count,button, CT_G585_GEOS=<kunal761,w375h667,se,w320h520,side-ins,tablet,ipad810,ipad768,ipad810s,ipad768s> and CT_G585_IDEAS=<8,3,...> narrow a run (a subset is never the whole gate);
// CT_G585_SHOTS=<dir> writes pictures.
const L=require('../lib');const D=require('../drive/lesson');
const TURN=require('../drive/strategy-turn')({gate:'585',code:'TS12',words:'five ideas',ideas:[8,3,4,16,9],keep:16,
 /* a table turn's goal on the board: a white rook on the seventh rank; the queens gone. Idea 4's is its square, read from its goal line */
 goals:()=>({3:(g)=>g.board[1].some(p=>p&&p.c==='w'&&p.t==='r'),9:(g)=>!g.board.flat().some(p=>p&&p.t==='q')}),
 says:({E,sq,find,cheb,asBlack,at,is})=>[
  ['rook',/next his rook comes to c8 and guards the file/,'a rook that can come to c8',(g2)=>g2&&E.getLegal(asBlack(g2)).some(y=>g2.board[y.fr][y.fc].t==='r'&&sq(y.tr,y.tc)==='c8')?'':'no black rook can come to c8 next'],
  ['hit',/your knight is hit and has to move| and hits your knight/,'the knight hit by a pawn',(g2)=>{const kn=g2&&find(g2,'w','n')[0];return kn&&E.getLegal(asBlack(g2)).some(y=>y.tr===kn.r&&y.tc===kn.c&&g2.board[y.fr][y.fc].t==='p')?'':'no black pawn attacks the knight';}],
  ['c7',/his king guards c7 now/,'the king beside c7',(g2)=>g2&&cheb(find(g2,'b','k')[0],at('c7'))===1?'':'the king is not beside c7'],
  ['stands',/the pawn stands on your knight\u2019s square now/,'the pawn on d4',(g2)=>g2&&is(g2,'d4','b','p')?'':'no black pawn on d4'],
  ['guards',/his king guards the pawn on d4 now/,'the king beside the pawn on d4',(g2)=>g2&&is(g2,'d4','b','p')&&cheb(find(g2,'b','k')[0],at('d4'))===1?'':'no black king beside a black pawn on d4'],
  ['past',/the pawn has gone past d4/,'the pawn past d4',(g2)=>g2&&is(g2,'d3','b','p')?'':'no black pawn on d3']],
 claims:({E,rc,sq,find,cheb,inSquare,facing,material,asBlack,judgeAll,playLine,mainEnd,pushes,ends,bearsN,bearsL,at,is,never})=>({
 3:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/No pawn stands on the c-file/,(g)=>!g.board.some(r=>r[2]&&r[2].t==='p')],
    ['say',/Put a rook on it/,(g,T)=>{const a=judgeAll(T,[]).acc;return a.length>0&&a.every(x=>{const [r,c]=rc(x.u);return g.board[r][c].t==='r'&&x.u[2]==='c';});}],
    ['say',/before Black has brought his pieces out/,(g)=>is(g,'a8','b','r')&&is(g,'b8','b','n')&&is(g,'h8','b','r')&&find(g,'b','k')[0].r===0],
    ['hint',/Either rook can go to c1/,(g,T)=>{const a=judgeAll(T,[]).acc.map(x=>x.u);return ['a1c1','f1c1'].every(u=>a.includes(u))&&a.length===2;}],
    ['hint',/The next stop is c7/,(g,T)=>ends(T).every(e=>is(e,'c7','w','r'))],
    ['won',/Your rook stands on the seventh rank/,(g,T)=>ends(T).every((g=>g.board[1].some(p=>p&&p.c==='w'&&p.t==='r')))],['won',/attacks the pawn on b7 from the side/,(g,T)=>ends(T).every(e=>is(e,'b7','b','p')&&is(e,'c7','w','r')&&bearsL(e,at('c7'),at('b7'),false))]],
 4:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/Black wants to push a pawn to d4/,(g)=>is(g,'d5','b','p')&&E.getLegal(asBlack(g)).some(m=>E.turnUci(m)==='d5d4')],
    ['say',/walk his king in behind it/,(g)=>{const g1=E.makeMove(asBlack(g),E.uciToMove(asBlack(g),'d5d4'));return E.getLegal(asBlack(g1)).some(m=>g1.board[m.fr][m.fc].t==='k'&&sq(m.tr,m.tc)==='d5');}],
    ['say',/no black pawn can chase it away there/,(g,T)=>never(g,'d4')&&ends(T).every(e=>never(e,'d4'))],
    ['hint',/needs two jumps to reach d4/,(g)=>{const n=find(g,'w','n')[0],d=at('d4');if(bearsN(n,d))return false;for(let r=0;r<8;r++)for(let c=0;c<8;c++)if(bearsN(n,{r,c})&&bearsN({r,c},d))return true;return false;}],
    ['hint',/After the first it must already guard that square/,(g,T)=>{const a=judgeAll(T,[]).acc,n=find(g,'w','n')[0];return a.length>0&&a.every(x=>{const [r,c]=rc(x.u);return r===n.r&&c===n.c&&bearsN(at(x.u.slice(2,4)),at('d4'));});}],
    ['won',/Your knight stands on d4/,(g,T)=>ends(T).every(e=>is(e,'d4','w','n'))],['won',/attacks the pawns on b5, e6 and f5/,(g,T)=>ends(T).every(e=>['b5','e6','f5'].every(q=>is(e,q,'b','p')&&bearsN(at('d4'),at(q))))]],
 9:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/You are a knight ahead/,(g)=>material(g)===3&&find(g,'w','n').length===1&&find(g,'b','n').length===0],
    ['say',/Black is about to give mate on g2 or h1/,(g)=>{const b=asBlack(g);const to=E.getLegal(b).filter(m=>E.getStatus(E.makeMove(b,m))==='checkmate').map(m=>sq(m.tr,m.tc)).sort();return to.join(' ')==='g2 h1';}],
    ['say',/Trade the queens, and the mates are gone/,(g,T)=>ends(T).every(e=>{const b=asBlack(e);return !E.getLegal(b).some(m=>E.getStatus(E.makeMove(b,m))==='checkmate');})],
    ['hint',/look at each other along the third rank/,(g)=>{const a=find(g,'w','q')[0],b=find(g,'b','q')[0];return a.r===5&&b.r===5;}],['hint',/Nothing stands between them/,(g)=>bearsL(g,find(g,'w','q')[0],find(g,'b','q')[0],false)],
    ['won',/The queens are off, and so are the mates/,(g,T)=>ends(T).every((g=>!g.board.flat().some(p=>p&&p.t==='q')))],['won',/You are still a knight ahead/,(g,T)=>ends(T).every(e=>material(e)===3)]],
 8:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/The black king is outside the pawn\u2019s square/,(g)=>inSquare(g)===false],['say',/so it cannot catch the pawn/,(g,T)=>pushes(T)],
    ['hint',/A king outside its square cannot catch it/,(g,T)=>inSquare(g)===false&&pushes(T)],['hint',/each move you spend elsewhere lets that king come a step nearer/,(g,T)=>{const a=judgeAll(T,[]).acc.find(x=>g.board[rc(x.u)[0]][rc(x.u)[1]].t==='k');if(!a)return false;const k0=find(g,'b','k')[0],p=find(g,'w','p')[0],k1=find(E.turnAt(T,[a.u,a.reply]),'b','k')[0];return cheb(k1,{r:0,c:p.c})===cheb(k0,{r:0,c:p.c})-1;}],
    ['won',/The pawn is a queen/,(g,T)=>{const e=mainEnd(T);return !!e&&find(e,'w','q').length===1&&find(e,'w','p').length===0;}],['won',/the black king was too far away to stop it/,(g,T)=>{const e=mainEnd(T);return !!e&&!E.getLegal(e).some(m=>e.board[m.tr][m.tc]);}]],
 16:[['say',/^White to play\./,(g)=>g.turn==='w'],['say',/Step in front of the black king with one square between you/,(g,T)=>{const a=judgeAll(T,[]).acc;if(a.length!==1)return false;const g1=E.turnAt(T,[a[0].u]);const w=find(g1,'w','k')[0],b=find(g1,'b','k')[0];return w.c===b.c&&w.r-b.r===2&&g.board[rc(a[0].u)[0]][rc(a[0].u)[1]].t==='k';}],
    ['say',/so that it has to give way/,(g,T)=>{const a=judgeAll(T,[]).acc[0];const g1=E.turnAt(T,[a.u]);const b0=find(g1,'b','k')[0];return g1.turn==='b'&&E.getLegal(g1).every(m=>{const g2=E.makeMove(g1,m);const w=find(g2,'w','k')[0],b=find(g2,'b','k')[0];return !(w.c===b.c&&w.r-b.r===2&&b.r===b0.r);});}],
    ['hint',/the one that has to move gives way/,(g,T)=>{const a=judgeAll(T,[]).acc[0];return facing(E.turnAt(T,[a.u]))&&judgeAll(T,[]).no.some(x=>/takes the opposition/.test(x.body));}],
    ['won',/The pawn is a queen/,(g,T)=>{const e=mainEnd(T);return !!e&&find(e,'w','q').length===1&&find(e,'w','p').length===0;}],['won',/The king led the way and the pawn followed/,(g,T)=>{const ln=playLine(T,false);return ln.done&&/^K/.test(ln.sans[0]);}]],
}),
});

/* u: the count box's two lines, by their painted rows. The button is found by its name; its picture is taken at three pixels a point; a row has ink where a pixel stands out from the
   box's own ground (its middle brightness) by three tenths of the brightest letter's. From the top: the count's letters, its dotted underline, the small word */
const COUNTBOX=(s)=>{const re=new RegExp(s);const bt=[...document.querySelectorAll('button')].find(e=>re.test(e.getAttribute('aria-label')||'')&&e.getBoundingClientRect().width>1);if(!bt)return null;const q=bt.getBoundingClientRect();return {l:q.left,t:q.top,w:q.width,h:q.height,says:(bt.innerText||'').replace(/\s+/g,' ').trim()};};
const BANDS=async(a)=>{const im=new Image();im.src='data:image/png;base64,'+a.png;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,c.width,c.height).data;const lum=[];for(let i=0;i<d.length;i+=4)lum.push(0.2126*d[i]+0.7152*d[i+1]+0.0722*d[i+2]);
  const so=lum.slice().sort((p,q)=>p-q),gr=so[so.length>>1],hi=so[so.length-1],k=c.height/a.h;const out=[];for(let y=0;y<c.height;y++){let m=0;for(let x=0;x<c.width;x++)m=Math.max(m,lum[y*c.width+x]-gr);if(m>=0.3*(hi-gr)){if(out.length&&out[out.length-1][1]===y)out[out.length-1][1]=y+1;else out.push([y,y+1]);}}return {k,bands:out.map(z=>[z[0]/k,z[1]/k].map(v=>Math.round(v*100)/100))};};
const countBox=async(G)=>{const P=G.k+': ';const b=await L.launch(Object.assign({geo:G.geo,name:'g585-count-'+G.k,dpr:3,store:{ct_pool:'3'}},G.ins?{realInsets:G.ins}:{}));let err=null;const got={};
  try{await b.open();await D.states['tactics'](b);await b.settle(700);
    for(const [tab,re] of [['Tactics','^Motif \\d+ of \\d+'],['Strategy','^Idea \\d+ of \\d+']]){if(tab==='Strategy'){await b.tapText(/^Strategy$/,{wait:500});await b.settle(300);}
      const q=await b.page.evaluate(COUNTBOX,re);if(!q)continue;const png=(await b.page.screenshot({clip:{x:q.l,y:q.t,width:q.w,height:q.h}})).toString('base64');got[tab]={q,...(await b.page.evaluate(BANDS,{png,h:q.h}))};}
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  for(const tab of ['Tactics','Strategy']){const x=got[tab];const z=x?x.bands:[];const gap=z.length>=3?Math.round((z[2][0]-z[1][1])*100)/100:null;const line=z.length>=3&&z[1][1]-z[1][0]<=2.5;   /* a taller second band is the underline and the word grown together */
    L.say(!err&&!!x&&x.k>=2.9&&line&&gap>=1.9&&gap<=3.1&&Math.abs(x.q.h-44)<=0.6,P+'TC-TS12u the count box of '+tab+' "'+(x?x.q.says:'NOT FOUND')+'" is '+(x?Math.round(x.q.h*10)/10:'-')+' tall and has '+(line?gap+' points of ground':'NO GROUND')+' between the count\'s dotted underline and the small word under it (2 to 3; ink from its top: '+z.map(v=>v.join(' to ')).join(', ')+')'+(err?' ('+err+')':''),x);}
  L.say(b.errs.length===0,P+'TC-TS12z zero app errors',b.errs.slice(0,3));await b.close();};

/* v: the button in each of the 18 lessons, found by its name; the words by their own lines, the bubble's own words apart from the button's */
const BTN=()=>{const f=v=>Math.round(v*10)/10;const bt=[...document.querySelectorAll('button')].filter(x=>(x.getAttribute('aria-label')||'')==='Your turn'&&x.getBoundingClientRect().width>1)[0];const cnt=[...document.querySelectorAll('button')].map(e=>e.getAttribute('aria-label')||'').find(x=>/^Idea \d+ of 18/.test(x))||'';if(!bt)return {cnt};
  const face=bt.querySelector('span')||bt;const card=(()=>{for(let x=bt.parentElement;x&&x!==document.body;x=x.parentElement){const c=getComputedStyle(x);if(parseFloat(c.borderTopWidth)>0&&parseFloat(c.borderTopLeftRadius)>0)return x;}return null;})();const dl=bt.closest('[role=dialog]'),box=dl||card;if(!box)return {cnt};
  const sc=[box,...box.querySelectorAll('*')].find(e=>/auto|scroll/.test(getComputedStyle(e).overflowY)&&e.contains(bt));const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&d.getBoundingClientRect().width>100).sort((p,r)=>r.getBoundingClientRect().width-p.getBoundingClientRect().width)[0].getBoundingClientRect();
  const x=[...box.querySelectorAll('button')].find(e=>/^Close/.test(e.getAttribute('aria-label')||'')),xi=x&&(x.querySelector('svg')||x).getBoundingClientRect(),xq=x&&x.getBoundingClientRect();
  const look=()=>{const F=face.getBoundingClientRect(),B=box.getBoundingClientRect(),V=sc?sc.getBoundingClientRect():B;let near=999,onX=0,hid=0,rows=new Set();const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!/\S/.test(n.data)||(n.parentElement&&n.parentElement.closest('button')))continue;const r=document.createRange();r.selectNodeContents(n);
      for(const c of r.getClientRects()){if(c.width<1)continue;rows.add(Math.round(c.top));const fs=parseFloat(getComputedStyle(n.parentElement).fontSize),t=c.top+(c.height-fs)/2,b=c.bottom-(c.height-fs)/2;if(t<V.top-0.6||b>V.bottom+0.6)hid++;near=Math.min(near,Math.max(F.left-c.right,c.left-F.right,F.top-c.bottom,c.top-F.bottom,0));if(xi&&c.right>xi.left+0.5&&c.left<xi.right-0.5&&c.bottom>xi.top+0.5&&c.top<xi.bottom-0.5)onX++;}}
    const cx=F.left+F.width/2,cy=F.top+F.height/2,h=document.elementFromPoint(cx,cy);return {near:f(near),onX,hid,rows:rows.size,face:[f(F.left),f(F.top),f(F.width),f(F.height)],met:!!h&&bt.contains(h),inside:F.left>=B.left+1.5&&F.right<=B.right-1.5&&F.top>=Math.max(B.top,V.top)-0.5&&F.bottom<=Math.min(B.bottom,V.bottom)+0.5};};
  const a=look();let z=a;const scr=sc?[sc.scrollHeight,sc.clientHeight]:[0,0];const long=scr[0]>scr[1]+1;if(long){sc.scrollTop=sc.scrollHeight;z=look();sc.scrollTop=0;}
  const wr=document.createRange();wr.selectNodeContents(face);const wq=wr.getBoundingClientRect(),F=face.getBoundingClientRect(),T=bt.getBoundingClientRect(),B=box.getBoundingClientRect();
  return {cnt,a,z,long,scr,says:(face.textContent||'').trim(),lines:new Set([...wr.getClientRects()].filter(q=>q.width>0.5).map(q=>Math.round(q.top))).size,room:[f(Math.min(wq.left-F.left,F.right-wq.right)),f(Math.min(wq.top-F.top,F.bottom-wq.bottom))],tap:[f(T.width),f(T.height)],toX:xq?f(Math.max(T.top-xq.bottom,xq.left-T.right)):null,box:[f(B.left),f(B.top),f(B.right),f(B.bottom)],board:[f(g.left),f(g.top),f(g.right)]};};
const button=async(G)=>{const P=G.k+': ';const b=await L.launch(Object.assign({geo:G.geo,name:'g585-button-'+G.k,store:{ct_pool:'3'}},G.ins?{realInsets:G.ins}:{}));let err=null;const O=[];
  try{await b.open();await D.states['tactics'](b);await b.settle(700);await b.tapText(/^Strategy$/,{wait:600});
    for(let i=1;i<=18;i++){O.push(await b.page.evaluate(BTN));if(i<18){const p=await b.page.evaluate(()=>{const e=[...document.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')==='Next idea');if(!e)return null;const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];});if(!p)break;await b.page.mouse.click(p[0],p[1]);await b.settle(200);}}
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const at=(o,i)=>new RegExp('^Idea '+(i+1)+' of 18').test(o.cnt||'');const why=(o,i)=>{const w=[];if(!at(o,i))w.push('not idea '+(i+1));if(!o.a){w.push('no button');return w;}
    if(o.says!=='Your turn'||o.lines!==1)w.push(o.lines+' lines');if(!(o.room[0]>=6&&o.room[1]>=5))w.push('its words '+o.room.join(' and ')+' from its edges');if(!(o.tap[1]>=43.5&&o.tap[0]>=43.5))w.push('a tap of '+o.tap.join(' by '));if(!(o.z.near>=2))w.push('a word '+o.z.near+' from it');{const v=G.card?o.a:o.z;if(!v.inside||!v.met)w.push(v.inside?'covered':'not whole in its box');}if(o.toX!=null&&o.toX<0&&!o.long)w.push('over the x by '+(-o.toX));return w;};
  const bad=O.map((o,i)=>[i+1,why(o,i)]).filter(x=>x[1].length);const F=O.filter(o=>o.a).map(o=>o.z.face),uniq=(a)=>[...new Set(a)].join(', ');
  L.say(!err&&O.length===18&&bad.length===0,P+'TC-TS12v Your turn on all '+O.length+' ideas: one line in a face of '+uniq(F.map(q=>q[2]+' by '+q[3]))+', '+uniq(O.filter(o=>o.a).map(o=>o.room.join(' and ')))+' round its words, a tap of '+uniq(O.filter(o=>o.a).map(o=>o.tap.join(' by ')))+', the nearest word '+(F.length?Math.min(...O.filter(o=>o.a).map(o=>o.z.near)):'-')+' from it'+(bad.length?'; NOT on '+bad.map(x=>x[0]+' ('+x[1].join(', ')+')').join(' '):'')+(err?' ('+err+')':''),bad);
  const must=G.k==='kunal761'||G.side||G.card;const lost=O.map((o,i)=>{const w=[];if(!o.a){return [i+1,['not read']];}if(o.a.onX||(o.long&&o.z.onX))w.push('a word under the x');if(o.long&&must)w.push('scrolls: '+o.scr.join(' of '));if(!o.long&&o.a.hid)w.push(o.a.hid+' lines cut');if(!G.side&&!G.card&&!(o.box[3]<=o.board[1]-1&&o.box[1]>=44))w.push('the bubble '+o.box[1]+' to '+o.box[3]+', the board from '+o.board[1]);if(G.side&&!(o.box[0]>=o.board[2]-0.5))w.push('over the board');return [i+1,w];}).filter(x=>x[1].length);
  L.say(!err&&O.length===18&&lost.length===0,P+'TC-TS12v every word of the 18 lessons can be read: '+O.filter(o=>o.a&&!o.long).length+' whole as they open'+(O.some(o=>o.long)?', '+O.filter(o=>o.long).length+' with one scroll inside the bubble':'')+' ('+uniq(O.filter(o=>o.a).map(o=>o.a.rows).sort((p,q)=>p-q))+' lines), none cut and none under the x or the board\'s edge'+(lost.length?'; NOT '+lost.map(x=>x[0]+' ('+x[1].join(', ')+')').join(' '):''),lost);
  L.say(b.errs.length===0,P+'TC-TS12z zero app errors',b.errs.slice(0,3));await b.close();};

L.run(()=>TURN.run({count:async(a)=>{for(const G of a.geos.filter(x=>x.k==='kunal761'||x.side))await countBox(G);},button:async(a)=>{for(const G of a.geos)await button(G);}}),'585-strategy-ends-with-your-turn');
