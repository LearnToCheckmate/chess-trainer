RV82, not begun in the app (24 Dec 2026, seat B4; it waits for the orchestrator). What stands on this branch and what was worked out:

1. review-positions.json: the 56 named positions of the second audit's findings B1-01 to B1-13, each move checked legal. Their engine lines are NOT recorded yet: node gates/record-audit2-positions.js (short runs, it resumes).
2. gates/explain-truth.js auditRows(): those positions as rows for slipClaims and for a good move's judge. The block for gate 555 (line l) that reads them:

  // l: the audit's own positions
  {const A=T.auditRows(E,{f:['B1-01','B1-02','B1-05','B1-09','B1-13']}),m2={},b=[];for(const r of A.rows)for(const x of T.slipClaims(E,r,m2))b.push(x.k+': '+r.id+' '+r.mv+' ['+(r.voice||'nobody')+'] '+x.q+' :: '+r.line+' || '+r.more);
    L.say(A.none.length===0&&A.rows.length>0,'TC-RV81l DENOMINATOR the audit\'s named slips, each with its engine lines recorded ('+A.rows.length/3+' positions, three readings each)',A.none);
    L.say(A.rows.length>0&&b.length===0,'TC-RV81l every claim of those sentences is true on the board and along the lines ('+Object.keys(m2).reduce((s,k)=>s+m2[k],0)+' claims; '+b.length+' wrong)',b.slice(0,6));
    const st=A.rows.filter(r=>BIG.test(r.label)&&STOCK.test(r.line+' '+r.more)).concat(A.rows.filter(r=>BIG.test(r.label)&&!r.line.replace(/^[^.]*\.\s*/,'')&&!/ missed /.test(r.line)));
    L.say(A.rows.length>0&&st.length===0,'TC-RV81l none of them says nothing is lost or nothing to win, and none is a bare verdict ('+st.length+')',st.slice(0,5).map(r=>r.id+' '+r.mv+': '+r.line));
    for(const [f,k,mv,want] of NAMED){const r=A.rows.find(x=>x.id===k&&x.mv===mv&&x.f===f&&(x.uc?x.voice===(x.uc===x.pos.turn?'mine':'theirs'):x.voice===null));L.say(!!r&&r.line===want,'TC-RV81l '+f+' '+k+' '+mv+': "'+(r&&r.line)+'"'+(r&&r.line===want?'':' - expected "'+want+'"'));}}


3. The design for the good moves, read off reviewText0, rtGist, rtRead, rtQuiet and moveGist:
 - 'so it has to move' (rtGist, 'chases'): only when the other side is not in check, the piece has a legal move and the engine's best answer (a.fx.after.line, first move) is that piece moving; else 'attacks their queen on f7'.
 - a fork (rtForkT of the moved piece on the position after it: two or more) that wins something by BOTH counts of its line (fxSure, read from the mover's side) is said with both squares: 'forks their king on g6 and
   queen on f7 with check, and wins a queen for a knight' (fxNames on the same line).
 - a check is said first ('gives check'), with what it does where the board shows it: one legal answer, or every answer a king move ('the king has to move'); a check opened by another piece says which; never 'backs up'.
 - Great: what the move does first, then 'If they take, ...' only when that line ends in a capture, a check or mate; while the line is awaited the sentence already says what the move does.
 - the point the sentence before had found: hand reviewText the row before (ctx.prevA) at its three call sites; its fx.threat is this move's threat when threat.rep is this move ('threatens 23.Rxh3, which wins their queen').
 - filler: in the first ten moves the bishop before the queen, and the queen alone is not said; 'clears the way to castle' when castling is legal after it and was not before; 'backs up' only where taking the piece won
   a point or more before the move and wins none after it.
 - 'The best move by far' needs a gap (k108 27...b6+ is 7.5 against 7.4): else 'A great move.'
 - the judge: goodClaims in gates/explain-truth.js grows by these claims; moveSays() there already reads attacks, pins, 'brings out', 'open file', 'backs up', 'out of danger'.
 - pinned sentences that will move: gate 442 'TC-RV50c ... so it has to move', gates 133, 169, 476, 535, 239's rows.
