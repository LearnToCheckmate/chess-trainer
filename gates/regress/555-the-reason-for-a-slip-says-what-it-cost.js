'use strict';
// GEOMETRY: none. The sentences do not depend on the screen; this gate has no browser in it. NOT COVERED on a screen: the white bubble and the three-line card showing these
// sentences at his size (gates 169, 443, 476 and 501 read sentences on the screen at 375x761).
// THE ENGINE BRANCH: no live engine. The app's own functions are read out of chess.jsx (gates/engine-extract.js) and handed the engine output recorded for his 40 games
// (gates/fixtures/kunal: the review's raw scores, and the depth-18 facts of gates/record-kunal-40-facts.js).
// gates/regress/555-the-reason-for-a-slip-says-what-it-cost.js - RV81. TC-RV81a..k. US-R370.
//
// WHY [batch 18, jobs/the-reason-for-a-slip-is-true-and-says-what-it-cost-2026-12-23; the second app audit's B1-01, B1-02, B1-05, B1-09 and B1-13, each repeated by a second reader]:
// the sentence on an Inaccuracy, Mistake, Miss or Blunder had five faults over 31 of his games (1,966 sentences).
//   a  the denominator: his 40 recorded games hold slips of every grade, at the ladder's last rung too, and every one is read as his own move and as his opponent's (a Mistake, a Miss
//      and a Blunder as nobody's too: a pasted game; gate 318 reads every slip that way)
//   b  B1-01  no Mistake, Miss or Blunder says 'Nothing is lost at once' or 'Nothing to win at once', in the line or behind the tap; a small slip still may
//   c  B1-01  where no rung names a reason the best reply is named on both sides; what it is said to take, attack, pin or trade is on the board, and the standing said after it is the recorded score's
//   d  B1-02  a threat is not said when the engine's best answer takes the piece that would carry it out and the line loses the mover under a pawn; the piece a threat is said to win or take is the piece
//             its own move takes, and what is said to be given for it is what the line gives
//   e  B1-05  a Miss names the move that was missed, and opens with it, or with the mate it was; what it is said to win, attack or fork it does; 'steadier' is never
//             said of a move that wins a pawn or more, or that is worth a pawn and a half; 'let the win go' only when the whole of it went
//   f  B1-09  no Mistake, Miss or Blunder is a bare verdict but where the record says why (the game's last move with no better move known); a mate's run or an engine line that does not fit a
//             narrow box leaves its short form there and the whole of it behind the tap
//   g  B1-13  when the move played took something and a capture was missed, what the sentence says the move took is what it took, and what it says the reply takes is what the reply takes
//   h  no grade changes: the grade of every move of the 40 games is the grade recorded from the tree before this job (gates/fixtures/kunal/rv81-grades.json, one letter a move,
//             made from chess.jsx at commit 3a221a8c, the commit RV81 was built on; the file says which commit and which source)
//   i  every sentence fits: no line is longer than the box it was asked for (150 letters), and none is empty
//   j  what the reply's line is said to win is what its quoted moves win, by name, counted here
//   k  every clause is read: the judge knows each form these sentences are built from, and a wording it cannot read is red
//   l  the audit's own 28 positions, from games that are not in the repository, with their recorded engine lines: the same judge, no stock line, no bare verdict, and the worst ones word for word
//   m, o to t  what the second reader of the merged batch found (24 Dec 2026, review-words-6 to 10, 12 and 13; the letter n is gate 318's):
//   m  a Miss gives no weaker reason than the sentence on the slip before had given for the same move: where a threat was named there, it names that threat, or a gain, a fork, a mate, a man attacked, pinned, saved
//      or taken; never 'it puts a rook on the open d-file', 'which kept you winning' or nothing (a threat to win a pawn may give way to the larger loss of the move itself). A threat of mate is named as one; what a threat is said to win it wins along the line recorded for it
//   o  the last move there is, where a game still going on opens: a slip there names the reply in the engine's line, as it does one move later
//   p  a Miss that took a man on the square the better move takes on is not told that the better move 'wins' that man; it is told of the other way to take it ('taking their rook with the pawn')
//   q  castling is never 'the king move ...O-O'
//   r  a small slip whose best reply takes a man for good says what it takes, never 'Nothing is lost at once'; a trade, or a man taken back, is nothing lost and keeps the old words
//   s  the rows of the wide summary (LY40), 82 letters with no room kept for a chip and two lines of 110 where that leaves the verdict alone: none is a bare verdict
//   t  a taker that is taken back for as much is a trade, not a queen lost (5.Qxd4 of the audit's long endgame, word for word; the claim 'two-captures' holds it over all of them)
// THE JUDGE IS NOT THE APP: gates/explain-truth.js slipClaims, its own count of an exchange, its own replay of the recorded engine lines, its own reading of an attack, a pin and a fork; the
// engine's answer to a reply is the recorded fact of the position after that reply, not the app's fact sheet. CLAUDE.md: 'the check and the thing being checked were the same object'.
// NOT COVERED: whether the reason said is the best one to give (the job's close asks a second reader for 60 of them); the rest of the audit's 31 games, which are not in the repository.
// CONTROLS: gates/pairs/jobs/the-reason-for-a-slip-is-true-and-says-what-it-cost-2026-12-23.json.
// CONTROL-RECORD: bcf0156f 2026-12-24 total=54 red=7 scope=env:CT_G555_GAMES=0-3 how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/the-reason-for-a-slip-is-true-and-says-what-it-cost-2026-12-23.json, break a-miss-opens-with-its-verdict: a Miss opens 'You let a good chance go.' again and the move that was missed is named only where a rung or the better clause happens to name it - red: TC-RV81e, TC-RV81l; the code as it stands 54 of 54 in the same scope
process.env.CT_EXTRACT_ALLOW_STALE='1';
const fs=require('fs'),path=require('path');
const L=require('../lib');const E=require('../engine-extract');const T=require('../explain-truth');const AG=require('../drive/audit-games');
const FX=path.join(__dirname,'..','fixtures','kunal');
const PART=process.env.CT_G555_GAMES||'';   // '0-3': a narrowed run (the first three games); it says so and cannot stand for the gate
const say=(s)=>String(s||'').replace(/[!?]+$/,'').replace(/\+$/,' with check').replace(/#$/,'');
const NAMED=[
  ['k116','26.Rxc7','White’s blunder. Black’s best reply is the rook move ...Rb1: it pins White’s queen to the king, and Black is winning.'],
  ['k018','36.Qf4','White missed 36.Rh6 with check, which wins Black’s queen.'],
  ['k054','9...Bxd1','Black’s mistake. White’s best reply is the bishop move 10.Bxd8: it takes Black’s queen in return, and White is clearly better.'],
  ['k089','22.Rd2','White’s mistake. Black could play the pawn move ...b4, threatening 23...bxc3, which wins White’s knight and more.'],
  ['k193','6...Qxd6','Black’s mistake. Taking White’s bishop with the pawn was better: 6...cxd6. Now 7.Qxd6 trades queens.'],
  ['k173','28.Re1','White’s mistake. Black could play the pawn move ...e4, threatening 29...Bxh2, which wins White’s rook.'],
  ['k178','25.f3','White’s mistake. Black could play the knight move ...Nd6, threatening 26...Nxb5, which wins White’s knight and more.'],
  ['k024','10...h6','Black’s mistake. White’s best reply is 11.Nxe6: it takes Black’s bishop and Black takes back, and Black is still a little better.'],
  ['k101','17...Bd6','Black’s mistake. White could win a pawn: 18.Bxd6 Qxd6 19.Qxd4 Qb6 20.Qxb6 axb6. 17...dxc3 was the steadier move.'],
  ['k126','16.Be3','White’s blunder. Black could play the bishop move ...Bh6, threatening 17...Bxf4, which wins White’s queen for a bishop.'],
  ['k023','26...Ra8','Black’s blunder. White could win a rook and a pawn for a bishop: 27.Bxf7 with check, Kxf7 28.Rxa8. 26...Bc5 was better.'],
  ['k193','22...Ne5','Black missed 22...Nd2, a knight fork of White’s two rooks.'],
  ['k111','26.Rxb1','White missed 26.Qxg7 with check, a queen fork of Black’s king on c7 and rook on h8.'],
  ['k018','37.Rf7+','White missed 37.Qh6 with check, which wins Black’s queen, and let the win go. Black could play ...Kg8, threatening mate.'],
  ['k075','18.b5','White missed 18.Bf3, which wins Black’s bishop, and let the win go.'],
  ['k025','33.Kh2','White’s blunder. It allows a forced mate in five, starting ...hxg3 with check.'],
  ['k101','28.Rxh7','White’s blunder. It allows a forced mate in five, starting ...Rxf2 with check.'],
  ['k082','20...Ba5','Black’s blunder. It allows a forced mate in five, starting 21.Qh8 with check.'],
  ['k018','36...a2','Black’s blunder. White could win Black’s rook, starting 37.Qh6 with check.'],
  ['k075','15.Bxd6','White’s blunder. White took Black’s queen, but ...Rxd6 takes White’s bishop. White’s bishop could take Black’s rook: 15.Bxd1.'],
  ['k089','31.Rxf3','White’s mistake. Taking Black’s rook with the knight was better: 31.Nxf3. Now ...Bxf3 takes White’s rook.'],
  ['k023','16...Rxc2','Black’s mistake. Black took White’s pawn, but 17.Nxe5 takes Black’s pawn. Taking the other pawn was better: 16...Rxa2.'],
  ['k141','10.Nxf3','White’s small slip. Taking Black’s pawn with the queen was better: 10.Qxf3.'],
  ['k127','19...fxg3','Black’s mistake. Black took White’s pawn, but 20.fxg3 takes Black’s pawn. Black’s pawn could take White’s bishop: 19...fxe3.']];   // l: the audit's worst sentences, as they read now
const BIG=/^(Blunder|Mistake|Miss)$/,SLIP=/^(Blunder|Mistake|Inaccuracy|Miss)$/;

L.run(async()=>{
  L.note('source: chess.jsx '+E.SOURCE_MD5+(process.env.CT_SRC?' (CT_SRC '+process.env.CT_SRC+')':''));
  let GR=null;try{GR=JSON.parse(fs.readFileSync(path.join(FX,'rv81-grades.json'),'utf8'));}catch(x){}   // the record of the tree before the job; without it line h is red, it is never skipped
  const part=PART?PART.split('-').map(Number):[0,40];if(PART)L.note('555 NARROWED by CT_G555_GAMES='+PART+': games '+part[0]+' to '+(part[1]-1)+' of 40 only - this run cannot stand for the gate');
  const t0=Date.now(),w=T.walk(E,{part,only:SLIP,voices:(g)=>BIG.test(g)?['mine','theirs',null]:['mine','theirs'],coach:false});
  // one slip, its readings side by side
  const rows=[],by0=new Map();for(const r of w.rows){const k=r.gi+':'+r.i;let x=by0.get(k);if(!x){x={gi:r.gi,i:r.i,nm:'game '+r.gi+' '+r.mv,label:r.label,pre:r.pos,post:r.post,mv:r.move,rep:r.rep,best:r.a.bestMove||null,last:r.last,none:null};by0.set(k,x);rows.push(x);}x[r.voice||'none']=r;}
  const big=rows.filter(r=>BIG.test(r.label)),small=rows.filter(r=>r.label==='Inaccuracy'),cnt=(xs,f)=>xs.filter(f).length;const by={};for(const r of rows)by[r.label]=(by[r.label]||0)+1;
  const voices=(r)=>[['mine',r.mine],['theirs',r.theirs]].concat(r.none?[['nobody',r.none]]:[]);
  const met={},causes=[];for(const r of rows)for(const [v,t] of voices(r))for(const x of T.slipClaims(E,t,met))causes.push({k:x.k,t:r.nm+' ['+r.label+', '+v+'] '+x.q+' :: '+t.line+' || '+t.more});
  const bad=(...ks)=>causes.filter(c=>ks.includes(c.k)).map(c=>c.k+': '+c.t),n=(...ks)=>ks.reduce((s,k)=>s+(met[k]||0),0);
  const claim=(id,words,need,...ks)=>{const b=bad(...ks);L.say((PART?true:need.every(k=>met[k]>0))&&b.length===0,id+' '+words+' ('+n(...ks)+' said: '+ks.filter(k=>met[k]).map(k=>k+' '+met[k]).join(', ')+'; '+b.length+' wrong)',b.slice(0,6).concat(need.filter(k=>!met[k]).map(k=>'none met: '+k)));};

  // a: the denominator
  L.say(rows.length>0&&(PART||['Inaccuracy','Mistake','Miss','Blunder'].every(k=>by[k]>0))&&w.noFacts===0,'TC-RV81a DENOMINATOR the games hold slips of every grade ('+w.games+' games, '+w.plies+' moves, '+rows.length+' slips, '+w.rows.length+' sentences, '+Math.round((Date.now()-t0)/1000)+' s)',by);
  const w8=big.filter(r=>r.mine.rung==='W8');
  L.say(w8.length>0,'TC-RV81a DENOMINATOR Mistakes, Misses and Blunders that reach the ladder\'s last rung, where the stock line stood ('+w8.length+' of '+big.length+')');
  L.say(!w.rows.some(r=>/^THREW/.test(r.line)),'TC-RV81a no sentence throws',w.rows.filter(r=>/^THREW/.test(r.line)).slice(0,3).map(r=>r.mv+': '+r.line));

  // b: the stock lines
  const STOCK=/Nothing is lost at once|Nothing to win at once/;const sb=[];for(const r of big)for(const [v,t] of voices(r))if(STOCK.test(t.line+' '+t.more))sb.push(r.nm+' ['+r.label+', '+v+'] '+t.line);
  L.say(sb.length===0,'TC-RV81b no Mistake, Miss or Blunder says nothing is lost or nothing to win, read as his move, as his opponent\'s and as nobody\'s ('+sb.length+' sentences of '+big.length+' such slips do)',sb.slice(0,6));
  const keep=cnt(small,r=>STOCK.test(r.mine.line)||STOCK.test(r.theirs.line));
  L.say(PART?true:keep>0,'TC-RV81b a small slip with no reason still says so, in the old words ('+keep+' of '+small.length+' Inaccuracies): the rule is the grade\'s, not a word struck out everywhere');

  // c: the best reply named, what it does, and the standing after it
  {const noReply=[];let named=0;for(const r of w8){if(r.label==='Miss'||!r.rep)continue;for(const [v,t] of [['mine',r.mine],['theirs',r.theirs]]){if(t.rung!=='W8')continue;if(/best reply is /.test(t.line)){named++;continue;}if(/ was better| was the steadier|Better for them/.test(t.line))continue;noReply.push(r.nm+' ['+v+'] '+t.line);}}
    L.say(named>0&&noReply.length===0,'TC-RV81c a Mistake or Blunder with no rung names the best reply on both sides ('+named+' sentences; '+noReply.length+' name none)',noReply.slice(0,5));}
  claim('TC-RV81c','the reply named is the reply, and it takes, attacks, pins or trades what it is said to',['reply','reply-it','reply-trade'],'reply','reply-it','reply-trade');
  claim('TC-RV81c','a reply that attacks one man that can be won says that man, with what it takes; the men said to aim at a piece do, and its guards are those named',['reply-attacks','aim-at'],'reply-attacks','reply-takes','aim-at');
  claim('TC-RV81c','what an opponent\'s small slip is said to attack it attacks, and that can be won',['slip-attacks'],'slip-attacks');
  claim('TC-RV81c','the standing said after the reply is the recorded score\'s, and a piece down is what the end of the line leaves',['standing'],'standing');

  // d: threats
  claim('TC-RV81d','what a threat is said to win or take is what its own move takes, and what is given for it is what the line gives',['threat-prize'],'threat-prize');
  claim('TC-RV81d','a quiet threat is said only where the man it moves attacks what is won, and none where the reply itself attacks a man worth as much',['threat-quiet','threat-or-attack'],'threat-quiet','attack-unsaid');
  {const b=bad('threat-gone');L.say(b.length===0,'TC-RV81d no threat is named that the engine\'s best answer removes by taking the threatening piece for nothing ('+n('threat-answered')+' threats whose piece is taken, each looked at; '+b.length+' of them lose nothing)',b.slice(0,5));}

  // e: a Miss names its chance; 'steadier'
  {const miss=rows.filter(r=>r.label==='Miss'&&r.best);const un=[],notFirst=[];let opens=0,why=0;
    for(const r of miss){const BN=say(E.toSAN(r.pre,r.best,E.applyMove(r.pre.board,r.best)));
      for(const [v,t] of [['mine',r.mine],['theirs',r.theirs]]){if(t.line.indexOf(BN)<0){un.push(r.nm+' ['+v+'] '+t.line);continue;}
        const o=new RegExp('^(You|Your opponent) missed (\\d+\\.+)?'+BN.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).test(t.line);if(o){opens++;if(/ missed .*?(, (an?|which|threatening) |: it )/.test(t.line))why++;}
        else if(!/^(You|Your opponent) missed (checkmate|a mate|a forced mate)/.test(t.line))notFirst.push(r.nm+' ['+v+'] '+t.line);}}
    L.say(miss.length>0&&un.length===0,'TC-RV81e every Miss names the move that was missed, as his own and as his opponent\'s ('+miss.length+' Misses; '+un.length+' sentences do not)',un.slice(0,5));
    L.say(notFirst.length===0,'TC-RV81e and opens with it, or with the mate it was ('+opens+' open with it, '+why+' of them with what it wins or does; '+notFirst.length+' do neither)',notFirst.slice(0,5));}
  claim('TC-RV81e','the move that was missed wins, attacks or forks what it is said to, and the win or the lead is gone where that is said',['missed','missed-wins','missed-it','missed-fork','let-go'],'missed','missed-wins','missed-it','missed-fork','missed-kept','let-go');
  claim('TC-RV81e','the better move of any slip does what it is said to',['better'],'better');
  claim('TC-RV81e','"steadier" is never said of a move whose engine line wins a pawn or more, or that is worth a pawn and a half',['steadier'],'steadier');

  // f: no bare verdict; the short forms
  {const bare=[],why=[];for(const r of big)for(const [v,t] of voices(r)){const rest=t.line.replace(/^[^.]*\.\s*/,'');if(rest||/ missed /.test(t.line))continue;
      if(!r.rep&&!r.best){why.push(r.nm+' (the last move, no better move recorded)');continue;}bare.push(r.nm+' ['+r.label+', '+v+'] '+t.line);}
    L.say(bare.length===0,'TC-RV81f no Mistake, Miss or Blunder is a bare verdict ('+bare.length+' are; '+why.length+' have nothing to name)',bare.slice(0,6).concat(why.slice(0,2)));
    const long=rows.filter(r=>/^W[17]$/.test(r.mine.rung)&&/: .+ .+ .+/.test(r.mine.line+' '+r.mine.more));const noShort=[];let cut=0;
    for(const r of long){const t=r.mine.ask(96);if(t.rung!==r.mine.rung)continue;if(t.line.length>96)noShort.push(r.nm+' is '+t.line.length+' long in a box of 96: '+t.line);
      else if(/, starting /.test(t.line)){cut++;if(!/: .+/.test(t.more))noShort.push(r.nm+' has its short form in the box and no run behind the tap: '+t.line+' || '+t.more);}
      else if(t.line.replace(/^[^.]*\.\s*/,'')==='')noShort.push(r.nm+' is a bare verdict in a box of 96: '+t.line);}
    L.say(PART?true:long.length>0,'TC-RV81f DENOMINATOR slips whose reason is a mate\'s run or an engine line ('+long.length+'), each asked again for a box of 96 letters');
    L.say(noShort.length===0&&(PART||cut>0),'TC-RV81f in that box the reason is not dropped: its short form stands there (", starting" and the first move) and the run waits behind the tap ('+cut+' cut this way; '+noShort.length+' wrong)',noShort.slice(0,5));}

  // g: the capture played beside the capture missed; j: what the reply's line wins
  claim('TC-RV81g','where the move played took something and a capture was missed, the two are set side by side as they are on the board',['two-captures'],'two-captures');
  claim('TC-RV81g','where both captures take the same man, or men of the same kind, the better one is said in one line, and what the wrong one cost',['two-of-a-kind','what-the-wrong-hand-cost'],'two-of-a-kind','what-the-wrong-hand-cost');
  claim('TC-RV81j','what the reply\'s line is said to win is what its quoted moves win, piece by piece, and the run starts as the engine\'s line does',['line-wins'],'line-wins','line-starts');
  // k: every clause is read
  {const b=bad('unread');L.say(b.length===0&&Object.keys(met).length>0,'TC-RV81k every clause is one the judge can read ('+Object.keys(met).reduce((s,k)=>s+met[k],0)+' claims read over '+w.rows.length+' sentences; '+b.length+' clauses it cannot read)',b.slice(0,8));}

  // h: no grade changes
  if(!GR)L.say(false,'TC-RV81h no grade changes: gates/fixtures/kunal/rv81-grades.json, the grades recorded from the tree before this job, is not there, so nothing was compared');
  else{const diff=[];let nn=0;for(const g of w.graded){const x=GR.games[g.gi]||'';if(x.length!==g.labels.length){diff.push('game '+g.gi+' has '+g.labels.length+' moves and the record '+x.length);continue;}
      g.labels.forEach((Lb,i)=>{nn++;if(GR.letters[Lb]!==x[i])diff.push('game '+g.gi+' '+g.at(i)+': '+Lb+', recorded as '+(Object.keys(GR.letters).find(k=>GR.letters[k]===x[i])||x[i]));});}
    L.say(nn>0&&nn===w.plies&&diff.length===0,'TC-RV81h no grade changes: '+nn+' moves of '+w.graded.length+' games have the grade recorded from the tree before this job (commit '+String(GR.commit).slice(0,8)+', chess.jsx '+GR.src+'); '+diff.length+' differ',diff.slice(0,6));}

  // i: every sentence fits
  {const over=w.rows.filter(r=>!r.line||r.line.length>150).map(r=>r.mv+' ['+(r.voice||'nobody')+'] '+r.line.length+': '+r.line);
    L.say(over.length===0,'TC-RV81i no sentence is empty or longer than the 150 letters it was asked for ('+w.rows.length+' sentences; '+over.length+' are)',over.slice(0,4));}

  // m, o to t: the second reader's findings of 24 Dec 2026
  const esc=(x)=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),bareV=(t)=>!t.replace(/^[^.]*\.\s*/,'')&&!/ missed /.test(t),sanAt=(g,m)=>say(E.toSAN(g,m,E.applyMove(g.board,m))).replace(/ with check$/,'');
  {let named=0;const weak=[];for(const r of rows.filter(x=>x.label==='Miss'&&x.best)){const p=by0.get(r.gi+':'+(r.i-1));if(!p)continue;const BN=sanAt(r.pre,r.best);
      for(const [t,b] of [[r.mine,p.theirs],[r.theirs,p.mine]]){if(!new RegExp('(?:\\d+\\.|\\.\\.\\.)'+esc(BN)+'(?: with check)?(?:, taking [^,]+? and|,) threatening ').test(b.line))continue;named++;
        const cl=(/ missed (?:[^.]|\.(?=\S))*\./.exec(t.line)||[t.line])[0],after=t.line.slice(t.line.indexOf(cl)+cl.length),mate=/ threatening (?:mate\b|a forced mate)/,more=/, which wins (?:your|their|White.s|Black.s) (?:queen|rook|bishop|knight)/;   // cl: the sentence of the missed move alone
        if(mate.test(b.line)?!mate.test(cl)&&!/ missed (?:checkmate|a mate|a forced mate)|, which wins /.test(cl) /* a man won by it is no less than the mate that wins him */:(!/ threatening |, which wins | fork of | missed (?:checkmate|a mate|a forced mate)|: it (?:attacks|pins|saves|takes) |, taking /.test(cl)&&!(/ threatening [^.]*(?:\.\S[^.]*)*, which wins a pawn/.test(b.line)&&/ (?:could|plays?) .*, which wins /.test(after)))/* a pawn's threat gives way to what the move itself lost */||(more.test(b.line)&&/: it takes \S+ pawn/.test(cl)))weak.push(r.nm+': "'+t.line+'" after "'+b.line+'"');}}
    L.say((PART||named>=40)&&weak.length===0,'TC-RV81m a Miss gives no weaker reason than the sentence before it had given for the same move: '+named+' readings of a move that had been said to threaten something, '+weak.length+' of them say less',weak.slice(0,4));}
  claim('TC-RV81m','what a missed move is said to have threatened is the threat recorded after the slip before it, and it wins what is said',['missed-threat'],'missed-threat');
  {const rv=AG.review(E,'g5-long-endgame'),i=AG.ply(E,rv,'5.Qxd4'),t=i<0?'':AG.line(E,rv,i,'w'),want='A small slip. Taking the other pawn was better: 5.Bxc4.';L.say(t===want,'TC-RV81t 5.Qxd4 of the audit\'s long endgame, a queen White takes back on the next move: "'+t+'"'+(t===want?'':' - expected "'+want+'"'));}
  {let nn=0,small9=0;const bare=[],none=[];for(const id of AG.ids()){const rv=AG.review(E,id);rv.analysis.forEach((a,i)=>{const lb=AG.label(E,rv,i);if(!SLIP.test(lb)||i>=rv.plies.length-1||!(a.fx&&a.fx.after.line.ucis[0]))return;const cut={...rv,analysis:rv.analysis.slice(0,i+1),plies:rv.plies.slice(0,i+1),positions:rv.positions.slice(0,i+2)};
        for(const uc of ['w','b']){const t=AG.text(E,cut,i,uc);nn++;if(lb==='Inaccuracy')small9++;if(bareV(t.line))bare.push(id+' '+AG.name(E,rv,i)+' ['+lb+', '+uc+'] '+t.line);const rep=sanAt(rv.positions[i+1],E.uciToMove(rv.positions[i+1],a.fx.after.line.ucis[0]));if(/best reply is |could (?:play|win|mate) /.test(t.line)&&t.line.indexOf(rep)<0&&t.more.indexOf(rep)<0)none.push(id+' '+AG.name(E,rv,i)+' names no '+rep+': '+t.line);}});}
    L.say(nn>=80&&small9>=20&&bare.length===0&&none.length===0,'TC-RV81o the audit\'s six games cut right after each slip, the last move there is: '+nn+' sentences ('+small9+' of small slips), '+bare.length+' a bare verdict, '+none.length+' speak of another reply than the engine\'s line',bare.slice(0,5).concat(none.slice(0,3)));}
  {let on=0;const twice=[];for(const r of rows.filter(x=>x.label==='Miss'&&x.best)){const b=r.pre.board[r.mv.tr][r.mv.tc];if(!b||r.best.tr!==r.mv.tr||r.best.tc!==r.mv.tc)continue;on++;for(const [v,t] of voices(r))if(new RegExp(' missed [^.]*(?:\\.\\S[^.]*)*(?:which wins|it takes) (?:a|your|their|White.s|Black.s) '+{p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen'}[b.t]+'\\.').test(t.line)) /* 'which wins a rook and a pawn for a bishop' of a capture that wins more is no such thing */ twice.push(r.nm+' ['+v+'] '+t.line);}
    L.say((PART||on>=2)&&twice.length===0,'TC-RV81p a Miss that took a man on the very square the better move takes on is not said to have missed that man ('+on+' such Misses; '+twice.length+' sentences say so)',twice.slice(0,4));
    claim('TC-RV81p','and where it is told of the other way to take that man, the better move takes him, with the piece that is said',['missed-other-hand'],'missed-other-hand');}
  {let cas=0;const kg=[];for(const r of w.rows){const x=r.line+' '+r.more;if(/(?:\d+\.|\.\.\.)O-O/.test(x))cas++;if(/king move (?:\d+\.|\.\.\.)O-O/.test(x))kg.push(r.mv+': '+r.line);}
    L.say((PART||cas>=20)&&kg.length===0,'TC-RV81q castling is named as castling: '+cas+' sentences name it, '+kg.length+' as a king move',kg.slice(0,4));}
  {let took=0,back=0;const still=[],odd=[];for(const r of small){if(!r.rep)continue;const e=r.rep.epCap,y=e?{c:r.pre.turn,t:'p'}:r.post.board[r.rep.tr][r.rep.tc];if(!y||y.c!==r.pre.turn)continue;
      const g=E.makeMove(r.post,r.rep),mine0=T.takes(r.pre,r.mv),again=!!mine0&&r.rep.tr===r.mv.tr&&r.rep.tc===r.mv.tc,free=!E.getLegal(g).some(m=>m.tr===r.rep.tr&&m.tc===r.rep.tc),pv=((((r.mine||{}).eng||{}).raw||{}).post||{}).pv||[],away=pv[0]===T.uciOf(E,r.rep)&&!!pv[1]&&pv[1].slice(2,4)!==pv[0].slice(2,4);   // free: nothing can take back there; again: the reply itself takes back what the slip took; away: the engine's answer leaves it standing
      for(const [v,t] of voices(r)){if(t.rung!=='W8')continue;const says=/ best reply is [^:]*: it takes \S+ \w+(?: in return)?\./.test(t.line);
        if(free&&!again){took++;if(!says&&!/ It attacks /.test(t.line))still.push(r.nm+' ['+v+'] '+t.line);}
        else if(again||(!away&&T.V[y.t]-T.swap(E,g,r.rep.tr,r.rep.tc)<=0)){back++;if(says)odd.push(r.nm+' ['+v+'] '+t.line);}}}
    L.say((PART||(took>=6&&back>=20))&&still.length===0&&odd.length===0,'TC-RV81r a small slip whose best reply takes a man for good says what it takes ('+took+' sentences; '+still.length+' do not), and (must not) none calls a trade or a man taken back a loss ('+back+' sentences; '+odd.length+' do)',still.slice(0,4).concat(odd.slice(0,4)));}
  {const say2=(ask)=>{const a=ask({maxw:82,bare:true}).line;return typeof E.sayBare==='function'&&E.sayBare(a)?(ask({maxw:110,bare:true}).line||a):a;};let all=0,over=0;const bare=[];
    for(const r of rows)for(const [v,t] of voices(r)){const s=say2(t.ask);all++;if(s.length>110)over++;if(bareV(s)&&BIG.test(r.label))bare.push(r.nm+' ['+r.label+', '+v+'] '+s);}
    for(const id of AG.ids()){const rv=AG.review(E,id);rv.analysis.forEach((a,i)=>{const lb=AG.label(E,rv,i);if(!SLIP.test(lb))return;for(const uc of ['w','b']){const s=say2((x)=>{const pos=rv.positions[i];return E.reviewText(a,{mover:pos.turn==='w'?'White':'Black',label:lb,moveNo:E.revNo(rv,i),opening:null,userColor:uc,pos,ply:rv.plies[i],prev:AG.prevOf(E,rv,i),next:rv.analysis[i+1],nextPly:rv.plies[i+1],nextPos:rv.positions[i+1],refute:null,refuteDue:false,...x})||{line:''};});all++;if(s.length>110)over++;if(bareV(s))bare.push(id+' '+AG.name(E,rv,i)+' ['+lb+', '+uc+'] '+s);}});}
    L.say(all>=(PART?180:1400)&&over===0&&bare.length===0,'TC-RV81s in the room of a row of the wide summary no slip is its verdict alone ('+all+' sentences, '+over+' longer than two lines hold; '+bare.length+' bare)',bare.slice(0,6));}

  // l: the audit's own positions, with the engine lines recorded for them (gates/fixtures/audit-2026-12-23/review-positions.json, written by gates/record-audit2-positions.js)
  {const A=T.auditRows(E,{f:['B1-01','B1-02','B1-05','B1-09','B1-13']}),m2={},b=[];for(const r of A.rows)for(const x of T.slipClaims(E,r,m2))b.push(x.k+': '+r.id+' '+r.mv+' ['+(r.voice||'nobody')+'] '+x.q+' :: '+r.line+' || '+r.more);
    L.say(A.none.length===0&&A.rows.length===28*3,'TC-RV81l DENOMINATOR the audit\'s named slips, each with its engine lines recorded ('+A.rows.length/3+' positions, three readings each)',A.none);
    L.say(A.rows.length>0&&b.length===0,'TC-RV81l every claim of those sentences is true on the board and along the lines ('+Object.keys(m2).reduce((s,k)=>s+m2[k],0)+' claims; '+b.length+' wrong)',b.slice(0,6));
    const st=A.rows.filter(r=>BIG.test(r.label)&&(STOCK.test(r.line+' '+r.more)||(!r.line.replace(/^[^.]*\.\s*/,'')&&!/ missed /.test(r.line))));
    L.say(A.rows.length>0&&st.length===0,'TC-RV81l none of them says nothing is lost or nothing to win, and none is a bare verdict ('+st.length+')',st.slice(0,5).map(r=>r.id+' '+r.mv+': '+r.line));
    for(const [k,mv,want] of NAMED){const r=A.rows.find(x=>x.id===k&&x.mv===mv&&x.voice===null);L.say(!!r&&r.line===want,'TC-RV81l '+k+' '+mv+': "'+(r&&r.line)+'"'+(r&&r.line===want?'':' - expected "'+want+'"'));}
    for(const r of A.rows)if(r.voice===null&&!NAMED.some(z=>z[0]===r.id&&z[1]===r.mv))L.note('  '+r.f+' '+r.id+' '+r.mv+' ['+r.label+']: '+r.line);}

  if(process.env.CT_G555_DUMP)fs.writeFileSync(process.env.CT_G555_DUMP,JSON.stringify({src:E.SOURCE_MD5,met,rows:rows.map(r=>({nm:r.nm,label:r.label,fen:E.toFEN(r.pre),mine:{line:r.mine.line,more:r.mine.more,rung:r.mine.rung},theirs:{line:r.theirs.line,more:r.theirs.more},none:r.none&&{line:r.none.line,more:r.none.more}}))}));
},'555-the-reason-for-a-slip-says-what-it-cost');
