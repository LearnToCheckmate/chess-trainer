'use strict';
// THE ENGINE BRANCH, STATED RATHER THAN DEFAULTED: every launch here passes ct_pool 3 (the pooled Stockfish path) and shares one analysis of the
// reference game (drive/review shareAnalysis); the subject is the summary's layout, not which engine graded the game.
// gates/regress/391-sideways-summary-take-3.js - THE SIDEWAYS REVIEW SUMMARY AS HE PICKED IT (TAKE 3 A): THE COACH'S TAKE ON TOP IN TWO LINES,
// ONE GRADE TABLE, SKILLS WITH THE COACH'S TWO BUTTONS BESIDE IT, THE WHOLE OF IT ON ONE SIDEWAYS SCREEN. TC-R557st1..st13.
//
// WHY [#557 RV43, batch 18 B6; jobs/sideways-review-summary-take-3-the-coachs-take-on-top-and-one-table-2026-12-20]. His notes on pictures 6 and 6b
// (no two columns; the coach's take on top and smaller; the two buttons too big) and his pick A on 6c ('beside Skills'), Sat 19 Dec: "Sideways
// summary in one flow: the coach's take on top across the whole width in 2 lines (46 points) with a more tap for longer text; then one table with
// the grades across and White and Black down, every count a 44 point tap to that move; Skills at the foot with the coach's two buttons (Train this
// opening, Sharpen with puzzles) beside it. No second column."
//
// WHAT IT READS: the bundle under test (CT_APP), the reference game (the Opera Game, drive/review PGN_OPERA) imported and on its summary, at the
// sideways sizes: 812x375 (his phone turned, the harness has no side insets; the summary pads env() left, right and bottom itself), 844x390,
// 667x375, and 730x375 with ct_safe 51,31 (the suite's inset column: it fakes a 51 top inset no phone has sideways, so the fit is NOT asserted
// there, everything else is). Everything is found by what it is: the coach's take by its words, the counts by the grade table's buttons and their
// accessible names, the two buttons by their words.
// WHAT IT ASSERTS, each line prefixed with its geometry:
//  TC-R557st1 DENOMINATOR the summary is up: the coach's take, the 10 grade names and the 20 counts (buttons whose text is a number), the two
//             coach buttons. (Asserted present on the tree before too, so it is reddened for its layout, not for a missing hook.)
//  TC-R557st2 the coach's take is on top and across the width: first below the top row, at least 90% of the content width, at most 50 tall, its
//             words clamped to two lines (the text box no taller than two lines), and its more tap drawn 44 tall when the words run longer.
//  TC-R557st3 one table, no second column: the table's 20 counts sit in two rows (White and Black, tops within 1px), the 10 grade heads in one row
//             above them, nothing beside the table, the table at least 90% of the content width; the players line and the accuracies above it.
//  TC-R557st4 every count is a 44 point tap: each of the 20 buttons draws at least 44 x 44 (or 44 tall and the full column) and its centre
//             hit-tests to itself.
//  TC-R557st5 Skills at the foot with the two buttons beside it: one row (vertical centres within 4px), all three at least 44 tall, below the table.
//  TC-R557st6 the whole summary fits one sideways screen (812x375, 844x390, 667x375): the Skills row's bottom is on screen, the scroller does not
//             scroll, there is no footer, and Start review sits in the top row, 44 tall, on screen.
//  TC-R557st7 the more tap shows the whole take (taller than two lines, reads 'less'), and tapped again folds it back to two lines.
//  TC-R557st8 a count taps to that move: White's Best count opens the moves view on a move White played that is graded Best. (At 568x320 the
//             moves view shows the graph and keeps the moves list behind a switch - RV42 - so the list is read after that switch is pressed.)
//  and zero app errors.
//
// RV43's GAP, ADDED BY #557 B13 [the app audit of Wed 23 Dec 2026; the job's auditGap_2026_12_23]. Sideways on his phone the table's seventh head
// read 'Inaccur...' and this gate was green, for two reasons that are both closed here:
//  (1) NO LINE COMPARED A HEAD'S WORD WITH ITS BOX. st3 reads only where the ten heads sit, so it also passed at 667x375, where the word was
//      already cut (63.3 in a 54.5 head).
//  (2) HIS PHONE'S SIZE RAN WITH THE INSETS AT ZERO. A notched iPhone turned sideways reports 47 on each side and 21 under (the home bar), and
//      the summary pads them itself: the table is 694 wide, not 788, each equal-share head 59.6, not 69. The same blindness hid a second
//      fault: with the real insets the summary SCROLLED 4 points on his phone (331 in 327; the players line wraps beside the two accuracies
//      at 694 wide and the bottom padding was 8 + the inset), which st6 asserts cannot happen.
// So every block now ALSO runs at three sizes with his real insets - a geometry key ending in r is that size launched with L.launch
// realInsets '0,21,47,47' (Chromium reports env(safe-area-inset-*) as the phone does; gates 353, 400 and 407 use the same): w812h375r (his
// phone), w844h390r, w761h375r - and at w568h320, the smallest sideways phone this suite gates. st6 is asserted at the three inset sizes and
// there also holds the Skills row above the home bar zone (the height less the bottom inset).
//  TC-R557st9  DENOMINATOR for st10 and st11: the ten head words and the two side words (White, Black) are found BY THEIR WORDS, each with a
//              text box of its own; the column and the scroller are read. (Its own line: every() over nothing is true.)
//  TC-R557st10 no column head is cut, wrapped or drawn under 12 points: each head word's OWN box (a Range over its text node) is no wider
//              than the box that clips it, that box lies inside its head cell, the word is on one line, and its font is at least 12.
//              THE INSTRUMENT IS THE RANGE, NEVER scrollWidth/clientWidth: those are whole numbers, and at 844x390 with the insets the word
//              was 63.30 in a 62.80 box, drawn 'Inaccura...', while both read 63. The Range reads the word's full width whether or not the
//              ellipsis is drawn, to 1/64 of a point (checked against pictures at five sizes on the tree before - 812x375 and 844x390 with
//              the insets, 667x375, 568x320, and 761x375 where the word is whole: it said cut exactly where the ellipsis was painted). THE AUDIT'S FIGURES, so nobody re-derives them: its 61.4 for Inaccuracy and 50.3 for Excellent
//              read 63.3 and 53.02 by this instrument (and by a nowrap copy of the word); the head was 59.59, which it gave as 60.
//  TC-R557st11 the table stays in its column with every count 44 wide: nothing in it is drawn past the column's edges, the scroller cannot
//              be pushed sideways, White and Black are whole on one line, and each of the 20 counts is at least 44 wide (st4 asks 44 tall
//              and 40 wide; here the width is 44 too, which the content-sized columns keep down to 568x320).
// BELOW ABOUT 561 WIDE TEN WHOLE HEADS AND TEN 44-POINT COUNTS DO NOT FIT (in this font they need 537 of column), and w480h320 is run to hold
// what happens then - NOT because the fix covers it. AT 480x320 THE HEADS ARE STILL CUT, AS THEY ARE ON THE TREE BEFORE (five of ten end in
// the ellipsis and the counts are 35.8 wide): it is narrower than any sideways size this suite gates the summary at, and nothing here says
// otherwise. What is asserted there is only what is true:
//  TC-R557st12 too narrow for ten whole heads (the premise is computed from the measured words, and is itself asserted), the table is the
//              equal shares it was on the tree before - a 58 first column, ten columns of (the column - 58 - 40)/10, gaps of 4 - and stays in
//              its column: nothing past it, no sideways scroll. The cut heads and the counts' width are printed, counted and not failed.
//  TC-R557st13 the fallback is not a one-way door: the same page widened to 667x375 has ten whole heads and 44-wide counts, and narrowed
//              back to 480x320 it holds its column again. (st2 to st8, st10 and st11 are not run at w480h320.)
//
// HIS OWN GAMES, ADDED BY RV69 [#557 batch 18, B8; the finding of Wed 23 Dec 2026, story US-R337]. Every size above reads the Opera Game PASTED, and a pasted game has no side. When
// the app knows his side - every game of his own - the summary drew one more box under the players line, and on his phone sideways the Skills row with the coach's two buttons stood
// at 356.5 to 400.5 of 375 after a win and at 378.9 to 422.9 after a loss, with this gate green at a hundred lines. So the whole gate but st8 now also runs on four games of a
// listed account (drive/review OWN_GAMES: won and lost, as White and as Black), at his phone with its insets, 844x390 with them, 667x375 and 568x320:
//  TC-RV69a DENOMINATOR it is his own game: the accuracy box of the side he played says "you", and only that one.
//  TC-RV69b one box of words: no text stands between the players' row and the grade table. (Read by where text is painted, never by the old box's hook.)
//  TC-RV69c the take holds what the box said and says nothing twice: RE-KEYED RV85 (batch 18), a game he won opens with his best moment, a lost one with the move that cost him most, and
//           'brilliant move', 'mistakes or blunders', 'toughest moment' and 'closer than' are each there once at most.
//  TC-RV69d the count the take points at is there, and a tap on it goes to the moment it named (the one Blunder of the game he lost as Black: 15...Nxd7). The box's only offer was
//           "go to the blunder"; it is the count's own tap since RV56.
//  and st6 holds the fit on every one of them.
// CT_G391_OWN=w812h375r,w844h390r,w667h375,w568h320 narrows the own games' sizes ('none' leaves them out).
// CT_G391_GEOS=w812h375,w844h390,w667h375,w730h375i,w812h375r,w844h390r,w761h375r,w568h320,w480h320 narrows a run ('none' leaves the pasted game out; a subset is never the whole gate).
// CONTROLS: gates/pairs/jobs/sideways-review-summary-take-3-the-coachs-take-on-top-and-one-table-2026-12-20.json.
// CONTROL-RECORD: 5e2f8fc4 2026-12-21 total=36 red=27 scope=trial:d36913e26719 how=THE TREE BEFORE (5e2f8fc4's chess.jsx: the upright summary sideways - the coach's take with its buttons under the players line, the grade card of ten rows, the footer): st2 to st8 red at all four geometries (st6 at the three it runs), st1 and the error lines green
// CONTROL-RECORD: c4a073a8 2026-12-21 total=36 red=15 scope=trial:bc47df7475c2 how=pairs break a-second-column-again (sideways falls back to the upright grade card): st3, st4, st5 and st6 red where they run
// CONTROL-RECORD: c4a073a8 2026-12-21 total=36 red=4 scope=trial:662d08fad12b how=pairs break counts-drawn-under-44 (the table's counts drawn 34 tall): st4 red at all four geometries
// CONTROL-RECORD: c4a073a8 2026-12-21 total=36 red=4 scope=trial:c40c9d70cbd4 how=pairs break the-footer-comes-back (the Back to games / Start review footer sideways): st6 red at the three fit sizes and one more at 730x375
// The four records above ran the gate as it was before RV43's gap (36 lines, no inset sizes); the ones below ran it as it is now.
// CONTROL-RECORD: c84e579c 2026-12-23 total=100 red=9 scope=trial:8cc7207a2354 how=RV43's gap (#557 B13), THE TREE BEFORE IT (080ac454's chess.jsx: ten equal-share columns, the bottom padding 8 + the inset): st10 red at 667x375, 730x375 with ct_safe, 812x375, 844x390 and 761x375 with his insets (Inaccuracy, 63.3 in 54.5 to 62.8) and at 568x320 (Excellent, Inaccuracy, Blunder in 44.59); st6 red at 812x375 and 761x375 with his insets (331 in 327); st13 red at 480x320 (widened to 667x375 Inaccuracy is still cut). Every line at 812x375 and 844x390 with the insets at zero is GREEN, which is how the gap got through
// CONTROL-RECORD: ee651523 2026-12-23 total=100 red=1 scope=trial:c76562141a6d how=RV43's gap (#557 B13), the fix with the counts' own 44 width taken away (minWidth:tight?undefined:44 deleted from the sideways counts): st11 red at 568x320, ten counts 42.72 wide, and nothing else sees it (st4 asks 44 tall and 40 wide)
const L=require('../lib');const R=require('../drive/review');
const only=(v,d)=>v==='none'?[]:(v||d).split(',');
const GEOS=only(process.env.CT_G391_GEOS,'w812h375,w844h390,w667h375,w730h375i,w812h375r,w844h390r,w761h375r,w568h320,w480h320');
const OWNGEOS=only(process.env.CT_G391_OWN,'w812h375r,w844h390r,w667h375,w568h320');   // RV69: his own four games
const INS='0,21,47,47';   // his phone turned sideways: nothing on top, 21 under (the home bar), 47 each side. A key ending in r launches with these.
const FIT={w812h375:1,w844h390:1,w667h375:1,w812h375r:1,w844h390r:1,w761h375r:1};
const NARROW={w480h320:1};   // too narrow for ten whole heads: only the fallback lines (st12, st13) run there
const f2=(x)=>Math.round(x*100)/100;
// a head (or a side word) is whole: its own text box no wider than the box that clips it, that box inside its cell, one line
const whole=(h)=>h.tw<=h.bw+0.01&&h.bl>=h.cl-0.01&&h.br<=h.cr+0.01&&h.lines===1;
const near=(a,b,t)=>Math.abs(a-b)<=(t==null?1:t);
function read(){
  const R0=(e)=>{if(!e)return null;const q=e.getBoundingClientRect();if(q.width<1||q.height<1)return null;return {l:q.left,t:q.top,r:q.right,b:q.bottom,w:q.width,h:q.height,cx:q.left+q.width/2,cy:q.top+q.height/2};};
  const sum=document.querySelector('[data-ct="rev-summary"]');if(!sum)return {sum:false};
  const all=[...sum.querySelectorAll('*')];
  const leafTxt=(re)=>all.find(e=>e.children.length===0&&re.test((e.textContent||'').trim()));
  const lab=leafTxt(/^Coach.s take$/);let coach=lab;while(coach&&coach!==sum){const c=getComputedStyle(coach);if(parseFloat(c.borderTopWidth)>0&&c.borderTopStyle!=='none')break;coach=coach.parentElement;}if(coach===sum)coach=null;
  const txt=lab&&lab.parentElement;const lh=txt?parseFloat(getComputedStyle(txt).lineHeight)||19:19;const _ts=txt?getComputedStyle(txt):null;const _pad=_ts?(parseFloat(_ts.paddingTop)+parseFloat(_ts.paddingBottom)):0;
  const btns=[...sum.querySelectorAll('button')];
  const more=coach?[...coach.querySelectorAll('button')].find(b=>/^(more|less)/.test((b.innerText||'').trim())):null;
  const GR=['Brilliant','Great','Best','Excellent','Good','Book','Inaccuracy','Miss','Mistake','Blunder'];
  // the counts BY WHAT THEY ARE (CLAUDE.md #432): the summary's buttons whose whole text is a number - the same 20 on the tree before (two per
  // grade row) and after (one table) - never only by the accessible names this job gave them
  const counts=btns.filter(b=>/^\d+$/.test((b.innerText||'').trim())&&!b.closest('[data-ct="rev-skills"]'));
  const cnt=counts.map((b,i)=>{const q=R0(b);const h=q&&document.elementFromPoint(q.cx,q.cy);return {lab:b.getAttribute('aria-label')||('count '+(i+1)),r:q,hit:!!h&&(h===b||b.contains(h))};}).filter(x=>x.r);
  const own=(e)=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.nodeValue).join('').trim();
  const heads=GR.map(g=>all.find(e=>own(e)===g&&!e.closest('[data-ct="rev-skills"]'))).filter(Boolean).map(e=>R0(e)).filter(Boolean);
  let table=counts[0]?counts[0].parentElement:null;
  const skills=btns.find(b=>/^Skills/.test((b.innerText||'').trim()));
  const train=btns.find(b=>/^Train this opening$/.test((b.innerText||'').trim())),sharpen=btns.find(b=>/^Sharpen with puzzles$/.test((b.innerText||'').trim()));
  const top=document.querySelector('[data-ct="rev-summary-top"]');
  const start=btns.find(b=>/^Start review/.test((b.innerText||'').trim()));
  const foot=document.querySelector('[data-ct="rev-summary-foot"]');
  const players=all.filter(e=>/\S vs \S/.test(e.textContent||'')).sort((p,q)=>p.textContent.length-q.textContent.length||(p.contains(q)?1:-1))[0];   /* RE-KEYED batch 18 RV62: each name has a box of its own now, so the line is the smallest box that holds both names and the 'vs' (it was one leaf) */
  const sc=sum.querySelector('.scroll');const col=sc?sc.firstElementChild:null;
  // RV43's gap (B13): the insets Chromium reports to env(), and the table's words with THEIR OWN boxes - a Range over the text node, which
  // reads the word's full width whether or not an ellipsis is drawn (scrollWidth and clientWidth are whole numbers and missed a 0.5 cut)
  const envPx=(side)=>{const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0;width:env(safe-area-inset-'+side+',0px);height:1px;visibility:hidden';document.body.appendChild(d);const w=d.getBoundingClientRect().width;d.remove();return w;};
  const tbox=(e)=>{const tn=[...e.childNodes].find(n=>n.nodeType===3&&n.nodeValue.trim());if(!tn)return null;const r=document.createRange();r.selectNodeContents(tn);const q=r.getBoundingClientRect();const ys=[];for(const c of r.getClientRects()){if(c.width>0&&!ys.some(y=>Math.abs(y-c.top)<2))ys.push(c.top);}return {w:q.width,lines:ys.length};};
  const word=(e)=>{const t=e&&tbox(e);if(!t||!e.parentElement)return null;const bq=e.getBoundingClientRect(),cq=e.parentElement.getBoundingClientRect();return {txt:own(e),tw:t.w,lines:t.lines,bw:bq.width,bl:bq.left,br:bq.right,cw:cq.width,cl:cq.left,cr:cq.right,fs:parseFloat(getComputedStyle(e).fontSize)};};
  const hw=GR.map(g=>word(all.find(e=>own(e)===g&&!e.closest('[data-ct="rev-skills"]')))).filter(Boolean);
  const sides=table?[...table.children].filter(e=>/^(White|Black)$/.test(own(e))).map(e=>{const t=tbox(e),q=e.getBoundingClientRect();return t?{txt:own(e),tw:t.w,lines:t.lines,bw:q.width}:null;}).filter(Boolean):[];
  const kids=table?[...table.children].map(e=>e.getBoundingClientRect()).filter(q=>q.width>0):[];const colQ=col?col.getBoundingClientRect():null;
  const past=(kids.length&&colQ)?{r:Math.max(...kids.map(q=>q.right))-colQ.right,l:colQ.left-Math.min(...kids.map(q=>q.left))}:null;
  const tcs=table?getComputedStyle(table):null;
  // RV69: which side is marked his, by the word beside White or Black over the two accuracies; the take's words; and every line of text painted between the players' row and the table
  const acc=['White','Black'].map(n=>all.find(e=>e.children.length===0&&new RegExp('^'+n+'( . you)?$').test((e.textContent||'').trim())&&!(table&&table.contains(e))&&!e.closest('[data-ct="rev-skills"]')));
  const you=acc.map(e=>!!e&&/you$/.test((e.textContent||'').trim()));const acB=acc.filter(Boolean).map(e=>e.parentElement.parentElement.getBoundingClientRect().bottom);
  const rowB=players?Math.max(players.getBoundingClientRect().bottom,...acB):null,tabT=heads.length?heads[0].t:null;
  const between=(rowB!=null&&tabT!=null)?all.filter(e=>own(e)&&!(table&&table.contains(e))).map(e=>({t:own(e),q:e.getBoundingClientRect()})).filter(x=>x.q.width>1&&x.q.height>1&&x.q.top>=rowB-1&&x.q.bottom<=tabT+1).map(x=>x.t):null;
  return {you,between,take:lab&&lab.parentElement?((lab.parentElement.textContent||'').replace(/\s+/g,' ').replace(/^\s*Coach.s take\s*/,'').trim()):null,ins:{b:envPx('bottom'),l:envPx('left'),r:envPx('right')},hw,sides,past,scx:sc?{sw:sc.scrollWidth,cw:sc.clientWidth}:null,tracks:tcs?tcs.gridTemplateColumns:null,gap:hw.length>1?hw[1].cl-hw[0].cr:null /* the gap as laid out, between the first two head cells: the computed column-gap is the unresolved clamp() where it holds a percentage */,
    sum:true,vw:innerWidth,vh:innerHeight,coach:R0(coach),txt:R0(txt),lh,txtFull:txt?(txt.scrollHeight>txt.clientHeight+1):null,txtClient:txt?(txt.clientHeight-_pad):null,more:R0(more),moreTxt:more?(more.innerText||'').trim():null,
    cnt,heads,table:R0(table),skills:R0(skills),train:R0(train),sharpen:R0(sharpen),top:R0(top),start:R0(start),startInTop:!!(start&&top&&top.contains(start)),foot:R0(foot),players:R0(players),
    col:R0(col),sc:sc?{sh:sc.scrollHeight,ch:sc.clientHeight}:null};
}
const once=(t,re)=>((t||'').match(re)||[]).length<=1;
L.run(async()=>{
  R.shareAnalysis(true);
  // one summary, line by line: the pasted game's (own null), or one of his own (own a row of drive/review OWN_GAMES)
  const cell=async(b,geo,P,ok,own)=>{const real=/r$/.test(geo);
    const m=ok?await b.page.evaluate(read):{sum:false};
    const noLesson=!!own&&own.game!=='opera';   /* RV69: his long endgame's opening has no lesson, so the summary offers Sharpen with puzzles alone */
    const den=m.sum&&!!m.coach&&m.cnt&&m.cnt.length===20&&m.heads.length===10&&(!!m.train||noLesson)&&!!m.sharpen;
    L.say(den,P+'TC-R557st1 DENOMINATOR the summary is up: the coach\'s take '+!!m.coach+', '+(m.cnt?m.cnt.length:0)+' counts under '+(m.heads?m.heads.length:0)+' grade heads, the Skills row '+!!m.skills+', the two buttons '+!!m.train+'/'+!!m.sharpen,{});
    if(!den)return;
    if(own){
      L.say(m.you[own.side==='w'?0:1]&&!m.you[own.side==='w'?1:0],P+'TC-RV69a DENOMINATOR it is his own game: the side marked "you" is '+(m.you[0]&&!m.you[1]?'White':m.you[1]&&!m.you[0]?'Black':'neither or both')+', and he played '+(own.side==='w'?'White':'Black'),m.you);
      L.say(!!m.between&&m.between.length===0,P+'TC-RV69b one box of words: '+(m.between?(m.between.length?'between the players\' row and the grade table stands "'+m.between.join(' ').slice(0,140)+'"':'nothing stands between the players\' row and the grade table'):'the players\' row or the table was not read'),m.between);
      const t=m.take||'',tw=[/brilliant move/g,/mistakes or blunders/g,/toughest moment/gi,/closer than/g].filter(re=>!once(t,re)).map(String);const first=own.won?/^\d+\.+\S+, a brilliant move, won the game\. /:/^\d+\.+\S+ (?:allowed|turned) /;
      const holds={wonW:/ No mistakes or blunders on your side\. Try a stronger opponent next\.$/,lostB:/^15\.\.\.Nxd7 allowed mate in two: 16\.Qb8\. Tap the Blunder count below to see the better move on the board\.$/,wonB:/ Tap the Mistake count below to see your one mistake\.$/,lostW:/^56\.f5 turned an even game into a losing one\. Both of your mistakes came in the endgame\. Do one lesson from Endgames, in Discover\.$/}[own.id];   /* RE-KEYED RV85 */
      L.say(first.test(t)&&holds.test(t)&&tw.length===0,P+'TC-RV69c the take holds what the box said, the most useful part first, and says nothing twice'+(tw.length?' (said twice: '+tw.join(', ')+')':'')+': "'+t+'"',{t});
    }
    const cw=m.col.w;
    // RV43's gap (B13): the table's words. st9 is the denominator of st10, st11, st12 and st13, in its own line.
    const den9=m.hw.length===10&&m.sides.length===2&&!!m.past&&!!m.scx;
    L.say(den9,P+'TC-R557st9 DENOMINATOR the table\'s words are read: '+m.hw.length+' head words and '+m.sides.length+' side words, each with a text box of its own (a Range), the column '+(m.past?'read':'NOT read')+', the scroller '+(m.scx?'read':'NOT read'),{});
    if(NARROW[geo]){
      if(den9){
        // st12: what is true where ten whole heads cannot fit - the equal shares of the tree before, inside the column
        const need=m.hw.reduce((a,h)=>a+Math.max(h.tw,44),0)+Math.max(...m.sides.map(x=>x.tw))+10*2;const noRoom=need>cw+0.5;
        const share=(cw-58-10*4)/10;const cells=m.hw.map(h=>h.cw);const shares=cells.every(w=>near(w,share,0.1))&&near(m.gap,4,0.02);
        const ell=m.hw.filter(h=>h.tw>h.bw+0.01);const held=m.past.r<=0.5&&m.past.l<=0.5&&m.scx.sw<=m.scx.cw;
        L.say(noRoom&&shares&&held,P+'TC-R557st12 too narrow for ten whole heads (they, ten 44-point counts and the side word need '+f2(need)+' and the column is '+f2(cw)+'): the table is the equal shares it was - ten columns of '+f2(Math.min(...cells))+' to '+f2(Math.max(...cells))+' against (column - 58 - 40)/10 = '+f2(share)+', gaps of '+f2(m.gap)+' - and stays in its column: '+f2(Math.max(m.past.r,m.past.l))+' past it, the scroller '+m.scx.sw+' in '+m.scx.cw+' sideways. STILL CUT HERE, as on the tree before, counted and not failed: '+ell.length+' of 10 heads end in the ellipsis ('+ell.map(h=>h.txt).join(', ')+') and the counts are '+f2(Math.min(...m.cnt.map(x=>x.r.w)))+' wide',{noRoom,shares,held,tracks:m.tracks});
        // st13: the fallback tries again when the width changes, and falls back again
        let w=null,n=null;try{await b.page.setViewportSize({width:667,height:375});await b.settle(900);w=await b.page.evaluate(read);await b.page.setViewportSize({width:480,height:320});await b.settle(900);n=await b.page.evaluate(read);}catch(e){L.note(P+'resize: '+String(e).slice(0,100));}
        const wOk=!!w&&w.sum&&w.hw.length===10&&w.hw.every(whole)&&w.cnt.length===20&&w.cnt.every(x=>x.r.w>=44-0.5)&&!!w.past&&w.past.r<=0.5&&!!w.scx&&w.scx.sw<=w.scx.cw;
        const nOk=!!n&&n.sum&&n.hw.length===10&&!!n.past&&n.past.r<=0.5&&n.past.l<=0.5&&!!n.scx&&n.scx.sw<=n.scx.cw;
        const wCut=w&&w.hw?w.hw.filter(h=>!whole(h)):[];
        L.say(wOk&&nOk,P+'TC-R557st13 widened to 667x375 the same page has ten whole heads again ('+(w&&w.hw?(wCut.length?wCut.map(h=>h.txt+' needs '+f2(h.tw)+' in '+f2(h.bw)).join('; '):'none cut'):'not read')+', counts '+(w&&w.cnt&&w.cnt.length?f2(Math.min(...w.cnt.map(x=>x.r.w))):'-')+' wide, columns '+(w&&w.tracks)+'), and narrowed back to 480x320 it holds its column again ('+(n&&n.past?f2(Math.max(n.past.r,n.past.l)):'-')+' past it, the scroller '+(n&&n.scx?n.scx.sw+' in '+n.scx.cw:'-')+' sideways)',{wOk,nOk});
      }
      return;
    }
    if(den9){
      const cut=m.hw.filter(h=>!whole(h)),tiny=m.hw.filter(h=>!(h.fs>=12));const tightest=m.hw.slice().sort((x,y)=>(x.cw-x.tw)-(y.cw-y.tw))[0];
      L.say(cut.length===0&&tiny.length===0,P+'TC-R557st10 no column head is cut, wrapped or drawn under 12 points: '+(cut.length?cut.map(h=>h.txt+' needs '+f2(h.tw)+' and its box is '+f2(h.bw)+(h.lines>1?', on '+h.lines+' lines':'')).join('; '):'all 10 whole at '+m.hw[0].fs+'px, the tightest '+tightest.txt+', '+f2(tightest.tw)+' in a column of '+f2(tightest.cw))+(tiny.length?'; under 12 points: '+tiny.map(h=>h.txt+' '+h.fs).join(', '):'')+'; the columns '+m.hw.map(h=>f2(h.cw)).join(' ')+(real?' (his insets: '+m.ins.l+' left, '+m.ins.r+' right, '+m.ins.b+' under; the table '+f2(m.table.w)+' wide)':''),{cut:cut.map(h=>h.txt)});
      const thin=m.cnt.filter(x=>!(x.r.w>=44-0.5)).map(x=>x.lab+' '+f2(x.r.w)),sideCut=m.sides.filter(x=>!(x.tw<=x.bw+0.01&&x.lines===1)).map(x=>x.txt+' needs '+f2(x.tw)+' in '+f2(x.bw));
      L.say(thin.length===0&&sideCut.length===0&&m.past.r<=0.5&&m.past.l<=0.5&&m.scx.sw<=m.scx.cw,P+'TC-R557st11 the table stays in its column with every count 44 wide: '+f2(Math.max(m.past.r,m.past.l))+' past the column, the scroller '+m.scx.sw+' in '+m.scx.cw+' sideways, the side words '+(sideCut.length?sideCut.join('; '):m.sides.map(x=>x.txt+' '+f2(x.tw)+' in '+f2(x.bw)).join(', '))+', the counts '+(thin.length?thin.length+' under 44 wide ('+thin.slice(0,6).join('; ')+')':f2(Math.min(...m.cnt.map(x=>x.r.w)))+' to '+f2(Math.max(...m.cnt.map(x=>x.r.w)))+' wide')+', gaps of '+f2(m.gap),{thin,sideCut});
    }
    const c2=m.coach.t>=m.top.b-0.5&&m.coach.t<(m.players?m.players.t:1e9)&&m.coach.t<m.table.t&&m.coach.w>=cw*0.9&&m.coach.h<=50&&m.txtClient<=2*m.lh+1&&(!m.txtFull||(!!m.more&&m.more.h>=44-0.5));
    L.say(c2,P+'TC-R557st2 the coach\'s take on top across the width: at '+Math.round(m.coach.t)+' under the top row ('+Math.round(m.top.b)+'), '+Math.round(m.coach.w)+' of '+Math.round(cw)+' wide, '+Math.round(m.coach.h)+' tall, its words '+m.txtClient+'px (two lines of '+m.lh+'), more tap '+(m.more?Math.round(m.more.h)+' tall':'(none)')+(m.txtFull?' (the words run longer)':''),{coach:m.coach,more:m.more});
    // two rows of ten, by position: the distinct tops of the 20 counts (within 1px)
    const tops=[];m.cnt.forEach(x=>{if(!tops.some(t=>near(t,x.r.t,1)))tops.push(x.r.t);});tops.sort((a,b)=>a-b);
    const W=m.cnt.filter(x=>near(x.r.t,tops[0],1)).map(x=>x.r),B=m.cnt.filter(x=>tops.length>1&&near(x.r.t,tops[1],1)).map(x=>x.r);
    const rowW=tops.length===2&&W.length===10,rowB=tops.length===2&&B.length===10;
    const headRow=m.heads.length===10&&!!W[0]&&!!B[0]&&m.heads.every(h=>near(h.t,m.heads[0].t,2))&&m.heads.every(h=>h.b<=Math.min(W[0].t,B[0].t)+0.5);
    const beside=m.table.w>=cw*0.9;
    L.say(rowW&&rowB&&headRow&&beside&&!!m.players&&m.players.b<=m.heads[0].t+0.5,P+'TC-R557st3 one table, no second column: the 20 counts on '+tops.length+' row(s) ('+tops.map(Math.round).join(', ')+'), White '+W.length+' and Black '+B.length+', the 10 heads above at '+Math.round(m.heads[0].t)+', the table '+Math.round(m.table.w)+' of '+Math.round(cw)+' wide, the players line above it',{rowW,rowB,headRow,table:m.table});
    const small=m.cnt.filter(x=>!(x.r.h>=44-0.5&&x.r.w>=Math.min(44,x.r.w)-0.5&&x.r.w>=40)||!x.hit).map(x=>x.lab+' '+Math.round(x.r.w)+'x'+Math.round(x.r.h)+(x.hit?'':' (covered)'));
    L.say(small.length===0&&m.cnt.every(x=>x.r.h>=44-0.5),P+'TC-R557st4 every count is a 44 point tap that owns its centre: '+(small.length?small.join('; '):'all 20 at least '+Math.round(Math.min(...m.cnt.map(x=>x.r.w)))+'x'+Math.round(Math.min(...m.cnt.map(x=>x.r.h)))),{small});
    const bt=[m.train,m.sharpen].filter(Boolean),s5=!!m.skills&&[m.skills,...bt].every(r=>r.h>=44-0.5&&near(r.cy,m.skills.cy,4))&&m.skills.r<=bt[0].l+0.5&&m.skills.t>=Math.max(W[0].b,B[0].b)-0.5;
    L.say(s5,P+'TC-R557st5 Skills at the foot with the two buttons beside it: Skills '+(m.skills?Math.round(m.skills.l)+'..'+Math.round(m.skills.r):'(no row)')+', Train '+(m.train?Math.round(m.train.l):'(no lesson of this opening)')+', Sharpen '+Math.round(m.sharpen.l)+', centres '+[m.skills,m.train,m.sharpen].map(r=>r?Math.round(r.cy):'-').join('/')+', heights '+[m.skills,m.train,m.sharpen].map(r=>r?Math.round(r.h):'-').join('/'),{});
    if(FIT[geo])L.say(!!m.skills&&m.skills.b<=m.vh-m.ins.b+0.5&&m.sharpen.b<=m.vh-m.ins.b+0.5&&!!m.sc&&m.sc.sh<=m.sc.ch+1&&!m.foot&&!!m.start&&m.startInTop&&m.start.h>=44-0.5&&m.start.r<=m.vw+0.5,P+'TC-R557st6 the whole summary fits one sideways screen: the Skills row ends at '+(m.skills?Math.round(m.skills.b):'(no Skills row)')+' of '+m.vh+(m.ins.b?' (the home bar zone starts at '+(m.vh-m.ins.b)+')':'')+', the scroller '+(m.sc&&m.sc.sh)+' in '+(m.sc&&m.sc.ch)+', footer '+(m.foot?'present':'none')+', Start review in the top row '+m.startInTop+' ('+(m.start?Math.round(m.start.h):'-')+' tall)',{skills:m.skills,sc:m.sc});
    else if(geo==='w730h375i')L.note(P+'TC-R557st6 NOT ASSERTED here: ct_safe 51,31 fakes a 51 top inset a phone does not have sideways (the summary honours it, so 51px of the 375 are gone)');
    else L.note(P+'TC-R557st6 NOT ASSERTED here: at '+m.vh+' tall the summary is taller than the screen and scrolls ('+(m.sc&&m.sc.sh)+' in '+(m.sc&&m.sc.ch)+'); the fit is his 375-tall phone\'s, and every row is reached by the scroller');
    // st7: the more tap
    if(m.more){let o=null,c=null;try{await b.page.locator('[data-ct="rev-summary"] button',{hasText:/^more/}).first().click();await b.settle(400);o=await b.page.evaluate(read);await b.page.locator('[data-ct="rev-summary"] button',{hasText:/^less/}).first().click();await b.settle(400);c=await b.page.evaluate(read);}catch(e){L.note(P+'more: '+String(e).slice(0,100));}
      L.say(!!o&&!!c&&o.txtClient>2*o.lh+1&&/^less/.test(o.moreTxt||'')&&c.txtClient<=2*c.lh+1&&/^more/.test(c.moreTxt||''),P+'TC-R557st7 more shows the whole take ('+(o&&o.txtClient)+'px, "'+(o&&o.moreTxt)+'") and less folds it back to two lines ('+(c&&c.txtClient)+'px)',{});}
    else L.say(!m.txtFull&&m.txtClient<=2*m.lh+1,P+'TC-R557st7 the take fits two lines here ('+m.txtClient+'px of '+(2*m.lh)+'), so no more tap is offered and none is needed',{});
    // TC-RV69d: his one blunder, as Black: the count the take points at is on the summary, and its tap goes to the move the take named
    if(own){if(own.id!=='lostB')return;let r=null;try{await b.page.locator('[data-ct="rev-summary"] button[aria-label^="Black Blunder:"]').first().click();await b.settle(1200);await R.slotShow(b,'moves');
        r=await b.page.evaluate(()=>{const c=document.querySelector('[data-mstrip] [data-cur="1"]')||document.querySelector('[data-ct="rev-side-slot"] [data-ct="rev-walk"]')&&document.querySelector('[data-ct="rev-side-say"]')/* 568x320: see st8 */,rv=window.__ctReview,p=rv&&rv.plies[29];return {sm:!!document.querySelector('[data-ct="rev-summary"]'),cur:c?(c.textContent||'').trim():null,san:p?(p.san||p):null};});}catch(e){L.note(P+'blunder count: '+String(e).slice(0,120));}
      L.say(!!r&&!r.sm&&!!r.cur&&r.cur.indexOf('d7')>=0&&/Nxd7/.test(r.san||'')&&/^15\.\.\.Nxd7 /.test(m.take||''),P+'TC-RV69d a tap on his Blunder count goes to the moment the take named: current move "'+(r&&r.cur)+'", half move 30 is '+(r&&r.san),r);
      return;}
    // st8: a count taps to its move - the move it lands on is White's first Best (the app's own rule: the first move of that side and grade)
    // AT 568x320 THE LIST IS BEHIND A SWITCH [#557 B13]: since RV42 (his Desk 232 B) the graph and the moves list share one slot there and the graph is shown
    // first, so the tap lands on the right move with no list on screen. The list is read after the slot's own switch shows it, which is what a player does and
    // what the driver's goPly does (drive/review slotShow: it presses nothing where there is no such slot, which is every other size here). This size was new
    // to this gate with RV43's gap; the line read red there on the tree before the gap's fix as well, so it was the gate and not the table.
    // AND SINCE WB6 (batch 18) THE WALK ALONG THE GRADE HAS THAT SLOT WHILE IT IS ON: a tap on a count starts it ('Best, 1 of 4' and its arrow, 189 of the 206 there), and graph and list stay away until
    // the next step of another kind. So there the move is read where it is written, over the board's side (rev-side-say, '5. Qxf3'), and the walk stands for the list.
    {let moved=null,sw=false;try{await b.page.locator('[data-ct="rev-summary"] button[aria-label^="White Best:"]').first().click();await b.settle(1400);sw=await R.slotShow(b,'moves');
        moved=await b.page.evaluate(()=>{const rv=window.__ctReview;const sm=!!document.querySelector('[data-ct="rev-summary"]');const walk=document.querySelector('[data-ct="rev-side-slot"] [data-ct="rev-walk"]');const strip=!!document.querySelector('[data-ct="strip-row"]')||(!!walk&&/^Best 1 of \d+$/.test((walk.innerText||'').replace(/\s+/g,' ').trim()));
          const cur=document.querySelector('[data-mstrip] [data-cur="1"]')||(walk?document.querySelector('[data-ct="rev-side-say"]'):null);const S=rv&&rv.summary,an=(rv&&rv.analysis)||[],base=(rv&&rv.plyBase)||0;let want=-1;
          for(let i=0;i<an.length;i++){const white=((i+base)%2)===0;const lab=i<((S&&S.book)||0)?'Book':(an[i]&&an[i].cls&&an[i].cls.label);if(white&&lab==='Best'){want=i;break;}}
          const san=want>=0&&rv.plies[want]?String(rv.plies[want].san||rv.plies[want]):null;
          return {sm,strip,cur:cur?(cur.textContent||'').trim():null,want,san,dest:san?san.replace(/[+#=QRBN]+$/,'').slice(-2):null};});}catch(e){L.note(P+'count tap: '+String(e).slice(0,100));}
      L.say(!!moved&&!moved.sm&&moved.strip&&moved.want>=0&&!!moved.cur&&moved.cur.indexOf(moved.dest)>=0,P+'TC-R557st8 White\'s Best count opens the moves view on White\'s first Best move: summary gone '+(moved&&!moved.sm)+', the moves list up '+(moved&&moved.strip)+(sw?' (the graph was shown; its switch brought the list up)':'')+', current move "'+(moved&&moved.cur)+'" against ply '+(moved&&moved.want+1)+' '+(moved&&moved.san),{moved});}
  };
  const launch=(geo,name,store)=>{const real=/r$/.test(geo);return L.launch(Object.assign(L.geoOpts({geo:real?geo.slice(0,-1):geo,name,store}),real?{realInsets:INS}:{}));};
  for(const geo of GEOS){const P=geo+' ';const b=await launch(geo,'391-'+geo,{ct_pool:'3'});await b.open();
    let ok=true;try{await R.ensureReview(b,'opera');await b.settle(1200);}catch(e){ok=false;L.note(P+'review: '+String(e).slice(0,140));}
    await cell(b,geo,P,ok,null);
    L.say(b.errs.length===0,P+'zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
    await b.close();
  }
  for(const geo of OWNGEOS){const b=await launch(geo,'391-own-'+geo,R.ownStore());await b.open();
    for(const o of R.OWN_GAMES){const P=geo+' '+o.say+': ';let ok=true;try{await R.openOwn(b,o.id);await b.settle(400);}catch(e){ok=false;L.note(P+'review: '+String(e).slice(0,140));}
      if(ok&&process.env.CT_G391_SHOT)await b.shot('391-own-'+o.id+'-'+geo);
      await cell(b,geo,P,ok,o);}
    L.say(b.errs.length===0,geo+' his own games: zero app errors ('+b.errs.length+')',b.errs.slice(0,3));
    await b.close();
  }
},'391-sideways-summary-take-3');
