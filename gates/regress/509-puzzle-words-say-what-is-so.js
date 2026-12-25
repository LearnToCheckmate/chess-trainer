'use strict';
// gates/regress/509-puzzle-words-say-what-is-so.js - FOUR THINGS PUZZLES SAY OR SHOW ARE SO: THE HINT IS ABOUT THE ANSWER, A REPLY NEVER READS THE SAME AS THE MOVE IT ANSWERS, A FINISH
// WITH THE ANSWER SHOWN DOES NOT LOOK LIKE A SOLVE, AND THE JOURNEY'S END DOES NOT OFFER A NEXT PUZZLE. TC-PZ19a..o.
//
// WHY [batch 18 #557 B8, PZ19; jobs/puzzle-words-hint-wrong-move-shown-finish-and-journey-end-2026-12-23; the app audit's A8-09, A8-14, A4-13, A4-14; US-R319]:
//  (1) 67 of the 890 puzzles opened with "Your pawn on a6 is attacked by the knight on c5. Look after it.", and on 62 of them the answer is something else: a check, a capture, a way out of
//      check, or a quiet move that leaves that piece alone.
//  (2) "Bxd4 hangs the bishop (Bxd4)": the move and the capture that takes it back are spelt the same, so the line said nothing.
//  (3) a finish with the answer shown earns no rank, and it was drawn in the green of a real solve, with the confetti.
//  (4) with every puzzle solved the Journey still said "Train next puzzle" and opened one already solved.
// THE ENGINE BRANCH: no engine is asked anywhere; every launch passes ct_pool '3'.
// WHAT IT READS. Block 'words' (node, no browser): the shipped functions lifted out of chess.jsx (gates/engine-extract.js) over every puzzle of the pack; EACH SENTENCE IS CHECKED BY THIS GATE'S
// OWN READING OF THE BOARD - the pieces from the FEN, what a piece attacks from a few lines here, a capture from the squares - never by the function that wrote it. The later moves' hints are
// gate 495's, which holds the same rule since this job. Blocks 'look' and 'journey': the bundle under test (CT_APP), driven as he plays; everything is found by what it is (its words, its
// colour, its place), never by a hook this job added.
//  TC-PZ19a DENOMINATOR the pack has 890 puzzles and every first hint was read; at least 5 still say "Look after it".
//  TC-PZ19b every first hint that says "Look after it" is about the answer: a quiet move, he not in check, whose piece guards the named one from where it lands.
//  TC-PZ19c every first hint that names the answer's kind is right: a check is a check (and gives up the piece it says), the piece to take is the one taken, a way out of check is one.
//  TC-PZ19d DENOMINATOR the wrong captures of every puzzle that can be taken back by the same kind of piece: at least 300, and at least 150 of them get a reason from the board alone.
//  TC-PZ19e none of those lines spells the reply as the move: it names the piece that takes back, that piece stands where it says and can take there.
//  TC-PZ19f the same for the reply an engine found (replyWhy), with a mate, a plain score and an even trade; and (must still) a reply spelt differently keeps its notation: "Re7 hangs the
//           rook (Rxe7)".
//  TC-PZ19g YARDSTICK a real solve on the screen: the count, the card, the last move's squares and the words are green, and the confetti falls.
//  TC-PZ19h the same puzzle finished with the answer shown: the card, the squares and the words are blue, the count is white, nothing of it is green, nothing falls; and the board stands where
//           it stands after a real solve.
//  TC-PZ19i its words still say the answer was shown and that it earns no rank.
//  TC-PZ19j a card of the mistakes drill finished with the answer shown: its count white, its card blue.
//  TC-HM21j [batch 18 HM21, the orchestrator's word of 24 Dec 2026] its line begins with the eye and holds no party popper, its first words in blue; nothing falls.
//  TC-PZ19k DENOMINATOR every puzzle solved: the Journey says 890 of 890.
//  TC-PZ19l its main button then reads "Practice again", and nothing on the screen says "Solve the next puzzle" (it read "Train next puzzle" until HM21).
//  TC-PZ19m a tap on it opens Free play.
//  TC-PZ19n one puzzle left in a tier he passed: the button reads "Solve the next puzzle" and opens that one, not a solved one; a fresh phone still reads "Start training".
//  TC-PZ19o zero app errors.
// SIZES of 'look': his phone in Classic and in Medieval, 320x568 (the card says "Answer shown" there), his phone held sideways with its insets, an iPad upright (the phone's row: the count
// over the tier).
// RE-KEYED [batch 18, the reds after the merge; LY25 and PZ10 drew the row]: TC-PZ19h asked the iPad for a line "answer shown" under the count, and TC-PZ19g let its count stay white on a
// solve. No screen draws that line: it belonged to the six-column count row, and since PZ10 (upright) and LY25 (a phone held sideways) every screen that has a count row has the three
// boxes, the count over the tier, where a solve turns the count green and adds no line (the branch that would write "solved" or "answer shown" under it cannot be reached). Measured on
// c3d44714: no such line at 375x761 in both skins, 320x568, 812x375, 820x1180 (this gate's five), nor at 1180x820 and 1280x800, where the side column has no count row at all. So the
// iPad is held to what the phone is held to: the count green on a solve, white with the answer shown; and at no size may a line under it say "solved" or be green.
// CT_G509_BLOCKS=words,look,journey (or drill: the drill's card alone, which 'look' ends with), CT_G509_GEOS=<a,b> and CT_G509_PART=<i>/<n> (a slice of the pack) narrow a run (a subset is never the whole gate). Pictures: CT_SHOTS, 557-pz19-*.
// KNOW ITS LIMIT: whether a hint is the BEST thing to say is not asked, only that it is so; the daily and the online packs take the same functions and the same colours and are not driven.
// CONTROL-RECORD: a74cdf5c 2026-12-24 total=6 red=2 scope=env:CT_G509_BLOCKS=words how=#557 QA49 (batch 18, B17), in Node, no browser: gates/pairs/jobs/puzzle-words-hint-wrong-move-shown-finish-and-journey-end-2026-12-23.json, break look-after-it-whatever-the-answer: the hint names an attacked piece whatever the answer does, so 45 of the 52 that say it are about something else - red: TC-PZ19b, TC-PZ19c; the code as it stood there 6 of 6 in the same scope, and 6 of 6 again on bcf0156f
const L=require('../lib');const Z=require('../drive/puzzles');const E=require('../engine-extract');const fs=require('fs');
const on=(k)=>!process.env.CT_G509_BLOCKS||process.env.CT_G509_BLOCKS.split(',').includes(k);
const SIZES=[{k:'kunal761',geo:'kunal761'},{k:'kunal761-medieval',geo:'kunal761',med:true},{k:'se',geo:'se'},{k:'side-ins',geo:'w812h375',ins:'0,21,47,47'},{k:'ipad',geo:'w820h1180'}].filter(g=>!process.env.CT_G509_GEOS||process.env.CT_G509_GEOS.split(',').includes(g.k));
const PART=/^(\d+)\/(\d+)$/.exec(process.env.CT_G509_PART||'');const few=(l)=>l.length?': '+l.slice(0,4).join('; '):'';
// ---- this gate's own reading of a position
const NM={k:'king',q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'};const ix=(q)=>(8-(+q[1]))*8+'abcdefgh'.indexOf(q[0]);
const cells=(f)=>{const o=[];for(const c of f.split(' ')[0]){if(c==='/')continue;if(/\d/.test(c)){for(let k=0;k<+c;k++)o.push('');}else o.push(c);}return o;};
const white=(p)=>p!==p.toLowerCase();
const attacks=(a,F,T)=>{const p=a[F];if(!p||F===T)return false;const r=Math.floor(F/8),c=F%8,dr=Math.floor(T/8)-r,dc=T%8-c,k=p.toLowerCase();const clear=()=>{const sr=Math.sign(dr),sc=Math.sign(dc);let x=r+sr,y=c+sc;while(x!==r+dr||y!==c+dc){if(a[x*8+y])return false;x+=sr;y+=sc;}return true;};
  return k==='n'?Math.abs(dr*dc)===2:k==='k'?Math.max(Math.abs(dr),Math.abs(dc))===1:k==='p'?Math.abs(dc)===1&&dr===(white(p)?-1:1):((k!=='b'&&(dr===0||dc===0)&&clear())||(k!=='r'&&Math.abs(dr)===Math.abs(dc)&&clear()));};
const bare=(s)=>String(s).replace(/[+#]+$/,'');
const pack=()=>{const src=fs.readFileSync(E.SRC_PATH,'utf8').split('\n');try{const i=src.findIndex(l=>l.startsWith('const PUZZLES=[')),j=src.findIndex(l=>l.startsWith('const PZ_TIERS='));return Function(src.slice(i,j+1).join('\n')+';return {PZ,PZ_TIERS};')();}catch(e){L.note('the pack could not be read: '+e.message);return {PZ:[],PZ_TIERS:[]};}};
const {PZ,PZ_TIERS}=pack();

const words=()=>{L.note('source: '+E.SRC_PATH+'  md5 '+E.SOURCE_MD5);const mine=PART?PZ.filter((p,i)=>i%(+PART[2])===(+PART[1])-1):PZ,n=PART?+PART[2]:1;
  let read=0,look=0,kinds=0;const off=[],untrue=[];let same=0,said=0,eng=0;const bad=[],badE=[];
  for(const p of mine){let g;try{g=E.fromFEN(p.fen);}catch(e){continue;}const h=(()=>{try{return E.pzText(p).hint;}catch(e){return 'THREW '+e.message;}})();read++;
    {const m=E.findMoveBySAN(g,p.sol[0]);const S=p.sol[0],a=cells(p.fen),W=/ w /.test(p.fen),g2=E.makeMove(g,m),b=cells(E.toFEN(g2)),F=ix(E.rc2sq(m.fr,m.fc)),T=ix(E.rc2sq(m.tr,m.tc));const check=/[+#]$/.test(S),cap=!!a[T]||(a[F].toLowerCase()==='p'&&F%8!==T%8),mover=NM[a[F].toLowerCase()],took=a[T]?NM[a[T].toLowerCase()]:cap?'pawn':null,inChk=E.isInCheck(g.board,g.turn);let x;
      if((x=/Your (\w+) on ([a-h][1-8]) is attacked(?: by the \w+ on ([a-h][1-8]))?\. Look after it\.$/.exec(h))){look++;const Q=ix(x[2]),A=x[3]?ix(x[3]):-1;   /* batch 18 PZ21: a piece put in the attacker's way looks after it too */
        const why=!(a[Q]&&white(a[Q])===W&&NM[a[Q].toLowerCase()]===x[1])?'no such piece there':check?'the answer is a check':cap?'the answer takes a '+took:inChk?'he is in check':(F!==Q&&!attacks(b,T,Q)&&!(A>=0&&attacks(a,A,Q)&&!attacks(b,A,Q)))?'the answer does not touch it':'';if(why)off.push(p.id+' '+S+': "'+h+'" - '+why);}
      const hh=h.replace(/^It is mate in \d+\. /,'');let k=true;
      if(/^Start with a check\.$/.test(hh)){if(!check)untrue.push(p.id+' '+S+' "'+h+'"');}
      else if((x=/^A check works here, even though it gives up your (\w+)\.$/.exec(hh))){if(!check||x[1]!==mover||!E.getLegal(g2).some(r=>r.tr===m.tr&&r.tc===m.tc))untrue.push(p.id+' '+S+' "'+h+'"');}
      else if((x=/^Start by taking the (\w+)\.$/.exec(hh))){if(!cap||took!==x[1])untrue.push(p.id+' '+S+' "'+h+'"');}
      else if((x=/^You are in check\. (Find the right square for the king|Put a piece in the way)\.$/.exec(hh))){if(!inChk||cap||(mover==='king')!==/king/.test(x[1]))untrue.push(p.id+' '+S+' "'+h+'"');}
      else k=false;if(k)kinds++;}
    // the wrong captures that the same kind of piece can take back
    for(let k=0;k<p.sol.length;k++){const m0=E.findMoveBySAN(g,p.sol[k]);if(!m0)break;
      for(const m of E.getLegal(g)){if(!g.board[m.tr][m.tc]&&!m.epCap)continue;if(m.fr===m0.fr&&m.fc===m0.fc&&m.tr===m0.tr&&m.tc===m0.tc)continue;const g2=E.makeMove(g,m),san=E.toSAN(g,m,g2.board);
        const back=E.getLegal(g2).filter(r=>r.tr===m.tr&&r.tc===m.tc&&bare(E.toSAN(g2,r,E.applyMove(g2.board,r)))===bare(san));if(!back.length)continue;same++;const b=cells(E.toFEN(g2)),T=ix(E.rc2sq(m.tr,m.tc));
        const ok=(t)=>{const x=/the (\w+) on ([a-h][1-8]) (?:takes back|to take back)/.exec(t);if(new RegExp('(^|[ (])'+bare(san).replace(/[+=]/g,'\\$&')+'[+#]?($|[ ,.:)])').test(t))return 'spells the reply as the move';if(!x)return '';const q=ix(x[2]);return b[q]&&NM[b[q].toLowerCase()]===x[1]&&attacks(b,q,T)?'':'that piece cannot take there';};
        const w=E.wrongWhy(g,m);if(w){if(/takes back/.test(w.text))said++;const y=ok(w.text);if(y)bad.push(p.id+' "'+san+' '+w.text+'" - '+y);}
        else for(const sc of [{mate:3},{cp:320},{cp:40}]){const t=E.replyWhy(g2,back[0],sc,null,null,san);if(!t)continue;eng++;const y=ok(t);if(y)badE.push(p.id+' "'+san+' '+t+'" - '+y);}}
      g=E.makeMove(g,m0);const r=p.reply&&p.reply[k];if(r){const rm=E.findMoveBySAN(g,r);if(!rm)break;g=E.makeMove(g,rm);}}}
  L.say((PART||PZ.length===890)&&read===mine.length&&look>=5/n,'every puzzle: TC-PZ19a DENOMINATOR '+PZ.length+' puzzles, '+read+' first hints read, '+look+' of them say "Look after it"',{read,look});
  L.say(look>=5/n&&off.length===0,'every puzzle: TC-PZ19b "Look after it" is said only where the answer looks after that piece ('+off.length+' of '+look+' are about something else'+few(off)+')',off.length);
  L.say(kinds>=60/n /* 84 on the whole pack; 100 was a guess from a part of it */&&untrue.length===0,'every puzzle: TC-PZ19c the '+kinds+' first hints that name the answer\'s kind (a check, a capture, a way out of check) are right ('+untrue.length+' are not'+few(untrue)+')',{kinds,untrue:untrue.length});
  L.say(same>=300/n&&said>=150/n,'every puzzle: TC-PZ19d DENOMINATOR '+same+' wrong captures can be taken back by the same kind of piece; the board alone gives a reason that names it on '+said,{same,said,eng});
  L.say(same>0&&said>0&&bad.length===0,'every puzzle: TC-PZ19e none of their lines spells the reply as the move ('+bad.length+' do or name a piece that cannot take'+few(bad)+')',bad.length);
  {const q=E.fromFEN('7k/pb3rpp/2p5/5p2/3P4/8/PPP2PPP/4R1K1 w - - 0 1'),m=E.findMoveBySAN(q,'Re7'),w=m&&E.wrongWhy(q,m);
    L.say(eng>=100/n&&badE.length===0&&!!w&&w.text==='hangs the rook (Rxe7)','every puzzle: TC-PZ19f the reply an engine found is said the same way ('+eng+' lines, '+badE.length+' wrong'+few(badE)+'); and (must still) Re7 '+(w&&w.text),{eng,bad:badE.length});}};

// ── the screen ──
const rgb=(s)=>{const m=/rgba?\(([^)]+)\)/.exec(s||'');return m?m[1].split(',').map(Number):null;};
const green=(c)=>!!c&&c[1]>c[0]+25&&c[1]>c[2]+20,blue=(c)=>!!c&&c[2]>c[0]+40&&c[2]>=c[1]-2,plain=(c)=>!!c&&Math.min(c[0],c[1],c[2])>=235;
const LOOK=()=>{const shown=(e)=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const s=getComputedStyle(x);if(s.visibility==='hidden'||s.display==='none')return false;}return true;};
  const txt=(e)=>(e.textContent||'').replace(/\s+/g,' ').trim();const r1=(v)=>Math.round(v*10)/10;const leaf=[...document.querySelectorAll('span,div')].filter(e=>shown(e)&&!e.closest('[role=dialog]'));
  const inner=(l)=>l.filter(e=>!l.some(x=>x!==e&&e.contains(x)))[0]||null;   /* of the boxes that hold the same words, the innermost: the one whose ink is the words' */
  const cnt=inner(leaf.filter(e=>/^(Puzzle |Card |(Mistakes|Brilliant) \u00b7 )?\d+( of |\/)\d+( ▾)?$/.test(txt(e))));   /* the drill's count carries its kind once the bar under it shows: "Mistakes \u00b7 1 of 3" (measured on c3d44714; this line asked for "Card 1 of 3" only and had read nothing) */
  const task=inner(leaf.filter(e=>/^((✓|👁) ?)?(White|Black) to move|^((✓|👁) ?)?(Solved|Answer shown)$/u /* RE-KEYED batch 18 HM28: the bullseye before the goal is gone, the words stay */.test(txt(e))&&txt(e).length<160));let card=task;while(card&&card!==document.body){const s=getComputedStyle(card);if(parseFloat(s.borderTopWidth)>0&&parseFloat(s.borderTopLeftRadius)>0)break;card=card.parentElement;}if(card===document.body)card=null;
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&shown(d)).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0]||null;
  const glow=g?[4,5].map(i=>g.children[i]).filter(Boolean) /* e8 and f8, the last move's two squares, White below */.flatMap(c=>[...c.querySelectorAll('div')].filter(x=>/inset/.test(getComputedStyle(x).boxShadow)).map(x=>getComputedStyle(x).boxShadow.match(/rgba?\([^)]+\)/g)||[]).flat()):[];
  const bub=[...document.querySelectorAll('[role=dialog]')].find(e=>shown(e)&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)')||null;const head=bub?[...bub.querySelectorAll('*')].filter(e=>[...e.childNodes].some(n=>n.nodeType===3&&/[A-Za-z]/.test(n.nodeValue)))[0]:null;
  const words=[...document.querySelectorAll('span')].filter(e=>shown(e)&&/^(solved|answer shown)$/.test(txt(e))).map(e=>[txt(e),getComputedStyle(e).color]);
  const cs=card?getComputedStyle(card):null,gr=g?g.getBoundingClientRect():null;const falls=[...document.querySelectorAll('div')].filter(d=>getComputedStyle(d).position==='fixed'&&[...d.children].filter(x=>/^(🎉|✨|⭐|🟡)$/u.test(txt(x))).length>=8).length;
  return {count:cnt?txt(cnt):null,countInk:cnt?getComputedStyle(cnt).color:null,task:task?txt(task):null,card:cs?[cs.backgroundColor,cs.borderTopColor]:null,glow:[...new Set(glow)],say:bub?txt(bub):null,headInk:head?getComputedStyle(head).color:null,words,falls,board:gr?[r1(gr.left),r1(gr.top),r1(gr.width)]:null};};
