'use strict';
// gates/regress/543-each-tactic-has-a-practice-set-of-ten.js - EACH OF THE 13 TACTICS OPENS TEN MORE OF ITS KIND, AND EVERY ONE OF THE 130 SHOWS ITS TACTIC ON THE BOARD. TC-TS11a..z.
//
// WHY [batch 18 #557 B14, TS11; jobs/each-tactic-has-a-practice-set-of-ten-2026-12-23; he chose A on question 276, Wed 23 Dec 2026, whose words are "Yes: after the example, a button
// opens ten more of the same kind", with its picture; US-R357]: when the example of a tactic is solved, a button 44 points tall opens ten more of the same kind ("Practice 10 forks"). The set runs on the Puzzles
// screen's own board, card and rows: the title names the tactic, the count box says "Fork 3 of 10" with "2 solved" under it, easiest first. The button stands under the count row where
// the screen has the room, and is the last line of the white bubble where it has not; the board keeps its place and its size everywhere. Leaving and coming back opens the first one
// not solved; a finished set says so and offers the next tactic whose set is not done. The same puzzle shows solved in Puzzles too, and a solve counts once a day (PZ17).
// WHICH PUZZLES: the board judges, not the label. gates/tactic-rules.js says in a few lines each what a fork, a pin, a decoy ... is on the board, and a puzzle is in a tactic's set
// only if its own line shows that tactic. Where the library has fewer than ten that do (Pawn fork 3, Hanging piece 4 plain ones, Decoy 6, Double check 8, Discovered check 9),
// the set is filled with positions of our own, made for the purpose, each checked by the engine for one clearly best move at every step and never copied from a site.
//
// WHAT IT READS.
//  Block 'sets' (Node, no browser, no engine): TAC_SETS, TAC_OWN and TAC_MANY, the 13 cards and the pack, all out of the source (gates/engine-extract.js names the file and its md5,
//    as gates 495 and 509 read the pack). Every line is played with the app's own rules (walk) and read with gates/tactic-rules.js, whose reading of a board is its own.
//  Block 'engine' (Node, the repository's Stockfish, one thread, depth 18): the positions of our own, at each of his moves and at each reply.
//  Blocks 'look', 'place', 'done', 'all' (the bundle under test, CT_APP, in a browser): the button, the set, the board's box, coming back, the finished set, a solve counted once.
//    Everything is found by what it is: a button by its name, the title, the count and its line by their words, the board as the widest grid of eight columns.
// THE ENGINE BRANCH, STATED: every launch passes ct_pool '3'; nothing asserted on a screen depends on an engine's answer.
// SIZES: his phone in a browser tab (kunal761, 375x761 with his insets), 375x667, 320x568 (se) and sideways (812x375 with the insets 0,21,47,47 a notched iPhone reports): the four the
//   job names. On all four the screen has no room under the count row (19 points in the tab where the button and the 6 over it need 50), so the button is the bubble's last line there.
//   HIS PHONE FROM ITS HOME SCREEN ICON (app, L.HOME_SCREEN_APP) paints the whole 812 of its screen and has 70: there, and on a taller phone (390x844), it stands under the count row, as
//   his picture draws it. An upright iPad (820x1180) is drawn as a phone is, its board as wide as the screen, and has 24: the bubble again. Block 'place' on his phone and 320x568;
//   blocks 'done' and 'all' on his phone.
//
//  TC-TS11a DENOMINATOR 13 tactics in the app's order, 13 sets of ten, 13 plural names, and the pack was read.
//  TC-TS11b no puzzle is in two sets; every id is a puzzle of the library or a position of our own; every position of our own is in exactly one set.
//  TC-TS11c per tactic: each of its ten is a legal line by the app's own rules (his moves and the replies between them).
//  TC-TS11d per tactic: each of its ten SHOWS THE TACTIC on the board, by gates/tactic-rules.js, at its key move: his first move, and for the two mates the move that mates.
//  TC-TS11e per tactic: easiest first (ratings do not fall along the set).
//  TC-TS11f the positions of our own are sound boards (one king a side, the side that has just moved not in check, the side to move not mated or stalemated), none is a tactic's own
//           example, none is a puzzle of the library, no two are the same.
//  TC-TS11g each position of our own asks for what its line does (mate in N exactly where it mates in N), and the words the app makes for it - the shipped pzText and pzHintAt - are
//           there, name its first and its last move, and promise no mate that is not one.
//  TC-TS11h [engine] DENOMINATOR every position of our own was asked at each of his moves and each reply.
//  TC-TS11i [engine] each of his moves is the engine's first choice by 1.5 pawns or more, or the only mate.
//  TC-TS11j [engine] each reply in the line is the engine's best defence or within 0.6 of it.
//  TC-TS11k [engine] the line ends won: mate, or 3 pawns or more ahead for him after his last move.
//  The screen lines (TC-TS11l..z) are listed over their blocks below.
// CT_G543_BLOCKS=sets,engine,look,place,done,all and CT_G543_GEOS=kunal761,app,w375h667,se,tall,tablet,side narrow a run (a subset is never the whole gate). CT_G543_SHOTS=<dir> writes pictures.
// CONTROL-RECORD: 168b8577 2026-12-24 total=43 red=8 scope=env:CT_G543_BLOCKS=sets how=THE TREE BEFORE the positions of our own (434c90d9's chess.jsx, where the four thin sets held stand-ins): TC-TS11d red for Pawn fork (6 of its ten do not show it at his first move), Double check (2) and Decoy (4), TC-TS11e for those three and Hanging piece (not easiest first), TC-TS11f (the one stand-in position was the Pawn fork example itself); the real tree 43/0
// CONTROL-RECORD: 168b8577 2026-12-24 total=43 red=2 scope=env:CT_G543_BLOCKS=sets how=A SET FILLED BY A COUNT, NOT BY THE BOARD (the break 543-the-ten-pawn-forks-of-the-first-count: the job's own first count of ten pawn forks as the set): TC-TS11d Pawn fork (7 of the ten do not show it at his first move) and TC-TS11b (the seven positions of our own in no set); the break 543-a-second-winning-move-in-a-position-of-our-own leaves these 43 green, as it must (it is for the engine block)
// (not control records) THE ENGINE BLOCK (TC-TS11h..k) AND THE SCREEN BLOCKS (TC-TS11l..z) HAVE NOT YET BEEN RUN AGAINST A BREAK: the two proof files of the job
// (gates/pairs/jobs/each-tactic-has-a-practice-set-of-ten-2026-12-23.json for the screens, ...--the-sets.json for the sets and the engine) carry five breaks that apply, and their
// runs write the records for those blocks.
const L=require('../lib');const E=require('../engine-extract');const T=require('../tactic-rules');const D=require('../drive/lesson');const Z=require('../drive/puzzles');
const {READ,same,byName,pt,tapName,tapClose,shots,launch,until,bubble}=require('../drive/bubble');
const fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const ROOT=path.join(__dirname,'..','..');
const ONLYB=(process.env.CT_G543_BLOCKS||'').split(',').filter(Boolean),ONLYG=(process.env.CT_G543_GEOS||'').split(',').filter(Boolean);const on=(k)=>!ONLYB.length||ONLYB.includes(k);
const shot=shots(process.env.CT_G543_SHOTS||'');

