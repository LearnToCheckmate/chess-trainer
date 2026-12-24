'use strict';
// gates/regress/543-each-tactic-has-a-practice-set-of-ten.js - EACH OF THE 13 TACTICS OPENS TEN MORE OF ITS KIND, AND EVERY ONE OF THE 130 SHOWS ITS TACTIC ON THE BOARD. TC-TS11a..z.
//
// WHY [batch 18 #557 B14, TS11; jobs/each-tactic-has-a-practice-set-of-ten-2026-12-23; his answer A on question 276, Wed 23 Dec 2026: "yes, a button opens ten more of the same kind",
// with its picture; US-R357]: when the example of a tactic is solved, a button 44 points tall opens ten more of the same kind ("Practice 10 forks"). The set runs on the Puzzles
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
// SIZES: his phone (kunal761, 375x761 with his insets), 375x667, 320x568 (se) and sideways (812x375 with the insets 0,21,47,47 a notched iPhone reports); block 'all' on his phone.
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
// CT_G543_BLOCKS=sets,engine,look,place,done,all and CT_G543_GEOS=kunal761,w375h667,se,side narrow a run (a subset is never the whole gate). CT_G543_SHOTS=<dir> writes pictures.
const L=require('../lib');const E=require('../engine-extract');const T=require('../tactic-rules');const D=require('../drive/lesson');const Z=require('../drive/puzzles');
const {READ,same,byName,pt,tapName,tapClose,shots,launch,until}=require('../drive/bubble');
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

L.run(async()=>{
  if(on('sets'))sets();
  if(on('engine'))await engine();
},'543-each-tactic-has-a-practice-set-of-ten');