const launch=(G,name,store)=>L.launch(L.geoOpts(Object.assign({geo:G.geo,dev:false,name:'g509-'+name+'-'+G.k,store:Object.assign({ct_pool:'3'},G.med?{ct_skin:'2'}:{},store||{})},G.med?{pro:true}:{},G.ins?{realInsets:G.ins}:{})));
const look=async(G)=>{const P=G.k+': ';let b;const r={};let err=null;
  try{for(const k of ['solve','shown']){b=await launch(G,k);await b.open();await Z.states['train'](b);await b.settle(600);await b.move('e1','e8',0);await Z.waitMsg(b,/^✓/,3000);await b.settle(1000);
      if(k==='shown'){await Z.tapBtn(b,/^(👁 Show|👁 Show move|Show move)$/,600);r.shownSay=(await Z.msg(b)||{}).text;}
      await b.move('e8','f8',350);const early=await b.page.evaluate(LOOK);await b.settle(1500);r[k]=await b.page.evaluate(LOOK);r[k].falls=early.falls;await b.shot('557-pz19-'+k+'-'+G.k);L.say(b.errs.length===0,P+'TC-PZ19o '+k+': zero app errors',b.errs.slice(0,3));await b.close();b=null;}}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
  if(b)await b.close().catch(()=>{});const s=r.solve,h=r.shown;const inks=(q)=>q&&{count:rgb(q.countInk),bg:rgb(q.card&&q.card[0]),edge:rgb(q.card&&q.card[1]),glow:(q.glow||[]).map(rgb).filter(c=>c&&Math.max(c[0],c[1],c[2])-Math.min(c[0],c[1],c[2])>40) /* a plain shadow is no colour */,head:rgb(q.headInk)};const S=inks(s),H=inks(h);
  const say=(q)=>q?'the count "'+q.count+'" '+q.countInk+', the card '+(q.card||[]).join(' edged ')+' reading "'+q.task+'", the squares '+(q.glow||[]).join(' and ')+', the words '+q.headInk+(q.words.length?', "'+q.words[0].join('" ')+'':'')+', confetti '+(q.falls?'falls':'none'):'not read'+(err?' ('+err+')':'');
  L.say(!!S&&green(S.count)&&green(S.bg)&&green(S.edge)&&S.glow.length>0&&S.glow.every(green)&&green(S.head)&&s.falls>0&&/Solved!/.test(s.say||''),P+'TC-PZ19g YARDSTICK a real solve is drawn in green: '+say(s),s);
  L.say(!!H&&plain(H.count)&&blue(H.bg)&&blue(H.edge)&&H.glow.length>0&&H.glow.every(blue)&&blue(H.head)&&!h.falls&&!h.words.some(w=>w[0]==='solved'||green(rgb(w[1])))&&!/^✓/.test(h.task||'')&&!/Solved/.test(h.task||'')&&(G.k!=='se'||/Answer shown/.test(h.task||''))&&!!s&&s.board&&h.board&&s.board.every((v,i)=>Math.abs(v-h.board[i])<=0.6),P+'TC-PZ19h finished with the answer shown it is blue, its count white, nothing falls, and the board stands where it does after a solve ('+(h&&h.board||[]).join(', ')+' and '+(s&&s.board||[]).join(', ')+'): '+say(h),h);
  L.say(/^👁 Play /.test(r.shownSay||'')&&/You saw the answer/.test(h&&h.say||'')&&/does not count toward your rank/.test(h&&h.say||''),P+'TC-PZ19i its words say so: "'+String(h&&h.say||'').slice(0,90)+'"',{show:r.shownSay});};
