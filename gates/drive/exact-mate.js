// gates/drive/exact-mate.js - THE CHECKS GATES 458 TO 461 AND 503 SHARE: the five mate lessons whose king answers from the app's exact table (lessons.js defender:'exact', chess.jsx
// mateTable). #557 batch 18, LS17, jobs/the-four-other-mates-get-a-defender-that-chooses-2026-12-23, Kunal's pick A on question 264: "the king picks its own replies and any move
// that keeps the win is accepted, as in Two Bishops Mate"; and LS24, which put Two Bishops Mate itself, until then judged by the engine, on the same table (gate 503).
//
// Each gate gives its lesson's facts (o, below) and has the same lettered cases, TC-LS-<gate><letter>:
//   a (node) the lesson answers from the exact table, with the stages it should have; its demo mates, no move of it more than o.slack slower than the quickest, against a king whose every
//            answer holds out as long as any could and is the one the app's own king gives to a learner who plays the demo's moves (o.weak names the one answer that is neither); a note for
//            every move; where there are stages the app closes stage 1 on the move after which this file's own flood finds the king shut in, on the edge or in a corner as the stage says
//   b (node) the failure line is legal, with a note for every move, and ends as its words say
//   c (node) the app's table is the gates' own (gates/lone-king-table.js, written apart from it and checked against the known longest mates) in every one of its places; and over the whole
//            ending, from how many positions with nothing to take the king can still win a piece or draw
//   d (node) every legal move of the positions met in some games, and of others taken at random, is asked: the app keeps a move exactly when a mate that keeps every piece is still there,
//            each refusal is of the kind it says (stalemate, a piece the king can take, a piece it can win), and its hint is a quickest move it would keep; o.also adds positions by name
//   e practice opens on the lesson's position with its first words and no line-length strip, on a board that stands where the demo's did; while the table is worked out the note says so
//   f a run that leaves the book on its first move and goes on with moves that are neither the demo's nor the quickest, one of them at least three moves slower: every move still wins by the
//            gates' table, every one is kept, and it ends in a flawless mate that banks the day
//   g the words fit the board, after every kept move of every run: the king's answer is legal, holds out as long as any could and is on the board; the note says how far the mate is ("Mate in 4 now",
//            "Still mate in 4" when it is where it was, "Mate in 6 now, it was 4" when it is further away), and that is true; the demo's note shows only while move and answer are the demo's; the stage closes once, where it should
//   h the refusals of o.kinds, met in play: each says why, truly, and the board does not move; the run still mates, says a try was wrong, and banks nothing
//   i two runs by the hints alone, from the first move and after leaving the book: a hint at every move, none refused, and each mates in exactly the number of moves it should
// The page is kunal761 (375x761, his phone). No engine anywhere: the king, the hints and the refusals are the same on every machine, so a run is too.
//
// o: {id, name, start, key ('rr'), longest (the longest mate there is), slack, stages (done tests) or none, opens (RegExp), first (SAN off the book), firstCost, far (false when the first move
//    is itself the much slower one), slow, kinds, hang (SAN), needs {piece letter: the end of its refusal}, fail(f,last) -> {ok, say}, lost (true when the king can win a piece),
//    weak (the move of the demo its king answers with less than its best: in play the king does better there, and a run that follows the demo leaves it), also [FEN], node(ctx), more(ctx), blocks}. CT_B<id> picks blocks: n node, a off the book, b refusals, c hints, and whatever o.more adds; default all.
'use strict';
const L=require('../lib');
const M=require('./free-mate');
const NAMES={q:'queen',r:'rook',b:'bishop',n:'knight'};
const secs=(a)=>{const x=(a||[]).filter(v=>v>0).slice().sort((p,q)=>p-q);return x.length?(x[x.length>>1]/1000).toFixed(1)+' s in the middle, '+(x[x.length-1]/1000).toFixed(1)+' s at most':'none';};
const line=(rows)=>rows.map(r=>r.n+'.'+r.san+(r.refused?' REFUSED':'')+(r.reply?' '+r.reply:'')).join(' ');
const canTake=(ng,sq,t)=>M.E.getLegal(ng).some(m=>M.E.FILES[m.tc]+(8-m.tr)===sq&&ng.board[m.tr][m.tc]&&ng.board[m.tr][m.tc].t===t);
// what a kept move's note says after the king's answer, in its parts: the demo's note, how far the mate is, how far it was, the stage line
const said=(r)=>{const m=/^(.*?)\s*(?:Mate in (\d+) now(?:, it was (\d+))?|Still mate in (\d+))\.(?:\s*(Stage.*))?$/.exec(r.rest||'');return m?{more:m[1].trim(),now:+(m[2]||m[4]),was:m[3]?+m[3]:null,still:!!m[4],stage:m[5]||''}:null;};
function run(o){return L.run(async()=>{
  const id='TC-LS-'+o.id,ON=process.env['CT_B'+o.id]||o.blocks||'nabc',S=M.lesson(o.name),H=M.app(),E=M.E,T=M.T,key=o.key,stages=o.stages||[],kids=key.split('').map(t=>NAMES[t]),shutIn=stages[0]==='corner'?'corner':'edge',where=shutIn==='corner'?'shut in a corner':'shut in on the edge';
  // the app's own table, worked out here in node by the app's own function; the driver steers by the king it gives (P.king) and nothing is judged by it
  let A=null;const table=()=>{if(!A&&!H.missing){const it=H.mateTable(key);let r,steps=0;do{r=it.next();steps++;}while(!r.done);A=Object.assign({steps},r.value);}return A;};
  if(ON.includes('n')){
    L.say(!S.missing&&!H.missing,id+' PRECONDITION lessons.js has "'+o.name+'" and chess.jsx declares the app\'s table, check, sentence and stage functions',{missing:H.missing||null});
    const ST=S.stages||[];
    L.say(S.defender==='exact'&&S.fen===o.start&&JSON.stringify(ST.map(x=>x&&x.done))===JSON.stringify(stages)&&ST.every(x=>x.name&&x.goal&&x.rule&&JSON.stringify(x.keep)==='["net"]'),id+'a '+o.name+' has a king that answers from the exact table, from '+o.start+(stages.length?', in '+stages.length+' stages that close on '+stages.join(', then ')+' and refuse nothing of their own':', with no stages'),{defender:S.defender||null,fen:S.fen,stages:ST.map(x=>x.name+' '+JSON.stringify(x.keep)+' '+x.done)});
    if(!H.missing){table();
      const B=M.book(S,H),slow=B.rows.reduce((q,r)=>q+(r.cost||0),0),gave=B.rows.reduce((q,r)=>q+(r.gave||0),0),weak=B.rows.filter(r=>r.longest===false).map(r=>(r.ply+1)/2),wr=o.weak&&B.rows[o.weak-1];let mine=0,n=0;
      {let g=E.fromFEN(S.fen);for(let i=0;i<S.line.length;i++){const m=M.bySan(g,S.line[i]);if(!m)break;if(i%2){n++;const a=H.mateAnswer(A,g,m);if(a&&a.mv.tr===m.tr&&a.mv.tc===m.tc)mine++;}g=E.makeMove(g,m);}}
      L.say(B.ok&&B.end==='checkmate'&&B.rows.every(r=>r.cost!=null&&r.cost<=(o.slack||0)&&!r.take)&&weak.join()===String(o.weak||'')&&B.rows.length===B.start+slow-gave&&n===B.rows.length-1&&mine===n-weak.length&&(S.notes||[]).length===S.line.length,id+'a the demo mates in '+B.rows.length+' moves (the quickest is '+B.start+'), '+(o.slack?'no move of it more than '+o.slack+' slower than the quickest':'every move of it a quickest one')+', against a king whose '+n+' answers all hold out as long as any could and are the ones the app\'s king gives ('+mine+')'+(wr?', but for the one to its move '+o.weak+' ('+wr.reply+', which gives '+wr.gave+' moves away)':'')+', with a note for every move: '+B.rows.map(r=>r.san+(r.cost?' (+'+r.cost+')':'')+(r.reply?' '+r.reply:'')).join(' '),{slower:B.rows.filter(r=>r.cost!==0||r.longest===false||r.take),weak});
      if(stages.length)L.say(B.closed!=null&&B.closed===B.own,id+'a on the demo the app closes stage 1 at ply '+B.closed+', the first white move after which the king is '+where+' by this gate\'s own flood of the squares it can walk to (ply '+B.own+')',{app:B.closed,own:B.own});
      const F=M.fails(S),f=F[0]||{},last=(f.marks||[])[f.marks?f.marks.length-1:0]||{},x=o.fail(f,last);
      L.say(F.length>=1&&F.every(z=>z.ok)&&!!x.ok,id+'b the failure line "'+f.name+'" is legal with a note for every move, and '+x.say,F);
      const G=T._table(key[0],key[1],'keep');let differ=0,longest=0,won=0;for(let i=0;i<A.W.length;i++){const v=A.W[i]>253?255:A.W[i];if(v<255){won++;if(v>longest)longest=v;}if(v!==G.W[i])differ++;}
      L.say(A.W.length===(key.length>1?2621440:40960)&&G.W.length===A.W.length&&won>20000&&differ===0&&(longest+1)/2===o.longest,id+'c the app\'s table is the gates\' table in every one of its '+A.W.length+' places ('+differ+' differ): '+won+' won, the longest mate '+(longest+1)/2+' moves (it should be '+o.longest+'); it is worked out in '+A.steps+' steps and takes one byte a place',{differ,won,longest,steps:A.steps});
      const Q=T.quiet(key);
      L.say(Q.positions>20000&&(o.lost?Q.lost>0:Q.lost===0),id+'c over the whole ending, of '+Q.positions+' positions with the king to move and nothing for it to take, '+Q.lost+' are without a mate that keeps every piece'+(o.lost?': those moves are refused, with what the king wins':', so no move that leaves nothing to take is refused, except stalemate'),Q);
      // every legal white move of the positions met in play, and of others taken at random over the ending: the app's checks against the gates' own reading
      M.reseed(+o.id);let pos=0,asked=0,kept=0,still=0,ex='';const by={stalemate:0,hangs:0,gone:0},bad=[],poor=[],seen=new Set();
      const ask=(g)=>{const k=M.place(g);if(seen.has(k))return M.whites(g);seen.add(k);pos++;const w=M.whites(g),h=H.mateHint(A,g);if(!h||M.costOf(g,E.makeMove(g,h))!==0||M.kingCanTake(E.makeMove(g,h)))poor.push(k+' '+(h?M.sanOf(g,h):'none'));
        for(const z of w){asked++;const v=H.freeSyncVerdict(z.ng),ans=v.ok&&!v.mate?H.mateAnswer(A,z.ng,null):null,why=!v.ok?v.why:v.mate||(ans&&ans.plies<255)?null:'gone',is=z.st==='stalemate'?'stalemate':z.take?'hangs':z.cost==null?'gone':null;
          if(why)by[why]++;else kept++;if((why==='hangs'||why==='gone')&&T.plies(z.ng.board,'b')!=null){still++;ex=ex||z.san+' in '+k;}if(why!==is||(why==='hangs'&&!canTake(z.ng,v.sq,v.t)))bad.push(k+' '+z.san+' '+(why||'kept')+(v.sq?' '+v.sq:'')+', should be '+(is||'kept'));}return w;};
      for(let k=0;k<(o.games||20);k++){let g=E.fromFEN(S.fen);for(let m=0;m<12;m++){const w=ask(g),next=w.filter(z=>z.cost!=null&&!z.take&&z.st!=='checkmate');if(!next.length)break;const z=k%3===2?(M.towardStalemate(g)||next[0]):next[Math.floor(M.rnd()*next.length)];const rs=E.getLegal(z.ng);g=E.makeMove(z.ng,rs[Math.floor(M.rnd()*rs.length)]);if(M.mateIn(g)==null)break;}}
      const met=pos;for(let k=0;k<20000&&pos<met+(o.random||150);k++){const s=Array.from({length:key.length+2},()=>Math.floor(M.rnd()*64));if(new Set(s).size<s.length)continue;const g=E.fromFEN('8/8/8/8/8/8/8/8 w - - 0 1');const put=(q,c,t)=>{g.board[q>>3][q&7]={c,t};};put(s[0],'w','k');put(s[1],'b','k');key.split('').forEach((t,i)=>put(s[i+2],'w',t));
        if(Math.max(Math.abs((s[0]>>3)-(s[1]>>3)),Math.abs((s[0]&7)-(s[1]&7)))<2||E.isAttacked(g.board,s[1]>>3,s[1]&7,'w')||M.mateIn(g)==null)continue;ask(g);}
      for(const f of o.also||[])ask(E.fromFEN(f));
      L.say(met>=(o.met||60)&&pos>=met+100&&by.stalemate>=5&&by.hangs>=100&&(!o.lost||by.gone>=3),id+'d DENOMINATOR the app was asked about '+asked+' moves in '+pos+' positions ('+met+' of them met in games): '+kept+' kept, '+by.stalemate+' stalemates, '+by.hangs+' that leave a piece'+(o.lost?' and '+by.gone+' after which the king wins one':'')+' refused',by);
      L.say(kept>0&&bad.length===0,id+'d it keeps a move exactly when a mate that keeps every piece is still there, and every refusal is of the kind it says and names a piece the king can take, for all '+asked+' moves',bad.slice(0,6));
      L.say(poor.length===0,id+'d its hint is a quickest move, and one it would keep, in every one of the '+pos+' positions',poor.slice(0,6));
      // what the lesson says it accepts, in its plan and its stages' rules: 'any move that keeps the win', unless some refused move loses a piece and still wins the game with the other
      const says=[S.plans||''].concat(ST.map(x=>x.rule)).flatMap(t=>t.match(/any move that keeps [^.,]*? is accepted/gi)||[]);
      const both=says.filter(t=>/keeps both (rooks|pieces) and the win/.test(t)).length;
      L.say(says.length>0&&both===(still?says.length:0),id+'d what the lesson says it accepts is what it accepts ("'+[...new Set(says)].join('", "')+'"): '+(still?still+' of the refused moves lose a piece and still win the game with the other (the first met: '+ex+'), so it has to say that both are needed, and does in '+both+' of '+says.length+' places':'no refused move still wins'),{says,still});
      if(o.node)await o.node({id,S,H,A,E,T});}
  }
  const go=async(tag,name,fn,init)=>{let b=null;try{b=await L.launch(L.geoOpts({geo:'kunal761',name}));if(init)await b.ctx.addInitScript(init);await b.open();L.note(id+tag+': bundle stamp '+(await b.stamp()));await fn(b);}catch(e){L.say(false,id+tag+' could not run to its end: '+String(e&&e.message||e).slice(0,200));}finally{if(b)try{await b.close();}catch(e){}}};
  const practice=async(b,p)=>{const P=await M.practice(b,S,p);if(table())P.king=(ng,own)=>{const a=H.mateAnswer(A,ng,own);return a&&a.mv;};return P;};
  // what is true of every kept move with an answer, whichever run it is in: the board, the numbers, the words, the stage
  const words=(tag,R)=>{const k=R.rows.filter(r=>r.kept&&!r.mate);
    L.say(k.length>0&&k.every(r=>r.replyLegal&&r.boardOk&&r.longest),id+'g '+tag+': after each of the '+k.length+' kept moves the note names a legal king move that holds out as long as any could, and the pieces on the board are the position after it',k.filter(r=>!r.replyLegal||!r.boardOk||!r.longest).map(r=>r.n+'.'+r.san+' '+r.reply));
    const off=k.filter(r=>{const x=said(r),before=r.mateNow+1-(r.cost||0);return !x||x.now!==r.mateNow||x.still!==(r.cost===1)||(r.cost>1?x.was!==before:x.was!=null);});
    L.say(k.length>0&&off.length===0,id+'g '+tag+': every one of those notes says how many moves away the mate is now, "still" when it is where it was ('+k.filter(r=>r.cost===1).length+') and what it was when it is further away ('+k.filter(r=>r.cost>1).length+'), and the gates\' table agrees each time',off.map(r=>({san:r.san,rest:r.rest,exact:r.mateNow,cost:r.cost})));
    const more=(r)=>(said(r)||{more:r.rest}).more,odd=k.filter(r=>more(r)!==(r.onBook?r.bookNote.trim():''));
    L.say(k.length>0&&odd.length===0,id+'g '+tag+': the demo\'s note is shown for the '+k.filter(r=>r.onBook).length+' move(s) where move and answer are both the demo\'s, and for no other ('+k.filter(r=>!r.onBook).length+')',odd.map(r=>({san:r.san,reply:r.reply,rest:r.rest})));
    // a run can mate the king before it is ever shut in: then stage 1 has nothing to close on (the runs by the hints do close it)
    if(stages.length){const shut=k.find(r=>r.shut[shutIn]),told=k.filter(r=>(said(r)||{}).stage);
      L.say(k.length>0&&(shut?told.length===1&&told[0].n===shut.n&&/^Stage 1 done\. Stage 2 of 2 · /.test(said(told[0]).stage):told.length===0),id+'g '+tag+': '+(shut?'the note closes stage 1 once, on move '+(told[0]&&told[0].n)+', the first after which this gate\'s own flood finds the king '+where+' (move '+shut.n+')':'the king is mated before it is ever '+where+', and no note says that stage 1 is done'),{told:told.map(r=>r.n),shut:shut&&shut.n});}};
  if(ON.includes('a'))await go('f','g'+o.id+'-off',async(b)=>{const P=await practice(b);
    if(key.length>1)L.say(!!P.wait&&/^The king is getting ready/.test(P.wait.said)&&P.wait.ms<60000,id+'e practice says that the king is getting ready while the table is worked out ("'+(P.wait&&P.wait.said)+'"), for '+(P.wait?(P.wait.ms/1000).toFixed(1)+' s here':'no time at all'),P.wait);
    else L.say(P.wait===null,id+'e with one piece the table takes a moment and no word is said about it',P.wait);
    L.say(P.started&&!P.strip&&o.opens.test(P.opening),id+'e then it stands on the lesson\'s position, with its first words and no line-length strip: "'+P.opening+'"',{started:P.started,strip:P.strip});
    L.say(!!P.rect&&!!P.demoRect&&Math.abs(P.rect.y-P.demoRect.y)<0.6&&Math.abs(P.rect.w-P.demoRect.w)<0.6&&P.rect.w>374,id+'e the practice board stands where the demo\'s did, at full width',{demo:P.demoRect,practice:P.rect});
    P.onRow=async(r)=>{if(r.n===1||r.mate)await b.shot('g'+o.id+'-'+(r.mate?'mate':'kept'));};
    const R=await P.offTheBook({first:o.first,slow:o.slow==null?2:o.slow,far:o.far!==false,max:45});L.note(id+'f the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));
    const r1=R.rows[0]||{},k=R.rows.filter(r=>r.kept),late=R.rows.filter(r=>r.cost>0),far=R.rows.filter(r=>r.cost>=4);
    L.say(r1.kept===true&&r1.cost===o.firstCost&&r1.replyLegal===true,id+'f 1.'+o.first+' is not the demo\'s move and is '+r1.cost+' slower than the quickest: it is KEPT, and the king answers '+r1.reply,{note:r1.note});
    const best=M.mateIn(E.fromFEN(o.start)),lost=late.reduce((q,r)=>q+r.cost,0);
    L.say(late.length>=3&&k.length===R.rows.length&&R.rows.every(r=>r.cost!=null)&&R.rows.length===best+lost,id+'f every one of the '+R.rows.length+' moves is kept: each still wins by the gates\' table, '+late.length+' of them are not the quickest, and the run is as long as the table says ('+best+' and '+lost+' given away)',R.rows.filter(r=>!r.kept||r.cost==null).map(r=>({n:r.n,san:r.san,cost:r.cost,note:r.note})));
    L.say(far.length===1&&far[0].kept===true&&(said(far[0])||{}).was!=null,id+'f one of them, '+(far[0]?far[0].n+'.'+far[0].san+', makes the mate '+(far[0].cost-1)+' moves longer than it was':'none')+': kept all the same, and its note says both numbers ("'+(far[0]&&far[0].note)+'")',far.map(r=>r.n+'.'+r.san+' +'+r.cost));
    L.say(R.mated&&/No mistakes/.test(R.last) /* HM21: the finish said Flawless */&&R.days===1,id+'f the run ends in checkmate at move '+R.rows.length+', is flawless and banks the day ("'+R.last.slice(0,90)+'")',{days:R.days,last:R.last});
    words('off the book',R);});
  if(ON.includes('b'))await go('h','g'+o.id+'-refuse',async(b)=>{const P=await practice(b,{demo:false});P.onRow=async(r)=>{if(r.refused)await b.shot('g'+o.id+'-refused-'+(/stalemate/.test(r.note)?'stalemate':(/leaves your (\w+)/.exec(r.note)||[,'gone'])[1]));};
    const R=await P.refusals({kinds:o.kinds,hang:o.hang,max:45});L.note(id+'h the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));let i=0;
    for(const kind of o.kinds){
      if('hang' in kind){const h=R.hangs[i++],w=NAMES[kind.hang];
        L.say(!!h&&M.refusedFor(h.r,'✗ '+h.san+' leaves your '+w+' on '+h.take.sq+' for the king to take, and '+o.needs[kind.hang]+'.'),id+'h '+(h?h.san+' leaves the '+w+' on '+h.take.sq+' to the king: refused, the reason names it and what the mate needs, and the board does not move ("'+h.r.note+'")':'a '+w+' the king could take was never met'),h&&{note:h.r.note,boardOk:h.r.boardOk});}
      else if(kind.stale){const s=R.stale;
        L.say(!!s&&M.refusedFor(s.r,'✗ '+s.san+' is stalemate: the king has no move but is not in check, so it is a draw.'),id+'h '+(s?s.san+' is stalemate: refused, the reason says so, and the board does not move ("'+s.r.note+'")':'a stalemating move was never met'),s&&{note:s.r.note,boardOk:s.r.boardOk,fen:s.r.fen});}
      else if(kind.gone){const z=R.gone;let ok=false,det=null;   // nothing to take, not stalemate, and the mate is gone: the answer named is legal, no mate that keeps every piece is left after it, and the words about it are true
        if(z){const g=E.fromFEN(z.r.fen+' w - - 0 1'),ng=E.makeMove(g,M.bySan(g,z.san)),big=/[qr]/.test(key),end=big?', and this mate needs both the '+kids.join(' and the ')+'. Try again':', and it is a draw. Try again';
          const m=/^✗ (\S+) (loses a piece|throws the win away): the king answers (\S+?)(, attacking both your pieces)?, and /.exec(z.r.note),rm=m&&M.bySan(ng,m[3]),g2=rm&&E.makeMove(ng,rm);
          const near=rm?ng.board.flatMap((row,y)=>row.map((p,x)=>p&&p.c==='w'&&p.t!=='k'&&Math.max(Math.abs(y-rm.tr),Math.abs(x-rm.tc))===1?1:0)).reduce((p,q)=>p+q,0):0;
          ok=!!rm&&T.keep(g2.board,'w')==null&&(near===2)===!!m[4]&&(m[2]==='loses a piece')===big&&z.r.note.indexOf(end)>0&&(big||T.plies(g2.board,'w')==null)&&(!big||E.getLegal(g2).every(y=>{const n3=E.makeMove(g2,y);return M.stale(n3)||!!M.kingCanTake(n3);}));det={note:z.r.note,near,legal:!!rm};}
        L.say(!!z&&!z.r.kept&&z.r.boardOk&&z.cost==null&&ok,id+'h '+(z?z.san+' leaves nothing to take and is not stalemate, and '+(/[qr]/.test(key)?'the king wins a piece':'the win is gone')+' all the same: refused, the reason names the answer and is true of it by the gates\' table, and the board does not move ("'+z.r.note+'")':'a move after which the king wins a piece was never met'),det);}}
    const no=R.rows.filter(r=>r.refused);L.say(R.mated&&no.length===o.kinds.length&&R.days===0&&/One wrong move, so this one does not count|no wrong moves, and you have learned it/.test(R.last) /* HM21, rows 14 and 15: it read wrong try, wrong tries */,id+'h with those '+o.kinds.length+' refused and nothing else, the run still mates, says what went wrong and banks nothing ("'+R.last.slice(0,110)+'")',{refused:no.map(r=>r.san),days:R.days,last:R.last});});
  if(ON.includes('c'))await go('i','g'+o.id+'-hints',async(b)=>{for(const first of [null,o.first]){const tag=first?'after 1.'+first:'from the first move';
    const P=await practice(b,{demo:false});const R=await P.byHints({first});L.note(id+'i '+tag+', the run: '+line(R.rows)+' | a check of one move took '+secs(R.ms));const best=M.mateIn(E.fromFEN(o.start)),want=first?best+o.firstCost:o.weak?best+M.book(S,H).rows.slice(0,o.weak).reduce((q,r)=>q+(r.cost||0),0):(S.line.length+1)/2;
    L.say(R.hints.length>0&&R.hints.every(x=>x.pair.length===2&&!!x.san),id+'i '+tag+': a hint is painted at every one of the '+R.hints.length+' moves, on the two squares of a legal move',R.hints.filter(x=>!x.san));
    L.say(R.mated&&R.rows.every(r=>r.kept)&&R.rows.length===want,id+'i '+tag+': the hints alone mate, none refused, in '+R.rows.length+' moves - exactly what '+(first||o.weak?'the table says':'the demo takes')+' ('+want+')',{moves:R.rows.length,want,refused:R.rows.filter(r=>r.refused).map(r=>r.san)});
    if(!first&&o.weak){const w=R.rows[o.weak-1]||{},dm=S.line[2*o.weak-1];L.say(R.rows.length>o.weak&&R.rows.slice(0,o.weak-1).every(r=>r.onBook)&&E.cleanSAN(w.san)===E.cleanSAN(S.line[2*o.weak-2])&&!!w.reply&&E.cleanSAN(w.reply)!==E.cleanSAN(dm)&&w.longest===true&&R.rows.slice(o.weak-1).every(r=>!r.onBook),id+'i '+tag+': that run is the demo until its move '+o.weak+', '+w.san+', where the king does better than the demo\'s ('+w.reply+' and not '+dm+'), and the hints go on from there',R.rows.map(r=>r.n+'.'+r.san+' '+r.reply+(r.onBook?' (demo)':'')));}
    else if(!first)L.say(R.rows.length>1&&R.rows.every(r=>r.onBook),id+'i '+tag+': that run is the demo to its last move, so a learner who follows it meets the demo\'s own answers',R.rows.filter(r=>!r.onBook).map(r=>r.n+'.'+r.san+' '+r.reply));
    L.say(R.days===0,id+'i '+tag+': a run with hints on banks no day',R.days);
    words('by the hints '+tag,R);}});
  if(o.more)await o.more({id,ON,S,H,E,T,go,practice,line,secs});
},o.file);}
module.exports={run,L,M};