// ── the sets, the positions of our own, the cards and the pack, out of the source ─────────────────────────────────────────────────────────────────────────────
const src=fs.readFileSync(E.SRC_PATH,'utf8'),lines=src.split('\n');
const grab=(n)=>{const k='\nconst '+n+'=';const i=src.indexOf(k);if(i<0)return null;const j=src.indexOf(';\n',i);try{return Function('return '+src.slice(i+k.length,j))();}catch(e){return null;}};
const PACK=(()=>{try{const i=lines.findIndex(l=>l.startsWith('const PUZZLES=[')),j=lines.findIndex(l=>l.startsWith('const PZ=PZ_CUR.concat('));return Function(lines.slice(i,j+1).join('\n')+';return PZ;')();}catch(e){return [];}})();
const CARDS=(()=>{try{const i=lines.findIndex(l=>l.startsWith('const TACTICS=[')),j=lines.findIndex((l,k)=>k>i&&l==='];');return Function(lines.slice(i,j+1).join('\n')+';return TACTICS;')();}catch(e){return [];}})();
const SETS=grab('TAC_SETS')||[],OWN=grab('TAC_OWN')||[],MANY=grab('TAC_MANY')||[];
const side=(f)=>f.split(' ')[1]==='b'?'Black':'White';
/* a position of our own as the app makes a puzzle of it (TAC_PZ in chess.jsx): its id is t and its place in TAC_OWN */
const ownPz=(o,i)=>({id:'t'+i,own:true,fen:o.f,sol:o.s,reply:o.y||[],rating:o.r,n:o.n||0,goal:side(o.f)+' to move: '+(o.n>0?('mate in '+o.n):'find the best move')});
const BY={};PACK.forEach(p=>{BY[p.id]=p;});OWN.forEach((o,i)=>{BY['t'+i]=ownPz(o,i);});
const NAMES=CARDS.map(c=>c.motif);
const board4=(f)=>f.split(' ').slice(0,2).join(' ');   /* the men and whose move it is: what makes two positions the same puzzle */
const clean=(s)=>String(s).replace(/[+#]$/,'');
const lineOf=(p)=>p.sol.map((s,i)=>s+(p.reply&&p.reply[i]?' ('+p.reply[i]+')':'')).join(' ');

const sets=()=>{L.note('source: '+E.SRC_PATH+'  md5 '+E.SOURCE_MD5);
  const flat=[].concat(...SETS.map(a=>Array.isArray(a)?a:[]));
  L.say(NAMES.length===13&&T.ORDER.join('|')===NAMES.join('|')&&SETS.length===13&&SETS.every(a=>Array.isArray(a)&&a.length===10)&&MANY.length===13&&MANY.every(x=>typeof x==='string'&&x.length>3)&&PACK.length>=800,
    'TC-TS11a DENOMINATOR 13 tactics in the app\'s order ('+NAMES.length+': '+NAMES.join(', ')+'), '+SETS.length+' sets of ten ('+SETS.map(a=>Array.isArray(a)?a.length:'?').join(' ')+' = '+flat.length+'), '+MANY.length+' plural names, the pack '+PACK.length+' puzzles, '+OWN.length+' positions of our own',{sets:SETS.length,own:OWN.length,pack:PACK.length});
  const twice=flat.filter((id,i)=>flat.indexOf(id)!==i),unknown=flat.filter(id=>!BY[id]),stray=OWN.map((_,i)=>'t'+i).filter(id=>flat.filter(x=>x===id).length!==1);
  L.say(flat.length===130&&twice.length===0&&unknown.length===0&&stray.length===0,'TC-TS11b no puzzle is in two sets ('+twice.length+(twice.length?': '+twice.join(' '):'')+'), every id is a puzzle of the library or a position of our own ('+unknown.length+' unknown'+(unknown.length?': '+unknown.join(' '):'')+'), and every position of our own is in exactly one set ('+stray.length+' not'+(stray.length?': '+stray.join(' '):'')+')',{twice,unknown,stray});
  SETS.forEach((A,t)=>{const name=NAMES[t]||('set '+(t+1));const rows=(Array.isArray(A)?A:[]).map(id=>{const p=BY[id];if(!p)return {id,bad:'no such puzzle'};
      const okShape=Array.isArray(p.sol)&&p.sol.length>=1&&Array.isArray(p.reply||[])&&(p.reply||[]).length>=p.sol.length-1;let w=null;try{w=okShape?T.walk(E,p):null;}catch(e){w=null;}
      let s=null;if(w){try{s=T.show(name,w);}catch(e){s=null;}}return {id,p,w,s,r:p.rating};});
    const ill=rows.filter(r=>!r.w);
    L.say(rows.length===10&&ill.length===0,'TC-TS11c '+name+': each of its ten is a legal line by the app\'s own rules, his moves and the replies between them ('+ill.length+' not'+(ill.length?': '+ill.map(r=>r.id+(r.p?' '+lineOf(r.p):' '+r.bad)).join('; '):'')+')',ill.map(r=>r.id));
    /* THE KEY MOVE SHOWS IT (the job's words): his FIRST move, and for the two mates the move that mates. A line that only comes to the tactic later is not one of its ten */
    const last=T.LAST.includes(name);const no=rows.filter(r=>r.w&&!(r.s&&(last||r.s.k===0)));
    L.say(rows.length===10&&ill.length===0&&no.length===0,'TC-TS11d '+name+': each of its ten shows the tactic on the board at '+(last?'the move that mates':'his first move')+' - '+(no.length?(no.length+' DO NOT: '+no.map(r=>r.id+' ['+lineOf(r.p)+']'+(r.s?' (only at move '+(r.s.k+1)+')':'')).join('; ')):rows.filter(r=>r.s).map(r=>r.id+' '+r.s.why).join(' | ').slice(0,1400)),no.map(r=>r.id));
    const falls=rows.filter((r,i)=>i>0&&typeof r.r==='number'&&typeof rows[i-1].r==='number'&&r.r<rows[i-1].r);
    L.say(rows.length===10&&rows.every(r=>typeof r.r==='number')&&falls.length===0,'TC-TS11e '+name+': easiest first, the ratings do not fall along the set ('+rows.map(r=>r.r).join(' ')+')',falls.map(r=>r.id));});
  /* the positions of our own */
  const own=OWN.map((o,i)=>ownPz(o,i));
  const bad=[];const libs=new Set(PACK.map(p=>board4(p.fen))),cards=new Set(CARDS.map(c=>board4(c.fen)));const seen={};
  for(const p of own){let g=null;try{g=E.fromFEN(p.fen);}catch(e){}if(!g){bad.push(p.id+': the position cannot be read');continue;}
    const men=[].concat(...g.board).filter(Boolean),kings=(c)=>men.filter(x=>x.t==='k'&&x.c===c).length;const other=g.turn==='w'?'b':'w';
    if(kings('w')!==1||kings('b')!==1)bad.push(p.id+': not one king a side');
    else{if(E.isInCheck(g.board,other))bad.push(p.id+': the side that has just moved is in check');const st=E.getStatus(g);if(st!=='playing'&&st!=='check')bad.push(p.id+': the side to move is '+st);}
    for(let r=0;r<8;r+=7)if(g.board[r].some(x=>x&&x.t==='p'))bad.push(p.id+': a pawn stands on the first or the last rank');
    const k=board4(p.fen);if(cards.has(k))bad.push(p.id+': it is a tactic\'s own example');if(libs.has(k))bad.push(p.id+': it is a puzzle of the library');if(seen[k])bad.push(p.id+': the same position as '+seen[k]);seen[k]=p.id;}
  L.say(own.length>=1&&bad.length===0,'TC-TS11f the '+own.length+' positions of our own are sound boards, none is a tactic\'s own example or a puzzle of the library, and no two are the same ('+(bad.length?bad.join('; '):'none fails')+')',bad);
  const words=[];for(const p of own){let w=null;try{w=T.walk(E,p);}catch(e){}if(!w){words.push(p.id+': the line is not legal');continue;}
    const mates=!!w.mate;if(mates!==(p.n>0)||(mates&&p.n!==p.sol.length))words.push(p.id+': it asks for "'+p.goal+'" and its line '+(mates?('mates in '+p.sol.length):'does not mate'));
    const q=Object.assign({},p,{motif:NAMES[SETS.findIndex(a=>a.indexOf(p.id)>=0)]||'',level:'Easy',hint:'',explain:''});let tx=null;try{tx=E.pzText(q);}catch(e){words.push(p.id+': pzText threw '+String(e&&e.message||e).slice(0,80));continue;}
    const all=[tx&&tx.hint,tx&&tx.explain];for(let k=1;k<p.sol.length;k++){try{const h=E.pzHintAt(q,k);all.push(typeof h==='string'?h:(h&&h.hint)||'');}catch(e){words.push(p.id+': pzHintAt('+k+') threw');}}
    if(all.some(x=>typeof x!=='string'||x.trim().length<8||/undefined|null|NaN/.test(x)))words.push(p.id+': a hint or the explanation is missing ('+JSON.stringify(all).slice(0,160)+')');
    else{const ex=tx.explain;if(ex.indexOf(clean(p.sol[0]))<0||ex.indexOf(clean(p.sol[p.sol.length-1]))<0)words.push(p.id+': the explanation does not name its first and its last move ("'+ex+'")');
      if(!mates&&all.some(x=>/\bmate\b/i.test(x)))words.push(p.id+': its words speak of a mate and its line has none ("'+all.find(x=>/\bmate\b/i.test(x))+'")');}}
  L.say(own.length>=1&&words.length===0,'TC-TS11g each position of our own asks for what its line does, and the words the app makes for it are there and name its first and its last move ('+(words.length?words.join('; '):own.length+' of '+own.length)+')',words);};

// ── the engine: the positions of our own ─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
/* the repository's own Stockfish, one thread, a fixed depth (as gate 465 asks it) */
const ask=(jobs,depth,mpv)=>new Promise((done)=>{const p=spawn('node',[path.join(ROOT,'stockfish-18-lite-single.js')],{cwd:ROOT});let buf='',res=null,ls=[];const out=[];const to=setTimeout(()=>{p.kill();done(out);},240000);
  p.stdout.on('data',d=>{buf+=d;let i;while((i=buf.indexOf('\n'))>=0){const l=buf.slice(0,i).trim();buf=buf.slice(i+1);if(/^info .* pv /.test(l)&&!/bound/.test(l)){const m=/multipv (\d+)/.exec(l);ls[(m?+m[1]:1)-1]=l;}if((/^bestmove/.test(l)||l==='uciok'||l==='readyok')&&res){const r=res;res=null;r();}}});p.on('error',()=>{clearTimeout(to);done(out);});
  const say=(s)=>p.stdin.write(s+'\n');const w=()=>new Promise(r=>{res=r;});(async()=>{say('uci');await w();say('setoption name MultiPV value '+mpv);say('isready');await w();
    for(const j of jobs){ls=[];say('ucinewgame');say('position fen '+j.fen);const x=w();say('go depth '+depth);await x;out.push(ls.filter(Boolean).map(l=>{const s=/score (cp|mate) (-?\d+)/.exec(l),pv=/ pv (\S+)/.exec(l);return {m:pv[1],v:s[1]==='mate'?(+s[2]>0?100-(+s[2]):-100-(+s[2])):(+s[2])/100,mate:s[1]==='mate'?+s[2]:null};}));}
    clearTimeout(to);p.kill();done(out);})();});
const uci=(m)=>'abcdefgh'[m.fc]+(8-m.fr)+'abcdefgh'[m.tc]+(8-m.tr)+(m.promo?String(m.promo).toLowerCase():'');
const engine=async()=>{const own=OWN.map((o,i)=>ownPz(o,i));const his=[],rep=[],end=[];
  for(const p of own){let w=null;try{w=T.walk(E,p);}catch(e){}if(!w)continue;w.forEach((e,k)=>{his.push({id:p.id,k,san:e.san,u:uci(e.m),fen:E.toFEN(e.g)});if(e.r)rep.push({id:p.id,k,san:e.rsan,u:uci(e.r),fen:E.toFEN(e.g2)});});
    const z=w[w.length-1];if(!w.mate)end.push({id:p.id,fen:E.toFEN(z.g2)});}
  const A=await ask(his,18,2),B=await ask(rep,18,3),C=await ask(end,18,1);
  L.say(own.length>=1&&his.length>=own.length&&A.length===his.length&&B.length===rep.length&&C.length===end.length&&A.every(x=>x.length>=1),'TC-TS11h DENOMINATOR the '+own.length+' positions of our own were asked at each of his '+his.length+' moves ('+A.length+' answered), each of the '+rep.length+' replies ('+B.length+') and after the last move of the '+end.length+' lines that do not mate ('+C.length+'), depth 18',{his:his.length,a:A.length,rep:rep.length,b:B.length});
  const hm=his.map((j,i)=>{const [x,y]=A[i]||[];const first=!!x&&(x.m===j.u||x.m.slice(0,4)===j.u.slice(0,4));const mate=!!x&&x.mate!==null&&x.mate>0;const gap=x&&y?Math.round((x.v-y.v)*100)/100:null;
      const ok=first&&(mate?!(y&&y.mate!==null&&y.mate>0):(gap===null||gap>=1.5));return {ok,txt:j.id+' '+j.san+' '+(x?(mate?'mate in '+x.mate:x.v):'nothing')+(y?', the next '+y.m+' '+(y.mate!==null?'mate '+y.mate:y.v):', the only move')+(first?'':' (its first is '+(x&&x.m)+')')};});
  L.say(hm.length>=1&&hm.every(x=>x.ok),'TC-TS11i each of his moves is the engine\'s first choice by 1.5 pawns or more, or the only mate: '+hm.filter(x=>!x.ok).length+' NOT'+(hm.some(x=>!x.ok)?' - '+hm.filter(x=>!x.ok).map(x=>x.txt).join('; '):' - '+hm.map(x=>x.txt).join('; ').slice(0,900)),hm.filter(x=>!x.ok));
  const rm=rep.map((j,i)=>{const l=B[i]||[];const x=l.find(y=>y.m===j.u||y.m.slice(0,4)===j.u.slice(0,4));const ok=!!x&&!!l[0]&&l[0].v-x.v<=0.6;return {ok,txt:j.id+' '+j.san+' '+(x?x.v:'not among its first '+l.length)+(l[0]&&x&&l[0].m!==x.m?' (its first '+l[0].m+' '+l[0].v+')':'')+(l.length===1?' (the only move)':'')};});
  L.say(rm.every(x=>x.ok)&&rm.length===rep.length,'TC-TS11j each reply in the line is the engine\'s best defence or within 0.6 of it: '+rm.filter(x=>!x.ok).length+' NOT'+(rm.some(x=>!x.ok)?' - '+rm.filter(x=>!x.ok).map(x=>x.txt).join('; '):''),rm.filter(x=>!x.ok));
  const em=end.map((j,i)=>{const x=(C[i]||[])[0];return {ok:!!x&&-x.v>=3,txt:j.id+' '+(x?-x.v:'nothing')};});
  L.say(em.every(x=>x.ok)&&em.length===end.length,'TC-TS11k each line that does not mate ends won, 3 pawns or more ahead for him after his last move: '+em.map(x=>x.txt+(x.ok?'':' NOT')).join('; '),em.filter(x=>!x.ok));};

// ── the screen ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────
//  Block 'look', at each size: the example of motif 1, its solve, the button, the set it opens.
//   TC-TS11l PRECONDITION Tactics is up on the Fork example with its board, and before the solve no button offers a practice set.
//   TC-TS11m after the solve a button named "Practice 10 forks" is there: 44 tall, 44 or more wide, whole on the screen, under its own centre - under the count row where the screen
//            has the room, the last line of the white bubble where it has not (then a finger's scroll of the bubble's text brings it up, and the line says so). WHICH OF THE TWO
//            IS PINNED PER SIZE and the room is measured and printed: the screen's foot less its bottom inset, less the count row's foot. With 64 or more it must be under the
//            row, with less than 50 it cannot be; the taller phone and his own from its Home Screen icon must show it outside the bubble.
//   TC-TS11n it moves nothing: the board is where the fresh example had it, the page does not scroll, and every control the fresh example had is where it was.
//   TC-TS11o the bubble that says the move was right keeps the white bubble's lines with the button in it (gates/drive/bubble.js: white, whole, never the board, its tail at the move).
//   TC-TS11p a tap opens the set on the Puzzles screen: the title names the tactic ("Forks"), the count box says "Fork 1 of 10" with "0 solved" under it, both lines whole inside
//            the box, Back is named "Back to Tactics", Previous is switched off and Next is live.
//   TC-TS11q THE BOARD'S BOX IS ONE at every size: the example fresh, the example solved with the button showing, and the set - the same rectangle (within half a point).
//  Block 'place' (his phone and 320x568): a solve in the set, and leaving it.
//   TC-TS11r the first of the set, solved: the line under the count says "1 solved", the puzzle is in his solved puzzles (the one store Puzzles reads), and Next goes to "Fork 2 of 10".
//   TC-TS11s Back goes to Tactics on the same tactic, its example as he left it (solved, the button there); the button opens the set again at the first one not solved.
//   TC-TS11t the same puzzle solved a second time the same day adds nothing: XP, the streak and the count of solved as they were, and the line still "1 solved" (PZ17).
//   TC-TS11u the solve shows in Puzzles: the Novice count of the Journey's training reads one more than before the set.
//  Block 'done' (his phone): the last of a set.
//   TC-TS11v PRECONDITION with nine of the ten solved the set opens on the one that is left, "9 solved" under its count.
//   TC-TS11w its solve says the set is done ("All 10 forks are solved."), the line reads "all 10 solved", and the bubble offers the next tactic whose set is not done by a button
//            44 tall under its own centre ("Practice 10 pins"); a tap opens that set at its first.
//   TC-TS11x a finished set opened again says so and starts from its first.
//  Block 'all' (his phone): every tactic.
//   TC-TS11y with all 13 examples ticked, each of the 13 has its button, named with its own plural, and it opens a set titled with its own name and counted "<Tactic> 1 of 10";
//            where that is wider than the count box the tactic's name gives way, as "Puzzle" does on the same row, and it says "1 of 10" under the title, which names the tactic. Which
//            of the 13 gave way is printed; a count that is cut, or one with another tactic's name, is red.
//  TC-TS11z zero app errors in every block.
const INS='0,21,47,47';
const ALLG=[{k:'kunal761',geo:'kunal761'},{k:'app',app:true,ins:L.HOME_SCREEN_APP.realInsets,row:true},{k:'w375h667',geo:'w375h667'},{k:'se',geo:'se'},{k:'tall',geo:'390',row:true},{k:'tablet',geo:'w820h1180'},{k:'side',geo:'w812h375',ins:INS,side:true}];
const start=(G,name,store)=>G.app?L.launch(L.geoOpts(Object.assign({},L.HOME_SCREEN_APP,{name,store:Object.assign({ct_pool:'3'},L.HOME_SCREEN_APP.store,store||{})}))):launch(G,name,store);
/* the bottom inset of a size: the second number of its insets (the real ones a run passes, else the ones its name carries) */
const footIn=(G)=>{const x=G.ins||(L.GEOS[G.geo]&&L.GEOS[G.geo].safe)||'';const v=+String(x).split(',')[1];return v>0?v:0;};
const TASK1='^White to play\\. One knight move hits two things at once\\.$';
const esc=(x)=>String(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const cap=(x)=>x.charAt(0).toUpperCase()+x.slice(1);
/* what the screen shows of a set and of the button, found by names and words. a.btn: the source of the name of the button looked for; where it is the last line of what scrolls
   in a bubble it is brought up by scrolling that text, as a finger does, and the reading says so */
const VIEW=(a)=>{const r1=v=>Math.round(v*10)/10;const R=e=>{if(!e)return null;const q=e.getBoundingClientRect();return {l:r1(q.left),t:r1(q.top),r:r1(q.right),b:r1(q.bottom),w:r1(q.width),h:r1(q.height)};};
  const shown=e=>{const q=e.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;for(let x=e;x&&x.nodeType===1;x=x.parentElement){const cs=getComputedStyle(x);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<0.05)return false;}return true;};
  const norm=s=>(s||'').replace(/\s+/g,' ').trim(),own=e=>norm([...e.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent).join(''));const nm=e=>e.getAttribute('aria-label')||norm(e.textContent);
  const hit=e=>{const q=e.getBoundingClientRect();const x=q.left+q.width/2,y=q.top+q.height/2;if(!(x>=0&&y>=0&&x<innerWidth&&y<innerHeight))return false;const h=document.elementFromPoint(x,y);return !!h&&(h===e||e.contains(h));};
  const g=[...document.querySelectorAll('div')].filter(d=>/repeat\(8,/.test(d.style.gridTemplateColumns||'')&&shown(d)).sort((p,q)=>q.getBoundingClientRect().width-p.getBoundingClientRect().width)[0]||null;
  const ctl=[...document.querySelectorAll('button,[role=button]')].filter(shown);const by=(re)=>ctl.filter(e=>re.test(nm(e)));
  /* the count box of a set: the control whose words hold "N of M" or "N/M" (Tactics' own is named "Motif N of 13 ..."). `at` is the count line's own words without the down mark, `line` the one under it;
     each is read with its painted text inside the box or not (whole). A rect's own `t` is its top, so words are never kept under that name [TS11, the lead's first run in a browser]. */
  const NM=/\d+( of |\/)\d+/;const count=ctl.filter(e=>NM.test(norm(e.textContent))&&!/^(Motif|Idea) /.test(nm(e))&&hit(e) /* what is drawn there: Home stays mounted under the screens, and its Today card counts too */).sort((p,q)=>q.getBoundingClientRect().top-p.getBoundingClientRect().top)[0]||null;
  const ink=e=>{const g=document.createRange();g.selectNodeContents(e);return g.getBoundingClientRect();},inBox=(e,o)=>{const q=ink(e),z=o.getBoundingClientRect();return q.width>0&&q.left>=z.left-0.5&&q.right<=z.right+0.5&&q.top>=z.top-0.5&&q.bottom<=z.bottom+0.5;};
  const cAt=count?[count,...count.querySelectorAll('*')].find(e=>NM.test(own(e)))||null:null;
  const gq=g?g.getBoundingClientRect():null;const leaves=[...document.querySelectorAll('div,span')].filter(shown);
  const title=leaves.filter(e=>!e.closest('[role=dialog]')&&e.getBoundingClientRect().height<60&&/^[A-Z][a-z-]+( [a-z-]+)*$/.test(own(e))&&parseFloat(getComputedStyle(e).fontWeight)>=700&&parseFloat(getComputedStyle(e).fontSize)>=15&&e.getBoundingClientRect().top<(gq?Math.max(60,Math.min(gq.top,120)):120)).map(e=>own(e));
  const line=(count?[...count.querySelectorAll('*')]:leaves).find(e=>/^(\d+ solved|all \d+ solved( \u2713)?)$/.test(own(e))&&shown(e))||null;
  let pb=null;if(a&&a.btn){const e=by(new RegExp(a.btn))[0]||null;if(e){let sc=null;for(let x=e.parentElement;x&&x!==document.body;x=x.parentElement){if(/auto|scroll/.test(getComputedStyle(x).overflowY)&&x.scrollHeight>x.clientHeight+1){sc=x;break;}}
      let moved=false;if(sc){const z=sc.getBoundingClientRect(),q=e.getBoundingClientRect();if(q.bottom>z.bottom+0.5||q.top<z.top-0.5){sc.scrollTop+=q.bottom-z.bottom+2;moved=true;}}
      const q=e.getBoundingClientRect(),dlg=e.closest('[role=dialog]'),dq=dlg?dlg.getBoundingClientRect():null,z=sc?sc.getBoundingClientRect():null;
      pb={n:nm(e),words:norm(e.textContent),...R(e),hit:hit(e),moved,inBubble:!!dlg&&getComputedStyle(dlg).backgroundColor==='rgb(245, 243, 238)',bubble:R(dlg),whole:q.left>=-0.5&&q.right<=innerWidth+0.5&&q.top>=-0.5&&q.bottom<=innerHeight+0.5&&(!dq||(q.left>=dq.left-0.5&&q.right<=dq.right+0.5&&q.top>=dq.top-0.5&&q.bottom<=dq.bottom+0.5))&&(!z||(q.top>=z.top-0.5&&q.bottom<=z.bottom+0.5)),
        overBoard:!!gq&&q.left<gq.right-0.5&&gq.left<q.right-0.5&&q.top<gq.bottom-0.5&&gq.top<q.bottom-0.5,cx:r1(q.left+q.width/2),cy:r1(q.top+q.height/2)};}}
  const dl=[...document.querySelectorAll('[role=dialog]')].filter(e=>shown(e)&&getComputedStyle(e).backgroundColor==='rgb(245, 243, 238)')[0]||null;
  const st=(()=>{try{const o=JSON.parse(localStorage.getItem('chesstrainer.progress.v1')||'{}');return {solved:Object.keys(o.solved||{}).sort(),xp:o.xp||0,streak:o.streak||0};}catch(e){return null;}})();
  const root=document.getElementById('root');const off=e=>!!e&&(!!e.disabled||e.getAttribute('aria-disabled')==='true');const one=(re)=>by(re)[0]||null;
  return {vw:innerWidth,vh:innerHeight,full:window.__ctFullH||innerHeight /* what the app paints: from the Home Screen icon 51 more than the window says */,board:R(g),root:root?[root.scrollHeight,root.clientHeight]:null,title,count:count?{at:cAt?own(cAt).replace(/\s*\u25be$/,''):null,whole:!!cAt&&inBox(cAt,count),n:nm(count),words:norm(count.textContent),hit:hit(count),box:R(count)}:null,line:line?{txt:own(line),whole:!!count&&inBox(line,count),hit:hit(line),box:R(line)}:null,
    back:(one(/^Back( to [A-Z][a-z]+)?$/)?nm(one(/^Back( to [A-Z][a-z]+)?$/)):null),prev:one(/^Previous puzzle$/)?{off:off(one(/^Previous puzzle$/))}:null,next:one(/^Next puzzle$/)?{off:off(one(/^Next puzzle$/))}:null,
    pb,anyPractice:by(/^Practice \d+ /).map(nm),say:dl?norm(dl.textContent):null,store:st,motif:(one(/^Motif \d+ of \d+/)?nm(one(/^Motif \d+ of \d+/)):null),motifBox:R(one(/^Motif \d+ of \d+/))};};
const view=(b,btn)=>b.page.evaluate(VIEW,{btn:btn||null});
/* tap a control by its name where it stands now (the reading has scrolled it up where it had to) */
const tapPb=async(b,v,ms)=>{if(!v||!v.pb)return false;await b.page.mouse.click(v.pb.cx,v.pb.cy);await b.page.waitForTimeout(ms==null?900:ms);return true;};
const sqs=(m)=>['abcdefgh'[m.fc]+(8-m.fr),'abcdefgh'[m.tc]+(8-m.tr)];
/* play a puzzle's own line on the Puzzles screen: each of his moves by its two squares, the app's reply waited for between them; true once the solve's words are up */
const solve=async(b,p)=>{const w=T.walk(E,p);if(!w)return false;for(let k=0;k<w.length;k++){const [f,t]=sqs(w[k].m);await b.move(f,t,0);if(k<w.length-1)await b.settle(1200);}return await until(b,'(🎉|👁) ',5000).then(async(x)=>{await b.settle(1500);return x;});};
const solveExample=async(b)=>{await b.move('e4','f6',700);await b.settle(900);await b.move('f6','d7',700);await b.settle(500);};
const setPz=(t,i)=>BY[SETS[t][i]];
const errs=(b,P)=>L.say(b.errs.length===0,P+'TC-TS11z zero app errors',b.errs.slice(0,3));

const look=async(G)=>{const P=G.k+': ';const b=await start(G,'g543-look-'+G.k);let err=null;const r={};const BTN='^Practice 10 forks$';
  const rd=(says)=>b.page.evaluate(READ,{says:says||null,task:TASK1});
  try{await b.open();await D.states['tactics'](b);await b.settle(1000);r.v0=await view(b,BTN);r.m0=await rd(null);await shot(b,G.k+'-1-example');
    await solveExample(b);r.vs=await view(b,BTN);r.ms=await rd('Nxd7\\+, correct!');r.d7=await b.sqCenter('d7').then(c=>({x:c.x,y:c.y,half:c.bd.sq/2}));await shot(b,G.k+'-2-solved');
    await tapPb(b,r.vs,1000);r.vp=await view(b,null);await shot(b,G.k+'-3-set');
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const v0=r.v0,vs=r.vs,vp=r.vp,m0=r.m0,ms=r.ms;
  L.say(!err&&!!v0&&!!v0.board&&!!m0&&m0.n64===64&&/^Motif 1 of 13/.test(v0.motif||'')&&!v0.pb&&v0.anyPractice.length===0,P+'TC-TS11l PRECONDITION Tactics is up on the Fork example ('+(v0&&v0.motif)+') with its board ('+pt(v0&&v0.board)+'), and before the solve no button offers a practice set ('+(v0?v0.anyPractice.length:'?')+')'+(err?' ('+err+')':''),v0&&{motif:v0.motif,any:v0.anyPractice});
  const pb=vs&&vs.pb;
  /* WHERE IT STANDS, pinned per size, and the room that decides it measured: the screen's foot less its bottom inset, less the count row's foot (upright phones) */
  const room=(v0&&v0.motifBox&&!G.side)?Math.round((v0.full-footIn(G)-v0.motifBox.b)*10)/10:null;const where=pb?(pb.inBubble?'bubble':'row'):null,want=G.row?'row':'bubble';
  const placed=!!pb&&where===want&&(where==='bubble'||(!!vs.motifBox&&pb.t>=vs.motifBox.b-0.5))&&(G.k!=='tablet'||where!=='bubble'||(!!pb.bubble&&pb.t<=pb.bubble.t+0.5&&pb.r<=pb.bubble.r-44)/* 25 Dec 2026: on an upright iPad it stands in the bubble's head row, left of the x, where it adds no line and the bubble ends under the task (433 TC-LY26j) */)&&(room===null||(where==='row'?room>=50:room<64));
  L.say(!!pb&&pb.n==='Practice 10 forks'&&/^Practice 10 forks/.test(pb.words)&&pb.h>=43.5&&pb.w>=44&&pb.whole&&pb.hit&&!pb.overBoard&&placed,P+'TC-TS11m after the solve the button "Practice 10 forks" is there - '+(pb?(pb.w+'x'+pb.h+' at '+pb.l+','+pb.t+', '+(pb.inBubble?((G.k==='tablet'?'in the head row of the white bubble':'the last line of the white bubble')+(pb.moved?', brought up by scrolling its text':'')):('under the count row (its foot '+(vs.motifBox&&vs.motifBox.b)+')'))+(where===want?'':' WHERE THIS SIZE WANTS IT '+(want==='row'?'OUTSIDE THE BUBBLE':'AS THE BUBBLE\'S LAST LINE'))+(room===null?'':'; the room under the count row is '+room+' (the button and the 6 over it need 50)'+((where==='row'?room>=50:room<64)?'':' AND THAT DOES NOT FIT WHERE IT STANDS'))+(pb.whole?', whole':', NOT WHOLE')+(pb.hit?', under its own centre':', NOT under its own centre')+(pb.overBoard?', OVER THE BOARD':'')):'NOT THERE ('+(vs?vs.anyPractice.join(', '):'not read')+')'),{pb,room,where,want});
  /* batch 18 LY37 (gates/drive/bubble.js, its line j): on an upright iPad the card stands under the top row while the bubble is open, in the place of the row of its two tabs, so those two are not asked there */
  {const tabsGo=!!ms&&ms.pad==='up';const keep=(m0?m0.btns:[]).filter(x=>x.n&&!/^Practice /.test(x.n)&&!(tabsGo&&/^(Tactics|Strategy)$/.test(x.n)));const moved=keep.filter(x=>{const y=(ms?ms.btns:[]).find(z=>z.n===x.n);return !y||!same(x,y);});
    L.say(!!vs&&!!v0&&same(vs.board,v0.board)&&!!vs.root&&vs.root[0]<=vs.root[1]&&keep.length>=6&&moved.length===0,P+'TC-TS11n it moves nothing: the board '+pt(vs&&vs.board)+' is where the fresh example had it ('+pt(v0&&v0.board)+'), the page does not scroll ('+(vs&&vs.root?vs.root.join(' of '):'?')+'), and each of the '+keep.length+' controls of the fresh example is where it was ('+moved.length+' moved'+(moved.length?': '+moved.map(x=>x.n).join(', '):'')+')',{moved:moved.map(x=>x.n)});}
  if(ms&&ms.bub&&m0)bubble(P,'the answer, with the button '+(pb&&pb.inBubble?'as its last line':'under the count row'),ms,m0,r.d7,Object.assign({},G,{need:[/^Back$/,/^Menu and settings$/,/^Hint$/,/^Show answer$/,/^Flip$/]}),pb&&pb.inBubble?/^✓ Nxd7\+, correct! Nf6\+ forks the king and queen\..*Attacking two things at once is a fork\. ?Practice 10 forks›$/:/^✓ Nxd7\+, correct! Nf6\+ forks the king and queen\..*Attacking two things at once is a fork\.$/,'TC-TS11o-');
  else L.say(false,P+'TC-TS11o the bubble that says the move was right is up with the button showing ('+(ms&&ms.bub?'read':'NO BUBBLE')+')',null);
  L.say(!!vp&&vp.title.includes('Forks')&&!!vp.count&&vp.count.at==='Fork 1 of 10'&&vp.count.whole&&!!vp.line&&vp.line.txt==='0 solved'&&vp.line.whole&&vp.line.hit&&vp.back==='Back to Tactics'&&!!vp.prev&&vp.prev.off&&!!vp.next&&!vp.next.off,P+'TC-TS11p a tap opens the set on the Puzzles screen: title '+JSON.stringify(vp&&vp.title)+', the count box says "'+(vp&&vp.count&&vp.count.at)+'"'+(vp&&vp.count&&!vp.count.whole?' CUT BY ITS BOX':'')+', under it "'+(vp&&vp.line&&vp.line.txt)+'"'+(vp&&vp.line&&!vp.line.whole?' CUT BY ITS BOX':'')+(vp&&vp.line&&!vp.line.hit?' NOT under its own centre':'')+', Back named "'+(vp&&vp.back)+'", Previous '+(vp&&vp.prev?(vp.prev.off?'off':'LIVE'):'missing')+', Next '+(vp&&vp.next?(vp.next.off?'OFF':'live'):'missing'),vp&&{title:vp.title,count:vp.count,line:vp.line,back:vp.back});
  L.say(!!v0&&!!vs&&!!vp&&same(v0.board,vs.board)&&same(v0.board,vp.board)&&!!vp.root&&vp.root[0]<=vp.root[1],P+'TC-TS11q the board\'s box is one: the example '+pt(v0&&v0.board)+', solved with the button showing '+pt(vs&&vs.board)+', the set '+pt(vp&&vp.board)+', and the set\'s page does not scroll ('+(vp&&vp.root?vp.root.join(' of '):'?')+')',{example:v0&&v0.board,solved:vs&&vs.board,set:vp&&vp.board});
  errs(b,P);await b.close();};

const place=async(G)=>{const P=G.k+' place: ';const b=await start(G,'g543-place-'+G.k);let err=null;const r={};const BTN='^Practice 10 forks$';const p1=setPz(0,0);
  /* the training's own line, "🌱 Novice 1/10", by its own words (the rating beside it is a piece of its own inside the same line), and only where it is what is drawn there */
  const tier=async()=>b.page.evaluate(()=>{const own=e=>[...e.childNodes].filter(x=>x.nodeType===3).map(x=>x.textContent).join('').replace(/\s+/g,' ').trim();
    const e=[...document.querySelectorAll('span,div')].find(x=>{if(!/Novice \d+\/\d+/.test(own(x)))return false;const q=x.getBoundingClientRect();if(!(q.width>1&&q.height>1))return false;const h=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return !!h&&(h===x||x.contains(h)||h.contains(x));});return e?own(e):null;});
  try{await b.open();await Z.states['train'](b);await b.settle(700);r.t0=await tier();
    await b.home();await D.states['tactics'](b);await b.settle(900);await solveExample(b);r.vs=await view(b,BTN);await tapPb(b,r.vs,1000);r.a=await view(b,null);
    r.ok1=await solve(b,p1);r.s1=await view(b,null);await shot(b,G.k+'-place-1-solved');
    await tapName(b,'Next puzzle');await b.settle(500);r.n=await view(b,null);
    await tapName(b,'Back to Tactics');await b.settle(900);r.bk=await view(b,BTN);await shot(b,G.k+'-place-2-back');
    await tapPb(b,r.bk,1000);r.again=await view(b,null);
    await tapName(b,'Previous puzzle');await b.settle(600);r.p=await view(b,null);r.ok2=await solve(b,p1);r.s2=await view(b,null);await shot(b,G.k+'-place-3-second-solve');
    await Z.startTraining(b);await b.settle(700);r.t1=await tier();   /* from Home by the Puzzles tile and Start training, HIS PROGRESS KEPT: Z.states['train'] clears the store first */
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const num=(t)=>{const m=/(\d+)\s*\/\s*(\d+)/.exec(t||'');return m?+m[1]:null;};
  L.say(!err&&!!r.a&&!!r.a.count&&r.a.count.at==='Fork 1 of 10'&&!!p1&&r.ok1===true&&!!r.s1&&!!r.s1.line&&r.s1.line.txt==='1 solved'&&!!r.s1.store&&r.s1.store.solved.includes(p1.id)&&!!r.n&&!!r.n.count&&r.n.count.at==='Fork 2 of 10',P+'TC-TS11r the first of the set ('+(p1&&p1.id)+', '+(p1&&lineOf(p1))+') solved: the line reads "'+(r.s1&&r.s1.line&&r.s1.line.txt)+'", his solved puzzles hold it ('+(r.s1&&r.s1.store&&r.s1.store.solved.join(' '))+'), and Next goes to "'+(r.n&&r.n.count&&r.n.count.at)+'"'+(err?' ('+err+')':''),{said:r.s1&&r.s1.say,store:r.s1&&r.s1.store});
  L.say(!!r.bk&&/^Motif 1 of 13/.test(r.bk.motif||'')&&!!r.bk.pb&&r.bk.pb.hit&&/correct!|Answer: /.test(r.bk.say||'')&&!!r.again&&!!r.again.count&&r.again.count.at==='Fork 2 of 10'&&!!r.again.line&&r.again.line.txt==='1 solved',P+'TC-TS11s Back goes to Tactics on the same tactic ('+(r.bk&&r.bk.motif)+'), its example as he left it ("'+String(r.bk&&r.bk.say||'').slice(0,40)+'", the button '+(r.bk&&r.bk.pb?(r.bk.pb.hit?'under its own centre':'NOT under its own centre'):'MISSING')+'); the button opens the set at the first one not solved: "'+(r.again&&r.again.count&&r.again.count.at)+'", "'+(r.again&&r.again.line&&r.again.line.txt)+'"',{back:r.bk&&{motif:r.bk.motif,say:r.bk.say},again:r.again&&r.again.count});
  {const a=r.s1&&r.s1.store,z=r.s2&&r.s2.store;
    L.say(!!r.p&&!!r.p.count&&r.p.count.at==='Fork 1 of 10'&&r.ok2===true&&!!a&&!!z&&a.xp>0&&z.xp===a.xp&&z.streak===a.streak&&z.solved.length===a.solved.length&&!!r.s2.line&&r.s2.line.txt==='1 solved',P+'TC-TS11t the same puzzle solved a second time the same day adds nothing: XP '+(a&&a.xp)+' then '+(z&&z.xp)+', the streak '+(a&&a.streak)+' then '+(z&&z.streak)+', solved '+(a&&a.solved.length)+' then '+(z&&z.solved.length)+', and the line reads "'+(r.s2&&r.s2.line&&r.s2.line.txt)+'" ("'+String(r.s2&&r.s2.say||'').slice(0,70)+'")',{first:a,second:z});}
  L.say(num(r.t0)===0&&num(r.t1)===1,P+'TC-TS11u the solve shows in Puzzles: the Novice count of the Journey\'s training reads "'+r.t1+'" (before the set: "'+r.t0+'")',{before:r.t0,after:r.t1});
  errs(b,P);await b.close();};

const done=async(G)=>{const P=G.k+' done: ';const nine=SETS[0].slice(0,9),lastP=setPz(0,9);const full=SETS[0].slice();
  const prog=(ids)=>({'chesstrainer.progress.v1':{solved:Object.fromEntries(ids.map(id=>[id,1])),streak:0,best:0,xp:0,online:0,onlineIds:{}}});
  let b=await start(G,'g543-done-'+G.k,prog(nine));let err=null;const r={};const BTN='^Practice 10 forks$',NXT='^Practice 10 pins$';
  try{await b.open();await D.states['tactics'](b);await b.settle(900);await solveExample(b);r.vs=await view(b,BTN);await tapPb(b,r.vs,1000);r.a=await view(b,null);
    r.ok=await solve(b,lastP);r.f=await view(b,NXT);await shot(b,G.k+'-done-1-the-last');
    await tapPb(b,r.f,1000);r.nx=await view(b,null);
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  L.say(!err&&!!r.a&&!!r.a.count&&r.a.count.at==='Fork 10 of 10'&&!!r.a.line&&r.a.line.txt==='9 solved'&&!!r.a.next&&r.a.next.off,P+'TC-TS11v PRECONDITION with nine of the ten solved the set opens on the one that is left: "'+(r.a&&r.a.count&&r.a.count.at)+'", "'+(r.a&&r.a.line&&r.a.line.txt)+'", Next '+(r.a&&r.a.next?(r.a.next.off?'off':'LIVE'):'missing')+(err?' ('+err+')':''),r.a&&{count:r.a.count,line:r.a.line});
  {const f=r.f,pb=f&&f.pb;
    L.say(r.ok===true&&!!f&&/All 10 forks are solved\./.test(f.say||'')&&!!f.line&&/^all 10 solved/.test(f.line.txt)&&!!pb&&pb.n==='Practice 10 pins'&&pb.inBubble&&pb.h>=43.5&&pb.whole&&pb.hit&&!pb.overBoard&&!!r.nx&&r.nx.title.includes('Pins')&&!!r.nx.count&&r.nx.count.at==='Pin 1 of 10',P+'TC-TS11w its solve says the set is done ("'+String(f&&f.say||'').slice(0,60)+'"), the line reads "'+(f&&f.line&&f.line.txt)+'", and the bubble offers the next set by a button - '+(pb?('"'+pb.n+'" '+pb.w+'x'+pb.h+(pb.inBubble?' in the bubble':' NOT in the bubble')+(pb.whole?', whole':', NOT WHOLE')+(pb.hit?', under its own centre':', NOT under its own centre')+(pb.moved?' (brought up by scrolling the text)':'')):'NO BUTTON')+'; a tap opens '+JSON.stringify(r.nx&&r.nx.title)+' at "'+(r.nx&&r.nx.count&&r.nx.count.at)+'"',{say:f&&f.say,pb,next:r.nx&&r.nx.count});}
  errs(b,P);await b.close();
  /* a finished set opened again */
  b=await start(G,'g543-done2-'+G.k,prog(full));err=null;let a=null;
  try{await b.open();await D.states['tactics'](b);await b.settle(900);await solveExample(b);const vs=await view(b,BTN);await tapPb(b,vs,1000);a=await view(b,NXT);}catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  L.say(!err&&!!a&&!!a.count&&a.count.at==='Fork 1 of 10'&&/All 10 forks are solved\..*from the first\./.test(a.say||'')&&!!a.line&&/^all 10 solved/.test(a.line.txt)&&!!a.pb&&a.pb.n==='Practice 10 pins'&&a.pb.hit,P+'TC-TS11x a finished set opened again says so and starts from its first: "'+(a&&a.count&&a.count.at)+'", "'+String(a&&a.say||'').slice(0,80)+'", the line "'+(a&&a.line&&a.line.txt)+'", the next set offered '+(a&&a.pb?('by "'+a.pb.n+'"'+(a.pb.hit?'':' NOT under its own centre')):'by NO BUTTON')+(err?' ('+err+')':''),a&&{say:a.say,count:a.count});
  errs(b,P+'again ');await b.close();};

const all=async(G)=>{const P=G.k+' all: ';const b=await start(G,'g543-all-'+G.k,{ct_tacsolved:NAMES.map((_,i)=>i),ct_tacplace:{t:'motifs',m:0,s:0}});let err=null;const rows=[];
  try{await b.open();await D.states['tactics'](b);await b.settle(900);
    for(let t=0;t<NAMES.length;t++){const want='Practice 10 '+MANY[t];let v=await view(b,'^Practice 10 ');const at=v.motif;
      if(!v.pb){await tapName(b,'Show answer');await b.settle(500);v=await view(b,'^Practice 10 ');}   /* a screen with no room under the count row: the button is the answer's last line */
      const row={t,at,btn:v.pb&&v.pb.n,hit:!!(v.pb&&v.pb.hit),h:v.pb&&v.pb.h};
      if(v.pb){await tapPb(b,v,900);const s=await view(b,null);row.title=s.title;row.count=s.count&&s.count.at;row.whole=!!(s.count&&s.count.whole&&s.line&&s.line.whole);row.line=s.line&&s.line.txt;row.back=s.back;await tapName(b,'Back to Tactics');await b.settle(800);}
      rows.push(row);await tapName(b,'Next motif');await b.settle(450);}
  }catch(e){err=String(e&&e.message||e).split('\n')[0].slice(0,200);}
  const bad=rows.filter(r=>!(new RegExp('^Motif '+(r.t+1)+' of 13').test(r.at||'')&&r.btn==='Practice 10 '+MANY[r.t]&&r.hit&&r.h>=43.5&&(r.title||[]).includes(cap(MANY[r.t]))&&(r.count===NAMES[r.t]+' 1 of 10'||r.count==='1 of 10')&&r.whole&&r.line==='0 solved'&&r.back==='Back to Tactics'));
  const short=rows.filter(r=>r.count==='1 of 10').map(r=>NAMES[r.t]);
  L.say(!err&&rows.length===13&&bad.length===0,P+'TC-TS11y with all 13 examples ticked, each tactic has its button and it opens its own set, titled with its name, at "<Tactic> 1 of 10" (at "1 of 10" where that is wider than the count box: '+(short.join(', ')||'none')+'): '+(rows.length-bad.length)+' of '+rows.length+(bad.length?' - NOT: '+bad.map(r=>(r.t+1)+' '+NAMES[r.t]+' '+JSON.stringify({at:r.at,btn:r.btn,hit:r.hit,title:r.title,count:r.count,whole:r.whole,line:r.line})).join('; ').slice(0,700):' ('+rows.map(r=>r.btn).join(', ')+')')+(err?' ('+err+')':''),bad);
  errs(b,P);await b.close();};

L.run(async()=>{
  if(on('sets'))sets();
  if(on('engine'))await engine();
  for(const G of ALLG){if(ONLYG.length&&!ONLYG.includes(G.k))continue;
    if(on('look'))await look(G);
    if(on('place')&&(G.k==='kunal761'||G.k==='se'))await place(G);
    if(on('done')&&G.k==='kunal761')await done(G);
    if(on('all')&&G.k==='kunal761')await all(G);}
},'543-each-tactic-has-a-practice-set-of-ten');