const drill=async()=>{const G={k:'kunal761',geo:'kunal761'};let b,m=null,err=null;try{b=await launch(G,'drill');await b.open() /* the page first: the drill's driver writes its three cards into the page's store, and before a page is open that is refused (SecurityError) - this line had stopped there since it was written */;await require('../drive/layout').drivers.own.states['drill'](b);await Z.tapBtn(b,/^(👁 Show|👁 Show move|Show move)$/,600);const t=(await Z.msg(b)||{}).text||'';const q=/Play Q([bcd])7/.exec(t);if(!q)throw new Error('Show said "'+t+'"');await b.move(q[1]+'2',q[1]+'7',900);await b.settle(900);m=await b.page.evaluate(LOOK);await b.shot('557-pz19-drill-shown-kunal761');}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,160);}
  L.say(!!m&&/^(Card |Mistakes \u00b7 )\d+ of 3/.test(m.count||'')&&plain(rgb(m.countInk))&&!!m.card&&blue(rgb(m.card[0]))&&blue(rgb(m.card[1]))&&!/^✓/.test(m.task||''),'kunal761: TC-PZ19j a card of the mistakes drill finished with the answer shown: the count "'+(m&&m.count)+'" '+(m&&m.countInk)+', the card '+(m&&m.card?m.card.join(' edged '):'not read')+' reading "'+(m&&m.task)+'"'+(err?' ('+err+')':''),m);
  L.say(!!m&&/^👁 \S/u.test(m.say||'')&&!/🎉/u.test(m.say||'')&&blue(rgb(m.headInk))&&!m.falls,'kunal761: TC-HM21j its line begins with the eye, not with the party popper, in the blue of a shown answer and not in the green of a win: "'+String(m&&m.say||'').slice(0,90)+'" in '+(m&&m.headInk),m&&{say:m.say,ink:m.headInk,falls:m.falls});if(b){L.say(b.errs.length===0,'kunal761: TC-PZ19o the drill: zero app errors',b.errs.slice(0,3));await b.close();}};
const JR=()=>{const t=(document.getElementById('root').innerText||'').replace(/\s+/g,' ');const vis=(e)=>{const q=e.getBoundingClientRect();return q.width>1&&q.height>1&&q.bottom>0&&q.top<innerHeight;};const btn=[...document.querySelectorAll('button')].filter(vis).map(e=>({t:(e.innerText||'').trim(),h:e.getBoundingClientRect().height,x:e.getBoundingClientRect().left+e.getBoundingClientRect().width/2,y:e.getBoundingClientRect().top+e.getBoundingClientRect().height/2}));
  return {all:(/YOUR JOURNEY · (\d+) \/ (\d+) SOLVED/i.exec(t)||[]).slice(1).map(Number),title:(/Journey complete!/.exec(t)||[''])[0],main:btn.find(x=>/^(Start training|Solve the next puzzle|Practice again)$/.test(x.t))||null,next:/Solve the next puzzle/.test(t)};};
const journey=async()=>{const all=PZ.map(p=>p.id);const at=PZ_TIERS[3]?PZ_TIERS[3].start+7:0;let b;
  const go=async(ids)=>{b=await launch({k:'kunal761',geo:'kunal761'},'journey');await b.open();if(ids)await Z.seedSolved(b,ids);await b.home();await b.tile('Puzzles');await b.settle(700);return b.page.evaluate(JR);};
  const where=async(m)=>{if(!m.main)return null;await b.page.mouse.click(m.main.x,m.main.y);await b.settle(900);return b.page.evaluate(()=>{const t=(document.getElementById('root').innerText||'').replace(/\s+/g,' ');const c=[...document.querySelectorAll('span,div')].map(e=>(e.textContent||'').trim()).find(x=>/^(Puzzle )?\d+( of |\/)\d+( ▾)?$/.test(x));return {free:/Free play/.test(t),count:c||null,tier:(/(Novice|Apprentice|Student|Adept|Skilled|Expert|Master|Grandmaster) \d+\/\d+/.exec(t)||[''])[0]};});};
  try{const m=await go(all);await b.shot('557-pz19-journey-kunal761');L.say(m.all[0]===PZ.length&&m.all[1]===PZ.length&&PZ.length===890&&m.title==='Journey complete!','kunal761: TC-PZ19k DENOMINATOR every puzzle is solved: '+m.all.join(' of ')+', "'+m.title+'"',m);
    L.say(!!m.main&&m.main.t==='Practice again'&&!m.next&&m.main.h>=43.5,'kunal761: TC-PZ19l the main button reads "'+(m.main&&m.main.t)+'"'+(m.next?', and "Solve the next puzzle" is on the screen':''),m.main);
    const w=await where(m);L.say(!!m.main&&m.main.t==='Practice again'&&!!w&&w.free&&!w.tier&&/ of 890/.test(w.count||''),'kunal761: TC-PZ19m a tap on it opens Free play: "'+(w&&w.count)+'"'+(w&&w.tier?' in the tier '+w.tier:''),w);L.say(b.errs.length===0,'kunal761: TC-PZ19o the end of the Journey: zero app errors',b.errs.slice(0,3));await b.close();b=null;
    const n=await go(all.filter((x,i)=>i!==at));const w2=await where(n);const T=PZ_TIERS[3];L.say(!!n.main&&n.main.t==='Solve the next puzzle'&&!!w2&&new RegExp('^(Puzzle )?'+(at-T.start+1)+'( of |/)'+(T.end-T.start)).test(w2.count||'')&&w2.tier.indexOf(T.name)===0,'kunal761: TC-PZ19n with one left, number '+(at-T.start+1)+' of '+T.name+', the button reads "'+(n.main&&n.main.t)+'" and opens it: "'+(w2&&w2.count)+'", '+(w2&&w2.tier||(w2&&w2.free?'Free play':'?')),{n,w2});await b.close();b=null;
    const f=await go(null);L.say(!!f.main&&f.main.t==='Start training','kunal761: TC-PZ19n (must still) a fresh phone reads "'+(f.main&&f.main.t)+'"',f.main);L.say(b.errs.length===0,'kunal761: TC-PZ19o the Journey: zero app errors',b.errs.slice(0,3));
  }catch(e){L.say(false,'kunal761: TC-PZ19k the Journey could not be driven: '+String(e&&e.message||e).split('\n')[0].slice(0,160));}if(b)await b.close().catch(()=>{});};
L.run(async()=>{if(on('words'))words();if(on('look'))for(const G of SIZES)await look(G);if((on('look')||on('drill'))&&(!process.env.CT_G509_GEOS||/kunal761(,|$)/.test(process.env.CT_G509_GEOS)))await drill();if(on('journey'))await journey();},'509-puzzle-words-say-what-is-so');
